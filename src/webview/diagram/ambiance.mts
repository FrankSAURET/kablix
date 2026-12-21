// Ambiance commune (Frank, 16/12/2026) : bouton à bascule de la barre de
// simulation. Active, une grandeur physique réglée sur UN composant (température,
// lumière, humidité…) vaut pour tous ceux du projet, et un composant posé ensuite
// l'adopte. Coupée, chaque composant garde son propre réglage.
//
// Ce module ne connaît ni le DOM ni le moteur : il dit QUELLES grandeurs porte un
// composant, entre quelles bornes, et dans quelle unité. L'éditeur s'en sert pour
// l'inspecteur et la pose, sim.mts pour les curseurs pendant la simulation.
import { controlMax, partDef } from './catalog.mjs';
import type { Part } from './model.mjs';

/**
 * Grandeurs partagées. Température en °C, humidités en %, lumière en lux ; flamme,
 * gaz et son n'ont pas d'unité sur nos modules : c'est l'intensité du curseur.
 */
export const GRANDEURS = ['temperature', 'humidite', 'lumiere', 'sol', 'flamme', 'gaz', 'son'] as const;
export type Grandeur = (typeof GRANDEURS)[number];

/** Ce que le projet retient : la bascule et les dernières valeurs réglées. */
export interface Ambiance {
  actif: boolean;
  valeurs: Partial<Record<Grandeur, number>>;
}

export const ambianceVide = (): Ambiance => ({ actif: false, valeurs: {} });

/** Un réglage d'ambiance porté par un composant. */
export interface Reglage {
  grandeur: Grandeur;
  /** Propriété de l'élément que règle le curseur de simulation. */
  prop: string;
  /** Attribut de l'inspecteur qui la porte au repos (absent : curseur seul). */
  attr?: string;
  min: number;
  max: number;
  pas: number;
  /** Unité commune par unité du composant (1 mW/cm² = 1000 lx). */
  facteur: number;
}

/**
 * Plein soleil : 100 mW/cm² pour 100 000 lx environ. Un phototransistor réglé en
 * mW/cm² et une photorésistance réglée en lux voient ainsi la même lumière.
 */
const LUX_PAR_MW_CM2 = 1000;
/** Module photorésistance, gradué en % : pleine échelle au maximum de la LDR. */
const LUX_PAR_POURCENT = 10;
/** Humidimètres de sol de la bibliothèque (curseur en %, unité trop vague seule). */
const HUMIDIMETRES_SOL = new Set(['soil-moisture-sensor', 'grove-soil-moisture']);

const nombre = (v: unknown, defaut: number): number => {
  if (v === undefined || v === null || v === '') return defaut;
  const n = Number(v);
  return Number.isFinite(n) ? n : defaut;
};

/** Réglages d'ambiance d'un composant (aucun pour la plupart d'entre eux). */
export function reglagesDe(part: Pick<Part, 'type' | 'attrs'>): Reglage[] {
  const a = part.attrs ?? {};
  const temperature = (min: number, max: number, pas = 1): Reglage =>
    ({ grandeur: 'temperature', prop: 'temperature', attr: 'temperature', min, max, pas, facteur: 1 });
  const intensite = (grandeur: Grandeur, facteur = 1): Reglage =>
    ({ grandeur, prop: 'intensity', min: 0, max: 100, pas: 1, facteur });
  switch (part.type) {
    case 'ntc':
    case 'ptc':
      return [temperature(nombre(a.tmin, -55), nombre(a.tmax, 125))];
    case 'ntc-temp':
      return [temperature(-55, 125)];
    case 'hcsr04':
      return [temperature(-20, 60)];
    case 'dht22':
      return [
        temperature(-40, 80, 0.1),
        { grandeur: 'humidite', prop: 'humidity', attr: 'humidity', min: 0, max: 100, pas: 0.1, facteur: 1 },
      ];
    case 'dht11':
      return [
        temperature(0, 50),
        { grandeur: 'humidite', prop: 'humidity', attr: 'humidity', min: 20, max: 90, pas: 1, facteur: 1 },
      ];
    case 'ldr':
      return [{ grandeur: 'lumiere', prop: 'lux', attr: 'lux', min: 0, max: 1000, pas: 1, facteur: 1 }];
    case 'phototransistor':
    case 'photodiode':
      return [{
        grandeur: 'lumiere', prop: 'ee', attr: 'ee',
        min: 0, max: nombre(a.eemax, 5), pas: 0.01, facteur: LUX_PAR_MW_CM2,
      }];
    case 'photoresistor':
      return [intensite('lumiere', LUX_PAR_POURCENT)];
    case 'flame':
      return [intensite('flamme')];
    case 'gas-sensor':
      return [intensite('gaz')];
    case 'sound':
      return [intensite('son')];
  }
  // Composants de bibliothèque à curseur : c'est l'UNITÉ qui dit la grandeur, un
  // composant fait par l'utilisateur en °C ou en lux suit donc tout seul. Le « % »
  // ne dit rien (humidité, remplissage, gain…) : seuls les humidimètres de sol, connus.
  let custom;
  try {
    custom = partDef(part.type).custom;
  } catch {
    return []; // type inconnu du poste
  }
  const ctrl = custom?.control;
  if (ctrl?.type !== 'slider') return [];
  const unite = (ctrl.unit ?? '').trim().toLowerCase();
  const grandeur: Grandeur | null =
    unite === '°c' ? 'temperature' : unite === 'lx' ? 'lumiere' : HUMIDIMETRES_SOL.has(part.type) ? 'sol' : null;
  if (!grandeur) return [];
  return [{
    grandeur,
    prop: 'controlValue',
    min: ctrl.min ?? 0,
    max: controlMax(ctrl, custom?.params, (attr) => a[attr]),
    pas: ctrl.step && ctrl.step > 0 ? ctrl.step : 1,
    facteur: 1,
  }];
}

/**
 * Deux composants au moins portent-ils une même grandeur ? Sinon il n'y a rien à
 * mettre en commun : le bouton est masqué et chacun garde son réglage.
 */
export function grandeurPartagee(parts: readonly Part[]): boolean {
  const vues = new Set<Grandeur>();
  for (const part of parts) {
    for (const g of new Set(reglagesDe(part).map((r) => r.grandeur))) {
      if (vues.has(g)) return true;
      vues.add(g);
    }
  }
  return false;
}

/** Valeur d'ambiance → valeur du composant, ramenée à son pas et à sa course. */
export function versComposant(r: Reglage, commune: number): number {
  const v = Math.round(commune / r.facteur / r.pas) * r.pas;
  // toFixed : 0,1 × 3 vaut 0,30000000000000004, et l'inspecteur l'afficherait.
  return Number(Math.max(r.min, Math.min(r.max, v)).toFixed(6));
}

/** Valeur du composant → valeur d'ambiance. */
export function versAmbiance(r: Reglage, valeur: number): number {
  return Number((valeur * r.facteur).toFixed(6));
}

/**
 * Valeurs qu'un composant neuf doit prendre. À défaut de valeur déjà réglée, on
 * prend celle de l'inspecteur d'un composant en place : la dernière posée.
 */
export function valeursAAdopter(
  part: Pick<Part, 'type' | 'attrs'>,
  ambiance: Ambiance,
  enPlace: readonly Part[]
): Array<{ reglage: Reglage; valeur: number }> {
  if (!ambiance.actif) return [];
  const adoptees: Array<{ reglage: Reglage; valeur: number }> = [];
  for (const reglage of reglagesDe(part)) {
    let commune = ambiance.valeurs[reglage.grandeur];
    for (let i = enPlace.length - 1; i >= 0 && commune === undefined; i--) {
      for (const r of reglagesDe(enPlace[i])) {
        if (r.grandeur !== reglage.grandeur || !r.attr) continue;
        const v = nombre(enPlace[i].attrs?.[r.attr], NaN);
        if (Number.isFinite(v)) commune = versAmbiance(r, v);
      }
    }
    if (commune !== undefined) adoptees.push({ reglage, valeur: versComposant(reglage, commune) });
  }
  return adoptees;
}

/**
 * Annulation / rétablissement : oublie les grandeurs dont un composant vient de
 * retrouver une autre valeur. Sans cela le lancement suivant réappliquerait la
 * valeur annulée, alors que l'inspecteur en montre une autre.
 */
export function oublierValeursAnnulees(ambiance: Ambiance, avant: readonly Part[], apres: readonly Part[]): void {
  for (const p of apres) {
    const q = avant.find((x) => x.id === p.id && x.type === p.type);
    if (!q) continue;
    for (const r of reglagesDe(p)) {
      if (r.attr && (p.attrs?.[r.attr] ?? '') !== (q.attrs?.[r.attr] ?? '')) delete ambiance.valeurs[r.grandeur];
    }
  }
}

/** Relit l'ambiance d'un fichier projet (absente ou abîmée → coupée). */
export function lireAmbiance(brut: unknown): Ambiance {
  const ambiance = ambianceVide();
  const b = brut as { actif?: unknown; valeurs?: Record<string, unknown> } | null | undefined;
  if (b?.actif !== true) return ambiance;
  ambiance.actif = true;
  for (const g of GRANDEURS) {
    const v = b.valeurs?.[g];
    if (typeof v === 'number' && Number.isFinite(v)) ambiance.valeurs[g] = v;
  }
  return ambiance;
}
