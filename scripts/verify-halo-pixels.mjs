// Halos des LED de couleur en dégradé radial (priorité du 15/12, point 7 ; v2026.11.5.471).
// Vrais éléments <kablix-rgb-led>, <kablix-neopixel>, <kablix-neopixel-matrix>,
// <kablix-led-ring>, <kablix-led-strip> dans Chrome headless : aucun flou (ni filtre
// SVG, ni drop-shadow CSS), halo présent et de la bonne couleur quand la LED est
// allumée, masqué quand elle s'éteint, opacité au palier 1/32.
// Usage : node scripts/verify-halo-pixels.mjs
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let fails = 0;
const check = (name, ok) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}`); if (!ok) fails++; };

const CACHE = join(root, 'node_modules', '.cache-halo-pixels');
mkdirSync(CACHE, { recursive: true });
const entry = `
import '../../src/webview/composants/rgb-led-element.mjs';
import '../../src/webview/composants/neopixel-element.mjs';
import '../../src/webview/composants/neopixel-matrix-element.mjs';
import '../../src/webview/composants/led-ring-element.mjs';
import '../../src/webview/composants/led-strip-element.mjs';
import '../../src/webview/composants/led-element.mjs';
import '../../src/webview/composants/7segment-element.mjs';
import '../../src/webview/composants/led-bar-graph-element.mjs';
const TOUS = ['kablix-led', 'kablix-7segment', 'kablix-led-bar-graph', 'kablix-rgb-led', 'kablix-neopixel',
  'kablix-neopixel-matrix', 'kablix-led-ring', 'kablix-led-strip'];
const flous = (el) => el.renderRoot.querySelectorAll('filter, [filter]').length +
  [...el.renderRoot.querySelectorAll('*')].filter((n) => /drop-shadow|blur/.test(n.style?.filter ?? '')).length;
const halos = (el) => [...el.renderRoot.querySelectorAll('.kx-halo')].map((h) => ({
  vis: h.style.display !== 'none', op: h.getAttribute('opacity'), fill: h.getAttribute('fill'),
  coul: el.renderRoot.querySelector((h.getAttribute('fill') || '').slice(4, -1) || 'x')?.style.color,
}));
async function run() {
  const rgb = document.createElement('kablix-rgb-led');
  rgb.ledRed = 1;
  const neo = document.createElement('kablix-neopixel');
  neo.r = 0; neo.g = 1; neo.b = 0;
  const mx = document.createElement('kablix-neopixel-matrix');
  const ring = document.createElement('kablix-led-ring');
  const strip = document.createElement('kablix-led-strip');
  document.body.append(rgb, neo, mx, ring, strip);
  await Promise.all([rgb, neo, mx, ring, strip].map((e) => e.updateComplete));
  mx.setPixel(0, 0, { r: 0, g: 0, b: 1 });
  ring.setPixel(0, { r: 1, g: 0, b: 0 });
  ring.setPixel(1, { r: 0, g: 0.5, b: 0 });
  strip.setPixel(0, { r: 0, g: 0, b: 1 });
  strip.setPixel(1, { r: 1, g: 1, b: 0 });
  const res = {
    flous: [rgb, neo, mx, ring, strip].map(flous),
    rgbLueur: rgb.renderRoot.querySelector('#circle38')?.getAttribute('fill'),
    rgbCouleur: rgb.renderRoot.querySelector('#rgRgbLueur')?.getAttribute('color'),
    rgbPuce: rgb.renderRoot.querySelector('#circle35')?.getAttribute('fill'),
    neoLueur: neo.renderRoot.querySelector('#ellipse26')?.getAttribute('fill'),
    neoCouleur: neo.renderRoot.querySelector('#rgNeoLueur')?.style.color,
    mxFill: mx.renderRoot.querySelectorAll('g.pixel')[0]?.querySelectorAll('circle')[3]?.style.fill,
    mxCouleur: mx.renderRoot.querySelector('#kx-mx-0')?.style.color,
    ring1: halos(ring), strip1: halos(strip),
    ringFill: ring.renderRoot.querySelector('rect.pixel')?.style.fill,
  };
  // Halo du pixel 0 de l'anneau (rouge plein) : il sort bien du cadre du dessin.
  const sr = ring.renderRoot.querySelector('svg').getBoundingClientRect();
  const hr = ring.renderRoot.querySelector('.kx-halo').getBoundingClientRect();
  res.ringSort = hr.left < sr.left || hr.top < sr.top || hr.right > sr.right || hr.bottom > sr.bottom;
  ring.setPixel(0, { r: 0, g: 0, b: 0 });
  strip.reset();
  // Recette A10.3a (Frank, 22/12) : le halo ne doit pas être coupé au bord du dessin.
  // Le <svg> racine de chaque élément à halo laisse déborder (overflow visible) ; sans
  // LED allumée, rien de VISIBLE ne déborde du cadre (aucun dessin caché ne réapparaît ;
  // les lueurs éteintes, à opacité 0, sont écartées de la mesure).
  const eteints = TOUS.map((t) => document.createElement(t));
  document.body.append(...eteints);
  await Promise.all(eteints.map((e) => e.updateComplete));
  res.debord = eteints.map((e) => {
    const s = e.renderRoot.querySelector('svg');
    const invisibles = [...s.querySelectorAll('[opacity="0"]')];
    invisibles.forEach((n) => { n.style.display = 'none'; });
    const vb = s.viewBox.baseVal, bb = s.getBBox();
    invisibles.forEach((n) => { n.style.display = ''; });
    // TOUS les <svg> : celui du gabarit ET celui du dessin importé, imbriqué (il coupait aussi).
    const ovs = [...e.renderRoot.querySelectorAll('svg')].map((n) => getComputedStyle(n).overflow);
    return { t: e.localName, ov: ovs.every((o) => o === 'visible') ? 'visible' : ovs.join('/'),
      dedans: bb.x >= vb.x - 0.5 && bb.y >= vb.y - 0.5 && bb.x + bb.width <= vb.x + vb.width + 0.5 && bb.y + bb.height <= vb.y + vb.height + 0.5,
      bb: [bb.x, bb.y, bb.width, bb.height].map((v) => +v.toFixed(1)), vb: [vb.x, vb.y, vb.width, vb.height] };
  });
  res.ring2 = halos(ring);
  res.strip2 = halos(strip);
  strip.leds = 12; // gabarit refait : halos refaits à la demande
  await strip.updateComplete;
  strip.setPixel(11, { r: 0, g: 1, b: 0 });
  res.strip3 = halos(strip);
  const out = document.createElement('pre');
  out.id = 'measures';
  out.textContent = JSON.stringify(res);
  document.body.appendChild(out);
}
run();
`;
writeFileSync(join(CACHE, 'e.mjs'), entry);
const b = await esbuild.build({ entryPoints: [join(CACHE, 'e.mjs')], bundle: true, format: 'iife', write: false, loader: { '.svg': 'text', '.webp': 'dataurl' }, absWorkingDir: root, logLevel: 'silent' });
writeFileSync(join(CACHE, 'p.html'), `<!doctype html><meta charset=utf8><body><script>${b.outputFiles[0].text}</script></body>`);
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome) { console.log('Chrome introuvable — banc sauté'); process.exit(0); }
const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=15000', '--dump-dom', `file:///${join(CACHE, 'p.html').replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const m = dom.match(/<pre id="measures"[^>]*>([^<]+)<\/pre>/);
const r = m ? JSON.parse(m[1].replace(/&quot;/g, '"')) : null;
if (process.argv.includes('--brut')) console.log(JSON.stringify(r, null, 1));
check('mesures relevées', !!r);
if (r) {
  check('aucun flou (filtre SVG ou drop-shadow) dans les 5 éléments', r.flous.every((n) => n === 0));
  check('LED RGB : lueur en dégradé, couleur rouge posée sur le dégradé, puces en dégradé',
    r.rgbLueur === 'url(#rgRgbLueur)' && /^rgb\(255, 0, 0\)$/.test(r.rgbCouleur ?? '') && r.rgbPuce === 'url(#rgRgbR)');
  check('NeoPixel : lueur en dégradé, couleur verte posée sur le dégradé',
    r.neoLueur === 'url(#rgNeoLueur)' && /^rgb\(0, 255, 0\)$/.test(r.neoCouleur ?? ''));
  check('matrice : lueur du pixel 0 en dégradé propre, bleue',
    /url\("?#kx-mx-0"?\)/.test(r.mxFill ?? '') && /^rgb\(0, 0, 255\)$/.test(r.mxCouleur ?? ''));
  check('anneau : 2 halos, rouge plein (opacité 1) et vert à moitié (0,5)',
    r.ring1.length === 2 && r.ring1[0].vis && r.ring1[0].op === '1' && /^rgb\(255, 0, 0\)$/.test(r.ring1[0].coul ?? '') &&
    r.ring1[1].op === '0.5' && /^rgb\(0, 255, 0\)$/.test(r.ring1[1].coul ?? ''));
  check('anneau : boîtier toujours teinté', /rgb\(255, 0, 0\)/.test(r.ringFill ?? ''));
  check('anneau : le halo d\'une LED du bord sort du cadre du dessin', r.ringSort === true);
  for (const d of r.debord ?? []) {
    check(`${d.t} : halo non coupé au bord (overflow ${d.ov})`, d.ov === 'visible');
    check(`${d.t} : éteint, rien ne déborde du cadre (dessin ${d.bb.join(' ')} / cadre ${d.vb.join(' ')})`, d.dedans);
  }
  check('anneau : LED éteinte → son halo masqué, l\'autre reste', r.ring2.length === 2 && !r.ring2[0].vis && r.ring2[1].vis);
  check('ruban : 2 halos, bleu et jaune', r.strip1.length === 2 && r.strip1.every((h) => h.vis) &&
    /^rgb\(0, 0, 255\)$/.test(r.strip1[0].coul ?? '') && /^rgb\(255, 255, 0\)$/.test(r.strip1[1].coul ?? ''));
  check('ruban : reset() masque tous les halos', r.strip2.length === 2 && r.strip2.every((h) => !h.vis));
  check('ruban : nombre de LED changé → anciens halos retirés, nouveau halo posé',
    r.strip3.length === 1 && r.strip3[0].vis && /^rgb\(0, 255, 0\)$/.test(r.strip3[0].coul ?? ''));
}
console.log(fails ? `\n${fails} échec(s)` : '\nTout est vert.');
process.exit(fails ? 1 : 0);
