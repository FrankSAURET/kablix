// Vérifie le fin de course (paquet `fin-de-course.kompix`, bloc `limitSwitch`) :
//  1. le modèle : au repos COM ↔ NC, levier appuyé COM ↔ NO ; les contacts
//     conduisent dans les deux sens ;
//  2. l'affichage, dans Chrome : levier appuyé, la tige grise pivote vers le
//     boîtier et le bouton rouge s'enfonce ; relâché, le dessin revient tel quel ;
//     en simulation le dessin s'actionne comme un poussoir (Ctrl = maintenu),
//     hors simulation non ;
//  3. les entrées du microcontrôleur câblées sur NO/NC suivent le levier.
// Le manifeste et le dessin viennent du VRAI paquet, pas d'une copie.
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'kablix-fdc-'));
const loader = { '.svg': 'text', '.webp': 'dataurl' };

let failures = 0;
const check = (label, ok, detail = '') => {
  console.log(`${ok ? '✅' : '❌'} ${label}${ok ? '' : ` — ${detail}`}`);
  if (!ok) failures++;
};

const zip = await JSZip.loadAsync(readFileSync(join(root, 'kablix_components', 'fin-de-course.kompix')));
const manifest = JSON.parse(await zip.file('manifest.json').async('string'));
const svg = await zip.file('schema.svg').async('string');
const data = { ...manifest, svg };

check('paquet : Béta (experimental)', manifest.experimental === true);
check('paquet : pattes COM, NO, NC', manifest.pins.map((p) => p.name).sort().join() === 'COM,NC,NO', JSON.stringify(manifest.pins));
check('paquet : pattes sur la grille de 10 px', manifest.pins.every((p) => p.x % 10 === 0 && p.y % 10 === 0), JSON.stringify(manifest.pins));
check('paquet : bloc limitSwitch', manifest.limitSwitch?.com === 'COM' && manifest.limitSwitch?.no === 'NO' && manifest.limitSwitch?.nc === 'NC', JSON.stringify(manifest.limitSwitch));
check('paquet : levier actionnable au clic', manifest.control?.type === 'switch' && manifest.control?.click === true);

// --- 1. Modèle ---------------------------------------------------------------
await esbuild.build({
  stdin: {
    contents: "export * as model from './src/webview/diagram/model.mts';\nexport * as catalog from './src/webview/diagram/catalog.mts';\nexport { refFamily } from './src/webview/diagram/refnames.mts';\n",
    resolveDir: root, loader: 'ts',
  },
  outfile: join(tmp, 'b.mjs'), bundle: true, platform: 'node', format: 'esm', loader, logLevel: 'silent',
});
const { model, catalog, refFamily } = await import(pathToFileURL(join(tmp, 'b.mjs')).href);
catalog.registerCustomPart(data);
check('repère : famille des interrupteurs', refFamily('fin-de-course') === 'switch', refFamily('fin-de-course'));

const w = (n, a, ap, b, bp) => ({ id: `w${n}`, a: { partId: a, pin: ap }, b: { partId: b, pin: bp } });

/**
 * Montage : une LED par contact. `inverse` = false : 5 V sur COM, LED côté NC
 * (L1) et côté NO (L2) ; true : le courant entre par NC/NO et ressort par COM.
 */
const montage = ({ carte = 'uno', inverse = false } = {}) => {
  const plus = carte === 'pico' ? '3V3' : '5V';
  const fils = inverse
    ? [
      w(1, 'U1', plus, 'R1', '1'), w(2, 'R1', '2', 'L1', 'A'), w(3, 'L1', 'C', 'S1', 'NC'),
      w(4, 'U1', plus, 'R2', '1'), w(5, 'R2', '2', 'L2', 'A'), w(6, 'L2', 'C', 'S1', 'NO'),
      w(7, 'S1', 'COM', 'U1', 'GND.1'),
    ]
    : [
      w(1, 'U1', plus, 'S1', 'COM'),
      w(2, 'S1', 'NC', 'R1', '1'), w(3, 'R1', '2', 'L1', 'A'), w(4, 'L1', 'C', 'U1', 'GND.1'),
      w(5, 'S1', 'NO', 'R2', '1'), w(6, 'R2', '2', 'L2', 'A'), w(7, 'L2', 'C', 'U1', 'GND.2'),
    ];
  return {
    parts: [
      { id: 'U1', type: carte, x: 0, y: 0 },
      { id: 'S1', type: 'fin-de-course', x: 400, y: 0 },
      { id: 'R1', type: 'resistor', x: 600, y: 0, attrs: { value: '220' } },
      { id: 'L1', type: 'led', x: 700, y: 0, attrs: { color: 'green' } },
      { id: 'R2', type: 'resistor', x: 600, y: 100, attrs: { value: '220' } },
      { id: 'L2', type: 'led', x: 700, y: 100, attrs: { color: 'red' } },
    ],
    wires: fils,
  };
};

const jouer = (d, appuye) => {
  const ponts = model.manualContacts(d, { limitPressed: (id) => id === 'S1' && appuye });
  model.setActiveBridges(ponts);
  const r = { ponts, l1: model.ledOn(d, 'L1', () => false), l2: model.ledOn(d, 'L2', () => false) };
  model.setActiveBridges([]);
  return r;
};
for (const carte of ['uno', 'pico']) {
  for (const inverse of [false, true]) {
    const nom = `${carte === 'uno' ? 'Uno 5 V' : 'Pico 3,3 V'}${inverse ? ', courant vers COM' : ''}`;
    const repos = jouer(montage({ carte, inverse }), false);
    check(`${nom}, repos : NC allumée, NO éteinte`, repos.l1 && !repos.l2, JSON.stringify(repos));
    const appui = jouer(montage({ carte, inverse }), true);
    check(`${nom}, appuyé : NO allumée, NC éteinte`, !appui.l1 && appui.l2, JSON.stringify(appui));
  }
}
check('contact : sans perte et dans les deux sens',
  jouer(montage(), true).ponts.every((p) => !p.oneWay && !p.drop && !p.ohms), JSON.stringify(jouer(montage(), true).ponts));

// Broches du microcontrôleur : COM à la masse, NO et NC sur deux entrées à
// rappel au plus. Les ponts seuls ne les pilotaient pas : rien ne se passait
// dans le programme (Frank, fin-de-course-pico, 22/12/2026).
for (const [carte, gnd, pNo, pNc] of [['uno', 'GND.1', '2', '3'], ['pico', 'GND.8', 'GP14', 'GP15']]) {
  const d = {
    parts: [{ id: 'U1', type: carte, x: 0, y: 0 }, { id: 'S1', type: 'fin-de-course', x: 400, y: 0 }],
    wires: [w(1, 'S1', 'COM', 'U1', gnd), w(2, 'S1', 'NO', 'U1', pNo), w(3, 'S1', 'NC', 'U1', pNc)],
  };
  const liens = model.slideSwitchBindings(d).filter((b) => b.partId === 'S1');
  const niveau = (pin, pos) => liens.find((b) => b.mcuPin === pin)?.levels?.[pos];
  check(`${carte} : NO et NC liés aux entrées ${pNo}/${pNc}`, liens.length === 2 && liens.every((b) => b.limit), JSON.stringify(liens));
  check(`${carte}, repos : NO haut, NC bas`, niveau(pNo, 0) === true && niveau(pNc, 0) === false, JSON.stringify(liens));
  check(`${carte}, appuyé : NO bas, NC haut`, niveau(pNo, 1) === false && niveau(pNc, 1) === true, JSON.stringify(liens));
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
  const svg = el.shadowRoot.querySelector('svg');
  const levier = el.shadowRoot.querySelector('#path5-7');
  const bouton = el.shadowRoot.querySelector('#rect5-51');
  // Boîte d'une forme dans le repère du dessin (viewBox), relevée sur les
  // points de son contour : la boîte locale, une fois tournée, gonflerait.
  const boite = (f) => {
    const m = svg.getScreenCTM().inverse().multiply(f.getScreenCTM());
    const n = 200, long = f.getTotalLength();
    const pts = Array.from({ length: n + 1 }, (_, i) => f.getPointAtLength((long * i) / n))
      .map((p) => new DOMPoint(p.x, p.y).matrixTransform(m));
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  };
  const r = (b) => [b.x0, b.y0, b.x1, b.y1].map((v) => v.toFixed(2)).join(',');
  const L0 = boite(levier), B0 = boite(bouton);
  const t0 = [levier.getAttribute('transform'), bouton.getAttribute('transform')];

  el.setAttribute('simulating', '');
  el.switchOn = true;
  const L1 = boite(levier), B1 = boite(bouton);
  ok('appuyé : le levier descend vers le boîtier', L1.y0 > L0.y0 + 1.5, r(L0) + ' → ' + r(L1));
  ok('appuyé : le levier garde son pivot', Math.abs(L1.x0 - L0.x0) < 0.6 && Math.abs(L1.y1 - L0.y1) < 0.6, r(L0) + ' → ' + r(L1));
  ok('appuyé : le bouton rouge s’enfonce (base fixe)', B1.y1 - B1.y0 < (B0.y1 - B0.y0) * 0.4 && Math.abs(B1.y1 - B0.y1) < 0.05, r(B0) + ' → ' + r(B1));

  el.switchOn = false;
  ok('relâché : dessin d’origine', levier.getAttribute('transform') === t0[0] && bouton.getAttribute('transform') === t0[1],
    levier.getAttribute('transform') + ' / ' + bouton.getAttribute('transform'));

  // Geste de poussoir : enfoncé = appuyé, relâché = relevé, Ctrl au relâcher =
  // maintenu ; chaque changement émet « input » pour sim.mts. (Le geste RÉEL se
  // prouve dans verify-souris §14 ; ici, la logique.)
  let inputs = 0;
  el.addEventListener('input', () => inputs++);
  ok('simulation : pas de case à cocher', !el.shadowRoot.querySelector('input[type=checkbox]'));
  const cadre = el.shadowRoot.querySelector('.frame');
  const geste = (type, ctrlKey = false) =>
    cadre.dispatchEvent(new PointerEvent(type, { bubbles: true, composed: true, button: 0, ctrlKey, metaKey: ctrlKey }));
  geste('pointerdown');
  ok('simulation, bouton enfoncé : levier appuyé', el.switchOn === true && inputs === 1, el.switchOn + ' / ' + inputs);
  geste('pointerup');
  ok('simulation, bouton relâché : levier relevé', el.switchOn === false && inputs === 2, el.switchOn + ' / ' + inputs);
  geste('pointerdown'); geste('pointerup', true);
  ok('simulation, Ctrl+clic : levier maintenu', el.switchOn === true && inputs === 3, el.switchOn + ' / ' + inputs);
  geste('pointerdown'); geste('pointerup');
  ok('simulation, clic suivant : levier relâché', el.switchOn === false && inputs === 4, el.switchOn + ' / ' + inputs);
  geste('pointerdown'); geste('pointerup', true);
  el.removeAttribute('simulating');
  ok('fin de simulation : un levier maintenu se relève', el.switchOn === false, String(el.switchOn));
  geste('pointerdown');
  ok('hors simulation : le clic ne fait rien', el.switchOn === false && inputs === 5, el.switchOn + ' / ' + inputs);
} catch (e) {
  ok('exception : ' + e.message, false, String(e.stack).slice(0, 300));
}
finir();
`;
  const b = await esbuild.build({
    stdin: { contents: entry, resolveDir: root, loader: 'ts' },
    bundle: true, format: 'iife', write: false, loader, logLevel: 'silent',
  });
  const cache = join(root, 'node_modules', '.cache-fin-de-course');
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

console.log(failures ? `\n❌ ${failures} échec(s)` : '\n✅ Fin de course : tout est bon');
process.exit(failures ? 1 : 0);
