// Aspect d'une LED de ruban allumée : boîtier blanc teinté, halo de la couleur pure.
// Partagé par le ruban adressable (led-strip-element) et les rubans en tout ou rien
// de la bibliothèque (bloc `lightStrip`, custom-part).
import type { RGB } from '../types/rgb.mjs';

/** Seuil de « LED allumée » (sous ce niveau : éteinte, donc blanche et sans halo). */
const PIXEL_LIT = 0.004;

/** Remplissage et halo d'une LED ; chaînes vides = LED éteinte. Canaux de 0 à 1. */
export function pixelStyle({ r, g, b }: RGB): { fill: string; filter: string } {
  const lum = Math.max(r, g, b);
  if (lum <= PIXEL_LIT) return { fill: '', filter: '' };
  const hue = { r: (r / lum) * 255, g: (g / lum) * 255, b: (b / lum) * 255 };
  const tint = Math.sqrt(lum);
  const mix = (c: number) => Math.round(255 + (c - 255) * tint);
  const fill = `rgb(${mix(hue.r)},${mix(hue.g)},${mix(hue.b)})`;
  const glow = `rgba(${Math.round(hue.r)},${Math.round(hue.g)},${Math.round(hue.b)},${lum.toFixed(2)})`;
  const filter =
    `drop-shadow(0 0 ${(0.8 + lum * 0.7).toFixed(2)}px ${glow})` +
    ` drop-shadow(0 0 ${(2 + lum * 2).toFixed(2)}px ${glow})`;
  return { fill, filter };
}

/** Couleur `#rrggbb` en canaux de 0 à 1 ; une couleur illisible rend du blanc. */
export function hexToRgb(hex: string): RGB {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  const c = (i: number) => (m ? parseInt(m[i], 16) / 255 : 1);
  return { r: c(1), g: c(2), b: c(3) };
}
