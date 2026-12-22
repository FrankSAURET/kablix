// Fork local de @wokwi/elements v1.9.2 (MIT © Wokwi) — led-ring-element.ts.
// Balise <kablix-led-ring> (ex <wokwi-led-ring>). Licence d'origine : LICENSE-wokwi.md (même dossier).
// Adaptations Kablix : sans décorateurs (static properties + declare + constructeur),
// imports relatifs .mjs ; DESSIN remplacé par la version retouchée (./externe/led-ring.svg,
// capturée à la taille par défaut 16 pixels — pixels/pixelSpacing/background ne sont pas
// exposés dans l'inspecteur, cf. catalog.mts, donc pas de perte de fonctionnalité). Broches
// recalées sur la grille de 10 px. Pixels pilotés nativement via les 16 `rect.pixel` déjà
// présents dans le dessin importé (même ordre DOM que l'ancien rendu procédural).
// LED éteinte : BLANCHE (fill du dessin rétabli) et non plus noire ; LED allumée :
// halo de sa couleur en dégradé radial (utils/halo-pixels.mts, v2026.11.5.471), d'autant
// plus large que la LED est lumineuse.
import { html, LitElement } from 'lit';
import type { PropertyValues } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { ElementPin } from './pin.mjs';
import { RGB } from './types/rgb.mjs';
import drawing from './externe/led-ring.svg';
import { HalosPixels, PROFIL_CARRE_5, rayonCarre, HALO_DEBORDE } from './utils/halo-pixels.mjs';

/** Seuil de « LED allumée » (sous ce niveau : éteinte, donc blanche et sans halo). */
const PIXEL_LIT = 0.004;

export class LEDRingElement extends LitElement {
  declare pixels: number;
  declare animation: boolean;

  /** Propriétés réactives lit (remplace les décorateurs @property du code d'origine). */
  /** Halo non coupé au bord du dessin (recette A10.3a). */
  static styles = HALO_DEBORDE;

  static properties = {
    pixels: {},
    animation: {},
  };

  constructor() {
    super();
    this.pixels = 16;
    this.animation = false;
  }

  private pixelElements: SVGRectElement[] | null = null;

  /** Dernier style écrit par pixel (cf. applyStyle) : évite de repeindre pour rien. */
  private lastStyle: string[] = [];

  private animationFrame: number | null = null;

  // Broches recalées sur grille 10 px (surcharges pin-overrides.mts « led-ring »).
  readonly pinInfo: ElementPin[] = [
    { name: 'GND', x: 60, y: 160, signals: [{ type: 'power', signal: 'GND' }] },
    { name: 'VCC', x: 70, y: 160, signals: [{ type: 'power', signal: 'VCC' }] },
    { name: 'DIN', x: 80, y: 160, signals: [] },
    { name: 'DOUT', x: 90, y: 160, signals: [] },
  ];

  private getPixelElements() {
    if (!this.pixelElements) {
      this.pixelElements = Array.from(this.renderRoot.querySelectorAll('rect.pixel'));
    }
    return this.pixelElements;
  }

  setPixel(pixel: number, { r, g, b }: RGB) {
    const pixelElements = this.getPixelElements();
    if (pixel < 0 || pixel >= pixelElements.length) {
      return;
    }
    const lum = Math.max(r, g, b);
    if (lum <= PIXEL_LIT) {
      // LED éteinte = BLANCHE (couleur du dessin retouché) : `rgb(0,0,0)`
      // noircissait tout l'anneau au repos, comme s'il était grillé.
      this.eteindre(pixel);
      return;
    }
    // Boîtier BLANC teinté, pas la couleur brute : le corps d'une WS2812 diffuse
    // la lumière, il ne devient jamais sombre. `rgb(r,g,b)` tel quel donnait un
    // pixel presque noir dès que la luminosité baissait (bleu à 10 % = rgb(0,0,26)),
    // alors que la LED réelle reste blanche légèrement bleutée. On sépare donc la
    // TEINTE (ramenée à pleine échelle) de l'INTENSITÉ, et on fond la teinte vers
    // le blanc à mesure que la LED faiblit (racine carrée : la teinte reste lisible
    // à basse luminosité, comme à l'œil).
    const hue = { r: (r / lum) * 255, g: (g / lum) * 255, b: (b / lum) * 255 };
    const tint = Math.sqrt(lum);
    const mix = (c: number) => Math.round(255 + (c - 255) * tint);
    const fill = `rgb(${mix(hue.r)},${mix(hue.g)},${mix(hue.b)})`;
    // Halo : dégradé radial de la teinte pure posé SOUS le pixel (v2026.11.5.471,
    // remplace deux drop-shadow CSS). Il rend l'intensité (opacité = luminosité),
    // le boîtier ne fait que la couleur ; son rayon grandit avec la luminosité
    // comme le faisait le second flou.
    const glow = `rgb(${Math.round(hue.r)},${Math.round(hue.g)},${Math.round(hue.b)})`;
    this.applyStyle(pixel, fill);
    const el = pixelElements[pixel];
    this.getHalos()?.poser(pixel, el, Number(el.getAttribute('x')) + 2.5, Number(el.getAttribute('y')) + 2.5,
      glow, lum, (p) => rayonCarre(5, p));
  }

  /** Halos des pixels, dans un groupe posé juste avant le premier pixel (donc dessous). */
  private halos: HalosPixels | null = null;

  private getHalos(): HalosPixels | null {
    if (!this.halos) {
      const premier = this.getPixelElements()[0];
      const svg = this.renderRoot.querySelector('svg');
      if (!premier || !svg) return null;
      const couche = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      couche.setAttribute('class', 'kx-halos');
      premier.parentNode!.insertBefore(couche, premier);
      this.halos = new HalosPixels(svg, PROFIL_CARRE_5, 'kx-ring', couche);
    }
    return this.halos;
  }

  /**
   * Écrit la couleur d'un pixel SEULEMENT si elle change. La simulation repose les 16
   * couleurs à chaque frame ; réécrire `fill` à l'identique invalide quand même la
   * peinture — un coût permanent, y compris sur un anneau qui ne bouge pas.
   */
  private applyStyle(pixel: number, fill: string): void {
    if (this.lastStyle[pixel] === fill) return;
    this.lastStyle[pixel] = fill;
    this.getPixelElements()[pixel].style.fill = fill;
  }

  /** LED éteinte : blanche et sans halo. */
  private eteindre(pixel: number): void {
    this.applyStyle(pixel, '');
    this.halos?.poser(pixel, this.getPixelElements()[pixel], 0, 0, '', 0, () => 0);
  }

  /**
   * Resets all the pixels to off state (r=0, g=0, b=0).
   */
  reset() {
    for (let pixel = 0; pixel < this.getPixelElements().length; pixel++) {
      this.eteindre(pixel);
    }
  }

  private animateStep = () => {
    const time = new Date().getTime();
    const { pixels } = this;
    const pixelValue = (n: number) => (n % 2000 > 1000 ? 1 - (n % 1000) / 1000 : (n % 1000) / 1000);
    for (let pixel = 0; pixel < pixels; pixel++) {
      this.setPixel(pixel, {
        r: pixelValue(pixel * 100 + time),
        g: pixelValue(pixel * 100 + time + 200),
        b: pixelValue(pixel * 100 + time + 400),
      });
    }
    this.animationFrame = requestAnimationFrame(this.animateStep);
  };

  updated(changed: PropertyValues) {
    super.updated(changed);
    // Le gabarit vient d'être (re)rendu : les rects peuvent être neufs, donc sans
    // style — le souvenir de applyStyle ne vaut plus rien.
    this.pixelElements = null;
    this.lastStyle = [];
    this.halos?.oublier();
    this.halos = null;
    this.renderRoot.querySelectorAll('g.kx-halos').forEach((g) => g.remove());
    if (this.animation && !this.animationFrame) {
      this.animationFrame = requestAnimationFrame(this.animateStep);
    } else if (!this.animation && this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
  }

  render() {
    return html`
      <svg width="150" height="165" viewBox="0 0 150 165" xmlns="http://www.w3.org/2000/svg">
        ${unsafeSVG(drawing)}
      </svg>
    `;
  }
}

if (!customElements.get('kablix-led-ring')) {
  customElements.define('kablix-led-ring', LEDRingElement);
}
