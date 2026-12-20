import * as vscode from 'vscode';
import { SimulatorPanel, strikeThroughText } from './panel';
import {
  applyDefaultLayout,
  codeColumn,
  editorGroupCount,
  lockSimulatorGroup,
  settleLayoutAfterCode,
  sortTabsIntoColumns,
} from './layout';
import { brancherEnvironnement } from './environnement-fichier';
import { unpackProject } from './projix';
import { PROJIX_VIEW_TYPE, noteProjixDisposed, noteProjixResolved } from './openproject';
import { trace } from './suivi';

const l10n = vscode.l10n;

/**
 * Éditeur personnalisé des projets Kablix (`.projix`). Remplace le WebviewPanel
 * singleton historique : l'onglet EST le document .projix, ce qui donne le VRAI
 * point ● « non enregistré » NATIF de VS Code (sur la croix de fermeture),
 * Ctrl+S natif et le prompt de fermeture natif — impossibles avec un
 * WebviewPanel classique.
 *
 * Chaque document ouvre sa propre session SimulatorPanel (via createForHost),
 * qui garde toute la logique métier (simulation, débogage, exports, pont
 * réseau…). L'adaptateur SimulatorHost traduit le « non enregistré » interne en
 * event onDidChangeCustomDocument (→ ● natif).
 */

/**
 * Atelier VIERGE : pas un seul fil, aucun texte libre, et pas une seule pièce en
 * dehors de la carte elle-même. Un projet dans cet état ne contient RIEN à perdre — le fermer sans
 * rien enregistrer ne coûte pas une minute de travail.
 */
function schemaVierge(diagram: unknown, board: string): boolean {
  if (!diagram || typeof diagram !== 'object') return true;
  const d = diagram as { parts?: Array<{ type?: string } | null>; wires?: unknown[]; texts?: unknown[] };
  if ((d.wires?.length ?? 0) > 0) return false;
  // Un texte libre est du travail, même sans pièce ni fil.
  if ((d.texts?.length ?? 0) > 0) return false;
  // Un environnement décrit aussi.
  const env = (diagram as { environnement?: { texte?: unknown } }).environnement?.texte;
  if (typeof env === 'string' && env.trim() !== '') return false;
  return (d.parts ?? []).every((part) => part?.type === board);
}

/** Document .projix : juste l'URI + un miroir de l'état « modifié » de la
 *  session, pour que VS Code sache s'il reste des modifications. */
class ProjixDocument implements vscode.CustomDocument {
  public session: SimulatorPanel | undefined;
  /** URI d'un backup hot-exit à recharger au lieu du fichier disque (undefined
   *  en ouverture normale). */
  public backupUri: vscode.Uri | undefined;
  constructor(public readonly uri: vscode.Uri) {}
  dispose(): void {
    // La session est disposée via le onDidDispose du WebviewPanel (resolve).
  }
}

export class ProjixEditorProvider implements vscode.CustomEditorProvider<ProjixDocument> {
  // Source unique du type d'éditeur : `openproject.ts` le déclare, car le
  // repérage des onglets .projix doit rester testable sans tirer tout l'éditeur.
  public static readonly viewType = PROJIX_VIEW_TYPE;

  private readonly onDidChangeEmitter =
    new vscode.EventEmitter<vscode.CustomDocumentEditEvent<ProjixDocument>>();
  /** VS Code écoute cet event : chaque émission marque le document « modifié »
   *  (● natif) et alimente la pile undo/redo. */
  public readonly onDidChangeCustomDocument = this.onDidChangeEmitter.event;

  constructor(private readonly context: vscode.ExtensionContext) {}

  openCustomDocument(
    uri: vscode.Uri,
    openContext: vscode.CustomDocumentOpenContext
  ): ProjixDocument {
    const doc = new ProjixDocument(uri);
    // Hot-exit : VS Code fournit l'ID du backup à recharger (schéma non
    // enregistré sauvé par backupCustomDocument). On le mémorise pour que
    // resolveCustomEditor charge ce backup plutôt que le fichier disque.
    doc.backupUri = openContext.backupId
      ? vscode.Uri.parse(openContext.backupId)
      : undefined;
    return doc;
  }

  async resolveCustomEditor(
    document: ProjixDocument,
    panel: vscode.WebviewPanel
  ): Promise<void> {
    // Onglet vivant : l'icône Kablix distingue ainsi un onglet sain d'un onglet
    // fantôme laissé par un redémarrage de l'hôte d'extensions (openproject.ts).
    trace(`atelier : onglet résolu (${document.uri.scheme})`);
    noteProjixResolved(document.uri);
    panel.onDidDispose(() => {
      noteProjixDisposed(document.uri);
      trace('atelier : onglet fermé');
    });
    const extensionUri = this.context.extensionUri;
    panel.webview.options = {
      enableScripts: true,
      localResourceRoots: [
        vscode.Uri.joinPath(extensionUri, 'dist'),
        vscode.Uri.joinPath(extensionUri, 'media'),
      ],
    };
    // Le HTML (et le bundle webview de 4,7 Mo qu'il référence) est posé par le
    // constructeur de SimulatorPanel juste après (createForHost → getHtml). NE PAS
    // le poser ici en plus : l'affecter deux fois faisait recharger, reparser et
    // réévaluer le bundle DEUX fois à chaque ouverture d'onglet → .projix longs à
    // ouvrir (régression v2026.7.164). `webview.options` doit rester posé AVANT
    // (asWebviewUri exige localResourceRoots) — c'est le cas.

    // Titre posé par VS Code, mémorisé au premier barrage pour être restitué tel
    // quel si le fichier revient (corbeille, annulation).
    let nativeTitle: string | undefined;
    // Adaptateur hôte. Le point ● « non enregistré » NATIF est piloté par la
    // pile d'edits du CustomEditor : chaque édition utilisateur (onDocEdit) empile
    // un edit ; Ctrl+Z/Y natifs de VS Code appellent undo/redo, relayés à la
    // webview qui exécute le vrai historique. La pile VS Code reste ainsi le
    // reflet exact de « modifié depuis le dernier enregistrement ».
    const session = SimulatorPanel.createForHost(
      {
        get webview() {
          return panel.webview;
        },
        get viewColumn() {
          return panel.viewColumn;
        },
        get visible() {
          return panel.visible;
        },
        reveal: (column, preserveFocus) => panel.reveal(column, preserveFocus),
        dispose: () => panel.dispose(),
        onDidDispose: (listener, thisArgs, disposables) =>
          panel.onDidDispose(listener, thisArgs, disposables),
        // Colonne gérée par VS Code : pas d'équivalent onDidChangeViewState utile.
        onDidChangeViewState: () => undefined,
        // Le ● est piloté par onDocEdit + la pile d'edits, pas par le titre.
        setDirtyIndicator: () => undefined,
        // Projet supprimé du disque : VS Code barre le nom d'un onglet de TEXTE
        // orphelin, mais pas celui d'un éditeur personnalisé — le titre reste
        // « Horloge.projix » comme si de rien n'était. On barre donc nous-mêmes,
        // et on restitue à l'identique le titre que VS Code avait posé (il peut
        // contenir le dossier parent quand deux projets sont homonymes).
        setDeletedIndicator: (deleted) => {
          if (deleted) {
            nativeTitle ??= panel.title;
            panel.title = strikeThroughText(nativeTitle);
          } else if (nativeTitle !== undefined) {
            panel.title = nativeTitle;
            nativeTitle = undefined;
          }
        },
        onDocEdit: () => {
          this.onDidChangeEmitter.fire({
            document,
            label: l10n.t('Edit'),
            undo: () => document.session?.postUndo(),
            redo: () => document.session?.postRedo(),
          });
        },
      },
      this.context
    );
    document.session = session;
    session.bindDocument(document.uri);
    trace('atelier : session créée');

    // Priorité au backup hot-exit (schéma non enregistré restauré par VS Code) ;
    // sinon le fichier .projix sur disque ; untitled sans backup = atelier vide.
    const source = document.backupUri ?? document.uri;
    // État ● gravé dans le backup hot-exit (manifest.dirtyAtExit) : c'est l'état
    // « non enregistré » réel AU MOMENT de la fermeture, écrit par
    // backupCustomDocument. VS Code sauve un backup de CHAQUE onglet (même propre) ;
    // le drapeau distingue « vraiment modifié » de « juste sauvegardé » sans aucune
    // comparaison (approche fiable et instantanée).
    let restoreDirty = false;
    // Schéma restauré entièrement vide : rien à enregistrer, donc jamais de ●
    // (voir plus bas). Prudent par défaut : tant qu'on n'a pas LU un schéma
    // vierge, on considère qu'il y a quelque chose à protéger.
    let restoreVierge = false;
    if (source.scheme !== 'untitled') {
      const debut = Date.now();
      const origine = document.backupUri ? 'sauvegarde de session' : 'fichier';
      try {
        const bytes = await vscode.workspace.fs.readFile(source);
        trace(`atelier : ${origine} lu (${bytes.length} octets, ${Date.now() - debut} ms)`);
        if (bytes.length > 0) {
          if (document.backupUri) {
            try {
              const { manifest, diagram } = await unpackProject(bytes);
              restoreDirty = manifest.dirtyAtExit === true;
              restoreVierge = schemaVierge(diagram, manifest.board);
            } catch {
              restoreDirty = true; // backup illisible : prudence, ● affiché
            }
          }
          await session.loadProjixBytes(bytes, document.uri);
        } else if (document.backupUri) {
          restoreVierge = true; // backup vide : il n'y a rien à restaurer
        }
      } catch (err) {
        trace(`atelier : ${origine} illisible (${Date.now() - debut} ms)`, err);
        // fichier illisible / vide : atelier vide (l'utilisateur repart de zéro).
      }
    }
    // Untitled restauré : ● (aucun fichier de référence, tout est « non
    // enregistré »). Fichier restauré : ● seulement si dirtyAtExit était vrai.
    //
    // SAUF si le schéma restauré est VIERGE. VS Code sauve un backup de chaque
    // onglet, même intact : un « nouveau projet » jamais touché revenait donc
    // marqué ● à chaque rechargement de fenêtre, et réclamait un enregistrement
    // au moindre changement de dossier. Pire, ce faux ● se regravait dans le
    // backup suivant (dirtyAtExit), si bien que la demande revenait POUR
    // TOUJOURS, dans tous les dossiers ouverts ensuite (signalé par Frank).
    // Un atelier sans le moindre fil ni la moindre pièce ne perd rien à être
    // fermé : pas de ●, pas de question. Dès qu'il contient quelque chose, le
    // ● revient et le travail reste protégé comme avant.
    if (document.backupUri && !restoreVierge && (document.uri.scheme === 'untitled' || restoreDirty)) {
      setTimeout(() => session.markDirtyFromRestore(), 0);
    }

    // Disposition par défaut à la première ouverture de la session : explorateur
    // fermé, grille code/simulateur selon le côté mémorisé, groupe du simulateur
    // verrouillé (le code ouvert ensuite va dans l'AUTRE groupe, opposé à
    // Kablix). Idempotent/session (applyDefaultLayout).
    //
    // Comme en v163 (constructeur du panel singleton), le layout DOIT être posé
    // quand le groupe du .projix est le groupe ACTIF — sinon setEditorLayout est
    // écrasé (grille figée à 50/50) et lockEditorGroup verrouille le mauvais
    // groupe. En CustomEditor le panneau n'est pas actif dès resolveCustomEditor :
    // on attend donc `panel.active` (ou on agit tout de suite s'il l'est déjà).
    // Le programme du projet (manifest.codeFile) est montré JUSTE APRÈS la
    // disposition : le groupe du simulateur est alors verrouillé, l'onglet de
    // code part donc dans l'autre colonne, et le focus revient à Kablix.
    // La disposition est REPOSÉE après l'ouverture du code quand la seconde zone
    // vient seulement d'apparaître (tous les fichiers de code étaient fermés) :
    // la grille posée sur une zone vide ne survit pas, VS Code refermant les
    // groupes vides (voir settleLayoutAfterCode).
    // Première ouverture terminée (disposition posée, code montré) : à partir de
    // là, chaque retour de l'onglet au premier plan ramène AUSSI son programme
    // devant (revealCodeOnActivate). Avant, il ne se montrait qu'une fois.
    let ouvert = false;
    let actif = panel.active;
    let visible = panel.visible;
    panel.onDidChangeViewState(() => {
      const devientActif = panel.active && !actif;
      const devientVisible = panel.visible && !visible;
      actif = panel.active;
      visible = panel.visible;
      if (devientActif && ouvert) void session.revealCodeOnActivate(devientVisible);
    });
    // Onglet fermé PENDANT la disposition (elle attend VS Code plusieurs fois) :
    // lire `panel.viewColumn` lèverait « Webview is disposed ». Les étapes
    // restantes n'ont alors plus d'objet.
    let ferme = false;
    panel.onDidDispose(() => {
      ferme = true;
    });
    const layout = () => {
      void applyDefaultLayout(this.context)
        .then(async () => {
          if (ferme) return;
          // Disposition déjà posée dans la session : applyDefaultLayout n'a rien
          // fait. Un .projix ouvert depuis la colonne du CODE (zone active au
          // clic dans l'explorateur) y resterait : le verrou tomberait sur la
          // zone du code et le programme s'ouvrirait par-dessus l'atelier. On le
          // ramène de son côté (le tri replace aussi le verrou sur la zone Kablix).
          if (panel.viewColumn === codeColumn(this.context)) {
            await sortTabsIntoColumns(this.context);
          }
        })
        .then(() => (ferme ? undefined : lockSimulatorGroup()))
        .then(async () => {
          if (ferme) return;
          const groupsBefore = editorGroupCount();
          await session.revealPendingCodeFile();
          await settleLayoutAfterCode(this.context, groupsBefore);
        })
        .finally(() => {
          ouvert = true;
        });
    };
    if (panel.active) {
      setTimeout(layout, 80);
    } else {
      const once = panel.onDidChangeViewState(() => {
        if (!panel.active) return;
        once.dispose();
        setTimeout(layout, 80);
      });
    }
  }

  /** Ctrl+S natif : demande le schéma courant à la session et écrit le .projix. */
  async saveCustomDocument(
    document: ProjixDocument,
    _cancellation: vscode.CancellationToken
  ): Promise<void> {
    await document.session?.saveToDocument(document.uri);
  }

  async saveCustomDocumentAs(
    document: ProjixDocument,
    destination: vscode.Uri,
    _cancellation: vscode.CancellationToken
  ): Promise<void> {
    await document.session?.saveToDocument(destination);
  }

  async revertCustomDocument(document: ProjixDocument): Promise<void> {
    // Recharge le contenu du disque dans la webview (annule les modifications).
    if (document.uri.scheme === 'untitled') return;
    const bytes = await vscode.workspace.fs.readFile(document.uri);
    await document.session?.loadProjixBytes(bytes, document.uri);
  }

  async backupCustomDocument(
    document: ProjixDocument,
    backup: vscode.CustomDocumentBackupContext,
    _cancellation: vscode.CancellationToken
  ): Promise<vscode.CustomDocumentBackup> {
    // Hot-exit : écrit le schéma courant dans le fichier de backup fourni SANS
    // en faire la cible d'enregistrement (oneShot) — sinon les Ctrl+S/saves
    // suivants viseraient le backup (nom perdu, « enregistrer sous »). L'état ●
    // du moment est gravé dans le manifest (dirtyAtExit) pour la restauration.
    await document.session?.saveToDocument(
      backup.destination,
      true,
      document.session.isProjectDirty()
    );
    return {
      id: backup.destination.toString(),
      delete: async () => {
        try {
          await vscode.workspace.fs.delete(backup.destination);
        } catch {
          // déjà supprimé : rien à faire
        }
      },
    };
  }
}

/** Enregistre l'éditeur .projix. */
export function registerProjixEditor(context: vscode.ExtensionContext): void {
  brancherEnvironnement(context, (cle) => SimulatorPanel.parCleEnvironnement(cle));
  context.subscriptions.push(
    vscode.window.registerCustomEditorProvider(
      ProjixEditorProvider.viewType,
      new ProjixEditorProvider(context),
      {
        supportsMultipleEditorsPerDocument: false,
        webviewOptions: { retainContextWhenHidden: true },
      }
    )
  );
}
