// Fork local de @wokwi/elements v1.9.2 (MIT © Wokwi) — rgb-led-element.ts.
// Balise <kablix-rgb-led> (ex <wokwi-rgb-led>). Licence d'origine : LICENSE-wokwi.md (même dossier).
// Adaptations Kablix :
//   - sans décorateurs (static properties + declare + constructeur), imports relatifs .mjs ;
//   - DESSIN remplacé par la version retouchée (./externe/rgb-led.svg) ;
//   - R/COM/G/B recalées sur la grille de 10 px (repère du dessin retouché) ;
//   - halo RGB piloté nativement via `updated()` : le dessin retouché contient
//     déjà les dégradés (flous `feGaussianBlur33/34/35` jusqu'en v2026.11.5.470) et les cercles `circle35..39`
//     capturés depuis ce même rendu, il suffit de les remuter au lieu de les
//     reconstruire.
import { css, html, LitElement, PropertyValues } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { HALO_DEBORDE } from './utils/halo-pixels.mjs';
import { ElementPin } from './pin.mjs';
import drawing from './externe/rgb-led.svg';
import { boumOverlay } from './utils/boum.mjs';

export class RGBLedElement extends LitElement {
  declare ledRed: number;
  declare ledGreen: number;
  declare ledBlue: number;
  declare burned: boolean;
  /** Boîtier : `clear` (transparent), sinon diffusant (le dessin d'origine). */
  declare finish: string;

  /** Propriétés réactives lit (remplace les décorateurs @property du code d'origine). */
  static properties = {
    ledRed: {},
    ledGreen: {},
    ledBlue: {},
    burned: { type: Boolean },
    finish: {},
  };

  constructor() {
    super();
    this.ledRed = 0;
    this.ledGreen = 0;
    this.ledBlue = 0;
    this.burned = false;
    this.finish = 'diffused';
  }

  static get styles() {
    return [HALO_DEBORDE, css`
      :host {
        display: inline-block;
      }
      .rgb-wrap {
        position: relative;
        display: inline-block;
        line-height: 0;
      }
      /* Corps carbonisé d'une LED grillée (l'explosion, hors de ce groupe,
         garde ses couleurs vives). */
      .rgb-burned {
        filter: grayscale(1) brightness(0.55);
      }
      /* Boîtier transparent (recette A10.9a) : voile et ombres allégés, les
         électrodes se voient au travers comme dans la vue 3D. */
      .rgb-clear #path24, .rgb-clear #path29 { opacity: 0.12; }
      .rgb-clear #path25 { opacity: 0.15; }
      .rgb-clear #path26 { opacity: 0.35; }
    `];
  }

  // Broches : centre de chaque pastille (repère du dessin retouché, grille de 10 px).
  readonly pinInfo: ElementPin[] = [
    { name: 'R', x: 10, y: 50, signals: [] },
    { name: 'COM', x: 20, y: 60, signals: [] },
    { name: 'G', x: 30, y: 50, signals: [] },
    { name: 'B', x: 40, y: 50, signals: [] },
  ];

  updated(changed: PropertyValues) {
    super.updated(changed);
    const root = this.renderRoot;
    const set = (id: string, attrs: Record<string, string | number>) => {
      const el = root.querySelector('#' + id);
      if (!el) return;
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    };

    // Grillée (sur-courant sur un canal) : tous les halos éteints — le corps
    // est noirci par le filtre CSS .rgb-burned (voir render/styles).
    const burned = this.burned;
    const r = burned ? 0 : this.ledRed;
    const g = burned ? 0 : this.ledGreen;
    const b = burned ? 0 : this.ledBlue;
    const brightness = Math.max(r, g, b);
    const opacity = brightness ? 0.2 + brightness * 0.6 : 0;

    // Dégradés radiaux (v2026.11.5.471) à la place des flous : #rgRgbR/G/B pour les
    // trois puces, #rgRgbLueur (currentColor) pour la lueur, #rgRgbCouronne pour le cercle.
    set('circle35', { r: r * 5 + 2, opacity: Math.min(r * 20, 0.3) });
    set('circle36', { r: g * 5 + 2, opacity: Math.min(g * 20, 0.3) });
    set('circle37', { r: b * 5 + 2, opacity: Math.min(b * 20, 0.3) });
    set('circle38', { opacity });
    set('circle39', { opacity });
    const lueur = root.querySelector('#rgRgbLueur') as SVGElement | null;
    const couleur = `rgb(${r * 255}, ${g * 255 + b * 90}, ${b * 255})`;
    if (lueur && lueur.getAttribute('color') !== couleur) lueur.setAttribute('color', couleur);
  }

  render() {
    return html`
      <span class="rgb-wrap">
        <svg
          width="49.873417"
          height="70"
          viewBox="0 0 49.873417 70"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g class="${this.burned ? 'rgb-burned' : ''} ${this.finish === 'clear' ? 'rgb-clear' : ''}">${unsafeSVG(drawing)}</g>
        </svg>
        ${this.burned ? boumOverlay(70) : null}
      </span>
    `;
  }
}

if (!customElements.get('kablix-rgb-led')) {
  customElements.define('kablix-rgb-led', RGBLedElement);
}
