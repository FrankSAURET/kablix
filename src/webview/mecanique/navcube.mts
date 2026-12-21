// Cube de navigation de la vue 3D, dessiné comme le NaviCube de FreeCAD 1.0.
//
// MODULE AUTONOME, RECOPIÉ À L'IDENTIQUE dans Kablix (`src/webview/mecanique/navcube.mts`,
// même règle que `cinematique.mts`) : il n'importe QUE three. Ni kompix-core, ni
// état de la visionneuse, ni traduction, ni API VS Code — tout passe par
// `createNavCube(options)`. Une retouche se fait ici, puis se recopie.
//
// Repère : Z en haut (`camera.up = (0, 0, 1)`), AVANT = caméra côté −Y.
//
// Deux parties :
//  - calcul pur (poses, flèches, géométrie du cube et des boutons, interpolation,
//    projection), testable sous Node ;
//  - affichage (canevas WebGL à part, au-dessus de la scène), qui ne touche le DOM
//    que dans `createNavCube`.
//
// Dessin d'après NaviCube.cpp de FreeCAD 1.0 (code réécrit, valeurs reprises) :
//  - polyèdre fermé de 26 polygones : faces en octogone, arêtes en bandes
//    chanfreinées, coins en hexagone ; chanfrein `ChamferSize` = 0,12 du demi-côté ;
//  - couleurs à plat, sans éclairage : fond E2E8EF à 75 %, survol AAE2FF, contour
//    et textes noirs ; bloc à 50 % d'opacité tant que la souris n'est pas dessus ;
//  - caméra du cube à 5,1 du centre, cadre ±2,1 en orthographique, angle de
//    2·atan(1,1·tan 22,5°) en perspective ;
//  - bloc carré de `CubeSize` = 132 px, flèches et bouton dans ce même carré.
//
// Choix :
//  - canevas propre au cube : ses événements n'atteignent jamais OrbitControls,
//    qui écoute le canevas de la scène ;
//  - pôles (vues HAUT et BAS) : `camera.up` reste Z, la caméra est décalée de
//    `POLE_EPS` rad vers le haut d'écran voulu (AVANT en bas en vue de dessus) ;
//    OrbitControls borne l'angle polaire à 1e-6 : rien ne saute au glisser suivant ;
//  - flèches courbes (ou flèche droite qui renverse la vue) : `camera.up`
//    devient le haut de l'écran et l'orbite suit ce nouveau haut. OrbitControls
//    ne relit `object.up` qu'à son constructeur (`_quat`, champ interne de three
//    0.186.1) : `setOrbitUp` le recalcule. Une vue du cube (face, arête, coin) ou
//    la vue d'ensemble remet Z en haut.

import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// ---------------------------------------------------------------------------
// Calcul pur
// ---------------------------------------------------------------------------

/** Orientation de la caméra : direction de visée (caméra → point visé) et haut
 *  de l'écran, unitaires et orthogonaux. */
export interface Pose { dir: THREE.Vector3; up: THREE.Vector3 }

/** Zone du cube : chaque composante vaut −1, 0 ou 1 (côté de la caméra).
 *  Une composante non nulle = face, deux = arête, trois = coin. */
export type Cell = readonly [number, number, number];

export type CellKind = 'face' | 'edge' | 'corner';

/** Flèches autour du cube : pivots de 90° autour des axes de l'écran,
 *  rotation dans le plan de l'écran (flèches courbes). */
export type Arrow = 'left' | 'right' | 'up' | 'down' | 'rollLeft' | 'rollRight';

export type Projection = 'perspective' | 'orthographic';

export const Z_UP: Readonly<THREE.Vector3> = new THREE.Vector3(0, 0, 1);
/** Écart aux pôles (rad) : OrbitControls borne l'angle polaire à 1e-6. */
export const POLE_EPS = 1e-4;
const Y = new THREE.Vector3(0, 1, 0);

/** Les 26 zones : 6 faces, 12 arêtes, 8 coins. */
export const CELLS: readonly Cell[] = (() => {
  const out: Cell[] = [];
  for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) if (x || y || z) out.push([x, y, z]);
  return out;
})();

export function cellKind(c: Cell): CellKind {
  const n = c.filter((v) => v !== 0).length;
  return n === 1 ? 'face' : n === 2 ? 'edge' : 'corner';
}

/** Haut d'écran « droit » : Z projeté sur le plan de l'écran (indéfini aux pôles). */
export function uprightUp(dir: THREE.Vector3): THREE.Vector3 {
  return Z_UP.clone().addScaledVector(dir, -Z_UP.dot(dir)).normalize();
}

const isPole = (dir: THREE.Vector3, tol = 1e-9): boolean => Math.abs(dir.z) > 1 - tol;

/** Pose de la vue d'une zone. Faces latérales, arêtes, coins : Z en haut.
 *  HAUT : AVANT en bas de l'écran (haut = +Y) ; BAS : AVANT en haut (haut = −Y). */
export function cellPose(c: Cell): Pose {
  const dir = new THREE.Vector3(-c[0], -c[1], -c[2]).normalize();
  if (isPole(dir)) return { dir, up: new THREE.Vector3(0, c[2] > 0 ? 1 : -1, 0) };
  return { dir, up: uprightUp(dir) };
}

/** Pose que tient l'orbite à Z en haut : haut = Z projeté (ou tout haut aux pôles). */
export function isUpright(p: Pose, tol = 1e-6): boolean {
  if (isPole(p.dir, tol * tol)) return Math.abs(p.up.z) < tol;
  return p.up.dot(uprightUp(p.dir)) > 1 - tol;
}

/** Effet d'une flèche. Droite/gauche : pivot autour du haut de l'écran (droite =
 *  aller voir le côté droit) ; haut/bas : autour de l'axe horizontal de l'écran
 *  (haut = aller voir le dessus) ; flèche courbe gauche = l'image tourne dans le
 *  sens antihoraire, droite = sens horaire. */
export function arrowPose(p: Pose, a: Arrow, angle = Math.PI / 2): Pose {
  const right = new THREE.Vector3().crossVectors(p.dir, p.up);
  const [axis, sign] = a === 'right' ? [p.up, 1] : a === 'left' ? [p.up, -1] : a === 'up' ? [right, -1]
    : a === 'down' ? [right, 1] : a === 'rollLeft' ? [p.dir, 1] : [p.dir, -1];
  const q = new THREE.Quaternion().setFromAxisAngle(axis.clone().normalize(), sign * angle);
  return { dir: p.dir.clone().applyQuaternion(q).normalize(), up: p.up.clone().applyQuaternion(q).normalize() };
}

/** Orientation three.js d'une pose (la caméra regarde selon son −Z local). */
export function poseQuaternion(p: Pose): THREE.Quaternion {
  const x = new THREE.Vector3().crossVectors(p.dir, p.up).normalize();
  const m = new THREE.Matrix4().makeBasis(x, p.up, p.dir.clone().negate());
  return new THREE.Quaternion().setFromRotationMatrix(m);
}

export function quaternionPose(q: THREE.Quaternion): Pose {
  return { dir: new THREE.Vector3(0, 0, -1).applyQuaternion(q).normalize(), up: new THREE.Vector3(0, 1, 0).applyQuaternion(q).normalize() };
}

/** Placement final d'une pose autour du point visé : position, orientation que
 *  donnera `lookAt`, et haut d'orbite (`camera.up`). */
export function placement(p: Pose, target: THREE.Vector3, dist: number) {
  if (isUpright(p, 1e-6)) {
    // Aux pôles, décalage minime vers le haut d'écran voulu : `lookAt` avec Z en
    // haut retrouve alors ce haut (AVANT en bas en vue de dessus).
    const off = p.dir.clone().negate();
    if (isPole(p.dir, 1e-6)) off.addScaledVector(p.up, Math.sign(p.dir.z) * POLE_EPS).normalize();
    const position = target.clone().addScaledVector(off, dist);
    const m = new THREE.Matrix4().lookAt(position, target, Z_UP);
    return { position, quaternion: new THREE.Quaternion().setFromRotationMatrix(m), orbitUp: Z_UP.clone() };
  }
  return { position: target.clone().addScaledVector(p.dir, -dist), quaternion: poseQuaternion(p), orbitUp: p.up.clone() };
}

/** Lissage de l'animation (départ et arrivée en douceur). */
export const ease = (t: number): number => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/** Pas d'animation : orientation interpolée (sphérique) et position à distance
 *  constante du point visé. */
export function interpolate(q0: THREE.Quaternion, q1: THREE.Quaternion, t: number, target: THREE.Vector3, dist: number) {
  const quaternion = q0.clone().slerp(q1, ease(t));
  const pose = quaternionPose(quaternion);
  return { quaternion, pose, position: target.clone().addScaledVector(pose.dir, -dist) };
}

/** OrbitControls tourne autour de `object.up`, lu à son seul constructeur
 *  (`_quat`, three 0.186.1) : on le recalcule pour que l'orbite suive. */
export function setOrbitUp(controls: OrbitControls, up: THREE.Vector3): void {
  controls.object.up.copy(up).normalize();
  const c = controls as unknown as { _quat?: THREE.Quaternion; _quatInverse?: THREE.Quaternion };
  if (c._quat && c._quatInverse) {
    c._quat.setFromUnitVectors(controls.object.up, Y);
    c._quatInverse.copy(c._quat).invert();
  }
}

/**
 * Glisser gauche dans la scène (point 2 de Frank, 21/12/2026) : rotation libre
 * autour du point visé, sans la butée aux pôles d'OrbitControls. Horizontal :
 * autour du haut d'orbite `up` (Z, ou le haut laissé par une flèche courbe du
 * cube) ; vertical : autour de l'axe droit de l'écran, sans limite. Passé
 * par-dessus un pôle, le haut d'orbite change de sens (l'image retournée garde
 * un glisser horizontal dans le bon sens). Mêmes vitesses qu'OrbitControls
 * (2π par hauteur de vue).
 */
export function dragOrbit(
  cam: { position: THREE.Vector3; quaternion: THREE.Quaternion; up: THREE.Vector3 },
  target: THREE.Vector3, dx: number, dy: number, height: number, speed = 1,
): { position: THREE.Vector3; quaternion: THREE.Quaternion; up: THREE.Vector3 } {
  const k = (2 * Math.PI * speed) / Math.max(height, 1);
  const up = cam.up.clone().normalize();
  const qH = new THREE.Quaternion().setFromAxisAngle(up, -dx * k);
  const q = cam.quaternion.clone().premultiply(qH);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
  const qV = new THREE.Quaternion().setFromAxisAngle(right, -dy * k);
  q.premultiply(qV).normalize();
  const off = cam.position.clone().sub(target).applyQuaternion(qH).applyQuaternion(qV);
  if (Y.clone().applyQuaternion(q).dot(up) < 0) up.negate();
  return { position: target.clone().add(off), quaternion: q, up };
}

/** Demi-hauteur visible au point visé d'une caméra perspective. */
export const orthoHalfHeight = (fovDeg: number, dist: number): number => dist * Math.tan(THREE.MathUtils.degToRad(fovDeg) / 2);
/** Distance qui donne cette demi-hauteur visible. */
export const perspDistance = (fovDeg: number, half: number): number => half / Math.tan(THREE.MathUtils.degToRad(fovDeg) / 2);

/** Cadre orthographique : demi-hauteur donnée, largeur selon l'aspect. */
export function setOrthoFrustum(cam: THREE.OrthographicCamera, half: number, aspect: number): void {
  cam.top = half;
  cam.bottom = -half;
  cam.left = -half * aspect;
  cam.right = half * aspect;
  cam.updateProjectionMatrix();
}

/** Nouvel aspect (redimensionnement) : la hauteur visible ne change pas. */
export function setOrthoAspect(cam: THREE.OrthographicCamera, aspect: number): void {
  setOrthoFrustum(cam, cam.top, aspect);
}

/** Bascule vers l'orthographique : même pose, même taille apparente au point visé. */
export function toOrthographic(persp: THREE.PerspectiveCamera, ortho: THREE.OrthographicCamera, target: THREE.Vector3): void {
  ortho.position.copy(persp.position);
  ortho.quaternion.copy(persp.quaternion);
  ortho.up.copy(persp.up);
  ortho.near = persp.near;
  ortho.far = persp.far;
  ortho.zoom = 1;
  setOrthoFrustum(ortho, orthoHalfHeight(persp.fov, persp.position.distanceTo(target)), persp.aspect);
  ortho.updateMatrixWorld(true);
}

/** Retour à la perspective : la distance redonne la taille apparente (zoom compris). */
export function toPerspective(ortho: THREE.OrthographicCamera, persp: THREE.PerspectiveCamera, target: THREE.Vector3): void {
  const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(ortho.quaternion);
  const dist = perspDistance(persp.fov, (ortho.top - ortho.bottom) / 2 / ortho.zoom);
  persp.position.copy(target).addScaledVector(dir, -dist);
  persp.quaternion.copy(ortho.quaternion);
  persp.up.copy(ortho.up);
  persp.updateProjectionMatrix();
  persp.updateMatrixWorld(true);
}

// --- Géométrie FreeCAD (d'après NaviCube.cpp de FreeCAD 1.0) -----------------

/** Chanfrein des arêtes, en fraction du demi-côté (`ChamferSize` de FreeCAD). */
export const CHAMFER = 0.12;
/** Côté du bloc en px CSS (`CubeSize` de FreeCAD). */
export const CUBE_SIZE = 132;
/** Couleurs de FreeCAD : `BaseColor` (E2E8EF, alpha C0), `HiliteColor` (AAE2FF),
 *  `EmphaseColor` (noir sur fond clair), `InactiveOpacity` (50 %). */
export const NAVCUBE_COLORS = { base: '#e2e8ef', baseAlpha: 0xc0 / 255, hilite: '#aae2ff', emphase: '#000000', inactiveOpacity: 0.5 } as const;
/** Caméra du cube : distance au centre, cadre orthographique, angle perspective (°). */
export const CUBE_CAMERA = { dist: 5.1, near: 0.1, far: 10.1, orthoHalf: 2.1, fov: THREE.MathUtils.radToDeg(2 * Math.atan(1.1 * Math.tan(Math.PI / 8))) } as const;

/** Polygone d'une zone sur le cube de demi-côté 1, sommets dans l'ordre
 *  trigonométrique vu de l'extérieur. Les 26 polygones ferment le volume :
 *  face = octogone dans son plan, arête = bande à cheval sur deux faces,
 *  coin = hexagone coupant le sommet. Sommets à 1 − 2c et 1 − 4c du centre. */
export function cellPolygon(c: Cell, chamfer = CHAMFER): THREE.Vector3[] {
  const a = 1 - 2 * chamfer, b = 1 - 4 * chamfer;
  const nz = [0, 1, 2].filter((i) => c[i] !== 0);
  const pts: number[][] = [];
  const put = (vals: Record<number, number>): void => { pts.push([vals[0], vals[1], vals[2]]); };
  if (nz.length === 1) {
    const [i] = nz, [j, k] = [0, 1, 2].filter((n) => n !== i);
    for (const [u, w] of [[a, b], [b, a], [-b, a], [-a, b], [-a, -b], [-b, -a], [b, -a], [a, -b]]) put({ [i]: c[i], [j]: u, [k]: w });
  } else if (nz.length === 2) {
    const [i, j] = nz, k = 3 - i - j;
    for (const s of [-1, 1]) {
      put({ [i]: c[i], [j]: c[j] * a, [k]: s * b });
      put({ [i]: c[i] * a, [j]: c[j], [k]: s * b });
    }
  } else {
    for (const i of [0, 1, 2]) {
      const [j, k] = [0, 1, 2].filter((n) => n !== i);
      put({ [i]: c[i], [j]: c[j] * b, [k]: c[k] * a });
      put({ [i]: c[i], [j]: c[j] * a, [k]: c[k] * b });
    }
  }
  // Tri par angle autour de la normale (sens direct vu de dehors).
  const v = pts.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const n = new THREE.Vector3(...c).normalize();
  const m = v.reduce((s, p) => s.add(p), new THREE.Vector3()).divideScalar(v.length);
  const u = v[0].clone().sub(m).normalize();
  const w = new THREE.Vector3().crossVectors(n, u);
  const ang = (p: THREE.Vector3): number => { const d = p.clone().sub(m); return Math.atan2(d.dot(w), d.dot(u)); };
  return v.sort((p, q) => ang(p) - ang(q));
}

/** Carré du libellé d'une face (côté 2 − 4c, comme FreeCAD), centré sur la face. */
export const labelSide = (chamfer = CHAMFER): number => 2 * (1 - 2 * chamfer);

/** Boutons plats tracés autour du cube. */
export type NavButton = Arrow;

// Tracés de FreeCAD (unités : 1/200 du bloc, origine au centre, y vers le bas).
// Flèche courbe : courbe extérieure, courbe intérieure, pointe (sommet = indice 11).
const CURVED = [[66.6, -66.6], [58.3, -74.0], [49.2, -80.3], [39.4, -85.5], [29.0, -89.5],
  [25.3, -78.1], [34.3, -74.3], [42.8, -69.9], [50.8, -64.4], [58.1, -58.1],
  [53.8, -53.8], [74.7, -46.8], [70.7, -70.4]];
const TRIANGLE = [[100, 0], [80, -18], [80, 18]];
/** Indice du sommet de la pointe des flèches courbes, puis des deux points de sa base. */
export const CURVED_TIP = 11;
export const CURVED_BASE = [10, 12] as const;

/** Contour d'un bouton en fraction du bloc (0..1, x vers la droite, y vers le
 *  bas). Flèches droites sur les bords, pointe vers l'extérieur ; flèches
 *  courbes en haut : la gauche (antihoraire) pointe vers la gauche, la droite
 *  (horaire) vers la droite. */
export function buttonShape(b: NavButton): [number, number][] {
  const src = b === 'rollLeft' || b === 'rollRight' ? CURVED : TRIANGLE;
  const mirror = b === 'left' || b === 'up' || b === 'rollLeft';
  const swap = b === 'up' || b === 'down';
  return src.map(([px, py]) => {
    let x = 0.5 + px * 0.005;
    const y = 0.5 + py * 0.005;
    if (mirror) x = 1 - x;
    return swap ? [y, x] : [x, y];
  });
}

/** Bouton Recadrer (cible) : centre et rayon en fraction du bloc, à la place du
 *  menu de FreeCAD (coin bas droit, 0,84 ; 0,84). */
export const FIT_BUTTON = { cx: 0.84, cy: 0.84, r: 0.075 } as const;

// ---------------------------------------------------------------------------
// Affichage
// ---------------------------------------------------------------------------

export interface NavCubeLabels {
  top: string; bottom: string; front: string; rear: string; right: string; left: string;
  fitAll: string;
  rotateLeft: string; rotateRight: string; rotateUp: string; rotateDown: string;
  rollLeft: string; rollRight: string;
}

export const DEFAULT_LABELS: NavCubeLabels = {
  top: 'TOP', bottom: 'BOTTOM', front: 'FRONT', rear: 'REAR', right: 'RIGHT', left: 'LEFT',
  fitAll: 'Fit view',
  rotateLeft: 'Rotate left', rotateRight: 'Rotate right', rotateUp: 'Rotate up', rotateDown: 'Rotate down',
  rollLeft: 'Rotate counterclockwise', rollRight: 'Rotate clockwise',
};

export interface NavCubeOptions {
  /** Parent positionné (`position: relative`) : le cube s'y place en haut à droite. */
  container: HTMLElement;
  /** Contrôleur de la vue (son `target` est le point visé, conservé). */
  controls: OrbitControls;
  /** Caméra perspective de la scène (celle d'origine). L'orthographique est créée ici. */
  camera: THREE.PerspectiveCamera;
  /** Redessiner la scène (la visionneuse ne rend qu'à la demande). */
  onChange: () => void;
  /** Caméra active changée (bascule ortho/perspective) : poignées, lancer de rayon… */
  onCamera?: (cam: THREE.PerspectiveCamera | THREE.OrthographicCamera) => void;
  /** Vue d'ensemble (bouton Recadrer ; absent = bouton caché). */
  fit?: () => void;
  labels?: Partial<NavCubeLabels>;
  /** Côté du bloc en px CSS, flèches et bouton compris (132 par défaut, comme FreeCAD). */
  size?: number;
  /** Durée d'un changement de vue (ms, 300 par défaut). */
  duration?: number;
}

export interface NavCube {
  /** Bloc du cube (flèches et bouton compris) : `hidden` pour le cacher. */
  readonly element: HTMLDivElement;
  camera(): THREE.PerspectiveCamera | THREE.OrthographicCamera;
  projection(): Projection;
  /** Projection de la scène (plus de choix dans le bloc : appel de l'hôte). */
  setProjection(p: Projection): void;
  /** Vue animée vers une zone du cube ou une pose quelconque. */
  viewTo(target: Cell | Pose): void;
  arrow(a: Arrow): void;
  /** Arrête l'animation en cours (la pose atteinte est gardée). */
  stop(): void;
  animating(): boolean;
  setLabels(l: Partial<NavCubeLabels>): void;
  /** Redessine le cube (fait tout seul à chaque `change` du contrôleur). */
  update(): void;
  /** Mise au point : point écran (px client) d'une zone visible, sinon null. */
  locate(c: Cell): { x: number; y: number } | null;
  dispose(): void;
}

const cellId = (c: Cell): string => c.join(',');
const SVG_NS = 'http://www.w3.org/2000/svg';
const FACES: [Cell, keyof NavCubeLabels][] = [[[0, 0, 1], 'top'], [[0, 0, -1], 'bottom'], [[0, -1, 0], 'front'], [[0, 1, 0], 'rear'], [[1, 0, 0], 'right'], [[-1, 0, 0], 'left']];
const ARROW_LABEL: Record<Arrow, keyof NavCubeLabels> = { up: 'rotateUp', down: 'rotateDown', left: 'rotateLeft', right: 'rotateRight', rollLeft: 'rollLeft', rollRight: 'rollRight' };

export function createNavCube(o: NavCubeOptions): NavCube {
  const size = o.size ?? CUBE_SIZE;
  const duration = o.duration ?? 300;
  const labels: NavCubeLabels = { ...DEFAULT_LABELS, ...o.labels };
  const controls = o.controls;
  const persp = o.camera;
  let ortho: THREE.OrthographicCamera | null = null;
  let active: THREE.PerspectiveCamera | THREE.OrthographicCamera = persp;

  // --- DOM : bloc carré en haut à droite ; canevas du cube sur tout le bloc,
  // boutons (SVG) par-dessus. Seuls le canevas et les tracés prennent la souris.
  const root = document.createElement('div');
  root.className = 'navcube';
  Object.assign(root.style, {
    position: 'absolute', top: '6px', right: '6px', width: `${size}px`, height: `${size}px`,
    pointerEvents: 'none', userSelect: 'none', zIndex: '2', opacity: String(NAVCUBE_COLORS.inactiveOpacity),
  });
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(size, size);
  const canvas = renderer.domElement;
  Object.assign(canvas.style, { position: 'absolute', left: '0', top: '0', pointerEvents: 'auto', touchAction: 'none', cursor: 'default' });
  canvas.dataset.navcube = 'cube';
  root.appendChild(canvas);

  // --- Scène du cube : 26 polygones à plat (sans éclairage), contours, libellés, trièdre.
  const scene = new THREE.Scene();
  const camPersp = new THREE.PerspectiveCamera(CUBE_CAMERA.fov, 1, CUBE_CAMERA.near, CUBE_CAMERA.far);
  const h = CUBE_CAMERA.orthoHalf;
  const camOrtho = new THREE.OrthographicCamera(-h, h, h, -h, CUBE_CAMERA.near, CUBE_CAMERA.far);
  const cubeCam = (): THREE.Camera => (active === persp ? camPersp : camOrtho);
  const srgb = (hex: string): THREE.Color => new THREE.Color().setStyle(hex, THREE.SRGBColorSpace);
  const cBase = srgb(NAVCUBE_COLORS.base), cHilite = srgb(NAVCUBE_COLORS.hilite);
  const lineMat = new THREE.LineBasicMaterial({ color: srgb(NAVCUBE_COLORS.emphase) });
  const cells = new Map<string, THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>>();
  const centers = new Map<string, THREE.Vector3>();
  for (const c of CELLS) {
    const poly = cellPolygon(c);
    // Éventail de triangles (polygones convexes).
    const pos: number[] = [];
    for (let i = 1; i < poly.length - 1; i++) for (const p of [poly[0], poly[i], poly[i + 1]]) pos.push(p.x, p.y, p.z);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      transparent: true, opacity: NAVCUBE_COLORS.baseAlpha, side: THREE.FrontSide,
      polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    }));
    mesh.userData.cell = c;
    const border = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(poly), lineMat);
    border.renderOrder = 1;
    border.raycast = () => {};
    mesh.add(border);
    scene.add(mesh);
    cells.set(cellId(c), mesh);
    centers.set(cellId(c), poly.reduce((s, p) => s.add(p), new THREE.Vector3()).divideScalar(poly.length));
  }
  // Libellés : un carré par face, orienté comme le haut d'écran de sa vue.
  const faceLabels: { mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>; key: keyof NavCubeLabels }[] = [];
  for (const [c, key] of FACES) {
    const p = cellPose(c);
    const n = new THREE.Vector3(...c);
    const r = new THREE.Vector3().crossVectors(p.dir, p.up);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(labelSide(), labelSide()), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
    mesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(r, p.up, n));
    mesh.position.copy(n).multiplyScalar(1.001);
    mesh.renderOrder = 2;
    mesh.raycast = () => {};
    scene.add(mesh);
    faceLabels.push({ mesh, key });
  }
  // Trièdre X/Y/Z le long des arêtes du coin (−, −, −), comme FreeCAD (de −1,05
  // à 0,5 sur l'axe, à −1,1 sur les deux autres) ; lettres gardées.
  const AXES: [THREE.Vector3, number, string][] = [[new THREE.Vector3(1, 0, 0), 0xe53935, 'X'], [new THREE.Vector3(0, 1, 0), 0x43a047, 'Y'], [new THREE.Vector3(0, 0, 1), 0x1e88e5, 'Z']];
  const origin = new THREE.Vector3(-1.1, -1.1, -1.1);
  for (const [axis, color, name] of AXES) {
    const from = origin.clone().addScaledVector(axis, 0.05);
    const tip = origin.clone().addScaledVector(axis, 1.6);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([from, tip]), new THREE.LineBasicMaterial({ color }));
    line.raycast = () => {};
    scene.add(line);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTexture(name, `#${color.toString(16).padStart(6, '0')}`, 64, 48), transparent: true }));
    sprite.scale.setScalar(0.4);
    sprite.position.copy(tip).addScaledVector(axis, 0.16);
    sprite.raycast = () => {};
    scene.add(sprite);
  }

  // --- Boutons plats (tracés de FreeCAD) dans un SVG sur tout le bloc.
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 200 200');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  Object.assign(svg.style, { position: 'absolute', left: '0', top: '0', pointerEvents: 'none', overflow: 'visible' });
  root.appendChild(svg);
  const baseFill = `rgba(226, 232, 239, ${NAVCUBE_COLORS.baseAlpha.toFixed(3)})`;
  const shapeStyle = (el: SVGElement, fill: string): void => {
    el.setAttribute('fill', fill);
    el.setAttribute('stroke', NAVCUBE_COLORS.emphase);
    el.setAttribute('stroke-width', '1.1');
    el.setAttribute('vector-effect', 'non-scaling-stroke');
    el.setAttribute('stroke-linejoin', 'round');
  };
  /** Bouton : élément SVG cliquable, éclairé au survol comme FreeCAD. */
  const hoverable = (el: SVGElement, name: string, title: string, fills: SVGElement[]): SVGTitleElement => {
    el.dataset.navcube = name;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', title);
    el.style.pointerEvents = 'visiblePainted';
    el.style.cursor = 'pointer';
    const t = document.createElementNS(SVG_NS, 'title');
    t.textContent = title;
    el.appendChild(t);
    el.addEventListener('pointerenter', () => { for (const f of fills) f.setAttribute('fill', NAVCUBE_COLORS.hilite); });
    el.addEventListener('pointerleave', () => { for (const f of fills) f.setAttribute('fill', baseFill); });
    svg.appendChild(el);
    return t;
  };
  const titles: [keyof NavCubeLabels, SVGElement, SVGTitleElement][] = [];
  for (const a of ['up', 'down', 'left', 'right', 'rollLeft', 'rollRight'] as Arrow[]) {
    const poly = document.createElementNS(SVG_NS, 'polygon');
    poly.setAttribute('points', buttonShape(a).map(([x, y]) => `${(x * 200).toFixed(2)},${(y * 200).toFixed(2)}`).join(' '));
    shapeStyle(poly, baseFill);
    titles.push([ARROW_LABEL[a], poly, hoverable(poly, a, labels[ARROW_LABEL[a]], [poly])]);
    poly.addEventListener('click', () => api.arrow(a));
  }
  // Recadrer : cible (cercle et croix de visée) dessinée sur 16 × 16, posée à la
  // place du menu de FreeCAD.
  const fitG = document.createElementNS(SVG_NS, 'g');
  const R = FIT_BUTTON.r * 200;
  fitG.setAttribute('transform', `translate(${FIT_BUTTON.cx * 200 - R} ${FIT_BUTTON.cy * 200 - R}) scale(${(2 * R) / 16})`);
  const disc = document.createElementNS(SVG_NS, 'circle');
  disc.setAttribute('cx', '8'); disc.setAttribute('cy', '8'); disc.setAttribute('r', '7.5');
  shapeStyle(disc, baseFill);
  fitG.appendChild(disc);
  const ring = document.createElementNS(SVG_NS, 'circle');
  ring.setAttribute('cx', '8'); ring.setAttribute('cy', '8'); ring.setAttribute('r', '4');
  shapeStyle(ring, 'none');
  ring.setAttribute('stroke-width', '1.5');
  const cross = document.createElementNS(SVG_NS, 'path');
  cross.setAttribute('d', 'M8 2.5 V6 M8 10 V13.5 M2.5 8 H6 M10 8 H13.5 M8 7.6 V8.4');
  shapeStyle(cross, 'none');
  cross.setAttribute('stroke-width', '1.5');
  cross.setAttribute('stroke-linecap', 'round');
  fitG.append(ring, cross);
  titles.push(['fitAll', fitG, hoverable(fitG, 'fit', labels.fitAll, [disc])]);
  fitG.addEventListener('click', () => { api.stop(); o.fit?.(); });
  if (!o.fit) fitG.style.display = 'none';
  o.container.appendChild(root);

  // Opacité de FreeCAD : 50 % au repos, pleine sous la souris.
  root.addEventListener('pointerover', () => { root.style.opacity = '1'; });
  root.addEventListener('pointerout', (e) => {
    if (!root.contains(e.relatedTarget as Node | null)) root.style.opacity = String(NAVCUBE_COLORS.inactiveOpacity);
  });

  let hover: string | null = null;
  function texts(): void {
    for (const [key, el, t] of titles) { t.textContent = labels[key]; el.setAttribute('aria-label', labels[key]); }
    // Taille des libellés comme FreeCAD : chacun remplit la largeur, puis on
    // rapproche les tailles (plus petite + 30 % de l'écart), à 90 %.
    const T = 256;
    const fits = faceLabels.map(({ key }) => fitSize(labels[key], T));
    const lo = Math.min(...fits), hi = lo + (Math.max(...fits) - lo) * 0.3;
    faceLabels.forEach(({ mesh, key }, i) => {
      mesh.material.map?.dispose();
      mesh.material.map = textTexture(labels[key], NAVCUBE_COLORS.emphase, T, Math.min(fits[i], hi) * 0.9);
      mesh.material.needsUpdate = true;
    });
    paint();
  }
  function paint(): void {
    for (const [id, m] of cells) {
      const on = id === hover;
      m.material.color.copy(on ? cHilite : cBase);
      m.material.opacity = on ? 1 : NAVCUBE_COLORS.baseAlpha;
    }
    draw();
  }

  // --- Dessin : la caméra du cube copie l'orientation de celle de la scène.
  function draw(): void {
    const cam = cubeCam();
    cam.quaternion.copy(active.quaternion);
    cam.position.set(0, 0, CUBE_CAMERA.dist).applyQuaternion(active.quaternion);
    cam.updateMatrixWorld(true);
    renderer.render(scene, cam);
  }
  const onControls = (): void => draw();
  controls.addEventListener('change', onControls);

  // --- Souris sur le cube : survol éclairé, clic sans glisser = vue de la zone.
  const ray = new THREE.Raycaster();
  const cellAt = (clientX: number, clientY: number): Cell | null => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1), cubeCam());
    const hit = ray.intersectObjects([...cells.values()], false)[0];
    return hit ? (hit.object.userData.cell as Cell) : null;
  };
  const press = { x: 0, y: 0, cell: null as Cell | null, id: -1 };
  const onMove = (e: PointerEvent): void => {
    if (press.id !== -1) return;
    const c = cellAt(e.clientX, e.clientY);
    const id = c ? cellId(c) : null;
    canvas.style.cursor = c ? 'pointer' : 'default';
    if (id !== hover) { hover = id; paint(); }
  };
  const onLeave = (): void => { if (hover) { hover = null; paint(); } };
  const onDown = (e: PointerEvent): void => {
    if (e.button !== 0) return;
    e.stopPropagation();
    press.x = e.clientX;
    press.y = e.clientY;
    press.cell = cellAt(e.clientX, e.clientY);
    press.id = e.pointerId;
    canvas.setPointerCapture(e.pointerId);
  };
  const onUp = (e: PointerEvent): void => {
    if (e.pointerId !== press.id) return;
    e.stopPropagation();
    press.id = -1;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    // Un glisser sur le cube ne fait rien (ni orbite, ni vue).
    if (Math.hypot(e.clientX - press.x, e.clientY - press.y) > 4) return;
    const c = cellAt(e.clientX, e.clientY);
    if (c && press.cell && cellId(c) === cellId(press.cell)) api.viewTo(c);
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // --- Animation : interpolation sphérique autour du point visé, à distance
  // constante. Rendu à chaque pas seulement (pas de boucle permanente).
  let anim: { q0: THREE.Quaternion; q1: THREE.Quaternion; goal: Pose; start: number; dist: number; timer: number } | null = null;
  const currentPose = (): Pose => quaternionPose(active.quaternion);

  /** Pose courante adoptée par l'orbite (Z en haut si elle est droite), sans saut. */
  function settle(): void {
    const p = currentPose();
    const dist = active.position.distanceTo(controls.target);
    const up = isUpright(p, 1e-3) ? Z_UP.clone() : p.up;
    if (up === p.up || !isPole(p.dir, 1e-8)) {
      setOrbitUp(controls, up);
    } else {
      const pl = placement({ dir: p.dir, up: new THREE.Vector3(p.up.x, p.up.y, 0).normalize() }, controls.target, dist);
      setOrbitUp(controls, pl.orbitUp);
      active.position.copy(pl.position);
    }
    controls.update();
  }

  function step(): void {
    if (!anim) return;
    const t = Math.min(1, (performance.now() - anim.start) / duration);
    if (t < 1) {
      const s = interpolate(anim.q0, anim.q1, t, controls.target, anim.dist);
      // Haut d'orbite = haut d'écran du pas : `lookAt` redonne exactement
      // l'orientation interpolée, même si l'hôte appelle `update()` entre-temps.
      setOrbitUp(controls, s.pose.up);
      active.position.copy(s.position);
      controls.update();
      onChange();
      anim.timer = window.setTimeout(step, 16);
      return;
    }
    const pl = placement(anim.goal, controls.target, anim.dist);
    anim = null;
    setOrbitUp(controls, pl.orbitUp);
    active.position.copy(pl.position);
    controls.update();
    onChange();
  }
  const onChange = (): void => { o.onChange(); draw(); };

  function stop(): void {
    if (!anim) return;
    clearTimeout(anim.timer);
    anim = null;
    settle();
    onChange();
  }
  // Un glisser dans la scène interrompt l'animation (la pose atteinte reste).
  const onStart = (): void => stop();
  controls.addEventListener('start', onStart);

  const api: NavCube = {
    element: root,
    camera: () => active,
    projection: () => (active === persp ? 'perspective' : 'orthographic'),
    setProjection(p) {
      if (p === api.projection()) return;
      stop();
      if (p === 'orthographic') {
        ortho ??= new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000);
        toOrthographic(persp, ortho, controls.target);
        active = ortho;
      } else {
        toPerspective(ortho!, persp, controls.target);
        active = persp;
      }
      controls.object = active;
      o.onCamera?.(active);
      controls.update();
      onChange();
    },
    viewTo(target) {
      const goal = Array.isArray(target) ? cellPose(target as Cell) : { dir: (target as Pose).dir.clone().normalize(), up: (target as Pose).up.clone().normalize() };
      if (anim) clearTimeout(anim.timer);
      const q0 = active.quaternion.clone();
      const q1 = placement(goal, controls.target, 1).quaternion;
      // Plus court chemin de l'interpolation.
      if (q0.dot(q1) < 0) q1.set(-q1.x, -q1.y, -q1.z, -q1.w);
      anim = { q0, q1, goal, start: performance.now(), dist: active.position.distanceTo(controls.target), timer: 0 };
      step();
    },
    arrow(a) {
      // Base : la vue visée si une animation est en cours (deux clics = 180° nets),
      // sinon la pose courante. L'animation part toujours de la pose courante.
      const base = anim ? anim.goal : currentPose();
      api.viewTo(arrowPose(base, a));
    },
    stop,
    animating: () => anim !== null,
    setLabels(l) {
      Object.assign(labels, l);
      texts();
    },
    update: draw,
    locate(c) {
      draw();
      const ctr = centers.get(cellId(c));
      if (!ctr) return null;
      const p = ctr.clone().project(cubeCam());
      const r = canvas.getBoundingClientRect();
      const x = r.left + ((p.x + 1) / 2) * r.width, y = r.top + ((1 - p.y) / 2) * r.height;
      const hit = cellAt(x, y);
      return hit && cellId(hit) === cellId(c) ? { x: Math.round(x), y: Math.round(y) } : null;
    },
    dispose() {
      stop();
      controls.removeEventListener('change', onControls);
      controls.removeEventListener('start', onStart);
      scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        for (const mat of mats) { (mat as THREE.MeshBasicMaterial).map?.dispose(); mat.dispose(); }
      });
      renderer.dispose();
      root.remove();
    },
  };
  texts();
  return api;
}

const FONT = (px: number): string => `${px}px Arial, Helvetica, sans-serif`;

/** Taille de police (px) qui fait tenir le texte dans un carré de `box` px. */
function fitSize(text: string, box: number): number {
  const g = document.createElement('canvas').getContext('2d')!;
  g.font = FONT(100);
  const m = g.measureText(text);
  const hgt = (m.actualBoundingBoxAscent || 72) + (m.actualBoundingBoxDescent || 0);
  return (100 * box) / Math.max(m.width, hgt, 1);
}

/** Texte centré (à l'encre près) sur fond transparent. */
function textTexture(text: string, color: string, box: number, px: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = box;
  const g = c.getContext('2d')!;
  g.font = FONT(px);
  const m = g.measureText(text);
  const asc = m.actualBoundingBoxAscent || px * 0.72, desc = m.actualBoundingBoxDescent || 0;
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.fillText(text, box / 2, box / 2 + (asc - desc) / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
