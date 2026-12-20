// Environnement programmé (Frank, 19/12/2026) : un texte décrit ce que vit la
// carte au fil du temps — « 5s-15s : lumière = 800 » — et les capteurs suivent.
// Il est rangé sous `environnement.phys` dans le .projix.
//
// Ce module ne connaît ni le DOM ni le moteur : il LIT le texte (erreurs situées
// comprises), dit ce qu'un composant laisse régler, et CALCULE les valeurs à un
// instant donné. sim.mts lui prête les éléments et l'heure du programme.
import { normaliser, type GrandeurSaisie, type Vocabulaire } from '../../environnement-saisie.js';
import { locale, t } from '../i18n.mjs';
import { reglagesDe, versComposant, type Grandeur, type Reglage } from './ambiance.mjs';
import { controlMax, partDef } from './catalog.mjs';
import type { Part } from './model.mjs';

/** Ce que le projet retient : la bascule et le texte. */
export interface Environnement {
  actif: boolean;
  texte: string;
}

export const environnementVide = (): Environnement => ({ actif: false, texte: '' });

/** Relit l'environnement d'un fichier projet (absent ou abîmé → aucun). */
export function lireEnvironnement(brut: unknown): Environnement {
  const b = brut as { actif?: unknown; texte?: unknown } | null | undefined;
  const texte = typeof b?.texte === 'string' ? b.texte : '';
  return { actif: b?.actif === true && texte.trim() !== '', texte };
}

// --- Vocabulaire --------------------------------------------------------------

/** Grandeurs propres à un composant : elles n'ont pas de sens pour toute la carte. */
type Propre = 'distance' | 'proximite' | 'presence' | 'inclinaison' | 'pouls' | 'valeur' | 'etat';
type Nom = Grandeur | Propre;

/** Nom écrit dans le texte (français, anglais) et unité. Les deux sont compris. */
const NOMS: Record<Nom, { fr: string; en: string; unite: string }> = {
  temperature: { fr: 'température', en: 'temperature', unite: '°C' },
  humidite: { fr: 'humidité', en: 'humidity', unite: '%' },
  lumiere: { fr: 'lumière', en: 'light', unite: 'lx' },
  sol: { fr: 'sol', en: 'soil', unite: '%' },
  flamme: { fr: 'flamme', en: 'flame', unite: '%' },
  gaz: { fr: 'gaz', en: 'gas', unite: '%' },
  son: { fr: 'son', en: 'sound', unite: '%' },
  distance: { fr: 'distance', en: 'distance', unite: 'cm' },
  proximite: { fr: 'proximité', en: 'proximity', unite: 'mm' },
  presence: { fr: 'présence', en: 'presence', unite: '' },
  inclinaison: { fr: 'inclinaison', en: 'tilt', unite: '' },
  pouls: { fr: 'pouls', en: 'pulse', unite: 'bpm' },
  valeur: { fr: 'valeur', en: 'value', unite: '' },
  etat: { fr: 'état', en: 'state', unite: '' },
};
const COMMUNES: readonly Grandeur[] = ['temperature', 'humidite', 'lumiere', 'sol', 'flamme', 'gaz', 'son'];

const REPETER = ['repeter', 'repeat'];
const OUI = ['oui', 'yes', '1'];
const NON = ['non', 'no', '0'];

const enFrancais = (): boolean => locale() === 'fr';
const nomAffiche = (nom: Nom): string => (enFrancais() ? NOMS[nom].fr : NOMS[nom].en);

// --- Ce qu'un composant laisse régler -----------------------------------------

/** Un réglage d'un composant, atteint par le texte. */
export interface Cible {
  partId: string;
  /** Noms compris, normalisés. */
  noms: string[];
  /** Nom à montrer dans le modèle et les messages. */
  nom: string;
  /** Grandeur commune correspondante, si le réglage en suit une. */
  commune?: Grandeur;
  /** Propriété de l'élément. */
  prop: string;
  genre: 'nombre' | 'ouiNon';
  /** Bornes, pas et facteur (valeur du texte = valeur du composant × facteur). */
  reglage: Pick<Reglage, 'min' | 'max' | 'pas' | 'facteur'>;
  unite: string;
}

const BINAIRE = { min: 0, max: 1, pas: 1, facteur: 1 };
const versions = (nom: Nom): string[] => [normaliser(NOMS[nom].fr), normaliser(NOMS[nom].en)];

/** Tout ce que le texte peut régler sur un composant (rien pour la plupart). */
export function ciblesDe(part: Pick<Part, 'id' | 'type' | 'attrs'>): Cible[] {
  const a = part.attrs ?? {};
  const borne = (v: unknown, defaut: number): number => {
    const n = Number(v);
    return v === undefined || v === '' || !Number.isFinite(n) ? defaut : n;
  };
  const propre = (nom: Propre, prop: string, min: number, max: number, pas = 1): Cible => ({
    partId: part.id, noms: versions(nom), nom: nomAffiche(nom), prop, genre: 'nombre',
    reglage: { min, max, pas, facteur: 1 }, unite: NOMS[nom].unite,
  });
  const ouiNon = (nom: Propre, prop: string): Cible => ({
    partId: part.id, noms: versions(nom), nom: nomAffiche(nom), prop, genre: 'ouiNon',
    reglage: BINAIRE, unite: '',
  });

  const cibles: Cible[] = reglagesDe(part).map((r) => ({
    partId: part.id, noms: versions(r.grandeur), nom: nomAffiche(r.grandeur), commune: r.grandeur,
    prop: r.prop, genre: 'nombre' as const, reglage: r, unite: NOMS[r.grandeur].unite,
  }));
  switch (part.type) {
    case 'hcsr04':
      cibles.push(propre('distance', 'distance', borne(a.distancemin, 2), borne(a.distancemax, 400)));
      return cibles;
    case 'hall': {
      const aimant = propre('proximite', 'distance', 0, 25);
      aimant.noms.push(...versions('distance'));
      return [aimant];
    }
    case 'pir':
      return [ouiNon('presence', 'presence')];
    case 'tilt':
      return [ouiNon('inclinaison', 'tilted')];
    case 'heartbeat':
      return [propre('pouls', 'bpm', 0, 200)];
  }
  // Bibliothèque : le réglage porte le LIBELLÉ du contrôle (« obstacle »), et
  // répond aussi au nom générique quand ce libellé est imprononçable (« T° »).
  let custom;
  try {
    custom = partDef(part.type).custom;
  } catch {
    return cibles; // type inconnu du poste
  }
  const ctrl = custom?.control;
  if (!ctrl) return cibles;
  const libelle = normaliser(ctrl.label ?? '');
  const ecrivable = /^[^.:;=#]+$/.test(libelle) && /[a-z]{2}/.test(libelle);
  if (ctrl.type === 'switch') {
    const c = ouiNon('etat', 'switchOn');
    if (ecrivable) { c.noms.push(libelle); c.nom = (ctrl.label ?? '').trim().toLowerCase(); }
    return [c];
  }
  if (cibles.length > 0) {
    if (ecrivable) cibles[0].noms.push(libelle);
    return cibles;
  }
  const c = propre('valeur', 'controlValue', ctrl.min ?? 0, controlMax(ctrl, custom?.params, (attr) => a[attr]),
    ctrl.step && ctrl.step > 0 ? ctrl.step : 1);
  c.unite = (ctrl.unit ?? '').trim();
  if (ecrivable) { c.noms.push(libelle); c.nom = (ctrl.label ?? '').trim().toLowerCase(); }
  return [c];
}

/** Réglages de tout le schéma. */
export const ciblesDuSchema = (parts: readonly Part[]): Cible[] => parts.flatMap((p) => ciblesDe(p));

/** Ce que le schéma laisse écrire : sert à la complétion, du côté de VS Code. */
export function vocabulaire(parts: readonly Part[]): Vocabulaire {
  const fr = enFrancais();
  const cibles = ciblesDuSchema(parts);
  const bornes = (c: Cible): { min: number; max: number } =>
    ({ min: c.reglage.min * c.reglage.facteur, max: c.reglage.max * c.reglage.facteur });
  const grandeur = (c: Cible): GrandeurSaisie =>
    ({ nom: c.nom, noms: c.noms, unite: c.unite, ouiNon: c.genre === 'ouiNon', ...(c.genre === 'nombre' ? bornes(c) : {}) });
  const composants = new Map<string, GrandeurSaisie[]>();
  for (const c of cibles) composants.set(c.partId, [...(composants.get(c.partId) ?? []), grandeur(c)]);
  return {
    repeter: fr ? 'répéter' : 'repeat',
    oui: fr ? 'oui' : 'yes',
    non: fr ? 'non' : 'no',
    virgule: fr ? ',' : '.',
    communes: COMMUNES.map((g) => {
      // Toute la carte : la plage la plus large parmi les composants qui suivent.
      const plages = cibles.filter((c) => c.commune === g).map(bornes);
      return {
        nom: nomAffiche(g), noms: versions(g), unite: NOMS[g].unite, ouiNon: false,
        ...(plages.length > 0
          ? { min: Math.min(...plages.map((b) => b.min)), max: Math.max(...plages.map((b) => b.max)) }
          : {}),
      };
    }),
    composants: [...composants].map(([id, grandeurs]) => ({ id, grandeurs })),
  };
}

// --- Lecture du texte ---------------------------------------------------------

/** Erreur située : ligne et colonnes à partir de 0, fin exclue. */
export interface ErreurTexte {
  ligne: number;
  debut: number;
  fin: number;
  message: string;
}

/** Un réglage daté : variation de `debut` à `fin` (ms), immédiate si égaux. */
export interface Evenement {
  debut: number;
  fin: number;
  /** Composant visé (repère normalisé), ou null pour toute la carte. */
  composant: string | null;
  grandeur: string;
  /** Valeur dans l'unité du TEXTE (oui = 1, non = 0). */
  valeur: number;
}

export interface Programme {
  /** Triés par instant de départ ; à égalité, dans l'ordre des lignes. */
  evenements: Evenement[];
  /** Instant (ms) où tout recommence, ou null. */
  periode: number | null;
  erreurs: ErreurTexte[];
}

const MS: Record<string, number> = { ms: 1, s: 1000, min: 60_000 };

/** « 5s », « 1,5 min », « 1min30 », « 200ms », « 5 » → ms. null si ce n'est pas une durée. */
function lireDuree(texte: string, uniteParDefaut = 's'): number | null {
  const m = /^(\d+(?:[.,]\d+)?)\s*(ms|s|min)?$/i.exec(texte.trim());
  const compose = /^(\d+)\s*min\s*([0-5]?\d(?:[.,]\d+)?)\s*s?$/i.exec(texte.trim());
  if (compose) return Number(compose[1]) * MS.min + Math.round(Number(compose[2].replace(',', '.')) * MS.s);
  if (!m) return null;
  return Number(m[1].replace(',', '.')) * MS[(m[2] ?? uniteParDefaut).toLowerCase()];
}

/**
 * « 5s » ou « 5s-15s ». Sans unité ce sont des secondes : « 30-1min » vaut
 * « 30s-1min ». Seule exception, quand des secondes tomberaient après la fin :
 * « 200-800ms » prend l'unité de la fin.
 */
function lireInstant(texte: string): { debut: number; fin: number; intervalle: boolean } | null {
  const bouts = texte.split(/[-–—]/);
  if (bouts.length > 2) return null;
  const fin = lireDuree(bouts[bouts.length - 1]);
  if (fin === null) return null;
  if (bouts.length === 1) return { debut: fin, fin, intervalle: false };
  const unite = /(ms|s|min)\s*$/i.exec(bouts[1])?.[1];
  let debut = lireDuree(bouts[0]);
  if (debut !== null && debut >= fin) debut = lireDuree(bouts[0], unite);
  return debut === null ? null : { debut, fin, intervalle: true };
}

const normUnite = (u: string): string => {
  const n = normaliser(u).replace(/[°º]/g, '');
  return n === 'lux' ? 'lx' : n;
};

/**
 * Lit le texte. `parts` donne le schéma : sans lui on ne saurait ni quels
 * composants existent, ni ce qu'ils laissent régler. Une ligne fausse donne une
 * erreur située et n'empêche pas les autres de s'exécuter.
 */
export function analyser(texte: string, parts: readonly Part[]): Programme {
  const erreurs: ErreurTexte[] = [];
  const evenements: Evenement[] = [];
  const cibles = ciblesDuSchema(parts);
  const connus = new Set(parts.map((p) => normaliser(p.id)));
  let periode: number | null = null;
  const apresRepetition: Array<{ debut: number; erreur: ErreurTexte }> = [];

  texte.split(/\r\n|\r|\n/).forEach((brute, ligne) => {
    const diese = brute.indexOf('#');
    const utile = diese < 0 ? brute : brute.slice(0, diese);
    if (utile.trim() === '') return;
    /** Souligne brute[debut, fin[, sans les blancs de bord. */
    const erreur = (debut: number, fin: number, message: string): ErreurTexte => {
      const bout = utile.slice(debut, fin);
      const net = bout.trim();
      const d = net ? debut + bout.indexOf(net) : debut;
      return { ligne, debut: d, fin: net ? d + net.length : Math.max(d + 1, fin), message };
    };
    const signaler = (debut: number, fin: number, message: string): void => {
      erreurs.push(erreur(debut, fin, message));
    };

    const deux = utile.indexOf(':');
    if (deux < 0) {
      signaler(0, utile.length, t('A colon is missing between the time and the event: “5s : temperature = 20”.'));
      return;
    }
    const instant = lireInstant(utile.slice(0, deux));
    if (!instant) {
      signaler(0, deux, t('Time not understood: write “5s”, “200ms”, “1min30” or a range “5s-15s”.'));
      return;
    }
    if (instant.intervalle && instant.fin <= instant.debut) {
      signaler(0, deux, t('The end of the range must come after its start.'));
      return;
    }

    let pos = deux + 1;
    const morceaux = utile.slice(pos).split(';');
    const rempli = morceaux.some((m) => m.trim() !== '');
    if (!rempli) {
      signaler(0, utile.length, t('Nothing after the colon: write “temperature = 20”.'));
      return;
    }
    for (const morceau of morceaux) {
      const debut = pos;
      const fin = pos + morceau.length;
      pos = fin + 1;
      if (morceau.trim() === '') continue; // « ; » de trop : sans conséquence

      if (REPETER.includes(normaliser(morceau))) {
        if (instant.intervalle || instant.debut <= 0) {
          signaler(debut, fin, t('“repeat” takes a single time, after 0s: “40s : repeat”.'));
        } else if (periode !== null) {
          signaler(debut, fin, t('“repeat” can be written only once.'));
        } else {
          periode = instant.debut;
        }
        continue;
      }

      const egal = morceau.indexOf('=');
      if (egal < 0) {
        signaler(debut, fin, t('An equals sign is missing: write “temperature = 20”.'));
        continue;
      }
      const gauche = morceau.slice(0, egal);
      const point = gauche.lastIndexOf('.');
      const composant = point < 0 ? null : normaliser(gauche.slice(0, point));
      const grandeur = normaliser(gauche.slice(point + 1));
      const dGauche = debut;
      const fGauche = debut + egal;

      // --- Qui est visé ?
      let visees: Cible[];
      let uniteAttendue: string;
      let ouiNon: boolean;
      if (composant === null) {
        const commune = COMMUNES.find((g) => versions(g).includes(grandeur));
        if (!commune) {
          const porteur = cibles.find((c) => c.noms.includes(grandeur));
          signaler(dGauche, fGauche, porteur
            ? t('“{0}” belongs to one component: write “{1}.{0}”.', gauche.trim(), porteur.partId)
            : t('Unknown quantity “{0}”. For the whole board: {1}.', gauche.trim(), COMMUNES.map(nomAffiche).join(', ')));
          continue;
        }
        visees = cibles.filter((c) => c.commune === commune);
        uniteAttendue = NOMS[commune].unite;
        ouiNon = false;
      } else {
        if (!connus.has(composant)) {
          signaler(dGauche, debut + point, t('No component “{0}” in this project.', gauche.slice(0, point).trim()));
          continue;
        }
        const siennes = cibles.filter((c) => normaliser(c.partId) === composant);
        visees = siennes.filter((c) => c.noms.includes(grandeur));
        if (visees.length === 0) {
          signaler(debut + point + 1, fGauche, siennes.length === 0
            ? t('“{0}” has nothing to set.', gauche.slice(0, point).trim())
            : t('“{0}” does not have “{1}”. Possible: {2}.', gauche.slice(0, point).trim(),
              gauche.slice(point + 1).trim(), siennes.map((c) => c.nom).join(', ')));
          continue;
        }
        uniteAttendue = visees[0].unite;
        ouiNon = visees[0].genre === 'ouiNon';
      }

      // --- Quelle valeur ?
      const dValeur = debut + egal + 1;
      const ecrit = morceau.slice(egal + 1).trim();
      const mot = normaliser(ecrit);
      let valeur: number;
      if (ouiNon) {
        if (!OUI.includes(mot) && !NON.includes(mot)) {
          signaler(dValeur, fin, t('Write “yes” or “no”.'));
          continue;
        }
        if (instant.intervalle) {
          signaler(0, deux, t('“{0}” is yes or no: give a single time, not a range.', gauche.trim()));
          continue;
        }
        valeur = OUI.includes(mot) ? 1 : 0;
      } else {
        const m = /^([+-]?\d+(?:[.,]\d+)?)\s*(\S*)$/.exec(ecrit);
        if (!m) {
          signaler(dValeur, fin, t('A number is expected.'));
          continue;
        }
        if (m[2] && normUnite(m[2]) !== normUnite(uniteAttendue)) {
          signaler(dValeur, fin, uniteAttendue
            ? t('Unit expected: {0} (it can be left out).', uniteAttendue)
            : t('No unit here: a number alone.'));
          continue;
        }
        valeur = Number(m[1].replace(',', '.'));
      }

      evenements.push({ debut: instant.debut, fin: instant.fin, composant, grandeur: visees[0]?.noms[0] ?? grandeur, valeur });
      apresRepetition.push({ debut: instant.debut, erreur: erreur(0, deux, t('Never reached: everything starts again before this time.')) });
    }
  });

  // Le tri de JavaScript est stable : à instant égal, l'ordre des lignes reste.
  evenements.sort((x, y) => x.debut - y.debut);
  if (periode !== null) {
    const limite: number = periode;
    const vues = new Set<number>();
    for (const { debut, erreur } of apresRepetition) {
      if (debut < limite || vues.has(erreur.ligne)) continue;
      vues.add(erreur.ligne);
      erreurs.push(erreur);
    }
  }
  erreurs.sort((x, y) => x.ligne - y.ligne || x.debut - y.debut);
  return { evenements, periode, erreurs };
}

// --- Exécution ----------------------------------------------------------------

/** Accès aux composants vivants, prêté par sim.mts. */
export interface Acces {
  lire(cible: Cible): number;
  ecrire(cible: Cible, valeur: number): void;
}

interface Suivi {
  cible: Cible;
  evenements: Evenement[];
  initiale: number;
  /** Prochain événement à traiter. */
  indice: number;
  /** Valeur courante, dans l'unité du composant et sans arrondi. */
  valeur: number;
  variation: { debut: number; fin: number; de: number; a: number } | null;
  /** Dernière valeur écrite ; une autre valeur lue = l'utilisateur a pris la main. */
  ecrite: number | null;
}

const bornee = (v: number, r: Cible['reglage']): number => Math.max(r.min, Math.min(r.max, v));

/**
 * Déroule un programme sur les composants du schéma. `avancer` se rappelle à
 * chaque image avec l'heure du PROGRAMME : pause et ralenti sont donc suivis.
 */
export class Execution {
  private suivis: Suivi[] = [];
  private tour = 0;
  private heure = 0;

  constructor(private programme: Programme, parts: readonly Part[], private acces: Acces) {
    for (const cible of ciblesDuSchema(parts)) {
      const id = normaliser(cible.partId);
      const propres = programme.evenements.filter((e) => e.composant === id && cible.noms.includes(e.grandeur));
      // Le réglage d'un composant prime sur la grandeur commune.
      const evenements = propres.length > 0 || !cible.commune
        ? propres
        : programme.evenements.filter((e) => e.composant === null && cible.noms.includes(e.grandeur));
      if (evenements.length === 0) continue;
      const initiale = acces.lire(cible);
      if (!Number.isFinite(initiale)) continue;
      this.suivis.push({ cible, evenements, initiale, indice: 0, valeur: initiale, variation: null, ecrite: null });
    }
  }

  avancer(ms: number): void {
    const { periode } = this.programme;
    const tour = periode === null ? 0 : Math.floor(ms / periode);
    const local = periode === null ? ms : ms - tour * periode;
    // Nouveau tour — ou heure revenue en arrière (carte réinitialisée).
    const reprise = tour !== this.tour || ms < this.heure;
    this.tour = tour;
    this.heure = ms;
    for (const s of this.suivis) {
      if (reprise) {
        Object.assign(s, { indice: 0, valeur: s.initiale, variation: null });
      } else if (s.ecrite !== null) {
        const vue = this.acces.lire(s.cible);
        if (vue !== s.ecrite) {
          // Curseur pris à la main : il la garde jusqu'à la prochaine ligne.
          s.valeur = vue;
          s.variation = null;
          s.ecrite = null;
        }
      } else {
        s.valeur = this.acces.lire(s.cible);
      }
      let change = reprise;
      while (s.indice < s.evenements.length && s.evenements[s.indice].debut <= local) {
        const e = s.evenements[s.indice++];
        this.progresser(s, e.debut);
        const { facteur } = s.cible.reglage;
        const a = bornee(e.valeur / facteur, s.cible.reglage);
        s.variation = { debut: e.debut, fin: e.fin, de: s.valeur, a };
        change = true;
      }
      if (s.variation) {
        this.progresser(s, local);
        change = true;
      }
      if (change) this.poser(s);
    }
  }

  /** Les composants viennent d'être rebranchés : leur rendre la valeur en cours. */
  reappliquer(): void {
    for (const s of this.suivis) if (s.ecrite !== null) this.poser(s);
  }

  /** Environnement coupé : chaque composant retrouve sa valeur de départ. */
  terminer(): void {
    for (const s of this.suivis) {
      if (this.acces.lire(s.cible) !== s.initiale) this.acces.ecrire(s.cible, s.initiale);
    }
    this.suivis = [];
  }

  /** Amène la variation en cours à l'instant donné ; l'oublie une fois finie. */
  private progresser(s: Suivi, ms: number): void {
    const v = s.variation;
    if (!v) return;
    if (ms >= v.fin) {
      s.valeur = v.a;
      s.variation = null;
    } else {
      s.valeur = v.de + ((v.a - v.de) * (ms - v.debut)) / (v.fin - v.debut);
    }
  }

  private poser(s: Suivi): void {
    const { reglage } = s.cible;
    const v = versComposant({ ...reglage, facteur: 1 } as Reglage, s.valeur);
    if (this.acces.lire(s.cible) !== v) this.acces.ecrire(s.cible, v);
    // Relue : un composant peut arrondir à sa façon, ce n'est pas l'utilisateur.
    s.ecrite = this.acces.lire(s.cible);
  }
}

// --- Modèle du fichier --------------------------------------------------------

/** Plage d'un réglage, dans l'unité du texte. */
function plage(c: Cible): string {
  if (c.genre === 'ouiNon') return enFrancais() ? 'oui ou non' : 'yes or no';
  const { min, max, facteur } = c.reglage;
  const bout = (v: number): string => {
    const s = String(Number((v * facteur).toFixed(3)));
    return enFrancais() ? s.replace('.', ',') : s;
  };
  return `${bout(min)} ${enFrancais() ? 'à' : 'to'} ${bout(max)}${c.unite ? ` ${c.unite}` : ''}`;
}

/**
 * Texte d'un environnement neuf : toutes les règles en commentaire, la liste de
 * ce que CE projet laisse régler, et quelques lignes qui marchent tout de suite.
 */
export function modeleEnvironnement(parts: readonly Part[]): string {
  const fr = enFrancais();
  const cibles = ciblesDuSchema(parts);
  const regles = fr
    ? [
      '# ENVIRONNEMENT DE LA CARTE',
      '# Ce texte décrit ce qui se passe autour de la carte pendant la simulation.',
      '# Il est enregistré dans le projet. Clic sur le bouton : activer ou couper.',
      '# Double-clic sur le bouton : ouvrir ce texte.',
      '#',
      '# UNE LIGNE        quand : quoi = combien',
      '#   5s      : température = 20      à 5 s, d\'un coup',
      '#   5s-15s  : température = 30      de 5 s à 15 s, peu à peu, en partant de la valeur en cours',
      '#   8s      : lumière = 0 ; son = 90      plusieurs réglages, séparés par « ; »',
      '#   40s     : répéter               tout recommence au début',
      '#   Tout ce qui suit un « # » est un commentaire.',
      '#   Ctrl+Espace propose ce qui peut s\'écrire à l\'endroit du curseur.',
      '#',
      '# QUAND            ms, s ou min ; sans unité, ce sont des secondes : 30-1min = 30s-1min',
      '#                  Une minute et demie s\'écrit 1min30 (ou 90s, ou 1,5min).',
      '#                  C\'est le temps de la simulation : la pause l\'arrête.',
      '# COMBIEN          un nombre (32,5 ou 32.5), ou bien oui / non',
      '#                  Hors de la plage du composant, la valeur est ramenée à la limite.',
      '# ÉCRITURE         accents, majuscules et espaces sont libres, l\'ordre des lignes aussi.',
      '#',
      '# POUR TOUTE LA CARTE',
      '#   température (°C), humidité (%), lumière (lx),',
      '#   sol, flamme, gaz, son (0 à 100)',
      '# POUR UN SEUL COMPOSANT     son repère, un point, la grandeur : Capt1.température = 25',
      '#   Ce réglage passe avant celui de toute la carte.',
      '#',
      '# À LA MAIN        les curseurs bougent tout seuls. Si vous en prenez un, il vous',
      '#                  obéit jusqu\'à la prochaine ligne qui le concerne.',
      '# ERREUR           une ligne fausse est soulignée, les autres s\'exécutent.',
    ]
    : [
      '# ENVIRONMENT OF THE BOARD',
      '# This text describes what happens around the board during the simulation.',
      '# It is saved in the project. Click the button: turn it on or off.',
      '# Double-click the button: open this text.',
      '#',
      '# ONE LINE         when : what = how much',
      '#   5s      : temperature = 20      at 5 s, at once',
      '#   5s-15s  : temperature = 30      from 5 s to 15 s, gradually, starting from the current value',
      '#   8s      : light = 0 ; sound = 90      several settings, separated by “;”',
      '#   40s     : repeat                everything starts again',
      '#   Anything after a “#” is a comment.',
      '#   Ctrl+Space suggests what can be written at the cursor.',
      '#',
      '# WHEN             ms, s or min; without a unit, seconds: 30-1min = 30s-1min',
      '#                  A minute and a half is written 1min30 (or 90s, or 1.5min).',
      '#                  This is simulation time: pausing stops it.',
      '# HOW MUCH         a number (32.5 or 32,5), or yes / no',
      '#                  Outside the range of the component, the value is brought back to the limit.',
      '# WRITING          accents, capitals and spaces are free, and so is the order of the lines.',
      '#',
      '# FOR THE WHOLE BOARD',
      '#   temperature (°C), humidity (%), light (lx),',
      '#   soil, flame, gas, sound (0 to 100)',
      '# FOR ONE COMPONENT          its name, a dot, the quantity: Sens1.temperature = 25',
      '#   This setting comes before the one for the whole board.',
      '#',
      '# BY HAND          the sliders move by themselves. If you take one, it obeys you',
      '#                  until the next line about it.',
      '# MISTAKE          a wrong line is underlined, the others still run.',
    ];

  const liste = cibles.map((c) => `${c.partId}.${c.nom}`);
  const large = Math.max(0, ...liste.map((s) => s.length));
  const projet = cibles.length === 0
    ? [fr ? '# DANS CE PROJET   aucun composant réglable pour l\'instant.' : '# IN THIS PROJECT  nothing to set for now.']
    : [
      fr ? '# DANS CE PROJET, À LA CRÉATION DE CE TEXTE' : '# IN THIS PROJECT, WHEN THIS TEXT WAS CREATED',
      ...cibles.map((c, i) => `#   ${liste[i].padEnd(large)}   ${plage(c)}`),
    ];

  // Exemple en service : une variation d'une grandeur commune, un oui/non propre.
  const exemple: string[] = [];
  const n = (v: number): string => (fr ? String(v).replace('.', ',') : String(v));
  const depart: Partial<Record<Grandeur, [number, number]>> = {
    temperature: [20, 30], humidite: [40, 70], lumiere: [100, 800], sol: [20, 80], flamme: [0, 80], gaz: [0, 80], son: [5, 90],
  };
  const commune = cibles.find((c) => c.commune);
  if (commune?.commune) {
    const [v0, v1] = depart[commune.commune]!;
    exemple.push(`0s     : ${commune.nom} = ${n(v0)}`, `5s-15s : ${commune.nom} = ${n(v1)}`);
  }
  const seule = cibles.find((c) => !c.commune);
  if (seule) {
    const { min, max } = seule.reglage;
    const [v0, v1] = seule.genre === 'ouiNon'
      ? (fr ? ['non', 'oui'] : ['no', 'yes'])
      : [n(Math.round(min + (max - min) * 0.75)), n(Math.round(min + (max - min) * 0.1))];
    exemple.push(`8s     : ${seule.partId}.${seule.nom} = ${v1}`, `12s    : ${seule.partId}.${seule.nom} = ${v0}`);
  }
  if (exemple.length > 0) exemple.push(`20s    : ${fr ? 'répéter' : 'repeat'}`);
  return [...regles, '#', ...projet, '', ...exemple, ''].join('\n');
}
