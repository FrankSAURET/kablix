// Onglet « Paramètres de Kablix » (commande kablix.openSettings).
//
// Même principe que la page de réglages d'Arduino VS Code IDE : un onglet
// ouvert PAR-DESSUS le simulateur (même groupe d'éditeurs), réglages rangés
// par catégories, enregistrés dès qu'on les change (✓), bouton « Signaler un
// problème » et renvoi vers la page de réglages de VS Code. Contenu généré
// depuis le manifeste (settingsPage.ts) : un réglage ajouté au package.json
// apparaît ici sans autre travail que son libellé.
import * as vscode from 'vscode';
import { randomBytes } from 'node:crypto';
import { lireCategories, pageComplete } from './settingsPage';
import { PROJIX_VIEW_TYPE } from './openproject';

const ID_EXTENSION = 'electropol-fr.kablix';

type Message =
  | { type: 'pret' }
  | { type: 'ecrire'; cle: string; valeur: unknown }
  | { type: 'defaut'; cle: string }
  | { type: 'signaler' }
  | { type: 'natif' };

/** Fichier nls de la langue d'affichage (fr, fr-ca → fr…), sinon `{}`. */
async function lireNls(racine: vscode.Uri, langue: string): Promise<Record<string, string>> {
  const essais = langue === 'en' ? ['package.nls.json'] : [`package.nls.${langue}.json`, `package.nls.${langue.split('-')[0]}.json`];
  for (const nom of essais) {
    try {
      const octets = await vscode.workspace.fs.readFile(vscode.Uri.joinPath(racine, nom));
      return JSON.parse(Buffer.from(octets).toString('utf8'));
    } catch {
      // langue absente : essai suivant
    }
  }
  return {};
}

/** Groupe d'éditeurs du simulateur (onglet .projix ou panneau Kablix). */
function colonneSimulateur(): vscode.ViewColumn | undefined {
  const estKablix = (t: vscode.Tab) =>
    (t.input instanceof vscode.TabInputCustom && t.input.viewType === PROJIX_VIEW_TYPE) ||
    (t.input instanceof vscode.TabInputWebview && t.input.viewType.endsWith('kablix.simulator'));
  // Groupe actif d'abord : on vient le plus souvent du menu du simulateur.
  const groupes = [vscode.window.tabGroups.activeTabGroup, ...vscode.window.tabGroups.all];
  return groupes.find((g) => g.tabs.some(estKablix))?.viewColumn;
}

export class SettingsPanel {
  public static readonly viewType = 'kablix.settings';
  private static current: SettingsPanel | undefined;

  private readonly disposables: vscode.Disposable[] = [];
  private cles: string[] = [];
  /** Réglage à montrer une fois la page prête. */
  private aMontrer: string | undefined;
  private pret = false;

  /**
   * Ouvre (ou ramène) l'onglet ; `cle` = réglage à mettre en évidence.
   * `repli` = colonne Kablix de la disposition, quand aucun simulateur n'est ouvert.
   */
  public static async show(extensionUri: vscode.Uri, repli: vscode.ViewColumn, cle?: string): Promise<void> {
    if (SettingsPanel.current) {
      SettingsPanel.current.panel.reveal(SettingsPanel.current.panel.viewColumn);
      SettingsPanel.current.montrer(cle);
      return;
    }
    const panel = vscode.window.createWebviewPanel(
      SettingsPanel.viewType,
      vscode.l10n.t('Kablix settings'),
      colonneSimulateur() ?? repli,
      { enableScripts: true, localResourceRoots: [], retainContextWhenHidden: false }
    );
    panel.iconPath = vscode.Uri.joinPath(extensionUri, 'media', 'icon.png');
    const page = new SettingsPanel(panel);
    SettingsPanel.current = page;
    page.aMontrer = cle;
    await page.rendre(extensionUri);
  }

  private constructor(private readonly panel: vscode.WebviewPanel) {
    panel.onDidDispose(() => this.dispose(), null, this.disposables);
    panel.webview.onDidReceiveMessage((m: Message) => void this.recevoir(m), null, this.disposables);
    // Réglage changé ailleurs (page de VS Code, settings.json) : la page suit.
    vscode.workspace.onDidChangeConfiguration(
      (e) => {
        if (e.affectsConfiguration('kablix')) this.envoyerValeurs();
      },
      null,
      this.disposables
    );
    // Page recréée quand l'onglet revient au premier plan.
    panel.onDidChangeViewState(() => {
      if (panel.visible) this.envoyerValeurs();
    }, null, this.disposables);
  }

  private async rendre(racine: vscode.Uri): Promise<void> {
    const ext = vscode.extensions.getExtension(ID_EXTENSION);
    let pkg: unknown = ext?.packageJSON;
    if (!pkg) {
      const octets = await vscode.workspace.fs.readFile(vscode.Uri.joinPath(racine, 'package.json'));
      pkg = JSON.parse(Buffer.from(octets).toString('utf8'));
    }
    const langue = vscode.env.language.toLowerCase();
    const repli = await lireNls(racine, 'en');
    const nls = await lireNls(racine, langue);
    const cats = lireCategories(pkg, nls, repli);
    this.cles = cats.flatMap((c) => c.reglages.map((r) => r.cle));
    this.panel.webview.html = pageComplete({
      langue,
      cats,
      t: (s) => vscode.l10n.t(s),
      nonce: randomBytes(24).toString('base64'),
    });
  }

  private montrer(cle: string | undefined): void {
    if (!cle) return;
    if (this.pret) void this.panel.webview.postMessage({ type: 'montrer', cle });
    else this.aMontrer = cle;
  }

  /** Cible d'écriture : là où la valeur est déjà posée, sinon l'utilisateur. */
  private cible(cle: string): vscode.ConfigurationTarget {
    const i = vscode.workspace.getConfiguration().inspect(cle);
    if (i?.workspaceFolderValue !== undefined) return vscode.ConfigurationTarget.WorkspaceFolder;
    if (i?.workspaceValue !== undefined) return vscode.ConfigurationTarget.Workspace;
    return vscode.ConfigurationTarget.Global;
  }

  private async recevoir(m: Message): Promise<void> {
    switch (m.type) {
      case 'pret':
        this.pret = true;
        this.envoyerValeurs();
        this.montrer(this.aMontrer);
        this.aMontrer = undefined;
        break;
      case 'ecrire':
      case 'defaut': {
        // Liste blanche : seules les clés affichées s'écrivent.
        if (!this.cles.includes(m.cle)) return;
        const conf = vscode.workspace.getConfiguration();
        const valeur = m.type === 'defaut' ? undefined : m.valeur;
        // Valeur égale au défaut : on efface l'entrée plutôt que de la recopier.
        const defaut = conf.inspect(m.cle)?.defaultValue;
        const efface = valeur === undefined || JSON.stringify(valeur) === JSON.stringify(defaut);
        try {
          await conf.update(m.cle, efface ? undefined : valeur, this.cible(m.cle));
          void this.panel.webview.postMessage({ type: 'enregistre', cle: m.cle });
        } catch (err) {
          void vscode.window.showErrorMessage(err instanceof Error ? err.message : String(err));
          this.envoyerValeurs();
        }
        break;
      }
      case 'signaler':
        void vscode.commands.executeCommand('kablix.reportProblem');
        break;
      case 'natif':
        void vscode.commands.executeCommand('workbench.action.openSettings', `@ext:${ID_EXTENSION}`);
        break;
    }
  }

  private envoyerValeurs(): void {
    if (!this.pret) return;
    const conf = vscode.workspace.getConfiguration();
    const valeurs: Record<string, { valeur: unknown; modifie: boolean }> = {};
    for (const cle of this.cles) {
      const i = conf.inspect(cle);
      valeurs[cle] = {
        valeur: conf.get(cle),
        modifie:
          i?.globalValue !== undefined || i?.workspaceValue !== undefined || i?.workspaceFolderValue !== undefined,
      };
    }
    void this.panel.webview.postMessage({ type: 'valeurs', valeurs });
  }

  private dispose(): void {
    SettingsPanel.current = undefined;
    while (this.disposables.length) this.disposables.pop()?.dispose();
  }
}

