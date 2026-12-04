/**
 * Contrôle de liaison page ↔ hôte d'extensions (rapport 2fc7af18, 03/12/2026).
 *
 * VS Code peut redémarrer l'hôte d'extensions (mise à jour automatique) sous un
 * atelier ouvert, malgré son propre veto. La page reste à l'écran, modifiable,
 * mais ne parle plus à personne : ▶ part dans le vide, rien ne s'enregistre.
 * La page interroge donc l'hôte à intervalle régulier ; sans réponse pendant
 * `seuilMs`, elle se dit déconnectée. Une réponse tardive (hôte simplement
 * occupé) efface l'alerte.
 *
 * Module PUR (horloge et minuterie injectables) : testé sous node par
 * `verify:liaison`.
 */

export interface OptionsLiaison {
  /** Envoie une interrogation à l'hôte (message `liaison`). */
  envoyer: (id: number) => void;
  /** Liaison perdue (vrai) ou retrouvée (faux). */
  signaler: (perdue: boolean) => void;
  periodeMs?: number;
  seuilMs?: number;
  maintenant?: () => number;
  programmer?: (fn: () => void, ms: number) => unknown;
  annuler?: (handle: unknown) => void;
}

export interface Liaison {
  /** À appeler à chaque réponse de l'hôte (message `liaisonOk`). */
  recu(): void;
  arreter(): void;
}

export const PERIODE_LIAISON_MS = 5000;
export const SEUIL_LIAISON_MS = 15000;

export function surveillerLiaison(options: OptionsLiaison): Liaison {
  const periode = options.periodeMs ?? PERIODE_LIAISON_MS;
  const seuil = options.seuilMs ?? SEUIL_LIAISON_MS;
  const maintenant = options.maintenant ?? (() => Date.now());
  const programmer = options.programmer ?? ((fn, ms) => setInterval(fn, ms));
  const annuler = options.annuler ?? ((h) => clearInterval(h as ReturnType<typeof setInterval>));

  let dernierRecu = maintenant();
  let dernierTour = dernierRecu;
  let perdue = false;
  let id = 0;

  const tour = (): void => {
    const t = maintenant();
    // Tour très en retard : ordinateur en veille, ou page masquée dont le
    // navigateur étrangle les minuteries. Le silence ne prouve rien, on repart
    // de zéro au lieu de crier à la déconnexion.
    if (t - dernierTour > periode * 1.6) dernierRecu = t;
    dernierTour = t;
    options.envoyer(++id);
    if (!perdue && t - dernierRecu >= seuil) {
      perdue = true;
      options.signaler(true);
    }
  };
  const handle = programmer(tour, periode);

  return {
    recu(): void {
      dernierRecu = maintenant();
      if (perdue) {
        perdue = false;
        options.signaler(false);
      }
    },
    arreter(): void {
      annuler(handle);
    },
  };
}
