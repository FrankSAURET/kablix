// Halo des pixels de couleur libre (anneau, ruban, matrice NeoPixel) — Kablix.
// Même principe que la LED simple et les segments (v2026.11.5.469/470) : un DÉGRADÉ
// RADIAL au lieu d'un flou (feGaussianBlur ou drop-shadow CSS, recalculés à chaque
// changement de couleur, cf. docs/etude-halos-led.md). La couleur d'un pixel est
// quelconque : chaque pixel a donc SON dégradé, dont les arrêts valent
// `currentColor` — changer de couleur = réécrire la seule propriété `color` du
// dégradé. L'intensité ne touche que l'opacité, réécrite au changement de palier
// (1/32, comme `lumPalier`).
// Profils (opacité selon le rayon relatif) : calculés sur le flou d'avant, grille 2D
// (disque, carré flouté par deux drop-shadow enchaînés), cf. todo v2026.11.5.471.

import { css } from 'lit';

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Style commun des éléments à halo (LED, segments, pixels) : un halo DÉBORDE du dessin.
 * Le navigateur coupe par défaut tout <svg> à son cadre (`overflow: hidden`), y compris
 * le <svg> du dessin importé, imbriqué dans celui du gabarit : sans ce style, le halo
 * d'une LED du bord (anneau surtout) était coupé net (recette A10.3a, Frank, 22/12).
 */
export const HALO_DEBORDE = css`svg { overflow: visible; }`;

/** Profil : [rayon relatif 0..1, opacité]. */
export type Profil = readonly (readonly [number, number])[];

/** Disque r = 2,2 flouté σ = 0,5, rayon du dégradé 3,7 : lueur d'une NeoPixel (seule ou en matrice). */
export const PROFIL_NEOPIXEL: Profil = [
  [0, 1], [0.3, 0.98], [0.4, 0.907], [0.5, 0.724], [0.6, 0.449], [0.7, 0.189], [0.8, 0.05], [0.9, 0.008], [1, 0],
];

/**
 * Carré de 5 (anneau) sous deux drop-shadow(0 0 r) : Chrome prend r comme ÉCART du flou
 * (σ1 = 0,8 + 0,7·L, σ2 = 2 + 2·L), pas sa moitié. Rayon du dégradé 2,5·√2 + 3·σ2
 * (`rayonCarre`). Le centre est caché par le pixel.
 */
export const PROFIL_CARRE_5: Profil = [
  [0, 0.6], [0.2, 0.6], [0.3, 0.225], [0.4, 0.114], [0.5, 0.062], [0.6, 0.031], [0.7, 0.014], [0.8, 0.005], [0.9, 0.002], [1, 0],
];

/** Carré de 8 (ruban), même calcul, rayon 4·√2 + 3·σ2. */
export const PROFIL_CARRE_8: Profil = [
  [0, 0.6], [0.3, 0.6], [0.4, 0.233], [0.5, 0.115], [0.6, 0.054], [0.7, 0.022], [0.8, 0.007], [0.9, 0.002], [1, 0],
];

/** Rayon du dégradé d'un pixel carré de côté `cote` au palier `p` (sur 32) : demi-diagonale + 3·σ2. */
export const rayonCarre = (cote: number, p: number): number => (cote / 2) * Math.SQRT2 + 3 * (2 + 2 * p / 32);

/** Gaussienne sur 3 écarts : tache floue d'un petit disque (σ grand devant son rayon). */
export const PROFIL_GAUSS: Profil = [
  [0, 1], [0.15, 0.904], [0.3, 0.667], [0.4, 0.487], [0.5, 0.325], [0.6, 0.198], [0.7, 0.11], [0.8, 0.056], [0.9, 0.026], [1, 0],
];

/** Palier de luminosité 0..32 (0 = éteint, au moins 1 si allumé). */
export function palier32(niveau: number): number {
  return niveau > 0.001 ? Math.min(32, Math.max(1, Math.round(niveau * 32))) : 0;
}

/** Remplit un <radialGradient> des arrêts du profil, en `currentColor` (ou en `couleur` fixe). */
export function arretsDegrade(g: Element, profil: Profil, couleur = 'currentColor') {
  for (const [offset, op] of profil) {
    const s = document.createElementNS(SVG_NS, 'stop');
    s.setAttribute('offset', String(offset));
    s.setAttribute('stop-color', couleur);
    s.setAttribute('stop-opacity', String(op));
    g.appendChild(s);
  }
}

/** Un dégradé `currentColor` par pixel, créés à la demande dans un <defs> du <svg>. */
export class DegradesPixels {
  private degrades: SVGRadialGradientElement[] = [];
  private couleurs: string[] = [];
  private defs: SVGDefsElement | null = null;

  constructor(private svg: SVGSVGElement, private profil: Profil, private prefixe: string) {}

  /** `url(#…)` du dégradé du pixel `i`. */
  url(i: number): string {
    if (!this.degrades[i]) {
      if (!this.defs) {
        this.defs = document.createElementNS(SVG_NS, 'defs');
        this.svg.insertBefore(this.defs, this.svg.firstChild);
      }
      const g = document.createElementNS(SVG_NS, 'radialGradient') as SVGRadialGradientElement;
      g.id = `${this.prefixe}-${i}`;
      arretsDegrade(g, this.profil);
      this.defs.appendChild(g);
      this.degrades[i] = g;
    }
    return `url(#${this.prefixe}-${i})`;
  }

  /** Couleur du dégradé du pixel `i`, réécrite seulement si elle change. */
  couleur(i: number, c: string) {
    this.url(i);
    if (this.couleurs[i] === c) return;
    this.couleurs[i] = c;
    this.degrades[i].style.color = c;
  }

  oublier() {
    this.defs?.remove();
    this.defs = null;
    this.degrades = [];
    this.couleurs = [];
  }
}

/**
 * Halos posés SOUS des pixels (anneau, ruban) : un cercle par pixel, dans le groupe
 * `couche` (placé avant les pixels), avec la même transformation que le pixel.
 */
export class HalosPixels {
  private cercles: (SVGCircleElement | undefined)[] = [];
  private paliers: number[] = [];
  private degrades: DegradesPixels;

  constructor(svg: SVGSVGElement, profil: Profil, prefixe: string, private couche: Element) {
    this.degrades = new DegradesPixels(svg, profil, prefixe);
  }

  /**
   * Halo du pixel `i` : centre (`cx`, `cy`) dans le repère du pixel, `couleur` pure,
   * `niveau` 0..1 ; `rayon(palier)` donne la taille du halo à ce palier (1..32).
   */
  poser(i: number, pixel: Element, cx: number, cy: number, couleur: string, niveau: number, rayon: (palier: number) => number) {
    const p = palier32(niveau);
    let c = this.cercles[i];
    if (!c) {
      if (p === 0) return; // jamais allumé : rien à créer
      c = document.createElementNS(SVG_NS, 'circle') as SVGCircleElement;
      c.setAttribute('class', 'kx-halo');
      c.setAttribute('cx', String(cx));
      c.setAttribute('cy', String(cy));
      const t = pixel.getAttribute('transform');
      if (t) c.setAttribute('transform', t);
      c.setAttribute('fill', this.degrades.url(i));
      c.style.pointerEvents = 'none';
      this.couche.appendChild(c);
      this.cercles[i] = c;
      this.paliers[i] = -1;
    }
    if (p > 0) this.degrades.couleur(i, couleur);
    if (this.paliers[i] === p) return;
    this.paliers[i] = p;
    if (p === 0) {
      c.style.display = 'none';
      return;
    }
    c.style.display = '';
    c.setAttribute('r', rayon(p).toFixed(2));
    c.setAttribute('opacity', String(p / 32));
  }

  /** Éteint tous les halos (sans rien détruire). */
  eteindre() {
    for (let i = 0; i < this.cercles.length; i++) {
      const c = this.cercles[i];
      if (c && this.paliers[i] !== 0) {
        c.style.display = 'none';
        this.paliers[i] = 0;
      }
    }
  }

  /** Oublie tout (dessin refait). */
  oublier() {
    for (const c of this.cercles) c?.remove();
    this.cercles = [];
    this.paliers = [];
    this.degrades.oublier();
  }
}
