import * as vscode from 'vscode';
import { FICHIER_ENVIRONNEMENT, unpackProject } from './projix';

const l10n = vscode.l10n;

/**
 * `environnement.txt` vit DANS le .projix : VS Code ne peut pas l'ouvrir comme un
 * fichier ordinaire. Un petit système de fichiers le lui présente, adossé à la
 * session (l'atelier ouvert) qui porte le texte. Enregistrer ce texte le rend au
 * projet, qui passe « à enregistrer ».
 */
export const SCHEMA_ENVIRONNEMENT = 'kablix-env';

/** Ce que ce module attend d'un atelier ouvert. */
export interface SessionEnvironnement {
  /** Texte courant, ou undefined tant que le projet n'est pas chargé. */
  readonly envTexte: string | undefined;
  /** L'utilisateur vient d'enregistrer le texte. */
  recevoirEnvironnement(texte: string): void;
}

/** Erreur de lecture du texte, située par la webview (à partir de 0). */
export interface ErreurEnvironnement {
  ligne: number;
  debut: number;
  fin: number;
  message: string;
}

/** Adresse du texte d'un projet. `cle` identifie l'atelier (URI du projet). */
export function uriEnvironnement(cle: string, nomProjet: string): vscode.Uri {
  return vscode.Uri.from({
    scheme: SCHEMA_ENVIRONNEMENT,
    path: `/${nomProjet.replace(/[\\/?#]/g, '_') || 'Kablix'}/${FICHIER_ENVIRONNEMENT}`,
    query: cle,
  });
}

let fichiers: FichiersEnvironnement | undefined;
let diagnostics: vscode.DiagnosticCollection | undefined;

class FichiersEnvironnement implements vscode.FileSystemProvider {
  private readonly changement = new vscode.EventEmitter<vscode.FileChangeEvent[]>();
  public readonly onDidChangeFile = this.changement.event;
  /** Heure de la dernière modification : VS Code s'en sert pour relire ou non. */
  private readonly heures = new Map<string, number>();

  constructor(private readonly session: (cle: string) => SessionEnvironnement | undefined) {}

  /** Le texte a changé sans passer par l'éditeur (projet relu, recréé). */
  signaler(uri: vscode.Uri): void {
    this.heures.set(uri.query, Date.now());
    this.changement.fire([{ type: vscode.FileChangeType.Changed, uri }]);
  }

  private async texte(uri: vscode.Uri): Promise<string> {
    const vivant = this.session(uri.query)?.envTexte;
    if (vivant !== undefined) return vivant;
    // Onglet rétabli avant son projet (fenêtre rechargée) : lecture sur disque.
    try {
      const projet = vscode.Uri.parse(uri.query, true);
      if (projet.scheme !== 'untitled') {
        const { diagram } = await unpackProject(await vscode.workspace.fs.readFile(projet));
        const texte = (diagram as { environnement?: { texte?: unknown } } | null)?.environnement?.texte;
        if (typeof texte === 'string') return texte;
      }
    } catch {
      // projet déplacé, supprimé ou illisible
    }
    throw vscode.FileSystemError.FileNotFound(uri);
  }

  async stat(uri: vscode.Uri): Promise<vscode.FileStat> {
    const octets = new TextEncoder().encode(await this.texte(uri));
    return { type: vscode.FileType.File, ctime: 0, mtime: this.heures.get(uri.query) ?? 0, size: octets.length };
  }

  async readFile(uri: vscode.Uri): Promise<Uint8Array> {
    return new TextEncoder().encode(await this.texte(uri));
  }

  writeFile(uri: vscode.Uri, contenu: Uint8Array): void {
    const session = this.session(uri.query);
    if (!session) {
      throw vscode.FileSystemError.Unavailable(
        l10n.t('Kablix: open the project again to save its environment.')
      );
    }
    session.recevoirEnvironnement(new TextDecoder().decode(contenu));
    this.signaler(uri);
  }

  watch(): vscode.Disposable {
    return new vscode.Disposable(() => undefined);
  }
  readDirectory(): [string, vscode.FileType][] {
    return [];
  }
  createDirectory(uri: vscode.Uri): void {
    throw vscode.FileSystemError.NoPermissions(uri);
  }
  delete(uri: vscode.Uri): void {
    throw vscode.FileSystemError.NoPermissions(uri);
  }
  rename(uri: vscode.Uri): void {
    throw vscode.FileSystemError.NoPermissions(uri);
  }
}

/** À l'activation : branche le système de fichiers et le soulignement des erreurs. */
export function brancherEnvironnement(
  context: vscode.ExtensionContext,
  session: (cle: string) => SessionEnvironnement | undefined
): void {
  fichiers = new FichiersEnvironnement(session);
  diagnostics = vscode.languages.createDiagnosticCollection('kablix-environnement');
  context.subscriptions.push(
    diagnostics,
    vscode.workspace.registerFileSystemProvider(SCHEMA_ENVIRONNEMENT, fichiers, { isCaseSensitive: true })
  );
}

/** Fait relire le texte à l'onglet ouvert, s'il y en a un. */
export function signalerEnvironnement(uri: vscode.Uri): void {
  fichiers?.signaler(uri);
}

export function soulignerErreurs(uri: vscode.Uri, erreurs: readonly ErreurEnvironnement[]): void {
  diagnostics?.set(uri, erreurs.map((e) => {
    const d = new vscode.Diagnostic(
      new vscode.Range(e.ligne, e.debut, e.ligne, e.fin), e.message, vscode.DiagnosticSeverity.Error
    );
    d.source = 'Kablix';
    return d;
  }));
}

const documentOuvert = (uri: vscode.Uri): vscode.TextDocument | undefined =>
  vscode.workspace.textDocuments?.find((d) => d.uri.toString() === uri.toString());

/** Enregistre le texte s'il est ouvert et modifié (avant ▶ et avant le projet). */
export async function enregistrerTexteOuvert(uri: vscode.Uri): Promise<void> {
  const doc = documentOuvert(uri);
  if (doc?.isDirty) await doc.save();
}

/** Onglets où ce texte est ouvert. */
export function ongletsEnvironnement(uri: vscode.Uri): vscode.Tab[] {
  return (vscode.window.tabGroups?.all ?? []).flatMap((g) => g.tabs).filter(
    (o) => o.input instanceof vscode.TabInputText && o.input.uri.toString() === uri.toString()
  );
}

/** Projet fermé : son texte n'a plus d'atelier. Un texte modifié reste ouvert. */
export function oublierEnvironnement(uri: vscode.Uri): void {
  diagnostics?.delete(uri);
  const propres = ongletsEnvironnement(uri).filter((o) => !o.isDirty);
  if (propres.length > 0) void vscode.window.tabGroups.close(propres, true);
}
