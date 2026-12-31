// Montage 3D CALCULÉ : pièces posées par la simulation et capteurs lus dans la
// scène, sans affichage (P29.5, recette A10.7e).
//
// Il faut three.js (matrices, maillages, rayons) mais ni WebGL ni DOM : ce
// module reste dans le paquet `dist/vue3d.js`. Deux usages, un seul calcul :
//   - la vue ouverte (`vue3d.mts`) y ajoute caméra, lumières et rendu ;
//   - vue fermée, `vue3d-page.mts` le fait tourner seul, pour que les fins de
//     course du montage continuent d'agir sur la feuille.
// À la fermeture en simulation, la vue rend son calcul : les moteurs, le robot
// qui roule et les contacts continuent sans à-coup.

import * as THREE from 'three';
import { vue3D, type DonneesVue3D } from './vue3d-donnees.mjs';
import { construireScene, matricePiece, type ObjetPiece, type SceneMontage } from './scene3d.mjs';
import { axesDuModele, montageCinematique } from './volumes.mjs';
import { Pilotage, type EtatSimulation, type ImagePilotee, type PiecePilotee } from './pilotage.mjs';
import { lireCapteurs, piecesCapteurs, rayonLocal, type AxeLocal, type LecturesCapteurs } from './capteurs.mjs';
import { ANGLE_CONTACT_FDC, angleLevier, boiteBalayee, convexeDe, coursePoussoir, sensPoussoir, type Convexe } from './levier.mjs';

/** Défauts qui rendent une pièce inerte (lot D5) : son rôle est ignoré. */
const INERTE = new Set(['role-inconnu', 'role-sans-repere', 'role-doublon', 'role-type', 'role-repere-absent', 'ref-absente']);

/** Levier d'un fin de course, repère de sa pièce. */
export interface Levier {
  volumes: Convexe[];
  axe: AxeLocal | undefined;
  /** Boîte balayée, repère de la pièce : écarte d'emblée les pièces lointaines. */
  zone: THREE.Box3;
  maillages: { m: ObjetPiece; base: THREE.Matrix4 }[];
  /** Poussoir du boîtier, que le levier enfonce (sommets : repère de la pièce). */
  poussoirs: { m: ObjetPiece; base: THREE.Matrix4; sommets: Float32Array; sens: [number, number, number] }[];
  angle: number;
}

/** Palonnier d'un servo : sous-pièces qui tournent autour de l'axe `horn`. */
export interface Palonnier {
  centre: THREE.Vector3;
  axe: THREE.Vector3;
  maillages: { m: THREE.Mesh; base: THREE.Matrix4 }[];
}

export interface CalculMontage {
  vue: ReturnType<typeof vue3D>;
  montage: SceneMontage;
  pilotage: Pilotage;
  leviers: Map<string, Levier>;
  palonniers: Map<string, Palonnier>;
  /** Pose les pièces pour une image de simulation (`dt` secondes depuis la précédente). */
  avancer(etat: EtatSimulation, dt: number): ImagePilotee;
  /** Retour à la pose du document. */
  remettre(): ImagePilotee;
  /** Capteurs lus dans la scène posée ; les leviers y prennent leur angle.
   *  `fdcSeuls` : fins de course seulement (vue fermée). */
  lire(fdcSeuls?: boolean): LecturesCapteurs;
  dispose(): void;
}

/** Construit le montage et ce qu'il faut pour le calculer. */
export async function calculerMontage(donnees: DonneesVue3D): Promise<CalculMontage> {
  const vue = vue3D(donnees);
  const montage = await construireScene(vue);
  const parId = new Map(vue.pieces.map((p) => [p.id, p]));
  /** Axes nommés du modèle d'une pièce, repère du composant. */
  const axesDe = (id: string): ReturnType<typeof axesDuModele> | undefined => {
    const s = parId.get(id)?.source;
    return s && (s.de === 'paquet' || s.de === 'integre') ? axesDuModele(s.model) : undefined;
  };

  // Pilotage par la simulation : arbre du solveur, rôles des pièces.
  const { tree } = montageCinematique(donnees.doc, donnees.volumes);
  const pilotables: PiecePilotee[] = vue.pieces.map((p) => ({
    id: p.id,
    ...(p.role ? { role: p.role } : {}),
    ...(p.repere ? { repere: p.repere } : {}),
    inerte: p.defauts.some((c) => INERTE.has(c)),
  }));
  const pilotage = new Pilotage(tree, pilotables);
  const capteurs = piecesCapteurs(pilotables);
  const boiteMonde = new THREE.Box3();
  const boiteDe = (id: string): { min: [number, number, number]; max: [number, number, number] } | null => {
    const g = montage.pieces.get(id);
    if (!g) return null;
    boiteMonde.setFromObject(g);
    if (boiteMonde.isEmpty()) return null;
    return { min: boiteMonde.min.toArray(), max: boiteMonde.max.toArray() };
  };

  // Télémètres (D7b) : axe `faisceau` du modèle, NON reflété — la matrice monde
  // du groupe porte déjà le miroir. Les maillages du capteur lui-même ne
  // comptent pas comme obstacle.
  const faisceaux = new Map<string, ReturnType<typeof rayonLocal>>();
  for (const u of capteurs.ultrason) {
    const axe = axesDe(u.piece)?.faisceau;
    if (axe) faisceaux.set(u.piece, rayonLocal(axe));
  }
  const rayonCapteur = new THREE.Raycaster();
  const origine = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const lancer = (id: string): number | null => {
    const f = faisceaux.get(id);
    const g = montage.pieces.get(id);
    if (!f || !g) return null;
    origine.fromArray(f.origine).applyMatrix4(g.matrixWorld);
    direction.fromArray(f.direction).transformDirection(g.matrixWorld);
    rayonCapteur.set(origine, direction);
    const touche = rayonCapteur.intersectObjects(montage.objets, false).find((t) => (t.object.userData as { piece?: string }).piece !== id);
    return touche ? touche.distance : Infinity;
  };

  // Fins de course (D7c, P29.4) : maillages `levier…` du paquet, qui tournent
  // autour de son axe `levier` (`inverse` = autre sens). À chaque image, le
  // levier prend l'angle où les autres pièces le poussent (`levier.mts`) ; le
  // contact se ferme à partir d'ANGLE_CONTACT_FDC. L'angle se cherche toujours
  // depuis le repos : il ne dépend que de la pose des pièces, sans battement.
  // Les maillages `poussoir…` coulissent dans le boîtier, sous le levier (P30.18).
  const sommet = new THREE.Vector3();
  /** Triangles d'un maillage, posés par `mat`. */
  const trianglesDe = (o: THREE.Mesh, mat: THREE.Matrix4): Float32Array => {
    const pos = o.geometry.getAttribute('position');
    const idx = o.geometry.index;
    const n = idx ? idx.count : pos.count;
    const out = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) sommet.fromBufferAttribute(pos, idx ? idx.getX(i) : i).applyMatrix4(mat).toArray(out, i * 3);
    return out;
  };
  const leviers = new Map<string, Levier>();
  for (const f of capteurs.fdc) {
    const ms = montage.objets.filter((o) => o.userData.piece === f.piece && /^levier/i.test(o.userData.sous ?? ''));
    const volumes = ms.map((m) => convexeDe(trianglesDe(m, m.matrix))).filter((c): c is Convexe => c !== null);
    if (!volumes.length) continue;
    const axe = axesDe(f.piece)?.levier;
    const z = boiteBalayee(volumes, axe);
    const poussoirs: Levier['poussoirs'] = [];
    for (const m of axe ? montage.objets : []) {
      if (m.userData.piece !== f.piece || !/^poussoir/i.test(m.userData.sous ?? '')) continue;
      const sommets = trianglesDe(m, m.matrix);
      const c = convexeDe(sommets);
      if (c) poussoirs.push({ m, base: m.matrix.clone(), sommets, sens: sensPoussoir(c.centre, axe!) });
    }
    leviers.set(f.piece, {
      volumes, axe, poussoirs, angle: 0,
      zone: new THREE.Box3(new THREE.Vector3(...z.min), new THREE.Vector3(...z.max)),
      maillages: ms.map((m) => ({ m, base: m.matrix.clone() })),
    });
  }
  const rotLevier = new THREE.Matrix4();
  const etapeLevier = new THREE.Matrix4();
  const basculer = (l: Levier, deg: number): void => {
    l.angle = deg;
    const a = l.axe;
    if (!a) return;
    const d = a.dir ?? 'y';
    const sg = a.inverse ? -1 : 1;
    rotLevier.makeTranslation(a.x, a.y, a.z)
      .multiply(etapeLevier.makeRotationAxis(sommet.set(d === 'x' ? sg : 0, d === 'y' ? sg : 0, d === 'z' ? sg : 0), THREE.MathUtils.degToRad(deg)))
      .multiply(etapeLevier.makeTranslation(-a.x, -a.y, -a.z));
    for (const { m, base } of l.maillages) m.matrix.multiplyMatrices(rotLevier, base);
    for (const { m, base, sommets, sens } of l.poussoirs) {
      const c = coursePoussoir(sommets, l.volumes, a, deg, sens);
      m.matrix.multiplyMatrices(etapeLevier.makeTranslation(sens[0] * c, sens[1] * c, sens[2] * c), base);
    }
  };
  for (const l of leviers.values()) basculer(l, 0); // poussoir à sa place dès l'ouverture
  const versPiece = new THREE.Matrix4();
  const versLocal = new THREE.Matrix4();
  const boiteLocale = new THREE.Box3();
  /** Contact du fin de course ; son levier prend au passage l'angle calculé. */
  const toucher = (id: string): boolean | null => {
    const l = leviers.get(id);
    const g = montage.pieces.get(id);
    if (!l || !g) return null;
    versPiece.copy(g.matrixWorld).invert();
    const obstacles: Float32Array[] = [];
    for (const o of montage.objets) {
      if (o.userData.piece === id) continue;
      versLocal.multiplyMatrices(versPiece, o.matrixWorld);
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      if (!boiteLocale.copy(o.geometry.boundingBox!).applyMatrix4(versLocal).intersectsBox(l.zone)) continue;
      obstacles.push(trianglesDe(o, versLocal));
    }
    basculer(l, angleLevier(l.volumes, l.axe, obstacles));
    return l.angle >= ANGLE_CONTACT_FDC;
  };

  // Palonnier des servos (recette A5.1) : sous-pièces `palonnier*` du paquet,
  // tournées autour de l'axe `horn` du modèle, repère du composant.
  const palonniers = new Map<string, Palonnier>();
  for (const p of pilotables) {
    if (p.role?.nom !== 'servo' || p.inerte) continue;
    const horn = axesDe(p.id)?.horn;
    if (!horn) continue;
    const maillages = montage.objets
      .filter((o) => o.userData.piece === p.id && /^palonnier/i.test(o.userData.sous ?? ''))
      .map((m) => ({ m, base: m.matrix.clone() }));
    if (!maillages.length) continue;
    // `inverse` retourne l'axe : angle croissant = sens horaire autour de `dir`.
    const d = horn.dir ?? 'z';
    const sg = horn.inverse ? -1 : 1;
    palonniers.set(p.id, {
      centre: new THREE.Vector3(horn.x, horn.y, horn.z),
      axe: new THREE.Vector3(d === 'x' ? sg : 0, d === 'y' ? sg : 0, d === 'z' ? sg : 0),
      maillages,
    });
  }
  const rotPalonnier = new THREE.Matrix4();
  const versCentre = new THREE.Matrix4();

  const poser = (image: ImagePilotee): ImagePilotee => {
    for (const [id, pose] of Object.entries(image.solution.poses)) {
      const g = montage.pieces.get(id);
      const p = parId.get(id);
      if (g && p) g.matrix.copy(matricePiece({ matrice: pose.matrix, miroir: p.miroir }));
    }
    for (const [id, pal] of palonniers) {
      const deg = image.palonniers[id] ?? 0;
      // T(centre) · R(axe, deg) · T(−centre) · placement d'origine.
      rotPalonnier.makeTranslation(pal.centre.x, pal.centre.y, pal.centre.z)
        .multiply(versCentre.makeRotationAxis(pal.axe, THREE.MathUtils.degToRad(deg)))
        .multiply(versCentre.makeTranslation(-pal.centre.x, -pal.centre.y, -pal.centre.z));
      for (const { m, base } of pal.maillages) m.matrix.multiplyMatrices(rotPalonnier, base);
    }
    for (const l of leviers.values()) basculer(l, 0); // `toucher` les repousse
    montage.racine.updateMatrixWorld(true);
    return image;
  };

  const fdcSeul = { hall: [], aimants: [], ultrason: [], fdc: capteurs.fdc };
  return {
    vue,
    montage,
    pilotage,
    leviers,
    palonniers,
    avancer: (etat, dt) => poser(pilotage.pas(etat, dt)),
    remettre: () => poser(pilotage.remettre()),
    lire(fdcSeuls = false) {
      const lectures = lireCapteurs(fdcSeuls ? fdcSeul : capteurs, boiteDe, lancer, toucher);
      if (leviers.size) montage.racine.updateMatrixWorld(true);
      return lectures;
    },
    dispose: () => montage.dispose(),
  };
}
