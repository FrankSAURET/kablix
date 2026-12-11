// Système Kablix tiré d'un ensemble monté dans Kompix Editor (piste 11,
// assemblage depuis la bibliothèque, lots .85 à .88 de Kompix Editor).
//
// Un ensemble de `model3d.json` pose des composants de bibliothèque (champ
// `kompix` d'une pièce), les relie par des liaisons (`liaisons`, entre axes de
// l'ENSEMBLE : `horn_3`) et les cale par des contraintes géométriques
// (`contraintes`). Le solveur cinématique de Kablix lit un document système :
// pièces `kompix` posées par l'ORIGINE du composant, liaisons entre axes du
// PAQUET (`horn`). `systemeDeLAssemblage` fait le passage :
//   - pièces : `systemFromAssembly` de kompix-core (copie ci-dessous) ; une
//     pièce dessinée (sans `kompix`) n'en est pas, elle est signalée ;
//   - liaisons : type ramené à celui du solveur (`SOLVER_TYPE`, copie), axes
//     renommés par la table `kompix.axes` de la pièce qui les porte ;
//   - contraintes : une pièce calée par contrainte sur une autre, et enfant
//     d'aucune liaison, lui est ENCASTRÉE (le servo du genou suit le fémur).
//     kompix-core (`assemblySystem`) ignore encore les contraintes : règle
//     prise côté Kablix, à reporter dans kompix-core.
//
// Module pur : ni DOM, ni `vscode`. `npm run verify:assemblage-systeme`
// compare les fonctions copiées à celles de kompix-core.

import type { AssemblyPiece, LinkType, Model3D, Vec3 } from './modele3d.mjs';
import { rotXYZ, sub, type SystemLink, type SystemPiece } from './socle.mjs';
import type { BoutLiaison, DocumentSysteme, LiaisonSysteme } from '../../systeme.js';

// Kablix : COPIE de `roundMm` (`pose.ts`) et de `round3`, `componentOrigin`,
// Kablix : `systemFromAssembly` (`insert.ts`), `SOLVER_TYPE` (`constraints.ts`)
// Kablix : de kompix-core (v2026.10.0.108). Corriger dans kompix-core, puis recopier.
export const roundMm = (v: number): number => Math.round(v * 1000) / 1000 || 0;

const round3 = (v: Vec3): Vec3 => ({ x: roundMm(v.x), y: roundMm(v.y), z: roundMm(v.z) });

/** Origine du composant dans l'ensemble : `pos − rot(center)`. */
export function componentOrigin(p: AssemblyPiece): Vec3 {
  return sub(p.pos, rotXYZ(p.kompix?.center ?? { x: 0, y: 0, z: 0 }, p.rot));
}

export function systemFromAssembly(model: Model3D, assembly: string): SystemPiece[] {
  const A = model.assemblies[assembly];
  if (!A) throw new Error(`unknown assembly "${assembly}"`);
  return A.pieces.filter((p) => p.kompix).map((p) => ({
    id: p.name,
    source: { kind: 'kompix', type: p.kompix!.type },
    pose: { pos: round3(componentOrigin(p)), rot: { x: p.rot?.x ?? 0, y: p.rot?.y ?? 0, z: p.rot?.z ?? 0 } },
  }));
}

/** Type du solveur pour une liaison d'ensemble ; `undefined` = pas encore géré. */
const SOLVER_TYPE: Record<LinkType, SystemLink['type'] | undefined> = {
  encastrement: 'encastrement', pivot: 'pivot', glissiere: 'glissiere',
  // Pivot glissant : la rotation seule (la translation libre attend le solveur).
  'pivot-glissant': 'pivot',
  rotule: undefined,
};
// Kablix : fin des copies.

/** Document système d'un ensemble, et ce qui n'a pas pu y entrer. */
export interface SystemeAssemblage {
  doc: DocumentSysteme;
  /** Pièces dessinées (sans paquet) : absentes du document. */
  sansPaquet: string[];
  /** Liaisons écartées : type que le solveur ignore (rotule), pièce sans
   *  paquet, ou axe qui n'est pas celui d'un paquet. */
  liaisonsSautees: string[];
  /** Contraintes devenues encastrements (une par pièce calée). */
  encastrements: string[];
}

/**
 * Document système (`system.json` de Kablix) d'un ensemble de `model3d.json`.
 * Lève une erreur si l'ensemble n'existe pas.
 */
export function systemeDeLAssemblage(model: Model3D, assembly: string): SystemeAssemblage {
  const A = model.assemblies[assembly];
  if (!A) throw new Error(`unknown assembly "${assembly}"`);
  const pieces = systemFromAssembly(model, assembly);
  const ids = new Set(pieces.map((p) => p.id));
  const sansPaquet = [...new Set(A.pieces.filter((p) => !p.kompix).map((p) => p.name))];

  // Axe de l'ensemble → pièce qui le porte et nom de l'axe dans son paquet.
  const versPaquet = new Map<string, BoutLiaison>();
  for (const p of A.pieces) {
    for (const [axePaquet, axeEnsemble] of Object.entries(p.kompix?.axes ?? {})) {
      if (!versPaquet.has(axeEnsemble)) versPaquet.set(axeEnsemble, { piece: p.name, axe: axePaquet });
    }
  }
  const bout = (b: { piece: string; axe: string }): BoutLiaison | undefined => {
    const v = versPaquet.get(b.axe);
    return v && v.piece === b.piece && ids.has(b.piece) ? v : undefined;
  };

  const liaisons: LiaisonSysteme[] = [];
  const liaisonsSautees: string[] = [];
  for (const l of A.liaisons ?? []) {
    const type = SOLVER_TYPE[l.type];
    const a = bout(l.a);
    const b = bout(l.b);
    if (!type || !a || !b) {
      liaisonsSautees.push(l.id);
      continue;
    }
    liaisons.push({ id: l.id, type, a: { ...a }, b: { ...b } });
  }

  // Contraintes : `a` = pièce qui a bougé, `b` = pièce restée fixe. La
  // première contrainte d'une pièce encore libre l'encastre dans l'autre.
  const enfants = new Set(liaisons.map((l) => l.a.piece));
  const encastrements: string[] = [];
  for (const c of A.contraintes ?? []) {
    const fille = c.a.piece;
    const mere = c.b.piece;
    if (fille === mere || !ids.has(fille) || !ids.has(mere) || enfants.has(fille)) continue;
    enfants.add(fille);
    liaisons.push({ id: c.id, type: 'encastrement', a: { piece: fille }, b: { piece: mere } });
    encastrements.push(c.id);
  }

  return {
    doc: { format: 'kablix-system', version: 1, pieces, liaisons },
    sansPaquet, liaisonsSautees, encastrements,
  };
}
