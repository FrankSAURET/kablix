// Élément <kablix-custom-part> : héberge le dessin SVG d'un composant créé par
// l'utilisateur, expose `pinInfo` comme les composants forkés, et un
// retour visuel minimal (halo lumineux quand `active` est vrai — LED, buzzer…).
// Pour le modèle « bouton », il émet button-press / button-release au clic.
// Si un contrôle de simulation est défini (curseur/interrupteur), il apparaît
// sous le dessin pendant la simulation (attribut `simulating`, posé par
// setLocked comme pour les capteurs intégrés) ; le moteur relit `controlValue`
// / `switchOn` sur l'événement `input` (cf. sim.mts).

import {
  controlMax,
  toggleOption,
  type CustomControl,
  type CustomLightStrip,
  type CustomParam,
  type CustomPump,
  type CustomToggle,
  type PartDef,
  regulatorVoltCode,
} from '../diagram/catalog.mjs';
import { shieldOption, type ShieldSwitch } from '../diagram/shield.mjs';
import { render } from 'lit';
import { hexToRgb, pixelStyle } from './utils/pixel-style.mjs';
import { boumOverlay } from './utils/boum.mjs';
import { simControlStyles } from './utils/sim-control-styles.mjs';
import { ctrlCmdPressed } from './utils/keys.mjs';

const SVG_NS = 'http://www.w3.org/2000/svg';
/** Marqueurs des LED sorties d'un chemin groupé, et du chemin qu'elles remplacent. */
const LED_CLONE = 'data-kx-led';
const LED_SOURCE = 'data-kx-led-src';
/** Id du dégradé des LED allumées (un par shadow root, donc sans collision). */
const LED_GRAD_ID = 'kx-led-glow';
/** Eau d'une pompe : longueur d'un trait clair et pas entre deux traits (px). */
const FLOW_DASH_PX = 2.5;
const FLOW_PERIOD_PX = 6;
/** Pas parcourus par seconde, au démarrage et au débit maximal : lent mais
 *  visible d'un côté, encore suivi par l'œil de l'autre. */
const FLOW_RATE_MIN = 0.4;
const FLOW_RATE_MAX = 6;

export interface PinInfo {
  name: string;
  x: number;
  y: number;
  signals: unknown[];
}

/** Contexte exposé au script behavior.mjs : lire/écrire les broches, accéder aux contrôles. */
export interface BehaviorContext {
  pinInfo: PinInfo[];
  readPin(name: string): 0 | 1;
  writePin(name: string, value: 0 | 1): void;
  active: boolean;
  controlValue: number;
  switchOn: boolean;
}

/** Module behavior.mjs : optionnel, embarqué dans le .kompix. */
export interface BehaviorModule {
  init?(context: BehaviorContext): void;
  tick(context: BehaviorContext): void;
  destroy?(context: BehaviorContext): void;
}

export class CustomPartElement extends HTMLElement {
  pinInfo: PinInfo[] = [];

  /**
   * Valeur courante du curseur de simulation (unités du contrôle, ex. Lx) et
   * état de l'interrupteur. Ce sont des ACCESSEURS : toute écriture — volet des
   * propriétés, contrôle du composant, moteur — replace du même coup la pièce
   * mobile du dessin (`control.move`), sans que l'écrivain ait à y penser.
   */
  get controlValue(): number {
    return this.controlValueRaw;
  }

  set controlValue(v: number) {
    this.controlValueRaw = v;
    this.applyMove();
    this.syncCurseur?.();
  }

  get switchOn(): boolean {
    return this.switchOnRaw;
  }

  set switchOn(v: boolean) {
    this.switchOnRaw = v;
    this.applyMove();
    this.syncCurseur?.();
  }

  private _burned = false;
  /** Conteneur de l'explosion « Boum » (pile ou batterie en court-circuit). */
  private boumHost: HTMLElement | null = null;

  /** Composant détruit : affiche l'explosion (piloté par sim.mts). */
  get burned(): boolean {
    return this._burned;
  }

  set burned(v: boolean) {
    const on = !!v;
    if (on === this._burned) return;
    this._burned = on;
    this.updateBoum();
    this.applyFlow();
    this.applyLit();
  }

  /**
   * Monte/démonte l'overlay d'explosion. L'hôte est recréé à la demande : un
   * changement de définition remplace le contenu du cadre et l'emporterait.
   */
  private updateBoum(): void {
    if (this._burned) {
      if (!this.boumHost) this.boumHost = document.createElement('span');
      if (this.boumHost.parentNode !== this.wrapper) this.wrapper.appendChild(this.boumHost);
      render(boumOverlay(90), this.boumHost);
    } else if (this.boumHost) {
      render(null, this.boumHost);
      this.boumHost.remove();
    }
  }

  private flowValue = 0;
  /** Filets d'eau posés dans les tuyaux d'une pompe (`pump.pipes`). */
  private flowLayer: SVGGElement | null = null;
  private flowAnims: Animation[] = [];
  /** Cadence déjà appliquée : le débit est recalculé à chaque image. */
  private flowRate = 0;

  /** Débit d'une pompe, 0 (arrêtée, eau cachée) à 1 — piloté par sim.mts. */
  get flow(): number {
    return this.flowValue;
  }

  set flow(v: number) {
    this.flowValue = Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
    this.applyFlow();
  }

  /**
   * Prépare l'eau dans les tuyaux : pour chacun, un filet bleu et, par-dessus,
   * des traits clairs qui défilent dans le sens du tracé (de l'entrée vers la
   * sortie). Caché tant que la pompe ne débite pas.
   */
  private setupPump(pump: CustomPump | undefined): void {
    for (const a of this.flowAnims) a.cancel();
    this.flowAnims = [];
    this.flowLayer = null;
    this.flowRate = 0;
    const svg = pump ? this.wrapper.querySelector('svg') : null;
    if (!pump || !svg) return;
    const layer = document.createElementNS(SVG_NS, 'g');
    layer.style.pointerEvents = 'none';
    layer.style.display = 'none';
    const trace = (d: string, width: number, color: string): SVGPathElement => {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', color);
      path.setAttribute('stroke-width', String(width));
      layer.appendChild(path);
      return path;
    };
    for (const pipe of pump.pipes) {
      trace(pipe.d, pipe.width, 'rgba(30, 136, 229, 0.8)').setAttribute('stroke-linecap', 'round');
      const flots = trace(pipe.d, pipe.width * 0.55, 'rgba(225, 245, 254, 0.95)');
      flots.setAttribute('stroke-dasharray', `${FLOW_DASH_PX} ${FLOW_PERIOD_PX - FLOW_DASH_PX}`);
      // Un décalage qui DÉCROÎT fait avancer les traits vers la fin du tracé.
      const anim = flots.animate(
        [{ strokeDashoffset: `${FLOW_PERIOD_PX}px` }, { strokeDashoffset: '0px' }],
        { duration: 1000, iterations: Infinity, easing: 'linear' }
      );
      anim.pause();
      this.flowAnims.push(anim);
    }
    svg.appendChild(layer);
    this.flowLayer = layer;
    this.applyFlow();
  }

  /** Montre l'eau et cale sa vitesse sur le débit ; une pompe explosée est à sec. */
  private applyFlow(): void {
    if (!this.flowLayer) return;
    const flow = this._burned ? 0 : this.flowValue;
    // Par pas de 0,05 : le rapport cyclique mesuré tremble un peu d'une image à
    // l'autre, inutile de recaler l'animation pour un écart invisible.
    const rate =
      flow > 0 ? Math.round((FLOW_RATE_MIN + (FLOW_RATE_MAX - FLOW_RATE_MIN) * flow) * 20) / 20 : 0;
    if (rate === this.flowRate) return;
    this.flowLayer.style.display = rate > 0 ? '' : 'none';
    // Cadence lisible depuis les bancs (l'API ne la rend qu'à l'image suivante).
    this.flowLayer.dataset.flow = rate.toFixed(3);
    for (const anim of this.flowAnims) {
      if (rate <= 0) {
        anim.pause();
        continue;
      }
      // updatePlaybackRate garde la position en cours : l'eau ne saute pas.
      anim.updatePlaybackRate(rate);
      if (anim.playState !== 'running') anim.play();
    }
    this.flowRate = rate;
  }

  private litValue = false;
  /** LED d'un ruban (`lightStrip`) : formes de classe `pixel`, dans l'ordre du dessin. */
  private stripPixels: SVGElement[] = [];
  private stripColors: string[] = [];

  /** Ruban de LED allumé ou éteint — piloté par sim.mts. */
  get lit(): boolean {
    return this.litValue;
  }

  set lit(v: boolean) {
    if (!!v === this.litValue) return; // réécrit à chaque image
    this.litValue = !!v;
    this.applyLit();
  }

  private setupLightStrip(strip: CustomLightStrip | undefined): void {
    this.stripPixels = strip ? Array.from(this.wrapper.querySelectorAll<SVGElement>('.pixel')) : [];
    this.stripColors = strip?.colors ?? [];
    this.applyLit();
  }

  /** Colore les LED en alternance ; un ruban grillé reste éteint. */
  private applyLit(): void {
    const on = this.litValue && !this._burned && this.stripColors.length > 0;
    this.stripPixels.forEach((el, i) => {
      const { fill, filter } = on
        ? pixelStyle(hexToRgb(this.stripColors[i % this.stripColors.length]))
        : { fill: '', filter: '' };
      el.style.fill = fill;
      el.style.filter = filter;
    });
  }

  private controlValueRaw = 0;
  private switchOnRaw = false;

  private wrapper: HTMLDivElement;
  private activeValue = false;
  /** Calque de texte superposé (afficheurs I²C : LCD). */
  private screen: HTMLDivElement | null = null;
  /** Contrôle de simulation défini dans le créateur (curseur/interrupteur). */
  private control: CustomControl | null = null;
  private controlBox: HTMLDivElement | null = null;
  /** Remet le curseur affiché sur la valeur, quand elle est réglée d'ailleurs. */
  private syncCurseur: (() => void) | null = null;
  /** Paramètres du composant : un curseur peut y prendre sa borne haute. */
  private controlParams: readonly CustomParam[] = [];
  /** Surveille le paramètre qui donne la borne haute du curseur (`maxParam`). */
  private paramWatcher: MutationObserver | null = null;

  /** Bascules du dessin (cavalier, badge…) : décrites par le manifeste. */
  private toggles: readonly CustomToggle[] = [];
  /** Surveille les attributs des bascules — leurs noms viennent du manifeste. */
  private toggleWatcher: MutationObserver | null = null;

  /** Interrupteur d'une carte fille (Grove Shield…) : décrit par son manifeste. */
  private shieldSwitch: ShieldSwitch | null = null;
  /** Surveille l'attribut de l'interrupteur : son nom vient du manifeste, il ne
   *  peut donc pas figurer dans `observedAttributes`, qui est statique. */
  private shieldWatcher: MutationObserver | null = null;

  /** Module behavior.mjs optionnel : init/tick/destroy pour simulation embarquée. */
  private behavior: BehaviorModule | null = null;
  /** Fonctions de lecture/écriture des broches : injectées par sim.mts. */
  private behaviorContext: BehaviorContext | null = null;

  static get observedAttributes(): string[] {
    return ['simulating'];
  }

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = `
      .frame { display: inline-block; line-height: 0; transition: filter 0.05s; position: relative; }
      .frame--active { filter: drop-shadow(0 0 6px rgba(255, 230, 80, 0.95)); }
      .lcd {
        position: absolute;
        font-family: 'Courier New', monospace;
        white-space: pre;
        line-height: 1;
        color: #04203a;
        background: rgba(120, 220, 170, 0.0);
        pointer-events: none;
        letter-spacing: 0.05em;
      }
      ${simControlStyles.cssText}
    `;
    this.wrapper = document.createElement('div');
    this.wrapper.className = 'frame';
    shadow.append(style, this.wrapper);
  }

  private poussoir = false;
  private poussoirBranche = false;

  /** Définition du composant : injecte le SVG et calcule les broches. */
  set definition(def: PartDef) {
    if (!def.custom) return;
    this.wrapper.innerHTML = def.custom.svg;
    this.pinInfo = def.custom.pins.map((p) => ({ name: p.name, x: p.x, y: p.y, signals: [] }));
    this.control = def.custom.control ?? null;
    this.controlParams = def.custom.params ?? [];
    this.shieldSwitch = def.custom.shield?.switch ?? null;
    this.toggles = def.custom.toggles ?? [];
    this.setupShieldSwitch();
    this.setupToggles();
    this.setupParamWatcher();
    this.setupMarking(def.custom.regulator?.marking, def.attrs?.voltage);
    this.setupPump(def.custom.pump);
    this.setupLightStrip(def.custom.lightStrip);
    if (this.control?.type === 'slider') {
      const min = this.control.min ?? 0;
      this.controlValue = (min + this.sliderMax()) / 2;
    }
    this.applyMove();
    this.setupClickSwitch();
    // Écouteurs posés UNE fois : `definition` est réaffectée à chaque retouche du
    // composant, et chaque passage en empilait trois de plus (N appuis par clic).
    this.poussoir = def.kind === 'pushbutton';
    if (this.poussoir && !this.poussoirBranche) {
      this.poussoirBranche = true;
      this.wrapper.addEventListener('pointerdown', () => {
        if (this.poussoir) this.dispatchEvent(new Event('button-press'));
      });
      const release = (): void => {
        if (this.poussoir) this.dispatchEvent(new Event('button-release'));
      };
      this.wrapper.addEventListener('pointerup', release);
      this.wrapper.addEventListener('pointerleave', release);
      this.wrapper.addEventListener('pointercancel', release);
    }
  }

  /** Attribut `simulating` (setLocked) : montre/cache le contrôle de simulation. */
  attributeChangedCallback(name: string): void {
    if (name !== 'simulating') return;
    // Fin de la simulation : un levier maintenu par Ctrl+clic se relève, la
    // suivante repart du repos.
    if (!this.hasAttribute('simulating') && this.control?.click && this.control.type === 'switch') {
      this.switchOnRaw = false;
      this.clicTenu = false;
    }
    this.renderControl();
  }

  /** Borne haute du curseur : figée, ou prise dans le paramètre `maxParam`. */
  private sliderMax(): number {
    if (!this.control) return 100;
    return controlMax(this.control, this.controlParams, (attr) => this.getAttribute(attr));
  }

  /**
   * Le paramètre qui donne la borne haute du curseur se règle dans l'inspecteur :
   * son attribut n'a pas de nom fixe (il vient du manifeste) et ne peut donc pas
   * figurer dans `observedAttributes`, qui est statique — comme l'interrupteur
   * d'une carte fille, il se surveille à la main.
   */
  private setupParamWatcher(): void {
    this.paramWatcher?.disconnect();
    this.paramWatcher = null;
    const nom = this.control?.maxParam;
    if (!nom) return;
    this.paramWatcher = new MutationObserver(() => {
      // La valeur courante ne peut pas dépasser la nouvelle course.
      if (this.controlValue > this.sliderMax()) this.controlValue = this.sliderMax();
      this.renderControl();
      this.dispatchEvent(new Event('input'));
    });
    this.paramWatcher.observe(this, { attributes: true, attributeFilter: [`prm_${nom}`] });
  }

  private renderControl(): void {
    this.controlBox?.remove();
    this.controlBox = null;
    this.syncCurseur = null;
    // Hors simulation, la pièce mobile revient là où elle est dessinée : le
    // schéma au repos doit être celui de la planche, pas celui du dernier essai.
    this.applyMove();
    // Dessin cliquable en simulation (fin de course) : la main le dit.
    this.wrapper.style.cursor = this.control?.click && this.hasAttribute('simulating') ? 'pointer' : '';
    if (!this.control || !this.hasAttribute('simulating')) return;
    // Interrupteur actionné sur le dessin : pas de case à cocher (Frank, 22/12/2026).
    if (this.control.type === 'switch' && this.control.click) return;
    const box = document.createElement('div');
    box.className = 'sim-control';
    if (this.control.label) {
      const label = document.createElement('label');
      label.textContent = this.control.label;
      box.appendChild(label);
    }
    const val = document.createElement('span');
    val.className = 'val val--wide';
    const unite = this.control.unit;
    if (this.control.type === 'slider') {
      const min = this.control.min ?? 0;
      const max = this.sliderMax();
      const input = document.createElement('input');
      input.type = 'range';
      input.min = String(min);
      input.max = String(max);
      input.step = String(this.control.step ?? 1);
      input.value = String(this.controlValue);
      val.textContent = valeurLisible(this.controlValue, unite);
      input.addEventListener('input', (e) => {
        e.stopPropagation();
        this.controlValue = Number(input.value);
        val.textContent = valeurLisible(this.controlValue, unite);
        this.dispatchEvent(new Event('input'));
      });
      // SAISIE AU CLAVIER. Un curseur long de 44 px ne sait pas viser 25,5 °C :
      // sur une course de 200 degrés, un pixel en vaut quatre. Le double-clic
      // (sur le curseur OU sur la valeur, les deux sont le même réglage vu de
      // l'élève) ouvre donc un champ à la place de la valeur.
      const saisir = (e: MouseEvent): void => {
        e.stopPropagation();
        e.preventDefault();
        this.ouvrirSaisie(box, val, input, min, max, unite);
      };
      input.addEventListener('dblclick', saisir);
      val.addEventListener('dblclick', saisir);
      val.style.cursor = 'text';
      // Ambiance commune : la valeur peut venir d'un autre composant. On ne touche
      // pas au curseur déjà en place, sous peine d'interrompre le glisser.
      this.syncCurseur = () => {
        if (Number(input.value) !== this.controlValueRaw) input.value = String(this.controlValueRaw);
        val.textContent = valeurLisible(this.controlValueRaw, unite);
      };
      box.append(input, val);
    } else {
      // Interrupteur : case à cocher native (lisible à petite taille).
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = this.switchOn;
      val.textContent = this.switchOn ? 'ON' : 'OFF';
      input.addEventListener('input', (e) => {
        e.stopPropagation();
        this.switchOn = input.checked;
        val.textContent = this.switchOn ? 'ON' : 'OFF';
        this.dispatchEvent(new Event('input'));
      });
      // Environnement programmé : l'état peut changer sans la souris.
      this.syncCurseur = () => {
        input.checked = this.switchOnRaw;
        val.textContent = this.switchOnRaw ? 'ON' : 'OFF';
      };
      box.append(input, val);
    }
    this.shadowRoot?.appendChild(box);
    this.controlBox = box;
  }

  /**
   * Remplace la valeur par un champ de saisie, le temps d'y taper un nombre.
   *
   * POURQUOI LA VIRGULE ET LE POINT VALENT PAREIL. Un `<input type="number">`
   * refuse la virgule sur un clavier français : il rend une chaîne vide, et la
   * valeur tapée est perdue en silence. On prend donc un champ TEXTE et on
   * normalise nous-mêmes — l'élève tape « 25,5 » ou « 25.5 », c'est le même
   * quart de degré.
   *
   * Entrée valide, Échap annule, la perte du focus vaut validation (c'est ce
   * que fait tout champ de tableur). Hors bornes, la valeur est ramenée dans la
   * course du curseur plutôt que refusée : un capteur à −80 °C affiche sa borne,
   * il ne reste pas muet.
   */
  private ouvrirSaisie(
    box: HTMLDivElement,
    val: HTMLSpanElement,
    curseur: HTMLInputElement,
    min: number,
    max: number,
    unite?: string
  ): void {
    if (box.querySelector('input.saisie')) return; // déjà ouverte
    const champ = document.createElement('input');
    champ.type = 'text';
    champ.className = 'val val--wide saisie';
    champ.value = String(this.controlValue);
    val.style.display = 'none';
    box.insertBefore(champ, val);
    champ.focus();
    champ.select();

    let clos = false;
    const fermer = (valider: boolean): void => {
      if (clos) return;
      clos = true;
      if (valider) {
        const n = Number(champ.value.trim().replace(',', '.'));
        if (Number.isFinite(n)) {
          this.controlValue = Math.min(max, Math.max(min, n));
          curseur.value = String(this.controlValue);
          this.dispatchEvent(new Event('input'));
        }
      }
      val.textContent = valeurLisible(this.controlValue, unite);
      val.style.display = '';
      champ.remove();
    };

    champ.addEventListener('keydown', (e) => {
      // Les touches ne doivent pas remonter à l'atelier : Suppr y efface le
      // composant sélectionné, et les flèches le déplacent.
      e.stopPropagation();
      if (e.key === 'Enter') fermer(true);
      else if (e.key === 'Escape') fermer(false);
    });
    champ.addEventListener('blur', () => fermer(true));
    // Le clic dans le champ ne doit ni sélectionner ni déplacer le composant.
    champ.addEventListener('pointerdown', (e) => e.stopPropagation());
  }

  /**
   * Affiche le texte d'un afficheur LCD par-dessus le dessin, dans la zone écran
   * (x,y,w,h en px du repère du composant). La police est dimensionnée pour
   * remplir la zone selon le nombre de lignes/colonnes.
   */
  setLcd(lines: string[], rect: { x: number; y: number; w: number; h: number }): void {
    if (!this.screen) {
      this.screen = document.createElement('div');
      this.screen.className = 'lcd';
      this.wrapper.appendChild(this.screen);
    }
    const rows = Math.max(1, lines.length);
    const cols = Math.max(1, ...lines.map((l) => l.length));
    const fontH = rect.h / rows;
    this.screen.style.left = `${rect.x}px`;
    this.screen.style.top = `${rect.y}px`;
    this.screen.style.width = `${rect.w}px`;
    this.screen.style.height = `${rect.h}px`;
    this.screen.style.fontSize = `${Math.max(4, fontH * 0.85)}px`;
    // Largeur de caractère ≈ 0,6 em en monospace : ajuste pour tenir cols colonnes.
    this.screen.style.letterSpacing = `${Math.max(0, rect.w / cols - fontH * 0.6) * 0.5}px`;
    this.screen.textContent = lines.join('\n');
  }

  /**
   * Colore un groupe nommé du dessin (projecteur DMX : le groupe « LED »).
   *
   * Les formes du dessin portent leur remplissage en style INLINE, souvent un
   * dégradé (`fill:url(#…)`) : poser un `fill` sur le groupe ne se verrait pas.
   * On écrase donc la propriété sur chaque descendant, en `!important`, après
   * avoir mis de côté le style d'origine — `color = null` le restitue tel quel.
   *
   * La peinture n'est pas un aplat : chaque LED reçoit un DÉGRADÉ RADIAL en
   * `objectBoundingBox` (cœur clair décalé vers le haut-gauche, bord assombri)
   * qui la fait paraître bombée plutôt que découpée dans du papier.
   */
  setGroupColor(groupId: string, color: string | null, glow = 0): void {
    const group = this.wrapper.querySelector(`#${CSS.escape(groupId)}`);
    if (!(group instanceof SVGElement)) return;
    // Appelé à CHAQUE image de simulation : ne retoucher le DOM que si l'état
    // demandé a changé — ou si le dessin a été re-rendu sous nos pieds.
    const etat = color === null ? '' : `${groupId}|${color}|${glow.toFixed(2)}`;
    if (etat === this.ledState && (color === null || this.ledGrad?.isConnected)) return;
    this.ledState = etat;
    if (color === null) {
      for (const clone of group.querySelectorAll(`[${LED_CLONE}]`)) clone.remove();
      for (const source of group.querySelectorAll(`[${LED_SOURCE}]`)) source.removeAttribute(LED_SOURCE);
      this.ledDefs?.remove();
      this.ledDefs = null;
      this.ledGrad = null;
      for (const el of this.savedStyles.keys()) {
        const orig = this.savedStyles.get(el);
        if (orig === null || orig === undefined) el.removeAttribute('style');
        else el.setAttribute('style', orig);
      }
      this.savedStyles.clear();
      group.style.removeProperty('filter');
      return;
    }
    this.splitLeds(group);
    const paint = this.ledGradient(group, color, glow);
    for (const el of [group, ...group.querySelectorAll('*')] as SVGElement[]) {
      if (el.hasAttribute(LED_SOURCE)) continue; // chemin groupé, remplacé par ses LED
      if (!el.hasAttribute(LED_CLONE) && !this.savedStyles.has(el)) {
        this.savedStyles.set(el, el.getAttribute('style'));
      }
      el.style.setProperty('fill', paint, 'important');
      // Un dessin peut peindre ses LED éteintes en translucide : allumées,
      // elles doivent être franches quelle que soit leur opacité d'origine.
      el.style.setProperty('fill-opacity', '1', 'important');
      el.style.setProperty('opacity', '1', 'important');
    }
    // Halo : c'est ce qui distingue un projecteur ALLUMÉ d'un projecteur peint.
    group.style.setProperty('filter', glow > 0 ? `drop-shadow(0 0 ${(6 * glow).toFixed(1)}px ${color})` : 'none');
  }

  /**
   * Sort chaque LED dans son propre `<path>`.
   *
   * Une couronne de LED est dessinée comme UN chemin de 13, 20 puis 26
   * sous-chemins : un dégradé en `objectBoundingBox` posé là s'étalerait sur la
   * couronne entière au lieu de bomber chaque LED. Les sous-chemins repartant
   * d'un `M` absolu, chacun tient debout seul — un `m` relatif, lui, se
   * déplacerait : ces chemins-là sont laissés tels quels.
   */
  private splitLeds(group: SVGElement): void {
    if (group.querySelector(`[${LED_CLONE}]`)) return; // déjà éclaté
    for (const el of Array.from(group.querySelectorAll('path'))) {
      const d = el.getAttribute('d') ?? '';
      if (d.includes('m')) continue;
      const leds = d.split(/(?=M)/).filter((s) => s.trim());
      if (leds.length < 2) continue;
      if (!this.savedStyles.has(el)) this.savedStyles.set(el, el.getAttribute('style'));
      for (const led of leds) {
        const forme = el.cloneNode(false) as SVGElement;
        forme.removeAttribute('id');
        forme.setAttribute('d', led);
        forme.setAttribute(LED_CLONE, '');
        el.parentNode?.insertBefore(forme, el);
      }
      el.setAttribute(LED_SOURCE, '');
      el.style.setProperty('display', 'none', 'important');
    }
  }

  /**
   * Dégradé radial d'une LED allumée : cœur clair (d'autant plus blanc que la
   * LED brille fort), couleur demandée à mi-course, bord assombri. Il vit dans
   * un `<defs>` ajouté au SVG — donc dans le shadow root du composant, où son
   * id ne peut se cogner à celui d'une autre instance.
   */
  private ledGradient(group: SVGElement, color: string, glow: number): string {
    const svg = group.ownerSVGElement;
    if (!svg) return color;
    const rgb = (color.match(/\d+/g) ?? ['255', '255', '255']).map(Number);
    const vers = (cible: number, k: number): string =>
      `rgb(${rgb.map((v) => Math.round(v + (cible - v) * k)).join(',')})`;
    const coeur = 0.35 + 0.5 * Math.min(1, Math.max(0, glow));
    const stops: [number, string][] = [
      [0, vers(255, coeur)],
      [0.3, vers(255, coeur * 0.4)],
      [0.65, color],
      [1, vers(0, 0.45)],
    ];
    if (!this.ledGrad?.isConnected) {
      this.ledDefs = document.createElementNS(SVG_NS, 'defs');
      this.ledGrad = document.createElementNS(SVG_NS, 'radialGradient');
      this.ledGrad.setAttribute('id', LED_GRAD_ID);
      this.ledGrad.setAttribute('cx', '0.36');
      this.ledGrad.setAttribute('cy', '0.3');
      this.ledGrad.setAttribute('r', '0.75');
      this.ledDefs.appendChild(this.ledGrad);
      svg.appendChild(this.ledDefs);
    }
    this.ledGrad.textContent = '';
    for (const [offset, teinte] of stops) {
      const stop = document.createElementNS(SVG_NS, 'stop');
      stop.setAttribute('offset', String(offset));
      stop.setAttribute('stop-color', teinte);
      this.ledGrad.appendChild(stop);
    }
    return `url(#${LED_GRAD_ID})`;
  }

  /** Styles d'origine des formes recolorées (`null` = pas d'attribut style). */
  private savedStyles = new Map<SVGElement, string | null>();
  /** Dégradé des LED allumées, et le `<defs>` qui le porte. */
  private ledGrad: SVGElement | null = null;
  private ledDefs: SVGElement | null = null;
  /** Dernier état peint (`groupe|couleur|intensité`) : évite un DOM retouché par image. */
  private ledState = '';

  /**
   * Interrupteur d'une carte fille : une zone transparente posée par-dessus le
   * dessin le rend cliquable, et le bouton glisse d'une position à l'autre.
   *
   * Tout vient du manifeste (`shield.switch`) : l'attribut qui garde la
   * position, l'id du bouton, la zone cliquable et la course de chaque position.
   * Le clic reflète l'attribut PUIS émet `pwr-change`, que l'éditeur persiste
   * dans le schéma — la netlist relie alors les VCC des prises à l'autre rail.
   */
  private setupShieldSwitch(): void {
    this.shieldWatcher?.disconnect();
    this.shieldWatcher = null;
    const sw = this.shieldSwitch;
    if (!sw) return;
    const svg = this.wrapper.querySelector('svg');
    if (!svg) return;
    const zone = document.createElementNS(SVG_NS, 'rect');
    zone.setAttribute('x', String(sw.zone.x));
    zone.setAttribute('y', String(sw.zone.y));
    zone.setAttribute('width', String(sw.zone.w));
    zone.setAttribute('height', String(sw.zone.h));
    zone.setAttribute('fill', 'transparent');
    zone.style.cursor = 'pointer';
    if (sw.title) {
      const title = document.createElementNS(SVG_NS, 'title');
      title.textContent = sw.title;
      zone.appendChild(title);
    }
    // pointerdown + stopPropagation : le clic bascule l'interrupteur sans
    // démarrer le déplacement de la carte (écouteur du corps dans l'éditeur).
    zone.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      const i = sw.options.indexOf(shieldOption(sw, this.attrsSnapshot()));
      const next = sw.options[(i + 1) % sw.options.length];
      this.setAttribute(sw.attr, next.value);
      this.dispatchEvent(
        new CustomEvent('pwr-change', { detail: next.value, bubbles: true, composed: true })
      );
    });
    svg.appendChild(zone);
    // L'éditeur pose les attributs APRÈS `definition`, et l'inspecteur les
    // réécrit ensuite : c'est l'attribut lui-même qu'on suit, pas un appel.
    this.shieldWatcher = new MutationObserver(() => this.applyShieldSwitch());
    this.shieldWatcher.observe(this, { attributes: true, attributeFilter: [sw.attr] });
    this.applyShieldSwitch();
  }

  /** Les attributs de l'élément, sous la forme attendue par `shieldOption`. */
  private attrsSnapshot(): Record<string, string> {
    const out: Record<string, string> = {};
    for (const a of this.attributes) out[a.name] = a.value;
    return out;
  }

  /** Place le bouton de l'interrupteur sur la position courante de l'attribut. */
  private applyShieldSwitch(): void {
    const sw = this.shieldSwitch;
    if (!sw) return;
    const knob = this.wrapper.querySelector(`#${CSS.escape(sw.knob)}`);
    if (!(knob instanceof SVGElement)) return;
    if (!this.moveBase.has(knob)) this.moveBase.set(knob, knob.getAttribute('transform'));
    const base = this.moveBase.get(knob) ?? null;
    const dx = shieldOption(sw, this.attrsSnapshot()).dx;
    if (!dx) {
      if (base === null) knob.removeAttribute('transform');
      else knob.setAttribute('transform', base);
      return;
    }
    // Même piège que `applyMove` : la course est donnée en pixels du dessin, la
    // forme vit sous le `matrix(3.78…)` d'Inkscape. On divise par l'échelle du
    // parent pour que le bouton parcoure la bonne distance.
    const parent = knob.parentNode as SVGGraphicsElement | null;
    const m = parent?.getCTM?.() ?? null;
    const sx = m ? Math.hypot(m.a, m.b) || 1 : 1;
    knob.setAttribute('transform', `translate(${(dx / sx).toFixed(4)},0)${base ? ` ${base}` : ''}`);
  }

  /**
   * Replace la pièce mobile déclarée par le contrôle (`control.move`) : l'obstacle
   * d'une barrière optique monte quand sa case est cochée.
   *
   * Le déplacement est donné en PIXELS DU DESSIN (repère du viewBox), alors que
   * la forme visée vit sous le `<g transform="matrix(3.78…)">` que laisse la
   * planche Inkscape — un `translate` posé tel quel serait donc multiplié par
   * l'échelle du groupe. On divise par l'échelle réelle du parent, lue dans sa
   * matrice courante : le composant bouge de la bonne distance quelle que soit
   * l'origine du dessin.
   *
   * Plusieurs pièces possibles (tableau), chacune translatée, tournée ou
   * écrasée autour d'un pivot : le levier d'un fin de course pivote pendant que
   * son bouton s'enfonce. Le mouvement voulu est écrit dans le repère du dessin
   * puis ramené dans celui du parent de la pièce (matrice M des groupes
   * traversés, lue dans leurs attributs `transform` : exacte même hors rendu).
   *
   * Au repos (hors simulation, interrupteur ouvert) l'attribut `transform` est
   * RETIRÉ plutôt que mis à zéro : le dessin revient exactement à ce qu'il est
   * dans le fichier.
   */
  private applyMove(): void {
    const mv = this.control?.move;
    if (!mv) return;
    const k = this.moveRatio();
    for (const piece of Array.isArray(mv) ? mv : [mv]) {
      const cible = this.wrapper.querySelector(`#${CSS.escape(piece.group)}`);
      if (!(cible instanceof SVGGraphicsElement)) continue;
      if (!this.moveBase.has(cible)) this.moveBase.set(cible, cible.getAttribute('transform'));
      const base = this.moveBase.get(cible) ?? null;
      if (k === 0) {
        if (base === null) cible.removeAttribute('transform');
        else cible.setAttribute('transform', base);
        continue;
      }
      // M : repère du parent → repère du dessin (viewBox).
      let m = new DOMMatrix();
      for (let n = cible.parentNode; n instanceof SVGGraphicsElement && !(n instanceof SVGSVGElement); n = n.parentNode) {
        const t = n.transform.baseVal.consolidate();
        if (t) m = new DOMMatrix([t.matrix.a, t.matrix.b, t.matrix.c, t.matrix.d, t.matrix.e, t.matrix.f]).multiply(m);
      }
      const [px, py] = piece.pivot ?? [0, 0];
      const voulu = new DOMMatrix()
        .translate((piece.dx ?? 0) * k, (piece.dy ?? 0) * k)
        .translate(px, py)
        .rotate((piece.rotate ?? 0) * k)
        .scale(1 + ((piece.scaleX ?? 1) - 1) * k, 1 + ((piece.scaleY ?? 1) - 1) * k)
        .translate(-px, -py);
      // Dans le repère du parent : M⁻¹ · voulu · M, posé EN TÊTE du transform d'origine.
      const r = m.inverse().multiply(voulu).multiply(m);
      const f = (v: number): string => (Math.abs(v) < 1e-9 ? '0' : v.toFixed(6));
      cible.setAttribute(
        'transform',
        `matrix(${f(r.a)},${f(r.b)},${f(r.c)},${f(r.d)},${f(r.e)},${f(r.f)})${base ? ` ${base}` : ''}`
      );
    }
  }

  /**
   * `control.click` : en simulation, le dessin s'actionne comme un poussoir —
   * bouton enfoncé = levier baissé, relâché = levier relevé ; Ctrl (Cmd sur Mac)
   * tenu au relâcher le maintient baissé, et le clic simple suivant le relâche
   * (Frank, 22/12/2026). Écouteurs posés une seule fois (la définition est
   * réaffectée à chaque retouche) ; ils relisent le contrôle courant.
   */
  private setupClickSwitch(): void {
    if (this.clicBranche) return;
    this.clicBranche = true;
    const actif = (): boolean =>
      Boolean(this.control?.click && this.control.type === 'switch' && this.hasAttribute('simulating'));
    const poser = (v: boolean): void => {
      if (this.switchOnRaw === v) return;
      this.switchOn = v;
      this.dispatchEvent(new Event('input'));
    };
    this.wrapper.addEventListener('pointerdown', (e) => {
      if (!actif() || e.button !== 0) return;
      // Le geste agit sur le composant : pas de glisser ni de sélection derrière.
      e.stopPropagation();
      e.preventDefault();
      this.clicTenu = true;
      // Capturé : le relâcher arrive ici même si la souris a quitté le dessin.
      try { this.wrapper.setPointerCapture(e.pointerId); } catch { /* pointeur déjà parti */ }
      poser(true);
    });
    const relacher = (e: PointerEvent): void => {
      if (!this.clicTenu) return;
      this.clicTenu = false;
      if (!actif()) return;
      // Ctrl au relâcher : le levier reste baissé.
      if (e.type === 'pointerup' && ctrlCmdPressed(e)) return;
      poser(false);
    };
    this.wrapper.addEventListener('pointerup', relacher);
    this.wrapper.addEventListener('pointercancel', relacher);
  }

  private clicBranche = false;
  /** Bouton de la souris tenu sur le dessin (appui en cours). */
  private clicTenu = false;

  /** Avancement du contrôle : 0 au repos, 1 à fond (interrupteur fermé). */
  private moveRatio(): number {
    if (!this.control || !this.hasAttribute('simulating')) return 0;
    if (this.control.type === 'switch') return this.switchOnRaw ? 1 : 0;
    const min = this.control.min ?? 0;
    const max = this.sliderMax();
    if (max === min) return 0;
    return Math.min(1, Math.max(0, (this.controlValueRaw - min) / (max - min)));
  }

  /** Transform d'origine de chaque pièce déplacée (`null` = pas d'attribut). */
  private moveBase = new Map<SVGElement, string | null>();

  /**
   * Bascules du dessin : une pièce que le clic déplace d'un cran (le cavalier de
   * mode d'une carte RFID, la flèche qui pousse le badge dans la boucle). Tout
   * vient du manifeste — l'attribut qui garde la position, la pièce déplacée, la
   * forme sur laquelle on clique, celle qui se retourne, et la course de chaque
   * position. Le clic écrit l'attribut PUIS émet `toggle-change`, que l'éditeur
   * persiste dans le schéma.
   */
  private setupToggles(): void {
    this.toggleWatcher?.disconnect();
    this.toggleWatcher = null;
    if (this.toggles.length === 0) return;
    const svg = this.wrapper.querySelector('svg');
    if (!svg) return;
    for (const tg of this.toggles) {
      const piece = this.svgPiece(tg.handle ?? (tg.zone ? '' : tg.knob));
      const zone = piece ?? this.zoneRect(tg);
      if (!zone) continue;
      if (!piece) svg.appendChild(zone);
      zone.style.cursor = 'pointer';
      // Une forme du dessin peut être déclarée non cliquable par sa feuille de
      // style : on le force, sinon le clic passe au travers.
      zone.style.pointerEvents = 'auto';
      if (tg.title && !zone.querySelector('title')) {
        const title = document.createElementNS(SVG_NS, 'title');
        title.textContent = tg.title;
        zone.appendChild(title);
      }
      // pointerdown + stopPropagation : le clic bascule la pièce sans démarrer
      // le déplacement du composant (écouteur du corps dans l'éditeur).
      zone.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const i = tg.options.indexOf(toggleOption(tg, (a) => this.getAttribute(a)));
        const next = tg.options[(i + 1) % tg.options.length];
        this.setAttribute(tg.attr, next.value);
        this.dispatchEvent(
          new CustomEvent('toggle-change', {
            detail: { attr: tg.attr, value: next.value },
            bubbles: true,
            composed: true,
          })
        );
      });
    }
    // L'éditeur pose les attributs APRÈS `definition`, et l'inspecteur les
    // réécrit ensuite : c'est l'attribut lui-même qu'on suit, pas un appel.
    this.toggleWatcher = new MutationObserver(() => this.applyToggles());
    this.toggleWatcher.observe(this, {
      attributes: true,
      attributeFilter: this.toggles.map((tg) => tg.attr),
    });
    this.applyToggles();
  }

  /** Surveille l'attribut `voltage` : l'inscription du boîtier suit la tension réglée. */
  private markingWatcher: MutationObserver | null = null;

  /**
   * Inscription dépendante de la tension (régulateur : 78xx). Le groupe désigné
   * garde sa première ligne de texte, centrée sur l'ensemble des lignes d'origine.
   */
  private setupMarking(marking: { group: string; template: string } | undefined, defaultVolts?: string): void {
    this.markingWatcher?.disconnect();
    this.markingWatcher = null;
    const group = marking ? this.svgPiece(marking.group) : null;
    if (!marking || !group) return;
    const lines = Array.from(group.querySelectorAll('text'));
    if (lines.length === 0) return;
    const ys = lines.map((l) => Number(l.getAttribute('y')) || 0);
    lines[0].setAttribute('y', String((Math.min(...ys) + Math.max(...ys)) / 2));
    for (const extra of lines.slice(1)) extra.remove();
    const apply = (): void => {
      const volts = Number(this.getAttribute('voltage') ?? defaultVolts);
      lines[0].textContent = marking.template.replace('{v}', regulatorVoltCode(volts));
    };
    this.markingWatcher = new MutationObserver(apply);
    this.markingWatcher.observe(this, { attributes: true, attributeFilter: ['voltage'] });
    apply();
  }

  /** Une pièce du dessin par son id (chaîne vide = aucune). */
  private svgPiece(id: string): SVGGraphicsElement | null {
    if (!id) return null;
    const el = this.wrapper.querySelector(`#${CSS.escape(id)}`);
    return el instanceof SVGGraphicsElement ? el : null;
  }

  /** Rectangle transparent posé sur la zone cliquable déclarée, s'il y en a une. */
  private zoneRect(tg: CustomToggle): SVGGraphicsElement | null {
    if (!tg.zone) return null;
    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('x', String(tg.zone.x));
    rect.setAttribute('y', String(tg.zone.y));
    rect.setAttribute('width', String(tg.zone.w));
    rect.setAttribute('height', String(tg.zone.h));
    rect.setAttribute('fill', 'transparent');
    return rect;
  }

  /** Replace (et retourne) les pièces des bascules sur leur position courante. */
  private applyToggles(): void {
    for (const tg of this.toggles) {
      const opt = toggleOption(tg, (a) => this.getAttribute(a));
      const knob = this.svgPiece(tg.knob);
      if (knob) this.translatePiece(knob, opt.dx ?? 0, opt.dy ?? 0);
      if (tg.flip) {
        const piece = this.svgPiece(tg.flip);
        if (piece) this.flipPiece(piece, Boolean(opt.flip));
      }
    }
  }

  /**
   * Déplace une pièce de `dx`/`dy` PIXELS DU DESSIN. Même piège que `applyMove` :
   * la forme vit sous le `matrix(3.78…)` d'Inkscape, on divise donc par l'échelle
   * du parent pour que la course fasse la bonne distance à l'écran.
   */
  private translatePiece(piece: SVGElement, dx: number, dy: number): void {
    if (!this.moveBase.has(piece)) this.moveBase.set(piece, piece.getAttribute('transform'));
    const base = this.moveBase.get(piece) ?? null;
    if (!dx && !dy) {
      if (base === null) piece.removeAttribute('transform');
      else piece.setAttribute('transform', base);
      return;
    }
    const parent = piece.parentNode as SVGGraphicsElement | null;
    const m = parent?.getCTM?.() ?? null;
    const sx = m ? Math.hypot(m.a, m.b) || 1 : 1;
    const sy = m ? Math.hypot(m.c, m.d) || 1 : 1;
    const tx = (dx / sx).toFixed(4);
    const ty = (dy / sy).toFixed(4);
    piece.setAttribute('transform', `translate(${tx},${ty})${base ? ` ${base}` : ''}`);
  }

  /**
   * Retourne une pièce sur elle-même (miroir horizontal) : la flèche du badge
   * pointe vers la droite quand il est dehors, vers la gauche quand il est dans
   * la boucle. Le miroir s'écrit APRÈS le transform d'origine — il travaille
   * dans le repère de la forme, celui où sa boîte est mesurée.
   */
  private flipPiece(piece: SVGGraphicsElement, flipped: boolean): void {
    if (!this.flipBase.has(piece)) this.flipBase.set(piece, piece.getAttribute('transform'));
    const base = this.flipBase.get(piece) ?? null;
    if (!flipped) {
      if (base === null) piece.removeAttribute('transform');
      else piece.setAttribute('transform', base);
      return;
    }
    const box = piece.getBBox?.();
    if (!box) return;
    const cx = box.x + box.width / 2;
    piece.setAttribute(
      'transform',
      `${base ? `${base} ` : ''}translate(${(2 * cx).toFixed(4)},0) scale(-1,1)`
    );
  }

  /** Transform d'origine de chaque pièce retournée (`null` = pas d'attribut). */
  private flipBase = new Map<SVGElement, string | null>();

  /** Texte d'origine de chaque zone écrite : ce qui revient quand on la rend
   *  (« Code RFID » réapparaît dès que le badge quitte la boucle). */
  private texteBase = new Map<Element, string>();

  /**
   * Écrit un texte dans une zone de texte du dessin (le code lu par la carte
   * RFID). Le `<text>` d'Inkscape porte un `<tspan>` : c'est LUI qu'il faut
   * remplir, sinon le texte d'origine reste affiché. `null` remet ce qui était
   * écrit sur la planche.
   */
  setSvgText(id: string, texte: string | null): void {
    const el = this.wrapper.querySelector(`#${CSS.escape(id)}`);
    if (!(el instanceof SVGElement)) return;
    const cible = el.querySelector('tspan') ?? el;
    if (!this.texteBase.has(cible)) this.texteBase.set(cible, cible.textContent ?? '');
    const valeur = texte ?? this.texteBase.get(cible) ?? '';
    if (cible.textContent !== valeur) cible.textContent = valeur;
  }

  /** Retour visuel (LED/buzzer actif) : halo lumineux autour du dessin. */
  set active(value: boolean) {
    if (value === this.activeValue) return;
    this.activeValue = value;
    this.wrapper.classList.toggle('frame--active', value);
  }

  get active(): boolean {
    return this.activeValue;
  }

  /**
   * Injecte un module behavior.mjs préalablement compilé (reçu du .kompix).
   * Crée le contexte et appelle init() si présent.
   */
  injectBehavior(
    module: BehaviorModule,
    readPin: (name: string) => 0 | 1,
    writePin: (name: string, value: 0 | 1) => void,
  ): void {
    this.behavior = module;
    const self = this;
    const ctx: any = {
      pinInfo: this.pinInfo,
      readPin,
      writePin,
    };
    Object.defineProperty(ctx, 'active', {
      get: () => self.activeValue,
      enumerable: true,
    });
    Object.defineProperty(ctx, 'controlValue', {
      get: () => self.controlValue,
      enumerable: true,
    });
    Object.defineProperty(ctx, 'switchOn', {
      get: () => self.switchOn,
      enumerable: true,
    });
    this.behaviorContext = ctx;
    if (this.behavior.init) {
      this.behavior.init(ctx);
    }
  }

  /** Appelle tick() du behavior à chaque frame de simulation. */
  tickBehavior(): void {
    if (this.behavior?.tick && this.behaviorContext) {
      this.behavior.tick(this.behaviorContext as any);
    }
  }

  /** Nettoie le behavior à l'arrêt de la simulation. */
  destroyBehavior(): void {
    if (this.behavior?.destroy && this.behaviorContext) {
      this.behavior.destroy(this.behaviorContext as any);
    }
    this.behavior = null;
    this.behaviorContext = null;
  }
}

/**
 * Valeur montrée à côté du curseur de simulation. Un éclairement de plein soleil
 * s'écrit « 100 klx », pas « 100000 lx » : au-delà de trois chiffres la valeur
 * passe au multiple (k puis M), si bien que l'étiquette tient toujours en trois
 * chiffres et trois lettres — sinon l'unité partait à la ligne toute seule.
 */
function valeurLisible(valeur: number, unite?: string): string {
  const u = unite ?? '';
  const abs = Math.abs(valeur);
  if (u && abs >= 1_000_000) return `${Math.round(valeur / 1_000_000)} M${u}`;
  if (u && abs >= 1000) return `${Math.round(valeur / 1000)} k${u}`;
  return u ? `${valeur} ${u}` : String(valeur);
}

if (!customElements.get('kablix-custom-part')) {
  customElements.define('kablix-custom-part', CustomPartElement);
}
