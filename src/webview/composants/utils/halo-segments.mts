// Halo des segments lumineux (bargraphe, afficheur 7 segments) — Kablix.
// Même principe que la LED simple (externe/led.svg, v2026.11.5.469) : un DÉGRADÉ
// RADIAL, jamais de flou SVG (le flou se recalcule à chaque changement d'opacité,
// cf. docs/etude-halos-led.md). Chaque segment reçoit, au premier allumage, un
// rectangle posé sur lui (même groupe, donc même transformation : le halo d'un
// segment penché est penché aussi), un peu plus grand que lui, rempli par un
// dégradé radial en unités de boîte : la lueur est une ellipse calée sur le
// segment. Un dégradé par couleur, partagé par tous les segments de l'élément.
// Seule l'opacité du rectangle suit la luminosité, et n'est réécrite qu'au
// changement de palier (1/32), comme `lumPalier`.

const SVG_NS = 'http://www.w3.org/2000/svg';

/** Profil de la lueur : opacité en fonction du rayon relatif (0 = centre, 1 = bord). */
const PROFIL: [number, number][] = [
  [0, 0.6],
  [0.3, 0.55],
  [0.45, 0.46],
  [0.6, 0.3],
  [0.75, 0.14],
  [0.88, 0.04],
  [1, 0],
];

/** Débord du halo autour du segment, en fraction du PETIT côté du segment. */
const DEBORD = 0.8;

interface Boite {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Boîte d'un rect / polygon / circle / ellipse, lue dans ses attributs (sans mise en page). */
export function boiteSegment(el: Element): Boite | null {
  const n = (a: string) => Number(el.getAttribute(a)) || 0;
  switch (el.tagName.toLowerCase()) {
    case 'rect':
      return { x: n('x'), y: n('y'), w: n('width'), h: n('height') };
    case 'circle': {
      const r = n('r');
      return { x: n('cx') - r, y: n('cy') - r, w: 2 * r, h: 2 * r };
    }
    case 'ellipse': {
      const rx = n('rx');
      const ry = n('ry');
      return { x: n('cx') - rx, y: n('cy') - ry, w: 2 * rx, h: 2 * ry };
    }
    case 'polygon':
    case 'polyline': {
      const v = (el.getAttribute('points') ?? '').trim().split(/[\s,]+/).map(Number).filter((x) => !isNaN(x));
      if (v.length < 4) return null;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i + 1 < v.length; i += 2) {
        x0 = Math.min(x0, v[i]);
        x1 = Math.max(x1, v[i]);
        y0 = Math.min(y0, v[i + 1]);
        y1 = Math.max(y1, v[i + 1]);
      }
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }
    default:
      return null;
  }
}

/** Halos d'un élément : un par segment, créés à la demande. */
export class HalosSegments {
  private halos = new Map<Element, { rect: SVGRectElement; couleur: string; palier: number }>();
  private degrades = new Map<string, string>();
  private defs: SVGDefsElement | null = null;

  /** `svg` : le <svg> racine du dessin (porte les <defs> des dégradés). */
  constructor(private svg: SVGSVGElement, private prefixe = 'kx-halo') {}

  /** Dégradé radial de la couleur, créé une fois. Renvoie son id. */
  private degrade(couleur: string): string {
    const deja = this.degrades.get(couleur);
    if (deja) return deja;
    if (!this.defs) {
      this.defs = document.createElementNS(SVG_NS, 'defs');
      this.svg.appendChild(this.defs);
    }
    const id = `${this.prefixe}-${this.degrades.size}`;
    const g = document.createElementNS(SVG_NS, 'radialGradient');
    g.id = id;
    for (const [offset, op] of PROFIL) {
      const s = document.createElementNS(SVG_NS, 'stop');
      s.setAttribute('offset', String(offset));
      s.setAttribute('stop-color', couleur);
      s.setAttribute('stop-opacity', String(op));
      g.appendChild(s);
    }
    this.defs.appendChild(g);
    this.degrades.set(couleur, id);
    return id;
  }

  /**
   * Pose la lueur du segment `el` : `niveau` 0..1 (0 = éteint), `couleur` = celle du
   * segment allumé. `hote` = groupe où poser le halo (par défaut le parent du segment ;
   * il doit avoir le même repère que lui).
   */
  poser(el: Element, niveau: number, couleur: string, hote: Element | null = el.parentElement) {
    const palier = niveau > 0.001 ? Math.min(32, Math.max(1, Math.round(niveau * 32))) : 0;
    let h = this.halos.get(el);
    if (!h) {
      if (palier === 0) return; // jamais allumé : rien à créer
      const b = boiteSegment(el);
      if (!b || !hote) return;
      const d = Math.min(b.w, b.h) * DEBORD;
      const rect = document.createElementNS(SVG_NS, 'rect');
      rect.setAttribute('x', String(b.x - d));
      rect.setAttribute('y', String(b.y - d));
      rect.setAttribute('width', String(b.w + 2 * d));
      rect.setAttribute('height', String(b.h + 2 * d));
      rect.setAttribute('class', 'kx-halo');
      rect.style.pointerEvents = 'none';
      rect.style.stroke = 'none';
      hote.appendChild(rect);
      h = { rect, couleur: '', palier: -1 };
      this.halos.set(el, h);
    }
    if (h.couleur !== couleur) {
      h.rect.setAttribute('fill', `url(#${this.degrade(couleur)})`);
      h.couleur = couleur;
    }
    if (h.palier !== palier) {
      if (palier === 0) h.rect.style.display = 'none';
      else {
        h.rect.style.display = '';
        h.rect.setAttribute('opacity', String(palier / 32));
      }
      h.palier = palier;
    }
  }

  /** Oublie tout (dessin remplacé : changement du nombre de chiffres). */
  oublier() {
    for (const { rect } of this.halos.values()) rect.remove();
    this.halos.clear();
    this.defs?.remove();
    this.defs = null;
    this.degrades.clear();
  }
}
