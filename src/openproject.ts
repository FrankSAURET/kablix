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
 * Onglets ouverts, zone par zone, pour le journal des actions : genre et
 * extension seulement, jamais le nom des fichiers. `*` : au premier plan ;
 * `●` : modifié ; « non résolu » : atelier que l'hôte en cours ne connaît pas.
 */
export function resumeOnglets(): string {
  return vscode.window.tabGroups.all
    .map((g) => {
      const onglets = g.tabs.map((t) => {
        const uri = (t.input as { uri?: vscode.Uri } | undefined)?.uri;
        const ext = uri ? /\.[^./\\]+$/.exec(uri.path)?.[0] ?? 'sans extension' : 'autre';
        const fantome =
          t.input instanceof vscode.TabInputCustom &&
          t.input.viewType === PROJIX_VIEW_TYPE &&
          !resolvedProjix.has(t.input.uri.toString());
        return `${ext}${t.isActive ? '*' : ''}${t.isDirty ? '●' : ''}${fantome ? ' (non résolu)' : ''}`;
      });
      return `zone ${g.viewColumn} [${onglets.join(', ')}]`;
    })
    .join(' ');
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
  /** Remplace SEARCH_WAIT_MS (bancs). */
  searchWaitMs?: number;
}

/** Durée maximale de la recherche des .projix du dossier : un lecteur réseau
 *  lent ne doit pas laisser l'icône sans effet. */
const SEARCH_WAIT_MS = 3000;
/** Nombre maximal de projets proposés dans la liste. */
const SEARCH_MAX = 200;

/**
 * Projets .projix du dossier ouvert. Ceux posés à la RACINE l'emportent (lecture
 * directe, sans parcours) ; à défaut seulement, on cherche dans les
 * sous-dossiers. Tableau vide : aucun dossier, aucun projet, ou délai dépassé.
 */
async function findFolderProjix(
  log: (message: string) => void,
  waitMs: number
): Promise<vscode.Uri[]> {
  const folders = vscode.workspace.workspaceFolders ?? [];
  if (folders.length === 0) return [];
  const cancel = new vscode.CancellationTokenSource();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const search = async (): Promise<vscode.Uri[]> => {
    const perFolder = await Promise.all(
      folders.map(async (folder) => {
        try {
          const entries = await vscode.workspace.fs.readDirectory(folder.uri);
          return entries
            .filter(([name, type]) => (type & vscode.FileType.File) !== 0 && /\.projix$/i.test(name))
            .map(([name]) => vscode.Uri.joinPath(folder.uri, name));
        } catch {
          return []; // dossier illisible (lecteur réseau absent)
        }
      })
    );
    const atRoot = perFolder.flat();
    if (atRoot.length > 0) return atRoot;
    return vscode.workspace.findFiles(
      '**/*.projix',
      '**/{node_modules,.git,build}/**',
      SEARCH_MAX,
      cancel.token
    );
  };
  const timeout = new Promise<vscode.Uri[]>((done) => {
    timer = setTimeout(() => {
      log('icône : recherche des .projix du dossier trop longue, abandonnée');
      cancel.cancel();
      done([]);
    }, waitMs);
  });
  try {
    const found = await Promise.race([search(), timeout]);
    return [...found].sort((a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }));
  } catch (err) {
    log(`icône : recherche des .projix du dossier en échec (${String(err)})`);
    return [];
  } finally {
    clearTimeout(timer);
    cancel.dispose();
  }
}

/**
 * Aucun atelier ouvert : le projet du dossier plutôt qu'un projet vide (Frank,
 * 16/12/2026, rapport a24cb102). Un seul .projix → ouvert directement ;
 * plusieurs → liste, avec « Nouveau projet » à la fin ; aucun → projet vide.
 * Faux si l'utilisateur referme la liste sans choisir.
 */
async function openFolderProjix(
  context: vscode.ExtensionContext,
  log: (message: string) => void,
  waitMs: number
): Promise<boolean> {
  const found = await findFolderProjix(log, waitMs);
  let uri: vscode.Uri | undefined = found[0];
  if (found.length > 1) {
    const items: Array<vscode.QuickPickItem & { uri?: vscode.Uri }> = found.map((u) => {
      const path = vscode.workspace.asRelativePath(u);
      const cut = path.lastIndexOf('/');
      return { label: path.slice(cut + 1), description: cut > 0 ? path.slice(0, cut) : '', uri: u };
    });
    items.push({ label: `$(add) ${l10n.t('New project')}` });
    const picked = await vscode.window.showQuickPick(items, {
      placeHolder: l10n.t('Which Kablix project do you want to open?'),
      matchOnDescription: true,
      // Le volet Kablix, tout juste affiché, peut reprendre le focus.
      ignoreFocusOut: true,
    });
    if (!picked) {
      log(`icône : ${found.length} .projix proposés, aucun choisi`);
      return false;
    }
    uri = picked.uri;
  }
  if (uri) {
    try {
      await vscode.commands.executeCommand('vscode.openWith', uri, PROJIX_VIEW_TYPE, kablixColumn(context));
      log(`icône : .projix du dossier ouvert (${found.length} trouvé(s))`);
      return true;
    } catch (err) {
      log(`icône : .projix du dossier illisible (${String(err)}), nouveau projet`);
    }
  } else {
    log(`icône : nouveau projet (${found.length} .projix dans le dossier)`);
  }
  await openNewProjix(context);
  return true;
}

/**
 * Icône Kablix sans session vivante : on RÉVÈLE l'atelier .projix déjà ouvert
 * s'il y en a un (cas du changement de dossier, cf. `findOpenProjixTab`), sinon
 * le projet du dossier, et à défaut seulement un nouveau projet (cf.
 * `openFolderProjix`). Un onglet qui ne se résout pas après l'ouverture (onglet
 * fantôme, cf. `resolvedProjix`) est fermé puis rouvert.
 * Faux si rien n'a été ouvert (liste refermée sans choix).
 */
export async function openOrRevealProjix(
  context: vscode.ExtensionContext,
  options: OpenOrRevealOptions = {}
): Promise<boolean> {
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
      return true;
    }
    if (await waitProjixResolved(key, options.resolveWaitMs ?? RESOLVE_WAIT_MS)) {
      log('icône : onglet .projix existant révélé');
      return true;
    }
    if (await repairGhostProjix(tab, 'icône', log)) return true;
    await openNewProjix(context);
    return true;
  }
  return openFolderProjix(context, log, options.searchWaitMs ?? SEARCH_WAIT_MS);
}

/**
 * Onglet fantôme : fermé puis rouvert (même uri, même colonne). Modifié (●) :
 * on ne le ferme pas (la question « enregistrer ? » porterait sur un document
 * que l'hôte actuel ne connaît pas) mais on AVERTIT l'utilisateur — rapport
 * 2fc7af18 : la page de l'atelier, chargée par l'ancien hôte, restait affichée
 * et modifiable, mais ▶ partait dans le vide et rien ne l'arrêtait.
 * Vrai si l'onglet est traité (rouvert ou signalé), faux si la réouverture a
 * échoué.
 */
async function repairGhostProjix(
  tab: vscode.Tab,
  origine: string,
  log: (message: string) => void
): Promise<boolean> {
  if (!(tab.input instanceof vscode.TabInputCustom)) return false;
  const uri = tab.input.uri;
  if (tab.isDirty) {
    log(`${origine} : onglet .projix non résolu mais modifié, utilisateur averti`);
    void warnOrphanProjix(tab, log);
    return true;
  }
  log(`${origine} : onglet .projix fantôme (jamais résolu), fermé puis rouvert`);
  try {
    await vscode.window.tabGroups.close(tab, true);
    await vscode.commands.executeCommand('vscode.openWith', uri, PROJIX_VIEW_TYPE, tab.group.viewColumn);
    return true;
  } catch (err) {
    log(`${origine} : réouverture de l'onglet fantôme en échec (${String(err)}), nouveau projet`);
    return false;
  }
}

/** Onglets orphelins dont l'avertissement est affiché (un seul à la fois). */
const orphanWarned = new Set<string>();

/**
 * Atelier orphelin : VS Code a redémarré l'hôte d'extensions (mise à jour
 * automatique) sous un .projix ouvert, malgré son propre veto. La page reste à
 * l'écran mais n'est plus reliée à aucun hôte : ni enregistrement, ni
 * compilation, ni simulation. Seul un rechargement de la fenêtre la reconnecte.
 */
async function warnOrphanProjix(tab: vscode.Tab, log: (message: string) => void): Promise<void> {
  if (!(tab.input instanceof vscode.TabInputCustom)) return;
  const key = tab.input.uri.toString();
  if (orphanWarned.has(key)) return;
  orphanWarned.add(key);
  try {
    const reload = l10n.t('Reload Window');
    const choice = await vscode.window.showWarningMessage(
      l10n.t(
        '“{0}” is no longer connected to Kablix: VS Code restarted its extensions (update) while it was open. It can no longer be saved, compiled or simulated. Reload the window to reconnect it.',
        tab.label
      ),
      reload
    );
    if (choice === reload) {
      log('atelier orphelin : rechargement de la fenêtre demandé');
      await vscode.commands.executeCommand('workbench.action.reloadWindow');
    }
  } finally {
    orphanWarned.delete(key);
  }
}

/** Délai laissé à un onglet visible pour se résoudre après l'activation. */
const ORPHAN_WAIT_MS = 15000;

/**
 * À l'activation : un .projix VISIBLE (onglet au premier plan de son groupe)
 * doit être résolu par l'hôte dans la foulée. Sinon c'est un fantôme laissé par
 * un redémarrage de l'hôte d'extensions : réparé, ou signalé s'il est modifié.
 * Sans ça, l'utilisateur ne découvrait l'orphelin qu'en cliquant ▶ (rapport
 * 2fc7af18).
 */
export async function checkOrphanProjixAtStartup(
  options: { log?: (message: string) => void; waitMs?: number } = {}
): Promise<void> {
  const log = options.log ?? (() => undefined);
  const visibles = vscode.window.tabGroups.all
    .map((g) => g.activeTab)
    .filter(
      (t): t is vscode.Tab =>
        !!t && t.input instanceof vscode.TabInputCustom && t.input.viewType === PROJIX_VIEW_TYPE
    );
  await Promise.all(
    visibles.map(async (tab) => {
      const key = (tab.input as vscode.TabInputCustom).uri.toString();
      if (await waitProjixResolved(key, options.waitMs ?? ORPHAN_WAIT_MS)) return;
      await repairGhostProjix(tab, 'démarrage', log);
    })
  );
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
