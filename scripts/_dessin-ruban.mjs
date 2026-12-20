// Dessin d'un ruban de LED en spirale, identique à celui du composant natif
// `kablix-led-strip`, pour les rubans de la bibliothèque (build-kompix.mjs).
// La géométrie vient du code du composant natif ; seule la mise en SVG est
// récrite ici — `npm run verify:ruban-horticole` compare les deux dans Chrome.
import esbuild from 'esbuild';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

let modules = null;
async function charger() {
  if (modules) return modules;
  const dir = join(ROOT, 'node_modules', '.cache-composants');
  mkdirSync(dir, { recursive: true });
  const outfile = join(dir, 'ruban.mjs');
  await esbuild.build({
    stdin: {
      contents: "export { stripGeometry } from './src/webview/composants/led-strip-element.mts';\nexport * from './src/webview/composants/utils/pixel-style.mts';\n",
      resolveDir: ROOT, loader: 'ts',
    },
    outfile, bundle: true, platform: 'node', format: 'esm', logLevel: 'silent',
  });
  modules = await import(`${pathToFileURL(outfile).href}?t=${Date.now()}`);
  return modules;
}

/** Fil de masse noir, fil d'alimentation rouge. */
const FIL = { '-': '#222222', '+': '#d62020' };

/**
 * @param leds nombre de LED dessinées
 * @param pins noms des deux pattes, de gauche à droite
 * @param colors couleurs `#rrggbb` en alternance ; absent = ruban éteint
 * @returns même forme qu'un dessin extrait de la planche (extraireDessins)
 */
export async function dessinRuban({ leds, pins: noms, colors }) {
  const { stripGeometry, pixelStyle, hexToRgb } = await charger();
  const g = stripGeometry(leds, 'ws2812');
  // Deux pattes centrées sur la spirale, comme le fait le ruban natif pour 3 ou 4.
  const x0 = Math.floor((g.cx - (10 * (noms.length - 1)) / 2) / 10) * 10;
  const pins = noms.map((name, i) => ({ name, x: x0 + 10 * i, y: g.pins[0].y }));
  const n2 = (v) => v.toFixed(2);
  const h = Math.ceil(g.height);
  const ruban = `M${n2(g.tail.x)},${n2(g.tail.y)} ` + g.leds.map((l) => `L${n2(l.x)},${n2(l.y)}`).join(' ');
  const trait = (couleur, w) =>
    `<path d="${ruban}" fill="none" stroke="${couleur}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const bas = pins[0].y + 5;
  const body = [
    trait('#8d8d8d', 14),
    trait('#dcdcdc', 12),
    ...pins.map((p) =>
      `<path d="M${n2(g.tail.x)},${n2(g.tail.y)} C${n2(g.tail.x)},${n2(g.tail.y - 20)} ${p.x},${bas + 20} ${p.x},${bas}" fill="none" stroke="${FIL[p.name] ?? '#888'}" stroke-width="2"/>`),
    `<rect x="${pins[0].x - 5}" y="${pins[0].y - 10}" width="${10 * pins.length}" height="15" rx="2" fill="#2b2b2b"/>`,
    ...pins.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="3" fill="#d9a441"/>`),
    ...g.leds.map((l, i) => {
      const st = colors?.length ? pixelStyle(hexToRgb(colors[i % colors.length])) : null;
      return `<rect class="pixel" x="-4" y="-4" width="8" height="8" rx="1.2" transform="translate(${n2(l.x)} ${n2(l.y)}) rotate(${l.deg.toFixed(1)})" fill="#ffffff" stroke="#8d8d8d" stroke-width="0.6"${st ? ` style="fill:${st.fill};filter:${st.filter}"` : ''}/>`;
    }),
  ].join('');
  const viewBox = `0 0 ${g.width} ${h}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${g.width * 4}" height="${h * 4}">${body}</svg>`;
  return { viewBox, defs: [], body, svg, pins };
}
