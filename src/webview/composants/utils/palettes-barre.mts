// Couleurs de la barre de 10 LED, segment par segment (0 = haut du dessin).
// Module pur : partagé par l'élément de la feuille et par la vue 3D.

const green = '#9eff3c';
const blue = '#2c95fa';
const cyan = '#6cf9dc';
const yellow = '#f1d73c';
const red = '#dc012d';

const PALETTES: Record<string, string[]> = {
  GYR: [green, green, green, green, green, yellow, yellow, yellow, red, red],
  BCYR: [blue, cyan, cyan, cyan, cyan, yellow, yellow, yellow, red, red],
};

/** Couleur allumée du segment `i` : palette nommée, sinon la couleur telle quelle. */
export function couleurSegment(color: string, i: number): string {
  return PALETTES[color]?.[i] ?? color;
}
