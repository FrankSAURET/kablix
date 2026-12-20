// Instruction PIO `IN` avec envoi automatique (autopush) quand la file RX est
// pleine, sur LES DEUX PUCES (rp2040js 1.4.4 ; patches/rp2350js/11 pour Pico 2).
//
// Sur la puce, un `IN` bloqué laisse l'ISR intact et se REJOUE quand la file a de
// la place : le mot envoyé porte l'état de la broche à cet instant. L'ancien code
// lisait la broche tout de suite, gardait ce mot de côté et l'envoyait plus tard :
// valeur périmée pour une capture logique ou une réception série en PIO.
import esbuild from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { RP2040 } from 'rp2040js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const sortie = join(mkdtempSync(join(tmpdir(), 'kablix-pio-in-')), 'rp2350.mjs');
await esbuild.build({
  entryPoints: [join(ROOT, 'vendor/rp2350js/src/rp2350.ts')],
  outfile: sortie, bundle: true, platform: 'node', format: 'esm', logLevel: 'silent',
});
const { RP2350 } = await import(pathToFileURL(sortie).href);

const PIO0 = 0x50200000;
const FDEBUG = PIO0 + 0x008;
const RXF0 = PIO0 + 0x020;
const INSTR_MEM0 = PIO0 + 0x048;
const SM0_CLKDIV = PIO0 + 0x0c8;
const SM0_EXECCTRL = PIO0 + 0x0cc;
const SM0_SHIFTCTRL = PIO0 + 0x0d0;
const PADS = { RP2040: 0x4001c004, RP2350: 0x40038004 };

const AUTOPUSH = 1 << 16;
const VERS_LA_DROITE = 1 << 18;
const IN_PINS = (bits) => 0x4000 | (bits & 0x1f);

let echecs = 0;
const verifie = (nom, obtenu, attendu) => {
  const bon = JSON.stringify(obtenu) === JSON.stringify(attendu);
  if (!bon) echecs++;
  console.log(`${bon ? '✅' : '❌'} ${nom}${bon ? '' : ` : obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`}`);
};

for (const [puce, creer] of [['RP2040', () => new RP2040()], ['RP2350', () => new RP2350({ coreArch: 'arm' })]]) {
  // Une machine qui boucle sur `in pins, bits`, autopush au seuil donné.
  const monte = (bits, seuil, sens = 0) => {
    const mcu = creer();
    mcu.writeUint32(PADS[puce], 0x40); // GP0 : entrée active, sans isolation
    mcu.writeUint32(INSTR_MEM0, IN_PINS(bits));
    mcu.writeUint32(SM0_CLKDIV, 1 << 16);
    mcu.writeUint32(SM0_EXECCTRL, 0); // wrap 0..0
    mcu.writeUint32(SM0_SHIFTCTRL, (AUTOPUSH | sens | ((seuil & 0x1f) << 20)) >>> 0);
    mcu.writeUint32(PIO0, 1); // SM0 en marche
    const sm = mcu.pio[0].machines[0];
    return {
      sm,
      programme: (mots) => {
        mots.forEach((m, i) => mcu.writeUint32(INSTR_MEM0 + i * 4, m));
        mcu.writeUint32(SM0_EXECCTRL, (mots.length - 1) << 12);
      },
      broche: (v) => mcu.gpio[0].setInputValue(v),
      pas: (n) => { for (let i = 0; i < n; i++) sm.step(); },
      lit: () => mcu.readUint32(RXF0) >>> 0,
      bloque: () => mcu.readUint32(FDEBUG) & 1,
    };
  };

  // 1. La valeur envoyée après l'attente est celle de la broche à CE moment.
  const a = monte(1, 1);
  a.broche(false);
  a.pas(4);
  verifie(`${puce} : file pleine après 4 mots, pas encore de blocage`, [a.sm.rxFIFO.full, a.bloque()], [true, 0]);
  a.pas(3);
  verifie(`${puce} : IN bloqué signalé dans FDEBUG`, [a.sm.waiting, a.bloque()], [true, 1]);
  a.broche(true);
  const lus = [a.lit()];
  a.pas(1);
  lus.push(a.lit(), a.lit(), a.lit(), a.lit());
  verifie(`${puce} : broche relue quand la file se libère`, lus, [0, 0, 0, 0, 1]);

  // 2. L'ISR et son compteur ne bougent pas pendant le blocage.
  const b = monte(1, 2);
  b.broche(true);
  b.pas(9); // 4 mots de 2 bits, puis le 1er bit du 5e
  b.broche(false);
  b.pas(5);
  verifie(`${puce} : ISR intact pendant le blocage`, [b.sm.waiting, b.sm.inputShiftReg, b.sm.inputShiftCount], [true, 1, 1]);
  b.broche(true);
  const mots = [b.lit()];
  b.pas(1);
  mots.push(b.lit(), b.lit(), b.lit(), b.lit());
  verifie(`${puce} : mot à cheval sur le blocage`, mots, [3, 3, 3, 3, 3]);

  // 3. Même chose en décalage à droite et en mot entier (bits = 0 → 32).
  const c = monte(1, 1, VERS_LA_DROITE);
  c.broche(false);
  c.pas(6);
  c.broche(true);
  c.lit();
  c.pas(1);
  verifie(`${puce} : décalage à droite`, [c.lit(), c.lit(), c.lit(), c.lit()], [0, 0, 0, 0x80000000]);
  const d = monte(32, 32);
  d.broche(false);
  d.pas(6);
  d.broche(true);
  d.lit();
  d.pas(1);
  verifie(`${puce} : mot entier de 32 bits`, [d.lit(), d.lit(), d.lit(), d.lit() & 1], [0, 0, 0, 1]);

  // 4. Le programme repart : `in x, 8` puis `jmp x--`. La suite comptée passe par
  //    plusieurs blocages sans mot perdu ni doublé.
  const e = monte(8, 8);
  e.programme([0x4028, 0x0040]);
  const suite = [];
  for (let i = 0; i < 12; i++) {
    e.pas(20);
    if (!e.sm.waiting) echecs++;
    suite.push(e.lit());
  }
  verifie(`${puce} : suite comptée à travers les blocages`, suite, Array.from({ length: 12 }, (_, i) => (256 - i) & 0xff));
}

console.log(echecs ? `❌ ${echecs} échec(s)` : '✅ PIO IN bloqué : conforme sur Pico et Pico 2');
process.exit(echecs ? 1 : 0);
