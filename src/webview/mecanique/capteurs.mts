// Capteurs lus dans la scène 3D (piste 11, lots D7a : effet Hall, D7b : HC-SR04,
// D7c : fin de course).
//
// Module pur (ni DOM, ni three.js). La vue 3D mesure la boîte englobante de
// chaque pièce dans le repère du monde, et lance les rayons des télémètres, à
// chaque image de simulation ; ce module en tire ce que voit chaque capteur
// du schéma.
//
// Hall : une pièce `hall:U3` voit l'aimant le plus proche (pièces au rôle
// `aimant:…`). La lecture est l'ÉCART entre les deux boîtes, en mm (0 quand
// elles se touchent ou se chevauchent) ; la simulation le compare au seuil
// du capteur U3 (propriété « trigger », 10 mm par défaut), comme l'écart
// mesuré à l'écran en 2D (lot D0). Pièce en défaut de rôle : inerte.
//
// Ultrason : une pièce `ultrason:U4` lance un rayon depuis son axe nommé
// `faisceau` (point = départ, sens POSITIF de `dir`, `z` par défaut) ; la
// lecture est la distance au premier obstacle de la scène, en cm (`Infinity`
// sans obstacle). Pièce sans axe `faisceau` : inerte.
//
// Fin de course : une pièce `fdc:S1` est ACTIONNÉE quand une AUTRE pièce touche
// son levier (sous-pièces `levier…` du paquet) : écart des boîtes ≤
// CONTACT_FDC_MM. Les boîtes sont celles des maillages, pas des pièces
// entières : un bras qui tourne ne grossit pas. Pièce sans levier : inerte.

import type { PiecePilotee } from './pilotage.mjs';

export type Point3 = [number, number, number];
/** Boîte englobante alignée sur les axes du monde (mm). */
export interface Boite {
  min: Point3;
  max: Point3;
}

/** Ce que les capteurs lisent dans la scène, par repère du schéma. */
export interface LecturesCapteurs {
  /**
   * Écart (mm) entre le capteur Hall et l'aimant le plus proche ; `Infinity`
   * sans aimant dans la scène. Repère absent = pas de pièce `hall:` pour lui :
   * la scène ne le pilote pas.
   */
  hall: Record<string, number>;
  /**
   * Distance (cm) du télémètre au premier obstacle ; `Infinity` sans obstacle.
   * Repère absent = pas de pièce `ultrason:` utilisable pour lui.
   */
  ultrason: Record<string, number>;
  /**
   * Fin de course actionné (une autre pièce touche son levier) ou non. Repère
   * absent = pas de pièce `fdc:` à levier pour lui.
   */
  fdc: Record<string, boolean>;
}

/** Pièces qui comptent pour les capteurs : capteurs (par repère) et aimants. */
export interface PiecesCapteurs {
  hall: Array<{ piece: string; repere: string }>;
  aimants: string[];
  ultrason: Array<{ piece: string; repere: string }>;
  fdc: Array<{ piece: string; repere: string }>;
}

/** Jeu toléré entre le levier et la pièce qui l'actionne (mm) : choix sans Frank. */
export const CONTACT_FDC_MM = 0.5;

/** Trie les pièces : un seul capteur par repère (le premier), pièces inertes écartées. */
export function piecesCapteurs(pieces: readonly PiecePilotee[]): PiecesCapteurs {
  const hall: PiecesCapteurs['hall'] = [];
  const ultrason: PiecesCapteurs['ultrason'] = [];
  const fdc: PiecesCapteurs['fdc'] = [];
  const aimants: string[] = [];
  const vus = new Set<string>();
  for (const p of pieces) {
    if (!p.role || p.inerte) continue;
    const repere = p.repere ?? p.role.repere;
    if (p.role.nom === 'aimant') aimants.push(p.id);
    else if ((p.role.nom === 'hall' || p.role.nom === 'ultrason' || p.role.nom === 'fdc') && !vus.has(repere)) {
      vus.add(repere);
      (p.role.nom === 'hall' ? hall : p.role.nom === 'ultrason' ? ultrason : fdc).push({ piece: p.id, repere });
    }
  }
  return { hall, aimants, ultrason, fdc };
}

/** Plus courte distance entre deux boîtes (0 si elles se touchent). */
export function ecartBoites(a: Boite, b: Boite): number {
  let s = 0;
  for (let i = 0; i < 3; i++) {
    const d = Math.max(a.min[i] - b.max[i], b.min[i] - a.max[i], 0);
    s += d * d;
  }
  return Math.sqrt(s);
}

/**
 * Le levier est-il touché ? `leviers` = boîtes des sous-pièces du levier,
 * `autres` = boîtes des maillages des AUTRES pièces (jamais la sienne : le
 * levier touche toujours son propre boîtier).
 */
export function levierTouche(leviers: readonly Boite[], autres: readonly Boite[], jeu = CONTACT_FDC_MM): boolean {
  return leviers.some((l) => autres.some((o) => ecartBoites(l, o) <= jeu));
}

/** Axe nommé d'une pièce (repère local, mm). */
export type AxeLocal = { x: number; y: number; z: number; dir?: 'x' | 'y' | 'z'; inverse?: true };

/** Rayon d'un faisceau dans le repère local de la pièce : départ et direction unitaire
 *  (`inverse` : vers −dir). */
export function rayonLocal(axe: AxeLocal): { origine: Point3; direction: Point3 } {
  const d = axe.dir ?? 'z';
  const s = axe.inverse ? -1 : 1;
  return { origine: [axe.x, axe.y, axe.z], direction: [d === 'x' ? s : 0, d === 'y' ? s : 0, d === 'z' ? s : 0] };
}

/**
 * Lectures d'une image. `boite(id)` rend la boîte monde d'une pièce, ou null ;
 * `lancer(id)` rend la distance (mm) du faisceau de la pièce au premier
 * obstacle (`Infinity` sans obstacle), ou null si elle n'a pas de faisceau ;
 * `toucher(id)` dit si le levier du fin de course est touché, ou null s'il
 * n'a pas de levier.
 */
export function lireCapteurs(
  pc: PiecesCapteurs,
  boite: (id: string) => Boite | null,
  lancer: (id: string) => number | null = () => null,
  toucher: (id: string) => boolean | null = () => null,
): LecturesCapteurs {
  const hall: Record<string, number> = {};
  const ultrason: Record<string, number> = {};
  if (pc.hall.length) {
    const aimants = pc.aimants.map(boite).filter((b): b is Boite => b !== null);
    for (const h of pc.hall) {
      const bh = boite(h.piece);
      if (!bh) continue;
      hall[h.repere] = Math.min(Infinity, ...aimants.map((a) => ecartBoites(bh, a)));
    }
  }
  for (const u of pc.ultrason) {
    const mm = lancer(u.piece);
    if (mm !== null) ultrason[u.repere] = mm / 10;
  }
  const fdc: Record<string, boolean> = {};
  for (const f of pc.fdc) {
    const t = toucher(f.piece);
    if (t !== null) fdc[f.repere] = t;
  }
  return { hall, ultrason, fdc };
}

/**
 * Distance que le télémètre du schéma doit renvoyer : bornée par sa plage
 * (`distancemin`/`distancemax`, en cm) ; sans obstacle, la borne haute.
 * Arrondie au millimètre, comme la saisie du composant.
 */
export function distanceUltrason(cm: number, min: number, max: number): number {
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  const v = Number.isFinite(cm) ? cm : hi;
  return Math.round(Math.max(lo, Math.min(hi, v)) * 10) / 10;
}

/**
 * Angle d'un servo tel que la feuille le DESSINE (`shown`, qui rattrape la
 * consigne à la vitesse réglée du composant), à défaut la consigne `angle`.
 * La vue 3D et ses capteurs lisent celui-ci : avec la consigne, le palonnier
 * 3D sautait d'un coup à l'angle demandé pendant que la feuille tournait à
 * vitesse limitée (recette A5.1).
 */
export function angleServoDessine(el: { shown?: unknown; angle?: unknown } | null | undefined): number {
  const vu = el?.shown;
  if (typeof vu === 'number' && Number.isFinite(vu)) return vu;
  return el?.angle === undefined || el.angle === null ? NaN : Number(el.angle);
}
