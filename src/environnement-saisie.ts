/**
 * Complétion de `environnement.phys` (« quand : quoi = combien »). Logique pure,
 * sans `vscode` ni DOM : l'hôte la branche sur l'éditeur, le banc l'essaie en
 * Node. Le vocabulaire vient de la webview, seule à connaître le schéma.
 */

/** Minuscules, sans accents ni blancs de bord : « Température » = « temperature ». */
export const normaliser = (s: string): string =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/\s+/g, ' ');

/** Une grandeur réglable. Les bornes manquent si rien ne la mesure au schéma. */
export interface GrandeurSaisie {
  nom: string;
  /** Noms compris, normalisés (français, anglais, libellé d'un composant). */
  noms: string[];
  unite: string;
  ouiNon: boolean;
  min?: number;
  max?: number;
}

/** Ce que le schéma laisse écrire, dans la langue de l'interface. */
export interface Vocabulaire {
  repeter: string;
  oui: string;
  non: string;
  /** Séparateur décimal de la langue. */
  virgule: string;
  communes: GrandeurSaisie[];
  composants: Array<{ id: string; grandeurs: GrandeurSaisie[] }>;
}

/** Explications affichées à droite des propositions (traduites par l'hôte). */
export interface TextesSaisie {
  immediat: string;
  intervalle: string;
  repeter: string;
  aucun: string;
  minimum: string;
  maximum: string;
}

export interface Proposition {
  /** Ce que montre la liste. */
  libelle: string;
  detail: string;
  /** Ce qui est écrit, à la place de ligne[debut, colonne[. */
  insertion: string;
  debut: number;
  genre: 'instant' | 'grandeur' | 'composant' | 'mot' | 'valeur';
  /** Rouvrir la liste après l'insertion : la ligne n'est pas finie. */
  suite: boolean;
}

const nombre = (v: number, virgule: string): string => String(Number(v.toFixed(3))).replace('.', virgule);

function detailDe(g: GrandeurSaisie, voc: Vocabulaire, textes: TextesSaisie): string {
  if (g.ouiNon) return `${voc.oui} / ${voc.non}`;
  if (g.min === undefined || g.max === undefined) return textes.aucun;
  return `${nombre(g.min, voc.virgule)} … ${nombre(g.max, voc.virgule)}${g.unite ? ` ${g.unite}` : ''}`;
}

/** Propositions pour le curseur placé à `colonne` (à partir de 0) de `ligne`. */
export function proposer(
  ligne: string, colonne: number, voc: Vocabulaire | undefined, textes: TextesSaisie
): Proposition[] {
  const avant = ligne.slice(0, colonne);
  const apres = ligne.slice(colonne);
  if (avant.includes('#')) return [];

  const deux = avant.indexOf(':');
  if (deux < 0) {
    const liste = instants(avant, apres, textes);
    return liste.length > 0 || apres.includes(':') ? liste : sansInstant(avant, apres, voc, textes);
  }
  if (!voc) return [];

  // Réglage en cours de frappe : depuis le dernier « : » ou « ; ».
  const debutMorceau = Math.max(deux, avant.lastIndexOf(';')) + 1;
  const morceau = avant.slice(debutMorceau);
  const egal = morceau.indexOf('=');
  if (egal >= 0) return valeurs(morceau.slice(0, egal), morceau.slice(egal + 1), debutMorceau + egal + 1, voc, textes);

  const blancs = morceau.length - morceau.trimStart().length;
  const debut = debutMorceau + blancs;
  const tape = morceau.slice(blancs);
  const marge = blancs === 0 ? ' ' : ''; // « 5s :lum » → « 5s : lumière »
  const egalSuit = /^\s*=/.test(apres);
  const grandeurs = (liste: GrandeurSaisie[], cherche: string, d: number, m: string): Proposition[] =>
    trier(liste.map((g) => ({ g, rang: rangDe(g.noms, cherche) })).filter((x) => x.rang >= 0)
      .map(({ g, rang }) => ({
        // Rien ne mesure cette grandeur au schéma : proposée, mais en dernier.
        rang: rang + (!g.ouiNon && g.min === undefined ? 10 : 0),
        p: {
          libelle: g.nom, detail: detailDe(g, voc, textes), insertion: `${m}${g.nom}${egalSuit ? '' : ' = '}`,
          debut: d, genre: 'grandeur' as const, suite: !egalSuit && (g.ouiNon || g.min !== undefined),
        },
      })));

  const point = tape.lastIndexOf('.');
  if (point >= 0) {
    const id = normaliser(tape.slice(0, point));
    const composant = voc.composants.find((c) => normaliser(c.id) === id);
    return composant ? grandeurs(composant.grandeurs, normaliser(tape.slice(point + 1)), debut + point + 1, '') : [];
  }

  const cherche = normaliser(tape);
  const liste = grandeurs(voc.communes, cherche, debut, marge);
  liste.push(...trier(voc.composants.map((c) => ({
    rang: rangDe([normaliser(c.id)], cherche),
    p: {
      libelle: c.id, detail: c.grandeurs.map((g) => g.nom).join(', '),
      insertion: `${marge}${c.id}${apres.startsWith('.') ? '' : '.'}`,
      debut, genre: 'composant' as const, suite: !apres.startsWith('.'),
    },
  })).filter((x) => x.rang >= 0)));
  // « répéter » est seul sur sa ligne, à un instant précis. Déjà écrit en
  // entier, il n'est plus proposé : Entrée doit passer à la ligne.
  const reprise = normaliser(voc.repeter);
  if (avant.indexOf(';') < 0 && !/[-–—]/.test(avant.slice(0, deux)) && cherche !== reprise && rangDe([reprise, 'repeter', 'repeat'], cherche) >= 0) {
    liste.push({ libelle: voc.repeter, detail: textes.repeter, insertion: `${marge}${voc.repeter}`, debut, genre: 'mot', suite: false });
  }
  return liste;
}

/** 0 : un nom commence par le texte tapé ; 1 : un nom le contient ; -1 : aucun. */
function rangDe(noms: readonly string[], cherche: string): number {
  if (noms.some((n) => n.startsWith(cherche))) return 0;
  return noms.some((n) => n.includes(cherche)) ? 1 : -1;
}

const trier = (liste: Array<{ rang: number; p: Proposition }>): Proposition[] =>
  liste.sort((x, y) => x.rang - y.rang).map((x) => x.p);

const DUREE = '\\d+(?:[.,]\\d+)?\\s*(?:ms|s|min)?';
const INSTANT_OUBLIE = new RegExp(`^(${DUREE}(?:\\s*[-–—]\\s*${DUREE})?)\\s+(?=\\p{L})`, 'iu');

/**
 * « capt » en début de ligne, ou « 5s capt » : le réglage est tapé avant « : ».
 * On propose la même chose qu'après, et l'acceptation écrit ce qui manque.
 */
function sansInstant(
  avant: string, apres: string, voc: Vocabulaire | undefined, textes: TextesSaisie
): Proposition[] {
  const debut = avant.length - avant.trimStart().length;
  const tape = avant.slice(debut);
  const instant = INSTANT_OUBLIE.exec(tape);
  const reste = instant ? tape.slice(instant[0].length) : tape;
  if (!/^\p{L}/u.test(reste)) return [];
  const tete = `${instant ? instant[1] : '0s'} : `;
  const ligne = tete + reste;
  return proposer(ligne + apres, ligne.length, voc, textes)
    // « répéter » à 0s serait une erreur.
    .filter((p) => instant !== null || p.genre !== 'mot')
    .map((p) => ({ ...p, insertion: ligne.slice(0, p.debut) + p.insertion, debut }));
}

/** Avant « : » : l'instant, ou l'intervalle. */
function instants(avant: string, apres: string, textes: TextesSaisie): Proposition[] {
  const debut = avant.length - avant.trimStart().length;
  const tape = avant.slice(debut);
  const fin = apres.includes(':') ? '' : ' : ';
  const faire = (texte: string, detail: string, ouvert = false): Proposition => ({
    libelle: texte, detail, insertion: ouvert ? texte : `${texte}${fin}`, debut, genre: 'instant',
    suite: ouvert || fin !== '',
  });
  if (tape === '') {
    return [faire('0s', textes.immediat), faire('5s', textes.immediat), faire('5s-15s', textes.intervalle)];
  }
  const m = /^(\d+(?:[.,]\d+)?)\s*(ms|s|min|m|mi)?\s*(?:([-–—])\s*(?:(\d+(?:[.,]\d+)?)\s*(ms|s|min|m|mi)?)?)?\s*$/i.exec(tape);
  if (!m) return [];
  const [, n1, u1, tiret, n2, u2] = m;
  const unites = (u: string | undefined): string[] => ['s', 'min', 'ms'].filter((x) => x.startsWith((u ?? '').toLowerCase()));
  if (!tiret) {
    return unites(u1).flatMap((u) => [
      faire(`${n1}${u}`, textes.immediat), faire(`${n1}${u}-`, textes.intervalle, true),
    ]);
  }
  // L'unité du départ s'écrit toujours : « 30-1 » devient « 30s-1min ».
  if (n2 === undefined) {
    const u = unites(u1)[0];
    const depart = `${n1}${u}${tiret}`;
    const pas = u === 'ms' ? 500 : u === 'min' ? 1 : 10;
    const arrivee = String(Number((Number(n1.replace(',', '.')) + pas).toFixed(3)));
    return [faire(`${depart}${n1.includes(',') ? arrivee.replace('.', ',') : arrivee}${u}`, textes.intervalle)];
  }
  const ms = (n: string, u: string): number => Number(n.replace(',', '.')) * ({ ms: 1, min: 60_000 }[u] ?? 1000);
  return unites(u2).flatMap((u) => {
    // Sans unité : des secondes, ou l'unité de la fin si elles tombent après.
    const depart = u1 ? unites(u1)[0] : ms(n1, 's') < ms(n2, u) ? 's' : u;
    return ms(n1, depart) < ms(n2, u) ? [faire(`${n1}${depart}${tiret}${n2}${u}`, textes.intervalle)] : [];
  });
}

/** Après « = » : oui / non, ou les deux bornes. Un nombre commencé se tape seul. */
function valeurs(
  gauche: string, droite: string, debutDroite: number, voc: Vocabulaire, textes: TextesSaisie
): Proposition[] {
  const point = gauche.lastIndexOf('.');
  const nom = normaliser(gauche.slice(point + 1));
  const id = point < 0 ? null : normaliser(gauche.slice(0, point));
  const liste = id === null ? voc.communes : voc.composants.find((c) => normaliser(c.id) === id)?.grandeurs;
  const g = liste?.find((x) => x.noms.includes(nom));
  if (!g) return [];
  const blancs = droite.length - droite.trimStart().length;
  const debut = debutDroite + blancs;
  const marge = blancs === 0 ? ' ' : '';
  const cherche = normaliser(droite);
  const faire = (libelle: string, detail: string): Proposition =>
    ({ libelle, detail, insertion: marge + libelle, debut, genre: 'valeur', suite: false });
  if (g.ouiNon) {
    const mots = [voc.oui, voc.non];
    return mots.includes(cherche) ? [] : mots.filter((x) => x.startsWith(cherche)).map((x) => faire(x, ''));
  }
  if (cherche !== '' || g.min === undefined || g.max === undefined) return [];
  const bout = (v: number): string => `${nombre(v, voc.virgule)}${g.unite ? ` ${g.unite}` : ''}`;
  return [faire(bout(g.min), textes.minimum), faire(bout(g.max), textes.maximum)];
}
