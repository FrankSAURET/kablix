// Volume d'un composant : format v2, fichier `model3d.json` du paquet.
//
// Les structures sont CELLES d'`iso3d.mts` / `assemblages.mts` de Kablix
// (décision B.3 : « l'éditeur lit et écrit les mêmes structures »), à trois
// ajouts près, tous facultatifs :
//   • `rot`  : rotation d'une pièce, en degrés, que l'étiquette de pose de la
//              planche ne savait pas dire (poignées de l'éditeur, lot B2) ;
//   • `mesh` : pièce MAILLÉE importée (glTF/STL, lot B4) au lieu d'un contour
//              extrudé — chemin du fichier dans l'archive ;
//   • `width`: la largeur du dessin fini en pixels de la grille, qui vivait à
//              part dans `SYSTEMES` (« système : araignee largeur : 800 »).
//
// Tout est en MILLIMÈTRES, sauf `width`. Repère monde : X à droite, Y à
// l'arrière, Z en haut.

// Kablix : COPIE de `model3d.ts` de kompix-core (v2026.10.0.131), imports
// Kablix : seuls changés. Ne rien modifier ici : corriger dans kompix-core,
// Kablix : puis recopier (`npm run verify:vue3d` compare les deux).
import type { ParamValue } from './socle.mjs';

export type Vec2 = { x: number; y: number };
export type Vec3 = { x: number; y: number; z: number };

/** Comment le dessin à plat d'une pièce se pose (voir `PLANES` d'iso3d). */
export type Plane = 'dessus' | 'flanc' | 'face';
export const PLANES_3D: readonly Plane[] = ['dessus', 'flanc', 'face'];

export type AxisDir = 'x' | 'y' | 'z';

/** Axe d'articulation : une droite de direction `dir`, le point est son ZÉRO.
 *  `inverse` (v2) : la direction est retournée (−dir). Un pivot sur un axe
 *  inversé tourne donc en sens HORAIRE autour de `dir` pour un angle croissant
 *  (palonnier du servo vu de dessus, comme la feuille de Kablix). Absent = +dir. */
export type Axis = Vec3 & {
  dir?: AxisDir; inverse?: true; liaison?: Liaison;
  /** Pièce porteuse (nom d'une pièce du même ensemble) : l'axe la suit quand
   *  elle bouge dans l'éditeur. Absent = axe fixe dans l'ensemble. Kablix et
   *  la cinématique l'ignorent. */
  piece?: string;
};

/** Liaison mécanique portée par une pastille (v2). Absente : `pivot` si la
 *  pastille est orientée, `rotule` sinon (voir `axisLiaison`). Pivot, pivot
 *  glissant, hélicoïdale et linéaire rectiligne exigent une direction. */
export type Liaison = 'pivot' | 'pivot-glissant' | 'helicoidale' | 'rotule' | 'lineaire-rectiligne';
export const LIAISONS: readonly Liaison[] = ['pivot', 'pivot-glissant', 'helicoidale', 'rotule', 'lineaire-rectiligne'];

/** Image plaquée sur une pièce (photo d'une carte), repère du contour. */
export type PieceImage = { href: string; o: Vec2; u: Vec2; v: Vec2; alpha: number };

export type AssemblyPiece = {
  name: string;
  plan: Plane;
  mat: string;
  /** Couleur lue sur le dessin, `#rrggbbaa` ; prime sur `mat`. */
  fill?: string;
  ep: number;
  pos: Vec3;
  /** v2 : rotation en degrés autour de X, Y puis Z, appliquée AVANT `pos`. */
  rot?: Vec3;
  w: number;
  h: number;
  /** Axe de symétrie : la pièce est posée DEUX fois. */
  miroir?: string;
  /** Contour extrudé, centré sur sa boîte. Vide pour une pièce maillée. */
  poly: Vec2[];
  holes?: Vec2[][];
  img?: PieceImage;
  /** v2 : maillage importé, chemin dans l'archive (`meshes/servo.glb`). Le
   *  centre de sa boîte est posé en `pos` ; `w`, `h`, `ep` = taille de la boîte
   *  en X, Y, Z (mm), `plan` = `dessus`. */
  mesh?: string;
  /** v2 : millimètres par unité du fichier maillé (1 = mm, 1000 = m). */
  meshScale?: number;
  /** v2 : axe vertical du fichier maillé (glTF : `y`) ; `z` par défaut. */
  meshUp?: MeshUp;
  /** v2 : pièce d'habillage (aspect seulement) : hors collisions. */
  habillage?: boolean;
  /** v2, facultatif (lot .88) : pièce fixe de l'ensemble. Le solveur pose les
   *  autres à partir d'elle ; la souris ne la déplace pas. Absent partout → la
   *  première pièce sert de départ (et reste déplaçable). */
  fixe?: true;
  /** v2, facultatif : fichier d'origine du maillage (STEP archivé, `.scad`),
   *  rangé dans `sources/` du paquet (`source.ts`). */
  meshSource?: MeshSource;
  /** v2 : rang de la LED que montre cette pièce dans la chaîne (0 = première) ;
   *  elle s'allume de sa couleur (lot C4). */
  pixel?: number;
  /** v2, facultatif : pièce qui EST un composant de bibliothèque (lot .85).
   *  Le volume n'est pas recopié : il se relit dans le paquet `type`. Même
   *  convention qu'une pièce maillée : `pos` = centre de la boîte, `w`, `h`,
   *  `ep` = sa taille, `plan` = `dessus`, `poly` vide. */
  kompix?: KompixRef;
};

/** Référence d'une pièce d'ensemble vers un paquet `.kompix`. */
export type KompixRef = {
  /** Type du composant (`roue`, `moteur-dc`). */
  type: string;
  /** Version du paquet à l'insertion (indicative : le paquet présent fait foi). */
  version?: string;
  /** Propriétés du composant (valeurs réglées) ; absentes = défauts du manifeste. */
  props?: Record<string, ParamValue>;
  /** Centre de la boîte du volume dans le repère du COMPOSANT : son origine
   *  est `pos − rot(center)`. */
  center: Vec3;
  /** Axes du paquet → axes de l'ensemble qui les portent (`arbre` → `arbre_2`). */
  axes?: Record<string, string>;
};

export type MeshUp = 'y' | 'z';

/** Lien pièce maillée → fichier d'origine. `file` : `sources/<nom>.stpZ`
 *  (STEP gzippé) ou `sources/<nom>.scad`. `piece` : id de la pièce dans la
 *  découpe du STEP (`stepToSystem`, découpe `couleur`), pour refaire son
 *  maillage ; absent pour un `.scad` (une seule pièce). */
export type MeshSource = { file: string; piece?: string };

export type Assembly = {
  /** D'où vient le dessin (`Composants3D.svg`, `editor`…). */
  source: string;
  box: Vec3;
  axes: Record<string, Axis>;
  pieces: AssemblyPiece[];
  /** v2, facultatif (lot .86) : liaisons entre pièces de l'ensemble, posées
   *  par « Contraindre › Liaison ». `a` = pièce mobile (enfant), `b` = porteur.
   *  Un porteur déplacé dans l'éditeur emmène ses enfants. */
  liaisons?: AssemblyLink[];
  /** v2, facultatif (lot .86) : contraintes géométriques posées (arête,
   *  face, cercle). Rejouées par le solveur simple (`solver.ts`, lot .88). */
  contraintes?: AssemblyConstraint[];
};

/** Types de liaison entre deux pièces (« Contraindre › Liaison »). */
export type LinkType = 'encastrement' | 'pivot' | 'glissiere' | 'pivot-glissant' | 'rotule';
export const LINK_TYPES: readonly LinkType[] = ['pivot', 'glissiere', 'pivot-glissant', 'rotule', 'encastrement'];

/** Bout d'une liaison : nom de pièce, axe de l'ensemble qui la porte. */
export type LinkEnd = { piece: string; axe: string };
/** Repère local d'un bout de liaison : point et direction EXACTE de l'axe dans
 *  le repère de la pièce (les axes de l'ensemble n'ont que x/y/z ±). */
export type LinkFrame = { p: Vec3; d: Vec3 };
export type AssemblyLink = {
  id: string; type: LinkType; a: LinkEnd; b: LinkEnd;
  /** v2, facultatif (lot .88) : repères locaux des deux axes, posés à la liaison. */
  repere?: { a: LinkFrame; b: LinkFrame };
  /** v2, facultatif (lot .88) : angle de la liaison en degrés (pivot : rotation
   *  de `a` autour de l'axe de `b` depuis la pose de la liaison). */
  angle?: number;
  /** v2, facultatifs (proposition 7) : butées de la liaison, depuis sa pose.
   *  Pivot et pivot glissant : degrés (sur `angle`, entre −180 et 180) ;
   *  glissière : mm (course de `a` le long de l'axe de `b`). Absent = libre. */
  min?: number;
  max?: number;
};

/** Unité des butées d'une liaison ; `undefined` = pas de butée possible. */
export function linkLimitUnit(type: LinkType): 'deg' | 'mm' | undefined {
  return type === 'pivot' || type === 'pivot-glissant' ? 'deg' : type === 'glissiere' ? 'mm' : undefined;
}

/** Élément géométrique d'une pièce, dans le repère de la PIÈCE (centre `pos`,
 *  rotation `rot` défaite) quand il est rangé dans le fichier. */
export type Feature =
  | { kind: 'face'; point: Vec3; normal: Vec3 }
  | { kind: 'arete'; a: Vec3; b: Vec3; end?: 'a' | 'b' }
  | { kind: 'cercle'; center: Vec3; normal: Vec3; radius: number }
  | { kind: 'cylindre'; center: Vec3; dir: Vec3; radius: number };

export type ConstraintType = 'arete' | 'parallele' | 'face' | 'arete-face' | 'cercle';
export const CONSTRAINT_TYPES: readonly ConstraintType[] = ['arete', 'parallele', 'face', 'arete-face', 'cercle'];
export type ConstraintEnd = { piece: string; feature: Feature };
/** `a` = pièce qui a bougé, `b` = pièce restée fixe ; `offset` en mm. */
export type AssemblyConstraint = { id: string; type: ConstraintType; a: ConstraintEnd; b: ConstraintEnd; offset?: number };

/** Contenu de `model3d.json`. */
export interface Model3D {
  /** Les sous-ensembles du composant, par nom (`araignee-corps`, `araignee-patte-femur`…).
   *  Ils se montent les uns sur les autres par famille d'axes (`montage` d'iso3d). */
  assemblies: Record<string, Assembly>;
  /** Largeur du dessin fini, en pixels de la grille de Kablix. */
  width?: number;
}

/** Nom de fichier conventionnel du volume dans l'archive. */
export const MODEL3D_FILE = 'model3d.json';

/**
 * Axes nommés d'un composant, tous ensembles confondus (repère du composant) :
 * ce que `buildKinematics` attend pour une pièce `kompix` d'un document système.
 * Un nom présent dans deux ensembles garde le premier.
 */
export function modelAxes(model: Model3D | undefined): Record<string, Axis> {
  const out: Record<string, Axis> = {};
  for (const a of Object.values(model?.assemblies ?? {})) {
    for (const [name, axis] of Object.entries(a.axes ?? {})) if (!(name in out)) out[name] = { ...axis };
  }
  return out;
}
