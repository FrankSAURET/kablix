// Vérifie la pompe à eau (paquet `pompe.kompix`, kind 'motor' + bloc `pump`) :
//  1. le modèle : arrêtée à 5 V et moins, débit croissant jusqu'à 12 V, plafonné
//     jusqu'à 15 V, explosion au-delà ; même loi en PWM (tension moyenne) ;
//  2. l'affichage, dans Chrome : l'eau n'apparaît que si la pompe débite, défile
//     de IN (droite) vers OUT (gauche), plus vite quand le débit monte, et
//     disparaît quand la pompe a explosé.
// Le manifeste et le dessin viennent du VRAI paquet, pas d'une copie.
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { avrInstruction } from 'avr8js';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'kablix-pompe-'));
const loader = { '.svg': 'text', '.webp': 'dataurl' };

let failures = 0;
const check = (label, ok, detail = '') => {
  console.log(`${ok ? '✅' : '❌'} ${label}${ok ? '' : ` — ${detail}`}`);
  if (!ok) failures++;
};
const near = (a, b, eps = 0.005) => Number.isFinite(a) && Math.abs(a - b) < eps;

const zip = await JSZip.loadAsync(readFileSync(join(root, 'kablix_components', 'pompe.kompix')));
const manifest = JSON.parse(await zip.file('manifest.json').async('string'));
const svg = await zip.file('schema.svg').async('string');
const data = { ...manifest, svg };

check('paquet : validé, sans drapeau Béta', manifest.experimental === undefined);
check('dessin : pas de fond blanc plein', !/M 0,0 H 2496 V 2400 H 0 Z/.test(svg));
check('paquet : bloc pump présent', manifest.pump?.start === 5 && manifest.pump?.burn === 15, JSON.stringify(manifest.pump));
check('paquet : pattes + et -', manifest.pins.map((p) => p.name).sort().join() === '+,-', JSON.stringify(manifest.pins));

// --- 1. Modèle ---------------------------------------------------------------
await esbuild.build({
  stdin: {
    contents: "export * as model from './src/webview/diagram/model.mts';\nexport * as catalog from './src/webview/diagram/catalog.mts';\n",
    resolveDir: root, loader: 'ts',
  },
  outfile: join(tmp, 'b.mjs'), bundle: true, platform: 'node', format: 'esm', loader, logLevel: 'silent',
});
const { model, catalog } = await import(pathToFileURL(join(tmp, 'b.mjs')).href);
catalog.registerCustomPart(data);
check('catalogue : seul le courant se règle',
  catalog.partDef('pompe').props?.map((p) => p.attr).join() === 'current',
  JSON.stringify(catalog.partDef('pompe').props));

const w = (n, a, ap, b, bp) => ({ id: `w${n}`, a: { partId: a, pin: ap }, b: { partId: b, pin: bp } });
const pompe = { id: 'P1', type: 'pompe', x: 0, y: 0, attrs: { voltage: '12', current: '0.5' } };
const alim = (volts, imax = 2) => ({ id: 'A1', type: 'alim', x: 0, y: 0, attrs: { voltage: String(volts), maxcurrent: String(imax) } });
const direct = (volts, inverse = false, imax = 2) => ({
  parts: [alim(volts, imax), pompe],
  wires: [w(1, 'A1', 'V+', 'P1', inverse ? '-' : '+'), w(2, 'A1', 'GND', 'P1', inverse ? '+' : '-')],
});
const etat = (d, duty) => model.motorStates(d, 5, duty)[0];

for (const [volts, debit, defaut] of [
  [0, 0], [3, 0, 'weak'], [5, 0, 'weak'], [6, 1 / 7, 'none'], [8.5, 0.5, 'none'],
  [12, 1, 'none'], [14, 1, 'none'], [15, 1, 'none'], [15.1, 0, 'overvolt'], [24, 0, 'overvolt'],
]) {
  const st = etat(direct(volts));
  check(`${volts} V : débit ${Math.round(debit * 100)} %${defaut ? `, ${defaut}` : ''}`,
    near(st.speed, debit) && (!defaut || st.fault === defaut), JSON.stringify(st));
}
check('fils inversés : même débit', near(etat(direct(12, true)).speed, 1), JSON.stringify(etat(direct(12, true))));
check('12 V : 0,5 A demandés', near(etat(direct(12)).amps, 0.5), String(etat(direct(12)).amps));
check('alim limitée à 0,2 A : courant insuffisant', etat(direct(12, false, 0.2)).fault === 'starved', JSON.stringify(etat(direct(12, false, 0.2))));
for (const [duty, debit] of [[0, 0], [0.4, 0], [0.5, 1 / 7], [0.75, 4 / 7], [1, 1]]) {
  const st = etat(direct(12), () => duty);
  check(`PWM ${duty * 100} % sous 12 V : débit ${Math.round(debit * 100)} %, sans erreur`,
    near(st.speed, debit) && st.fault === 'none', JSON.stringify(st));
}

// --- PWM à travers un transistor : la chaîne complète des schémas de test -----
// La broche n'alimente pas la pompe, elle commande la grille. Sans mesure du
// rapport cyclique, le modèle lit 0 ou 1 selon la phase : l'eau clignote.
const projet = async (chemin) =>
  JSON.parse(await (await JSZip.loadAsync(readFileSync(join(root, 'testkablix', chemin)))).file('diagram.json').async('string'));
const schemaUno = await projet('Arduino/pompe-uno/pompe-uno.projix');
check('Uno : broche de grille mesurée en rapport cyclique', model.pulseMonitorPins(schemaUno, 5).includes('9'),
  JSON.stringify(model.pulseMonitorPins(schemaUno, 5)));
const surPico = model.pulseMonitorPins(await projet('pompe-pico.projix'), 3.3);
check('Pico : broche de grille mesurée en rapport cyclique', surPico.includes('GP15'), JSON.stringify(surPico));

await esbuild.build({
  entryPoints: [join(root, 'src/webview/engines/avr.mts')], outfile: join(tmp, 'avr.mjs'),
  bundle: true, platform: 'node', format: 'esm', logLevel: 'silent',
});
const { AvrEngine } = await import(pathToFileURL(join(tmp, 'avr.mjs')).href);
for (const [valeur, debit] of [[100, 0], [150, (12 * 150 / 255 - 5) / 7], [200, (12 * 200 / 255 - 5) / 7]]) {
  // Vrai Timer1 : PWM 8 bits à correction de phase sur OC1A = D9, 490 Hz.
  const eng = new AvrEngine(Uint16Array.from([0xcfff]), null, 'avr328');
  eng.setPulseMonitors(model.pulseMonitorPins(schemaUno, 5));
  eng.cpu.writeData(0x24, 0x02); // DDRB : D9 en sortie
  eng.cpu.writeData(0x80, 0x81); // TCCR1A : COM1A1 + WGM10
  eng.cpu.writeData(0x81, 0x03); // TCCR1B : prédiviseur 64
  eng.cpu.writeData(0x89, 0);
  eng.cpu.writeData(0x88, valeur); // OCR1A
  const duty = (pin) => (eng.pulseActive(pin) ? eng.readPwmDuty(pin) : null);
  const debits = [];
  for (let image = 0; image < 40; image++) {
    const fin = eng.cpu.cycles + (13 + (image % 7)) * 16_000; // images irrégulières
    while (eng.cpu.cycles < fin) { avrInstruction(eng.cpu); eng.cpu.tick(); }
    // Même enchaînement que sim.mts : ponts commandés, puis état des moteurs.
    model.setActiveBridges([]);
    model.setActiveBridges(model.commandedBridges(schemaUno, (p) => eng.readDigital(p), 5, undefined, undefined, duty));
    const st = model.motorStates(schemaUno, 5, (p) => (p ? duty(p) ?? (eng.readDigital(p) ? 1 : 0) : 1)).find((s) => s.partId === 'Act1');
    if (image > 3) debits.push(st.speed);
  }
  model.setActiveBridges([]);
  eng.dispose?.();
  const [min, max] = [Math.min(...debits), Math.max(...debits)];
  check(`Uno, analogWrite(9, ${valeur}) : débit stable à ${Math.round(debit * 100)} %`,
    max - min < 0.01 && near(min, debit, 0.02), `min ${min.toFixed(3)} max ${max.toFixed(3)}`);
}

// --- 2. Affichage ------------------------------------------------------------
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
if (!chrome) {
  console.log('– Chrome introuvable, affichage non vérifié');
} else {
  const entry = `
import { registerCustomPart } from './src/webview/diagram/catalog.mts';
import './src/webview/composants/custom-part.mts';
const checks = [];
const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });
const finir = () => {
  const out = document.createElement('pre');
  out.id = 'measures';
  out.textContent = JSON.stringify(checks);
  document.body.appendChild(out);
};
try {
  const def = registerCustomPart(${JSON.stringify(data)});
  const el = document.createElement('kablix-custom-part');
  document.body.appendChild(el);
  el.definition = def;
  const couche = el.shadowRoot.querySelector('g[data-flow]') ?? [...el.shadowRoot.querySelectorAll('svg > g')].pop();
  const traces = [...couche.querySelectorAll('path')];
  const flots = traces.filter((p) => p.getAttribute('stroke-dasharray'));
  const visible = () => couche.style.display !== 'none';
  const anims = () => flots.map((p) => p.getAnimations()[0]);
  const cadence = () => Number(couche.dataset.flow);

  ok('deux tuyaux en eau', flots.length === 2, traces.length);
  ok('à l’arrêt : eau cachée', !visible());
  el.flow = 0.1;
  const lent = cadence();
  ok('débit 10 % : eau visible et en mouvement', visible() && anims().every((a) => a.playState === 'running'), anims().map((a) => a.playState));
  el.flow = 1;
  ok('débit 100 % : l’eau va plus vite', cadence() > lent * 3, lent + ' → ' + cadence());

  // Sens : l'axe va de droite à gauche, et le décalage des traits décroît
  // (un décalage qui décroît pousse les traits vers la FIN du tracé).
  for (const p of flots) {
    const a = p.getPointAtLength(0), b = p.getPointAtLength(p.getTotalLength());
    ok('tuyau tracé de droite à gauche', a.x > b.x, a.x + ' → ' + b.x);
    const anim = p.getAnimations()[0];
    anim.pause();
    anim.currentTime = 100;
    const d1 = parseFloat(getComputedStyle(p).strokeDashoffset);
    anim.currentTime = 600;
    const d2 = parseFloat(getComputedStyle(p).strokeDashoffset);
    ok('les traits avancent vers la fin du tracé', d2 < d1, d1 + ' → ' + d2);
  }
  // IN (droite) puis OUT (gauche).
  ok('IN est à droite de OUT', flots[0].getPointAtLength(0).x > flots[1].getPointAtLength(0).x);

  el.burned = true;
  ok('explosée : plus d’eau', !visible());
  el.burned = false;
  ok('remise à neuf : l’eau revient', visible());
  el.flow = 0;
  ok('débit nul : eau cachée, mouvement figé', !visible() && cadence() === 0);
} catch (e) {
  ok('exception : ' + e.message, false, String(e.stack).slice(0, 300));
}
finir();
`;
  const b = await esbuild.build({
    stdin: { contents: entry, resolveDir: root, loader: 'ts' },
    bundle: true, format: 'iife', write: false, loader, logLevel: 'silent',
  });
  const cache = join(root, 'node_modules', '.cache-pompe');
  mkdirSync(cache, { recursive: true });
  const page = join(cache, 'p.html');
  writeFileSync(page, `<!doctype html><meta charset=utf8><body><script>${b.outputFiles[0].text.replace(/<\/script/g, '<\\/script')}</script></body>`);
  const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=5000', '--dump-dom', pathToFileURL(page).href],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<pre id="measures"[^>]*>([\s\S]*?)<\/pre>/);
  if (!m) check('mesures relevées dans Chrome', false, 'aucune mesure dans le DOM');
  else for (const r of JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))) {
    check(r.name, r.ok, r.detail);
  }
}

console.log(failures ? `\n❌ ${failures} échec(s)` : '\n✅ Pompe : tout est bon');
process.exit(failures ? 1 : 0);
