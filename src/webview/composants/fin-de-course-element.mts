// Balise <kablix-fin-de-course> : interrupteur de fin de course (micro-rupteur à
// levier et galet). Composant Kablix (pas un fork Wokwi), Béta tant que Frank ne
// l'a pas validé (priorité du 15/12/2026, point 9, lot D7c en 2D).
//   - dessin SOMMAIRE (./externe/fin-de-course.svg), deux pattes 1 et 2 sur la grille ;
//   - simulation = un INTERRUPTEUR : même modèle que le bouton-poussoir (sorte
//     `pushbutton` au catalogue, mêmes événements `button-press` / `button-release`,
//     même maintien au Ctrl+clic) ; le levier s'abaisse quand il est actionné ;
//   - propriété `contact` : `no` (normalement ouvert, conduit actionné) ou `nc`
//     (normalement fermé, conduit au repos). L'inversion se fait dans le modèle
//     (`contactNF`, model.mts) et dans sim.mts, pas ici : l'élément ne dit que
//     « levier actionné ou non ».
import { css, html, LitElement } from 'lit';
import type { PropertyValues } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { ElementPin } from './pin.mjs';
import { ctrlCmdPressed, SPACE_KEYS } from './utils/keys.mjs';
import { t } from '../i18n.mjs';
import drawing from './externe/fin-de-course.svg';

const W = 60;
const H = 50;

export class FinDeCourseElement extends LitElement {
  declare contact: string;
  declare pressed: boolean;
  declare label: string;

  static properties = {
    contact: {},
    pressed: {},
    label: {},
  };

  /** Levier VERROUILLÉ actionné (Ctrl/Cmd+clic), relâché au clic simple suivant.
   *  Même mécanisme que les deux boutons-poussoirs. */
  private sticky = false;

  readonly pinInfo: ElementPin[] = [
    { name: '1', x: 20, y: 40, number: 1, signals: [] },
    { name: '2', x: 40, y: 40, number: 2, signals: [] },
  ];

  constructor() {
    super();
    this.contact = 'no';
    this.pressed = false;
    this.label = '';
  }

  static get styles() {
    return css`
      :host {
        display: inline-flex;
        flex-direction: column;
      }

      button {
        border: none;
        background: none;
        padding: 0;
        margin: 0;
        cursor: pointer;
      }
    `;
  }

  updated(changed: PropertyValues): void {
    super.updated(changed);
    const svgEl = this.renderRoot.querySelector('svg');
    if (!svgEl) return;
    const repos = svgEl.querySelector<SVGElement>('.levier-repos');
    const actionne = svgEl.querySelector<SVGElement>('.levier-actionne');
    if (repos) repos.style.display = this.pressed ? 'none' : '';
    if (actionne) actionne.style.display = this.pressed ? '' : 'none';
    const marque = svgEl.querySelector('.contact');
    // NF en français (normalement fermé), NC en anglais : texte traduit.
    if (marque) marque.textContent = this.contact === 'nc' ? t('NC') : t('NO');
  }

  render() {
    return html`
      <button
        aria-label="${this.label} limit switch"
        @mousedown=${this.down}
        @mouseup=${this.up}
        @touchstart=${this.down}
        @touchend=${this.up}
        @pointerleave=${this.leave}
        @keydown=${(e: KeyboardEvent) => SPACE_KEYS.includes(e.key) && this.down()}
        @keyup=${(e: KeyboardEvent) => SPACE_KEYS.includes(e.key) && this.up(e)}
      >
        <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${unsafeSVG(
          drawing
        )}</svg>
      </button>
    `;
  }

  private down() {
    if (!this.pressed) {
      this.pressed = true;
      this.dispatchEvent(new Event('button-press'));
    }
  }

  private up(e: KeyboardEvent | MouseEvent) {
    if (!this.pressed) return;
    if (ctrlCmdPressed(e)) {
      this.sticky = true; // maintenu actionné jusqu'au prochain clic simple
    } else {
      this.sticky = false;
      this.pressed = false;
      this.dispatchEvent(new Event('button-release'));
    }
  }

  /** Le curseur s'en va : un levier VERROUILLÉ le reste. */
  private leave(e: MouseEvent) {
    if (!this.sticky) this.up(e);
  }
}

if (!customElements.get('kablix-fin-de-course')) {
  customElements.define('kablix-fin-de-course', FinDeCourseElement);
}
