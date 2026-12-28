// Lumière d'une LED telle que la simulation la donne à la vue 3D (`halo3d.mts`).
// Module pur et minuscule : `sim.mts` l'importe sans tirer three.js ni le solveur.

import { couleurSegment } from '../composants/utils/palettes-barre.mjs';

/** Lumière d'une LED : chaque canal de 0 à 1, luminosité comprise. */
export interface Lumiere {
  r: number;
  g: number;
  b: number;
}

/** Couleur de la lumière d'une LED simple (attribut `color`), canaux 0-1. */
const COULEURS_LED: Record<string, [number, number, number]> = {
  red: [1, 0.1, 0.1],
  green: [0.15, 1, 0.15],
  blue: [0.15, 0.3, 1],
  yellow: [1, 0.9, 0.1],
  orange: [1, 0.5, 0.05],
  white: [1, 1, 1],
  purple: [0.8, 0.2, 1],
};

const borne = (x: number): number => (Number.isFinite(x) ? Math.min(Math.max(x, 0), 1) : 0);

/** Lumière d'une LED simple : couleur nommée (ou `#rrggbb`), luminosité 0-1.
 *  Couleur inconnue : rouge, la couleur par défaut de la LED. */
export function lumiereLed(couleur: string | undefined, luminosite: number): Lumiere {
  const k = borne(luminosite);
  const hex = /^#([0-9a-f]{6})$/i.exec(couleur ?? '');
  const c: [number, number, number] = hex
    ? [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16) / 255) as [number, number, number]
    : COULEURS_LED[(couleur ?? 'red').toLowerCase()] ?? COULEURS_LED.red;
  return { r: c[0] * k, g: c[1] * k, b: c[2] * k };
}

/** Lumières d'une barre de LED : une par segment, dans l'ordre de `values` (niveaux 0-1). */
export function lumieresBarre(couleur: string | undefined, values: readonly number[]): Lumiere[] {
  return values.map((v, i) => lumiereLed(couleurSegment(couleur ?? 'GYR', i), v));
}

/** Lumière d'un canal RVB 0-1 (LED RVB) ou 0-255 (NeoPixel, `max` = 255). */
export function lumiereRvb(r: number, g: number, b: number, max = 1): Lumiere {
  return { r: borne(r / max), g: borne(g / max), b: borne(b / max) };
}
