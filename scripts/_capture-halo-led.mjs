// Planche de comparaison du halo des LED (priorité du 15/12, point 5) : le VRAI
// élément <kablix-led>, six couleurs × six luminosités, sur fond sombre et sur
// fond clair, agrandi ×3. Sert aux images avant / après montrées à Frank.
// Usage : node scripts/_capture-halo-led.mjs <sortie.png>
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'node_modules', '.cache-bench', 'capture-halo');
const sortie = resolve(ROOT, process.argv[2] ?? join(CACHE, 'halo.png'));

const COULEURS = ['red', 'green', 'blue', 'yellow', 'orange', 'white'];
const LUMS = [0, 1 / 32, 0.1, 0.25, 0.5, 1];
const Z = 3; // agrandissement

const entry = `
import '../../../src/webview/composants/led-element.mjs';
const COULEURS = ${JSON.stringify(COULEURS)}, LUMS = ${JSON.stringify(LUMS)};
for (const fond of ['#1e1e1e', '#ffffff']) {
  const p = document.createElement('div');
  p.style.cssText = 'display:inline-block;vertical-align:top;padding:8px 14px;background:' + fond;
  const t = document.createElement('div');
  t.style.cssText = 'font:12px sans-serif;color:' + (fond === '#ffffff' ? '#333' : '#ccc') + ';display:grid;grid-template-columns:repeat(' + LUMS.length + ',${30 * Z}px);text-align:center';
  for (const l of LUMS) { const c = document.createElement('div'); c.textContent = l ? (l < 0.05 ? '1/32' : String(l)) : 'éteinte'; t.appendChild(c); }
  p.appendChild(t);
  const g = document.createElement('div');
  g.style.cssText = 'zoom:${Z};display:grid;grid-template-columns:repeat(' + LUMS.length + ',30px)';
  for (const col of COULEURS) for (const l of LUMS) {
    const el = document.createElement('kablix-led');
    el.color = col; el.value = l > 0; el.brightness = l;
    g.appendChild(el);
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
writeFileSync(page, `<!doctype html><meta charset=utf8><body style="margin:0;background:#888">` +
	`<script>${b.outputFiles[0].text}</script></body>`);

const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome) { console.log('Chrome introuvable — capture sautée'); process.exit(0); }
const largeur = 2 * (LUMS.length * 30 * Z + 28);
const hauteur = COULEURS.length * 50 * Z + 40;
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
	`--user-data-dir=${join(CACHE, 'profil')}`, '--virtual-time-budget=3000',
	`--screenshot=${sortie}`, `--window-size=${largeur},${hauteur}`,
	`file:///${page.replace(/\\/g, '/')}`], { stdio: 'ignore' });
console.log(`→ ${sortie}`);
