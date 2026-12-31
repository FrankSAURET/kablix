// Levier d'un fin de course POUSSÉ par les pièces du montage (P29.4, recette A10.7d).
//
// Module pur (ni DOM, ni three.js). Tout se calcule dans le repère de la pièce
// `fdc:`, en mm : le levier et son galet y sont des volumes convexes, les
// autres pièces des listes de triangles. L'angle du levier est le plus petit
// (de 0 à la butée) pour lequel plus rien n'entre dans le levier ni le galet :
// un bras qui arrive l'enfonce donc peu à peu, et le galet reste contre lui.
//
// Un convexe est l'intersection de demi-espaces ; un triangle y entre s'il en
// reste un morceau une fois découpé par chacun d'eux. Boîtes englobantes
// écartées : celle d'un bras en biais déborde largement du bras.

import type { AxeLocal, Point3 } from './capteurs.mjs';

/** Butée du levier (degrés) : le galet du paquet `fin-de-course` touche le boîtier. */
export const BUTEE_LEVIER_FDC = 6.5;
/** Angle (degrés) où le contact électrique bascule, environ 1 mm de course du
 *  galet : choix sans Frank. */
export const ANGLE_CONTACT_FDC = 3;

/** Pénétration tolérée (mm) : deux surfaces l'une contre l'autre ne se gênent pas. */
const TOLERANCE = 0.02;
/** Pas de recherche de l'angle (degrés), affiné ensuite par dichotomie. */
const PAS = 0.25;
/** Au-delà, un maillage de levier est réduit à sa boîte (calcul en n²). */
const TRIANGLES_MAX = 2000;

/** Demi-espace : n·p ≤ d, n unitaire sortante. */
type Plan = [number, number, number, number];
export interface Convexe {
  plans: Plan[];
  centre: Point3;
  min: Point3;
  max: Point3;
}
/** Triangles à la suite : 9 nombres chacun. */
export type Triangles = ArrayLike<number>;

const bornes = (t: Triangles): { min: Point3; max: Point3 } => {
  const min: Point3 = [Infinity, Infinity, Infinity], max: Point3 = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < t.length; i++) {
    const k = i % 3;
    if (t[i] < min[k]) min[k] = t[i];
    if (t[i] > max[k]) max[k] = t[i];
  }
  return { min, max };
};

/** Enveloppe d'un maillage : ses faces d'appui (tout le volume derrière elles) et sa boîte. */
export function convexeDe(t: Triangles): Convexe | null {
  if (t.length < 9) return null;
  const { min, max } = bornes(t);
  const plans: Plan[] = [
    [1, 0, 0, max[0]], [-1, 0, 0, -min[0]], [0, 1, 0, max[1]],
    [0, -1, 0, -min[1]], [0, 0, 1, max[2]], [0, 0, -1, -min[2]],
  ];
  const vus = new Set(plans.map((p) => p.map((v) => v.toFixed(3)).join()));
  for (let i = 0; i + 8 < t.length && t.length <= TRIANGLES_MAX * 9; i += 9) {
    const ux = t[i + 3] - t[i], uy = t[i + 4] - t[i + 1], uz = t[i + 5] - t[i + 2];
    const vx = t[i + 6] - t[i], vy = t[i + 7] - t[i + 1], vz = t[i + 8] - t[i + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz);
    if (l < 1e-9) continue;
    const n: Plan = [nx / l, ny / l, nz / l, 0];
    n[3] = n[0] * t[i] + n[1] * t[i + 1] + n[2] * t[i + 2];
    const cle = n.map((v) => (v + 0).toFixed(3)).join();
    if (vus.has(cle)) continue;
    vus.add(cle);
    let appui = true;
    for (let j = 0; appui && j < t.length; j += 3) appui = n[0] * t[j] + n[1] * t[j + 1] + n[2] * t[j + 2] <= n[3] + 1e-3;
    if (appui) plans.push(n);
  }
  return { plans, min, max, centre: [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2] };
}

/** Point tourné de `deg` autour de l'axe du levier (`inverse` = autre sens). */
export function tournerAutour(p: Point3, axe: AxeLocal, deg: number): Point3 {
  const a = (deg * Math.PI / 180) * (axe.inverse ? -1 : 1);
  const c = Math.cos(a), s = Math.sin(a);
  const x = p[0] - axe.x, y = p[1] - axe.y, z = p[2] - axe.z;
  const d = axe.dir ?? 'y';
  const r: Point3 = d === 'x' ? [x, c * y - s * z, s * y + c * z] : d === 'z' ? [c * x - s * y, s * x + c * y, z] : [c * x + s * z, y, c * z - s * x];
  return [r[0] + axe.x, r[1] + axe.y, r[2] + axe.z];
}

/** Sens où s'enfonce un poussoir : l'axe du boîtier (X, Y ou Z) le plus proche
 *  du mouvement que le levier lui imprime, à l'endroit où il se trouve. */
export function sensPoussoir(centre: Point3, axe: AxeLocal): Point3 {
  const q = tournerAutour(centre, axe, 1);
  const d = [0, 1, 2].map((k) => q[k] - centre[k]);
  const k = [0, 1, 2].reduce((m, i) => (Math.abs(d[i]) > Math.abs(d[m]) ? i : m), 0);
  const r: Point3 = [0, 0, 0];
  r[k] = d[k] < 0 ? -1 : 1;
  return r;
}

/**
 * Course (mm) dont le poussoir s'enfonce suivant `sens` pour rester sous le
 * levier tourné de `deg` (P30.18) : chaque sommet descend jusqu'à la face de
 * sortie du levier. Bornée à la longueur du poussoir. Vaut aussi au repos,
 * où le dessin du paquet peut mordre un peu dans le levier.
 */
export function coursePoussoir(sommets: Triangles, levier: readonly Convexe[], axe: AxeLocal, deg: number, sens: Point3): number {
  let course = 0, long0 = Infinity, long1 = -Infinity;
  for (let i = 0; i + 2 < sommets.length; i += 3) {
    const s: Point3 = [sommets[i], sommets[i + 1], sommets[i + 2]];
    const h = s[0] * sens[0] + s[1] * sens[1] + s[2] * sens[2];
    long0 = Math.min(long0, h);
    long1 = Math.max(long1, h);
    // Droite du sommet dans le repère du levier au repos.
    const p = tournerAutour(s, axe, -deg);
    const f = tournerAutour([s[0] + sens[0], s[1] + sens[1], s[2] + sens[2]], axe, -deg);
    const u: Point3 = [f[0] - p[0], f[1] - p[1], f[2] - p[2]];
    for (const c of levier) {
      let entree = -Infinity, sortie = Infinity;
      for (const [a, b, g, d] of c.plans) {
        const reste = d - (a * p[0] + b * p[1] + g * p[2]);
        const v = a * u[0] + b * u[1] + g * u[2];
        if (Math.abs(v) < 1e-9) {
          if (reste <= 0) sortie = -Infinity; // droite parallèle, hors du levier
        } else if (v > 0) sortie = Math.min(sortie, reste / v);
        else entree = Math.max(entree, reste / v);
      }
      if (entree < sortie) course = Math.max(course, sortie);
    }
  }
  return Math.min(course, Math.max(long1 - long0, 0));
}

/** Reste-t-il un morceau du triangle dans le convexe (rentré de la tolérance) ? */
function entre(tri: Point3[], c: Convexe): boolean {
  let poly = tri;
  for (const [a, b, g, d] of c.plans) {
    const lim = d - TOLERANCE;
    const suite: Point3[] = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length];
      const dp = a * p[0] + b * p[1] + g * p[2] - lim, dq = a * q[0] + b * q[1] + g * q[2] - lim;
      if (dp <= 0) suite.push(p);
      if ((dp < 0 && dq > 0) || (dp > 0 && dq < 0)) {
        const k = dp / (dp - dq);
        suite.push([p[0] + k * (q[0] - p[0]), p[1] + k * (q[1] - p[1]), p[2] + k * (q[2] - p[2])]);
      }
    }
    if (!suite.length) return false;
    poly = suite;
  }
  return true;
}

/** Point à l'intérieur d'un maillage fermé : parité des faces traversées par un rayon de biais. */
function dedans(p: Point3, t: Triangles): boolean {
  const d: Point3 = [0.8017, 0.2673, 0.5345];
  let impair = false;
  for (let i = 0; i + 8 < t.length; i += 9) {
    const e1x = t[i + 3] - t[i], e1y = t[i + 4] - t[i + 1], e1z = t[i + 5] - t[i + 2];
    const e2x = t[i + 6] - t[i], e2y = t[i + 7] - t[i + 1], e2z = t[i + 8] - t[i + 2];
    const hx = d[1] * e2z - d[2] * e2y, hy = d[2] * e2x - d[0] * e2z, hz = d[0] * e2y - d[1] * e2x;
    const det = e1x * hx + e1y * hy + e1z * hz;
    if (Math.abs(det) < 1e-12) continue;
    const sx = p[0] - t[i], sy = p[1] - t[i + 1], sz = p[2] - t[i + 2];
    const u = (sx * hx + sy * hy + sz * hz) / det;
    if (u < 0 || u > 1) continue;
    const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x;
    const v = (d[0] * qx + d[1] * qy + d[2] * qz) / det;
    if (v < 0 || u + v > 1) continue;
    if ((e2x * qx + e2y * qy + e2z * qz) / det > 0) impair = !impair;
  }
  return impair;
}

/** Boîte (repère de la pièce) balayée par le levier, du repos à la butée. */
export function boiteBalayee(levier: readonly Convexe[], axe: AxeLocal | undefined, butee = BUTEE_LEVIER_FDC): { min: Point3; max: Point3 } {
  const pts: number[] = [];
  for (const c of levier) {
    for (let i = 0; i < 8; i++) {
      const p: Point3 = [i & 1 ? c.max[0] : c.min[0], i & 2 ? c.max[1] : c.min[1], i & 4 ? c.max[2] : c.min[2]];
      pts.push(...p);
      if (axe) pts.push(...tournerAutour(p, axe, butee / 2), ...tournerAutour(p, axe, butee));
    }
  }
  return bornes(pts);
}

/**
 * Angle (degrés) du levier poussé par `obstacles` (un maillage par élément,
 * repère de la pièce) : 0 si rien ne le gêne, `butee` s'il ne peut pas
 * s'effacer. Sans axe, le levier est fixe : 0 ou `butee`.
 */
export function angleLevier(levier: readonly Convexe[], axe: AxeLocal | undefined, obstacles: readonly Triangles[], butee = BUTEE_LEVIER_FDC): number {
  if (!levier.length || !obstacles.length) return 0;
  const zone = boiteBalayee(levier, axe, butee);
  // Seuls les triangles proches de la zone balayée sont découpés.
  const proches: Point3[][] = [];
  const pleins: Triangles[] = [];
  for (const t of obstacles) {
    const b = bornes(t);
    if ([0, 1, 2].some((k) => b.min[k] > zone.max[k] || b.max[k] < zone.min[k])) continue;
    pleins.push(t);
    for (let i = 0; i + 8 < t.length; i += 9) {
      let loin = false;
      for (let k = 0; k < 3 && !loin; k++) {
        const u = t[i + k], v = t[i + 3 + k], w = t[i + 6 + k];
        loin = Math.min(u, v, w) > zone.max[k] || Math.max(u, v, w) < zone.min[k];
      }
      if (!loin) proches.push([[t[i], t[i + 1], t[i + 2]], [t[i + 3], t[i + 4], t[i + 5]], [t[i + 6], t[i + 7], t[i + 8]]]);
    }
  }
  if (!pleins.length) return 0;
  const gene = (deg: number): boolean => {
    // Le levier reste au repos, ce sont les obstacles qui tournent à l'envers.
    if (proches.some((tri) => {
      const r = axe && deg ? tri.map((p) => tournerAutour(p, axe, -deg)) : tri;
      return levier.some((c) => entre(r, c));
    })) return true;
    // Levier entièrement noyé dans une pièce pleine : aucune face ne le coupe.
    return levier.some((c) => {
      const p = axe && deg ? tournerAutour(c.centre, axe, deg) : c.centre;
      return pleins.some((t) => dedans(p, t));
    });
  };
  if (!gene(0)) return 0;
  if (!axe) return butee;
  let bas = 0, haut = 0;
  do {
    bas = haut;
    haut = Math.min(haut + PAS, butee);
    if (!gene(haut)) {
      for (let k = 0; k < 6; k++) {
        const m = (bas + haut) / 2;
        if (gene(m)) bas = m;
        else haut = m;
      }
      return haut;
    }
  } while (haut < butee);
  return butee;
}
