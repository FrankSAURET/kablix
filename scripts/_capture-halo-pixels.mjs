// Planche du halo des LED de couleur (priorité du 15/12, point 7) : les VRAIS éléments
// <kablix-rgb-led>, <kablix-neopixel>, <kablix-neopixel-matrix>, <kablix-led-ring> et
// <kablix-led-strip>, plusieurs couleurs à trois luminosités (plein, moitié, faible),
// sur fond sombre et sur fond clair, agrandis ×3. Sert aux images avant / après montrées à Frank.
// Usage : node scripts/_capture-halo-pixels.mjs <sortie.png>
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'node_modules', '.cache-bench', 'capture-halo-pixels');
const sortie = resolve(ROOT, process.argv[2] ?? join(CACHE, 'halo-pixels.png'));
const Z = 3; // agrandissement
const L = 420; // largeur d'un panneau avant agrandissement

const entry = `
import '../../../src/webview/composants/rgb-led-element.mjs';
import '../../../src/webview/composants/neopixel-element.mjs';
import '../../../src/webview/composants/neopixel-matrix-element.mjs';
import '../../../src/webview/composants/led-ring-element.mjs';
import '../../../src/webview/composants/led-strip-element.mjs';
const TEINTES = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 1], [1, 1, 0], [1, 0, 1]];
const NIVEAUX = [1, 0.5, 0.15];
const couleur = (i) => { const t = TEINTES[i % 6]; const n = NIVEAUX[Math.floor(i / 6) % 3]; return { r: t[0] * n, g: t[1] * n, b: t[2] * n }; };
(async () => {
  for (const fond of ['#1e1e1e', '#ffffff']) {
    const p = document.createElement('div');
    p.style.cssText = 'display:inline-block;vertical-align:top;padding:8px;background:' + fond;
    const g = document.createElement('div');
    g.style.cssText = 'zoom:${Z};display:flex;flex-wrap:wrap;gap:4px;width:${L}px;align-items:flex-start';
    p.appendChild(g);
    document.body.appendChild(p);
    const att = [];
    for (let i = 0; i < 18; i++) {
      const c = couleur(i);
      const rgb = document.createElement('kablix-rgb-led');
      rgb.ledRed = c.r; rgb.ledGreen = c.g; rgb.ledBlue = c.b;
      g.appendChild(rgb);
    }
    for (let i = 0; i < 18; i++) {
      const c = couleur(i);
      const n = document.createElement('kablix-neopixel');
      n.r = c.r; n.g = c.g; n.b = c.b;
      g.appendChild(n);
    }
    const m = document.createElement('kablix-neopixel-matrix');
    const a = document.createElement('kablix-led-ring');
    const s = document.createElement('kablix-led-strip');
    s.leds = 18;
    g.append(m, a, s);
    await Promise.all([m.updateComplete, a.updateComplete, s.updateComplete]);
    for (let r = 0; r < 8; r++) for (let k = 0; k < 8; k++) if ((r + k) % 3 !== 2) m.setPixel(r, k, couleur(r * 8 + k));
    for (let i = 0; i < 16; i++) if (i % 4 !== 3) a.setPixel(i, couleur(i));
    for (let i = 0; i < 18; i++) s.setPixel(i, couleur(i));
  }
})();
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
const largeur = 2 * (L * Z + 16);
const hauteur = 640 * Z + 16;
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
	`--user-data-dir=${join(CACHE, 'profil')}`, '--virtual-time-budget=3000',
	`--screenshot=${sortie}`, `--window-size=${largeur},${hauteur}`,
	`file:///${page.replace(/\\/g, '/')}`], { stdio: 'ignore' });
console.log('Planche :', sortie);
