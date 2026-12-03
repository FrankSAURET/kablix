// Cube de navigation de la vue 3D, façon FreeCAD.
//
// MODULE AUTONOME, RECOPIÉ À L'IDENTIQUE dans Kablix (`src/webview/mecanique/navcube.mts`,
// même règle que `cinematique.mts`) : il n'importe QUE three. Ni kompix-core, ni
// état de la visionneuse, ni traduction, ni API VS Code — tout passe par
// `createNavCube(options)`. Une retouche se fait ici, puis se recopie.
//
// Repère : Z en haut (`camera.up = (0, 0, 1)`), AVANT = caméra côté −Y.
//
// Deux parties :
//  - calcul pur (poses, flèches, interpolation, projection), testable sous Node ;
//  - affichage (canevas WebGL à part, au-dessus de la scène), qui ne touche le DOM
//    que dans `createNavCube`.
//
// Choix :
//  - canevas propre au cube : ses événements n'atteignent jamais OrbitControls,
//    qui écoute le canevas de la scène ;
//  - pôles (vues HAUT et BAS) : `camera.up` reste Z, la caméra est décalée de
//    `POLE_EPS` rad vers le haut d'écran voulu (AVANT en bas en vue de dessus) ;
//    OrbitControls borne l'angle polaire à 1e-6 : rien ne saute au glisser suivant ;
//  - roulis (flèches courbes, ou flèche droite qui renverse la vue) : `camera.up`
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
 *  roulis dans le plan de l'écran. */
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
 *  (haut = aller voir le dessus) ; roulis gauche = l'image tourne dans le sens
 *  inverse des aiguilles d'une montre. */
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

// ---------------------------------------------------------------------------
// Affichage
// ---------------------------------------------------------------------------

export interface NavCubeLabels {
  top: string; bottom: string; front: string; rear: string; right: string; left: string;
  orthographic: string; perspective: string; fitAll: string; menu: string;
  rotateLeft: string; rotateRight: string; rotateUp: string; rotateDown: string;
  rollLeft: string; rollRight: string;
}

export const DEFAULT_LABELS: NavCubeLabels = {
  top: 'TOP', bottom: 'BOTTOM', front: 'FRONT', rear: 'REAR', right: 'RIGHT', left: 'LEFT',
  orthographic: 'Orthographic', perspective: 'Perspective', fitAll: 'Fit view', menu: 'View menu',
  rotateLeft: 'Rotate left', rotateRight: 'Rotate right', rotateUp: 'Rotate up', rotateDown: 'Rotate down',
  rollLeft: 'Roll counterclockwise', rollRight: 'Roll clockwise',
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
  /** Vue d'ensemble (entrée du menu). */
  fit?: () => void;
  labels?: Partial<NavCubeLabels>;
  /** Côté du cube en px CSS (80 par défaut ; flèches et menu en plus). */
  size?: number;
  /** Durée d'un changement de vue (ms, 300 par défaut). */
  duration?: number;
}

export interface NavCube {
  /** Bloc du cube (flèches et menu compris) : `hidden` pour le cacher. */
  readonly element: HTMLDivElement;
  camera(): THREE.PerspectiveCamera | THREE.OrthographicCamera;
  projection(): Projection;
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

/** Bord des zones (arêtes et coins), en fraction du demi-côté. */
const BORDER = 0.3;
const span = (v: number): [number, number] => (v < 0 ? [-1, -1 + BORDER] : v > 0 ? [1 - BORDER, 1] : [-1 + BORDER, 1 - BORDER]);
const cellId = (c: Cell): string => c.join(',');
const SVG_NS = 'http://www.w3.org/2000/svg';

/** Couleur CSS → THREE.Color (gère le #rrggbbaa des thèmes de VS Code). */
function cssColor(v: string, fallback: string): THREE.Color {
  let s = v.trim() || fallback;
  if (/^#[0-9a-f]{8}$/i.test(s)) s = s.slice(0, 7);
  else if (/^#[0-9a-f]{4}$/i.test(s)) s = s.slice(0, 4);
  try { return new THREE.Color().setStyle(s); } catch { return new THREE.Color(fallback); }
}

export function createNavCube(o: NavCubeOptions): NavCube {
  const size = o.size ?? 80;
  const duration = o.duration ?? 300;
  const margin = 20;
  const labels: NavCubeLabels = { ...DEFAULT_LABELS, ...o.labels };
  const controls = o.controls;
  const persp = o.camera;
  let ortho: THREE.OrthographicCamera | null = null;
  let active: THREE.PerspectiveCamera | THREE.OrthographicCamera = persp;

  // --- DOM : bloc en haut à droite, seuls ses éléments actifs prennent la souris.
  const root = document.createElement('div');
  root.className = 'navcube';
  Object.assign(root.style, {
    position: 'absolute', top: '6px', right: '6px', width: `${size + 2 * margin}px`, height: `${size + 2 * margin + 4}px`,
    pointerEvents: 'none', userSelect: 'none', zIndex: '2',
  });
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(size, size);
  const canvas = renderer.domElement;
  Object.assign(canvas.style, { position: 'absolute', left: `${margin}px`, top: `${margin}px`, pointerEvents: 'auto', touchAction: 'none', cursor: 'default' });
  canvas.dataset.navcube = 'cube';
  root.appendChild(canvas);

  // --- Scène du cube : 26 boîtes (faces, arêtes, coins), libellés, trièdre.
  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-2.2, 2.2, 2.2, -2.2, 0.1, 20);
  scene.add(new THREE.AmbientLight(0xffffff, 1.7));
  const light = new THREE.DirectionalLight(0xffffff, 1.3);
  light.position.set(0.3, 0.6, 1);
  cam.add(light);
  scene.add(cam);
  const cells = new Map<string, THREE.Mesh<THREE.BoxGeometry, THREE.MeshLambertMaterial>>();
  const lineMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.45 });
  for (const c of CELLS) {
    const [x0, x1] = span(c[0]), [y0, y1] = span(c[1]), [z0, z1] = span(c[2]);
    const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial());
    mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    mesh.userData.cell = c;
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), lineMat));
    scene.add(mesh);
    cells.set(cellId(c), mesh);
  }
  // Libellés : un plan par face, orienté comme le haut d'écran de sa vue.
  const FACES: [Cell, keyof NavCubeLabels][] = [[[0, 0, 1], 'top'], [[0, 0, -1], 'bottom'], [[0, -1, 0], 'front'], [[0, 1, 0], 'rear'], [[1, 0, 0], 'right'], [[-1, 0, 0], 'left']];
  const faceLabels: { mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>; key: keyof NavCubeLabels }[] = [];
  for (const [c, key] of FACES) {
    const p = cellPose(c);
    const n = new THREE.Vector3(...c);
    const r = new THREE.Vector3().crossVectors(p.dir, p.up);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2 - 2 * BORDER, 2 - 2 * BORDER), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
    mesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(r, p.up, n));
    mesh.position.copy(n).multiplyScalar(1.004);
    mesh.raycast = () => {};
    scene.add(mesh);
    faceLabels.push({ mesh, key });
  }
  // Trièdre X/Y/Z au coin (−, −, −), toujours visible (couleurs des poignées).
  const triad = new THREE.Group();
  const AXES: [THREE.Vector3, number, string][] = [[new THREE.Vector3(1, 0, 0), 0xe53935, 'X'], [new THREE.Vector3(0, 1, 0), 0x43a047, 'Y'], [new THREE.Vector3(0, 0, 1), 0x1e88e5, 'Z']];
  const origin = new THREE.Vector3(-1.12, -1.12, -1.12);
  for (const [axis, color, name] of AXES) {
    const tip = origin.clone().addScaledVector(axis, 2.3);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([origin, tip]), new THREE.LineBasicMaterial({ color, depthTest: false }));
    line.renderOrder = 10;
    triad.add(line);
    const tex = textTexture(name, `#${color.toString(16).padStart(6, '0')}`, 64, 'bold 48px sans-serif');
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
    sprite.scale.setScalar(0.45);
    sprite.position.copy(tip).addScaledVector(axis, 0.18);
    sprite.renderOrder = 11;
    triad.add(sprite);
  }
  scene.add(triad);

  // --- Flèches et menu (boutons DOM : un clic, sans conflit avec la scène).
  const button = (name: string, title: string, left: number, top: number, w: number, h: number, path: string): HTMLButtonElement => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = title;
    b.dataset.navcube = name;
    Object.assign(b.style, {
      position: 'absolute', left: `${left}px`, top: `${top}px`, width: `${w}px`, height: `${h}px`, padding: '0', margin: '0',
      border: 'none', background: 'transparent', color: 'var(--vscode-foreground, #888)', opacity: '0.55', cursor: 'pointer', pointerEvents: 'auto',
    });
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('width', String(w));
    svg.setAttribute('height', String(h));
    svg.style.display = 'block';
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', path);
    p.setAttribute('fill', 'currentColor');
    svg.appendChild(p);
    b.appendChild(svg);
    b.addEventListener('pointerenter', () => { b.style.opacity = '1'; });
    b.addEventListener('pointerleave', () => { b.style.opacity = '0.55'; });
    root.appendChild(b);
    return b;
  };
  const mid = margin + size / 2;
  const A = 16;
  const tri = { up: 'M8 3 L14 12 L2 12 Z', down: 'M8 13 L2 4 L14 4 Z', left: 'M3 8 L12 2 L12 14 Z', right: 'M13 8 L4 14 L4 2 Z' };
  // Flèches courbes : arc d'un quart de tour, pointe au bout.
  const rollL = 'M13 13 A8 8 0 0 0 5 5 L7 3 L1 2 L2 8 L4 6 A6.5 6.5 0 0 1 11.5 13 Z';
  const rollR = 'M3 13 A8 8 0 0 1 11 5 L9 3 L15 2 L14 8 L12 6 A6.5 6.5 0 0 0 4.5 13 Z';
  const arrows: [Arrow, HTMLButtonElement][] = [
    ['up', button('up', labels.rotateUp, mid - A / 2, 2, A, A, tri.up)],
    ['down', button('down', labels.rotateDown, mid - A / 2, margin + size + 2, A, A, tri.down)],
    ['left', button('left', labels.rotateLeft, 2, mid - A / 2, A, A, tri.left)],
    ['right', button('right', labels.rotateRight, margin + size + 2, mid - A / 2, A, A, tri.right)],
    ['rollLeft', button('rollLeft', labels.rollLeft, 2, 2, A, A, rollL)],
    ['rollRight', button('rollRight', labels.rollRight, margin + size + 2, 2, A, A, rollR)],
  ];
  for (const [a, b] of arrows) b.addEventListener('click', () => api.arrow(a));
  const menuButton = button('menu', labels.menu, margin + size + 2, margin + size + 2, A, A, 'M2 4 H14 V6 H2 Z M2 7 H14 V9 H2 Z M2 10 H14 V12 H2 Z');

  const menu = document.createElement('div');
  menu.dataset.navcube = 'menu-list';
  menu.hidden = true;
  Object.assign(menu.style, {
    position: 'absolute', right: '0', top: `${size + 2 * margin + 6}px`, minWidth: '150px', padding: '4px 0', pointerEvents: 'auto',
    background: 'var(--vscode-menu-background, #252526)', color: 'var(--vscode-menu-foreground, #ccc)',
    border: '1px solid var(--vscode-menu-border, var(--vscode-panel-border, #454545))', borderRadius: '4px', boxShadow: '0 2px 8px rgba(0,0,0,.35)',
  });
  const item = (name: string, run: () => void): HTMLButtonElement => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.navcube = name;
    Object.assign(b.style, {
      display: 'block', width: '100%', textAlign: 'left', padding: '3px 10px', margin: '0', border: 'none', borderRadius: '0',
      background: 'transparent', color: 'inherit', font: 'inherit', cursor: 'pointer', whiteSpace: 'nowrap',
    });
    b.addEventListener('pointerenter', () => { b.style.background = 'var(--vscode-menu-selectionBackground, #04395e)'; b.style.color = 'var(--vscode-menu-selectionForeground, #fff)'; });
    b.addEventListener('pointerleave', () => { b.style.background = 'transparent'; b.style.color = 'inherit'; });
    b.addEventListener('click', () => { menu.hidden = true; run(); });
    menu.appendChild(b);
    return b;
  };
  const itemOrtho = item('orthographic', () => api.setProjection('orthographic'));
  const itemPersp = item('perspective', () => api.setProjection('perspective'));
  const sep = document.createElement('div');
  Object.assign(sep.style, { height: '1px', margin: '4px 0', background: 'var(--vscode-menu-separatorBackground, #454545)' });
  menu.appendChild(sep);
  const itemFit = item('fit', () => { api.stop(); o.fit?.(); });
  itemFit.hidden = !o.fit;
  root.appendChild(menu);
  menuButton.addEventListener('click', () => { menu.hidden = !menu.hidden; fillMenu(); });
  // Un clic ailleurs referme le menu.
  const outside = (e: PointerEvent): void => {
    if (!menu.hidden && !menu.contains(e.target as Node) && e.target !== menuButton && !menuButton.contains(e.target as Node)) menu.hidden = true;
  };
  document.addEventListener('pointerdown', outside, true);
  function fillMenu(): void {
    const mark = (on: boolean, text: string): string => `${on ? '✓' : ' '} ${text}`;
    itemOrtho.textContent = mark(active !== persp, labels.orthographic);
    itemPersp.textContent = mark(active === persp, labels.perspective);
    itemFit.textContent = `  ${labels.fitAll}`;
    menuButton.title = labels.menu;
    for (const [a, b] of arrows) b.title = labels[a === 'up' ? 'rotateUp' : a === 'down' ? 'rotateDown' : a === 'left' ? 'rotateLeft' : a === 'right' ? 'rotateRight' : a];
  }
  fillMenu();
  o.container.appendChild(root);

  // --- Couleurs du thème (VS Code : variables --vscode-*, classe du body).
  let hover: string | null = null;
  const colors = { face: new THREE.Color(), edge: new THREE.Color(), corner: new THREE.Color(), hover: new THREE.Color(), text: '#ccc' };
  function theme(): void {
    const cs = getComputedStyle(document.body);
    const fg = cssColor(cs.getPropertyValue('--vscode-foreground'), '#cccccc');
    const bg = cssColor(cs.getPropertyValue('--vscode-editorWidget-background'), '#d4d4d4');
    colors.face.copy(bg).lerp(fg, 0.08);
    colors.edge.copy(bg).lerp(fg, 0.22);
    colors.corner.copy(bg).lerp(fg, 0.32);
    colors.hover.copy(cssColor(cs.getPropertyValue('--vscode-focusBorder'), '#007fd4'));
    colors.text = `#${fg.getHexString()}`;
    lineMat.color.copy(fg);
    for (const { mesh, key } of faceLabels) {
      mesh.material.map?.dispose();
      mesh.material.map = textTexture(labels[key], colors.text, 256, 'bold 64px sans-serif');
      mesh.material.needsUpdate = true;
    }
    paint();
  }
  function paint(): void {
    for (const [id, m] of cells) {
      const k = cellKind(m.userData.cell as Cell);
      m.material.color.copy(id === hover ? colors.hover : k === 'face' ? colors.face : k === 'edge' ? colors.edge : colors.corner);
    }
    draw();
  }
  const themeWatch = new MutationObserver(theme);
  themeWatch.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // --- Dessin : la caméra du cube copie l'orientation de celle de la scène.
  function draw(): void {
    cam.quaternion.copy(active.quaternion);
    cam.position.set(0, 0, 6).applyQuaternion(active.quaternion);
    cam.updateMatrixWorld(true);
    renderer.render(scene, cam);
  }
  const onControls = (): void => draw();
  controls.addEventListener('change', onControls);

  // --- Souris sur le cube : survol éclairé, clic sans glisser = vue de la zone.
  const ray = new THREE.Raycaster();
  const cellAt = (clientX: number, clientY: number): Cell | null => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1), cam);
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
      fillMenu();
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
      fillMenu();
      theme();
    },
    update: draw,
    locate(c) {
      draw();
      const m = cells.get(cellId(c));
      if (!m) return null;
      const p = m.position.clone().project(cam);
      const r = canvas.getBoundingClientRect();
      const x = r.left + ((p.x + 1) / 2) * r.width, y = r.top + ((1 - p.y) / 2) * r.height;
      const hit = cellAt(x, y);
      return hit && cellId(hit) === cellId(c) ? { x: Math.round(x), y: Math.round(y) } : null;
    },
    dispose() {
      stop();
      controls.removeEventListener('change', onControls);
      controls.removeEventListener('start', onStart);
      document.removeEventListener('pointerdown', outside, true);
      themeWatch.disconnect();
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
  theme();
  return api;
}

/** Texte centré sur fond transparent, réduit pour tenir dans la largeur. */
function textTexture(text: string, color: string, px: number, font: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = px;
  const g = c.getContext('2d')!;
  g.font = font;
  const w = g.measureText(text).width;
  const max = px * 0.86;
  if (w > max) g.font = font.replace(/(\d+)px/, (_, n) => `${Math.floor(Number(n) * max / w)}px`);
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, px / 2, px / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
