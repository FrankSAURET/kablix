import * as vscode from 'vscode';
import { SimulatorPanel, chooseSvgEditor, useSvgEditorMemory } from './panel';
import { GuidePanel, SHOW_GUIDE } from './guide';
import { promptLibraryUpdates } from './updates';
import { upgradeFirmware, checkFirmwareUpdate, firmwareForRealBoard, firmwareLabel, chipOf } from './firmware';
import { saveDefaultLayout, applyDefaultLayout, kablixColumn } from './layout';
import { registerProjixEditor, ProjixEditorProvider } from './projix-editor';
import { associateProjix, promptProjixAssociationOnFirstRun, refreshProjixIcon } from './associate';
import { promptRecommendedExtensions } from './recommend';
import { announceComponentLibrary } from './announce';
import { showPartHelp, SHOW_PART_HELP } from './partHelp';
import { ComponentManagerPanel } from './componentManager';
import { checkComponentsOnStartup } from './componentUpdates';
import { checkOrphanProjixAtStartup, openNewProjix, openOrRevealProjix, resumeOnglets } from './openproject';
import { KompixLibrary } from './kompixLibrary';
import { PicoUploader } from './picoUploader';
import { watchMicroPythonFiles } from './micropythonProject';
import { memoriserModeExtension } from './version';
import { redetecterArduinoCli } from './arduinoCliPistes';
import { AnalyseurJournal } from './analyseur-journal';
import { AnalyseurPanel } from './analyseur-panel';
import { commande, initialiserSuivi, trace } from './suivi';
import { SignalerPanel } from './signaler';
import { SettingsPanel } from './settingsPanel';

const l10n = vscode.l10n;

/** Fenêtre de démarrage pendant laquelle un volet Kablix visible est mis sur le
 *  compte de la restauration de session, pas d'un clic de l'utilisateur. Mesurée
 *  depuis le lancement du processus hôte, pas depuis `activate()`. */
const STARTUP_GRACE_MS = 3000;

export function activate(context: vscode.ExtensionContext): void {
  // Numéro de build interne visible seulement hors production (voir version.ts).
  memoriserModeExtension(context.extensionMode);
  // Journal des actions de la session (24 h max, joint au rapport sur demande, suivi.ts).
  initialiserSuivi(context);

  // Journaux de mesure laissés par une session qui s'est arrêtée brutalement :
  // sans ce balayage, le dossier temporaire grossirait sans fin.
  AnalyseurJournal.nettoyerOrphelins();

  // ONGLETS D'ANALYSEUR RESTAURÉS. VS Code réaffiche au démarrage les onglets
  // de webview qui étaient ouverts, mais ne les rend à l'extension que si
  // celle-ci a posé ce sérialiseur. Sans lui l'onglet revenait en cadavre :
  // absent du registre, donc plus un seul message ne l'atteignait — page vide,
  // sans même un nom de voie, pendant que le journal CSV se remplissait
  // normalement. L'atelier arrive généralement APRÈS : l'onglet est donc rendu
  // vivant tout de suite et se rattache au vol (cf. reprendreAnalyseur).
  context.subscriptions.push(
    AnalyseurPanel.enregistrerRestauration(
      context.extensionUri,
      (cle) => SimulatorPanel.reprendreAnalyseur(cle)
    )
  );

  // Filet du choix de l'éditeur SVG : VS Code n'inscrit les réglages d'une
  // extension qu'au chargement de la fenêtre, si bien qu'un `.vsix` installé et
  // utilisé dans la foulée refuse l'écriture de `kablix.svgEditorPath`. La
  // mémoire de l'extension, elle, accepte toujours.
  useSvgEditorMemory(context.globalState);

  // Bibliothèque de composants .kompix (global, partagée).
  const kompixLibrary = new KompixLibrary(context);
  SimulatorPanel.library = kompixLibrary;
  // Lance le scan asynchrone en arrière-plan (pas de blocage).
  void kompixLibrary.start().catch((err) => {
    console.error('Erreur initialisation bibliothèque kompix:', err);
  });

  // Gestionnaire d'upload Pico (détection des ports, transfert REPL).
  const picoUploader = new PicoUploader(context);
  void picoUploader.start().catch((err) => {
    console.error('Erreur initialisation PicoUploader:', err);
  });
  // Vue de la barre d'activité : cliquer l'icône Kablix ouvre DIRECTEMENT le
  // simulateur (panneau éditeur) et rend la main au volet Explorateur, pour que
  // le volet Kablix (quasi vide) n'occupe pas la barre latérale.
  const homeView = vscode.window.createTreeView('kablix.home', {
    treeDataProvider: {
      getChildren: () => [],
      getTreeItem: (item: vscode.TreeItem) => item,
    },
  });
  // Garde-fou de démarrage : la restauration de session peut faire transiter le
  // volet hidden→visible sans action de l'utilisateur, ce qui rouvrirait le
  // simulateur au lancement. L'extension s'activant PARESSEUSEMENT (plus
  // d'`onStartupFinished`), `activate()` ne tourne plus forcément au démarrage :
  // le repère n'est donc pas l'instant d'activation mais l'âge du processus hôte
  // (`process.uptime()`), qui, lui, démarre bien avec la fenêtre.
  const sinceWindowStart = process.uptime() * 1000;
  let startupSettled = sinceWindowStart >= STARTUP_GRACE_MS;
  const startupTimer = startupSettled
    ? undefined
    : setTimeout(() => {
        startupSettled = true;
      }, STARTUP_GRACE_MS - sinceWindowStart);
  // Anti-doublon : le cas « déjà visible à l'activation » (ci-dessous) et
  // l'événement de visibilité peuvent tomber ensemble sur un même clic.
  let lastOpen = 0;
  // Trace du chemin « clic sur l'icône » dans le journal des actions (suivi.ts) :
  // des élèves voient l'icône les renvoyer à l'Explorateur juste après une mise
  // à jour, sans qu'on sache le provoquer. Quelques lignes par clic.
  const pkg = context.extension.packageJSON as { version?: string; buildNumber?: number };
  trace(
    `icône : activation ${pkg.version}.${pkg.buildNumber}, fenêtre ouverte depuis ${Math.round(sinceWindowStart)} ms` +
      `, volet ${homeView.visible ? 'visible' : 'masqué'}, grâce ${startupSettled ? 'finie' : 'en cours'}`
  );
  const openWorkshop = (origine: string): void => {
    if (!startupSettled) {
      trace(`icône : ${origine} ignoré (grâce de démarrage)`);
      return;
    }
    if (Date.now() - lastOpen < 500) {
      trace(`icône : ${origine} ignoré (doublon < 500 ms)`);
      return;
    }
    lastOpen = Date.now();
    const relayout = (delai: number): void => {
      setTimeout(() => {
        applyDefaultLayout(context, true).then(
          () => trace('icône : disposition posée'),
          (err) => trace('icône : disposition en échec', err)
        );
      }, delai);
    };
    // Icône Kablix : révèle l'atelier .projix actif s'il y en a un, sinon en
    // ouvre un nouveau (document untitled). On NE rebascule PAS sur
    // l'Explorateur (ça volait le focus au .projix → applyDefaultLayout, qui
    // attend `panel.active`, ne se posait jamais quand un dossier était ouvert,
    // et rouvrait la sidebar que le layout veut fermer). On se contente de
    // fermer la sidebar Kablix : le layout du .projix (explorateur fermé +
    // grille 1/3-2/3) fait le reste. reveal() ferme aussi la sidebar.
    // reveal() rend le groupe du .projix actif → applyDefaultLayout peut
    // reposer la grille sur le BON groupe. `force` : un clic sur l'icône est
    // une action explicite, on rétablit la disposition Kablix même si elle a
    // déjà été posée cette session (ex. explorateur rouvert entre-temps).
    // Onglet disparu entre-temps (reveal() faux) : on retombe sur l'ouverture.
    const active = SimulatorPanel.active();
    if (active?.reveal()) {
      trace(`icône : ${origine} → atelier actif révélé`);
      relayout(80);
      return;
    }
    // Atelier existant révélé, sinon .projix du dossier, sinon nouveau projet. On force en plus le
    // layout (clic icône = action explicite) au cas où la disposition aurait
    // déjà été consommée cette session.
    trace(`icône : ${origine} → ouverture d'un atelier${active ? ' (session active perdue)' : ''}`);
    trace(`icône : onglets ${resumeOnglets()}`);
    openOrRevealProjix(context, { log: (m) => trace(m) }).then(
      (ouvert) => {
        if (ouvert) relayout(120);
        // Liste refermée sans choix : pas de disposition à poser, mais le volet
        // Kablix est replié, sinon le prochain clic ne ferait que le masquer.
        else void vscode.commands.executeCommand('workbench.action.closeSidebar');
      },
      (err) => trace('icône : ouverture en échec', err)
    );
  };
  context.subscriptions.push(
    homeView,
    new vscode.Disposable(() => {
      clearTimeout(startupTimer);
      picoUploader.dispose();
    }),
    homeView.onDidChangeVisibility((e) => {
      trace(`icône : volet ${e.visible ? 'visible' : 'masqué'}`);
      if (e.visible) openWorkshop('clic');
    })
  );
  // Activation paresseuse : c'est le clic sur l'icône qui allume l'extension, et
  // VS Code rend le volet visible AVANT d'appeler `activate()`. La transition
  // hidden→visible est donc déjà passée quand le listener ci-dessus se pose : sans
  // ce rattrapage, le premier clic n'ouvrirait rien. Le tick laisse VS Code
  // renseigner `homeView.visible`, tout juste créée.
  setTimeout(() => {
    if (homeView.visible) openWorkshop('clic d’activation');
  }, 50);

  // Éditeur personnalisé des projets .projix : l'onglet EST le document, d'où le
  // point ● « non enregistré » NATIF, Ctrl+S natif et le prompt de fermeture natif.
  registerProjixEditor(context);
  // Atelier visible jamais résolu : fantôme d'un redémarrage de l'hôte
  // d'extensions (mise à jour auto) → réparé, ou signalé s'il est modifié.
  void checkOrphanProjixAtStartup({ log: (m) => trace(m) });

  context.subscriptions.push(
    commande('kablix.openSimulator', () => {
      void openNewProjix(context);
    }),
    commande('kablix.compileAndRun', () => {
      void SimulatorPanel.active()?.compileActiveFile();
    }),
    commande('kablix.loadWorkspaceArtifact', () => {
      void SimulatorPanel.active()?.loadWorkspaceArtifact();
    }),
    commande('kablix.saveProject', () => {
      // Enregistrement natif de l'onglet .projix actif (Ctrl+S).
      void vscode.commands.executeCommand('workbench.action.files.save');
    }),
    commande('kablix.saveProjectSmart', () => {
      // Ctrl+S sur un onglet .projix : MÊME chemin que le bouton « Enregistrer »
      // de l'atelier (saveSmart) — un projet untitled avec un fichier de code
      // associé propose le nom du code, tout le reste retombe sur le Ctrl+S natif.
      // Le `when` du raccourci ne teste plus QUE `activeCustomEditorId` : la
      // condition `resourceScheme == 'untitled'` qui l'accompagnait ne se
      // vérifiait pas sur un .projix untitled (signalé par Frank : Ctrl+S
      // proposait « Nouveau projet.projix » alors que le bouton Enregistrer
      // proposait bien le nom du code). Le tri se fait ici, dans saveSmart, qui
      // sait déjà distinguer untitled + code du reste.
      const panel = SimulatorPanel.active();
      if (panel) {
        panel.saveSmart(false);
      } else {
        void vscode.commands.executeCommand('workbench.action.files.save');
      }
    }),
    commande('kablix.openProject', () => {
      void openProjixViaDialog(context);
    }),
    commande('kablix.exportWokwiDiagram', () => {
      SimulatorPanel.active()?.requestWokwiExport();
    }),
    commande('kablix.exportPartsCsv', () => {
      SimulatorPanel.active()?.requestPartsCsv();
    }),
    commande('kablix.importWokwiDiagram', () => {
      void SimulatorPanel.active()?.importWokwiDiagram();
    }),
    commande('kablix.checkLibraryUpdates', () => {
      // Vérification manuelle : affiche aussi la notification « à jour », et
      // ignore les versions refusées (l'utilisateur redemande explicitement).
      void promptLibraryUpdates(context, false);
    }),
    commande('kablix.upgradePicoFirmware', () => {
      void upgradeFirmware(context);
    }),
    commande('kablix.flashPicoFirmware', async () => {
      // Même firmware que la simulation, choisi d'après la carte du dessin.
      try {
        const fw = await firmwareForRealBoard(context, SimulatorPanel.active()?.board);
        if (!fw) return;
        await picoUploader.flashFirmware(fw.path, firmwareLabel(fw.variant), chipOf(fw.variant));
      } catch (err) {
        void vscode.window.showErrorMessage(err instanceof Error ? err.message : String(err));
      }
    }),
    commande('kablix.openHelp', () => {
      void GuidePanel.show(context.extensionUri);
    }),
    commande('kablix.saveDefaultLayout', () => {
      void saveDefaultLayout(context);
    }),
    commande('kablix.openSettings', (cle?: unknown) => {
      // Onglet « Paramètres de Kablix » par-dessus le simulateur, réglages par
      // catégories (settingsPanel.ts). `cle` : réglage à mettre en évidence.
      void SettingsPanel.show(context.extensionUri, kablixColumn(context), typeof cle === 'string' ? cle : undefined);
    }),
    commande('kablix.rearrangeLayout', () => {
      // Icône « réarranger » : rétablit la disposition Kablix mémorisée (côté +
      // ratio). Force = action explicite, même si déjà posée cette session.
      void applyDefaultLayout(context, true);
    }),
    commande('kablix.associateProjix', () => {
      void associateProjix(context);
    }),
    // Éditeur SVG des retouches du créateur de composants : demandé à la
    // première retouche, changeable ensuite par cette commande.
    commande('kablix.chooseSvgEditor', () => {
      void chooseSvgEditor();
    }),
    commande('kablix.openComponentsFolder', () => {
      const folder = vscode.Uri.file(kompixLibrary.getLibraryPath?.() ?? context.globalStorageUri.fsPath);
      // revealFileInOS et pas openExternal : openExternal sur une URI « file: »
      // passe par le navigateur et n'ouvre pas l'explorateur de fichiers.
      void vscode.commands.executeCommand('revealFileInOS', folder);
    }),
    commande('kablix.openComponentManager', () => {
      void ComponentManagerPanel.show(kompixLibrary);
    }),
    // Analyse de code : le travail se fait tout seul au choix de la carte, mais
    // il est silencieux. Cette commande le refait à la demande ET dit ce qui
    // s'est passé — c'est le seul endroit où l'utilisateur voit ce qui manque.
    commande('kablix.fixIntelliSense', () => {
      const panel = SimulatorPanel.active();
      if (!panel) {
        void vscode.window.showInformationMessage(
          vscode.l10n.t('Open a Kablix project first: its board says which setup to apply.')
        );
        return;
      }
      void panel.fixIntelliSense().then((compteRendu) => {
        void vscode.window.showInformationMessage(compteRendu);
      });
    }),
    commande('kablix.recommendedExtensions', () => {
      void promptRecommendedExtensions(context, true);
    }),
    // Redétection à la demande : le CLI peut être installé après le démarrage
    // de l'éditeur, ou déplacé par une mise à jour de l'extension Arduino
    // VS Code IDE (depuis sa v2026.9.3, il vit dans son stockage global).
    commande('kablix.redetectArduinoCli', () => {
      void redetecterArduinoCli(context);
    }),
    // Navigation d'une fiche d'aide à l'autre (liens `[texte](alim.md)` d'une
    // fiche). Commande interne : pas déclarée dans contributes.commands, donc
    // absente de la palette ; seule la webview d'aide l'appelle (command URI).
    commande(SHOW_PART_HELP, (type: unknown) => {
      if (typeof type === 'string' && /^[a-z0-9-]+$/i.test(type)) {
        // La bibliothèque est passée : un lien peut mener à la fiche d'un
        // composant .kompix aussi bien qu'à celle d'un composant intégré.
        void showPartHelp(context.extensionUri, type, kompixLibrary);
      }
    }),
    // Navigation d'un guide à l'autre (liens entre USAGE.md et les guides
    // annexes). Commande interne, comme SHOW_PART_HELP.
    commande(SHOW_GUIDE, (name: unknown) => {
      if (typeof name === 'string' && /^[a-z0-9_-]+$/i.test(name)) {
        void GuidePanel.show(context.extensionUri, name);
      }
    }),
    // Bouton ⇧ de l'onglet d'un fichier Python : envoie le programme sur la carte
    // Pico branchée. Le fichier ouvert y devient `main.py` (c'est ce que
    // MicroPython exécute au démarrage) et seuls les modules qu'il importe
    // l'accompagnent — pas tous les .py du dossier.
    commande('kablix.uploadToPico', async (fileUri?: vscode.Uri) => {
      // Le clic sur le bouton ne passe pas d'URI : c'est le fichier de l'onglet.
      const target = fileUri?.fsPath ?? vscode.window.activeTextEditor?.document.uri.fsPath;
      if (!target || !/\.py$/i.test(target)) {
        void vscode.window.showErrorMessage(l10n.t('Open a Python file (.py) first.'));
        return;
      }
      // Le fichier doit exister sur le disque : un onglet jamais enregistré n'a
      // rien à envoyer, et ses modules importés ne sont pas résolvables.
      // C'est le document ENVOYÉ qu'on enregistre — pas l'éditeur actif, qui
      // peut être un autre fichier (commande lancée depuis l'explorateur).
      const ouvert = vscode.workspace.textDocuments.find((d) => d.uri.scheme === 'file' && d.uri.fsPath === target);
      if (ouvert?.isDirty) await ouvert.save();
      await picoUploader.upload(target);
    }),
    // Même bouton, mais grisé : aucune carte n'est branchée. Il ne fait que le
    // dire — sans lui, le clic sur l'icône éteinte ne donnerait aucun signe.
    commande('kablix.uploadToPicoOffline', () => {
      void vscode.window.showWarningMessage(
        l10n.t(
          'No Pico board detected. Plug one in over USB — the button lights up on its own.'
        )
      );
    }),
    // Bouton ■ : arrête le programme qui tourne sur la carte (Ctrl-C).
    commande('kablix.stopPico', () => picoUploader.stop()),
    commande('kablix.stopPicoOffline', () => {
      void vscode.window.showWarningMessage(
        l10n.t(
          'No Pico board detected. Plug one in over USB — the button lights up on its own.'
        )
      );
    }),
    // Rapport de problème : description + journaux anonymisés (+ projet).
    commande('kablix.reportProblem', () => SignalerPanel.show(context)),
    // Boutons de la carte réservés aux programmes MicroPython (.micropico du projet).
    watchMicroPythonFiles()
  );

  // Première activation (Windows) : propose une seule fois d'associer les .projix.
  void promptProjixAssociationOnFirstRun(context);
  // Association existante : remet à jour l'icône copiée si le paquet en livre une autre.
  void refreshProjixIcon(context);

  // Première activation : propose une seule fois les extensions conseillées
  // (téléversement sur la vraie carte, gestion des cartes et bibliothèques).
  // Ensuite, seule la commande « Extensions conseillées » les rappelle.
  void promptRecommendedExtensions(context);

  // Nouveauté de cette version : des composants à télécharger. Annonce faite une
  // seule fois par machine (le bouton d'import est en bas de la palette, donc
  // invisible pour qui ne le cherche pas).
  void announceComponentLibrary(context);

  // Composants du dépôt : mis à jour depuis l'installation, ou apparus depuis la
  // dernière vérification. Silence si rien de neuf ou si le réseau manque.
  if (vscode.workspace.getConfiguration('kablix').get<boolean>('checkComponentsOnStartup', true)) {
    void checkComponentsOnStartup(context, kompixLibrary);
  }

  // Vérification au démarrage, opt-in et non bloquante (silence si à jour).
  const checkOnStartup = vscode.workspace
    .getConfiguration('kablix')
    .get<boolean>('checkUpdatesOnStartup', false);
  if (checkOnStartup) {
    void promptLibraryUpdates(context, true);
  }

  const checkFirmwareOnStartup = vscode.workspace
    .getConfiguration('kablix')
    .get<boolean>('checkFirmwareUpdatesOnStartup', false);
  if (checkFirmwareOnStartup) {
    void checkFirmwareUpdate(context, true);
  }

  // Restauration au démarrage : les onglets .projix (CustomEditor) sont désormais
  // restaurés NATIVEMENT par VS Code (comme n'importe quel onglet d'éditeur), y
  // compris les modifications non enregistrées via le hot-exit. Plus besoin de
  // rouvrir manuellement le dernier projet — ce serait un doublon.
}

/** « Ouvrir un projet » : dialogue de fichier puis ouverture dans l'éditeur .projix
 *  (colonne Kablix mémorisée). */
async function openProjixViaDialog(context: vscode.ExtensionContext): Promise<void> {
  const picked = await vscode.window.showOpenDialog({
    canSelectMany: false,
    filters: { [l10n.t('Kablix project')]: ['projix'] },
    title: l10n.t('Open a Kablix project'),
  });
  if (!picked || picked.length === 0) return;
  // Si l'onglet actif est un « nouveau projet » vierge (untitled jamais modifié),
  // on ouvre le fichier À SA PLACE (même colonne, puis fermeture de l'onglet vide)
  // plutôt que d'empiler un onglet de plus.
  const activeSession = SimulatorPanel.active();
  const pristine =
    activeSession && activeSession.isPristineUntitled() ? activeSession : undefined;
  const column = pristine?.getViewColumn() ?? kablixColumn(context);
  await vscode.commands.executeCommand(
    'vscode.openWith',
    picked[0],
    ProjixEditorProvider.viewType,
    column
  );
  // Ferme l'onglet vierge remplacé (après l'ouverture réussie du fichier).
  pristine?.closeTab();
}

export function deactivate(): void {
  SimulatorPanel.dispose();
  // Les journaux de mesure sont des fichiers de session : ils meurent avec elle.
  AnalyseurJournal.fermerTous();
}
