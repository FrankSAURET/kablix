// Rechargement d'un .projix modifié HORS de Kablix (git checkout / pull, agent de
// code, autre fenêtre) : la décision, sans rien de VS Code pour pouvoir l'éprouver
// dans un banc (scripts/verify-projix-reload.mjs).
import { createHash } from 'node:crypto';

/** Délai laissé à l'écrivain extérieur : un ZIP réécrit lève souvent plusieurs
 *  événements avant que le fichier soit complet. */
export const DELAI_RECHARGEMENT_MS = 200;

/** Empreinte des octets d'un .projix (SHA-256, hexadécimal). */
export function empreinte(bytes: Uint8Array): string {
  return createHash('sha256').update(bytes).digest('hex');
}

export type DecisionRechargement =
  /** Rien à faire : c'est notre propre écriture, rien n'a changé, ou déjà refusé. */
  | 'ignorer'
  /** Document propre et simulation arrêtée : on recharge sans demander. */
  | 'recharger'
  /** Modifications non enregistrées ou simulation en cours : on demande. */
  | 'demander';

export interface EtatRechargement {
  /** Empreinte du fichier tel qu'il est maintenant sur le disque. */
  disque: string;
  /** Empreinte du dernier contenu écrit OU chargé par Kablix. */
  connue: string | undefined;
  /** Empreinte déjà proposée puis REFUSÉE (« Ignorer ») : on ne redemande pas. */
  refusee: string | undefined;
  /** Le projet porte des modifications non enregistrées (●). */
  modifie: boolean;
  /** Une simulation tourne. */
  simulation: boolean;
}

export function decider(e: EtatRechargement): DecisionRechargement {
  if (e.disque === e.connue) return 'ignorer'; // notre écriture, ou contenu identique
  if (e.disque === e.refusee) return 'ignorer';
  return e.modifie || e.simulation ? 'demander' : 'recharger';
}
