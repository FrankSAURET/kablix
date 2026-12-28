// LED allumées dans la vue 3D (point 5 de Frank, 17/12/2026 ; point 8 du 15/12).
//
// Chaque LED du schéma qui a une pièce dans le montage (par son repère, `ref`)
// s'allume dans la scène :
//   • sa matière s'éclaire (`emissive` à la couleur de la lumière) ;
//   • un halo en dégradé face à la caméra (`Sprite` three.js), texture
//     PARTAGÉE, mélange additif, qui ne cache rien (pas d'écriture de profondeur).
// Ni source de lumière par LED, ni post-traitement : le coût reste celui d'un
// quad par LED allumée (mesures : `node scripts/verify-halo3d.mjs --mesure`).
//
// Points lumineux d'une pièce :
//   • pièces du volume marquées `pixel` (NeoPixel, anneau, bandeau, matrice) :
//     un point par rang de la chaîne ;
//   • sinon, pièces `segment-N` (barre de LED) : un point par segment, rang N ;
//   • sinon, pièces `corps*` et `collerette` (LED 5 mm, LED RVB) : un seul
//     point, rang 0.
//
// Sans DOM : la texture est calculée (DataTexture), le module se charge sous
// Node pour les bancs.

import * as THREE from 'three';
import type { ObjetPiece } from './scene3d.mjs';
import type { Lumiere } from './lumiere.mjs';

/** Pièces d'une LED à éclairer quand le volume n'a pas de `pixel`. */
const CORPS_LED = /^(corps|collerette)/i;

/** Segment d'une barre de LED : son numéro est le rang du point lumineux. */
const SEGMENT = /^segment-(\d+)$/i;

/** Taille du halo, en multiple de la plus grande dimension du point lumineux. */
const ECHELLE_HALO = 3.2;
/** Segments serrés (pas de 2,54 mm) : halo plus court, sinon les voisins se noient. */
const ECHELLE_HALO_SEGMENT = 1.5;

let textureHalo: THREE.DataTexture | undefined;

/** Dégradé radial blanc : opaque au centre, nul au bord (une seule texture). */
export function textureDuHalo(): THREE.DataTexture {
  if (textureHalo) return textureHalo;
  const n = 64;
  const px = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const dx = (x + 0.5) / n * 2 - 1;
      const dy = (y + 0.5) / n * 2 - 1;
      const d = Math.min(1, Math.hypot(dx, dy));
      // Cœur franc puis décroissance douce, comme le halo 2D de la LED.
      const a = Math.pow(1 - d, 2.2);
      const i = (y * n + x) * 4;
      px[i] = px[i + 1] = px[i + 2] = 255;
      px[i + 3] = Math.round(a * 255);
    }
  }
  textureHalo = new THREE.DataTexture(px, n, n, THREE.RGBAFormat);
  textureHalo.magFilter = THREE.LinearFilter;
  textureHalo.minFilter = THREE.LinearFilter;
  textureHalo.needsUpdate = true;
  return textureHalo;
}

/** Un point lumineux : maillages à éclairer et halo. */
interface PointLumineux {
  maillages: { m: THREE.Mesh; emissive: THREE.Color; intensite: number }[];
  halo: THREE.Sprite | null;
}

export interface Lumieres {
  /** Applique l'état de la simulation ; `undefined` = tout éteint. */
  appliquer(lumieres: Record<string, Lumiere[]> | undefined): void;
  /** Pour les bancs : nombre de points lumineux et de halos visibles. */
  etat(): { points: number; allumes: number; halos: number };
  dispose(): void;
}

/**
 * Points lumineux du montage. `reperes` : id de pièce → repère du schéma
 * (pièces saines seulement). `halo` = false : matière seule (mesure).
 */
export function lumieresDuMontage(
  pieces: Map<string, THREE.Group>,
  objets: readonly ObjetPiece[],
  reperes: Map<string, string>,
  halo = true,
): Lumieres {
  const parRepere = new Map<string, PointLumineux[]>();
  const tous: PointLumineux[] = [];
  const boite = new THREE.Box3();
  const local = new THREE.Box3();
  for (const [id, repere] of reperes) {
    const g = pieces.get(id);
    if (!g) continue;
    const siens = objets.filter((o) => o.userData.piece === id);
    const avecPixel = siens.filter((o) => Number.isInteger(o.userData.pixel));
    const segments = siens.filter((o) => SEGMENT.test(o.userData.sous ?? ''));
    const enSegments = !avecPixel.length && segments.length > 0;
    const groupes = new Map<number, ObjetPiece[]>();
    if (avecPixel.length) {
      for (const o of avecPixel) groupes.set(o.userData.pixel!, [...(groupes.get(o.userData.pixel!) ?? []), o]);
    } else if (enSegments) {
      for (const o of segments) groupes.set(Number(SEGMENT.exec(o.userData.sous!)![1]), [o]);
    } else {
      const corps = siens.filter((o) => CORPS_LED.test(o.userData.sous ?? ''));
      if (corps.length) groupes.set(0, corps);
    }
    if (!groupes.size) continue;
    const points: PointLumineux[] = [];
    for (const rang of [...groupes.keys()].sort((a, b) => a - b)) {
      const ms = groupes.get(rang)!;
      // Boîte dans le repère du groupe de la pièce (le halo suit la pièce).
      boite.makeEmpty();
      for (const m of ms) {
        m.geometry.computeBoundingBox();
        local.copy(m.geometry.boundingBox!).applyMatrix4(m.matrix);
        boite.union(local);
      }
      let sprite: THREE.Sprite | null = null;
      if (halo && !boite.isEmpty()) {
        const taille = boite.getSize(new THREE.Vector3());
        const cote = Math.max(taille.x, taille.y, taille.z, 1) * (enSegments ? ECHELLE_HALO_SEGMENT : ECHELLE_HALO);
        sprite = new THREE.Sprite(new THREE.SpriteMaterial({
          map: textureDuHalo(), color: 0xffffff, transparent: true, opacity: 0,
          blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true,
        }));
        sprite.name = `halo:${id}:${rang}`;
        boite.getCenter(sprite.position);
        sprite.scale.set(cote, cote, 1);
        sprite.visible = false;
        sprite.renderOrder = 10;
        sprite.raycast = () => undefined; // le survol ne doit pas toucher le halo
        g.add(sprite);
      }
      const p: PointLumineux = {
        maillages: ms.map((m) => {
          const mat = m.material as THREE.MeshStandardMaterial;
          return { m, emissive: mat.emissive.clone(), intensite: mat.emissiveIntensity };
        }),
        halo: sprite,
      };
      points[rang] = p;
      tous.push(p);
    }
    parRepere.set(repere, points);
  }

  const eteindre = (p: PointLumineux): void => {
    for (const { m, emissive, intensite } of p.maillages) {
      const mat = m.material as THREE.MeshStandardMaterial;
      mat.emissive.copy(emissive);
      mat.emissiveIntensity = intensite;
    }
    if (p.halo) p.halo.visible = false;
  };
  const couleur = new THREE.Color();

  return {
    appliquer(lumieres) {
      for (const [repere, points] of parRepere) {
        const etat = lumieres?.[repere];
        points.forEach((p, rang) => {
          if (!p) return;
          const l = etat?.[rang];
          const lum = l ? Math.max(l.r, l.g, l.b) : 0;
          if (!l || lum < 1 / 64) {
            eteindre(p);
            return;
          }
          couleur.setRGB(l.r / lum, l.g / lum, l.b / lum, THREE.SRGBColorSpace);
          for (const { m } of p.maillages) {
            const mat = m.material as THREE.MeshStandardMaterial;
            mat.emissive.copy(couleur);
            mat.emissiveIntensity = 0.4 + 0.8 * lum;
          }
          if (p.halo) {
            const sm = p.halo.material as THREE.SpriteMaterial;
            sm.color.copy(couleur);
            sm.opacity = Math.min(1, 0.25 + 0.75 * lum);
            p.halo.visible = true;
          }
        });
      }
    },
    etat() {
      let allumes = 0;
      let halos = 0;
      for (const p of tous) {
        const mat = p.maillages[0]?.m.material as THREE.MeshStandardMaterial | undefined;
        if (mat && mat.emissiveIntensity > 0 && !mat.emissive.equals(p.maillages[0].emissive)) allumes++;
        if (p.halo?.visible) halos++;
      }
      return { points: tous.length, allumes, halos };
    },
    dispose() {
      for (const p of tous) {
        if (!p.halo) continue;
        (p.halo.material as THREE.Material).dispose();
        p.halo.removeFromParent();
      }
    },
  };
}
