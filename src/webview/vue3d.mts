// Vue 3D du montage (piste 11, lot D6c) : paquet À PART, `dist/vue3d.js`.
//
// three.js pèse ~600 Ko : il n'entre pas dans `dist/webview.js`. La page le
// charge au premier clic sur « Vue 3D » (balise <script> à nonce) ; ce paquet
// range alors `ouvrir` dans `globalThis.KablixVue3D`.
//
// Le montage à la pose du document, caméra orbitale (glisser = tourner, clic
// droit = déplacer, molette = zoom), rôle et repère dans une bulle au survol,
// pièces en défaut en rouge. Rendu à la demande (au geste, au
// redimensionnement, à chaque image de simulation) : aucune boucle
// d'animation propre. Pendant une simulation (lot D6d), `simuler` pose les
// pièces d'après les servos et moteurs (`pilotage.mts`) ; `arreter` les
// ramène à la pose du document. Chaque image rend ce que les capteurs lisent
// dans la scène (lot D7a : écart des capteurs Hall à l'aimant le plus proche ;
// lot D7b : rayon des télémètres jusqu'au premier obstacle).
//
// Cube de navigation façon FreeCAD en haut à droite (`mecanique/navcube.mts`,
// copie de Kompix Editor) : vues de face/arête/coin, flèches et bouton
// cible (vue d'ensemble). Il peut changer la caméra
// active : `actif` est relu par le rendu, le survol et le redimensionnement.

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { bulleDePiece, vue3D, type DonneesVue3D, type TextesBulle } from './mecanique/vue3d-donnees.mjs';
import { construireScene, matricePiece, type ObjetPiece, type SceneMontage } from './mecanique/scene3d.mjs';
import { axesDuModele, montageCinematique } from './mecanique/volumes.mjs';
import { Pilotage, type EtatSimulation, type ImagePilotee, type PiecePilotee } from './mecanique/pilotage.mjs';
import { lireCapteurs, piecesCapteurs, rayonLocal, type AxeLocal, type LecturesCapteurs } from './mecanique/capteurs.mjs';
import { ANGLE_CONTACT_FDC, angleLevier, boiteBalayee, convexeDe, type Convexe } from './mecanique/levier.mjs';
import { lumieresDuMontage } from './mecanique/halo3d.mjs';
import {
  createNavCube, dragOrbit, orthoHalfHeight, setOrbitUp, setOrthoAspect, setOrthoFrustum, Z_UP,
  type NavCube, type NavCubeLabels,
} from './mecanique/navcube.mjs';

/** Défauts qui rendent une pièce inerte (lot D5) : son rôle est ignoré. */
const INERTE = new Set(['role-inconnu', 'role-sans-repere', 'role-doublon', 'role-type', 'role-repere-absent', 'ref-absente']);

export interface TextesVue extends TextesBulle {
  /** Message quand WebGL manque. */
  sansWebgl: string;
  /** Liaison arrêtée à une borne (suivi de l'id de la liaison). */
  butee: string;
  /** Liaison dont le composant n'est pas simulé (suivi de l'id). */
  sansSource: string;
  /** Encart en simulation quand rien ne cloche (recette A5.3 : sans lui, pas d'encart du tout). */
  sansDefaut?: string;
  /** Libellés du cube de navigation (anglais par défaut). */
  cube?: Partial<NavCubeLabels>;
}

export interface VueOuverte {
  fermer(): void;
  /** Pour les bancs : état lisible sans WebGL interne. */
  etat(): { pieces: number; enDefaut: string[]; camera: [number, number, number]; cible: [number, number, number]; projection: 'perspective' | 'orthographic' };
  /** Pour les bancs : cube de navigation (null sans WebGL). */
  cube(): NavCube | null;
  /** Pour les bancs : pièce sous un point de la page (coordonnées client), ou null. */
  pieceSous(x: number, y: number): string | null;
  /** Une image de simulation : `dt` secondes depuis la précédente ; rend les lectures des capteurs. */
  simuler(etat: EtatSimulation, dt: number): LecturesCapteurs;
  /** Fin de simulation : retour à la pose du document. */
  arreter(): void;
  /** Pour les bancs : position monde d'une pièce et lignes d'état affichées. */
  pose(id: string): [number, number, number] | null;
  /** Pour les bancs : centre monde du palonnier d'une pièce `servo:`, ou null. */
  palonnier(id: string): [number, number, number] | null;
  /** Pour les bancs : bascule du levier d'une pièce `fdc:` (degrés) et centre
   *  monde de son galet, ou null sans levier articulé. */
  levier(id: string): { angle: number; galet: [number, number, number] } | null;
  lignesEtat(): string[];
  /** Pour les bancs : points lumineux (LED), allumés et halos visibles. */
  lumieres(): { points: number; allumes: number; halos: number };
  /** Point de vue du moment, à rendre à `ouvrir` quand la scène se reconstruit. */
  cadrage(): Cadrage;
}

/** Point de vue : position de la caméra, point visé, haut de l'orbite. */
export interface Cadrage {
  camera: [number, number, number];
  cible: [number, number, number];
  haut: [number, number, number];
}

/** Réglages des bancs (`verify-halo3d.mjs --mesure`) : `halo` = false, matière seule.
 *  `cadrage` : point de vue repris d'une vue précédente (pièce déplacée sur la feuille). */
export interface OptionsVue {
  halo?: boolean;
  cadrage?: Cadrage;
}

/** Ouvre la vue dans `conteneur` (vidé). Rend une poignée pour la fermer. */
export async function ouvrir(conteneur: HTMLElement, donnees: DonneesVue3D, textes: TextesVue, options: OptionsVue = {}): Promise<VueOuverte> {
  conteneur.replaceChildren();
  const vue = vue3D(donnees);
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  } catch {
    const p = document.createElement('p');
    p.className = 'vue3d__message';
    p.textContent = textes.sansWebgl;
    conteneur.append(p);
    return {
      fermer: () => conteneur.replaceChildren(),
      etat: () => ({ pieces: 0, enDefaut: [], camera: [0, 0, 0], cible: [0, 0, 0], projection: 'perspective' }),
      cube: () => null,
      pieceSous: () => null,
      simuler: () => ({ hall: {}, ultrason: {}, fdc: {} }),
      arreter: () => undefined,
      pose: () => null,
      palonnier: () => null,
      levier: () => null,
      lignesEtat: () => [],
      lumieres: () => ({ points: 0, allumes: 0, halos: 0 }),
      cadrage: () => options.cadrage ?? { camera: [0, 0, 0], cible: [0, 0, 0], haut: [0, 0, 1] },
    };
  }
  renderer.setPixelRatio(window.devicePixelRatio || 1);
  renderer.domElement.className = 'vue3d__canvas';
  conteneur.append(renderer.domElement);

  const bulle = document.createElement('div');
  bulle.className = 'vue3d__bulle';
  bulle.hidden = true;
  conteneur.append(bulle);

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 1.6));
  const soleil = new THREE.DirectionalLight(0xffffff, 1.8);
  soleil.position.set(1, -1.5, 2);
  scene.add(soleil);

  const montage: SceneMontage = await construireScene(vue);
  scene.add(montage.racine);

  // Cadrage : boîte du montage, sol sous elle, caméra en trois quarts avant.
  const boite = new THREE.Box3().setFromObject(montage.racine);
  if (boite.isEmpty()) boite.set(new THREE.Vector3(-50, -50, 0), new THREE.Vector3(50, 50, 50));
  const centre = boite.getCenter(new THREE.Vector3());
  const rayon = Math.max(boite.getSize(new THREE.Vector3()).length() / 2, 10);
  const pas = 10 ** Math.floor(Math.log10(rayon / 2));
  const cote = Math.ceil((rayon * 4) / pas) * pas;
  const grille = new THREE.GridHelper(cote, Math.round(cote / pas), 0x888888, 0x555555);
  grille.rotateX(Math.PI / 2); // GridHelper est en XZ ; le sol de Kablix est XY (Z en haut)
  grille.position.set(centre.x, centre.y, boite.min.z);
  (grille.material as THREE.Material).transparent = true;
  (grille.material as THREE.Material).opacity = 0.45;
  scene.add(grille);

  const camera = new THREE.PerspectiveCamera(40, 1, rayon / 100, rayon * 100);
  camera.up.set(0, 0, 1);
  const recul = rayon / Math.sin(THREE.MathUtils.degToRad(20)) * 1.1;
  const visee = new THREE.Vector3(0.55, -0.75, 0.45).normalize();
  camera.position.copy(centre).addScaledVector(visee, recul);
  const controles = new OrbitControls(camera, renderer.domElement);
  controles.target.copy(centre);
  if (options.cadrage) {
    // Scène reconstruite (pièce déplacée sur la feuille) : on garde le point de vue.
    const { camera: c, cible: v, haut: h } = options.cadrage;
    setOrbitUp(controles, new THREE.Vector3(h[0], h[1], h[2]));
    camera.position.set(c[0], c[1], c[2]);
    controles.target.set(v[0], v[1], v[2]);
  }
  controles.update();

  // Caméra active : la perspective, ou l'orthographique créée par le cube.
  let actif: THREE.PerspectiveCamera | THREE.OrthographicCamera = camera;
  const rendre = (): void => renderer.render(scene, actif);
  controles.addEventListener('change', rendre);

  // Glisser gauche = rotation libre, tour complet par les pôles (comme Kompix
  // Editor v2026.10.0.131) : OrbitControls bute aux pôles, il garde molette,
  // glisser droit ou milieu et Ctrl/Maj + glisser gauche (déplacement).
  controles.enableRotate = false;
  {
    const glisse = { id: -1, x: 0, y: 0 };
    const el = renderer.domElement;
    const bouge = (e: PointerEvent): void => {
      if (e.pointerId !== glisse.id) return;
      const dx = e.clientX - glisse.x, dy = e.clientY - glisse.y;
      glisse.x = e.clientX;
      glisse.y = e.clientY;
      if (!controles.enabled || (!dx && !dy)) return;
      const cam = controles.object;
      const r = dragOrbit(cam, controles.target, dx, dy, el.clientHeight, controles.rotateSpeed);
      cam.position.copy(r.position);
      cam.quaternion.copy(r.quaternion);
      if (!r.up.equals(cam.up)) setOrbitUp(controles, r.up);
      cam.updateMatrixWorld();
      controles.dispatchEvent({ type: 'change' });
    };
    const lache = (e: PointerEvent): void => {
      if (e.pointerId !== glisse.id) return;
      glisse.id = -1;
      document.removeEventListener('pointermove', bouge);
      document.removeEventListener('pointerup', lache);
      controles.dispatchEvent({ type: 'end' });
    };
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.pointerType === 'touch' || e.ctrlKey || e.metaKey || e.shiftKey || !controles.enabled || glisse.id !== -1) return;
      glisse.id = e.pointerId;
      glisse.x = e.clientX;
      glisse.y = e.clientY;
      document.addEventListener('pointermove', bouge);
      document.addEventListener('pointerup', lache);
      // Comme OrbitControls : un glisser interrompt l'animation du cube.
      controles.dispatchEvent({ type: 'start' });
    });
  }

  // Vue d'ensemble (bouton cible du cube) : cadrage d'ouverture, Z de nouveau en haut.
  const vueEnsemble = (): void => {
    setOrbitUp(controles, Z_UP);
    controles.target.copy(centre);
    actif.position.copy(centre).addScaledVector(visee, recul);
    if (actif instanceof THREE.OrthographicCamera) {
      actif.zoom = 1;
      setOrthoFrustum(actif, orthoHalfHeight(camera.fov, recul), camera.aspect);
    }
    controles.update();
    rendre();
  };

  // Cube de navigation : un second contexte WebGL ; s'il est refusé, la vue
  // reste utilisable sans lui.
  let cube: NavCube | null = null;
  try {
    cube = createNavCube({
      container: conteneur,
      controls: controles,
      camera,
      onChange: rendre,
      onCamera: (c) => { actif = c; },
      fit: vueEnsemble,
      ...(textes.cube ? { labels: textes.cube } : {}),
    });
  } catch (e) {
    console.warn('Vue 3D : cube de navigation indisponible', e);
  }

  const taille = (): void => {
    const w = Math.max(conteneur.clientWidth, 1);
    const h = Math.max(conteneur.clientHeight, 1);
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    // Les deux caméras suivent : la bascule part de l'aspect de la perspective.
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (actif instanceof THREE.OrthographicCamera) setOrthoAspect(actif, w / h);
    rendre();
  };
  const observateur = new ResizeObserver(taille);
  observateur.observe(conteneur);
  taille();

  // Survol : pièce touchée par le rayon, bulle près du pointeur.
  const rayonSouris = new THREE.Raycaster();
  const parId = new Map(vue.pieces.map((p) => [p.id, p]));
  const pieceSous = (x: number, y: number): string | null => {
    const r = renderer.domElement.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return null;
    const ndc = new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    rayonSouris.setFromCamera(ndc, actif);
    const touche = rayonSouris.intersectObjects(montage.objets, false)[0];
    return (touche?.object.userData as { piece?: string } | undefined)?.piece ?? null;
  };
  const survol = (e: PointerEvent): void => {
    if (e.buttons) {
      bulle.hidden = true; // pendant une orbite, la bulle gênerait
      return;
    }
    const id = pieceSous(e.clientX, e.clientY);
    const p = id ? parId.get(id) : undefined;
    if (!p) {
      bulle.hidden = true;
      delete bulle.dataset.piece;
      return;
    }
    bulle.replaceChildren(...bulleDePiece(p, textes).map((l, i) => {
      const d = document.createElement('div');
      d.textContent = l;
      if (i === 0) d.className = 'vue3d__bulle-titre';
      else if (l.startsWith('⚠')) d.className = 'vue3d__bulle-defaut';
      return d;
    }));
    bulle.dataset.piece = p.id;
    const r = conteneur.getBoundingClientRect();
    bulle.style.left = `${e.clientX - r.left + 14}px`;
    bulle.style.top = `${e.clientY - r.top + 14}px`;
    bulle.hidden = false;
  };
  const quitter = (): void => {
    bulle.hidden = true;
  };
  renderer.domElement.addEventListener('pointermove', survol);
  renderer.domElement.addEventListener('pointerleave', quitter);

  // Pilotage par la simulation : arbre du solveur, rôles des pièces.
  const etatSim = document.createElement('div');
  etatSim.className = 'vue3d__etat';
  etatSim.hidden = true;
  conteneur.append(etatSim);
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
    const s = parId.get(u.piece)?.source;
    const axe = s && (s.de === 'paquet' || s.de === 'integre') ? axesDuModele(s.model).faisceau : undefined;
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
  interface Levier {
    volumes: Convexe[];
    axe: AxeLocal | undefined;
    /** Boîte balayée, repère de la pièce : écarte d'emblée les pièces lointaines. */
    zone: THREE.Box3;
    maillages: { m: ObjetPiece; base: THREE.Matrix4 }[];
    angle: number;
  }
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
    const s = parId.get(f.piece)?.source;
    const axe = s && (s.de === 'paquet' || s.de === 'integre') ? axesDuModele(s.model).levier : undefined;
    const z = boiteBalayee(volumes, axe);
    leviers.set(f.piece, {
      volumes, axe, angle: 0,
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
  };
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
  const parIdVue = new Map(vue.pieces.map((p) => [p.id, p]));
  // Palonnier des servos (recette A5.1) : sous-pièces `palonnier*` du paquet,
  // tournées autour de l'axe `horn` du modèle, repère du composant.
  const palonniers = new Map<string, { centre: THREE.Vector3; axe: THREE.Vector3; maillages: { m: THREE.Mesh; base: THREE.Matrix4 }[] }>();
  for (const p of pilotables) {
    if (p.role?.nom !== 'servo' || p.inerte) continue;
    const s = parId.get(p.id)?.source;
    const horn = s && (s.de === 'paquet' || s.de === 'integre') ? axesDuModele(s.model).horn : undefined;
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
  // LED du schéma posées dans le montage (repère `ref`) : matière qui
  // s'éclaire et halo face à la caméra (`halo3d.mts`).
  const reperesLed = new Map<string, string>();
  for (const p of vue.pieces) if (p.repere && !montage.enDefaut.has(p.id)) reperesLed.set(p.id, p.repere);
  const lumieres = lumieresDuMontage(montage.pieces, montage.objets, reperesLed, options.halo !== false);
  const rotPalonnier = new THREE.Matrix4();
  const versCentre = new THREE.Matrix4();
  // Défauts connus dès l'ouverture (cadres rouges) : dits par l'encart, en
  // simulation comme à l'arrêt (recette A5.1 : cadre rouge et « aucun défaut »).
  const codesFixes = new Set([...vue.generaux, ...vue.pieces.flatMap((p) => p.defauts)]);
  const lignesFixes = [
    ...vue.pieces.flatMap((p) => p.defauts.map((c) => `⚠ ${textes.defauts[c] ?? c} (${p.nom ?? p.id})`)),
    ...vue.generaux.map((c) => `⚠ ${textes.defauts[c] ?? c}`),
  ];
  let lignes: string[] = [];
  const montrerEtat = (enCours: boolean): void => {
    // En simulation, l'encart reste visible : défauts s'il y en a, sinon « aucun défaut ».
    const sain = enCours && lignes.length === 0;
    const affichees = sain ? [textes.sansDefaut ?? 'Simulation running: no issue'] : lignes;
    const texte = affichees.join('|');
    if (etatSim.dataset.texte === texte) return;
    etatSim.dataset.texte = texte;
    etatSim.replaceChildren(...affichees.map((l) => {
      const d = document.createElement('div');
      d.textContent = l;
      return d;
    }));
    etatSim.hidden = affichees.length === 0;
    etatSim.classList.toggle('vue3d__etat--sain', sain);
  };
  lignes = [...lignesFixes];
  montrerEtat(false);
  const appliquer = (image: ImagePilotee, enCours: boolean, etat?: EtatSimulation, rendreApres = true): void => {
    lumieres.appliquer(enCours ? etat?.lumieres : undefined);
    for (const [id, pose] of Object.entries(image.solution.poses)) {
      const g = montage.pieces.get(id);
      const p = parIdVue.get(id);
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
    // Cadres rouges : ils suivent leur pièce.
    for (const id of montage.enDefaut) {
      const aide = montage.racine.getObjectByName(`defaut:${id}`) as THREE.Box3Helper | undefined;
      const g = montage.pieces.get(id);
      if (aide && g) aide.box.setFromObject(g);
    }
    lignes = enCours
      ? [
          ...Object.keys(image.saturees).map((l) => `${textes.butee} : ${l}`),
          ...lignesFixes,
          ...image.problemes.filter((pb) => !codesFixes.has(pb.code)).map((pb) => `⚠ ${textes.defauts[pb.code] ?? pb.code}${pb.target ? ` (${pb.target})` : ''}`),
          ...image.sansSource.map((l) => `${textes.sansSource} : ${l}`),
        ]
      : [...lignesFixes];
    montrerEtat(enCours);
    if (rendreApres) rendre();
  };

  return {
    fermer() {
      observateur.disconnect();
      renderer.domElement.removeEventListener('pointermove', survol);
      renderer.domElement.removeEventListener('pointerleave', quitter);
      cube?.dispose();
      controles.dispose();
      lumieres.dispose();
      montage.dispose();
      grille.geometry.dispose();
      (grille.material as THREE.Material).dispose();
      renderer.dispose();
      conteneur.replaceChildren();
    },
    etat: () => ({
      pieces: montage.pieces.size,
      enDefaut: [...montage.enDefaut],
      camera: [actif.position.x, actif.position.y, actif.position.z],
      cible: [controles.target.x, controles.target.y, controles.target.z],
      projection: actif === camera ? 'perspective' : 'orthographic',
    }),
    cube: () => cube,
    pieceSous,
    simuler: (etat, dt) => {
      appliquer(pilotage.pas(etat, dt), true, etat, false);
      const lectures = lireCapteurs(capteurs, boiteDe, lancer, toucher);
      if (leviers.size) montage.racine.updateMatrixWorld(true);
      rendre();
      return lectures;
    },
    arreter: () => appliquer(pilotage.remettre(), false),
    pose: (id) => {
      const g = montage.pieces.get(id);
      if (!g) return null;
      const v = new THREE.Vector3().setFromMatrixPosition(g.matrixWorld);
      return [v.x, v.y, v.z];
    },
    palonnier: (id) => {
      const pal = palonniers.get(id);
      if (!pal) return null;
      const b = new THREE.Box3();
      for (const { m } of pal.maillages) b.expandByObject(m);
      const c = b.getCenter(new THREE.Vector3());
      return [c.x, c.y, c.z];
    },
    levier: (id) => {
      const b = leviers.get(id);
      if (!b?.axe) return null;
      const g = new THREE.Box3();
      for (const { m } of b.maillages) if (/galet/i.test(m.userData.sous ?? '')) g.expandByObject(m);
      if (g.isEmpty()) for (const { m } of b.maillages) g.expandByObject(m);
      const c = g.getCenter(new THREE.Vector3());
      return { angle: b.angle, galet: [c.x, c.y, c.z] };
    },
    lignesEtat: () => [...lignes],
    lumieres: () => lumieres.etat(),
    cadrage: () => ({
      camera: [actif.position.x, actif.position.y, actif.position.z],
      cible: [controles.target.x, controles.target.y, controles.target.z],
      haut: [actif.up.x, actif.up.y, actif.up.z],
    }),
  };
}

(globalThis as { KablixVue3D?: unknown }).KablixVue3D = { ouvrir };
