import * as vscode from 'vscode';
import { kablixColumn } from './layout';

const l10n = vscode.l10n;

/**
 * Type de l'éditeur personnalisé des projets .projix. Déclaré ICI (et non dans
 * `projix-editor.ts`) pour que le repérage des onglets ouverts n'entraîne pas
 * tout l'éditeur avec lui : ce module ne dépend que de `vscode` et de
 * `layout.ts`, donc il se teste sous un faux `vscode` (banc `verify:reveal`).
 */
export const PROJIX_VIEW_TYPE = 'kablix.projix';

/** Compteur d'untitled pour donner une URI DISTINCTE à chaque « nouveau projet »
 *  (même URI ⇒ VS Code révèle l'onglet existant au lieu d'en ouvrir un autre). */
let untitledCounter = 0;

/**
 * Onglet .projix déjà ouvert dans la fenêtre, vu depuis les GROUPES D'ONGLETS et
 * non depuis les sessions vivantes. C'est toute la nuance : après un changement
 * de dossier (rechargement de fenêtre), VS Code restaure bien les onglets
 * .projix, mais un éditeur personnalisé n'est résolu que lorsqu'il devient
 * visible — `SimulatorPanel.active()` renvoie donc `undefined` alors qu'un
 * atelier est là, replié dans un autre groupe. Sans ce repérage, l'icône Kablix
 * empilait un « nouveau projet » à côté de l'atelier existant.
 *
 * Priorité : l'onglet actif du groupe actif, puis l'onglet actif d'un autre
 * groupe, puis le premier .projix trouvé.
 */
export function findOpenProjixTab(): vscode.Tab | undefined {
  const isProjix = (tab: vscode.Tab): boolean =>
    tab.input instanceof vscode.TabInputCustom && tab.input.viewType === PROJIX_VIEW_TYPE;
  const groups = vscode.window.tabGroups.all;
  const activeGroup = vscode.window.tabGroups.activeTabGroup;
  const ordered = [
    ...(activeGroup ? [activeGroup] : []),
    ...groups.filter((g) => g !== activeGroup),
  ];
  for (const group of ordered) {
    if (group.activeTab && isProjix(group.activeTab)) return group.activeTab;
  }
  for (const group of ordered) {
    const found = group.tabs.find(isProjix);
    if (found) return found;
  }
  return undefined;
}

/**
 * Onglets .projix RÉELLEMENT résolus par l'hôte d'extensions en cours (clé :
 * uri). Tenu par `projix-editor.ts` : ajout au début de `resolveCustomEditor`,
 * retrait à la fermeture du panneau.
 *
 * Sert à repérer l'onglet FANTÔME (rapport 3a526ef1, 01/12/2026) : quand VS Code
 * met à jour une extension au démarrage, il redémarre l'hôte d'extensions sans
 * recharger la fenêtre, même avec un .projix ouvert. L'onglet restauré ne se
 * résout alors plus jamais (« Assertion Failed » dans CustomEditorInput.resolve,
 * côté VS Code) : il reste dans son groupe, vide, et `vscode.openWith` sur lui
 * ne fait rien. Seule issue : le fermer et le rouvrir.
 */
const resolvedProjix = new Set<string>();
const resolveWaiters = new Map<string, Array<() => void>>();

/** Appelé par `resolveCustomEditor` : cet onglet a une session vivante. */
export function noteProjixResolved(uri: vscode.Uri): void {
  const key = uri.toString();
  resolvedProjix.add(key);
  const waiters = resolveWaiters.get(key);
  resolveWaiters.delete(key);
  waiters?.forEach((w) => w());
}

/** Appelé à la fermeture du panneau de l'onglet. */
export function noteProjixDisposed(uri: vscode.Uri): void {
  resolvedProjix.delete(uri.toString());
}

/** Vrai dès que l'onglet de cette uri est résolu, faux au bout de `ms`. */
function waitProjixResolved(key: string, ms: number): Promise<boolean> {
  if (resolvedProjix.has(key)) return Promise.resolve(true);
  return new Promise((done) => {
    const timer = setTimeout(() => done(resolvedProjix.has(key)), ms);
    const list = resolveWaiters.get(key) ?? [];
    list.push(() => {
      clearTimeout(timer);
      done(true);
    });
    resolveWaiters.set(key, list);
  });
}

/** Délai laissé à VS Code pour résoudre un onglet après `openWith`. Large : le
 *  poste du rapport (lecteur réseau, 30 extensions) met 11 s à activer Kablix. */
const RESOLVE_WAIT_MS = 4000;

export interface OpenOrRevealOptions {
  /** Trace du chemin suivi (canal « Kablix — suivi »). */
  log?: (message: string) => void;
  /** Remplace RESOLVE_WAIT_MS (bancs). */
  resolveWaitMs?: number;
}

/**
 * Icône Kablix sans session vivante : on RÉVÈLE l'atelier .projix déjà ouvert
 * s'il y en a un (cas du changement de dossier, cf. `findOpenProjixTab`), sinon
 * seulement on ouvre un nouveau projet. Un onglet qui ne se résout pas après
 * l'ouverture (onglet fantôme, cf. `resolvedProjix`) est fermé puis rouvert.
 */
export async function openOrRevealProjix(
  context: vscode.ExtensionContext,
  options: OpenOrRevealOptions = {}
): Promise<void> {
  const log = options.log ?? (() => undefined);
  const tab = findOpenProjixTab();
  if (tab && tab.input instanceof vscode.TabInputCustom) {
    const uri = tab.input.uri;
    const key = uri.toString();
    const column = tab.group.viewColumn;
    try {
      // Rouvrir la MÊME uri dans le MÊME viewType ne duplique rien : VS Code
      // active l'onglet en place (et le résout, ce qui recrée la session).
      await vscode.commands.executeCommand('vscode.openWith', uri, PROJIX_VIEW_TYPE, column);
    } catch {
      // Fichier disparu du disque depuis la restauration de l'onglet : on ne
      // laisse pas l'icône Kablix sans effet, on ouvre un nouveau projet.
      log('icône : onglet .projix introuvable, nouveau projet');
      await openNewProjix(context);
      return;
    }
    if (await waitProjixResolved(key, options.resolveWaitMs ?? RESOLVE_WAIT_MS)) {
      log('icône : onglet .projix existant révélé');
      return;
    }
    // Onglet fantôme. Modifié (●) : le fermer ouvrirait la question
    // « enregistrer ? » sur un document que l'extension ne voit pas — on le
    // laisse, la trace le dira.
    if (tab.isDirty) {
      log('icône : onglet .projix non résolu mais modifié, laissé tel quel');
      return;
    }
    log('icône : onglet .projix fantôme (jamais résolu), fermé puis rouvert');
    try {
      await vscode.window.tabGroups.close(tab, true);
      await vscode.commands.executeCommand('vscode.openWith', uri, PROJIX_VIEW_TYPE, column);
      return;
    } catch (err) {
      log(`icône : réouverture de l'onglet fantôme en échec (${String(err)}), nouveau projet`);
    }
  }
  await openNewProjix(context);
}

/**
 * Ouvre un nouveau projet Kablix : un document .projix « untitled » dans
 * l'éditeur personnalisé, dans un NOUVEL onglet du côté Kablix mémorisé (droite
 * par défaut). Le point ● natif apparaît dès la première modification ; Ctrl+S
 * propose l'emplacement.
 */
export async function openNewProjix(context: vscode.ExtensionContext): Promise<void> {
  // URI untitled unique : sans le suffixe, rouvrir « nouveau projet » ne ferait
  // que révéler l'onglet déjà ouvert.
  const suffix = untitledCounter === 0 ? '' : ` ${untitledCounter + 1}`;
  untitledCounter++;
  const name = l10n.t('New project') + suffix + '.projix';
  const uri = vscode.Uri.parse('untitled:' + name);
  await vscode.commands.executeCommand(
    'vscode.openWith',
    uri,
    PROJIX_VIEW_TYPE,
    kablixColumn(context)
  );
}
