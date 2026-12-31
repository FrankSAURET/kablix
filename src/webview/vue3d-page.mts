// Côté page de la vue 3D du montage (piste 11, lot D6c).
//
// Le bouton « 3D » de la barre n'apparaît que pour un projet qui a un
// `system.json`. Au clic, la page envoie le schéma courant à l'extension
// (`vue3dDemande`) ; l'extension rend le document lu, ses volumes et ses
// problèmes (`vue3d`). Le paquet `dist/vue3d.js` (three.js, ~600 Ko) n'est
// chargé qu'à ce moment, une seule fois, par une balise <script> à nonce.
//
// Vue fermée (P29.5, recette A10.7e) : si la feuille a un fin de course, la
// simulation demande les mêmes données en silence (`calcul` = numéro de la
// demande) et fait tourner le montage sans l'afficher ; seuls les fins de
// course y sont lus. À la fermeture en simulation, la vue rend son calcul ; à
// l'ouverture, elle reprend celui en cours. Tout est jeté à l'arrêt.

import { t } from './i18n.mjs';
import { placerSansCacher, rendreFlottant, type Rect } from './panneau-flottant.mjs';
import type { DonneesVue3D } from './mecanique/vue3d-donnees.mjs';
import type { EtatSimulation } from './mecanique/pilotage.mjs';
import type { LecturesCapteurs } from './mecanique/capteurs.mjs';
import type { CalculMontage } from './mecanique/calcul3d.mjs';
import type { Cadrage, OptionsVue, TextesVue, VueOuverte } from './vue3d.mjs';

declare global {
  interface Window {
    KABLIX_VUE3D_URL?: string;
    KablixVue3D?: {
      ouvrir(conteneur: HTMLElement, donnees: DonneesVue3D, textes: TextesVue, options?: OptionsVue): Promise<VueOuverte>;
      calculer(donnees: DonneesVue3D): Promise<CalculMontage>;
    };
  }
}

/** Libellés des codes de défaut (document, rôles, volumes, solveur). */
function textesDefauts(): Record<string, string> {
  return {
    'format': t('Unreadable assembly file'),
    'version-future': t('Assembly file from a newer version'),
    'piece-invalide': t('Invalid part'),
    'piece-doublon': t('Duplicate part ID'),
    'liaison-invalide': t('Invalid joint'),
    'liaison-piece-absente': t('Joint to a missing part'),
    'liaison-doublon': t('Duplicate joint ID'),
    'ref-absente': t('Reference missing from the schematic'),
    'ref-doublon': t('Reference used twice'),
    'fichier-absent': t('Missing file'),
    'role-inconnu': t('Unknown role'),
    'role-sans-repere': t('Role without reference'),
    'role-ref-different': t('Role and reference disagree'),
    'role-doublon': t('Role given twice'),
    'role-type': t('Role does not fit the component'),
    'role-repere-absent': t('Role reference missing from the schematic'),
    'paquet-absent': t('Component package missing'),
    'paquet-sans-volume': t('Component has no 3D model'),
    'paquet-ancien': t('Component package older than this project needs: copy the latest one into the library'),
    'maillage-illisible': t('Unreadable mesh'),
    'boucle-fermee': t('Closed loop of joints'),
    'axe-absent': t('Joint axis missing'),
    'engrenage-sans-pivot': t('Gear without a pivot'),
    'couplage-cycle': t('Coupling cycle'),
    'roue-sans-rayon': t('Wheel without a radius'),
    'roue-sans-pivot': t('Wheel without a pivot'),
    'roues-incompatibles': t('Incompatible wheels'),
    'parametre-invalide': t('Invalid joint parameter'),
    'type-inconnu': t('Unknown joint type'),
    'variable-menee': t('Driven variable set by hand'),
  };
}

let chargement: Promise<void> | undefined;
/** Charge `dist/vue3d.js` une fois (script à nonce : la CSP l'exige). */
function chargerPaquet(): Promise<void> {
  if (window.KablixVue3D) return Promise.resolve();
  chargement ??= new Promise<void>((resolve, reject) => {
    const url = window.KABLIX_VUE3D_URL;
    if (!url) return reject(new Error('KABLIX_VUE3D_URL absent'));
    const s = document.createElement('script');
    if (window.KABLIX_NONCE) s.nonce = window.KABLIX_NONCE;
    s.src = url;
    s.onload = () => resolve();
    s.onerror = () => {
      chargement = undefined; // réessayer au prochain clic
      reject(new Error(`chargement de ${url} impossible`));
    };
    document.head.append(s);
  });
  return chargement;
}

export interface Vue3DPage {
  /** Projet chargé : montre le bouton s'il a un montage, ferme la vue sinon. */
  projet(aSysteme: boolean): void;
  /** Réponse `vue3d` de l'extension ; `calcul` : demande silencieuse, vue fermée. */
  recevoir(donnees: DonneesVue3D, calcul?: number): Promise<void>;
  fermer(): void;
  /** Vue ouverte : la simulation peut la piloter. */
  ouverte(): boolean;
  /** La simulation doit donner son état à chaque image : vue ouverte, ou
   *  montage avec un fin de course sur la feuille. */
  suivie(): boolean;
  /** Image de simulation (lot D6d) : lectures des capteurs (lot D7a) ; vue
   *  fermée, fins de course seulement, null tant que le montage n'est pas prêt. */
  simuler(etat: EtatSimulation, dt: number): LecturesCapteurs | null;
  /** Fin de simulation : la vue revient à la pose du document. */
  arreter(): void;
  /** Montage changé par l'extension (composant déplacé sur la feuille) : la
   *  vue ouverte se reconstruit, au même point de vue. Fermée : rien. */
  rafraichir(): void;
  /** Schéma changé : la vue ouverte se reconstruit si une propriété d'un
   *  composant du montage a changé (couleur, longueur des pattes, teinte…). */
  proprietes(): void;
}

/** Ce que la vue demande à la feuille (recette A10.9). */
export interface FeuilleVue3D {
  /** Clic sur une pièce : sélectionner son composant. */
  choisir(repere: string): void;
  /** Rectangles à l'écran de ces composants, à ne pas cacher à l'ouverture. */
  rectangles(reperes: string[]): Rect[];
}

/** Branche le bouton et le panneau. `schema()` rend le schéma courant. */
export function brancherVue3D(poster: (msg: unknown) => void, schema: () => unknown, feuille?: FeuilleVue3D): Vue3DPage {
  const bouton = document.getElementById('view-3d') as HTMLButtonElement | null;
  const panneau = document.getElementById('vue3d') as HTMLElement | null;
  const scene = document.getElementById('vue3d-scene') as HTMLElement | null;
  const croix = document.getElementById('vue3d-close') as HTMLButtonElement | null;
  let ouverte: VueOuverte | undefined;
  let aMontage = false;
  let enCours = false; // une image de simulation a été reçue depuis le dernier arrêt
  let fond: CalculMontage | undefined; // montage calculé vue fermée
  let besoin: boolean | undefined; // fin de course sur la feuille (relu à chaque lancement)
  let demande = 0; // numéro de la dernière demande silencieuse
  let demandee = false; // une seule demande par lancement
  let jeton = 0; // une réponse tardive d'un ancien projet ne rouvre rien
  let cadrage: Cadrage | undefined; // point de vue à reprendre à la prochaine réponse

  let reperes = new Set<string>(); // composants de la feuille présents dans le montage
  let montrees = ''; // leurs propriétés, telles que la vue les montre
  let attente: ReturnType<typeof setTimeout> | undefined;

  /** Propriétés des composants du montage, en une chaîne comparable. */
  const signature = (): string => {
    const parts = (schema() as { parts?: Array<{ id: string; type: string; attrs?: unknown }> } | undefined)?.parts ?? [];
    return JSON.stringify(parts.filter((p) => reperes.has(p.id)).map((p) => [p.id, p.type, p.attrs ?? {}]));
  };
  const rafraichir = (): void => {
    if (!ouverte) return;
    cadrage = ouverte.cadrage();
    poster({ type: 'vue3dDemande', diagram: schema() });
  };

  const aFinDeCourse = (): boolean => (besoin ??= aMontage
    && ((schema() as { parts?: Array<{ type: string }> } | undefined)?.parts ?? []).some((p) => p.type === 'fin-de-course'));
  /** Oublie le calcul de fond : arrêt de la simulation, autre montage. */
  const oublierFond = (): void => {
    fond?.dispose();
    fond = undefined;
    besoin = undefined;
    demandee = false;
    demande++; // une réponse en route est périmée
  };

  const fermer = (): void => {
    jeton++;
    clearTimeout(attente);
    if (ouverte) {
      const calcul = ouverte.fermer(enCours && aFinDeCourse());
      if (calcul) {
        fond?.dispose();
        fond = calcul;
      }
    }
    ouverte = undefined;
    if (panneau) panneau.hidden = true;
  };
  bouton?.addEventListener('click', () => {
    if (panneau && !panneau.hidden) return fermer();
    cadrage = undefined; // ouverture par le bouton : cadrage d'ensemble
    poster({ type: 'vue3dDemande', diagram: schema() });
  });
  croix?.addEventListener('click', fermer);
  // Panneau déplaçable par l'en-tête, redimensionnable par le coin (recette A4.1).
  const entete = panneau?.querySelector<HTMLElement>('.vue3d__head');
  const poignee = document.getElementById('vue3d-poignee');
  if (panneau && entete && poignee) rendreFlottant(panneau, entete, poignee);

  return {
    projet(aSysteme) {
      fermer();
      oublierFond();
      aMontage = aSysteme;
      if (bouton) bouton.hidden = !aSysteme;
    },
    async recevoir(donnees, calcul) {
      if (calcul !== undefined) {
        try {
          await chargerPaquet();
          if (calcul !== demande || !window.KablixVue3D) return;
          const c = await window.KablixVue3D.calculer(donnees);
          // Simulation arrêtée ou vue ouverte entre-temps : plus besoin de lui.
          if (calcul !== demande || ouverte || fond) c.dispose();
          else fond = c;
        } catch (e) {
          console.error('Montage 3D, vue fermée :', e);
        }
        return;
      }
      if (!panneau || !scene) return;
      const reprise = ouverte ? cadrage : undefined; // vue fermée entre-temps : cadrage d'ensemble
      cadrage = undefined;
      fermer();
      const moi = jeton;
      panneau.hidden = false;
      const refs = donnees.doc.pieces.flatMap((p) => (p.ref ? [p.ref] : []));
      if (feuille && !reprise) placerSansCacher(panneau, feuille.rectangles(refs));
      try {
        await chargerPaquet();
        if (moi !== jeton || !window.KablixVue3D) return;
        const vue = await window.KablixVue3D.ouvrir(scene, donnees, {
          role: t('role'),
          repere: t('reference'),
          mecanique: t('mechanical part'),
          sansWebgl: t('3D view unavailable: WebGL is disabled.'),
          butee: t('End stop'),
          sansSource: t('Not driven by the simulation'),
          sansDefaut: t('Simulation running: no issue'),
          defauts: textesDefauts(),
          cube: {
            top: t('TOP'), bottom: t('BOTTOM'), front: t('FRONT'), rear: t('REAR'), right: t('RIGHT'), left: t('LEFT'),
            fitAll: t('Fit view'),
            rotateLeft: t('Rotate left'), rotateRight: t('Rotate right'), rotateUp: t('Rotate up'), rotateDown: t('Rotate down'),
            rollLeft: t('Rotate counterclockwise'), rollRight: t('Rotate clockwise'),
          },
        }, {
          ...(reprise ? { cadrage: reprise } : {}),
          ...(feuille ? { choisir: (repere: string) => feuille.choisir(repere) } : {}),
        });
        if (moi !== jeton) vue.fermer();
        else {
          ouverte = vue;
          if (fond) {
            vue.reprendre(fond.pilotage);
            fond.dispose();
            fond = undefined;
          }
          reperes = new Set(refs);
          montrees = signature();
        }
      } catch (e) {
        console.error('Vue 3D :', e);
        const p = document.createElement('p');
        p.className = 'vue3d__message';
        p.textContent = t('3D view unavailable: WebGL is disabled.');
        scene.replaceChildren(p);
      }
    },
    fermer,
    ouverte: () => ouverte !== undefined,
    suivie: () => ouverte !== undefined || aFinDeCourse(),
    simuler(etat, dt) {
      enCours = true;
      if (ouverte) return ouverte.simuler(etat, dt);
      if (fond) {
        fond.avancer(etat, dt);
        return fond.lire(true);
      }
      if (!demandee && aFinDeCourse()) {
        demandee = true;
        poster({ type: 'vue3dDemande', diagram: schema(), calcul: ++demande });
      }
      return null;
    },
    arreter() {
      enCours = false;
      oublierFond();
      ouverte?.arreter();
    },
    rafraichir,
    proprietes() {
      if (!ouverte || signature() === montrees) return;
      // Clics répétés sur + ou − : une seule reconstruction, à la fin.
      clearTimeout(attente);
      attente = setTimeout(() => {
        if (ouverte && signature() !== montrees) rafraichir();
      }, 200);
    },
  };
}
