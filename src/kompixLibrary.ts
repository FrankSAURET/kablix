import * as vscode from 'vscode';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, extname } from 'node:path';
import JSZip from 'jszip';
import { KompixL10nEntry, traduireKompix } from './kompixI18n';

type PartKind = string; // Réutilise la même enum que catalog.mts

/**
 * Dépôt officiel Kablix. Ce qui en vient est écrit et publié par l'auteur de
 * l'extension : demander « faites-vous confiance à ce code ? » pour SES propres
 * composants n'avertit de rien et use la vigilance de l'utilisateur sur les
 * vraies alertes. La question reste posée pour toute AUTRE source distante.
 *
 * Le préfixe est comparé à `sourceUrl`, qui est construite depuis le réglage
 * `kablix.componentRepositories` (componentManager.ts) : un dépôt tiers ajouté
 * là ne correspondra pas et restera soumis à confirmation.
 */
const DEPOT_OFFICIEL = 'https://raw.githubusercontent.com/FrankSAURET/kablix/';

/**
 * Vrai si l'URL désigne le dépôt officiel. La comparaison est faite sur
 * l'origine exacte ET le chemin : `https://raw.githubusercontent.com/FrankSAURET/kablix-faux/`
 * ne doit PAS passer pour officiel, d'où la barre oblique finale dans le préfixe.
 */
function sourceOfficielle(sourceUrl: string | undefined): boolean {
  return typeof sourceUrl === 'string' && sourceUrl.startsWith(DEPOT_OFFICIEL);
}

/** Échappe une chaîne pour l'insérer littéralement dans une expression régulière. */
function escapeRe(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** viewBox d'un document SVG, déduite de width/height si elle manque. */
function viewBoxOf(svg: string): string {
  const vb = /<svg\b[^>]*\bviewBox=["']([^"']+)["']/i.exec(svg);
  if (vb) return vb[1].trim();
  const w = /<svg\b[^>]*\bwidth=["']([\d.]+)/i.exec(svg);
  const h = /<svg\b[^>]*\bheight=["']([\d.]+)/i.exec(svg);
  return w && h ? `0 0 ${w[1]} ${h[1]}` : '0 0 100 100';
}

/**
 * Fiches d'aide d'un paquet : `help/<lang>.md`, une par langue (`help/fr.md`).
 * Les fichiers voisins (`help/montage.webp`…) sont les illustrations de la fiche,
 * référencées en chemin RELATIF depuis le Markdown.
 */
const HELP_SHEET = /^help\/([a-z]{2})\.md$/i;

/** Langues des fiches réellement présentes dans le paquet, triées. */
function helpLangsOf(zip: JSZip): string[] {
  const langs = new Set<string>();
  for (const name of Object.keys(zip.files)) {
    const m = HELP_SHEET.exec(name);
    if (m && !zip.files[name].dir) langs.add(m[1].toLowerCase());
  }
  return [...langs].sort();
}

/** Type MIME d'une illustration de fiche, d'après son extension. */
function mimeOf(name: string): string {
  switch (extname(name).toLowerCase()) {
    case '.webp': return 'image/webp';
    case '.png': return 'image/png';
    case '.jpg':
    case '.jpeg': return 'image/jpeg';
    case '.gif': return 'image/gif';
    case '.svg': return 'image/svg+xml';
    case '.mp4': return 'video/mp4';
    case '.webm': return 'video/webm';
    default: return 'application/octet-stream';
  }
}

/** Fiche d'aide dépliée : son texte et ses illustrations en data: URI. */
export interface KompixHelp {
  type: string;
  lang: string;
  text: string;
  /** Nom du fichier tel qu'écrit dans le Markdown → data: URI. */
  assets: Map<string, string>;
}

/** Métadonnées d'un composant .kompix sauvegardées en index JSON. */
interface KompixIndexEntry {
  type: string;
  origin: 'local' | 'remote';
  sourceUrl?: string;
  behaviorHash?: string; // SHA256 du fichier behavior.mjs, si présent et accepté
  acceptedAt?: string; // ISO 8601
  version: string;
}

/**
 * Carte fille : ce qui s'emboîte sur la carte hôte et ce qui est relié à quoi à
 * l'intérieur du shield. Détaillé dans src/webview/diagram/shield.mts — ici, le
 * bloc n'est que transporté tel quel du paquet jusqu'à la webview.
 */
interface KompixShield {
  host?: string;
  socket: string[];
  strips: string[][];
  switch?: {
    attr: string;
    knob: string;
    title?: string;
    zone: { x: number; y: number; w: number; h: number };
    pins: string[];
    options: Array<{ value: string; label: string; rail: string; dx: number }>;
  };
}

/** Contenu du manifest.json d'un .kompix. */
interface KompixManifest {
  kompixVersion: number;
  type: string;
  label: string;
  description: string;
  version: string;
  author: string;
  reference?: string;
  kind: PartKind;
  category?: string;
  /** Composant encore à l'essai : sa carte le dit dans le gestionnaire. */
  experimental?: boolean;
  board?: string;
  pins: Array<{ name: string; x: number; y: number }>;
  pinRoles?: Record<string, string>;
  attrs?: Record<string, string>;
  params?: Array<{ name: string; label: string; value: number }>;
  control?: {
    type: string; label?: string; unit?: string; min?: number; max?: number; step?: number; expr?: string;
    /** Pièce du dessin déplacée par le contrôle (obstacle d'une barrière optique). */
    move?: { group: string; dx?: number; dy?: number };
    /** Nom du paramètre qui donne la borne haute du curseur (capteur de lumière). */
    maxParam?: string;
  } | null;
  /** Sortie à collecteur ouvert : elle ne sait que tirer à la masse, un rappel
   *  au plus est indispensable. `supplies` = paires [V+, GND] à alimenter. */
  openDrain?: { out: string; supplies: Array<[string, string]> };
  /**
   * REFLETS DE SONDE : « la patte X porte le même signal que la patte Y ».
   *
   * Lu par l'ANALYSEUR LOGIQUE seul, jamais par la netlist électrique. Une
   * carte d'interface n'est pas un fil : le SP3485 de la carte DMX prend un
   * signal TTL asymétrique sur `SIG` et en sort une paire différentielle sur
   * `+` / `-`. Électriquement, ces pattes ne sont sur aucun nœud commun — et
   * c'est juste, les relier dans la netlist court-circuiterait la sortie sur
   * son entrée.
   *
   * Mais à l'oscilloscope comme à l'analyseur, le MOTIF sorti est bien celui
   * qui est entré : c'est ce que Frank constatait (« j'ai bien le signal en
   * sortie de la carte pico mais rien en sortie de la carte DMX »). Une sonde
   * posée sur `+` doit donc montrer ce que montre `SIG`, et une sonde posée sur
   * `-` le même signal inversé.
   *
   * `{ "+": "SIG", "-": "SIG" }` : la clé est la patte SONDÉE, la valeur la
   * patte dont elle reflète le signal.
   */
  probeMirrors?: Record<string, string>;
  /**
   * Pattes REFLÉTÉES À L'ENVERS : parmi les clés de `probeMirrors`, celles qui
   * portent le signal inversé (la ligne `-` d'une paire différentielle DMX).
   * Champ à part, et non un « ! » dans `probeMirrors` : une version de Kablix
   * qui ne le connaît pas l'ignore et trace la patte à l'endroit, au lieu de
   * la croire débranchée.
   */
  probeInverted?: string[];
  /**
   * Tensions de sortie des pattes reflétées, `[bas, haut]` en volts : celles de
   * l'émetteur de la carte (paire DMX : 1,1 V et 3,7 V), que l'analyseur écrit
   * dans sa marge à la place de celles de la carte. Champ à part lui aussi :
   * une version qui l'ignore garde les tensions de la carte.
   */
  probeLevels?: Record<string, [number, number]>;
  /** Carte fille (Grove Shield…) : socle, pistes internes, interrupteur. */
  shield?: KompixShield;
  /** Bascules du dessin : pièces qu'un clic déplace (cavalier, badge RFID…).
   *  Détaillé dans src/webview/diagram/catalog.mts (CustomToggle) — ici, le bloc
   *  n'est que transporté tel quel du paquet jusqu'à la webview. */
  toggles?: Array<{
    attr: string;
    knob: string;
    handle?: string;
    flip?: string;
    title?: string;
    zone?: { x: number; y: number; w: number; h: number };
    options: Array<{ value: string; label: string; dx?: number; dy?: number; flip?: boolean }>;
  }>;
  /** Pile ou batterie (kind `psu`) : tension pleine et tension à vide, en volts.
   *  Sa sortie baisse de l'une à l'autre à mesure qu'elle se vide (v2026.9.7.180).
   *  Une version qui ignore ce bloc la traite comme une source fixe. */
  battery?: { full: number; empty: number };
  /** Régulateur linéaire (kind `psu`) : patte d'entrée, chute minimale (V) et
   *  tensions de sortie proposées. Voir CustomRegulator (catalog.mts). */
  regulator?: {
    in: string;
    dropout: number;
    voltages: number[];
    quiescentMilliamps?: number;
    thermal?: { rthJA: number; rthJC: number; tjMax: number; shutdown: number };
    marking?: { group: string; template: string };
  };
  /** Alimentation minimale d'un capteur : pattes vcc/gnd et tension (V). Voir
   *  CustomMinSupply (catalog.mts). */
  minSupply?: { vcc: string; gnd: string; volts: number };
  /** Modèle de simulation écrit par Kompix Editor. Pour un relais (`model:
   *  "relais"`) : puissance de la bobine (W), seuil de collage (fraction de la
   *  tension nominale) et nom de la patte commune. Pour un transistor (`model:
   *  "bjt"`) : famille et caractéristiques. Voir CustomSim (catalog.mts). */
  sim?: {
    model?: string; voltage?: string; watts?: number; pullIn?: number; com?: string;
    symbol?: string; named?: boolean; gain?: number; vcesat?: number; vcemax?: number;
    icmax?: number; pmax?: number; rdson?: number; vgsth?: number;
  };
  /** Lecteur de badges : code envoyé au microcontrôleur quand le badge passe.
   *  Détaillé dans src/webview/diagram/catalog.mts (CustomRfid). */
  rfid?: {
    tagAttr: string;
    tagIn: string;
    modeAttr: string;
    display?: string;
    repeatMs?: number;
    modes: Array<{
      value: string;
      proto: 'uart' | 'wiegand';
      pin: string;
      pin1?: string;
      baud?: number;
      pulseUs?: number;
      gapUs?: number;
      codes: string[];
    }>;
  };
  innerOffset?: { x: number; y: number } | null;
  extAnchor?: { x: number; y: number } | null;
  intAnchor?: { x: number; y: number } | null;
  behavior?: string | null; // Nom du fichier .mjs, ex. "behavior.mjs"
  /** Langues des fiches d'aide embarquées (`help/<lang>.md`), ex. ["fr", "en"]. */
  help?: string[];
  /** Traductions des libellés du composant (voir kompixI18n). */
  l10n?: Record<string, KompixL10nEntry>;
}

/** Contenu du CustomPartData, cible de la webview. */
interface CustomPartData {
  type: string;
  label: string;
  kind: PartKind;
  svg: string;
  pins: Array<{ name: string; x: number; y: number }>;
  pinRoles?: Record<string, string>;
  attrs?: Record<string, string>;
  innerSvg?: string;
  innerOffset?: { x: number; y: number };
  extAnchor?: { x: number; y: number };
  intAnchor?: { x: number; y: number };
  params?: Array<{ name: string; label: string; value: number }>;
  control?: any;
  /** Sortie à collecteur ouvert (voir KompixManifest.openDrain). */
  openDrain?: { out: string; supplies: Array<[string, string]> };
  /** Reflets de sonde (voir KompixManifest.probeMirrors). */
  probeMirrors?: Record<string, string>;
  /** Reflets inversés (voir KompixManifest.probeInverted). */
  probeInverted?: string[];
  /** Tensions des reflets (voir KompixManifest.probeLevels). */
  probeLevels?: Record<string, [number, number]>;
  /** Carte fille (voir KompixManifest.shield). */
  shield?: KompixShield;
  /** Bascules du dessin (voir KompixManifest.toggles). */
  toggles?: KompixManifest['toggles'];
  /** Lecteur de badges (voir KompixManifest.rfid). */
  rfid?: KompixManifest['rfid'];
  /** Pile ou batterie (voir KompixManifest.battery). */
  battery?: KompixManifest['battery'];
  /** Régulateur linéaire (voir KompixManifest.regulator). */
  regulator?: KompixManifest['regulator'];
  /** Alimentation minimale (voir KompixManifest.minSupply). */
  minSupply?: KompixManifest['minSupply'];
  /** Modèle de simulation (voir KompixManifest.sim). */
  sim?: KompixManifest['sim'];
  category?: string;
  /** Le .kompix embarque une fiche d'aide : l'inspecteur montre alors son
   *  bouton « Aide du composant ». Le texte, lui, reste dans le paquet — il est
   *  relu à l'ouverture (voir readHelp) plutôt que promené dans la webview. */
  hasHelp?: boolean;
  /** Script behavior.mjs embarqué (optionnel) : comportement de simulation. */
  behaviorScript?: string;
  /** Métadonnées de confiance du comportement embarqué. */
  kompixMeta?: {
    origin: 'local' | 'remote';
    sourceUrl?: string;
    behaviorHash?: string;
    behaviorAccepted?: boolean; // true si accepté par l'user
  };
}

/** Fiche d'un composant réellement installé, telle que la voit le gestionnaire. */
export interface InstalledComponent {
  type: string;
  label: string;
  description?: string;
  version: string;
  author?: string;
  reference?: string;
  origin: 'local' | 'remote';
  sourceUrl?: string;
  /** Vignette data: URI construite depuis le dessin externe. */
  thumbnail?: string;
  /** Composant encore à l'essai (mention « Experimental » sur sa carte). */
  experimental?: boolean;
}

/**
 * Bibliothèque de composants .kompix : gère un dossier partagé, scanne les fichiers,
 * valide les manifestes, expose les composants à la webview, gère les FileSystemWatchers
 * et maintient un index de confiance pour les comportements embarqués.
 */
export class KompixLibrary {
  private libraryFolder: string;
  private indexPath: string;
  private index: Map<string, KompixIndexEntry> = new Map();
  private watcher: vscode.FileSystemWatcher | undefined;
  private workspaceWatcher: vscode.FileSystemWatcher | undefined;
  private components: Map<string, CustomPartData> = new Map();
  /** Métadonnées du manifeste (description, auteur, référence) que CustomPartData ne porte pas. */
  private manifestMeta: Map<string, { description?: string; version?: string; author?: string; reference?: string; experimental?: boolean }> = new Map();
  /** Fichier .kompix d'où vient chaque composant : c'est là qu'on relira sa fiche
   *  d'aide. Le nom du paquet ne fait PAS foi (un fichier posé à la main peut
   *  s'appeler autrement que son type), on retient donc le chemin lu au scan. */
  private sources: Map<string, string> = new Map();
  /** Langues des fiches d'aide trouvées dans chaque paquet (`help/<lang>.md`). */
  private helpLangs: Map<string, string[]> = new Map();
  /** Libellés en LANGUE DE BASE + bloc `l10n` du manifeste : ce que la webview
   *  reçoit est traduit, un réenregistrement figerait sinon la traduction en
   *  langue de base et perdrait les autres langues. */
  private baseMeta: Map<string, { label: string; description?: string;
    params?: KompixManifest['params']; control?: KompixManifest['control'];
    l10n?: Record<string, KompixL10nEntry> }> = new Map();
  private onComponentsChanged: ((parts: CustomPartData[]) => void) | undefined;
  /** Promesse du premier scan (voir start / whenReady). */
  private started: Promise<void> | undefined;
  /** Scan en cours (ou dernier terminé) : les scans s'enchaînent, jamais entrelacés. */
  private scanEnCours: Promise<void> = Promise.resolve();

  constructor(private context: vscode.ExtensionContext) {
    this.libraryFolder = this.resolveLibraryFolder();
    this.indexPath = join(this.libraryFolder, '.kompix-index.json');
    this.loadIndex();
  }

  /**
   * Résout le dossier de bibliothèque : configuration, ou défaut dans globalStorageUri.
   */
  private resolveLibraryFolder(): string {
    const config = vscode.workspace.getConfiguration('kablix');
    const folder = config.get<string>('componentsFolder', '');
    if (folder && folder.trim()) {
      return vscode.Uri.file(folder).fsPath;
    }
    return join(this.context.globalStorageUri.fsPath, 'kablix_components');
  }

  /**
   * Charge l'index de confiance depuis le fichier JSON, ou crée un vide.
   */
  private loadIndex(): void {
    try {
      if (statSync(this.indexPath).isFile()) {
        const data = readFileSync(this.indexPath, 'utf8');
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          // Les composants du dépôt officiel installés AVANT que cette source
          // soit reconnue de confiance sont dans l'index sans `acceptedAt` :
          // sans ce rattrapage, le premier d'entre eux à recevoir un
          // behavior.mjs poserait la question sur du code de l'extension
          // elle-même. Rien n'est réécrit sur le disque ici : la prochaine
          // écriture de l'index (installation, acceptation) le fera.
          for (const entry of parsed) {
            if (!entry.acceptedAt && sourceOfficielle(entry.sourceUrl)) {
              entry.acceptedAt = new Date().toISOString();
            }
            this.index.set(entry.type, entry);
          }
        }
      }
    } catch {
      // Fichier absent ou corrompu → index vide
    }
  }

  /**
   * Persiste l'index en JSON.
   */
  private saveIndex(): void {
    try {
      mkdirSync(this.libraryFolder, { recursive: true });
      const data = Array.from(this.index.values());
      writeFileSync(this.indexPath, JSON.stringify(data, null, 2), 'utf8');
    } catch (err) {
      console.error('Erreur sauvegarde index kompix:', err);
    }
  }

  /**
   * Lance le scan initial et les watchers. Idempotent : rappeler start() rend la
   * même promesse, sans relancer un scan.
   */
  start(): Promise<void> {
    this.started ??= (async () => {
      mkdirSync(this.libraryFolder, { recursive: true });
      await this.scanLibrary();
      this.startWatchers();
    })();
    return this.started;
  }

  /**
   * Attend la fin du premier scan. Il tourne en tâche de fond au démarrage (pour
   * ne pas retarder l'activation) : un atelier ouvert dans la foulée demandait
   * ses composants AVANT que le dossier ait été lu, et recevait une liste vide —
   * la palette restait alors sans les composants pourtant installés.
   */
  whenReady(): Promise<void> {
    // Premier scan, PUIS celui qui tourne peut-être encore (watcher, installation) :
    // qui attend la bibliothèque veut sa liste complète, pas celle d'un scan à moitié fait.
    return (this.started ?? Promise.resolve()).then(() => this.scanEnCours);
  }

  /**
   * Scanne le dossier de bibliothèque, lit tous les .kompix, en extrait les métadonnées.
   * Les demandes se suivent (watcher + installation dans la même seconde) : chacune
   * attend la précédente, sinon deux scans entrelacés se marchaient dessus.
   */
  private scanLibrary(): Promise<void> {
    const suivant = this.scanEnCours.then(
      () => this.scanLibraryNow(),
      () => this.scanLibraryNow()
    );
    this.scanEnCours = suivant;
    return suivant;
  }

  private async scanLibraryNow(): Promise<void> {
    // La liste publiée (`getComponents`) n'est REMPLACÉE qu'une fois le scan fini :
    // vidée d'abord puis remplie fichier par fichier, elle était vide ou partielle
    // pendant quelques centaines de ms — un .projix enregistré à ce moment-là
    // partait sans ses composants de bibliothèque (Chauffage.projix, 09/11/2026,
    // `customParts: []` alors qu'il porte un lm35a) et se rouvrait amputé ailleurs.
    const components = new Map<string, CustomPartData>();
    this.manifestMeta.clear();
    this.sources.clear();
    this.helpLangs.clear();
    this.baseMeta.clear();
    try {
      const files = readdirSync(this.libraryFolder);
      for (const file of files) {
        if (extname(file).toLowerCase() === '.kompix') {
          const path = join(this.libraryFolder, file);
          const data = await this.unpackKompix(path);
          if (data) {
            components.set(data.type, data);
          }
        }
      }
    } catch (err) {
      console.error('Erreur scan bibliothèque kompix:', err);
    }
    this.components = components;
    this.notifyWebview();
  }

  /**
   * Déplie un .kompix (ZIP), valide le manifest, extrait le SVG externe + interne.
   */
  private async unpackKompix(path: string): Promise<CustomPartData | null> {
    try {
      const data = readFileSync(path);
      const zip = new JSZip();
      await zip.loadAsync(new Uint8Array(data.buffer, data.byteOffset, data.length));

      // Lire manifest.json
      const manifestFile = zip.file('manifest.json');
      if (!manifestFile) throw new Error('manifest.json absent');
      const manifestText = await manifestFile.async('string');
      const manifest: KompixManifest = JSON.parse(manifestText);

      // Valider
      if (!manifest.type || !manifest.label || !Array.isArray(manifest.pins)) {
        throw new Error('Manifest invalide : type, label, pins requis');
      }

      // Lire schema.svg
      const schemaFile = zip.file('schema.svg');
      if (!schemaFile) throw new Error('schema.svg absent');
      const svg = await schemaFile.async('string');

      // Libellés dans la langue de VS Code : un composant de bibliothèque n'est
      // pas dans le catalogue de Kablix (qui ne connaît que les composants
      // natifs), ses traductions voyagent donc dans son propre manifeste. La
      // langue de base du paquet sert de repli, champ par champ.
      const traduit = traduireKompix(manifest);

      // Extraire SVG externe et interne depuis le même fichier
      const externalSvg = this.extractSvgGroup(svg, manifest.type);
      const internalSvg = this.extractSvgGroup(svg, `${manifest.type}-interne`);

      // Lire le comportement embarqué s'il existe
      let behaviorScript: string | undefined;
      if (manifest.behavior) {
        const behaviorFile = zip.file(manifest.behavior);
        if (behaviorFile) {
          behaviorScript = await behaviorFile.async('string');
        }
      }

      // Fiches d'aide embarquées : on ne retient QUE les langues présentes.
      // Le manifeste peut les annoncer, mais ce sont les fichiers réellement
      // dans le paquet qui font foi — un manifeste qui promet une fiche absente
      // allumerait un bouton d'aide qui n'ouvrirait rien.
      const langs = helpLangsOf(zip);
      if (langs.length) this.helpLangs.set(manifest.type, langs);
      this.sources.set(manifest.type, path);

      // Récupérer les métadonnées de confiance
      const indexEntry = this.index.get(manifest.type);

      // Libellés en langue de base, gardés pour un futur réenregistrement.
      this.baseMeta.set(manifest.type, {
        label: manifest.label,
        description: manifest.description,
        params: manifest.params,
        control: manifest.control,
        l10n: manifest.l10n,
      });

      // Description, auteur et référence ne voyagent pas dans CustomPartData :
      // le gestionnaire de composants en a besoin pour ses fiches, on les garde
      // de côté le temps du scan.
      this.manifestMeta.set(manifest.type, {
        description: traduit.description,
        version: manifest.version,
        author: manifest.author,
        reference: manifest.reference,
        experimental: manifest.experimental === true,
      });

      // Construire CustomPartData
      const result: CustomPartData = {
        type: manifest.type,
        label: traduit.label,
        kind: manifest.kind,
        svg: externalSvg,
        pins: manifest.pins,
        pinRoles: manifest.pinRoles,
        attrs: manifest.attrs,
        innerSvg: internalSvg || undefined,
        innerOffset: manifest.innerOffset || undefined,
        extAnchor: manifest.extAnchor || undefined,
        intAnchor: manifest.intAnchor || undefined,
        params: traduit.params,
        control: traduit.control,
        openDrain: manifest.openDrain,
        probeMirrors: manifest.probeMirrors,
        probeInverted: manifest.probeInverted,
        probeLevels: manifest.probeLevels,
        shield: manifest.shield,
        toggles: manifest.toggles,
        rfid: manifest.rfid,
        battery: manifest.battery,
        regulator: manifest.regulator,
        minSupply: manifest.minSupply,
        sim: manifest.sim,
        category: manifest.category,
        hasHelp: langs.length > 0 || undefined,
        behaviorScript: behaviorScript,
        kompixMeta: indexEntry ? {
          origin: indexEntry.origin,
          sourceUrl: indexEntry.sourceUrl,
          behaviorHash: indexEntry.behaviorHash,
          behaviorAccepted: !!indexEntry.acceptedAt,
        } : { origin: 'local' },
      };

      return result;
    } catch (err) {
      console.error(`Erreur déplissage ${path}:`, err);
      return null;
    }
  }

  /**
   * Extrait un groupe SVG du document par son id.
   * Convention : id="<type>" pour externe, id="<type>-interne" pour interne.
   *
   * Le SVG rendu garde la viewBox du document source : c'est elle qui donne
   * l'échelle du composant sur la feuille. Une viewBox forfaitaire déformait
   * tout composant qui ne faisait pas 100 × 100.
   *
   * `width` et `height` sont OBLIGATOIRES : un SVG qui n'a que sa viewBox
   * s'étale à la taille de son parent, et le parent est ici un `inline-block`
   * en `line-height: 0` — le dessin sortait donc en 0 × 0, c'est-à-dire
   * invisible, palette comprise (Frank, v2026.8.89).
   */
  private extractSvgGroup(svg: string, groupId: string): string {
    const content = this.groupContent(svg, groupId);
    if (content === null) return '';
    const viewBox = viewBoxOf(svg);
    const [, , w = '100', h = '100'] = viewBox.split(/\s+/);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${viewBox}">${content}</svg>`;
  }

  /**
   * Contenu du groupe `groupId`, ou null s'il est absent.
   *
   * Compte les `<g>` ouverts pour trouver le `</g>` qui ferme VRAIMENT le
   * groupe : Inkscape imbrique les groupes, et s'arrêter au premier `</g>`
   * coupait le dessin en deux et rendait un XML non fermé.
   */
  private groupContent(svg: string, groupId: string): string | null {
    // L'id doit correspondre en ENTIER, guillemet fermant compris : sans lui,
    // demander « diode » ramenait le groupe « diode-interne ».
    const id = escapeRe(groupId);
    const opener = new RegExp(`<g\\b[^>]*\\bid=(?:"${id}"|'${id}')[^>]*?(/?)>`, 'i');
    const open = opener.exec(svg);
    if (!open) return null;
    if (open[1] === '/') return ''; // <g id="x"/> : groupe vide, pas d'erreur

    const start = open.index + open[0].length;
    const tags = /<g\b[^>]*?(\/?)>|<\/g\s*>/gi;
    tags.lastIndex = start;
    let depth = 1;
    let tag: RegExpExecArray | null;
    while ((tag = tags.exec(svg)) !== null) {
      if (tag[0].startsWith('</')) {
        if (--depth === 0) return svg.slice(start, tag.index);
      } else if (tag[1] !== '/') {
        depth++;
      }
    }
    return null; // </g> manquant : le SVG est cassé, mieux vaut ne rien rendre
  }

  /**
   * Démarre les FileSystemWatchers : bibliothèque locale + workspace.
   */
  private startWatchers(): void {
    // Watcher sur la bibliothèque locale
    this.watcher = vscode.workspace.createFileSystemWatcher(
      new vscode.RelativePattern(this.libraryFolder, '*.kompix'),
      false,
      false,
      false
    );
    this.watcher.onDidCreate(() => this.scanLibrary());
    this.watcher.onDidChange(() => this.scanLibrary());
    this.watcher.onDidDelete(() => this.scanLibrary());

    // Watcher sur le workspace pour détecter les .kompix à copier
    if (vscode.workspace.workspaceFolders && vscode.workspace.workspaceFolders.length > 0) {
      this.workspaceWatcher = vscode.workspace.createFileSystemWatcher('**/*.kompix', false, false, false);
      this.workspaceWatcher.onDidCreate((uri) => this.handleWorkspaceKompix(uri));
    }
  }

  /**
   * Copie un .kompix trouvé dans le workspace vers la bibliothèque.
   */
  private async handleWorkspaceKompix(uri: vscode.Uri): Promise<void> {
    const wsPath = uri.fsPath;
    // Vérifie que ce fichier n'est pas DÉJÀ dans la bibliothèque
    if (wsPath.startsWith(this.libraryFolder)) return;
    // Dossier non approuvé (mode restreint de VS Code) : rien n'entre tout seul
    // dans la bibliothèque — un .kompix peut porter un script de comportement.
    if (!vscode.workspace.isTrusted) return;

    try {
      const data = readFileSync(wsPath);
      const zip = new JSZip();
      await zip.loadAsync(new Uint8Array(data.buffer, data.byteOffset, data.length));
      const manifestFile = zip.file('manifest.json');
      if (!manifestFile) return;
      const manifestText = await manifestFile.async('string');
      const manifest: KompixManifest = JSON.parse(manifestText);

      // Le type devient un NOM DE FICHIER : lettres, chiffres, tiret, souligné —
      // rien qui puisse sortir du dossier de la bibliothèque (`../`, `\`).
      if (typeof manifest.type !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(manifest.type)) {
        console.warn('Kompix ignoré, type invalide :', wsPath);
        return;
      }

      // Copie dans la bibliothèque, dédoublonné par type+version
      const targetPath = join(this.libraryFolder, `${manifest.type}.kompix`);
      mkdirSync(this.libraryFolder, { recursive: true });
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      writeFileSync(targetPath, data as any);

      // Rescanne
      await this.scanLibrary();
    } catch (err) {
      console.error('Erreur copie workspace kompix:', err);
    }
  }

  /**
   * Envoie les composants actuels à la webview.
   */
  private notifyWebview(): void {
    if (this.onComponentsChanged) {
      const parts = Array.from(this.components.values());
      this.onComponentsChanged(parts);
    }
  }

  /**
   * Retourne le chemin du dossier de bibliothèque.
   */
  getLibraryPath(): string {
    return this.libraryFolder;
  }

  /**
   * Octets du paquet .kompix d'un type installé (lu au scan), `undefined` s'il
   * n'est pas dans la bibliothèque. Sert au volume 3D des pièces d'un montage
   * (`systemeVolumes.ts`, lot D6b), même quand un élément intégré masque le type.
   */
  paquetDe(type: string): Uint8Array | undefined {
    const source = this.sources.get(type);
    if (!source) return undefined;
    try {
      return new Uint8Array(readFileSync(source));
    } catch {
      return undefined;
    }
  }

  /**
   * Retourne la liste des composants actuellement chargés.
   */
  getComponents(): CustomPartData[] {
    return Array.from(this.components.values());
  }

  /**
   * Enregistre un callback appelé quand la liste change (scan, ajout, suppression).
   */
  onDidChangeComponents(callback: (parts: CustomPartData[]) => void): vscode.Disposable {
    this.onComponentsChanged = callback;
    // Notifier immédiatement
    callback(this.getComponents());
    return new vscode.Disposable(() => {
      this.onComponentsChanged = undefined;
    });
  }

  /**
   * Marque un comportement distant comme accepté (mémorisation de la confirmation).
   */
  acceptBehaviorHash(componentType: string, behaviorHash: string): void {
    const entry = this.index.get(componentType);
    if (entry && entry.behaviorHash === behaviorHash) {
      entry.acceptedAt = new Date().toISOString();
      this.saveIndex();
    }
  }

  /**
   * Enregistre un composant créé localement (.kompix) dans la bibliothèque et l'index.
   * Appelé par le créateur de composants ou montre.mjs.
   */
  async saveKompix(path: string, origin: 'local' | 'remote' = 'local', sourceUrl?: string): Promise<void> {
    try {
      const data = readFileSync(path);
      const zip = new JSZip();
      await zip.loadAsync(new Uint8Array(data.buffer, data.byteOffset, data.length));
      const manifestFile = zip.file('manifest.json');
      if (!manifestFile) return;
      const manifestText = await manifestFile.async('string');
      const manifest: KompixManifest = JSON.parse(manifestText);

      // Copie dans la bibliothèque
      const targetPath = join(this.libraryFolder, `${manifest.type}.kompix`);
      mkdirSync(this.libraryFolder, { recursive: true });
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      writeFileSync(targetPath, data as any);

      // Met à jour l'index
      const behaviorHash = await this.computeBehaviorHash(zip);
      this.index.set(manifest.type, {
        type: manifest.type,
        origin,
        sourceUrl,
        behaviorHash,
        // Un composant venu d'ailleurs n'est PAS approuvé du seul fait d'avoir
        // été installé : c'est acceptBehaviorHash() qui le marquera, après le
        // « Faire confiance » de l'utilisateur. Le sien, en revanche, l'est —
        // et le dépôt officiel de l'extension aussi (voir DEPOT_OFFICIEL).
        acceptedAt:
          origin === 'local' || sourceOfficielle(sourceUrl)
            ? new Date().toISOString()
            : undefined,
        version: manifest.version,
      });
      this.saveIndex();

      // Rescanne
      await this.scanLibrary();
    } catch (err) {
      console.error('Erreur saveKompix:', err);
    }
  }

  /**
   * Enregistre un .kompix depuis un buffer (ex. téléchargé via HTTP).
   * Similaire à saveKompix mais accepte les données en mémoire.
   */
  async saveKompixFromBuffer(
    data: Uint8Array,
    origin: 'local' | 'remote' = 'local',
    sourceUrl?: string
  ): Promise<void> {
    try {
      const zip = new JSZip();
      await zip.loadAsync(data);
      const manifestFile = zip.file('manifest.json');
      if (!manifestFile) return;
      const manifestText = await manifestFile.async('string');
      const manifest: KompixManifest = JSON.parse(manifestText);

      // Copie dans la bibliothèque
      const targetPath = join(this.libraryFolder, `${manifest.type}.kompix`);
      mkdirSync(this.libraryFolder, { recursive: true });
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      writeFileSync(targetPath, Buffer.from(data) as any);

      // Met à jour l'index
      const behaviorHash = await this.computeBehaviorHash(zip);
      this.index.set(manifest.type, {
        type: manifest.type,
        origin,
        sourceUrl,
        behaviorHash,
        // Voir saveKompix() : l'installation n'approuve pas un code distant,
        // sauf s'il vient du dépôt officiel.
        acceptedAt:
          origin === 'local' || sourceOfficielle(sourceUrl)
            ? new Date().toISOString()
            : undefined,
        version: manifest.version,
      });
      this.saveIndex();

      // Rescanne
      await this.scanLibrary();
    } catch (err) {
      console.error('Erreur saveKompixFromBuffer:', err);
      throw err;
    }
  }

  /**
   * Calcule le hash SHA256 du fichier behavior.mjs si présent.
   */
  private async computeBehaviorHash(zip: JSZip): Promise<string | undefined> {
    try {
      const behaviorFile = zip.file('behavior.mjs');
      if (!behaviorFile) return undefined;
      const content = await behaviorFile.async('uint8array');
      return createHash('sha256').update(content).digest('hex');
    } catch {
      return undefined;
    }
  }

  /** Langues de la fiche d'aide embarquée, vide si le paquet n'en a pas. */
  helpLanguages(type: string): string[] {
    return this.helpLangs.get(type) ?? [];
  }

  /**
   * Fiche d'aide d'un composant de bibliothèque, dans la langue demandée sinon
   * en anglais, langue de repli de tout Kablix, sinon dans la première fiche
   * disponible : mieux vaut une fiche dans une autre langue qu'un bouton d'aide
   * qui n'ouvre rien. Le paquet est RELU ici : garder en mémoire le texte et les
   * images de chaque composant installé coûterait cher pour un panneau qui
   * s'ouvre une fois de temps en temps.
   */
  async readHelp(type: string, lang: string): Promise<KompixHelp | undefined> {
    const langs = this.helpLangs.get(type);
    const source = this.sources.get(type);
    if (!langs?.length || !source) return undefined;
    const chosen = langs.includes(lang) ? lang : langs.includes('en') ? 'en' : langs[0];
    try {
      const data = readFileSync(source);
      const zip = new JSZip();
      await zip.loadAsync(new Uint8Array(data.buffer, data.byteOffset, data.length));
      const sheet = zip.file(`help/${chosen}.md`);
      if (!sheet) return undefined;
      const text = await sheet.async('string');

      // Illustrations : tout ce qui accompagne les fiches dans `help/`, plus la
      // vignette du gestionnaire (une fiche peut la reprendre en tête).
      const assets = new Map<string, string>();
      for (const name of Object.keys(zip.files)) {
        const file = zip.files[name];
        if (file.dir || HELP_SHEET.test(name)) continue;
        if (!name.startsWith('help/') && name !== 'thumbnail.webp') continue;
        const bytes = await file.async('uint8array');
        const uri = `data:${mimeOf(name)};base64,${Buffer.from(bytes).toString('base64')}`;
        assets.set(name, uri);
        assets.set(name.replace(/^help\//, ''), uri); // référence relative à la fiche
      }
      return { type, lang: chosen, text, assets };
    } catch (err) {
      console.error(`Erreur lecture de l'aide ${type}:`, err);
      return undefined;
    }
  }

  /**
   * Retourne l'entry d'index pour un composant (origin + hash).
   */
  getIndexEntry(type: string): KompixIndexEntry | undefined {
    return this.index.get(type);
  }

  /**
   * Liste les composants réellement installés, avec ce qu'il faut pour les
   * afficher : métadonnées du manifeste, origine (créé ici ou téléchargé) et
   * vignette tirée du dessin externe.
   */
  listInstalled(): InstalledComponent[] {
    return Array.from(this.components.values()).map((part) => {
      const meta = this.manifestMeta.get(part.type) ?? {};
      const entry = this.index.get(part.type);
      return {
        type: part.type,
        label: part.label,
        description: meta.description || undefined,
        version: meta.version || entry?.version || '?',
        author: meta.author || undefined,
        reference: meta.reference || undefined,
        origin: entry?.origin ?? 'local',
        sourceUrl: entry?.sourceUrl,
        experimental: meta.experimental === true,
        thumbnail: part.svg
          ? `data:image/svg+xml;base64,${Buffer.from(part.svg, 'utf8').toString('base64')}`
          : undefined,
      };
    });
  }

  /**
   * Supprime un composant de la bibliothèque : le fichier .kompix ET son entrée
   * d'index. Un fichier déjà absent n'est pas une erreur — l'index est purgé
   * quand même, sinon le composant resterait « installé » sans exister.
   * Retourne false seulement si la suppression a vraiment échoué (droits, verrou).
   */
  async removeKompix(type: string): Promise<boolean> {
    const targetPath = join(this.libraryFolder, `${type}.kompix`);
    let ok = true;
    try {
      unlinkSync(targetPath);
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code !== 'ENOENT') {
        console.error('Erreur suppression kompix:', err);
        ok = false;
      }
    }
    if (ok) {
      this.index.delete(type);
      this.saveIndex();
      await this.scanLibrary();
    }
    return ok;
  }

  /**
   * Fusionne les SVG externes et internes en un seul SVG avec deux groupes.
   * Retourne le contenu XML d'un SVG avec :
   * - <g id="type"> contenant le SVG externe
   * - <g id="type-interne"> contenant le SVG interne (s'il existe)
   */
  private mergeSvgsForKompix(type: string, extSvg: string, intSvg?: string): string {
    const extractContent = (svg: string): string => {
      const match = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
      return match?.[1] || '';
    };

    // La viewBox part telle quelle : recomposer « 0 0 w h » depuis ses deux
    // dernières valeurs décalait tout dessin dont l'origine n'était pas (0, 0).
    const viewBox = viewBoxOf(extSvg);
    const [, , w = '100', h = '100'] = viewBox.split(/\s+/);
    const extContent = extractContent(extSvg);
    const intContent = intSvg ? extractContent(intSvg) : '';

    let result = `<svg width="${w}" height="${h}" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">`;
    result += `<g id="${type}">${extContent}</g>`;
    if (intContent) result += `<g id="${type}-interne">${intContent}</g>`;
    result += '</svg>';
    return result;
  }

  /**
   * Crée un .kompix (ZIP en Uint8Array) depuis une CustomPartData.
   * N'ajoute pas de miniature (to-do : générée au moment du save).
   */
  async createKompixBufferFromPartData(data: CustomPartData, partVersion: string = '0.1.0'): Promise<Uint8Array> {
    const zip = new JSZip();

    const manifest: KompixManifest = {
      kompixVersion: 1,
      type: data.type,
      label: data.label,
      description: data.category ? `[${data.category}]` : '',
      version: partVersion,
      author: 'User',
      kind: data.kind,
      category: data.category,
      pins: data.pins,
      pinRoles: data.pinRoles,
      attrs: data.attrs,
      params: data.params,
      control: data.control ?? null,
      openDrain: data.openDrain,
      probeMirrors: data.probeMirrors,
      probeInverted: data.probeInverted,
      probeLevels: data.probeLevels,
      shield: data.shield,
      toggles: data.toggles,
      rfid: data.rfid,
      battery: data.battery,
      regulator: data.regulator,
      minSupply: data.minSupply,
      sim: data.sim,
      innerOffset: data.innerOffset ?? null,
      extAnchor: data.extAnchor ?? null,
      intAnchor: data.intAnchor ?? null,
      behavior: data.behaviorScript ? 'behavior.mjs' : null,
    };

    // Traductions du paquet d'origine : la webview travaille sur des libellés
    // DÉJÀ traduits (voir unpackKompix). Réenregistrer tel quel graverait le
    // français en langue de base et effacerait le bloc `l10n`. Un libellé resté
    // égal à sa traduction n'a pas été retouché : il reprend sa langue de base ;
    // un libellé changé à la main, lui, est gardé tel que l'utilisateur l'a écrit.
    const base = this.baseMeta.get(data.type);
    if (base?.l10n) {
      manifest.l10n = base.l10n;
      const traduit = traduireKompix({ ...base });
      if (data.label === traduit.label) manifest.label = base.label;
      if (base.description) manifest.description = base.description;
      if (Array.isArray(manifest.params)) {
        manifest.params = manifest.params.map((p) => {
          const enBase = base.params?.find((q) => q.name === p.name);
          const enLangue = traduit.params?.find((q) => q.name === p.name);
          return enBase && enLangue && p.label === enLangue.label ? { ...p, label: enBase.label } : p;
        });
      }
      if (manifest.control && base.control && traduit.control) {
        // Copie : `data.control` appartient à l'appelant, le paquet ne doit pas
        // retourner le contrôle du composant vivant en langue de base.
        const ctrl = { ...manifest.control };
        if (ctrl.label === traduit.control.label) ctrl.label = base.control.label;
        if (ctrl.unit === traduit.control.unit) ctrl.unit = base.control.unit;
        manifest.control = ctrl;
      }
    }

    // Ce que la webview ne régénère pas est RECOPIÉ du paquet installé : fiche
    // d'aide (`help/`), volume 3D (`model3d.json`, `shape.mjs`, maillages)… Rien
    // de cela ne voyage dans CustomPartData, un réenregistrement l'effacerait
    // donc en silence (un paquet méca retouché perdait son volume).
    const installed = await this.installedFilesOf(data.type);
    const helpNames = [...installed.files.keys()].filter((name) => name.startsWith('help/'));
    if (helpNames.length) {
      manifest.help = helpNames
        .map((name) => HELP_SHEET.exec(name)?.[1]?.toLowerCase())
        .filter((lang): lang is string => !!lang)
        .sort();
    }
    // Champs du manifeste que CustomPartData ignore (`model3d`, `shape`,
    // `experimental`, `reference`…) : repris tels quels. Un champ que le
    // créateur gère (présent ci-dessus, même `undefined`) garde SA valeur.
    const out = manifest as unknown as Record<string, unknown>;
    for (const [key, value] of Object.entries(installed.manifest)) {
      if (!(key in out)) out[key] = value;
    }

    zip.file('manifest.json', JSON.stringify(manifest, null, 2));

    const schema = this.mergeSvgsForKompix(data.type, data.svg, data.innerSvg);
    zip.file('schema.svg', schema);

    if (data.behaviorScript) {
      zip.file('behavior.mjs', data.behaviorScript);
    }
    for (const [name, bytes] of installed.files) zip.file(name, bytes);

    return await zip.generateAsync({ type: 'uint8array' });
  }

  /** Fichiers que la webview régénère : jamais recopiés de l'ancien paquet. La
   *  miniature non plus : elle montrerait l'ancien dessin. */
  private static readonly REGENERATED = new Set(['manifest.json', 'schema.svg', 'behavior.mjs', 'thumbnail.webp']);

  /** Paquet installé d'un type : son manifeste brut et tous ses fichiers hors
   *  ceux que la webview régénère (`help/`, `model3d.json`, `shape.mjs`,
   *  maillages…), tels quels. Vide pour un composant neuf. */
  private async installedFilesOf(type: string): Promise<{ manifest: Record<string, unknown>; files: Map<string, Uint8Array> }> {
    const files = new Map<string, Uint8Array>();
    let manifest: Record<string, unknown> = {};
    const source = this.sources.get(type);
    if (!source) return { manifest, files };
    try {
      const data = readFileSync(source);
      const zip = new JSZip();
      await zip.loadAsync(new Uint8Array(data.buffer, data.byteOffset, data.length));
      const brut = await zip.file('manifest.json')?.async('string');
      const lu: unknown = brut ? JSON.parse(brut) : null;
      if (lu && typeof lu === 'object' && !Array.isArray(lu)) manifest = lu as Record<string, unknown>;
      for (const name of Object.keys(zip.files)) {
        const file = zip.files[name];
        if (file.dir || KompixLibrary.REGENERATED.has(name)) continue;
        files.set(name, await file.async('uint8array'));
      }
    } catch (err) {
      console.error(`Erreur relecture du paquet ${type}:`, err);
    }
    return { manifest, files };
  }

  /**
   * Crée un .kompix depuis une CustomPartData et l'enregistre dans la bibliothèque.
   */
  async savePartDataAsKompix(data: CustomPartData, partVersion: string = '0.1.0'): Promise<void> {
    try {
      const buffer = await this.createKompixBufferFromPartData(data, partVersion);
      await this.saveKompixFromBuffer(buffer, 'local');
    } catch (err) {
      console.error('Erreur savePartDataAsKompix:', err);
      throw err;
    }
  }

  /**
   * Dispose les watchers.
   */
  dispose(): void {
    this.watcher?.dispose();
    this.workspaceWatcher?.dispose();
  }
}
