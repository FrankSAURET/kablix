// Vérifie le relais Grove (paquet `relais-grove.kompix`, bloc `relayModule`) :
// alimenté par VCC et GND, un état haut sur SIG ferme le contact 1 ↔ 2, qui
// conduit dans les deux sens ; dans tous les autres cas le contact est ouvert.
// Le manifeste vient du VRAI paquet, pas d'une copie.
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'kablix-relais-grove-'));

let failures = 0;
const check = (label, ok, detail = '') => {
  console.log(`${ok ? '✅' : '❌'} ${label}${ok ? '' : ` — ${detail}`}`);
  if (!ok) failures++;
};

const zip = await JSZip.loadAsync(readFileSync(join(root, 'kablix_components', 'relais-grove.kompix')));
const manifest = JSON.parse(await zip.file('manifest.json').async('string'));
const svg = await zip.file('schema.svg').async('string');

check('paquet : validé, sans drapeau Béta', manifest.experimental === undefined);
check('paquet : six pattes nommées', manifest.pins.map((p) => p.name).join() === 'GND,VCC,NC,SIG,1,2', JSON.stringify(manifest.pins));
check('paquet : pattes sur la grille de 10 px', manifest.pins.every((p) => p.x % 10 === 0 && p.y % 10 === 0), JSON.stringify(manifest.pins));

await esbuild.build({
  stdin: {
    contents: "export * as model from './src/webview/diagram/model.mts';\nexport * as catalog from './src/webview/diagram/catalog.mts';\nexport { refFamily } from './src/webview/diagram/refnames.mts';\n",
    resolveDir: root, loader: 'ts',
  },
  outfile: join(tmp, 'b.mjs'), bundle: true, platform: 'node', format: 'esm',
  loader: { '.svg': 'text', '.webp': 'dataurl' }, logLevel: 'silent',
});
const { model, catalog, refFamily } = await import(pathToFileURL(join(tmp, 'b.mjs')).href);
catalog.registerCustomPart({ ...manifest, svg });
check('repère : famille des relais', refFamily('relais-grove') === 'relay', refFamily('relais-grove'));

const w = (n, a, ap, b, bp) => ({ id: `w${n}`, a: { partId: a, pin: ap }, b: { partId: b, pin: bp } });

/**
 * Montage : 5V → contact → 220 Ω → LED → masse. `sans` : fils à ne pas poser ;
 * `sens` : borne du contact reliée au + (1 ou 2).
 */
const montage = ({ carte = 'uno', sans = [], sens = '1', sig = null, echange = false } = {}) => {
  const pico = carte === 'pico';
  const plus = pico ? '3V3' : '5V';
  const fils = {
    vcc: w(1, 'Rl1', echange ? 'GND' : 'VCC', 'U1', plus),
    gnd: w(2, 'Rl1', echange ? 'VCC' : 'GND', 'U1', 'GND.1'),
    sig: w(3, 'Rl1', 'SIG', 'U1', sig ?? (pico ? 'GP15' : '7')),
    in: w(4, 'Rl1', sens, 'U1', plus),
    out: w(5, 'Rl1', sens === '1' ? '2' : '1', 'R1', '1'),
    led: w(6, 'R1', '2', 'L1', 'A'),
    ret: w(7, 'L1', 'C', 'U1', 'GND.2'),
  };
  return {
    parts: [
      { id: 'U1', type: carte, x: 0, y: 0 },
      { id: 'Rl1', type: 'relais-grove', x: 400, y: 0 },
      { id: 'R1', type: 'resistor', x: 700, y: 0, attrs: { value: '220' } },
      { id: 'L1', type: 'led', x: 800, y: 0, attrs: { color: 'red' } },
    ],
    wires: Object.entries(fils).filter(([k]) => !sans.includes(k)).map(([, f]) => f),
  };
};

/** Même point fixe que sim.mts ; rend le contact et la LED. */
const jouer = (d, haute, { vcc = 5, duty } = {}) => {
  model.setActiveBridges([]);
  const read = () => haute;
  let ponts = [];
  for (let i = 0; i < 3; i++) {
    ponts = model.commandedBridges(d, read, vcc, undefined, undefined, duty);
    model.setActiveBridges(ponts);
  }
  return { ferme: ponts.some((p) => p.partId === 'Rl1'), led: model.ledOn(d, 'L1', read), ponts };
};
const attendre = (label, d, haute, ferme, opts) => {
  const r = jouer(d, haute, opts);
  check(`${label} : contact ${ferme ? 'fermé, LED allumée' : 'ouvert, LED éteinte'}`,
    r.ferme === ferme && r.led === ferme, JSON.stringify(r));
};

attendre('Uno 5 V, SIG haut', montage(), true, true);
attendre('Uno 5 V, SIG bas', montage(), false, false);
attendre('Uno 5 V, SIG haut, courant de 2 vers 1', montage({ sens: '2' }), true, true);
attendre('Uno 5 V, SIG bas, courant de 2 vers 1', montage({ sens: '2' }), false, false);
attendre('Pico 3,3 V, SIG haut', montage({ carte: 'pico' }), true, true, { vcc: 3.3 });
attendre('Pico 3,3 V, SIG bas', montage({ carte: 'pico' }), false, false, { vcc: 3.3 });
attendre('SIG relié au 5 V', montage({ sig: '5V' }), false, true);
attendre('SIG relié au 3,3 V', montage({ sig: '3.3V' }), false, true);
attendre('SIG en l’air', montage({ sans: ['sig'] }), true, false);
attendre('VCC débranché', montage({ sans: ['vcc'] }), true, false);
attendre('GND débranché', montage({ sans: ['gnd'] }), true, false);
attendre('VCC et GND inversés', montage({ echange: true }), true, false);
// PWM : la broche hachée vaut sa moyenne, quel que soit son niveau instantané.
attendre('PWM 0 %', montage(), true, false, { duty: (p) => (p === '7' ? 0 : null) });
attendre('PWM 100 %', montage(), false, true, { duty: (p) => (p === '7' ? 1 : null) });
// Encore faut-il que le moteur mesure cette broche : sans quoi le contact suit
// le niveau instantané et tremble.
check('Uno : SIG mesurée en rapport cyclique', model.pulseMonitorPins(montage(), 5).includes('7'), JSON.stringify(model.pulseMonitorPins(montage(), 5)));
const surPico = model.pulseMonitorPins(montage({ carte: 'pico' }), 3.3);
check('Pico : SIG mesurée en rapport cyclique', surPico.includes('GP15'), JSON.stringify(surPico));
check('contact : sans perte et dans les deux sens',
  jouer(montage(), true).ponts.every((p) => !p.oneWay && !p.drop && !p.ohms), JSON.stringify(jouer(montage(), true).ponts));
model.setActiveBridges([]);

console.log(failures ? `\n❌ ${failures} échec(s)` : '\n✅ Relais Grove : tout est bon');
process.exit(failures ? 1 : 0);
