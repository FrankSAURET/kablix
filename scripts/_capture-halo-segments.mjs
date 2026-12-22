// Planche du halo des segments (priorité du 15/12, point 6) : les VRAIS éléments
// <kablix-7segment> (1, 2 et 4 chiffres, couleurs) et <kablix-led-bar-graph>
// (palettes GYR et BCYR, rouge), en simulation, sur fond sombre et sur fond clair,
// agrandis ×3. Sert aux images avant / après montrées à Frank.
// Usage : node scripts/_capture-halo-segments.mjs <sortie.png>
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'node_modules', '.cache-bench', 'capture-halo-segments');
const sortie = resolve(ROOT, process.argv[2] ?? join(CACHE, 'halo-segments.png'));
const Z = 3; // agrandissement

// Chiffres affichés : « 8. » plein, « 4 » à demi-luminosité, « 7 » faible.
const entry = `
import '../../../src/webview/composants/7segment-element.mjs';
import '../../../src/webview/composants/led-bar-graph-element.mjs';
const HUIT = [1, 1, 1, 1, 1, 1, 1, 1];
const QUATRE = [0, 1, 1, 0, 0, 1, 1, 0].map((v) => v * 0.5);
const SEPT = [1, 1, 1, 0, 0, 0, 0, 0].map((v) => v * 0.15);
const UN = [0, 1, 1, 0, 0, 0, 0, 0];
for (const fond of ['#1e1e1e', '#ffffff']) {
  const p = document.createElement('div');
  p.style.cssText = 'display:inline-block;vertical-align:top;padding:8px;background:' + fond;
  const g = document.createElement('div');
  g.style.cssText = 'zoom:${Z};display:flex;flex-wrap:wrap;gap:6px;width:330px;align-items:flex-start';
  const seg = (digits, color, values, colon) => {
    const el = document.createElement('kablix-7segment');
    el.setAttribute('simulating', '');
    el.digits = digits; el.color = color; el.values = values;
    if (colon) el.colon = 'true';
    g.appendChild(el);
  };
  seg(1, 'red', HUIT); seg(1, 'green', QUATRE); seg(1, 'blue', SEPT); seg(1, 'yellow', UN); seg(1, 'white', HUIT);
  seg(2, 'red', [...HUIT, ...QUATRE]);
  seg(4, 'red', [...HUIT, ...QUATRE, ...SEPT, ...UN], true);
  for (const [color, vals] of [['GYR', [1,1,1,1,1,1,1,1,1,1]], ['BCYR', [1,1,1,1,1,0.5,0.5,0.15,0.15,0]], ['red', [1,0.8,0.6,0.4,0.25,0.1,1/32,0,1,1]]]) {
    const b = document.createElement('kablix-led-bar-graph');
    b.color = color; b.values = vals;
    g.appendChild(b);
  }
  p.appendChild(g);
  document.body.appendChild(p);
}
`;

mkdirSync(CACHE, { recursive: true });
mkdirSync(dirname(sortie), { recursive: true });
writeFileSync(join(CACHE, 'e.mjs'), entry);
const b = await esbuild({
	entryPoints: [join(CACHE, 'e.mjs')], bundle: true, format: 'iife', write: false,
	loader: { '.svg': 'text', '.webp': 'dataurl', '.png': 'dataurl' }, absWorkingDir: ROOT,
});
const page = join(CACHE, 'p.html');
writeFileSync(page, `<!doctype html><meta charset=utf8><body style="margin:0;background:#888;white-space:nowrap">` +
	`<script>${b.outputFiles[0].text}</script></body>`);

const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome) { console.log('Chrome introuvable — capture sautée'); process.exit(0); }
const largeur = 2 * (330 * Z + 16);
const hauteur = 310 * Z + 16;
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
	`--user-data-dir=${join(CACHE, 'profil')}`, '--virtual-time-budget=3000',
	`--screenshot=${sortie}`, `--window-size=${largeur},${hauteur}`,
	`file:///${page.replace(/\\/g, '/')}`], { stdio: 'ignore' });
console.log('Planche :', sortie);
