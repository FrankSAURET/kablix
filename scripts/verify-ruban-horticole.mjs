// Vérifie le ruban LED horticole (paquet `ruban-horticole.kompix`, kind 'motor' +
// bloc `lightStrip`) :
//  1. le modèle : tout ou rien selon la tension, polarité, courant selon la
//     longueur, PWM jugé sur la crête, aucune diode de roue libre exigée ;
//  2. l'affichage, dans Chrome : même dessin que le ruban natif `kablix-led-strip`
//     à nombre de LED égal, LED rouges et bleues en alternance, éteintes s'il a grillé.
// Le manifeste et le dessin viennent du VRAI paquet, pas d'une copie.
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'kablix-ruban-'));
const loader = { '.svg': 'text', '.webp': 'dataurl' };

let failures = 0;
const check = (label, ok, detail = '') => {
  console.log(`${ok ? '✅' : '❌'} ${label}${ok ? '' : ` — ${detail}`}`);
  if (!ok) failures++;
};
const near = (a, b, eps = 0.005) => Number.isFinite(a) && Math.abs(a - b) < eps;

const zip = await JSZip.loadAsync(readFileSync(join(root, 'kablix_components', 'ruban-horticole.kompix')));
const manifest = JSON.parse(await zip.file('manifest.json').async('string'));
const svg = await zip.file('schema.svg').async('string');
const data = { ...manifest, svg };

check('paquet : pattes - puis +, sur la grille',
  manifest.pins.map((p) => p.name).join() === '-,+' && manifest.pins.every((p) => p.x % 10 === 0 && p.y % 10 === 0),
  JSON.stringify(manifest.pins));
check('paquet : fiche FR embarquée', !!zip.file('help/fr.md') && !!zip.file('help/ruban-horticole.webp'));

// --- 1. Modèle ---------------------------------------------------------------
await esbuild.build({
  stdin: {
    contents: "export * as model from './src/webview/diagram/model.mts';\nexport * as catalog from './src/webview/diagram/catalog.mts';\nexport * as refs from './src/webview/diagram/refnames.mts';\n",
    resolveDir: root, loader: 'ts',
  },
  outfile: join(tmp, 'b.mjs'), bundle: true, platform: 'node', format: 'esm', loader, logLevel: 'silent',
});
const { model, catalog, refs } = await import(pathToFileURL(join(tmp, 'b.mjs')).href);
catalog.registerCustomPart(data);
check('catalogue : seule la longueur se règle',
  catalog.partDef('ruban-horticole').props?.map((p) => p.attr).join() === 'length',
  JSON.stringify(catalog.partDef('ruban-horticole').props));
check('repère : celui des LED', refs.refFamily('ruban-horticole') === 'led', refs.refFamily('ruban-horticole'));

const w = (n, a, ap, b, bp) => ({ id: `w${n}`, a: { partId: a, pin: ap }, b: { partId: b, pin: bp } });
const ruban = (length = 1) => ({ id: 'L1', type: 'ruban-horticole', x: 0, y: 0, attrs: { voltage: '12', length: String(length) } });
const alim = (volts, imax) => ({ id: 'A1', type: 'alim', x: 0, y: 0, attrs: { voltage: String(volts), maxcurrent: String(imax) } });
const direct = (volts, { inverse = false, imax = 10, length = 1 } = {}) => ({
  parts: [alim(volts, imax), ruban(length)],
  wires: [w(1, 'A1', 'V+', 'L1', inverse ? '-' : '+'), w(2, 'A1', 'GND', 'L1', inverse ? '+' : '-')],
});
const etat = (d, duty) => model.motorStates(d, 5, duty)[0];

for (const [volts, allume, defaut] of [
  [0, 0, 'none'], [5, 0, 'weak'], [8.9, 0, 'weak'], [9, 1, 'none'], [12, 1, 'none'],
  [15, 1, 'none'], [15.1, 0, 'overvolt'], [24, 0, 'overvolt'],
]) {
  const st = etat(direct(volts));
  check(`${volts} V : ${allume ? 'allumé' : 'éteint'}, ${defaut}`, st.speed === allume && st.fault === defaut, JSON.stringify(st));
}
const envers = etat(direct(12, { inverse: true }));
check('à l’envers : éteint, aucun courant', envers.speed === 0 && envers.amps === 0 && envers.fault === 'none', JSON.stringify(envers));
for (const m of [1, 2, 3, 4, 5]) {
  const st = etat(direct(12, { length: m }));
  check(`${m} m : ${m} A sous 12 V`, near(st.amps, m), String(st.amps));
}
const court = etat(direct(12, { length: 3, imax: 2 }));
check('3 m sur 2 A : courant insuffisant, 3 A demandés pour 2 A',
  court.fault === 'starved' && near(court.demandAmps, 3) && near(court.supplyAmps, 2), JSON.stringify(court));
check('PWM 0 % : éteint sans erreur', (({ speed, fault }) => speed === 0 && fault === 'none')(etat(direct(12), () => 0)));

// Commande par transistor : bipolaire SANS diode de roue libre, puis en PWM.
const npn = (attrs = {}) => ({
  parts: [
    { id: 'U1', type: 'uno', x: 0, y: 0, attrs: {} }, alim(12, 5), ruban(1),
    { id: 'R1', type: 'resistor', x: 0, y: 0, attrs: { value: '100' } },
    { id: 'T1', type: 'transistor', x: 0, y: 0, attrs: { gain: '100', icmax: '5', vcemax: '60', symbol: 'npn', schema: 'npn', e: '1', b: '2', c: '3', ...attrs } },
  ],
  wires: [
    w(1, 'U1', '9', 'R1', '1'), w(2, 'R1', '2', 'T1', 'B'), w(3, 'T1', 'E', 'U1', 'GND.1'),
    w(4, 'T1', 'C', 'L1', '-'), w(5, 'L1', '+', 'A1', 'V+'), w(6, 'A1', 'GND', 'U1', 'GND.2'),
  ],
});
const commande = (d, haut, duty) => {
  const lire = (p) => p === '9' && haut;
  const rc = duty === undefined ? undefined : (p) => (p === '9' ? duty : null);
  model.setActiveBridges([]);
  model.setActiveBridges(model.commandedBridges(d, lire, 5, undefined, undefined, rc));
  const st = model.motorStates(d, 5, (p) => (p === '9' ? duty ?? (haut ? 1 : 0) : 1))[0];
  model.setActiveBridges([]);
  return st;
};
const passant = commande(npn(), true);
check('transistor sans diode de roue libre : allumé, transistor intact',
  passant.speed === 1 && passant.fault === 'none' && !passant.blownTransistorId, JSON.stringify(passant));
check('transistor bloqué : éteint', commande(npn(), false).speed === 0);
for (const duty of [0.05, 0.5, 1]) {
  const st = commande(npn(), true, duty);
  check(`PWM ${duty * 100} % par transistor : allumé, courant moyen ${duty} A environ`,
    st.speed === 1 && st.fault === 'none' && near(st.amps, duty * passant.amps, 0.01), JSON.stringify(st));
}
check('PWM 0 % par transistor : éteint sans erreur', (({ speed, fault }) => speed === 0 && fault === 'none')(commande(npn(), true, 0)));
const bride = commande(npn({ gain: '2' }), true);
check('transistor de gain trop faible : accusé, ruban éteint',
  bride.fault === 'saturated' && bride.faultPartId === 'T1' && bride.speed === 0, JSON.stringify(bride));

// Broche de carte en direct : 40 mA au plus.
const broche = {
  parts: [{ id: 'U1', type: 'uno', x: 0, y: 0, attrs: {} }, ruban(1)],
  wires: [w(1, 'U1', '9', 'L1', '+'), w(2, 'L1', '-', 'U1', 'GND.1')],
};
const surBroche = etat(broche, () => 1);
check('broche de carte en direct : courant insuffisant, broche désignée',
  surBroche.fault === 'starved' && surBroche.byPin === true, JSON.stringify(surBroche));

// --- 2. Affichage ------------------------------------------------------------
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
if (!chrome) {
  console.log('– Chrome introuvable, affichage non vérifié');
} else {
  const entry = `
import { registerCustomPart } from './src/webview/diagram/catalog.mts';
import './src/webview/composants/custom-part.mts';
import './src/webview/composants/led-strip-element.mts';
const checks = [];
const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });
const finir = () => {
  const out = document.createElement('pre');
  out.id = 'measures';
  out.textContent = JSON.stringify(checks);
  document.body.appendChild(out);
};
(async () => {
try {
  const el = document.createElement('kablix-custom-part');
  document.body.appendChild(el);
  el.definition = registerCustomPart(${JSON.stringify(data)});
  const pixels = [...el.shadowRoot.querySelectorAll('.pixel')];

  // Même dessin que le ruban natif, à nombre de LED égal.
  const natif = document.createElement('kablix-led-strip');
  natif.leds = pixels.length;
  document.body.appendChild(natif);
  await natif.updateComplete;
  const formes = (r) => [...r.querySelectorAll('svg path, svg rect, svg circle')];
  const trait = (p) => ['d', 'stroke', 'stroke-width', 'stroke-linejoin', 'stroke-linecap'].map((a) => p.getAttribute(a)).join('|');
  const led = (p) => ['x', 'y', 'width', 'height', 'rx', 'transform', 'fill', 'stroke', 'stroke-width'].map((a) => p.getAttribute(a)).join('|');
  const tours = (r) => formes(r).filter((p) => p.getAttribute('stroke-linejoin') === 'round').map(trait).join('\\n');
  const leds = (r) => [...r.querySelectorAll('rect.pixel')].map(led).join('\\n');
  ok('des LED à comparer', pixels.length >= 2, pixels.length);
  ok('spirale identique au ruban natif', tours(el.shadowRoot) === tours(natif.renderRoot), tours(el.shadowRoot) + ' ≠ ' + tours(natif.renderRoot));
  ok('LED identiques au ruban natif', leds(el.shadowRoot) === leds(natif.renderRoot), leds(el.shadowRoot).slice(0, 200));
  const a = el.shadowRoot.querySelector('svg').getBoundingClientRect(), b = natif.renderRoot.querySelector('svg').getBoundingClientRect();
  ok('même taille', Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 1, a.width + 'x' + a.height + ' / ' + b.width + 'x' + b.height);

  const couleur = (p) => getComputedStyle(p).fill;
  const canaux = (p) => couleur(p).match(/\\d+/g).map(Number);
  const blanches = () => pixels.every((p) => couleur(p) === 'rgb(255, 255, 255)' && getComputedStyle(p).filter === 'none');
  ok('au départ : éteint', blanches(), pixels.map(couleur));
  el.lit = true;
  ok('allumé : rouge et bleu en alternance',
    pixels.every((p, i) => { const [r, , bl] = canaux(p); return i % 2 ? bl > r + 100 : r > bl + 100; }), pixels.map(couleur));
  ok('allumé : halo sur chaque LED', pixels.every((p) => getComputedStyle(p).filter.includes('drop-shadow')));
  el.burned = true;
  ok('grillé : éteint', blanches());
  el.burned = false;
  ok('remis à neuf : rallumé', !blanches());
  el.lit = false;
  ok('coupé : éteint', blanches());
} catch (e) {
  ok('exception : ' + e.message, false, String(e.stack).slice(0, 300));
}
finir();
})();
`;
  const b = await esbuild.build({
    stdin: { contents: entry, resolveDir: root, loader: 'ts' },
    bundle: true, format: 'iife', write: false, loader, logLevel: 'silent',
  });
  const cache = join(root, 'node_modules', '.cache-ruban');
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

console.log(failures ? `\n❌ ${failures} échec(s)` : '\n✅ Ruban LED horticole : tout est bon');
process.exit(failures ? 1 : 0);
