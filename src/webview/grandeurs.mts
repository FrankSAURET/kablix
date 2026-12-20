// Panneau « Grandeurs physiques » (Frank, 20/12/2026), à côté du moniteur série
// et du traceur : une carte par grandeur présente dans le schéma (picto), et dans
// la carte une ligne par composant — curseur et valeur du moment, en gros.
//
// Le panneau ne retient aucune valeur : il LIT les composants à chaque image et
// n'écrit que sur un geste. L'environnement programmé, l'ambiance commune et les
// curseurs du schéma restent donc seuls maîtres, et tout reste d'accord.
import { ciblesDuSchema, type Cible } from './diagram/environnement.mjs';
import type { Part } from './diagram/model.mjs';
import { locale, t } from './i18n.mjs';
import { pictoGrandeur } from './grandeurs-pictos.mjs';

/** Accès aux composants vivants, prêté par sim.mts. */
export interface AccesGrandeurs {
  lire(cible: Cible): number;
  /** Geste de l'utilisateur : même effet que le curseur du composant. */
  regler(cible: Cible, valeur: number): void;
}

interface Ligne {
  cible: Cible;
  entree: HTMLInputElement;
  valeur: HTMLElement;
  /** Dernière valeur montrée : on ne touche au DOM que si elle change. */
  vue: number | null;
}

/** Décimales utiles : celles du pas, dans l'unité affichée (0,01 mW/cm² = 10 lx → 0). */
function decimales(cible: Cible): number {
  const pas = cible.reglage.pas * cible.reglage.facteur;
  for (let n = 0; n < 4; n++) if (Math.abs(pas * 10 ** n - Math.round(pas * 10 ** n)) < 1e-6) return n;
  return 4;
}

/** Valeur du composant → texte, dans l'unité de la grandeur. */
export function texteValeur(cible: Cible, valeur: number): string {
  if (!Number.isFinite(valeur)) return '—';
  if (cible.genre === 'ouiNon') return valeur ? t('yes') : t('no');
  const n = (valeur * cible.reglage.facteur).toFixed(decimales(cible));
  return `${locale() === 'fr' ? n.replace('.', ',') : n}${cible.unite ? ` ${cible.unite}` : ''}`;
}

/**
 * Regroupe les réglages par grandeur. Deux composants de bibliothèque dont le
 * curseur ne dit pas la même chose (« débit », « pression ») font deux cartes.
 */
export function parGrandeur(cibles: readonly Cible[]): Cible[][] {
  const groupes = new Map<string, Cible[]>();
  for (const c of cibles) {
    const cle = [c.noms[0], c.nom, c.unite].join('|');
    groupes.set(cle, [...(groupes.get(cle) ?? []), c]);
  }
  return [...groupes.values()];
}

export class PanneauGrandeurs {
  private lignes: Ligne[] = [];
  private signature = '';

  constructor(private liste: HTMLElement, private acces: AccesGrandeurs) {}

  /** Refait les cartes si le schéma a changé. Rend faux s'il n'y a rien à montrer. */
  construire(parts: readonly Part[]): boolean {
    const cibles = ciblesDuSchema(parts);
    const signature = JSON.stringify(cibles);
    if (signature !== this.signature) {
      this.signature = signature;
      this.lignes = [];
      this.liste.replaceChildren(...parGrandeur(cibles).map((g) => this.carte(g)));
    }
    this.rafraichir();
    return cibles.length > 0;
  }

  /** À chaque image : reprend la valeur des composants. */
  rafraichir(): void {
    for (const l of this.lignes) {
      const v = this.acces.lire(l.cible);
      if (Object.is(v, l.vue)) continue;
      l.vue = v;
      l.valeur.textContent = texteValeur(l.cible, v);
      if (l.cible.genre === 'ouiNon') l.entree.checked = v === 1;
      else if (Number.isFinite(v)) l.entree.value = String(v);
      l.entree.setAttribute('aria-valuetext', l.valeur.textContent);
    }
  }

  private carte(groupe: Cible[]): HTMLElement {
    const carte = document.createElement('div');
    carte.className = 'grandeurs__carte';
    carte.dataset.grandeur = groupe[0].noms[0];
    const titre = document.createElement('div');
    titre.className = 'grandeurs__titre';
    titre.innerHTML = pictoGrandeur(groupe[0].noms[0]); // dessin figé du module, jamais un texte du projet
    const nom = document.createElement('span');
    nom.textContent = groupe[0].nom;
    titre.append(nom);
    const lignes = document.createElement('div');
    lignes.className = 'grandeurs__lignes';
    lignes.append(...groupe.map((c) => this.ligne(c)));
    carte.append(titre, lignes);
    return carte;
  }

  private ligne(cible: Cible): HTMLElement {
    const el = document.createElement('label');
    el.className = 'grandeurs__ligne';
    el.dataset.part = cible.partId;
    const repere = document.createElement('span');
    repere.className = 'grandeurs__repere';
    repere.textContent = cible.partId;
    const entree = document.createElement('input');
    if (cible.genre === 'ouiNon') {
      entree.type = 'checkbox';
    } else {
      entree.type = 'range';
      // Bornes avant la valeur : le navigateur ramène la valeur dans les bornes du moment.
      entree.min = String(cible.reglage.min);
      entree.max = String(cible.reglage.max);
      entree.step = String(cible.reglage.pas);
    }
    const valeur = document.createElement('output');
    valeur.className = 'grandeurs__valeur';
    // Place de la valeur la plus longue : le curseur ne bouge pas quand elle change.
    const bouts = cible.genre === 'ouiNon' ? [0, 1] : [cible.reglage.min, cible.reglage.max];
    valeur.style.minWidth = `${Math.max(...bouts.map((v) => texteValeur(cible, v).length))}ch`;
    entree.addEventListener('input', () => {
      this.acces.regler(cible, entree.type === 'checkbox' ? Number(entree.checked) : Number(entree.value));
      this.rafraichir();
    });
    this.lignes.push({ cible, entree, valeur, vue: null });
    el.append(repere, entree, valeur);
    return el;
  }
}
