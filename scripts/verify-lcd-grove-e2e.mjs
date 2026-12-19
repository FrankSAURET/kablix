// Grove LCD RGB de bout en bout : les VRAIS programmes de testkablix joués par les
// vrais moteurs, sur les deux puces du bus (texte 0x3E, couleur 0x62).
//   - Arduino Uno : le .hex du sketch `lcd-grove-rgb-uno` (bibliothèque `rgb_lcd`),
//     s'il a déjà été compilé — sinon SKIP, comme verify-ds18b20-uno-e2e ;
//   - Pico et Pico 2 : `lcd-grove-rgb-pico.py` sous MicroPython.
// On attend trois couleurs différentes et un compteur qui avance.
import esbuild from 'esbuild';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tk } from '../testkablix/_paths.mjs';
import { CARTES_PICO, firmwareAbsent, firmwarePico } from './_firmware.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'kablix-lcdgrove-'));
async function load(entry, name) {
  const out = join(tmp, name);
  await esbuild.build({
    entryPoints: [join(root, entry)], outfile: out, bundle: true,
    platform: 'node', format: 'esm', external: ['vscode'], logLevel: 'silent',
  });
  return import(pathToFileURL(out).href);
}
const { loadArtifact, loadPythonProgram } = await load('src/compiler.ts', 'compiler.mjs');
const { AvrEngine } = await load('src/webview/engines/avr.mts', 'avr.mjs');
const { PicoEngine } = await load('src/webview/engines/pico.mts', 'pico.mjs');
const { createBusDevices } = await load('src/webview/engines/i2c-devices.mts', 'devices.mjs');

/** Lance le moteur et relève les couleurs jusqu'à la troisième. */
async function essai(nom, engine, arreter) {
  console.log(`\n--- ${nom}`);
  const bus = createBusDevices([{ bus: 'i2c', id: 'Aff1', kind: 'lcd', address: 0x3e, cols: 16, rows: 2, rgbAddress: 0x62 }]);
  engine.setI2cDevices(bus.i2c);
  let serial = '';
  engine.onSerial = (chunk) => { serial += chunk; };
  const couleurs = new Set();
  const debut = Date.now();
  engine.start();
  const lignes = () => bus.lcd.get('Aff1').text;
  await new Promise((resolve) => {
    const timer = setInterval(() => {
      couleurs.add(bus.lcdLight.get('Aff1').light().slice(0, 3).join());
      if (!lignes()[1].startsWith('compteur: 2') && Date.now() - debut < 120000) return;
      clearInterval(timer);
      arreter();
      resolve();
    }, 50);
  });
  const controles = [
    ['ligne 0', lignes()[0] === 'Kablix Grove RGB', JSON.stringify(lignes()[0])],
    ['le compteur avance', lignes()[1].startsWith('compteur: 2'), JSON.stringify(lignes()[1])],
    ['rouge, puis vert, puis bleu', ['255,0,0', '0,255,0', '0,0,255'].every((c) => couleurs.has(c)), [...couleurs].join(' | ')],
  ];
  for (const [quoi, bon, detail] of controles) console.log(`  ${bon ? '✅' : '❌'} ${quoi}${bon ? '' : ` — ${detail}`}`);
  const bon = controles.every((c) => c[1]);
  if (!bon && serial) console.log(`  série : ${JSON.stringify(serial.slice(-400))}`);
  console.log(`  (${((Date.now() - debut) / 1000).toFixed(1)} s)`);
  return bon;
}

let echecs = 0;
const hex = join(root, 'testkablix', '.build', 'lcd-grove-rgb-uno.ino.hex');
if (existsSync(hex)) {
  const engine = new AvrEngine(Uint16Array.from(loadArtifact(hex).payload.bytes), null, 'avr328');
  if (!(await essai('Arduino Uno (bibliothèque rgb_lcd)', engine, () => engine.stop()))) echecs++;
} else {
  console.log(`SKIP Uno : ${hex} absent (compiler une fois le sketch lcd-grove-rgb-uno).`);
}

const script = tk('lcd-grove-rgb-pico.py');
for (const carte of CARTES_PICO) {
  const fw = firmwarePico(carte.prefixe);
  if (!fw) {
    console.log(`\n--- ${carte.nom}\n  SKIP : ${firmwareAbsent(carte.prefixe)}`);
    continue;
  }
  const { payload } = loadPythonProgram(fw, readFileSync(script, 'utf8'), false, script);
  const engine = new PicoEngine({
    kind: 'flash',
    segments: payload.segments.map((s) => ({ addr: s.addr, data: new Uint8Array(Buffer.from(s.b64, 'base64')) })),
    script: payload.script,
  }, carte.famille);
  if (!(await essai(carte.nom, engine, () => engine.dispose()))) echecs++;
}
console.log(echecs ? `\nRESULTAT: ECHEC (${echecs})` : '\nRESULTAT: OK');
process.exit(echecs ? 1 : 0);
