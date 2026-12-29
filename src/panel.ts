import * as vscode from 'vscode';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { basename, join } from 'node:path';
const l10n = vscode.l10n;
import { buildWebviewHtml } from './webview-html';
import {
  compile,
  loadArtifact,
  loadPythonProgram,
  loadMicropythonRepl,
  CompileFailed,
  CliIntrouvable,
  chercherArduinoCli,
  type Board,
  type CompileResult,
  type ToolPaths,
} from './compiler';
import { EXT_ARDUINO_IDE, pistesArduinoIde } from './arduinoCliPistes';
import {
  BIBLIOTHEQUES_DE_BASE,
  candidatEvident,
  chercherBibliotheques,
  enTeteManquant,
  fourniParLaBase,
  installerBibliotheque,
  type Candidat,
} from './arduinoLibs';
import { AnalyseurPanel, type AnalyseurVersHote, type EtatAnalyseur } from './analyseur-panel';
import { AnalyseurJournal, csvExport, PROFONDEUR_DEFAUT, type VoieExport } from './analyseur-journal';
import {
  packProject,
  unpackProject,
  PROJIX_FORMAT_VERSION,
  type ProjixManifest,
  type ProjixDebugVars,
  type ProjixAnalyseur,
} from './projix';
import { controlerSysteme, lireSysteme, positionsDuSchema, renommerRepere, repereEffectif, reperesDuSchema, suivreDeplacements, typesDuSchema, type PlaceFeuille, type ProblemeSysteme } from './systeme';
import { paquetEmbarque, volumesDuSysteme } from './systemeVolumes';
import {
  resolveMicropythonFirmware,
  FirmwareCancelled,
  firmwareVariantOf,
  isWifiBoard,
} from './firmware';
import { showPartHelp } from './partHelp';
import { codeColumn, moveEditorToColumn, textTabColumn } from './layout';
import { defaultAppsDirPath, detectSvgEditor, svgEditorLaunch } from './svgEditorDetect';
import { syncArduinoIdeBoard } from './arduinoIde';
import { syncIntelliSense, remettreAuPoint } from './intellisense';
import { versionPublique } from './version';
import { PicoNetServer, enHexa, depuisHexa } from './netserver';

const ARTIFACT_EXTS = ['.hex', '.uf2', '.elf', '.bin'];

/** Vrai pour une carte de la famille AVR (Arduino : Uno / Nano / Mega). */
function isAvrBoard(board: Board): boolean {
  return board === 'uno' || board === 'nano' || board === 'mega';
}

/** Nom de fichier sans dossier ni extension (ex. « C:\…\Projet.projix » → « Projet »). */
function baseNameNoExt(fsPath: string): string {
  const name = fsPath.split(/[\\/]/).pop() ?? fsPath;
  return name.replace(/\.[^.]+$/, '');
}

/**
 * Dossier où le système range ses applications : la fenêtre de choix s'ouvre
 * là plutôt que dans le dernier dossier visité (souvent le projet).
 */
function defaultAppsDir(): vscode.Uri | undefined {
  const dir = defaultAppsDirPath();
  return dir ? vscode.Uri.file(dir) : undefined;
}

/**
 * Deux chemins désignent-ils le même fichier ? Windows ignore la casse et
 * accepte les deux séparateurs : `C:\Program Files\Inkscape\bin\inkscape.exe`
 * et `c:/Program Files/inkscape/bin/inkscape.exe` sont le même exécutable.
 */
function samePath(a: string, b: string): boolean {
  const norm = (p: string): string => {
    const clean = p.trim().replace(/[\\/]+/g, '/').replace(/\/+$/, '');
    return process.platform === 'win32' ? clean.toLowerCase() : clean;
  };
  return !!a.trim() && norm(a) === norm(b);
}

/** Clé du repli : le choix de l'éditeur SVG gardé par l'extension elle-même. */
const SVG_EDITOR_KEY = 'kablix.svgEditorPath';

/**
 * Mémoire globale de l'extension, confiée par `activate`. Elle sert de FILET au
 * réglage : elle, on peut toujours y écrire.
 */
let svgEditorMemory: vscode.Memento | undefined;

/** Branche le filet du choix de l'éditeur SVG (appelé une fois, à l'activation). */
export function useSvgEditorMemory(memory: vscode.Memento): void {
  svgEditorMemory = memory;
}

/**
 * Écrit le chemin retenu dans `kablix.svgEditorPath` (réglage utilisateur) et
 * VÉRIFIE la relecture : une écriture refusée (réglage verrouillé par une
 * stratégie, profil en lecture seule) doit se voir, sinon Kablix redemande
 * l'éditeur à chaque retouche sans qu'on sache pourquoi.
 *
 * Trois pièges faisaient crier « impossible d'enregistrer » alors que le réglage
 * ÉTAIT bien écrit (retour de Frank, v2026.7.250) :
 *   - on relisait la valeur EFFECTIVE, qu'un réglage de dossier ou de workspace
 *     masque : c'est `inspect().globalValue`, la valeur écrite, qui fait foi ;
 *   - on comparait les chemins au caractère près, alors que Windows ignore la
 *     casse et mélange `\` et `/` ;
 *   - on relisait trop tôt : le modèle de configuration se met à jour un tick
 *     après la promesse, d'où une deuxième chance avant de conclure.
 *
 * Restait un cas où l'écriture échoue SANS que rien ne soit cassé (retour de
 * Frank, v2026.7.255) : « kablix.svgEditorPath n'est pas une configuration
 * inscrite ». VS Code n'enregistre les réglages d'une extension qu'au
 * chargement de la fenêtre — installer un `.vsix` puis s'en servir tout de
 * suite laisse donc le réglage inconnu jusqu'au redémarrage suivant. D'où le
 * FILET : le choix est d'abord rangé dans la mémoire de l'extension, où rien ne
 * peut le refuser, et l'inscription est retentée au prochain démarrage
 * (`resolveSvgEditor`). Plus rien à signaler à l'utilisateur tant que le filet
 * a fait son office.
 */
async function rememberSvgEditor(fsPath: string): Promise<boolean> {
  // Le filet d'abord : quoi qu'il advienne du réglage, le choix est retenu.
  void svgEditorMemory?.update(SVG_EDITOR_KEY, fsPath);
  let cause = '';
  try {
    await vscode.workspace
      .getConfiguration('kablix')
      .update('svgEditorPath', fsPath, vscode.ConfigurationTarget.Global);
  } catch (err) {
    cause = err instanceof Error ? err.message : String(err);
  }
  for (let essai = 0; essai < 2; essai++) {
    const ecrit =
      vscode.workspace.getConfiguration('kablix').inspect<string>('svgEditorPath')?.globalValue ??
      '';
    if (samePath(ecrit, fsPath)) return true;
    await new Promise<void>((resolve) => setTimeout(resolve, 50));
  }
  if (svgEditorMemory) {
    // Le choix est sauf, l'utilisateur n'a rien à faire : une popup ne servirait
    // qu'à l'inquiéter. La trace reste dans le journal de l'extension.
    console.warn(`Kablix : réglage svgEditorPath non écrit (${cause || 'refus silencieux'}) —` +
      ' le choix est gardé par l’extension et sera réinscrit au prochain démarrage.');
    return true;
  }
  const message = l10n.t(
    'Kablix: could not save the SVG editor in the settings (kablix.svgEditorPath).'
  );
  const bouton = l10n.t('Open settings');
  void vscode.window
    .showWarningMessage(cause ? `${message} ${cause}` : message, bouton)
    .then((choix) => {
      if (choix === bouton) {
        void vscode.commands.executeCommand(
          'workbench.action.openSettings',
          'kablix.svgEditorPath'
        );
      }
    });
  return false;
}

/**
 * Demande l'application qui ouvrira les dessins SVG et la retient dans le
 * réglage `kablix.svgEditorPath`. Sans elle, Windows affiche sa fenêtre
 * « Comment voulez-vous ouvrir ce fichier ? » à chaque retouche, même quand
 * une application est associée aux SVG dans le système.
 */
export async function chooseSvgEditor(): Promise<string | null> {
  const picked = await vscode.window.showOpenDialog({
    canSelectMany: false,
    canSelectFiles: true,
    // macOS : une application est un dossier (.app), sans quoi rien n'est cliquable.
    canSelectFolders: process.platform === 'darwin',
    openLabel: l10n.t('Use this editor'),
    title: l10n.t('Choose the SVG editor'),
    defaultUri: defaultAppsDir(),
    filters:
      process.platform === 'win32'
        ? { [l10n.t('Applications')]: ['exe', 'com', 'bat', 'cmd'] }
        : undefined,
  });
  const fsPath = picked?.[0]?.fsPath;
  if (!fsPath) return null;
  await rememberSvgEditor(fsPath);
  vscode.window.showInformationMessage(l10n.t('Kablix: SVG editor set to {0}', fsPath));
  return fsPath;
}

/**
 * Chemin de l'éditeur SVG à employer : réglage déjà retenu, sinon celui que le
 * système associe aux .svg (Inkscape neuf fois sur dix) — trouvé tout seul et
 * retenu sans rien demander —, sinon la fenêtre de choix.
 */
async function resolveSvgEditor(): Promise<string> {
  const config = vscode.workspace.getConfiguration('kablix');
  const saved = (config.get<string>('svgEditorPath') ?? '').trim();
  if (saved && existsSync(saved)) return saved;
  if (!saved) {
    // Choix gardé par le filet quand le réglage n'était pas encore inscrit
    // (extension installée sans rechargement de fenêtre) : on le reprend, et
    // c'est l'occasion de l'inscrire pour de bon — la fenêtre a redémarré
    // depuis, le réglage existe maintenant.
    const filet = (svgEditorMemory?.get<string>(SVG_EDITOR_KEY) ?? '').trim();
    if (filet && existsSync(filet)) {
      await rememberSvgEditor(filet);
      return filet;
    }
  }
  if (saved) {
    // Application déplacée ou désinstallée : on en cherche une autre plutôt
    // que d'échouer en silence.
    vscode.window.showWarningMessage(l10n.t('Kablix: SVG editor not found ({0}).', saved));
  }
  const detected = await detectSvgEditor();
  if (detected) {
    // Trouvé : on l'inscrit dans les réglages, où il reste modifiable.
    await rememberSvgEditor(detected);
    return detected;
  }
  // Rien d'associé, rien d'installé aux emplacements connus : c'est la seule
  // situation où l'on dérange l'utilisateur, et on ouvre DIRECTEMENT le
  // sélecteur de fichiers (un message à boutons se referme tout seul).
  return (await chooseSvgEditor()) ?? '';
}

/** Ouvre un fichier dans l'éditeur SVG retenu (trouvé ou choisi au premier appel). */
async function openInSvgEditor(uri: vscode.Uri): Promise<void> {
  const exe = await resolveSvgEditor();
  if (exe) {
    const fallback = (): void => {
      void vscode.env.openExternal(uri);
    };
    try {
      // Paquet .app de macOS, script .bat de Windows ou exécutable ordinaire :
      // la ligne de lancement n'est pas la même.
      const { cmd, args } = svgEditorLaunch(exe, uri.fsPath);
      // Processus détaché : l'éditeur survit à la fermeture de VS Code, et son
      // écriture du fichier est ce que la surveillance guette.
      const child = spawn(cmd, args, { detached: true, stdio: 'ignore' });
      child.on('error', () => {
        vscode.window.showWarningMessage(l10n.t('Kablix: could not start {0}.', exe));
        fallback();
      });
      child.unref();
      return;
    } catch {
      fallback();
      return;
    }
  }
  // Repli : application par défaut du système, puis éditeur de VS Code.
  const opened = await vscode.env.openExternal(uri);
  if (!opened) await vscode.commands.executeCommand('vscode.open', uri);
}

/** Requête du pont réseau Pico W (forme miroir de NetRequest côté webview). */
interface NetBridgeRequest {
  id: number;
  m?: string;
  url?: string;
  headers?: Record<string, string>;
  body?: string;
  /** Prise TCP tenue par l'hôte : le script fait le serveur (cf. netserver.ts). */
  op?: 'listen' | 'accept' | 'recv' | 'send' | 'close' | 'unlisten' | 'apinfo';
  port?: number;
  cid?: number;
  n?: number;
  /** Octets à écrire, en hexadécimal. */
  data?: string;
}
const CUSTOM_PARTS_KEY = 'kablix.customParts';
/** Préréglages de modèles de simulation importés dans le créateur (.json). */
const SIM_MODELS_KEY = 'kablix.simModels';
const UI_STATE_KEY = 'kablix.uiState';
/** Dernière colonne d'éditeur du simulateur (rouvert au même endroit). */
const LAST_COLUMN_KEY = 'kablix.lastColumn';
/** Chemin du dernier .projix ouvert/enregistré (rouvert au démarrage). */
const LAST_PROJECT_KEY = 'kablix.lastProject';
/** Succès (badges, protocoles vus, lancements du jour) : suivent l'élève d'un projet à l'autre. */
const SUCCES_KEY = 'kablix.succes';
/** ≤ v2026.7.193 : masquages rangés dans l'état global, par programme. Lu en
 *  REPLI uniquement (migration) — les réglages vivent désormais dans le .projix. */
const HIDDEN_VARS_KEY = 'kablix.hiddenVars';

/**
 * Gère le panneau webview du simulateur. Un seul panneau est ouvert à la fois ;
 * un nouvel appel le révèle au lieu d'en créer un second.
 */
/**
 * Enveloppe hôte de l'atelier. Deux implémentations :
 *  - `WebviewPanel` natif de VS Code (panneau historique, point ● simulé dans le
 *    titre), qui satisfait déjà cette interface ;
 *  - un adaptateur `CustomEditor` (ProjixEditorProvider) qui traduit le point ●
 *    en état « modifié » NATIF de l'onglet (onDidChangeCustomDocument).
 * `setDirtyIndicator` centralise l'affichage du « non enregistré » : le titre
 * pour le WebviewPanel, l'event dirty natif pour le CustomEditor.
 */
export interface SimulatorHost {
  readonly webview: vscode.Webview;
  readonly viewColumn: vscode.ViewColumn | undefined;
  /** Onglet à l'écran. Un onglet restauré mais caché ne charge sa page qu'une
   *  fois affiché : tant qu'il est caché, l'absence de « ready » est normale. */
  readonly visible: boolean;
  reveal(column?: vscode.ViewColumn, preserveFocus?: boolean): void;
  dispose(): void;
  onDidDispose(listener: () => void, thisArgs: unknown, disposables: vscode.Disposable[]): void;
  onDidChangeViewState(
    listener: () => void,
    thisArgs: unknown,
    disposables: vscode.Disposable[]
  ): void;
  /** Titre de base (sans le ●) + état « non enregistré » : l'hôte choisit le rendu. */
  setDirtyIndicator(dirty: boolean, baseTitle: string): void;
  /** Le .projix ouvert a été SUPPRIMÉ du disque : son nom est barré dans l'onglet
   *  de VS Code (demande de Frank). L'hôte choisit le rendu — l'onglet d'un
   *  éditeur de TEXTE est barré nativement par VS Code, celui d'un éditeur
   *  personnalisé ne l'est pas. */
  setDeletedIndicator?(deleted: boolean): void;
  /** Édition utilisateur signalée par la webview : le CustomEditor empile un edit
   *  (point ● natif + Ctrl+Z natif). Optionnel (le WebviewPanel legacy l'ignore). */
  onDocEdit?(): void;
}

/**
 * Texte BARRÉ dans un titre d'onglet. Un titre d'onglet est du texte brut : ni
 * balise, ni style. Le seul barré possible est typographique — une combinante
 * posée après chaque caractère, qui trace le trait dans la police elle-même.
 * Les espaces sont laissés tranquilles (le trait flotterait tout seul entre
 * deux mots).
 *
 * La marque est le « combining SHORT stroke overlay » (U+0335), et surtout PAS
 * le long (U+0336) : aucune police d'interface Windows n'a le glyphe U+0336,
 * le repli le pose SOUS la ligne de base et le barré se lit comme un souligné
 * (constaté par Frank sur l'onglet). U+0335, lui, tombe à mi-hauteur.
 */
export function strikeThroughText(text: string): string {
  const STROKE = '̵';
  return [...text].map((ch) => (ch === ' ' ? ch : ch + STROKE)).join('');
}

/**
 * Empreinte du contenu d'un composant tel qu'il partira dans le .kompix.
 * Un tableau ORDONNÉ, pas un objet : l'ordre des clés d'un objet varie selon
 * d'où vient la pièce, et deux copies identiques passeraient pour différentes.
 */
function kompixSignature(p: any): string {
  return JSON.stringify([
    p.type, p.label, p.kind, p.category, p.pins, p.pinRoles, p.attrs, p.params,
    p.control ?? null, p.innerOffset ?? null, p.extAnchor ?? null, p.intAnchor ?? null,
    p.svg, p.innerSvg ?? null, p.behaviorScript ?? null,
  ]);
}

export class SimulatorPanel {
  public static readonly viewType = 'kablix.simulator';
  private static current: SimulatorPanel | undefined;
  /** Tous les ateliers ouverts : cible d'un rafraîchissement de palette. */
  private static panels = new Set<SimulatorPanel>();
  /** Dernière session ayant interagi (onglet .projix actif) : cible des
   *  commandes globales (Enregistrer, Import/Export Wokwi…) en mode CustomEditor. */
  private static lastActive: SimulatorPanel | undefined;
  /** Bibliothèque de composants .kompix (injectée par extension.ts). */
  public static library: any; // Type KompixLibrary, mais import circulaire à éviter
  /** Types de composants réellement envoyés à CETTE webview (voir saveCustomPartsAsKompix). */
  private sentCustomPartTypes = new Set<string>();

  /** Session de l'atelier actuellement au premier plan (CustomEditor), sinon le
   *  panneau singleton historique s'il existe. undefined si rien n'est ouvert. */
  public static active(): SimulatorPanel | undefined {
    return SimulatorPanel.lastActive ?? SimulatorPanel.current;
  }

  /** Révèle l'onglet de cette session (sans le déplacer). Faux si l'onglet
   *  n'existe plus (« Webview is disposed ») : à l'appelant d'en ouvrir un. */
  public reveal(): boolean {
    try {
      this.panel.reveal(undefined, false);
      return true;
    } catch {
      return false;
    }
  }

  /** Ferme l'onglet de cette session (utilisé pour remplacer un onglet
   *  « nouveau projet » vierge par un fichier qu'on vient d'ouvrir). */
  public closeTab(): void {
    this.panel.dispose();
  }

  /** Ctrl+Z / Ctrl+Y natifs du CustomEditor : relaie l'annulation/rétablissement
   *  à la pile d'historique de la webview (qui exécute le vrai undo/redo). */
  public postUndo(): void {
    this.post({ type: 'undo' });
  }
  public postRedo(): void {
    this.post({ type: 'redo' });
  }

  /** Restauration hot-exit depuis un backup : le schéma chargé n'est PAS aligné
   *  sur le disque → remet le point ● « non enregistré » (webview + pile VS Code). */
  public markDirtyFromRestore(): void {
    this.markProjectDirty();
  }

  /** Marque le projet « non enregistré » depuis l'hôte : point ● natif (edit
   *  empilé dans le CustomEditor), titre et état de la webview alignés. Sert aux
   *  changements qui ne passent pas par le schéma — restauration hot-exit,
   *  réglages du panneau de débogage (v203). */
  private markProjectDirty(): void {
    this.projectDirty = true;
    this.updateTitle();
    this.post({ type: 'setDirty', dirty: true });
    this.panel.onDocEdit?.();
  }

  /**
   * Carte courante. Passe par ici pour TOUS les chemins (choix dans la webview,
   * ouverture d'un projet, restauration d'un onglet) : une carte Arduino est
   * aussitôt reportée dans l'extension « Arduino VS Code IDE » si elle est
   * installée, pour que le sketch .ino soit reconnu sans la re-choisir là-bas.
   *
   * Dans la foulée, l'analyse de code est mise au point pour cette carte
   * (intellisense.ts) : c_cpp_properties.json régénéré côté .ino, déclarations
   * MicroPython montrées à Pylance côté Pico. L'ordre compte — la carte doit
   * être écrite dans arduino.yaml AVANT que l'extension d'en face la relise.
   */
  /** Carte du dessin (lue par « Mettre le même firmware sur la carte réelle »). */
  public get board(): Board {
    return this.currentBoard;
  }

  private setCurrentBoard(board: Board): void {
    this.currentBoard = board;
    const hint = this.codeFileUri ?? this.projectUri ?? this.documentUri;
    void syncArduinoIdeBoard(board, hint).then(() => syncIntelliSense(board, hint));
  }


  /**
   * Commande « remettre l'analyse de code au point » : refait le travail de
   * intellisense.ts pour la carte courante, même s'il a déjà eu lieu, et rend
   * un compte rendu à afficher.
   */
  public fixIntelliSense(): Promise<string> {
    const hint = this.codeFileUri ?? this.projectUri ?? this.documentUri;
    return remettreAuPoint(this.currentBoard, hint);
  }

  /** URI du document lié (fichier .projix ou untitled). */
  public getDocumentUri(): vscode.Uri | undefined {
    return this.documentUri;
  }

  /** Fichier de programme lié au projet (rapport « Signaler un problème »). */
  public getCodeFileUri(): vscode.Uri | undefined {
    return this.codeFileUri;
  }

  /** Le projet a-t-il des modifications non enregistrées ? (backup hot-exit) */
  public isProjectDirty(): boolean {
    return this.projectDirty;
  }

  /** Colonne d'éditeur où vit cet onglet (pour rouvrir un fichier à sa place). */
  public getViewColumn(): vscode.ViewColumn | undefined {
    return this.panel.viewColumn;
  }

  /** Onglet « nouveau projet » vierge : untitled ET jamais modifié. Un tel onglet
   *  peut être remplacé par l'ouverture d'un fichier (au lieu d'un nouvel onglet). */
  public isPristineUntitled(): boolean {
    return this.documentUri?.scheme === 'untitled' && !this.projectDirty;
  }

  private readonly panel: SimulatorHost;
  private readonly extensionUri: vscode.Uri;
  private readonly context: vscode.ExtensionContext;
  private readonly disposables: vscode.Disposable[] = [];
  /** Compteur de sessions : identifie un atelier encore sans .projix. */
  private static sessionSeq = 0;
  /** Identifiant de cette session (clé de son onglet d'analyseur). */
  private readonly panelId = ++SimulatorPanel.sessionSeq;
  /**
   * Prise TCP tenue pour le compte d'un script Pico W qui fait le serveur.
   * Créée à la première demande du script, jamais avant : tant qu'aucun
   * programme n'appelle `socket.listen()`, aucun port n'est ouvert.
   */
  private netServer: PicoNetServer | undefined;
  /** Dernière adresse annoncée, pour ne le dire qu'une fois. */
  private netServerAnnounced = '';
  private currentBoard: Board = 'uno';
  /** Nom de base du projet (sans extension) : dernier .projix enregistré/ouvert, pour nommer l'export SVG. */
  private projectBaseName: string | undefined;
  /** Chemin complet du .projix courant (ouvert ou enregistré) : cible du bouton
   *  Enregistrer, qui écrit directement sans boîte de dialogue. */
  private projectUri: vscode.Uri | undefined;
  /** Composants de bibliothèque GRAVÉS dans le .projix ouvert, par type. Seule
   *  définition d'un composant posé mais absent de la bibliothèque du poste :
   *  sans elle, réenregistrer le projet effaçait la définition (`customParts: []`)
   *  et le fichier se rouvrait ailleurs amputé du composant et de ses fils
   *  (projet « chauffage », 16/11/2026). */
  private embarquesDuProjet = new Map<string, unknown>();
  /** DOCUMENT SYSTÈME du .projix ouvert (piste 11 : montage 3D, `system.json`)
   *  et ses fichiers (`system/`). Kablix ne l'édite pas encore : gardé BRUT et
   *  regravé tel quel, sans quoi un simple réenregistrement depuis Kablix
   *  effacerait le montage fait dans Kompix Editor. */
  private systemeDuProjet: { brut: unknown; fichiers: Array<{ path: string; data: Uint8Array }> } | undefined;
  /** Positions des composants de la feuille au dernier relevé : le montage 3D
   *  suit leurs déplacements (`suivreDeplacements`). Absent = premier relevé. */
  private planSysteme: Map<string, PlaceFeuille> | undefined;
  /** Modifications du schéma non encore enregistrées (signalées par la webview) :
   *  ● dans le titre de l'onglet tant que c'est vrai, garde-fou avant d'ouvrir un
   *  autre projet. */
  private projectDirty = false;
  /** Dernier schéma reçu de la webview tant que le projet est « sale » : sert à
   *  proposer un enregistrement si l'onglet est fermé sans avoir enregistré. */
  private pendingDiagram: unknown;
  private pendingBoard: Board | undefined;
  /** L'utilisateur a choisi « Continuer sans enregistrer » : la prochaine
   *  fermeture ne rouvre plus (évite une boucle de réouverture). Remis à false
   *  dès qu'une nouvelle modification survient (le projet redevient à protéger). */
  private discardAccepted = false;
  /** État transféré à un panneau rouvert après une fermeture « modifications non
   *  enregistrées » : le nouveau panneau recharge ce schéma et propose de l'enregistrer. */
  private static pendingReopen:
    | {
        diagram: unknown;
        board: Board | undefined;
        projectUri: vscode.Uri | undefined;
        projectBaseName: string | undefined;
        codeFileUri: vscode.Uri | undefined;
        systeme?: SimulatorPanel['systemeDuProjet'];
      }
    | undefined;
  /** Fichier source actuellement chargé dans le simulateur (.py ou source C ; pas les artefacts). */
  private currentSourceUri: vscode.Uri | undefined;
  /** Fichier de code choisi explicitement (chip du canvas) ; sinon le fichier actif sert. */
  private codeFileUri: vscode.Uri | undefined;
  /** Référence de fichier de code d'un .projix ouvert mais INTROUVABLE sur ce
   *  poste : ▶ refuse alors de compiler l'éditeur actif à la place (on
   *  compilerait le fichier d'un AUTRE projet sans que l'utilisateur le voie). */
  private missingCodeFileRef: string | undefined;
  /** Fichier de code d'un projet qui vient d'être chargé, à MONTRER dès que la
   *  disposition est posée (voir revealPendingCodeFile). */
  private pendingCodeReveal: vscode.Uri | undefined;
  /** Décoration de la ligne en pause (créée à la demande, détruite avec le panneau). */
  private debugLineDecoration: vscode.TextEditorDecorationType | undefined;
  /**
   * ANALYSEUR LOGIQUE. L'onglet de l'analyseur est une autre webview : deux
   * webviews ne se parlent pas, l'extension est leur seul point commun. Elle
   * garde donc ici les voies déclarées et la dernière capture, pour pouvoir
   * remplir un onglet ouvert APRÈS le début d'un run (ou rouvert le lendemain).
   */
  private analyseurVoies: unknown[] = [];
  /** Dernière capture de l'analyseur : ce que l'onglet réaffiche hors simulation. */
  private analyseurCapture: unknown | null = null;
  /** Réglages de l'analyseur (déclenchement, décodage) à écrire dans le .projix. */
  private analyseurReglages: unknown | null = null;
  /** Vrai entre `analyseurDepart` et `analyseurArret` : un onglet qui naît en plein run doit le savoir. */
  private analyseurEnCours = false;
  /**
   * Clé sous laquelle l'onglet d'analyseur est rangé. Elle vaut l'URI du
   * .projix, donc un « enregistrer sous » la CHANGE : on garde la précédente
   * pour pouvoir réétiqueter l'onglet déjà ouvert au lieu d'en perdre la trace.
   */
  private analyseurCleRangee: string | undefined;
  /** Vrai dès que l'onglet d'analyseur de cet atelier a été vu ouvert. */
  private analyseurDejaOuvert = false;
  /** Dernier état d'onglet dit à la page (`ouvert/rouvrable`) : pas de message en double. */
  private analyseurSignal = '';
  /** Dessins du créateur ouverts dans l'éditeur SVG du système (surveillés). */
  private svgWatches = new Map<
    'ext' | 'int',
    { uri: vscode.Uri; mtime: number; timer: ReturnType<typeof setInterval> }
  >();
  /**
   * Signature de la dernière compilation réussie (chemin + date de modification
   * + carte). Permet à ▶ de ne recompiler que si le source a changé.
   */
  private lastCompiled: { path: string; mtime: number; board: Board } | undefined;

  /**
   * Colonne d'ouverture. On rouvre dans la dernière colonne utilisée (si elle
   * existe encore) pour retrouver l'emplacement — et donc, autant que possible,
   * la taille — du dernier affichage ; sinon, un nouveau groupe à droite.
   * (La taille en pixels d'un éditeur webview n'est pas réglable par l'API
   * d'extension : VS Code gère la disposition des groupes.)
   */
  private static targetColumn(context: vscode.ExtensionContext): vscode.ViewColumn {
    const groups = vscode.window.tabGroups.all;
    const maxCol = groups.length === 0 ? 1 : Math.max(...groups.map((g) => g.viewColumn)) + 1;
    const saved = context.globalState.get<number>(LAST_COLUMN_KEY);
    if (saved && saved >= 1 && saved <= maxCol) return saved as vscode.ViewColumn;
    if (groups.length === 0) return vscode.ViewColumn.One;
    return Math.min(maxCol, 9) as vscode.ViewColumn;
  }

  public static createOrShow(context: vscode.ExtensionContext): SimulatorPanel {
    if (SimulatorPanel.current) {
      // Déjà ouvert : on le révèle là où il est (sans le déplacer).
      SimulatorPanel.current.panel.reveal(undefined, false);
      return SimulatorPanel.current;
    }

    const column = SimulatorPanel.targetColumn(context);

    const extensionUri = context.extensionUri;
    const panel = vscode.window.createWebviewPanel(
      SimulatorPanel.viewType,
      l10n.t('Kablix — Simulator'),
      column,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
        localResourceRoots: [
          vscode.Uri.joinPath(extensionUri, 'dist'),
          vscode.Uri.joinPath(extensionUri, 'media'),
        ],
      }
    );

    SimulatorPanel.current = new SimulatorPanel(wrapWebviewPanel(panel), context);
    return SimulatorPanel.current;
  }

  /** Instancie une session pilotée par un hôte quelconque (WebviewPanel ou
   *  CustomEditor). Utilisé par le ProjixEditorProvider. */
  public static createForHost(host: SimulatorHost, context: vscode.ExtensionContext): SimulatorPanel {
    return new SimulatorPanel(host, context);
  }

  public static dispose(): void {
    SimulatorPanel.current?.panel.dispose();
  }

  /**
   * Chemin du dernier .projix ouvert/enregistré (pour le rouvrir au démarrage),
   * ou undefined si aucun projet n'a encore été enregistré/ouvert. Le fichier
   * peut avoir été déplacé/supprimé depuis : l'appelant vérifie son existence.
   */
  public static lastProjectUri(context: vscode.ExtensionContext): vscode.Uri | undefined {
    const p = context.globalState.get<string>(LAST_PROJECT_KEY);
    return p ? vscode.Uri.file(p) : undefined;
  }

  /** Mémorise le .projix courant comme « dernier projet » (rouvert au démarrage). */
  private rememberLastProject(uri: vscode.Uri): void {
    void this.context.globalState.update(LAST_PROJECT_KEY, uri.fsPath);
  }

  // --- Façade CustomEditor (ProjixEditorProvider) -----------------------------

  /** Résout la sauvegarde en cours demandée par le CustomEditor (Ctrl+S natif). */
  private pendingSaveResolve: (() => void) | undefined;

  /** Cible d'écriture directe imposée par le CustomEditor (l'URI du document) :
   *  quand elle est posée, Enregistrer n'ouvre jamais de boîte de dialogue. */
  private documentUri: vscode.Uri | undefined;

  /** Le CustomEditor lie la session à un fichier .projix (ou untitled) : écriture
   *  directe dans ce fichier, sans dialogue. Untitled → dialogue au 1er save. */
  public bindDocument(uri: vscode.Uri): void {
    this.documentUri = uri;
    if (uri.scheme !== 'untitled') {
      this.projectUri = uri;
      this.projectBaseName = baseNameNoExt(uri.fsPath);
    }
  }

  /** Charge un .projix déjà lu en octets (ouverture par le CustomEditor). */
  public async loadProjixBytes(bytes: Uint8Array, uri: vscode.Uri): Promise<void> {
    await this.openProjectFromBytes(bytes, uri);
  }

  /** Écriture ponctuelle vers une cible qui NE devient PAS la cible courante
   *  (utilisé pour le backup hot-exit du CustomEditor). */
  private oneShotTarget: vscode.Uri | undefined;

  /** Drapeau « modifications non enregistrées » à graver dans le PROCHAIN backup
   *  hot-exit (manifest.dirtyAtExit) : posé par saveToDocument(oneShot), consommé
   *  par buildProjixBytes. undefined = enregistrement normal (pas de drapeau). */
  private backupDirtyFlag: boolean | undefined;

  /** Save d'un untitled nommé d'après le code : après écriture réussie, il faut
   *  remplacer l'onglet untitled par le vrai fichier (ouverture + fermeture). */
  private pendingReopenAfterSave = false;

  /** Un enregistrement doit-il court-circuiter le save natif pour proposer le nom
   *  du fichier de code ? Vrai si le document est ENCORE untitled et qu'un code
   *  est associé — sinon (fichier .projix déjà nommé, ou aucun code) le save
   *  natif de VS Code convient. */
  private shouldSaveUntitledWithCodeName(): boolean {
    return (
      this.documentUri?.scheme === 'untitled' &&
      this.codeFileUri !== undefined
    );
  }

  /** Enregistrement « intelligent » d'un onglet .projix (bouton Enregistrer ou
   *  Ctrl+S). Untitled + code associé → save maison (nom par défaut = celui du
   *  code) puis remplacement de l'onglet untitled par le vrai fichier. Sinon →
   *  save natif de VS Code (le nom est déjà connu ou n'a pas de code à proposer). */
  public saveSmart(saveAs = false): void {
    if (this.shouldSaveUntitledWithCodeName()) {
      this.pendingReopenAfterSave = true;
      // saveAs importe peu ici : untitled ⇒ dialogue de toute façon.
      void saveAs;
      this.post({ type: 'requestSaveProject' });
    } else {
      void vscode.commands.executeCommand(
        saveAs ? 'workbench.action.files.saveAs' : 'workbench.action.files.save'
      );
    }
  }

  /** Ctrl+S natif du CustomEditor : demande le schéma à la webview puis écrit le
   *  .projix. La promesse se résout quand l'écriture est confirmée.
   *  `oneShot` : écrit vers `target` sans en faire la cible permanente (backup).
   *  `backupDirty` : état ● au moment du backup, gravé dans le manifest. */
  public saveToDocument(target?: vscode.Uri, oneShot = false, backupDirty?: boolean): Promise<void> {
    return new Promise<void>((resolve) => {
      this.pendingSaveResolve = resolve;
      if (oneShot) {
        this.oneShotTarget = target;
        this.backupDirtyFlag = backupDirty;
      } else if (target) {
        this.documentUri = target;
      }
      // La webview renvoie le schéma via le message 'saveProject' (voir onMessage).
      this.post({ type: 'requestSaveProject' });
    });
  }

  /**
   * Lancement de la simulation : le schéma doit être sur le disque, comme le
   * fichier de code (demande de Frank — on ne simule pas une version périmée).
   * Le code, lui, est enregistré par `compileActiveFile` (`doc.save()`).
   *
   * On passe par le save **natif** de VS Code plutôt que d'écrire nous-mêmes :
   * sans lui, l'onglet garderait son point ● et proposerait « enregistrer sous »
   * à la fermeture. Un projet **jamais enregistré** (untitled, sans nom) est
   * laissé tel quel : ouvrir une boîte de dialogue bloquerait le ▶.
   */
  private async saveProjectBeforeRun(): Promise<void> {
    if (!this.projectDirty) return;
    const doc = this.documentUri;
    if (doc && doc.scheme !== 'untitled') {
      try {
        // L'URI en argument évite de dépendre de l'onglet ACTIF (le ▶ peut venir
        // d'un raccourci alors que le curseur est dans le fichier de code).
        await vscode.commands.executeCommand('workbench.action.files.save', doc);
      } catch {
        // Fichier verrouillé, disque plein… : on lance quand même la simulation.
      }
      return;
    }
    // Panneau ouvert hors CustomEditor mais .projix déjà nommé : écriture directe.
    if (!doc && this.projectUri && this.pendingDiagram !== undefined) {
      await this.saveProject(this.pendingDiagram, this.pendingBoard);
    }
  }

  /**
   * Compile ou charge le fichier actif selon son type :
   *   .py → firmware MicroPython du workspace + injection du script ;
   *   .hex/.uf2/.elf/.bin → artefact chargé directement ;
   *   sinon → compilation via la toolchain locale pour la carte courante.
   */
  public async compileActiveFile(onlyIfChanged = false): Promise<void> {
    await this.saveProjectBeforeRun();
    // Fichier choisi explicitement (chip du canvas) en priorité, sinon l'éditeur actif.
    let doc: vscode.TextDocument | undefined;
    if (this.codeFileUri) {
      try {
        doc = await vscode.workspace.openTextDocument(this.codeFileUri);
      } catch {
        doc = undefined; // fichier déplacé/supprimé : repli sur l'éditeur actif
      }
    }
    // Projet ouvert dont le fichier de code est introuvable : PAS de repli sur
    // l'éditeur actif (on lancerait le fichier d'un autre projet en silence).
    if (!doc && this.missingCodeFileRef) {
      this.post({ type: 'status', text: l10n.t('Ready') });
      vscode.window.showErrorMessage(
        l10n.t(
          'Kablix: the project code file "{0}" was not found on this computer. Click the 📄 chip to choose the file to run.',
          this.missingCodeFileRef
        )
      );
      return;
    }
    doc ??= vscode.window.activeTextEditor?.document;
    if (!doc) {
      // Ni fichier choisi ni éditeur actif : on simule quand même le montage
      // (alimentations, piles, instruments…), avec un microcontrôleur à vide
      // (Frank, 02/10 : « si pas de carte ou pas de code : pas de simulation.
      // Change ça »).
      this.post({ type: 'lintSource', text: null });
      this.post({ type: 'runBlank' });
      return;
    }
    await doc.save();
    const filePath = doc.uri.fsPath;
    const ext = filePath.slice(filePath.lastIndexOf('.')).toLowerCase();
    // Linter électronique : le texte du code part vers la webview AVANT le
    // lancement (elle le relit face au schéma). Artefacts binaires : rien à relire.
    this.post({
      type: 'lintSource',
      text: ['.ino', '.cpp', '.c', '.py'].includes(ext) ? doc.getText() : null,
      lang: ext === '.py' ? 'py' : 'cpp',
    });

    // ▶ : si le source n'a pas changé depuis la dernière compilation (même
    // fichier, même date, même carte), inutile de recompiler — on relance le
    // binaire déjà en cache dans la webview. Les artefacts directs (.hex/.uf2…)
    // ne se recompilent jamais : ils sont toujours relancés tels quels.
    if (onlyIfChanged && this.lastCompiled) {
      const isArtifact = ARTIFACT_EXTS.includes(ext);
      const mtime = await this.mtimeOf(doc.uri);
      const unchanged =
        this.lastCompiled.path === filePath &&
        this.lastCompiled.board === this.currentBoard &&
        (isArtifact || (mtime !== undefined && mtime === this.lastCompiled.mtime));
      if (unchanged) {
        this.post({ type: 'runCached' });
        return;
      }
    }
    // Mémorise le source pour les points d'arrêt et le surlignage ; pas de suivi pour les artefacts.
    this.currentSourceUri = ARTIFACT_EXTS.includes(ext) ? undefined : doc.uri;
    // Le fichier compilé devient le fichier de code affiché (et réutilisé ensuite).
    this.setCodeFile(doc.uri);

    this.post({ type: 'status', text: l10n.t('Preparing…') });
    try {
      let result: CompileResult;
      if (ext === '.py') {
        // Chaque carte a SON firmware (RP2040/RP2350, Wi-Fi ou non).
        const firmware = await resolveMicropythonFirmware(
          this.context,
          firmwareVariantOf(this.currentBoard)
        );
        // Pont réseau réel : activé pour les cartes Wi-Fi si le réglage l'autorise.
        const netBridge =
          isWifiBoard(this.currentBoard) &&
          vscode.workspace.getConfiguration('kablix').get<boolean>('picowNetworkBridge', true);
        result = loadPythonProgram(firmware, doc.getText(), netBridge, filePath);
      } else if (ARTIFACT_EXTS.includes(ext)) {
        result = loadArtifact(filePath);
      } else {
        const board = this.currentBoard;
        const toolPaths = this.toolPaths();
        // Cache disque : un croquis inchangé n'est pas recompilé, même après un
        // rechargement de la fenêtre (le mémo `lastCompiled`, lui, est perdu).
        const cacheDir = join(this.context.globalStorageUri.fsPath, 'cache-compilation');
        result = await vscode.window.withProgress(
          { location: vscode.ProgressLocation.Notification, title: l10n.t('Kablix: compiling ({0})…', board) },
          () => compile(board, filePath, this.extensionUri.fsPath, toolPaths, cacheDir)
        );
      }
      // Compilation/chargement réussi : mémorise la signature pour que ▶ puisse
      // sauter une recompilation tant que le source n'a pas changé.
      // Infos de débogage ratées : pas de mémo, le ▶ suivant recompile et retente.
      const mtime = await this.mtimeOf(doc.uri);
      const debugRate = result.payload.format === 'avr-progmem' && result.payload.debugNote === 'failed';
      this.lastCompiled =
        mtime !== undefined && !debugRate
          ? { path: filePath, mtime, board: this.currentBoard }
          : undefined;
      this.runProgram(result, filePath.split(/[\\/]/).pop() ?? filePath);
    } catch (err) {
      // L'utilisateur a renoncé à fournir un firmware : pas un échec, on se tait.
      if (err instanceof FirmwareCancelled) {
        this.post({ type: 'status', text: l10n.t('Ready') });
        return;
      }
      this.reportError(err);
    }
  }

  /**
   * Démarre le firmware MicroPython seul (sans script) : le raw REPL n'est
   * jamais engagé côté moteur, le moniteur série devient un vrai REPL
   * interactif (bouton « REPL » de la barre de simulation).
   */
  public async startReplMode(): Promise<void> {
    this.post({ type: 'lintSource', text: null }); // REPL : pas de code à relire
    await this.saveProjectBeforeRun();
    try {
      const firmware = await resolveMicropythonFirmware(
        this.context,
        firmwareVariantOf(this.currentBoard)
      );
      const result = loadMicropythonRepl(firmware);
      this.lastCompiled = undefined; // repli sûr : ▶ recompilera au lieu de relancer ce firmware nu
      this.post({ type: 'runProgram', ...result.payload });
      if (result.log) console.log(`[Kablix] ${result.log}`);
    } catch (err) {
      if (err instanceof FirmwareCancelled) {
        this.post({ type: 'status', text: l10n.t('Ready') });
        return;
      }
      this.reportError(err);
    }
  }

  /**
   * Détecte l'artefact compilé le plus récent du workspace pour la carte
   * courante (.hex pour l'Uno via .vscode/arduino.json ou scan ; .uf2 dans
   * build/ pour le Pico) et le lance dans le simulateur.
   */
  public async loadWorkspaceArtifact(): Promise<void> {
    this.post({ type: 'lintSource', text: null }); // binaire direct : pas de code à relire
    await this.saveProjectBeforeRun();
    try {
      const board = this.currentBoard;
      const file =
        isAvrBoard(board) ? await this.findNewestHex() : await this.findNewestUf2();
      if (!file) {
        vscode.window.showWarningMessage(
          isAvrBoard(board)
            ? l10n.t('Kablix: no .hex file found in the workspace.')
            : l10n.t('Kablix: no .uf2 file found in the workspace (build/ folder).')
        );
        return;
      }
      this.currentSourceUri = undefined; // artefact : pas de correspondance source
      this.runProgram(loadArtifact(file.fsPath), file.fsPath.split(/[\\/]/).pop() ?? '');
    } catch (err) {
      this.reportError(err);
    }
  }

  // --- Détection d'artefacts dans le workspace --------------------------------

  /** .hex le plus récent : dossier de sortie de .vscode/arduino.json, sinon scan. */
  private async findNewestHex(): Promise<vscode.Uri | undefined> {
    const folders = vscode.workspace.workspaceFolders ?? [];
    const candidates: vscode.Uri[] = [];
    for (const folder of folders) {
      const arduinoJson = vscode.Uri.joinPath(folder.uri, '.vscode', 'arduino.json');
      try {
        const raw = await vscode.workspace.fs.readFile(arduinoJson);
        const config = JSON.parse(Buffer.from(raw).toString('utf8')) as { output?: string };
        if (config.output) {
          const outDir = vscode.Uri.joinPath(folder.uri, config.output);
          const pattern = new vscode.RelativePattern(outDir.fsPath, '**/*.hex');
          candidates.push(...(await vscode.workspace.findFiles(pattern, undefined, 20)));
        }
      } catch {
        // pas de configuration Arduino : on passera au scan global
      }
    }
    if (candidates.length === 0) {
      candidates.push(
        ...(await vscode.workspace.findFiles('**/*.hex', '**/node_modules/**', 50))
      );
    }
    return this.newest(candidates);
  }

  /** .uf2 le plus récent dans build/ (pico-vscode / cmake), hors firmwares MicroPython. */
  private async findNewestUf2(): Promise<vscode.Uri | undefined> {
    let candidates = await vscode.workspace.findFiles('**/build/**/*.uf2', '**/node_modules/**', 50);
    if (candidates.length === 0) {
      candidates = await vscode.workspace.findFiles('**/*.uf2', '**/node_modules/**', 50);
    }
    candidates = candidates.filter((u) => !/(micropython|circuitpython|rpi_pico)/i.test(u.fsPath));
    return this.newest(candidates);
  }

  private async newest(uris: vscode.Uri[]): Promise<vscode.Uri | undefined> {
    let best: vscode.Uri | undefined;
    let bestTime = -1;
    for (const uri of uris) {
      try {
        const stat = await vscode.workspace.fs.stat(uri);
        if (stat.mtime > bestTime) {
          bestTime = stat.mtime;
          best = uri;
        }
      } catch {
        // fichier disparu entre temps : ignoré
      }
    }
    return best;
  }

  /** Date de modification d'un fichier (ms), ou undefined s'il est inaccessible. */
  private async mtimeOf(uri: vscode.Uri): Promise<number | undefined> {
    try {
      return (await vscode.workspace.fs.stat(uri)).mtime;
    } catch {
      return undefined;
    }
  }

  // --- Communication avec la webview -------------------------------------------

  private runProgram(result: CompileResult, label: string): void {
    this.post({ type: 'runProgram', ...result.payload });
    this.sendBreakpoints(); // synchronise la gouttière avec le programme qui démarre
    // Résumé des infos de débogage (aide à diagnostiquer « aucune variable »).
    let dbg = '';
    if (result.payload.format === 'avr-progmem') {
      const info = result.payload.debug;
      if (result.payload.debugNote === 'failed') {
        // Sans ces infos, aucun point d'arrêt ne s'arrête : on le dit franchement.
        vscode.window.showWarningMessage(
          l10n.t(
            'Kablix: avr-objdump failed to read the debug info (busy computer?). Breakpoints, stepping and variables are unavailable for this run: run again.'
          )
        );
        if (result.log) console.log(`[Kablix] ${result.log}`);
        return;
      }
      dbg = info
        ? l10n.t(' — debug: {0} lines, {1} variable(s)', info.lines.length, info.globals.length)
        : result.payload.debugNote === 'absent'
          ? l10n.t(' — debug info unavailable (avr-objdump not found)')
          : l10n.t(' — no debug info in this program');
    }
    vscode.window.showInformationMessage(
      l10n.t('Kablix: {0} loaded into the simulator.', label) + dbg
    );
    if (result.log) {
      console.log(`[Kablix] ${result.log}`);
    }
  }

  private reportError(err: unknown): void {
    const message = err instanceof Error ? err.message : String(err);
    this.post({ type: 'status', text: l10n.t('Load failed') });
    // Erreur de COMPILATION : les diagnostics complets partent dans le moniteur
    // série, qui s'ouvre pour l'occasion. Avant, l'élève n'avait qu'une bulle
    // « échec de la compilation » et devait deviner ce que gcc reprochait à son
    // programme (demande de Frank). La notification, elle, ne garde que la
    // première erreur : c'est presque toujours celle qui compte.
    if (err instanceof CompileFailed) {
      this.post({
        type: 'hostLog',
        title: l10n.t('Compilation failed'),
        text: err.log,
      });
      // Bibliothèque absente du poste (« Servo.h: No such file or directory ») :
      // on propose de l'installer plutôt que de laisser l'élève chercher.
      const enTete = enTeteManquant(err.log);
      if (enTete && this.currentSourceUri?.fsPath.toLowerCase().endsWith('.ino')) {
        void this.proposerBibliotheque(message, enTete);
        return;
      }
    }
    if (err instanceof CliIntrouvable) {
      void this.proposerEnvironnement(message);
      return;
    }
    vscode.window.showErrorMessage(`Kablix : ${message}`);
  }

  /**
   * Sketch .ino et arduino-cli absent : bouton « Installer l'environnement
   * Arduino ». Kablix n'installe rien lui-même : il délègue à l'extension sœur
   * (commande `arduino.setupEnvironment` : CLI, cœur arduino:avr, bibliothèques
   * de base), en l'installant d'abord si besoin, puis recompile.
   */
  private async proposerEnvironnement(message: string): Promise<void> {
    const bouton = l10n.t('Install the Arduino environment');
    const choix = await vscode.window.showErrorMessage(
      l10n.t('Kablix: arduino-cli is not installed on this computer: a .ino sketch cannot be compiled.'),
      { detail: message },
      bouton
    );
    if (choix !== bouton) return;
    try {
      if (!vscode.extensions.getExtension(EXT_ARDUINO_IDE)) {
        await vscode.window.withProgress(
          { location: vscode.ProgressLocation.Notification, title: l10n.t('Kablix: installing the Arduino VS Code IDE extension…') },
          async () => {
            await vscode.commands.executeCommand('workbench.extensions.installExtension', EXT_ARDUINO_IDE);
            // Extension fraîchement installée : ses commandes ne sont pas toujours
            // enregistrées tout de suite. On attend la nôtre (30 s au plus).
            for (let i = 0; i < 60; i++) {
              if ((await vscode.commands.getCommands(true)).includes('arduino.setupEnvironment')) return;
              await new Promise((r) => setTimeout(r, 500));
            }
          }
        );
        if (!(await vscode.commands.getCommands(true)).includes('arduino.setupEnvironment')) {
          vscode.window.showWarningMessage(
            l10n.t('Kablix: the Arduino VS Code IDE extension is installed. Reload the window, then compile again to install the Arduino environment.')
          );
          return;
        }
      }
      await vscode.commands.executeCommand('arduino.setupEnvironment');
    } catch (err) {
      vscode.window.showErrorMessage(
        l10n.t('Kablix: the Arduino environment could not be installed.') +
          `
${err instanceof Error ? err.message : String(err)}`
      );
      return;
    }
    if (chercherArduinoCli(this.toolPaths()).chemin) await this.compileActiveFile(false);
  }

  /**
   * Erreur « en-tête introuvable » : bouton « Installer la bibliothèque ». On
   * cherche dans l'index Arduino qui fournit l'en-tête, on installe avec le
   * MÊME arduino-cli que celui qui compile (sinon le carnet de croquis visé
   * pourrait différer), puis on relance la compilation.
   */
  private async proposerBibliotheque(message: string, enTete: string): Promise<void> {
    const bouton = l10n.t('Install the library');
    const choix = await vscode.window.showErrorMessage(
      `Kablix : ${message}
` +
        l10n.t('The library that provides {0} is not installed on this computer.', enTete),
      bouton
    );
    if (choix !== bouton) return;
    const cheminCli = chercherArduinoCli(this.toolPaths()).chemin;
    if (!cheminCli) {
      vscode.window.showErrorMessage(l10n.t('Kablix: arduino-cli not found, cannot install the library.'));
      return;
    }
    // Servo.h, Stepper.h, LiquidCrystal.h… : tout le lot de base d'un coup,
    // comme Arduino IDE 2 au premier lancement (voir BIBLIOTHEQUES_DE_BASE).
    if (fourniParLaBase(enTete)) {
      await this.installerPuisRecompiler(cheminCli, BIBLIOTHEQUES_DE_BASE, `${BIBLIOTHEQUES_DE_BASE} (Servo, Stepper, LiquidCrystal…)`);
      return;
    }
    let candidats: Candidat[];
    try {
      candidats = await vscode.window.withProgress(
        { location: vscode.ProgressLocation.Notification, title: l10n.t('Kablix: searching the Arduino library index for {0}…', enTete) },
        () => chercherBibliotheques(cheminCli, enTete)
      );
    } catch (err) {
      vscode.window.showErrorMessage(
        l10n.t('Kablix: the Arduino library index could not be read (internet connection?).') +
          `
${err instanceof Error ? err.message : String(err)}`
      );
      return;
    }
    if (candidats.length === 0) {
      vscode.window.showWarningMessage(
        l10n.t(
          'Kablix: no library of the Arduino index provides {0}. Install it by hand (Arduino IDE library manager).',
          enTete
        )
      );
      return;
    }
    let retenu = candidatEvident(candidats);
    if (!retenu) {
      const pick = await vscode.window.showQuickPick(
        candidats.slice(0, 15).map((c) => ({
          label: c.nom,
          description: [c.version, c.auteur].filter(Boolean).join(' — '),
          detail: c.phrase,
          c,
        })),
        { title: l10n.t('Which library provides {0}?', enTete), ignoreFocusOut: true }
      );
      if (!pick) return;
      retenu = pick.c;
    }
    await this.installerPuisRecompiler(cheminCli, retenu.nom, retenu.nom);
  }

  /** `lib install <nom>` avec barre de progression, puis recompilation. */
  private async installerPuisRecompiler(cheminCli: string, nom: string, libelle: string): Promise<void> {
    try {
      await vscode.window.withProgress(
        { location: vscode.ProgressLocation.Notification, title: l10n.t('Kablix: installing the {0} library…', libelle) },
        () => installerBibliotheque(cheminCli, nom)
      );
    } catch (err) {
      vscode.window.showErrorMessage(
        l10n.t('Kablix: installation of the {0} library failed.', libelle) +
          `
${err instanceof Error ? err.message : String(err)}`
      );
      return;
    }
    vscode.window.showInformationMessage(l10n.t('Kablix: {0} library installed, compiling again.', libelle));
    await this.compileActiveFile(false);
  }

  /**
   * Réglages qui décident de l'INTERFACE : trois boutons de barre, masqués par
   * défaut. « Charger binaire » (déjà là), plus « Réinitialiser les composants »
   * et « Effacer le schéma » — retour de Frank : ils ne servent plus, mais on
   * les range derrière un réglage plutôt que de les supprimer. Plus le repli
   * automatique de la bibliothèque au démarrage de la simulation.
   * Renvoyés à chaque changement de réglage : pas besoin de recharger l'atelier.
   */
  private postUiConfig(): void {
    const cfg = vscode.workspace.getConfiguration('kablix');
    this.post({
      type: 'config',
      showLoadBinary: cfg.get<boolean>('showLoadBinaryButton', false),
      showResetParts: cfg.get<boolean>('showResetPartsButton', false),
      showClearDiagram: cfg.get<boolean>('showClearDiagramButton', false),
      foldLibraryOnRun: cfg.get<boolean>('foldLibraryOnRun', true),
      lintCode: cfg.get<boolean>('lintCode', true),
      // Case « Ouvrir l'analyseur dans une nouvelle fenêtre » des sondes : un seul
      // état pour toutes, gardé dans les réglages globaux de l'utilisateur.
      analyseurFenetre: cfg.get<boolean>('analyseurNouvelleFenetre', false),
      // Succès : conservés d'un projet à l'autre, donc dans l'état global de l'extension.
      succes: this.context.globalState.get<unknown>(SUCCES_KEY),
    });
  }

  /**
   * Chemins de toolchain : réglages Kablix + pistes vers l'extension sœur
   * « Arduino VS Code IDE ». Recalculé à CHAQUE appel — le CLI peut apparaître
   * ou changer de place après le démarrage de l'éditeur.
   */
  private toolPaths(): ToolPaths {
    const cfg = vscode.workspace.getConfiguration('kablix');
    return {
      arduinoCli: cfg.get<string>('arduinoCliPath')?.trim() || undefined,
      searchDir: cfg.get<string>('toolchainPath')?.trim() || undefined,
      ...pistesArduinoIde(this.context),
    };
  }

  // --- Fichier de code à exécuter / déboguer (chip du canvas) ------------------

  /** Mémorise le fichier de code et met à jour le chip affiché dans la webview. */
  private setCodeFile(uri: vscode.Uri | undefined): void {
    this.codeFileUri = uri;
    this.missingCodeFileRef = undefined; // fichier (re)choisi ou oublié : plus de référence en échec
    this.watchOnDisk('code', uri);
    this.post({
      type: 'codeFile',
      name: uri ? uri.fsPath.split(/[\\/]/).pop() : null,
      deleted: this.gone.has('code'),
    });
    this.postProjectName();
    this.postDebugVars(); // réglages de débogage (repli hérité inclus)
  }

  // --- Fichier supprimé SOUS LE NEZ de l'éditeur (demande de Frank) -------------
  // VS Code barre le nom d'un onglet dont le fichier vient d'être supprimé.
  // Kablix affiche deux noms de fichier — le chip 📄 du programme et le nom du
  // .Projix — qui, eux, restaient impassibles : on croyait le fichier là. Une
  // suppression faite DEHORS (explorateur Windows, autre outil) ne passe par
  // aucun événement d'espace de travail ; seule une surveillance du système de
  // fichiers la voit. Un fichier par rôle, pas de motif large.

  /** Surveillances en cours, par rôle, avec le chemin surveillé. */
  private watches = new Map<
    'code' | 'project',
    { path: string; watcher: vscode.FileSystemWatcher }
  >();
  /** Rôles dont le fichier a disparu du disque (nom barré en rouge). */
  private gone = new Set<'code' | 'project'>();

  /** (Re)pose la surveillance d'un rôle sur son fichier — sans rien refaire si
   *  c'est déjà le bon. Changer de fichier remet le rôle « présent ». */
  private watchOnDisk(role: 'code' | 'project', uri: vscode.Uri | undefined): void {
    const path = uri?.scheme === 'file' ? uri.fsPath : undefined;
    const current = this.watches.get(role);
    if (current?.path === path) return;
    current?.watcher.dispose();
    this.watches.delete(role);
    this.gone.delete(role); // autre fichier : l'alerte de l'ancien ne le suit pas
    if (!path || !uri) return;
    const watcher = vscode.workspace.createFileSystemWatcher(
      new vscode.RelativePattern(vscode.Uri.joinPath(uri, '..'), path.split(/[\\/]/).pop() ?? '')
    );
    watcher.onDidDelete(() => this.setGone(role, true), null, this.disposables);
    // Rétabli (annulation, restauration depuis la corbeille, ré-enregistrement) :
    // le nom redevient normal, sinon il resterait barré pour de bon.
    watcher.onDidCreate(() => this.setGone(role, false), null, this.disposables);
    // Projet réécrit DEHORS (import STEP de Kompix Editor, recette B5.1) : relu.
    if (role === 'project') watcher.onDidChange(() => void this.projetModifieDehors(uri), null, this.disposables);
    this.watches.set(role, { path, watcher });
    this.disposables.push(watcher);
  }

  // --- .projix réécrit par un AUTRE outil pendant qu'il est ouvert ------------
  // Recette B5.1 (11/12/2026) : projet enregistré depuis Kablix, montage STEP
  // importé dedans par Kompix Editor, onglet Kablix resté ouvert. Rouvrir le
  // fichier ne faisait que montrer cet onglet, avec l'ancien contenu : pas de
  // bouton 3D, « rien que la carte posée ». Pire, Enregistrer regravait
  // l'ancien état et effaçait le montage importé.

  /** Empreinte du .projix tel que Kablix l'a lu ou écrit en dernier : une
   *  notification du disque qui la retrouve est notre propre écriture. */
  private empreinteProjet: string | undefined;

  private static empreinte(bytes: Uint8Array): string {
    return createHash('sha1').update(bytes).digest('hex');
  }

  /**
   * Le .projix ouvert a changé sur le disque. Contenu identique au dernier lu
   * ou écrit : rien (notre propre enregistrement). Sinon, projet propre :
   * rechargé en entier. Projet modifié dans l'atelier : le schéma de
   * l'utilisateur est gardé, seul le montage 3D (`system.json`, que Kablix
   * n'édite pas) est repris du disque.
   */
  private async projetModifieDehors(uri: vscode.Uri): Promise<void> {
    if (this.projectUri?.fsPath !== uri.fsPath) return;
    let bytes: Uint8Array;
    try {
      bytes = await vscode.workspace.fs.readFile(uri);
    } catch {
      return; // en cours d'écriture ou supprimé : la notification suivante tranchera
    }
    const empreinte = SimulatorPanel.empreinte(bytes);
    if (empreinte === this.empreinteProjet) return;
    let project: Awaited<ReturnType<typeof unpackProject>>;
    try {
      project = await unpackProject(bytes);
    } catch {
      return; // archive incomplète (écriture en cours) : rien à reprendre
    }
    this.empreinteProjet = empreinte;
    const nom = uri.fsPath.split(/[\\/]/).pop() ?? '';
    if (!this.projectDirty) {
      await this.openProjectFromBytes(bytes, uri);
      void vscode.window.showInformationMessage(
        l10n.t('Kablix: {0} was modified outside Kablix and has been reloaded.', nom)
      );
      return;
    }
    this.systemeDuProjet =
      project.system !== undefined ? { brut: project.system, fichiers: project.systemFiles } : undefined;
    // Schéma non enregistré gardé : c'est lui, la référence des déplacements.
    this.planSysteme = this.pendingDiagram !== undefined ? positionsDuSchema(this.pendingDiagram) : undefined;
    this.post({ type: 'systeme', hasSystem: this.systemeDuProjet !== undefined });
    void vscode.window.showWarningMessage(
      l10n.t('Kablix: {0} was modified outside Kablix. Its 3D assembly has been reloaded; your unsaved changes to the schematic are kept.', nom)
    );
  }

  /** Bascule l'état « disparu » d'un rôle et rafraîchit l'affichage concerné. */
  private setGone(role: 'code' | 'project', gone: boolean): void {
    if (gone === this.gone.has(role)) return;
    if (gone) this.gone.add(role);
    else this.gone.delete(role);
    if (role === 'code') {
      this.post({
        type: 'codeFile',
        name: this.codeFileUri ? this.codeFileUri.fsPath.split(/[\\/]/).pop() : null,
        deleted: gone,
      });
    } else {
      this.postProjectName();
    }
  }

  // --- Réglages du panneau de débogage : masquages 👁 + base d'affichage -------
  // Ils appartiennent au PROJET (v2026.7.194) : la webview les pousse à chaque
  // changement, ils sont gravés dans le manifeste du .projix au prochain
  // enregistrement (comme la caméra), et relus à l'ouverture. Aucun point ● et
  // aucun edit annulable : masquer une variable n'est pas une modification du
  // montage, c'est une façon de le lire.

  /** Réglages de débogage du projet courant, tels que reçus de la webview. */
  private debugVars: ProjixDebugVars = {};

  /** Vrai si aucun réglage n'est posé (rien à écrire dans le manifeste). */
  private static emptyDebugVars(d: ProjixDebugVars): boolean {
    return !d.hidden?.length && Object.keys(d.bases ?? {}).length === 0;
  }

  /**
   * Réglages à envoyer à la webview : ceux du projet, ou à défaut les masquages
   * hérités de l'état global (≤ v193, rangés par fichier de code puis .projix) —
   * sans quoi une mise à jour ferait réapparaître des variables masquées de
   * longue date. Le repli est lu, jamais réécrit.
   */
  private effectiveDebugVars(): ProjixDebugVars {
    if (!SimulatorPanel.emptyDebugVars(this.debugVars)) return this.debugVars;
    const all = this.context.globalState.get<Record<string, string[]>>(HIDDEN_VARS_KEY, {});
    const legacy =
      (this.codeFileUri ? all[this.codeFileUri.fsPath] : undefined) ??
      (this.projectUri ? all[this.projectUri.fsPath] : undefined);
    return legacy?.length ? { hidden: legacy } : this.debugVars;
  }

  /** Envoie à la webview les réglages de débogage du projet courant. */
  private postDebugVars(): void {
    const { hidden, bases } = this.effectiveDebugVars();
    this.post({ type: 'debugVars', hidden: hidden ?? [], bases: bases ?? {} });
  }

  /** Réglages reçus de la webview (masquage, réaffichage, changement de base). */
  private setDebugVars(hidden: unknown, bases: unknown): void {
    const names = Array.isArray(hidden) ? hidden.map(String) : [];
    const map: Record<string, 'hex' | 'bin' | 'char'> = {};
    if (bases && typeof bases === 'object') {
      for (const [name, base] of Object.entries(bases as Record<string, unknown>)) {
        // `dec` est l'état par défaut : il ne laisse jamais d'entrée.
        if (base === 'hex' || base === 'bin' || base === 'char') map[name] = base;
      }
    }
    this.debugVars = {
      ...(names.length ? { hidden: names } : {}),
      ...(Object.keys(map).length ? { bases: map } : {}),
    };
  }

  /** Nom du projet (sans chemin) : .projix ouvert/enregistré, sinon fichier de code. */
  private projectDisplayName(): string | undefined {
    return this.projectBaseName ?? (this.codeFileUri ? baseNameNoExt(this.codeFileUri.fsPath) : undefined);
  }

  /** Envoie à la webview le nom du projet affiché à côté du bouton d'aide.
   *  Extension affichée avec un P majuscule (« .Projix ») — le fichier sur
   *  disque reste en minuscule (`.projix`), seul l'affichage change. */
  private postProjectName(): void {
    this.watchOnDisk('project', this.projectUri); // suppression sous le nez → nom barré
    const name = this.projectBaseName
      ? `${this.projectBaseName}.Projix`
      : this.projectDisplayName();
    this.post({ type: 'projectName', name: name ?? null, deleted: this.gone.has('project') });
    this.updateTitle(); // le titre de l'onglet reprend le nom du projet
  }

  /** Titre de l'onglet du simulateur : « Kablix — Simulator », le nom du projet,
   *  puis un point noir « ● » (après le nom) tant que des modifications ne sont
   *  pas enregistrées. Le titre d'onglet est du texte brut. */
  private updateTitle(): void {
    const gone = this.gone.has('project');
    let project = this.projectBaseName ? `${this.projectBaseName}.Projix` : this.projectDisplayName();
    // Projet supprimé sous le nez de l'atelier : son nom est barré DANS L'ONGLET,
    // pas seulement dans la barre de l'atelier.
    if (project && gone) project = strikeThroughText(project);
    const base = project ? `${l10n.t('Kablix — Simulator')} — ${project}` : l10n.t('Kablix — Simulator');
    // L'hôte décide du rendu du « non enregistré » : ⬤ dans le titre pour le
    // WebviewPanel, point ● NATIF de l'onglet pour le CustomEditor.
    this.panel.setDirtyIndicator(this.projectDirty, base);
    // Onglet d'un éditeur personnalisé : son titre est le nom du fichier, pas
    // celui construit ici — c'est l'hôte qui le barre.
    this.panel.setDeletedIndicator?.(gone);
    // L'onglet de l'analyseur porte aussi le nom du projet : il le suit ici,
    // en même temps que celui de l'atelier.
    this.suivreAnalyseur();
  }

  /** Référence du fichier de code pour le .projix : chemin relatif au workspace, sinon nom. */
  private codeFileRef(): string | undefined {
    if (!this.codeFileUri) return undefined;
    const p = this.codeFileUri.fsPath;
    for (const folder of vscode.workspace.workspaceFolders ?? []) {
      const base = folder.uri.fsPath;
      // Séparateur exigé : `C:\proj` ne doit pas « contenir » `C:\proj-bis\x.py`.
      if (p === base || p.startsWith(base + '\\') || p.startsWith(base + '/')) {
        return p.slice(base.length).replace(/^[\\/]+/, '').replace(/\\/g, '/');
      }
    }
    return p.split(/[\\/]/).pop();
  }

  /**
   * Restaure le fichier de code d'un .projix : exécutable s'il existe, sinon nom
   * affiché EN ALERTE. Le fichier du PROJET PRÉCÉDENT est toujours oublié
   * d'abord : mieux vaut aucun fichier que l'ancien .py compilé à la place de
   * celui du projet. Résolution d'une référence relative : dossier du .projix
   * (le code vit généralement à côté du projet), puis chaque dossier du
   * workspace, puis le nom seul dans le dossier du .projix, puis le chemin
   * ABSOLU mémorisé à l'enregistrement (même poste, workspace différent).
   *
   * Entre le nom seul et le chemin absolu vient le programme HOMONYME DU PROJET
   * (`mon-projet.ino` à côté de `mon-projet.projix`). Sans lui, un « enregistrer
   * sous » dans un nouveau dossier gardait le programme de l'ancien projet :
   * l'atelier compilait un sketch invisible pendant que Frank en éditait un
   * autre — « pas d'erreur de compilation, et rien ne marche » (v2026.8.91).
   */
  private async restoreCodeFile(
    ref: string | undefined,
    projectDir?: vscode.Uri,
    abs?: string,
    projectName?: string
  ): Promise<void> {
    this.setCodeFile(undefined);
    this.pendingCodeReveal = undefined; // jamais le programme du projet PRÉCÉDENT
    if (!ref && !abs) return;
    const candidates: vscode.Uri[] = [];
    if (ref) {
      if (/^([a-zA-Z]:[\\/]|\/)/.test(ref)) {
        candidates.push(vscode.Uri.file(ref));
      } else {
        if (projectDir) candidates.push(vscode.Uri.joinPath(projectDir, ref));
        for (const folder of vscode.workspace.workspaceFolders ?? []) {
          candidates.push(vscode.Uri.joinPath(folder.uri, ref));
        }
      }
    }
    const base = (ref ?? abs)?.split(/[\\/]/).pop();
    if (projectDir && base && base !== ref) {
      candidates.push(vscode.Uri.joinPath(projectDir, base));
    }
    // Programme portant le nom du projet, à côté de lui (cf. « enregistrer sous »).
    if (projectDir && projectName) {
      for (const ext of ['.ino', '.py']) {
        candidates.push(vscode.Uri.joinPath(projectDir, projectName + ext));
      }
    }
    // Dernier recours : là où était le fichier quand le .projix a été enregistré.
    if (abs) candidates.push(vscode.Uri.file(abs));
    for (const uri of candidates) {
      try {
        await vscode.workspace.fs.stat(uri);
        this.setCodeFile(uri);
        // Le programme du projet s'ouvre AUSSI dans le volet de code, mais
        // seulement une fois la disposition posée (revealPendingCodeFile).
        this.pendingCodeReveal = uri;
        return;
      } catch {
        // candidat absent : on essaie le suivant
      }
    }
    // Fichier absent sur ce poste : chip en ALERTE (nom affiché, aucun fichier
    // actif) et ▶ bloqué tant qu'un fichier n'est pas choisi — sans ça, on
    // compilerait l'éditeur actif (souvent le fichier du PROJET PRÉCÉDENT).
    this.missingCodeFileRef = ref ?? abs;
    this.post({ type: 'codeFile', name: base, missing: true });
    vscode.window.showWarningMessage(
      l10n.t(
        'Kablix: the project code file "{0}" was not found on this computer. Click the 📄 chip to choose the file to run.',
        this.missingCodeFileRef ?? ''
      )
    );
  }

  /**
   * Montre un fichier source dans la colonne de code, SANS jamais en ouvrir un
   * second onglet. Demander `viewColumn: codeColumn` alors que le fichier est
   * déjà ouvert ailleurs faisait apparaître un DOUBLON (signalé au lancement du
   * débogage : le programme était ouvert à côté, un deuxième onglet s'ouvrait).
   * On réutilise donc l'onglet existant et, s'il est du mauvais côté, on le
   * REPOSITIONNE — le déplacement exige le focus, rendu ensuite à Kablix quand
   * l'appelant ne voulait pas le perdre (pas à pas).
   */
  private async revealSource(
    uri: vscode.Uri,
    preserveFocus: boolean
  ): Promise<vscode.TextEditor | undefined> {
    const target = codeColumn(this.context);
    const existing = textTabColumn(uri, target);
    if (existing !== undefined && existing !== target) {
      await vscode.window.showTextDocument(uri, { viewColumn: existing, preview: false });
      await moveEditorToColumn(uri, target);
      if (preserveFocus) this.panel.reveal(undefined, false); // focus rendu au simulateur
    }
    return vscode.window.showTextDocument(uri, {
      viewColumn: textTabColumn(uri, target) ?? target,
      preview: false,
      preserveFocus,
    });
  }

  /**
   * Ouvre le programme du projet qui vient d'être chargé, côté code, SANS voler
   * le focus : il reste sur Kablix (demande de Frank — on veut voir le code du
   * projet, pas y travailler tout de suite).
   *
   * Volontairement DIFFÉRÉ jusqu'à la pose de la disposition (appelée par
   * projix-editor après applyDefaultLayout/lockSimulatorGroup) : ouvrir l'onglet
   * pendant `resolveCustomEditor` volerait l'activation au .projix, or le layout
   * attend `panel.active` — il ne se poserait jamais, et le groupe du simulateur
   * n'étant pas encore verrouillé le code atterrirait DANS le groupe de Kablix.
   */
  public async revealPendingCodeFile(): Promise<void> {
    const uri = this.pendingCodeReveal;
    this.pendingCodeReveal = undefined;
    if (!uri) return;
    // Artefact compilé : binaire, aucun intérêt à l'afficher.
    if (/\.(hex|uf2|elf|bin)$/i.test(uri.fsPath)) return;
    // Kablix resté DANS la colonne du code (une seule zone, pas pu le ramener
    // de son côté) : le programme s'ouvrirait par-dessus le simulateur. Même
    // garde que revealCodeOnActivate (trace du 05/11/2026, +163,66 s).
    if (this.panel.viewColumn === codeColumn(this.context)) return;
    try {
      await this.revealSource(uri, true);
      this.panel.reveal(undefined, false); // focus rendu à Kablix
    } catch {
      // fichier illisible / disparu entre-temps : on n'ouvre rien
    }
  }

  /** Vrai pendant `revealCodeOnActivate` : le focus rendu à Kablix le relancerait. */
  private revealingCode = false;

  /**
   * Onglet du .projix ramené au premier plan (clic dans l'explorateur sur un
   * projet DÉJÀ ouvert, clic sur son onglet) : son programme repasse devant
   * dans la colonne de code, rouvert s'il avait été fermé, sans prendre le
   * focus (Frank, 07/10/2026 : « ça ne marche pas à tous les coups » — seule la
   * PREMIÈRE ouverture montrait le code, `resolveCustomEditor` ne revenant pas
   * pour un onglet existant).
   *
   * `devientVisible` : l'onglet était caché (autre .projix devant, ou clic
   * dans l'explorateur). Sinon il était déjà à l'écran et ne fait que reprendre
   * le focus — un clic dans le simulateur — : un fichier du MÊME dossier
   * (bibliothèque `.h`, module `.py`) ouvert devant côté code y reste, on ne
   * le recouvre pas du programme à chaque clic.
   */
  public async revealCodeOnActivate(devientVisible: boolean): Promise<void> {
    const uri = this.codeFileUri;
    if (!uri || this.revealingCode || this.pendingCodeReveal) return;
    if (/\.(hex|uf2|elf|bin)$/i.test(uri.fsPath)) return;
    if (this.gone.has('code')) return; // supprimé du disque : rien à rouvrir
    // Kablix posé DANS la colonne du code (un seul groupe, ou .projix glissé à
    // gauche) : le programme s'ouvrirait par-dessus le simulateur, qui perdrait
    // la main à chaque clic sur son onglet — et le programme fermé reviendrait
    // aussitôt, le .projix redevenant actif (retour de Frank, 04/11/2026).
    if (this.panel.viewColumn === codeColumn(this.context)) return;
    if (!devientVisible) {
      const dossier = (u: vscode.Uri): string => u.fsPath.replace(/[\\/][^\\/]*$/, '').toLowerCase();
      const groupe = vscode.window.tabGroups.all.find((g) => g.viewColumn === codeColumn(this.context));
      const devant = groupe?.activeTab?.input;
      if (devant instanceof vscode.TabInputText && dossier(devant.uri) === dossier(uri)) return;
    }
    this.revealingCode = true;
    try {
      await this.revealSource(uri, true);
    } catch {
      // fichier illisible / disparu entre-temps : on n'ouvre rien
    } finally {
      this.revealingCode = false;
    }
  }

  /** Ouvre le fichier de code courant dans le volet d'édition (côté code, opposé à Kablix). */
  public async openCodeFile(): Promise<void> {
    if (!this.codeFileUri) return;
    try {
      await this.revealSource(this.codeFileUri, false);
    } catch {
      // fichier renommé/supprimé depuis : rien à ouvrir
    }
  }

  /** Laisse l'utilisateur choisir le fichier de code via une boîte de dialogue. */
  public async pickCodeFile(): Promise<void> {
    const folders = vscode.workspace.workspaceFolders;
    const picked = await vscode.window.showOpenDialog({
      canSelectMany: false,
      defaultUri: this.codeFileUri ?? (folders?.length ? folders[0].uri : undefined),
      filters: {
        [l10n.t('Source code')]: ['ino', 'c', 'cpp', 'cc', 'cxx', 'h', 'hpp', 'py'],
        [l10n.t('Compiled artifact')]: ['hex', 'uf2', 'elf', 'bin'],
      },
      title: l10n.t('Choose the code file to run / debug'),
    });
    if (!picked || picked.length === 0) return;
    // arduino-cli refuse un croquis dont le .ino n'a pas le nom de son dossier :
    // on bloque ici, à l'association, plutôt qu'à la compilation.
    const chosen = picked[0].fsPath;
    if (chosen.toLowerCase().endsWith('.ino')) {
      const parts = chosen.split(/[\\/]/);
      const file = parts[parts.length - 1];
      const folder = parts[parts.length - 2] ?? '';
      if (file.slice(0, -4) !== folder) {
        void vscode.window.showErrorMessage(
          l10n.t(
            'Sketch "{0}" must sit in a folder of the same name ("{1}"): Arduino refuses to build otherwise. Rename the file or the folder.',
            file,
            folder
          ),
          { modal: true }
        );
        return;
      }
    }
    this.setCodeFile(picked[0]);
  }

  private constructor(panel: SimulatorHost, context: vscode.ExtensionContext) {
    this.panel = panel;
    this.context = context;
    this.extensionUri = context.extensionUri;
    this.panel.webview.html = this.getHtml(this.panel.webview);
    SimulatorPanel.panels.add(this);
    this.panel.onDidDispose(() => this.onDispose(), null, this.disposables);
    // Mémorise la colonne courante pour rouvrir au même endroit la prochaine fois.
    this.panel.onDidChangeViewState(
      () => {
        if (this.panel.viewColumn) {
          void this.context.globalState.update(LAST_COLUMN_KEY, this.panel.viewColumn);
        }
      },
      null,
      this.disposables
    );
    this.panel.webview.onDidReceiveMessage(
      (msg) => this.onMessage(msg),
      null,
      this.disposables
    );
    // Gouttière VS Code → simulateur : tout changement de point d'arrêt est relayé.
    vscode.debug.onDidChangeBreakpoints(() => this.sendBreakpoints(), null, this.disposables);
    // Un onglet d'analyseur s'ouvre ou se ferme : la page montre ou cache son
    // bouton de réouverture (le sien seulement, filtré dans signalerAnalyseur).
    this.disposables.push(AnalyseurPanel.surChangement(() => this.signalerAnalyseur()));
    // Réglages d'interface changés dans les options : les boutons optionnels
    // apparaissent/disparaissent tout de suite, sans recharger l'atelier.
    vscode.workspace.onDidChangeConfiguration(
      (e) => {
        if (e.affectsConfiguration('kablix')) this.postUiConfig();
      },
      null,
      this.disposables
    );
    // NOTE : la disposition par défaut (applyDefaultLayout/lockSimulatorGroup)
    // n'est plus posée ici. En mode CustomEditor, l'onglet .projix est placé par
    // VS Code ; poser le layout par-document, avant que l'onglet soit positionné,
    // le mettait dans la mauvaise colonne. Le layout est désormais géré par le
    // provider à l'ouverture (voir ProjixEditorProvider). [layout à finaliser]
  }

  // --- Débogage : points d'arrêt et ligne courante ------------------------------

  /**
   * Envoie à la webview les points d'arrêt actifs du fichier source courant :
   * pour chacun, la ligne (1-based) et ses règles saisies dans la gouttière :
   * condition (évaluée côté moteur — Python pour MicroPython, C pour Arduino),
   * nombre de passages, message de journalisation.
   */
  private sendBreakpoints(): void {
    try {
      const source = this.currentSourceUri;
      const breakpoints = !source
        ? []
        : vscode.debug.breakpoints
            .filter(
              (bp): bp is vscode.SourceBreakpoint =>
                bp.enabled &&
                bp instanceof vscode.SourceBreakpoint &&
                bp.location.uri.toString() === source.toString()
            )
            .map((bp) => ({
              line: bp.location.range.start.line + 1,
              condition: bp.condition || undefined,
              hitCondition: bp.hitCondition || undefined,
              logMessage: bp.logMessage || undefined,
            }));
      this.post({ type: 'breakpoints', breakpoints });
    } catch {
      // panneau ou éditeur dans un état transitoire : ignoré
    }
  }

  /**
   * Canal de sortie des points de journalisation (« Log Message » de VS Code),
   * partagé par tous les panneaux. Kablix n'ouvre pas de session de débogage
   * VS Code : la console de débogage n'existe pas, le canal en tient lieu.
   */
  private static logChannel: vscode.OutputChannel | undefined;

  /** Écrit un message de point de journalisation (ou une erreur) et montre le canal. */
  private writeDebugLog(line: number, message: string, error: boolean): void {
    const channel = (SimulatorPanel.logChannel ??= vscode.window.createOutputChannel(l10n.t('Kablix — Logpoints')));
    const file = this.currentSourceUri ? basename(this.currentSourceUri.fsPath) : '';
    const where = file ? `${file}:${line}` : String(line);
    channel.appendLine(error ? `${where}  ⚠ ${l10n.t('Breakpoint error: {0}', message)}` : `${where}  ${message}`);
    channel.show(true); // sans voler le focus de l'éditeur
  }

  /** Surligne la ligne source où la simulation est en pause (sans voler le focus). */
  private async showDebugLine(line: number): Promise<void> {
    const source = this.currentSourceUri;
    if (!source || !Number.isFinite(line) || line < 1) return;
    try {
      this.debugLineDecoration ??= vscode.window.createTextEditorDecorationType({
        isWholeLine: true,
        backgroundColor: new vscode.ThemeColor('editor.stackFrameHighlightBackground'),
      });
      const editor = await this.revealSource(source, true);
      if (!editor) return;
      const range = editor.document.lineAt(
        Math.min(line - 1, editor.document.lineCount - 1)
      ).range;
      editor.revealRange(range, vscode.TextEditorRevealType.InCenterIfOutsideViewport);
      editor.setDecorations(this.debugLineDecoration, [range]);
    } catch {
      // fichier fermé, renommé ou supprimé : pas de surlignage
    }
  }

  /** Efface le surlignage de pause dans tous les éditeurs visibles. */
  private clearDebugLine(): void {
    if (!this.debugLineDecoration) return;
    for (const editor of vscode.window.visibleTextEditors) {
      editor.setDecorations(this.debugLineDecoration, []);
    }
  }

  // --- Analyseur logique -----------------------------------------------------

  /**
   * Clé de l'onglet d'analyseur de CETTE session. Le .projix quand il en a un,
   * sinon une clé propre au panneau : deux projets ouverts côte à côte doivent
   * avoir chacun son analyseur, sinon les voies de l'un écraseraient l'autre.
   */
  private analyseurCle(): string {
    return this.projectUri?.toString() ?? `panel:${this.panelId}`;
  }

  /** Titre de l'onglet d'analyseur : il porte le nom du projet, comme l'atelier. */
  private analyseurTitre(): string {
    return l10n.t('Logic analyzer — {0}', this.projectBaseName ?? l10n.t('Kablix'));
  }

  /**
   * L'onglet d'analyseur suit le projet quand il change de nom. Sans cet appel,
   * un « enregistrer sous » laissait l'onglet rangé sous l'ANCIENNE URI : le
   * bouton en ouvrait un second et le premier ne recevait plus rien.
   */
  private suivreAnalyseur(): void {
    const ancienne = this.analyseurCleRangee;
    const nouvelle = this.analyseurCle();
    // Un onglet restauré par VS Code attend peut-être son atelier sous cette
    // clé : c'est ici, quand le projet est enfin connu, qu'on le lui rend.
    this.reprendreOngletRestaure();
    if (ancienne === undefined) {
      this.analyseurCleRangee = nouvelle;
      this.signalerAnalyseur();
      return;
    }
    AnalyseurPanel.suivreProjet(ancienne, nouvelle, this.analyseurTitre());
    // Le journal suit la même clé : sans cela il resterait rangé sous l'ancienne
    // URI et ne serait jamais fermé — un fichier temporaire orphelin.
    AnalyseurJournal.suivreProjet(ancienne, nouvelle);
    this.analyseurCleRangee = nouvelle;
    this.signalerAnalyseur();
  }

  /** Onglet d'analyseur de cette session, s'il est ouvert. */
  private analyseur(): AnalyseurPanel | undefined {
    return AnalyseurPanel.pour(this.analyseurCleRangee ?? this.analyseurCle());
  }

  /**
   * Dit à la page si son onglet d'analyseur est ouvert, et s'il y a de quoi le
   * ROUVRIR : un onglet déjà vu ouvert dans la session, une mesure dans le
   * journal, ou la capture d'un ancien .projix. La page en tire le bouton de la
   * barre de simulation qui rouvre un analyseur fermé (Frank, 26/09) ; les
   * sondes posées, elle seule les connaît.
   *
   * `force` : la page vient de (re)naître et a tout oublié.
   */
  private signalerAnalyseur(force = false): void {
    const ouvert = this.analyseur() !== undefined;
    if (ouvert) this.analyseurDejaOuvert = true;
    const rouvrable =
      this.analyseurDejaOuvert ||
      AnalyseurJournal.existant(this.analyseurCle()) !== undefined ||
      this.analyseurCapture !== null;
    const signal = `${ouvert}/${rouvrable}`;
    if (!force && signal === this.analyseurSignal) return;
    this.analyseurSignal = signal;
    this.post({ type: 'analyseurOnglet', ouvert, rouvrable });
  }

  /**
   * Journal CSV de session de ce projet, créé au besoin. Contrairement à
   * l'onglet, il existe même si personne n'a ouvert l'analyseur : une mesure se
   * fait pendant la simulation, on la regarde après.
   */
  private journalAnalyseur(): AnalyseurJournal {
    const j = AnalyseurJournal.pour(
      this.analyseurCle(),
      this.projectBaseName ?? 'projet'
    );
    // Sa mémoire suit la profondeur de l'onglet : c'est elle qu'une page
    // rechargée rejoue.
    j.reglerProfondeur(this.profondeurAnalyseur());
    return j;
  }

  /** Profondeur de capture réglée dans l'onglet, en fronts par voie. */
  private profondeurAnalyseur(): number {
    const p = (this.analyseurReglages as { profondeur?: number } | null)?.profondeur;
    return typeof p === 'number' && p > 0 ? p : PROFONDEUR_DEFAUT;
  }

  /** Les voies déclarées par l'atelier, réduites à ce que le journal inscrit. */
  private voiesJournal(): { voie: number; pin: string; nom: string }[] {
    return (this.analyseurVoies as { voie?: number; pin?: string; nom?: string }[])
      .filter((v) => typeof v?.pin === 'string' && v.pin.length > 0)
      .map((v) => ({ voie: v.voie ?? -1, pin: v.pin as string, nom: v.nom ?? (v.pin as string) }));
  }

  /** Ce que l'analyseur grave dans le .projix, ou undefined s'il n'a rien. */
  private analyseurPourProjix(): ProjixAnalyseur | undefined {
    const reg = this.analyseurReglages as
      | {
          declenchement?: ProjixAnalyseur['declenchement'];
          decodages?: unknown[];
          voiesReglages?: Record<string, unknown>;
          echantillonnage?: number;
        }
      | null;
    const decodages = Array.isArray(reg?.decodages) ? reg.decodages : [];
    const aDesDecodages = decodages.length > 0;
    const aDesReglagesVoies = Object.keys(reg?.voiesReglages ?? {}).length > 0;
    // 0 = illimitée, le réglage d'origine : inutile de l'écrire dans le projet.
    const echantillonnage = reg?.echantillonnage ?? 0;
    // Profondeur d'origine (60 000) : pas plus écrite que l'échantillonnage.
    const profondeur = this.profondeurAnalyseur();
    const profondeurReglee = profondeur !== PROFONDEUR_DEFAUT;
    // La CAPTURE n'est plus gravée ici : c'est une mesure de session, elle vit
    // dans le journal CSV (voir analyseur-journal.ts). Seuls les RÉGLAGES de
    // l'instrument restent dans le projet — personne ne rerègle son
    // déclenchement à chaque ouverture, et ils pèsent quelques octets.
    const aQuelqueChose =
      reg?.declenchement != null ||
      aDesDecodages ||
      aDesReglagesVoies ||
      echantillonnage > 0 ||
      profondeurReglee;
    if (!aQuelqueChose) return undefined;
    return {
      ...(reg?.declenchement != null ? { declenchement: reg.declenchement } : {}),
      ...(aDesDecodages ? { decodages } : {}),
      ...(aDesReglagesVoies ? { voiesReglages: reg?.voiesReglages } : {}),
      ...(echantillonnage > 0 ? { echantillonnage } : {}),
      ...(profondeurReglee ? { profondeur } : {}),
    };
  }

  /**
   * Empreinte de ce que l'analyseur grave dans le .projix. Sert à savoir si un
   * message de l'analyseur change RÉELLEMENT le fichier : c'est la seule chose
   * qui doit poser le point ● (une capture identique, un réglage remis à sa
   * valeur, ne sont pas des modifications).
   */
  private analyseurEmpreinte(): string {
    const a = this.analyseurPourProjix();
    return a ? JSON.stringify(a) : '';
  }

  /**
   * Applique un changement venu de l'analyseur et marque le projet « non
   * enregistré » si le contenu du .projix en est changé. Sans cela, une mesure
   * faite en simulation partait à la poubelle : VS Code fermait l'onglet sans
   * rien demander, alors que la capture n'était pas sur le disque.
   */
  private majAnalyseur(applique: () => void): void {
    const avant = this.analyseurEmpreinte();
    applique();
    if (this.analyseurEmpreinte() !== avant) this.markProjectDirty();
  }

  /**
   * Reprend les réglages gravés dans un .projix qu'on ouvre.
   *
   * La capture, elle, n'est PLUS écrite dans les nouveaux projets (elle vit dans
   * le journal de session). On continue pourtant de la RELIRE : un projet
   * enregistré avant ce changement en porte une, et la jeter ferait perdre à son
   * auteur une mesure qu'il croyait gardée. Elle ne sera simplement pas
   * réécrite au prochain enregistrement.
   */
  private chargerAnalyseur(a: ProjixAnalyseur | undefined): void {
    if (!a) {
      this.analyseurCapture = null;
      this.analyseurReglages = null;
      this.signalerAnalyseur(); // plus de capture : peut-être plus rien à rouvrir
      return;
    }
    this.analyseurCapture = a.voies && a.voies.length > 0 ? { voies: a.voies } : null;
    // `decodage` (un seul) est ce qu'écrivaient les projets d'avant
    // v2026.9.4.94 : on le relève en liste d'un élément, sinon un projet
    // d'alors rouvrirait sans son décodage.
    const decodages = Array.isArray(a.decodages)
      ? a.decodages
      : a.decodage != null
        ? [a.decodage]
        : [];
    const voiesReglages = (a.voiesReglages ?? {}) as Record<string, unknown>;
    const echantillonnage = a.echantillonnage ?? 0;
    const profondeur = typeof a.profondeur === 'number' && a.profondeur > 0 ? a.profondeur : PROFONDEUR_DEFAUT;
    this.analyseurReglages =
      a.declenchement != null ||
      decodages.length > 0 ||
      Object.keys(voiesReglages).length > 0 ||
      echantillonnage > 0 ||
      profondeur !== PROFONDEUR_DEFAUT
        ? { declenchement: a.declenchement ?? null, decodages, voiesReglages, echantillonnage, profondeur }
        : null;
    // Un onglet déjà ouvert (projet rechargé dans la même session) reçoit
    // directement la capture : sinon il garderait celle du projet précédent.
    const onglet = this.analyseur();
    if (onglet && this.analyseurCapture) {
      onglet.envoyer({
        type: 'restaure',
        etat: { ...(this.analyseurCapture as object), ...(this.analyseurReglages as object) },
      });
    }
    this.signalerAnalyseur();
  }

  /** Ouvre (ou révèle) l'onglet de l'analyseur logique de cette session. */
  /**
   * L'état que l'onglet doit recevoir dès qu'il est prêt. FOURNI À LA DEMANDE :
   * l'onglet peut s'ouvrir bien après le début d'un run, il doit alors recevoir
   * les voies déjà déclarées et la capture déjà faite, pas partir du vide.
   */
  private etatAnalyseur(): EtatAnalyseur {
    // La mesure de CETTE session d'abord : le journal la tient au fil de l'eau,
    // la page, elle, la perd dès que VS Code la recharge (onglet déplacé vers une
    // autre fenêtre). La capture d'un ancien .projix ne vaut que si aucun run n'a
    // eu lieu : juste après un départ, le journal est encore vide, et la rendre
    // ferait rejouer la vieille mesure devant les fronts du run qui commence.
    const journal = AnalyseurJournal.existant(this.analyseurCle());
    const mesure = journal ? journal.capture() : this.analyseurCapture;
    return {
      voies: this.analyseurVoies,
      enCours: this.analyseurEnCours,
      // La capture PORTE les réglages : l'onglet les applique dans le même
      // geste (message `restaure`), sinon il afficherait la bonne capture avec
      // le déclenchement de personne.
      capture: mesure
        ? { ...(mesure as object), ...((this.analyseurReglages as object) ?? {}) }
        : this.analyseurReglages
          ? { voies: [], ...(this.analyseurReglages as object) }
          : null,
    };
  }

  /** Ce que l'onglet renvoie : ses réglages, qui appartiennent au projet, et
   *  ses demandes d'export. */
  private surReglagesAnalyseur(m: AnalyseurVersHote): void {
    if (m.type === 'analyseurReglages') {
      // Réglages de l'instrument : ils appartiennent au projet (personne ne
      // rerègle un analyseur à chaque ouverture) — donc ils mettent eux
      // aussi le projet « à enregistrer » quand ils changent vraiment.
      this.majAnalyseur(() => {
        this.analyseurReglages = {
          declenchement: m.declenchement,
          decodages: m.decodages,
          voiesReglages: m.voiesReglages,
          echantillonnage: m.echantillonnage,
          profondeur: m.profondeur,
        };
      });
    } else if (m.type === 'analyseurBus') {
      this.post({ type: 'succesBus', protocole: m.protocole });
    } else if (m.type === 'analyseurExport') {
      void this.exporterMesureAnalyseur(m.plage, m.voies);
    } else if (m.type === 'analyseurSvg') {
      void this.exporterSvgAnalyseur(m);
    }
  }

  /**
   * Export de la mesure de l'analyseur en CSV, tiré du journal de session écrit
   * au fil de l'eau (`csvExport` : une colonne par voie, deux lignes par
   * front). L'export ne dépend donc ni de l'onglet (qui ne garde qu'une capture
   * rabotée) ni de l'arrêt de la simulation — il marche en plein run.
   *
   * `plage` (M1 et M2 posés) : seulement l'intervalle entre les deux marqueurs.
   * `voies` : les colonnes telles que l'onglet les montre ; à défaut, celles
   * que l'atelier a déclarées au journal.
   */
  private async exporterMesureAnalyseur(plage?: { t1: number; t2: number }, voies?: VoieExport[]): Promise<void> {
    const j = AnalyseurJournal.existant(this.analyseurCle());
    const journal = j?.lire();
    if (!j || journal === undefined) {
      vscode.window.showInformationMessage(
        l10n.t('Kablix: no measurement to export yet. Clip probes onto the circuit and run the simulation first.')
      );
      return;
    }
    const bornes = plage && Number.isFinite(plage.t1) && Number.isFinite(plage.t2) ? plage : undefined;
    const colonnes = Array.isArray(voies) && voies.length > 0 ? voies : j.voiesDeclarees();
    const csv = csvExport(journal, colonnes, bornes);
    const target = await this.demanderCibleAnalyseur(
      'csv',
      l10n.t('CSV measurements'),
      l10n.t('Export the logic analyzer measurement (CSV)')
    );
    if (!target) return;
    await this.ecrireExportAnalyseur(target, csv);
  }

  /**
   * Courbes de l'analyseur en SVG, dessinées par la page au zoom affiché :
   * copiées dans le presse-papier, ou enregistrées dans un fichier. La copie en
   * IMAGE (SVG et PNG) est faite par la page, seule à pouvoir écrire autre chose
   * que du texte ; elle ne fait que nous prévenir (`copie: 'image'`). Si elle a
   * échoué, on copie le SVG en texte, comme avant. Un refus de la page (rien de
   * mesuré, plage illisible à ce zoom) se dit ici, avec la façon d'y remédier.
   */
  private async exporterSvgAnalyseur(m: {
    action: 'copier' | 'enregistrer';
    svg: string;
    refus?: 'vide' | 'etroit' | 'large';
    largeur?: number;
    copie?: 'image';
  }): Promise<void> {
    const { action, svg, refus } = m;
    const largeur = String(Math.round(Number(m.largeur) || 0));
    if (refus === 'vide') {
      vscode.window.showInformationMessage(
        l10n.t('Kablix: no measurement to export yet. Clip probes onto the circuit and run the simulation first.')
      );
      return;
    }
    if (refus === 'etroit') {
      vscode.window.showWarningMessage(
        l10n.t('Kablix: at this zoom the curves would be only {0} pixels wide. Zoom in, or move M1 and M2 apart.', largeur)
      );
      return;
    }
    if (refus === 'large') {
      vscode.window.showWarningMessage(
        l10n.t('Kablix: at this zoom the picture would be {0} pixels wide, too wide to be of use. Zoom out, or bring M1 and M2 closer.', largeur)
      );
      return;
    }
    if (action === 'copier' && m.copie === 'image') {
      vscode.window.showInformationMessage(l10n.t('Kablix: curves copied to the clipboard as a picture.'));
      return;
    }
    if (typeof svg !== 'string' || !svg.startsWith('<svg')) return;
    if (action === 'copier') {
      await vscode.env.clipboard.writeText(svg);
      vscode.window.showInformationMessage(l10n.t('Kablix: curves copied to the clipboard as SVG.'));
      return;
    }
    const target = await this.demanderCibleAnalyseur(
      'svg',
      l10n.t('SVG pictures'),
      l10n.t('Export the logic analyzer curves (SVG)')
    );
    if (!target) return;
    await this.ecrireExportAnalyseur(target, svg);
  }

  /**
   * Dialogue d'enregistrement d'un export de l'analyseur. Proposé À CÔTÉ du
   * .projix : la mesure se range avec son montage. Un projet jamais enregistré
   * n'a pas de dossier, on se rabat sur l'espace de travail comme l'export du
   * traceur.
   */
  private async demanderCibleAnalyseur(
    extension: string,
    filtre: string,
    titre: string
  ): Promise<vscode.Uri | undefined> {
    const nom = `${this.projectDisplayName() ?? 'kablix'}-${l10n.t('analyzer')}.${extension}`;
    const folders = vscode.workspace.workspaceFolders;
    const defaultUri =
      this.projectUri?.scheme === 'file'
        ? vscode.Uri.joinPath(this.projectUri, '..', nom)
        : folders?.length
          ? vscode.Uri.joinPath(folders[0].uri, nom)
          : vscode.Uri.file(nom);
    return vscode.window.showSaveDialog({ defaultUri, filters: { [filtre]: [extension] }, title: titre });
  }

  /** Écrit un export de l'analyseur et dit où, ou pourquoi c'est raté. */
  private async ecrireExportAnalyseur(target: vscode.Uri, texte: string): Promise<void> {
    try {
      await vscode.workspace.fs.writeFile(target, new TextEncoder().encode(texte));
      vscode.window.showInformationMessage(l10n.t('Kablix: measurements exported to {0}', target.fsPath));
    } catch (err) {
      vscode.window.showErrorMessage(
        l10n.t('Kablix: export failed: {0}', err instanceof Error ? err.message : String(err))
      );
    }
  }

  private ouvrirAnalyseur(): void {
    this.analyseurCleRangee = this.analyseurCle();
    AnalyseurPanel.ouvrir(
      this.extensionUri,
      this.analyseurCleRangee,
      this.analyseurTitre(),
      () => this.etatAnalyseur(),
      (m: AnalyseurVersHote) => this.surReglagesAnalyseur(m),
      vscode.workspace.getConfiguration('kablix').get<boolean>('analyseurNouvelleFenetre', false)
    );
  }

  /**
   * REPRISE D'UN ONGLET D'ANALYSEUR RESTAURÉ PAR VS CODE. Appelé à l'activation
   * de l'extension : VS Code nous tend un panneau et la clé de projet qu'il
   * portait. On lui rend l'atelier correspondant — s'il est déjà là, ou dès
   * qu'il arrive, l'ouverture d'un .projix pouvant venir après la restauration.
   */
  public static reprendreAnalyseur(
    cle: string
  ): { fournirEtat: () => EtatAnalyseur; surReglages: (m: AnalyseurVersHote) => void } {
    // L'ATELIER N'EST PAS ENCORE LÀ, et c'est le cas NORMAL. VS Code restaure
    // les webviews à l'activation, bien avant d'avoir rouvert le .projix qui
    // fabrique l'atelier. On ne refuse donc pas l'onglet : on le rend vivant
    // tout de suite et on le sert au vol — l'atelier est cherché À CHAQUE appel,
    // si bien qu'il suffit qu'il arrive plus tard pour que tout reparte.
    // L'état aussi : la page prête reçoit l'état DU MOMENT, pas celui du réveil.
    return {
      fournirEtat: () =>
        SimulatorPanel.parCleAnalyseur(cle)?.etatAnalyseur() ?? { voies: [], capture: null },
      surReglages: (m: AnalyseurVersHote) => {
        SimulatorPanel.parCleAnalyseur(cle)?.surReglagesAnalyseur(m);
      },
    };
  }

  /**
   * L'atelier réclame l'onglet d'analyseur déjà restauré sous sa clé. Appelé
   * quand un atelier prend son .projix : sans cela, l'onglet revenu au démarrage
   * resterait rangé mais l'atelier lui pousserait un état vide, et surtout
   * n'aurait jamais l'occasion de lui repousser ses voies.
   */
  private reprendreOngletRestaure(): void {
    const cle = this.analyseurCle();
    // DÉJÀ RATTACHÉ : l'onglet est servi au fil de l'eau, il n'a rien à
    // reprendre. On passe pourtant ici à CHAQUE mise à jour du titre
    // (`updateTitle` → `suivreAnalyseur`), donc à chaque réglage de l'onglet et
    // à chaque retouche du schéma : l'onglet recevait toute la capture, la
    // recadrait en entier, et le zoom de l'élève sautait (Frank, 25/09).
    if (this.analyseurCleRangee === cle) return;
    if (!AnalyseurPanel.pour(cle)) return;
    this.analyseurCleRangee = cle;
    AnalyseurPanel.pour(cle)?.reprendreEtat(this.etatAnalyseur());
  }

  /** L'atelier dont l'analyseur est rangé sous cette clé, s'il est ouvert. */
  private static parCleAnalyseur(cle: string): SimulatorPanel | undefined {
    for (const p of SimulatorPanel.panels) {
      if ((p.analyseurCleRangee ?? p.analyseurCle()) === cle) return p;
    }
    return undefined;
  }

  private onMessage(msg: {
    type?: string;
    types?: unknown[];
    board?: Board;
    svg?: string;
    csv?: string;
    parts?: unknown[];
    models?: unknown[];
    part?: unknown;
    state?: unknown;
    line?: number;
    message?: string;
    error?: boolean;
    diagram?: unknown;
    json?: unknown;
    onlyIfChanged?: boolean;
    request?: unknown;
    url?: string;
    dirty?: boolean;
    command?: string;
    /** Dessin retouché dans l'éditeur SVG du système (messages `editSvg`). */
    which?: string;
    /** Réglages du panneau de débogage (message `debugVars`). */
    hidden?: unknown;
    bases?: unknown;
    /** Presse-papier système (messages `clipboardRead` / `clipboardWrite`). */
    id?: number;
    text?: string;
    /** Case « nouvelle fenêtre » des sondes (message `analyseurFenetre`). */
    valeur?: unknown;
    /** Analyseur logique : voies déclarées, salves de fronts, capture à plat. */
    voies?: unknown[];
    salves?: unknown;
    capture?: unknown;
    /** Succès : état à conserver (badges, protocoles vus, lancements du jour). */
    etat?: unknown;
    /** Repère changé dans l'inspecteur : ancien et nouveau. */
    from?: unknown;
    to?: unknown;
    /** Montage 3D demandé par la simulation, vue fermée : numéro de la demande. */
    calcul?: unknown;
  }): void {
    // Toute interaction de la webview marque cette session comme « active » :
    // les commandes globales (Enregistrer, Wokwi…) la ciblent.
    SimulatorPanel.lastActive = this;
    switch (msg?.type) {
      case 'ready':
        // La webview écoute enfin : tout ce qui a été émis pendant son chargement
        // (le schéma du projet en tête) part maintenant, dans l'ordre.
        this.flushPostQueue();
        // Renvoie les composants personnalisés et les préférences d'interface.
        this.post({
          type: 'simModels',
          models: this.context.globalState.get<unknown[]>(SIM_MODELS_KEY, []),
        });
        void this.sendCustomParts();
        this.post({
          type: 'uiState',
          state: this.context.globalState.get<unknown>(UI_STATE_KEY, {}),
        });
        this.postUiConfig();
        this.signalerAnalyseur(true); // bouton de réouverture de l'analyseur
        // Rappelle le fichier de code courant (chip du canvas) après un
        // rechargement — y compris l'état « introuvable » d'un .projix ouvert.
        if (this.missingCodeFileRef) {
          this.post({
            type: 'codeFile',
            name: this.missingCodeFileRef.split(/[\\/]/).pop(),
            missing: true,
          });
          this.postDebugVars(); // le chip est en alerte, les réglages restent utiles
        } else {
          this.setCodeFile(this.codeFileUri);
        }
        // Réouverture après fermeture avec modifications non enregistrées :
        // recharge le schéma récupéré et propose de l'enregistrer.
        if (SimulatorPanel.pendingReopen) {
          void this.resumeAfterUnsavedClose(SimulatorPanel.pendingReopen);
          SimulatorPanel.pendingReopen = undefined;
        }
        break;
      case 'pickCodeFile':
        void this.pickCodeFile();
        break;
      case 'openCodeFile':
        void this.openCodeFile();
        break;
      case 'saveUiState':
        void this.context.globalState.update(UI_STATE_KEY, msg.state ?? {});
        break;
      case 'debugVars':
        // Masquage / réaffichage / base d'affichage : réglages du projet, écrits
        // dans le manifeste au prochain enregistrement. Un GESTE de l'utilisateur
        // (`dirty`) marque le fichier « à enregistrer » (v203) — sinon le réglage
        // serait perdu en fermant l'onglet sans que rien ne le signale. Les
        // réglages relus à l'ouverture arrivent sans `dirty` : projet propre.
        this.setDebugVars(msg.hidden, msg.bases);
        if (msg.dirty === true) this.markProjectDirty();
        break;
      case 'board':
        if (msg.board) this.setCurrentBoard(msg.board);
        break;
      case 'compile':
        if (msg.board) this.setCurrentBoard(msg.board);
        void this.compileActiveFile(msg.onlyIfChanged === true);
        break;
      case 'startRepl':
        if (msg.board) this.setCurrentBoard(msg.board);
        void this.startReplMode();
        break;
      case 'loadWorkspace':
        if (msg.board) this.setCurrentBoard(msg.board);
        void this.loadWorkspaceArtifact();
        break;
      case 'exportSvg':
        if (msg.svg) void this.saveSvg(msg.svg);
        break;
      case 'clipboardRead':
        // Copier/coller d'un atelier à l'autre : la webview n'a pas toujours le
        // droit de LIRE le presse-papier, l'extension l'a toujours.
        void vscode.env.clipboard.readText().then(
          (text) => this.post({ type: 'clipboardText', id: msg.id, text }),
          () => this.post({ type: 'clipboardText', id: msg.id, text: null })
        );
        break;
      case 'clipboardWrite':
        // Repli d'écriture (navigator.clipboard refusé côté webview).
        if (typeof msg.text === 'string') void vscode.env.clipboard.writeText(msg.text);
        break;
      case 'verifyRemoteBehavior':
        // Webview demande confirmation avant exécuter un behavior remote (Lot 2).
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        if (typeof (msg as any).componentType === 'string' && typeof (msg as any).behaviorHash === 'string') {
          const componentType = (msg as any).componentType as string;
          const behaviorHash = (msg as any).behaviorHash as string;
          // eslint-disable-next-line @typescript-eslint/no-floating-promises
          (async () => {
            const accepted = await vscode.window.showWarningMessage(
              l10n.t('Component "{0}" runs custom code from a remote source.', (msg as any).label || componentType),
              { modal: true },
              l10n.t('Trust this component'),
              l10n.t('Run without code'),
            ) === l10n.t('Trust this component');

            // Mémoriser l'acceptation dans l'index de la bibliothèque
            if (accepted) {
              SimulatorPanel.library?.acceptBehaviorHash?.(componentType, behaviorHash);
            }

            this.post({
              type: 'verifyRemoteBehaviorResult',
              componentType,
              behaviorHash,
              accepted,
            });
          })();
        }
        break;
      case 'exportCsv':
        if (typeof msg.csv === 'string') void this.saveCsv(msg.csv);
        break;
      case 'saveCustomParts':
        // Enregistre les composants personnalisés comme des .kompix dans la bibliothèque
        void this.saveCustomPartsAsKompix(msg.parts ?? []);
        break;
      case 'saveSimModels':
        void this.context.globalState.update(SIM_MODELS_KEY, msg.models ?? []);
        break;
      case 'exportCustomPart':
        if (msg.part) void this.saveCustomPartFile(msg.part as { label?: string });
        break;
      case 'editSvg':
        // Créateur de composants : retouche d'un dessin dans l'éditeur SVG du système.
        if (typeof msg.svg === 'string' && (msg.which === 'ext' || msg.which === 'int')) {
          void this.editSvgExternally(msg.which, msg.svg);
        }
        break;
      case 'stopEditSvg':
        this.stopSvgWatchers();
        break;
      case 'debugLine':
        // Simulation en pause sur une ligne : surligne dans l'éditeur du source.
        if (typeof msg.line === 'number') void this.showDebugLine(msg.line);
        break;
      case 'debugResumed':
        this.clearDebugLine();
        break;
      case 'debugLog':
        if (typeof msg.line === 'number' && typeof msg.message === 'string') {
          this.writeDebugLog(msg.line, msg.message, msg.error === true);
        }
        break;
      case 'nativeSave':
        // Bouton Enregistrer : save « intelligent » — un projet untitled avec un
        // fichier de code associé propose le nom du code (au lieu de « Nouveau
        // projet.projix »), sinon save natif de VS Code (nom déjà connu).
        this.saveSmart(false);
        break;
      case 'nativeSaveAs':
        this.saveSmart(true);
        break;
      case 'vue3dDemande':
        // Bouton « Vue 3D » (piste 11, lot D6c) : la webview fournit son schéma
        // du moment, pour contrôler le montage contre les repères posés.
        // `calcul` : demande de la simulation, vue fermée (P29.5).
        void this.envoyerVue3D(msg.diagram, typeof msg.calcul === 'number' ? msg.calcul : undefined);
        break;
      case 'partRenamed':
        // Repère changé dans l'inspecteur (recette A1.12) : les pièces du
        // document système qui le portaient suivent ; il sera regravé tel quel
        // au prochain enregistrement du projet.
        if (this.systemeDuProjet && typeof msg.from === 'string' && typeof msg.to === 'string') {
          renommerRepere(this.systemeDuProjet.brut, msg.from, msg.to);
        }
        break;
      case 'saveProject':
        // La webview fournit le schéma sérialisé : on construit le .projix.
        // Écriture directe si un .projix est déjà connu, boîte de dialogue sinon.
        void this.saveProject(msg.diagram, msg.board);
        break;
      case 'saveProjectAs':
        // « Enregistrer sous » : boîte de dialogue systématique.
        void this.saveProject(msg.diagram, msg.board, true);
        break;
      case 'projectDirty':
        // La webview signale l'état « modifications non enregistrées » : ● dans
        // l'onglet (le nom dans la barre est géré côté webview).
        this.projectDirty = msg.dirty === true;
        if (this.projectDirty) {
          this.pendingDiagram = msg.diagram;
          if (msg.board) this.pendingBoard = msg.board;
          this.discardAccepted = false; // nouvelle modif : garde-fou réactivé
        } else {
          this.pendingDiagram = undefined; // enregistré : plus rien à proposer
        }
        this.updateTitle();
        break;
      case 'succesSave':
        if (msg.etat && typeof msg.etat === 'object') void this.context.globalState.update(SUCCES_KEY, msg.etat);
        break;
      case 'syncDiagram':
        // Schéma tenu à jour tant que le projet est « sale » (fermeture éventuelle).
        this.pendingDiagram = msg.diagram;
        if (msg.board) this.pendingBoard = msg.board;
        this.discardAccepted = false; // une modification est survenue
        this.suivreSchema(msg.diagram);
        break;
      case 'docEdit':
        // Édition utilisateur : empile un edit dans le CustomEditor (● + Ctrl+Z natifs).
        this.pendingDiagram = msg.diagram;
        if (msg.board) this.pendingBoard = msg.board;
        this.suivreSchema(msg.diagram);
        this.panel.onDocEdit?.();
        break;
      case 'openProject':
        // Ouvre un projet dans un NOUVEL onglet (commande = openProjixViaDialog).
        void vscode.commands.executeCommand('kablix.openProject');
        break;
      case 'newProjectTab':
        // Nouveau projet = nouvel onglet .projix untitled (ne touche pas le courant).
        void vscode.commands.executeCommand('kablix.openSimulator');
        break;
      // --- Analyseur logique : l'extension relaie l'atelier vers son onglet ---
      case 'openAnalyseur':
        this.ouvrirAnalyseur();
        break;
      case 'analyseurVoies':
        // Les voies suivent le SCHÉMA (une pince posée, déplacée, étiquetée) :
        // elles arrivent donc aussi hors simulation.
        this.analyseurVoies = Array.isArray(msg.voies) ? msg.voies : [];
        this.analyseur()?.envoyer({ type: 'voies', voies: this.analyseurVoies });
        // Le journal a besoin des voies pour nommer ses colonnes : une pince
        // déplacée ou renommée en cours de mesure doit s'y retrouver.
        AnalyseurJournal.existant(this.analyseurCle())?.majVoies(this.voiesJournal());
        break;
      case 'analyseurFronts':
        if (msg.salves && typeof msg.salves === 'object') {
          const salves = msg.salves as Record<string, number[]>;
          this.analyseur()?.envoyer({ type: 'fronts', salves });
          // AU FIL DE L'EAU : c'est tout l'intérêt du journal de session. Les
          // fronts sont sur le disque dès qu'ils existent, donc plus aucun
          // instant unique (un arrêt de simulation, une fermeture d'onglet) ne
          // peut emporter la mesure avec lui.
          this.journalAnalyseur().verser(salves);
        }
        break;
      case 'analyseurFenetre':
        // La case des sondes a été cliquée : réglage GLOBAL, le même pour tous
        // les projets. `onDidChangeConfiguration` le renvoie à la page.
        if (typeof msg.valeur === 'boolean') {
          void vscode.workspace.getConfiguration('kablix')
            .update('analyseurNouvelleFenetre', msg.valeur, vscode.ConfigurationTarget.Global);
        }
        break;
      case 'analyseurDepart':
        // Nouveau lancement = nouvelle mesure : le journal de session repart de
        // zéro, en-tête des voies compris.
        this.journalAnalyseur().demarrer(this.voiesJournal());
        this.analyseurEnCours = true;
        this.analyseur()?.envoyer({ type: 'depart' });
        this.signalerAnalyseur(); // il y a désormais une mesure à rouvrir
        break;
      case 'analyseurArret':
        this.analyseurEnCours = false;
        this.analyseur()?.envoyer({ type: 'arret' });
        break;
      case 'newProject':
        // (legacy WebviewPanel) Nouveau projet en place : la webview a déjà vidé
        // le schéma ; on oublie le nom du .projix courant et le fichier de code.
        this.projectBaseName = undefined;
        this.projectUri = undefined;
        this.currentSourceUri = undefined;
        this.systemeDuProjet = undefined; // le montage 3D était celui de l'ancien projet
        this.planSysteme = undefined;
        this.setCodeFile(undefined);
        break;
      case 'help':
        void vscode.commands.executeCommand('kablix.openHelp');
        break;
      case 'menuCommand':
        // Menu « Autres fonctions » : relaie la commande VS Code demandée
        // (liste blanche stricte — jamais une commande arbitraire de la webview).
        if (typeof msg.command === 'string') {
          const allowed = new Set([
            'kablix.importWokwiDiagram',
            'kablix.exportWokwiDiagram',
            'kablix.exportPartsCsv',
            'kablix.upgradePicoFirmware',
            'kablix.flashPicoFirmware',
            'kablix.checkLibraryUpdates',
            'kablix.saveDefaultLayout',
            'kablix.rearrangeLayout',
            'kablix.openSettings',
          ]);
          if (allowed.has(msg.command)) {
            void vscode.commands.executeCommand(msg.command);
          }
        }
        break;
      case 'openExternal':
        // Liste blanche stricte : doc Wokwi d'un composant (bouton aide de
        // l'inspecteur) + dépôt Kablix (formulaire de soumission de composant).
        if (
          typeof msg.url === 'string' &&
          /^https:\/\/(docs\.wokwi\.com|github\.com\/FrankSAURET\/kablix)\//.test(msg.url)
        ) {
          void vscode.env.openExternal(vscode.Uri.parse(msg.url));
        }
        break;
      case 'openRepo':
        // Clic sur « Kablix vX » : ouvre le dépôt GitHub.
        void vscode.env.openExternal(vscode.Uri.parse('https://github.com/FrankSAURET/kablix'));
        break;
      case 'componentHelp':
        // Aide locale (hors-ligne) d'un composant : fiche docs/<lang>/composants/<type>.md
        // rendue dans une webview Kablix. L'aperçu Markdown de VS Code ne
        // convient pas : il bloque les images atteintes par « ../.. » quand la
        // fiche n'est pas dans le workspace (cas du .vsix installé) — cf. partHelp.ts.
        if (typeof msg.part === 'string' && /^[a-z0-9-]+$/i.test(msg.part)) {
          // Composant de bibliothèque : sa fiche voyage DANS son .kompix, il
          // n'y en a pas dans docs/ — la bibliothèque prend alors le relais.
          void showPartHelp(this.extensionUri, msg.part, SimulatorPanel.library).then((found) => {
            if (!found) void vscode.window.showInformationMessage(vscode.l10n.t('No help available for this part yet.'));
          });
        }
        break;
      case 'wokwiExport':
        // La webview a converti le schéma au format Wokwi : on l'enregistre.
        void this.saveWokwiDiagram(msg.json);
        break;
      case 'partsCsv':
        // La webview a dressé la nomenclature : on l'enregistre.
        void this.savePartsCsv(msg.csv);
        break;
      case 'net':
        // Pont réseau Pico W : requête HTTP émise par le script simulé.
        void this.handleNetRequest(msg.request as NetBridgeRequest);
        break;
      case 'openComponentManager':
        // Ouvre le gestionnaire de composants pour télécharger depuis les dépôts.
        void vscode.commands.executeCommand('kablix.openComponentManager');
        break;
      case 'unknownParts':
        // Projet ouvert avec des composants inconnus du poste (bibliothèque non
        // installée, fichier sans leur définition) : la page les a écartés avec
        // leurs fils, sans quoi tout le schéma restait vide (build 303). L'élève
        // doit le SAVOIR — un avertissement en console ne prévient personne.
        void this.signalerComposantsInconnus(
          Array.isArray(msg.types) ? msg.types.filter((t): t is string => typeof t === 'string') : []
        );
        break;
    }
  }

  /** Avertit qu'un projet s'est ouvert sans certains composants, et mène au gestionnaire. */
  private async signalerComposantsInconnus(types: string[]): Promise<void> {
    if (types.length === 0) return;
    const ouvrir = l10n.t('Open the component manager');
    const choix = await vscode.window.showWarningMessage(
      l10n.t(
        'Kablix: component(s) unknown on this computer were left out of the diagram with their wires: {0}. Install them from the component manager, then reopen the project.',
        types.join(', ')
      ),
      ouvrir
    );
    if (choix === ouvrir) void vscode.commands.executeCommand('kablix.openComponentManager');
  }

  // --- Pont réseau Pico W (option « pont réseau réel via l'hôte ») ------------

  /**
   * Exécute la vraie requête HTTP demandée par le script MicroPython (le Wi-Fi
   * n'étant pas émulé) puis renvoie la réponse à la webview, qui la réinjecte
   * dans le script. Borné par un délai et une taille de corps (le tunnel série
   * est lent). Désactivable via le réglage `kablix.picowNetworkBridge`.
   */
  private async handleNetRequest(req: NetBridgeRequest): Promise<void> {
    const reply = (r: Record<string, unknown>): void =>
      this.post({ type: 'netResponse', response: { id: req?.id, ...r } });
    if (!req) {
      reply({ error: 'invalid request' });
      return;
    }
    const allowed = vscode.workspace
      .getConfiguration('kablix')
      .get<boolean>('picowNetworkBridge', true);
    if (!allowed) {
      reply({ error: 'network bridge disabled (kablix.picowNetworkBridge)' });
      return;
    }
    // Le script fait le SERVEUR : la prise TCP est tenue par l'hôte.
    if (req.op) {
      await this.handleNetSocket(req, reply);
      return;
    }
    if (typeof req.url !== 'string') {
      reply({ error: 'invalid request' });
      return;
    }
    // Seuls http/https sont relayés (jamais file:, data:, ni autre schéma local).
    let protocol: string;
    try {
      protocol = new URL(req.url).protocol;
    } catch {
      reply({ error: 'invalid url' });
      return;
    }
    if (protocol !== 'http:' && protocol !== 'https:') {
      reply({ error: `unsupported protocol: ${protocol}` });
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15_000);
    try {
      const res = await fetch(req.url, {
        method: req.m || 'GET',
        headers: req.headers,
        body: req.body,
        signal: controller.signal,
      });
      let body = await res.text();
      // Le tunnel série transfère octet par octet : on plafonne le corps.
      const MAX = 64 * 1024;
      if (body.length > MAX) body = body.slice(0, MAX);
      reply({ status: res.status, reason: res.statusText, body });
    } catch (err) {
      reply({ error: err instanceof Error ? err.message : String(err) });
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Prise TCP d'écoute pour le compte du script : `socket.listen/accept/recv/
   * send/close`. La puce Wi-Fi n'est pas émulée, donc aucun téléphone ne peut
   * rejoindre le point d'accès du Pico simulé — c'est VS Code qui ouvre la
   * vraie prise, sur le réseau de la machine, et le script reçoit exactement
   * les octets qu'il recevrait sur le matériel.
   *
   * `accept` n'a volontairement PAS de délai : un serveur attend son client. Le
   * script reste bloqué là, comme sur une vraie carte, jusqu'à la première
   * requête ou l'arrêt de la simulation (qui envoie `unlisten`).
   */
  private async handleNetSocket(
    req: NetBridgeRequest,
    reply: (r: Record<string, unknown>) => void
  ): Promise<void> {
    const srv = (this.netServer ??= new PicoNetServer());
    try {
      switch (req.op) {
        case 'listen': {
          const ouvert = vscode.workspace
            .getConfiguration('kablix')
            .get<boolean>('picowServerOnLan', false);
          const { ip, port, lan } = await srv.listen(req.port ?? 80, ouvert);
          this.announceNetServer(ip, port, lan);
          reply({ ip, port, lan });
          return;
        }
        case 'accept': {
          const c = await srv.accept();
          reply({ cid: c.cid, peer: c.peer, data: enHexa(c.data) });
          return;
        }
        case 'recv': {
          const d = await srv.recv(req.cid ?? 0, Math.max(1, req.n ?? 1024));
          reply({ cid: req.cid, data: enHexa(d) });
          return;
        }
        case 'send': {
          const buf = depuisHexa(req.data ?? '');
          reply({ n: srv.send(req.cid ?? 0, buf) });
          return;
        }
        case 'close':
          srv.closeConn(req.cid ?? 0);
          reply({});
          return;
        case 'unlisten':
          srv.stop();
          this.netServerAnnounced = '';
          reply({});
          return;
        case 'apinfo':
          reply({ ip: srv.address, port: srv.port });
          return;
        default:
          reply({ error: `unsupported op: ${String(req.op)}` });
      }
    } catch (err) {
      reply({ error: err instanceof Error ? err.message : String(err) });
    }
  }

  /**
   * Dit UNE fois où le serveur du script est joignable. Ce n'est pas un détail
   * cosmétique : le port demandé (80) est rarement celui obtenu, et la page est
   * faite pour être ouverte depuis un autre appareil — sans l'adresse exacte,
   * elle est introuvable.
   */
  private announceNetServer(ip: string, port: number, lan: boolean): void {
    const url = `http://${ip}:${port}/`;
    if (this.netServerAnnounced === url) return;
    this.netServerAnnounced = url;
    vscode.window.showInformationMessage(
      lan
        ? l10n.t(
            'Kablix: the simulated Pico W is serving on {0} — open it from a phone on the same network.',
            url
          )
        : l10n.t(
            'Kablix: the simulated Pico W is serving on {0} — open it in a browser on this computer. To reach it from a phone, enable the setting "kablix.picowServerOnLan".',
            url
          )
    );
  }

  // --- Interopérabilité Wokwi (diagram.json) -----------------------------------

  /** Demande à la webview son schéma converti au format Wokwi, pour l'export. */
  public requestWokwiExport(): void {
    this.post({ type: 'requestWokwiExport' });
  }

  /** Écrit le projet Wokwi (diagram.json) renvoyé par la webview. */
  private async saveWokwiDiagram(json: unknown): Promise<void> {
    try {
      const folders = vscode.workspace.workspaceFolders;
      const defaultUri = folders?.length
        ? vscode.Uri.joinPath(folders[0].uri, 'diagram.json')
        : vscode.Uri.file('diagram.json');
      const target = await vscode.window.showSaveDialog({
        defaultUri,
        filters: { [l10n.t('Wokwi diagram')]: ['json'] },
        title: l10n.t('Export the Wokwi diagram (diagram.json)'),
      });
      if (!target) return;
      await vscode.workspace.fs.writeFile(
        target,
        new TextEncoder().encode(JSON.stringify(json, null, 2))
      );
      vscode.window.showInformationMessage(
        l10n.t('Kablix: Wokwi diagram exported to {0}', target.fsPath)
      );
    } catch (err) {
      this.reportError(err);
    }
  }

  // --- Nomenclature (liste des composants en CSV) ------------------------------

  /** Demande à la webview la liste de ses composants, pour l'écrire en CSV. */
  public requestPartsCsv(): void {
    this.post({ type: 'requestPartsCsv' });
  }

  /**
   * Écrit la nomenclature renvoyée par la webview. Le fichier proposé porte le
   * NOM DU PROJET (« ventilo.csv »), rangé à côté du .projix quand il existe —
   * une nomenclature sans projet n'a pas de nom naturel.
   */
  private async savePartsCsv(csv: unknown): Promise<void> {
    try {
      const text = typeof csv === 'string' ? csv : '';
      const name = `${this.projectDisplayName() ?? l10n.t('parts')}.csv`;
      const folder =
        this.projectUri && this.projectUri.scheme !== 'untitled'
          ? vscode.Uri.joinPath(this.projectUri, '..')
          : vscode.workspace.workspaceFolders?.[0]?.uri;
      const target = await vscode.window.showSaveDialog({
        defaultUri: folder ? vscode.Uri.joinPath(folder, name) : vscode.Uri.file(name),
        filters: { [l10n.t('Part list')]: ['csv'] },
        title: l10n.t('Export the part list (CSV)'),
      });
      if (!target) return;
      await vscode.workspace.fs.writeFile(target, new TextEncoder().encode(text));
      vscode.window.showInformationMessage(
        l10n.t('Kablix: part list exported to {0}', target.fsPath)
      );
    } catch (err) {
      this.reportError(err);
    }
  }

  /** Ouvre un diagram.json Wokwi, le lit et l'envoie à la webview pour conversion. */
  public async importWokwiDiagram(): Promise<void> {
    try {
      const picked = await vscode.window.showOpenDialog({
        canSelectMany: false,
        filters: { [l10n.t('Wokwi diagram')]: ['json'] },
        title: l10n.t('Open a Wokwi diagram (diagram.json)'),
      });
      if (!picked || picked.length === 0) return;
      const raw = await vscode.workspace.fs.readFile(picked[0]);
      const json = JSON.parse(Buffer.from(raw).toString('utf8'));
      this.post({ type: 'importWokwi', json });
    } catch (err) {
      this.reportError(err);
    }
  }

  // --- Format de projet .projix (schéma seul, sans le code) --------------------

  /** Demande à la webview son schéma puis enregistre un .projix (commande). */
  public requestSaveProject(): void {
    this.post({ type: 'requestSaveProject' });
  }

  /**
   * Construit et écrit une archive .projix : manifeste + schéma + composants
   * personnalisés. Le code n'est plus inclus (le .projix ne contient que le
   * schéma).
   */
  /**
   * Composants personnalisés à graver dans un .projix : ceux de la bibliothèque
   * installée QUE LE SCHÉMA UTILISE VRAIMENT, sinon l'ancien état global. Le
   * script de comportement est retiré — un .projix venu d'ailleurs ne doit pas
   * transporter de code exécutable, et le composant, lui, s'installe par son
   * .kompix.
   *
   * Le filtre sur les types employés n'est pas une économie de confort : sans
   * lui, TOUTE la bibliothèque installée partait dans chaque projet. Les deux
   * bancs de mesure pesaient 94 ko pour 4 ko de schéma, gonflés de sept
   * composants Grove qu'aucune de leurs pièces n'utilise — et ils se
   * regonflaient à chaque enregistrement, jusqu'à masquer les vraies
   * modifications dans le suivi de version.
   *
   * `hasHelp` part avec le script : la fiche vit dans le paquet, pas dans le
   * projet. Le garder allumerait, chez qui n'a pas installé le composant, un
   * bouton d'aide qui n'ouvrirait rien.
   */
  private customPartsForProjix(diagram: unknown): unknown[] {
    const parts =
      SimulatorPanel.library?.getComponents?.() ??
      this.context.globalState.get<unknown[]>(CUSTOM_PARTS_KEY, []);
    // Types réellement posés sur la feuille. Un schéma illisible (forme
    // inattendue) ne filtre rien : mieux vaut un projet trop gros qu'un projet
    // amputé des composants dont il a besoin pour se rouvrir ailleurs.
    const poses = SimulatorPanel.partTypesOf(diagram);
    // Composant posé que la bibliothèque n'a pas, mais que le projet ouvert
    // embarquait : sa copie gravée repart avec le projet (l'atelier l'affiche
    // grâce à elle). La version installée, quand elle existe, prime toujours.
    const presents = new Set((parts as any[]).map((p) => p?.type));
    const repris = [...(this.embarquesDuProjet ?? [])]
      .filter(([type]) => !presents.has(type) && (poses === null || poses.has(type)))
      .map(([, p]) => p);
    return [...(parts as any[]), ...repris]
      .filter((p) => poses === null || poses.has(p?.type))
      .map((p) => {
        if (!p?.behaviorScript && !p?.hasHelp) return p;
        const { behaviorScript: _drop, hasHelp: _drop2, ...rest } = p;
        return rest;
      });
  }

  /**
   * Problèmes du document système d'un projet : lecture (pièce ou liaison
   * illisible) puis contrôle contre le schéma (repère absent ou en double,
   * fichier manquant). Liste vide quand il n'y a pas de document système.
   */
  static problemesSysteme(
    brut: unknown,
    diagram: unknown,
    fichiers: Array<{ path: string }> = []
  ): ProblemeSysteme[] {
    if (brut === undefined) return [];
    const { systeme, problemes } = lireSysteme(brut);
    if (!systeme) return problemes;
    const reperes = reperesDuSchema(diagram);
    // Schéma illisible : on ne déclare pas tous les repères « absents », et les
    // contrôles de rôles par le schéma sautent.
    const controle = controlerSysteme(
      systeme,
      reperes ?? systeme.pieces.flatMap((p) => {
        const ref = repereEffectif(p);
        return ref ? [ref] : [];
      }),
      fichiers.map((f) => f.path),
      typesDuSchema(diagram) ?? undefined
    );
    return [...problemes, ...controle];
  }

  /**
   * Données de la vue 3D (lot D6c) : document lu, volumes des pièces (paquets
   * de la bibliothèque dépliés, maillages de `system/`) et problèmes contrôlés
   * contre le schéma de la webview. Document illisible : l'avertissement
   * habituel, et rien n'est envoyé. `calcul` : numéro d'une demande faite vue
   * fermée, rendu tel quel ; elle reste silencieuse.
   */
  private async envoyerVue3D(diagram: unknown, calcul?: number): Promise<void> {
    const s = this.systemeDuProjet;
    if (!s) return;
    const { systeme } = lireSysteme(s.brut);
    const problemes = SimulatorPanel.problemesSysteme(s.brut, diagram, s.fichiers);
    if (!systeme) {
      if (calcul === undefined) void vscode.window.showWarningMessage(SimulatorPanel.messageSysteme(problemes));
      return;
    }
    const lib = SimulatorPanel.library as { paquetDe?: (type: string) => Uint8Array | undefined } | undefined;
    // Paquets embarqués en secours (recette A10.4e) : exemples 3D prêts sans rien copier.
    const dossier = this.extensionUri.fsPath;
    // Attributs de chaque composant de la feuille, par repère : un paquet à
    // forme calculée (transistor en TO-220…) suit les propriétés de la pièce.
    const parts = (diagram as { parts?: unknown } | undefined)?.parts;
    const attrsParRepere = new Map<string, Record<string, unknown>>();
    if (Array.isArray(parts)) {
      for (const p of parts as Array<{ id?: unknown; attrs?: unknown }>) {
        if (typeof p?.id === 'string' && p.attrs && typeof p.attrs === 'object') attrsParRepere.set(p.id, p.attrs as Record<string, unknown>);
      }
    }
    const volumes = await volumesDuSysteme(
      systeme, (type) => lib?.paquetDe?.(type), s.fichiers, undefined,
      (type) => paquetEmbarque(dossier, type), (repere) => attrsParRepere.get(repere),
    );
    this.post({ type: 'vue3d', donnees: { doc: systeme, volumes, problemes }, ...(calcul === undefined ? {} : { calcul }) });
  }

  /**
   * Schéma reçu de la webview : un composant déplacé sur la feuille déplace sa
   * pièce du montage 3D (point 1 de Frank, 23/12/2026). Le brut, regravé à
   * l'enregistrement, est modifié ; la webview rafraîchit sa vue 3D ouverte.
   * Annuler le déplacement renvoie le schéma d'avant : la pièce revient.
   */
  private suivreSchema(diagram: unknown): void {
    if (!this.systemeDuProjet || diagram === undefined) return;
    const apres = positionsDuSchema(diagram);
    const avant = this.planSysteme;
    this.planSysteme = apres;
    if (!avant) return;
    const bougees = suivreDeplacements(this.systemeDuProjet.brut, avant, apres);
    if (bougees.length > 0) this.post({ type: 'systemeDeplace', pieces: bougees });
  }

  /** Message d'avertissement, une ligne, pour les problèmes du document système. */
  static messageSysteme(problemes: ProblemeSysteme[]): string {
    const cibles = (cle: ProblemeSysteme['cle']) =>
      problemes.filter((p) => p.cle === cle).map((p) => p.cible ?? '?');
    const morceaux: string[] = [];
    if (problemes.some((p) => p.cle === 'format')) morceaux.push(l10n.t('the 3D assembly is unreadable'));
    const futur = cibles('version-future');
    if (futur.length) morceaux.push(l10n.t('the 3D assembly comes from a newer version of Kablix'));
    const absents = cibles('ref-absente');
    if (absents.length) morceaux.push(l10n.t('parts not in the schematic: {0}', absents.join(', ')));
    const doublons = cibles('ref-doublon');
    if (doublons.length) morceaux.push(l10n.t('parts used twice: {0}', doublons.join(', ')));
    const fichiers = cibles('fichier-absent');
    if (fichiers.length) morceaux.push(l10n.t('missing files: {0}', fichiers.join(', ')));
    // Rôles (convention `rôle:repère`) : cible = id de la pièce, inerte en simulation.
    const roles: Array<[ProblemeSysteme['cle'], (ids: string) => string]> = [
      ['role-inconnu', (ids) => l10n.t('unknown roles: {0}', ids)],
      ['role-sans-repere', (ids) => l10n.t('roles without a designator: {0}', ids)],
      ['role-ref-different', (ids) => l10n.t('role and designator disagree: {0}', ids)],
      ['role-doublon', (ids) => l10n.t('role given twice: {0}', ids)],
      ['role-type', (ids) => l10n.t('role not matching the component: {0}', ids)],
      ['role-repere-absent', (ids) => l10n.t('driving component not in the schematic: {0}', ids)],
    ];
    for (const [cle, texte] of roles) {
      const ids = cibles(cle);
      if (ids.length) morceaux.push(texte(ids.join(', ')));
    }
    const ignores = problemes.filter((p) =>
      ['piece-invalide', 'piece-doublon', 'liaison-invalide', 'liaison-doublon', 'liaison-piece-absente'].includes(p.cle)
    ).length;
    if (ignores) morceaux.push(l10n.t('{0} faulty item(s) (parts or joints)', String(ignores)));
    return l10n.t('Kablix: 3D assembly of the project — {0}.', morceaux.join(' ; '));
  }

  /** Types de composants posés sur un schéma, ou `null` s'il est illisible. */
  private static partTypesOf(diagram: unknown): Set<string> | null {
    const parts = (diagram as { parts?: unknown } | undefined)?.parts;
    if (!Array.isArray(parts)) return null;
    const types = new Set<string>();
    for (const p of parts) {
      const type = (p as { type?: unknown } | undefined)?.type;
      if (typeof type === 'string') types.add(type);
    }
    return types;
  }

  /** Sérialise le projet .projix (manifeste + schéma + composants perso). */
  private async buildProjixBytes(diagram: unknown, board?: Board): Promise<Uint8Array> {
    // Le schéma est enrichi des composants personnalisés QU'IL UTILISE, pour
    // rester autonome à la réouverture sur un autre poste sans emporter toute la
    // bibliothèque du poste d'origine. La source est la BIBLIOTHÈQUE .kompix —
    // comme pour sendCustomParts : `globalState` n'est plus qu'un vestige,
    // rempli à l'ouverture d'un projet, donc porteur de la version telle qu'elle
    // était enregistrée AILLEURS (dessin sans dimensions des projets d'avant
    // v2026.8.89, métadonnées perdues). Repli sur lui quand la bibliothèque
    // n'est pas là (tests, hôte réduit).
    // Bibliothèque en cours de (re)lecture (démarrage, composant tout juste
    // installé) : on attend la liste complète, un projet enregistré sur une
    // liste vide se rouvrait sans ses composants ni leurs fils sur un autre poste.
    await SimulatorPanel.library?.whenReady?.();
    const customParts = this.customPartsForProjix(diagram);
    const diagramPayload = { ...(diagram as object), customParts };
    const manifest: ProjixManifest = {
      format: 'projix',
      version: PROJIX_FORMAT_VERSION,
      app: this.appVersion(),
      board: board ?? this.currentBoard,
      createdAt: new Date().toISOString(),
      codeFile: this.codeFileRef(),
      codeFileAbs: this.codeFileUri?.fsPath,
    };
    // Réglages du panneau de débogage (masquages 👁 + bases d'affichage) : gravés
    // avec le projet, omis tant que rien n'est réglé. `effectiveDebugVars` fait
    // suivre les masquages hérités de l'état global (≤ v193) : le premier
    // enregistrement les fait passer dans le .projix.
    const debugVars = this.effectiveDebugVars();
    if (!SimulatorPanel.emptyDebugVars(debugVars)) manifest.debugVars = debugVars;
    // Analyseur logique : la dernière capture et les réglages de l'instrument.
    // Omis quand il n'y a rien à graver — un projet sans pince n'emporte pas un
    // champ vide.
    const analyseur = this.analyseurPourProjix();
    if (analyseur) manifest.analyseur = analyseur;
    // Backup hot-exit : grave l'état ● du moment (consommé ici). Les .projix
    // enregistrés normalement n'ont jamais ce champ (toujours « propre »).
    if (this.backupDirtyFlag !== undefined) {
      manifest.dirtyAtExit = this.backupDirtyFlag;
      this.backupDirtyFlag = undefined;
    }
    // Schéma seul : pas de codeRoot transmis. Le document système du projet
    // ouvert repart tel quel (piste 11).
    return packProject({
      manifest,
      diagramJson: JSON.stringify(diagramPayload),
      system: this.systemeDuProjet?.brut,
      systemFiles: this.systemeDuProjet?.fichiers,
    });
  }

  private async saveProject(diagram: unknown, board?: Board, saveAs = false): Promise<void> {
    // Écriture ponctuelle (backup hot-exit) : écrit à cet endroit sans changer
    // la cible courante ni l'état projet.
    const oneShot = this.oneShotTarget;
    this.oneShotTarget = undefined;
    try {
      if (oneShot) {
        const bytes = await this.buildProjixBytes(diagram, board);
        await vscode.workspace.fs.writeFile(oneShot, bytes);
        return;
      }
      // Cible imposée par le CustomEditor (Ctrl+S natif) : l'URI du document,
      // sauf s'il est encore « untitled » (→ dialogue au premier enregistrement).
      const boundTarget =
        this.documentUri && this.documentUri.scheme !== 'untitled'
          ? this.documentUri
          : undefined;
      // Enregistrer (pas « sous ») avec un .projix déjà connu : écriture
      // directe au même endroit, sans boîte de dialogue.
      let target = saveAs ? undefined : (boundTarget ?? this.projectUri);
      const silent = target !== undefined;
      if (!target) {
        const folders = vscode.workspace.workspaceFolders;
        // Nom par défaut = nom du projet ouvert/enregistré, sinon le fichier de
        // code associé (sans chemin ni extension), sinon repli générique.
        const base = this.projectDisplayName() ?? 'schema-kablix';
        const fileName = `${base}.projix`;
        const defaultUri = this.projectUri ??
          (folders?.length
            ? vscode.Uri.joinPath(folders[0].uri, fileName)
            : vscode.Uri.file(fileName));
        target = await vscode.window.showSaveDialog({
          defaultUri,
          filters: { [l10n.t('Kablix project')]: ['projix'] },
          title: l10n.t('Save the Kablix project'),
        });
        if (!target) return;
      }

      const bytes = await this.buildProjixBytes(diagram, board);
      // Empreinte posée AVANT l'écriture : la notification du disque qui suit
      // doit se reconnaître comme la nôtre (projetModifieDehors).
      this.empreinteProjet = SimulatorPanel.empreinte(bytes);
      await vscode.workspace.fs.writeFile(target, bytes);
      this.projectUri = target;
      this.projectBaseName = baseNameNoExt(target.fsPath);
      this.rememberLastProject(target);
      this.postProjectName();
      // Confirmation visible DANS l'atelier (statut « Projet sauvegardé »).
      this.post({ type: 'projectSaved' });
      if (silent) {
        // Enregistrement direct : simple message TEMPORAIRE dans la barre d'état.
        vscode.window.setStatusBarMessage(
          l10n.t('Kablix: project saved to {0}', target.fsPath),
          4000
        );
      } else {
        vscode.window.showInformationMessage(
          l10n.t('Kablix: project saved to {0}', target.fsPath)
        );
      }
      // Untitled devenu un vrai fichier : le CustomEditor doit désormais viser
      // ce fichier pour les Ctrl+S suivants.
      const wasUntitled = this.documentUri?.scheme === 'untitled';
      this.documentUri = target;
      // Save « intelligent » d'un untitled : l'onglet untitled reste marqué ●
      // côté VS Code (il ignore notre écriture). On le REMPLACE par le vrai
      // fichier ouvert dans le même éditeur Kablix, à la même place.
      if (this.pendingReopenAfterSave && wasUntitled) {
        this.pendingReopenAfterSave = false;
        await this.reopenAsFile(target);
      }
    } catch (err) {
      this.reportError(err);
    } finally {
      this.pendingReopenAfterSave = false;
      // Débloque un éventuel Ctrl+S natif du CustomEditor en attente.
      this.pendingSaveResolve?.();
      this.pendingSaveResolve = undefined;
    }
  }

  /** Remplace l'onglet untitled courant par le fichier .projix qu'on vient
   *  d'écrire : ouvre le vrai fichier dans l'éditeur Kablix (même colonne) puis
   *  ferme l'onglet untitled — l'utilisateur retrouve son schéma, désormais nommé
   *  et sans point ●. */
  private async reopenAsFile(target: vscode.Uri): Promise<void> {
    const column = this.panel.viewColumn;
    try {
      await vscode.commands.executeCommand(
        'vscode.openWith',
        target,
        'kablix.projix',
        column
      );
      // Ferme l'onglet untitled remplacé (après l'ouverture du fichier réel).
      // `panel.dispose()` seul le ferme sans passer par VS Code : son document
      // « Nouveau projet.projix » reste marqué modifié (●) dans le gestionnaire de
      // copies de travail, et la fermeture de la fenêtre réclame alors son
      // enregistrement (signalé par Frank). On le réverse donc d'abord, par la
      // commande native : le document redevient propre, puis l'onglet se ferme.
      try {
        this.panel.reveal(column, false);
        await vscode.commands.executeCommand('workbench.action.revertAndCloseActiveEditor');
      } catch {
        // repli : fermeture brute
      }
      this.panel.dispose();
    } catch {
      // Ouverture impossible : on laisse l'onglet untitled en place (le fichier
      // est déjà écrit sur le disque, rien n'est perdu).
    }
  }

  /**
   * Ouvre un .projix : lit l'archive puis recharge le schéma et la carte dans la
   * webview. Le code éventuel d'anciennes archives est ignoré (schéma seul).
   * `uri` fourni (double-clic sur un .projix dans l'explorateur) : pas de
   * boîte de dialogue.
   */
  public async openProject(uri?: vscode.Uri): Promise<void> {
    try {
      // Modifications non enregistrées : mise en garde bloquante avant d'écraser
      // le schéma courant par le projet ouvert (OK = continuer, Annuler = renoncer).
      if (this.projectDirty) {
        const ok = l10n.t('Open anyway');
        const choice = await vscode.window.showWarningMessage(
          l10n.t('The current project has unsaved changes. Opening another project will discard them.'),
          { modal: true },
          ok
        );
        if (choice !== ok) return;
      }
      const picked = uri
        ? [uri]
        : await vscode.window.showOpenDialog({
            canSelectMany: false,
            filters: { [l10n.t('Kablix project')]: ['projix'] },
            title: l10n.t('Open a Kablix project'),
          });
      if (!picked || picked.length === 0) return;

      const bytes = await vscode.workspace.fs.readFile(picked[0]);
      await this.openProjectFromBytes(bytes, picked[0]);
      // Disposition déjà posée ici (projet ouvert depuis un atelier existant) :
      // le programme peut être montré tout de suite.
      await this.revealPendingCodeFile();
      vscode.window.showInformationMessage(
        l10n.t('Kablix: project {0} loaded.', picked[0].fsPath.split(/[\\/]/).pop() ?? '')
      );
    } catch (err) {
      this.reportError(err);
    }
  }

  /**
   * Recharge un projet .projix à partir de ses octets et de son URI (appelé par
   * openProject après lecture disque, et par le CustomEditor à l'ouverture d'un
   * document). Ne touche pas à l'UI de dialogue.
   */
  private async openProjectFromBytes(bytes: Uint8Array, uri: vscode.Uri): Promise<void> {
    const project = await unpackProject(bytes);
    this.empreinteProjet = SimulatorPanel.empreinte(bytes);
    this.projectUri = uri; // cible du bouton Enregistrer (sans dialogue)
    this.projectBaseName = baseNameNoExt(uri.fsPath);
    this.rememberLastProject(uri);
    this.postProjectName();

    // Recharge le schéma et la carte dans la webview (et les composants perso).
    const diagram = project.diagram as { customParts?: unknown[] } | undefined;
    const customParts = Array.isArray(diagram?.customParts) ? diagram.customParts : undefined;
    this.embarquesDuProjet = new Map(
      (customParts ?? [])
        .filter((p: any) => typeof p?.type === 'string')
        .map((p: any) => [p.type as string, p])
    );
    // Un projet qui embarque des composants perso les rend au repli global. Un
    // projet qui n'en a AUCUN (`customParts: []`, le cas ordinaire) ne doit rien
    // écraser : ce repli sert quand la bibliothèque n'a pas fini de se lire, et
    // le vider laissait la palette sans ses composants installés.
    if (customParts && customParts.length > 0) {
      await this.context.globalState.update(CUSTOM_PARTS_KEY, customParts);
    }
    // Document système (piste 11) : gardé pour être regravé, contrôlé contre
    // les repères du schéma. Un problème se dit sans bloquer l'ouverture.
    this.systemeDuProjet =
      project.system !== undefined ? { brut: project.system, fichiers: project.systemFiles } : undefined;
    this.planSysteme = positionsDuSchema(project.diagram);
    const problemesSysteme = SimulatorPanel.problemesSysteme(project.system, project.diagram, project.systemFiles);
    if (problemesSysteme.length > 0) {
      void vscode.window.showWarningMessage(SimulatorPanel.messageSysteme(problemesSysteme));
    }
    this.setCurrentBoard(project.manifest.board ?? this.currentBoard);
    // Réglages du panneau de débogage du projet (masquages + bases). Envoyés
    // AVANT restoreCodeFile : celui-ci repostera le repli hérité si le projet
    // n'en porte aucun.
    this.setDebugVars(project.manifest.debugVars?.hidden, project.manifest.debugVars?.bases);
    this.postDebugVars();
    // Analyseur logique : la mesure du projet et les réglages de l'instrument.
    // Repris AVANT l'ouverture de l'onglet, pour qu'il ait de quoi afficher dès
    // le premier rendu (consigne : jamais du vide hors simulation).
    this.chargerAnalyseur(project.manifest.analyseur);
    this.post({
      type: 'loadProject',
      diagram: project.diagram,
      board: project.manifest.board,
      customParts: await this.installesDabord(customParts ?? [], project.diagram),
      hasSystem: this.systemeDuProjet !== undefined,
    });
    // Restaure le fichier de code à exécuter/déboguer mémorisé dans le projet
    // (résolu en priorité à côté du .projix ; l'ancien fichier est oublié).
    await this.restoreCodeFile(
      project.manifest.codeFile,
      vscode.Uri.joinPath(uri, '..'),
      project.manifest.codeFileAbs,
      this.projectBaseName
    );
  }

  /**
   * Composants embarqués d'un .projix, remplacés par la version INSTALLÉE quand
   * la bibliothèque a le même type.
   *
   * Le .projix grave la copie du poste qui l'a enregistré, figée à ce jour-là.
   * Envoyée telle quelle, elle s'enregistrait dans l'atelier PAR-DESSUS la
   * bibliothèque : un projet enregistré avant une mise à jour du composant
   * ramenait l'ancienne définition. C'est ce qui rendait muette la sonde SD1 du
   * dmx-pico de Frank (23/09) : sa copie de la carte DMX n'a pas de reflets de
   * sonde. La copie embarquée ne sert qu'à rouvrir le projet là où le
   * composant n'est PAS installé.
   *
   * S'y AJOUTENT les composants installés que le schéma pose sans les embarquer
   * (`customParts: []`, cas de Chauffage.projix) : la liste complète de la
   * bibliothèque (`sendCustomParts`) n'arrive qu'APRÈS le schéma, qui écartait
   * alors un LM35 pourtant installé en le disant « inconnu » (build 308).
   *
   * Le script de comportement est retiré, comme dans `sendCustomParts` : il
   * voyage à part, après approbation.
   */
  private async installesDabord(embarques: unknown[], diagram?: unknown): Promise<unknown[]> {
    await SimulatorPanel.library?.whenReady?.();
    const installes = SimulatorPanel.library?.getComponents?.() as any[] | undefined;
    if (!installes?.length) return embarques;
    const sansScript = (p: any) => {
      const { behaviorScript: _drop, ...rest } = p;
      return rest;
    };
    const parType = new Map(installes.map((p) => [p?.type, p]));
    const resultat = embarques.map((p: any) => {
      const installe = parType.get(p?.type);
      return installe ? sansScript(installe) : p;
    });
    const dejaLa = new Set(embarques.map((p: any) => p?.type));
    const poses = SimulatorPanel.partTypesOf(diagram);
    for (const type of poses ?? []) {
      const installe = parType.get(type);
      if (installe && !dejaLa.has(type)) resultat.push(sansScript(installe));
    }
    return resultat;
  }

  /** Version PUBLIQUE de l'extension enregistrée dans le .projix (jamais le
   *  numéro de build interne : le fichier part chez l'utilisateur). */
  private appVersion(): string {
    return versionPublique() || '?';
  }

  /**
   * Envoie à la webview les composants .kompix de la bibliothèque, puis leurs
   * scripts de comportement séparément (ils sont trop gros pour voyager dans
   * `customParts`, et un code distant doit d'abord être approuvé).
   * Retient au passage les types envoyés : c'est la référence qui permettra de
   * distinguer une VRAIE suppression d'une liste simplement périmée.
   *
   * Le premier scan de la bibliothèque tourne en tâche de fond : sans l'attendre,
   * un atelier ouvert au démarrage recevait une liste VIDE et sa palette restait
   * sans les composants installés (Frank, v2026.8.89).
   */
  private async sendCustomParts(): Promise<void> {
    await SimulatorPanel.library?.whenReady?.();
    // Composants .kompix depuis la bibliothèque locale, sinon repli globalState.
    const parts = SimulatorPanel.library?.getComponents?.()
      ?? this.context.globalState.get<unknown[]>(CUSTOM_PARTS_KEY, []);
    const behaviorScripts: Array<{ type: string; script: string; origin?: string; label?: string; behaviorHash?: string; accepted?: boolean }> = [];
    this.sentCustomPartTypes = new Set<string>();
    const partsCleaned = (parts as any[]).map((p) => {
      this.sentCustomPartTypes.add(p.type as string);
      const cleaned = { ...p };
      if (p.behaviorScript) {
        behaviorScripts.push({
          type: p.type,
          script: p.behaviorScript,
          origin: p.kompixMeta?.origin,
          label: p.label,
          behaviorHash: p.kompixMeta?.behaviorHash,
          accepted: p.kompixMeta?.behaviorAccepted === true,
        });
        delete cleaned.behaviorScript;
      }
      return cleaned;
    });
    this.post({ type: 'customParts', parts: partsCleaned });
    for (const { type: componentType, script, origin, label, behaviorHash, accepted } of behaviorScripts) {
      // Si distant et pas accepté, demander confirmation à la webview.
      // `accepted` vient de l'index de la bibliothèque : un « Faire confiance »
      // déjà donné pour CE hash évite de reposer la question à chaque
      // ouverture — c'est tout l'objet de acceptBehaviorHash().
      if (origin === 'remote' && behaviorHash && !accepted) {
        this.post({ type: 'injectBehavior', componentType, script, origin, label, behaviorHash });
      } else {
        this.post({ type: 'injectBehavior', componentType, script, origin });
      }
    }
  }

  /** Rafraîchit la palette de tous les ateliers ouverts (après un téléchargement). */
  public static refreshCustomParts(): void {
    for (const panel of SimulatorPanel.panels) void panel.sendCustomParts();
  }

  /**
   * Retire de tous les ateliers ouverts des composants supprimés de la
   * bibliothèque. Un simple renvoi de la liste ne suffirait pas : la webview
   * ajoute ce qu'elle reçoit sans jamais retirer ce qui a disparu — le composant
   * resterait dans la palette, et la première retouche du schéma le
   * réenregistrerait sur le disque.
   */
  public static notifyCustomPartsRemoved(types: string[]): void {
    if (!types.length) return;
    for (const panel of SimulatorPanel.panels) {
      for (const type of types) panel.sentCustomPartTypes.delete(type);
      panel.post({ type: 'customPartsRemoved', types });
    }
  }

  /**
   * Reflète dans la bibliothèque la liste de composants renvoyée par la webview.
   *
   * Trois pièges, tous corrigés ici :
   * - le script embarqué ne voyage PAS dans `customParts` : il faut le remettre,
   *   sinon le réenregistrement viderait `behavior.mjs` du .kompix ;
   * - un composant téléchargé ne doit jamais repasser par `savePartDataAsKompix`,
   *   qui le réécrirait « local » — donc approuvé d'office ;
   * - un composant retiré de la palette doit disparaître du disque, sinon il
   *   revient au rechargement suivant. On ne supprime que ce que CET atelier
   *   avait reçu : une palette périmée (téléchargement fait ailleurs entre-temps)
   *   n'emporte pas les nouveautés qu'elle ignore.
   */
  private async saveCustomPartsAsKompix(parts: any[]): Promise<void> {
    const lib = SimulatorPanel.library;
    if (!lib) return;
    const known = new Map<string, any>(
      ((lib.getComponents?.() ?? []) as any[]).map((p) => [p.type as string, p])
    );
    const sent = new Set<string>(parts.map((p) => p.type as string));

    for (const part of parts) {
      const before = known.get(part.type as string);
      if (lib.getIndexEntry?.(part.type)?.origin === 'remote') continue;
      const complete = before?.behaviorScript && !part.behaviorScript
        ? { ...part, behaviorScript: before.behaviorScript }
        : part;
      // Chaque écriture relance un scan complet de la bibliothèque : ne réécrire
      // que ce qui a réellement bougé.
      if (before && kompixSignature(before) === kompixSignature(complete)) continue;
      try {
        await lib.savePartDataAsKompix(complete, '0.1.0');
      } catch (err) {
        console.error('Erreur sauvegarde .kompix :', err);
      }
    }

    for (const type of this.sentCustomPartTypes) {
      if (!sent.has(type) && known.has(type)) await lib.removeKompix?.(type);
    }
    this.sentCustomPartTypes = sent;
  }

  /** Exporte un composant personnalisé en fichier .kompix (save-as). */
  private async saveCustomPartFile(part: any): Promise<void> {
    const lib = SimulatorPanel.library;
    if (!lib) return;
    const safeName = (part.label ?? 'composant').replace(/[^\p{L}\p{N}_-]+/gu, '-').toLowerCase();
    const folders = vscode.workspace.workspaceFolders;
    const defaultUri = folders?.length
      ? vscode.Uri.joinPath(folders[0].uri, `${safeName}.kompix`)
      : vscode.Uri.file(`${safeName}.kompix`);
    const target = await vscode.window.showSaveDialog({
      defaultUri,
      filters: { [l10n.t('Kablix part')]: ['kompix'] },
      title: l10n.t('Export the part'),
    });
    if (!target) return;
    try {
      const buffer = await lib.createKompixBufferFromPartData(part, '0.1.0');
      await vscode.workspace.fs.writeFile(target, new Uint8Array(buffer));
      vscode.window.showInformationMessage(l10n.t('Kablix: part exported to {0}', target.fsPath));
    } catch (err) {
      vscode.window.showErrorMessage(l10n.t('Kablix: export failed: {0}', err instanceof Error ? err.message : String(err)));
    }
  }

  /**
   * Retouche d'un dessin du créateur de composants dans l'éditeur SVG du
   * système (Inkscape…) : le dessin part dans un fichier de travail, s'ouvre
   * dans l'éditeur CHOISI PAR L'UTILISATEUR (réglage `kablix.svgEditorPath`),
   * et chaque ENREGISTREMENT le renvoie à la webview. On ne peut pas savoir
   * quand l'éditeur se ferme — mais on voit chacune de ses écritures, ce qui
   * vaut mieux qu'une seule relecture finale.
   */
  private async editSvgExternally(which: 'ext' | 'int', svg: string): Promise<void> {
    const dir = this.context.globalStorageUri;
    await vscode.workspace.fs.createDirectory(dir);
    const uri = vscode.Uri.joinPath(
      dir,
      which === 'ext' ? 'kablix-dessin-externe.svg' : 'kablix-schema-interne.svg'
    );
    await vscode.workspace.fs.writeFile(uri, new TextEncoder().encode(svg));
    const stat = await vscode.workspace.fs.stat(uri);
    const previous = this.svgWatches.get(which);
    if (previous) clearInterval(previous.timer);
    this.svgWatches.set(which, {
      uri,
      mtime: stat.mtime,
      timer: setInterval(() => void this.pollEditedSvg(which), 800),
    });
    await openInSvgEditor(uri);
  }

  /** Le fichier de travail a-t-il été réenregistré ? Si oui, retour à la webview. */
  private async pollEditedSvg(which: 'ext' | 'int'): Promise<void> {
    const watch = this.svgWatches.get(which);
    if (!watch) return;
    try {
      const stat = await vscode.workspace.fs.stat(watch.uri);
      if (stat.mtime <= watch.mtime) return;
      watch.mtime = stat.mtime;
      const text = new TextDecoder().decode(await vscode.workspace.fs.readFile(watch.uri));
      if (text.trim()) this.post({ type: 'svgEdited', which, svg: text });
    } catch {
      // Enregistrement atomique : le fichier disparaît une fraction de seconde.
    }
  }

  /** Fin de la surveillance (créateur refermé, panneau détruit). */
  private stopSvgWatchers(): void {
    for (const watch of this.svgWatches.values()) clearInterval(watch.timer);
    this.svgWatches.clear();
  }

  /** Enregistre le schéma exporté en SVG via un dialogue de sauvegarde. */
  private async saveSvg(svg: string): Promise<void> {
    const folders = vscode.workspace.workspaceFolders;
    // Nom par défaut = nom du projet ouvert/enregistré, sinon fichier de code
    // associé, sinon nom du dossier de travail, sinon repli générique.
    const base =
      this.projectDisplayName() ??
      (folders?.length ? baseNameNoExt(folders[0].uri.fsPath) : null) ??
      'schema-kablix';
    const fileName = `${base}.svg`;
    const defaultUri = folders?.length
      ? vscode.Uri.joinPath(folders[0].uri, fileName)
      : vscode.Uri.file(fileName);
    const target = await vscode.window.showSaveDialog({
      defaultUri,
      filters: { [l10n.t('SVG image')]: ['svg'] },
      title: l10n.t('Export the diagram as SVG'),
    });
    if (!target) return;
    await vscode.workspace.fs.writeFile(target, new TextEncoder().encode(svg));
    vscode.window.showInformationMessage(l10n.t('Kablix: diagram exported to {0}', target.fsPath));
  }

  /** Enregistre les mesures du traceur de courbes (format CSV long). */
  private async saveCsv(csv: string): Promise<void> {
    const folders = vscode.workspace.workspaceFolders;
    const base = this.projectDisplayName() ?? 'mesures-kablix';
    const fileName = `${base}.csv`;
    const defaultUri = folders?.length
      ? vscode.Uri.joinPath(folders[0].uri, fileName)
      : vscode.Uri.file(fileName);
    const target = await vscode.window.showSaveDialog({
      defaultUri,
      filters: { [l10n.t('CSV measurements')]: ['csv'] },
      title: l10n.t('Export the plotter data (CSV)'),
    });
    if (!target) return;
    await vscode.workspace.fs.writeFile(target, new TextEncoder().encode(csv));
    vscode.window.showInformationMessage(l10n.t('Kablix: measurements exported to {0}', target.fsPath));
  }

  /** Vrai dès que la webview a annoncé « ready » : avant, elle n'écoute pas
   *  encore et tout message envoyé est PERDU. */
  private webviewReady = false;
  /** Messages émis avant ce « ready », rejoués dans l'ordre à son arrivée. */
  private readonly postQueue: unknown[] = [];

  /**
   * Envoi vers la webview, MIS EN FILE tant qu'elle n'a pas dit « ready ».
   *
   * L'atelier s'ouvrait vide au hasard (dht11, CI3-uno, ventilo… retours de
   * Frank) alors que le `.projix` était intact : `resolveCustomEditor` lit le
   * fichier et poste `loadProject` en quelques millisecondes, quand la webview
   * en met bien plus à charger son bundle. Le message partait donc AVANT que le
   * script n'installe son écouteur — le tampon interne de VS Code le rattrape
   * la plupart du temps, mais pas toujours (onglet restauré, machine chargée),
   * et le schéma tombait alors dans le vide : atelier vierge, sans erreur, que
   * seule une réouverture réparait. La file supprime la course : rien ne part
   * avant que la webview écoute pour de bon.
   */
  private post(message: unknown): void {
    if (!this.webviewReady) {
      this.postQueue.push(message);
      // Filet : si « ready » n'arrive jamais (bundle en erreur), on finit par
      // envoyer quand même — au pire c'est le comportement d'avant, jamais pire.
      if (this.readyTimer === undefined) this.armReadyTimer();
      return;
    }
    void this.panel.webview.postMessage(message);
  }

  private readyTimer: ReturnType<typeof setTimeout> | undefined;

  /**
   * Arme le filet de 20 s. Un onglet restauré mais CACHÉ ne charge sa page
   * qu'une fois affiché (constaté le 06/11/2026 : page lancée 27 s après la
   * création) : tant qu'il est caché, l'absence de « ready » est normale, et
   * vider la file déclarerait la page prête trop tôt — tout ce qui suivrait
   * partirait sans file d'attente, vers une page qui n'écoute pas encore. On
   * ne vide donc qu'après 20 s pleines À L'ÉCRAN : visible au départ du délai
   * ET à son terme. Sinon on réarme.
   */
  private armReadyTimer(): void {
    const visibleAuDepart = this.hostVisible();
    this.readyTimer = setTimeout(() => {
      this.readyTimer = undefined;
      if (this.webviewReady) return;
      const visible = this.hostVisible();
      if (visible === undefined) return; // onglet fermé entre-temps
      if (visible && visibleAuDepart) this.flushPostQueue();
      else this.armReadyTimer();
    }, 20_000);
  }

  /** Onglet à l'écran ; `undefined` s'il est fermé (l'hôte refuse alors toute lecture). */
  private hostVisible(): boolean | undefined {
    if (!SimulatorPanel.panels.has(this)) return undefined; // session close
    try {
      return this.panel.visible;
    } catch {
      return undefined;
    }
  }

  /** « ready » reçu : la webview écoute, on vide la file dans l'ordre d'émission. */
  private flushPostQueue(): void {
    if (this.readyTimer !== undefined) {
      clearTimeout(this.readyTimer);
      this.readyTimer = undefined;
    }
    this.webviewReady = true;
    const attente = this.postQueue.splice(0);
    for (const m of attente) void this.panel.webview.postMessage(m);
  }

  /** Panneau rouvert après une fermeture avec modifications non enregistrées :
   *  recharge le schéma récupéré, restaure le contexte du projet, puis propose
   *  une fenêtre modale Enregistrer / Continuer sans enregistrer. */
  private async resumeAfterUnsavedClose(state: {
    diagram: unknown;
    board: Board | undefined;
    projectUri: vscode.Uri | undefined;
    projectBaseName: string | undefined;
    codeFileUri: vscode.Uri | undefined;
    systeme?: SimulatorPanel['systemeDuProjet'];
  }): Promise<void> {
    this.projectUri = state.projectUri;
    this.systemeDuProjet = state.systeme;
    this.planSysteme = positionsDuSchema(state.diagram);
    this.projectBaseName = state.projectBaseName;
    if (state.board) this.setCurrentBoard(state.board);
    this.pendingDiagram = state.diagram;
    this.pendingBoard = state.board;
    this.projectDirty = true;
    this.updateTitle();
    this.postProjectName();
    if (state.codeFileUri) this.setCodeFile(state.codeFileUri); // restaure le chip de code
    // Recharge le schéma tel qu'il était à la fermeture (markDirty : il reste
    // « non enregistré » tant qu'aucun enregistrement réel n'a eu lieu).
    // Avec les composants installés qu'il pose : sans eux, un composant de
    // bibliothèque serait écarté du schéma rouvert (la liste arrive après).
    this.post({
      type: 'loadProject',
      diagram: state.diagram,
      board: state.board,
      markDirty: true,
      customParts: await this.installesDabord([], state.diagram),
      hasSystem: this.systemeDuProjet !== undefined,
    });

    const save = l10n.t('Save');
    const discard = l10n.t('Continue without saving');
    const choice = await vscode.window.showWarningMessage(
      l10n.t('The project has unsaved changes that were about to be lost when the tab was closed.'),
      { modal: true },
      save,
      discard
    );
    if (choice === save) {
      await this.saveProject(state.diagram, state.board);
    } else {
      // « Continuer sans enregistrer » / fermeture de la modale : le panneau
      // reste ouvert avec le schéma restauré (toujours « non enregistré »), mais
      // la perte est acceptée — la PROCHAINE fermeture ne rouvre plus (sauf
      // nouvelle modification, qui remet le garde-fou).
      this.discardAccepted = true;
    }
  }

  private onDispose(): void {
    // Onglet fermé avec des modifications non enregistrées : l'API webview ne
    // permet PAS d'annuler la fermeture, mais le schéma reçu de la webview est
    // encore en mémoire. On rouvre le panneau avec ce schéma et on propose de
    // l'enregistrer (fenêtre modale Enregistrer / Continuer sans enregistrer).
    // Réouverture « modifications non enregistrées » : hack réservé au panneau
    // WebviewPanel historique. Un CustomEditor (document-backed) a le prompt de
    // fermeture NATIF de VS Code — ne pas rouvrir de panneau par-dessus.
    const reopen =
      this.documentUri === undefined &&
      this.projectDirty &&
      !this.discardAccepted && // l'utilisateur a déjà accepté la perte
      this.pendingDiagram !== undefined &&
      !SimulatorPanel.pendingReopen; // pas déjà en cours de réouverture
    if (reopen) {
      SimulatorPanel.pendingReopen = {
        diagram: this.pendingDiagram,
        board: this.pendingBoard ?? this.currentBoard,
        projectUri: this.projectUri,
        projectBaseName: this.projectBaseName,
        codeFileUri: this.codeFileUri,
        systeme: this.systemeDuProjet,
      };
    }

    SimulatorPanel.panels.delete(this);
    // Projet fermé : son journal de mesures n'a plus de raison d'être. C'est
    // une donnée de session — ce que l'utilisateur voulait garder, il l'a
    // exporté en CSV.
    AnalyseurJournal.fermer(this.analyseurCleRangee ?? this.analyseurCle());
    if (SimulatorPanel.lastActive === this) SimulatorPanel.lastActive = undefined;
    if (SimulatorPanel.current === this) SimulatorPanel.current = undefined;
    this.clearDebugLine();
    this.stopSvgWatchers();
    // Un port resté ouvert après la fermeture du simulateur serait une porte
    // sur le réseau local que plus personne ne surveille.
    this.netServer?.stop();
    this.netServer = undefined;
    this.netServerAnnounced = '';
    this.debugLineDecoration?.dispose();
    this.debugLineDecoration = undefined;
    while (this.disposables.length) {
      this.disposables.pop()?.dispose();
    }

    if (reopen) {
      // Rouvre au prochain tick (le dispose courant doit s'achever d'abord).
      setTimeout(() => SimulatorPanel.createOrShow(this.context), 0);
    }
  }

  private getHtml(webview: vscode.Webview): string {
    return buildWebviewHtml(webview, this.extensionUri);
  }
}

/** Enveloppe un WebviewPanel natif en SimulatorHost : le point « non
 *  enregistré » reste simulé par un ⬤ concaténé au titre de l'onglet. */
function wrapWebviewPanel(panel: vscode.WebviewPanel): SimulatorHost {
  return {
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
    onDidDispose: (l, t, d) => panel.onDidDispose(l, t, d),
    onDidChangeViewState: (l, t, d) => panel.onDidChangeViewState(l, t, d),
    setDirtyIndicator: (dirty, baseTitle) => {
      panel.title = dirty ? `${baseTitle} ⬤` : baseTitle;
    },
  };
}
