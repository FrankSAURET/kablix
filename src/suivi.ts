// Journal des actions de Kablix, tenu à CHAQUE session, 24 h au plus
// (réécrit le 18/12/2026 ; avant, il ne s'allumait qu'après un envoi).
//
// Le rapport « Signaler un problème » emporte les journaux de VS Code, qui
// disent peu de chose de ce que l'utilisateur a fait dans Kablix. Ce journal
// note chaque commande Kablix lancée (nom, durée, erreur) et les étapes utiles
// (compilation, clic sur l'icône, onglet d'atelier). Il vit dans le dossier de
// données de l'extension, HORS des journaux de VS Code : il ne part donc jamais
// d'office, seulement si la case « Joindre le journal des actions » est cochée
// dans la fenêtre de signalement.
//
// Un fichier par session (`actions-20261218T132430.log`). On n'y écrit plus
// rien 24 h après l'ouverture de la session ; au lancement suivant, tout
// fichier de session ouverte depuis 24 h ou plus est effacé.
import * as vscode from 'vscode';
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DUREE_SUIVI_MS, horodatage, JOURNAL_ACTIONS, purgerActions } from './rapport';

export { DUREE_SUIVI_MS };

let dossier: string | undefined;
let fichier: string | undefined;
let debutSession = 0;

/** À appeler une fois depuis `activate()` : purge, puis ouvre le journal de la session. */
export function initialiserSuivi(context: vscode.ExtensionContext): void {
  const base = context.globalStorageUri?.fsPath;
  if (!base) return;
  dossier = join(base, 'actions');
  try {
    mkdirSync(dossier, { recursive: true });
  } catch {
    dossier = undefined;
    return;
  }
  purgerActions(dossier);
  const maintenant = new Date();
  debutSession = maintenant.getTime();
  fichier = join(dossier, `actions-${horodatage(maintenant)}.log`);
  const pkg = (context.extension?.packageJSON ?? {}) as { version?: string; buildNumber?: number };
  note(`Session ouverte — Kablix ${pkg.version ?? '?'} (build ${pkg.buildNumber ?? '?'}), VS Code ${vscode.version}`);
}

/** Fichier de la session en cours, s'il existe (bouton « Voir le journal »). */
export function fichierSession(): string | undefined {
  return fichier && existsSync(fichier) ? fichier : undefined;
}

/** Vrai tant que la session a moins de 24 h. */
export function suiviActif(): boolean {
  return !!fichier && Date.now() - debutSession < DUREE_SUIVI_MS;
}

/** Écrit une ligne dans le journal de la session (plus rien passé 24 h). */
export function note(message: string, erreur?: unknown): void {
  if (!suiviActif()) return;
  const detail =
    erreur === undefined ? '' : ` : ${erreur instanceof Error ? erreur.stack ?? erreur.message : String(erreur)}`;
  const niveau = erreur === undefined ? 'info  ' : 'ERREUR';
  try {
    appendFileSync(fichier!, `${new Date().toISOString()} ${niveau} ${message}${detail}\n`, 'utf8');
  } catch {
    /* disque plein, dossier retiré : le journal n'est qu'une aide */
  }
}

/** Ancien nom (trace toujours active du temps où le suivi s'allumait à l'envoi) : même effet que `note`. */
export const trace = note;

/** Journaux d'actions encore présents, du plus ancien au plus récent (pour le rapport). */
export function journauxActions(): Array<{ nom: string; contenu: string }> {
  if (!dossier) return [];
  purgerActions(dossier);
  let noms: string[];
  try {
    noms = readdirSync(dossier).filter((n) => JOURNAL_ACTIONS.test(n)).sort();
  } catch {
    return [];
  }
  const sortie: Array<{ nom: string; contenu: string }> = [];
  for (const n of noms) {
    try {
      sortie.push({ nom: n, contenu: readFileSync(join(dossier, n), 'utf8') });
    } catch {
      /* fichier disparu entre-temps */
    }
  }
  return sortie;
}

/**
 * `vscode.commands.registerCommand` doublé d'une ligne de journal : nom de la
 * commande, durée, erreur. Passé 24 h, le surcoût est un test de date.
 */
export function commande(
  id: string,
  fn: (...args: any[]) => unknown
): vscode.Disposable {
  return vscode.commands.registerCommand(id, async (...args: any[]) => {
    if (!suiviActif()) return fn(...args);
    const debut = Date.now();
    note(`▶ ${id}`);
    try {
      const r = await fn(...args);
      note(`✓ ${id} (${Date.now() - debut} ms)`);
      return r;
    } catch (err) {
      note(`✗ ${id} (${Date.now() - debut} ms)`, err);
      throw err;
    }
  });
}
