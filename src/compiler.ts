// Service de compilation et de chargement d'artefacts (hôte de l'extension).
// Détecte une toolchain installée localement et compile le fichier actif vers
// une image exécutable par le simulateur, ou charge directement un artefact
// déjà compilé (.hex, .uf2, .elf, .bin). Fonctionne hors-ligne : aucun service
// distant n'est sollicité.
import { AsyncLocalStorage } from 'node:async_hooks';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, delimiter, dirname, extname, join } from 'node:path';
import { promisify } from 'node:util';
import { parseUf2 } from './shared/uf2';
import { parseElf32 } from './shared/elf';
import { instrumentPython } from './shared/pydebug';
import { NET_PREAMBLE } from './shared/pynet';
import { collectWebFiles, type WebFile } from './picoWeb';

export type Board = 'uno' | 'nano' | 'mega' | 'pico' | 'picow' | 'pico2' | 'pico2w';

/** Vrai pour une carte de la famille AVR (Arduino : Uno / Nano / Mega). */
function isAvrBoard(board: Board): boolean {
  return board === 'uno' || board === 'nano' || board === 'mega';
}

/** Cible de compilation AVR (FQBN arduino-cli + MCU avr-gcc) d'une carte. */
function avrTarget(board: Board): { fqbn: string; mmcu: string } {
  // Mega : ATmega2560. Toutes les autres cartes AVR sont des ATmega328P @16 MHz
  // (Uno / Nano / Pro Mini produisent le même code machine pour le simulateur).
  return board === 'mega'
    ? { fqbn: 'arduino:avr:mega', mmcu: 'atmega2560' }
    : { fqbn: 'arduino:avr:uno', mmcu: 'atmega328p' };
}

const FLASH_START = 0x10000000;
const FLASH_END = 0x14000000;
const RAM_START = 0x20000000;

/**
 * Programme prêt à être envoyé à la webview. Les images RP2040 transitent en
 * base64 (les firmwares UF2 dépassent le mégaoctet, le JSON de nombres serait
 * prohibitif).
 */
export type ProgramPayload =
  | {
      board: 'uno';
      format: 'avr-progmem';
      bytes: number[];
      debug?: AvrDebugInfo;
      /** Pourquoi `debug` manque : outil introuvable, ou lecture ratée (poste saturé…). */
      debugNote?: 'absent' | 'failed';
    }
  | { board: 'pico'; format: 'rp2040-ram'; b64: string }
  | {
      board: 'pico';
      format: 'rp2040-flash';
      segments: Array<{ addr: number; b64: string }>;
      /** Script MicroPython à exécuter après le démarrage du firmware (version rapide, non instrumentée). */
      script?: string;
      /** Même script instrumenté pour le pas à pas, injecté à la place du précédent dès qu'on débogue. */
      scriptDebug?: string;
    };

export interface CompileResult {
  payload: ProgramPayload;
  log: string;
}

export interface Toolchain {
  arduinoCli: boolean;
  avrGcc: boolean;
  armGcc: boolean;
}

/** Chemins fournis par l'utilisateur (réglages) pour localiser la toolchain. */
export interface ToolPaths {
  /** Chemin complet de arduino-cli, ou dossier le contenant. */
  arduinoCli?: string;
  /** Dossier supplémentaire fouillé pour toutes les commandes (toolchain portable). */
  searchDir?: string;
  /**
   * Réglages de l'extension « Arduino VS Code IDE » : `arduino.commandPath`
   * (nom ou chemin de l'exécutable) et `arduino.path` (dossier le contenant).
   * L'utilisateur a pu y configurer un CLI à lui — il prime sur nos recherches.
   */
  autreCommandPath?: string;
  autrePath?: string;
  /**
   * Stockage global de `electropol-fr.arduino-vscode-ide` (où sa v2026.9.3+
   * range le CLI) et son dossier d'installation (ancien emplacement, encore
   * utilisé par les versions antérieures). Calculés par l'hôte : ce module
   * n'importe pas `vscode` (les bancs de test l'exécutent en Node nu).
   */
  autreStockageGlobal?: string;
  autreInstallation?: string;
}

/** Nom de l'exécutable arduino-cli selon le système. */
const NOM_ARDUINO_CLI = process.platform === 'win32' ? 'arduino-cli.exe' : 'arduino-cli';

/** Vrai si le chemin existe ET désigne un fichier (jamais un dossier). */
function isFileSync(path: string): boolean {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

/**
 * Localise un exécutable dans le PATH, comme `which`/`where`. Sous Windows,
 * essaie les extensions de PATHEXT (.EXE…) — `execFileSync('arduino-cli')` sans
 * extension échoue sinon, d'où le « arduino-cli introuvable » alors qu'il est
 * installé. Accepte aussi un chemin déjà complet (avec séparateur).
 */
function whichSync(cmd: string): string | null {
  const isWin = process.platform === 'win32';
  const exts = isWin
    ? ['', ...(process.env.PATHEXT ?? '.EXE;.CMD;.BAT;.COM').split(';').filter(Boolean)]
    : [''];
  const tryBase = (base: string): string | null => {
    for (const ext of exts) {
      // isFileSync : un DOSSIER homonyme (ex. un répertoire « arduino-cli »
      // dans le PATH) ne doit jamais être pris pour l'exécutable.
      if (isFileSync(base + ext)) return base + ext;
    }
    return null;
  };
  if (cmd.includes('/') || cmd.includes('\\')) return tryBase(cmd);
  for (const dir of (process.env.PATH ?? '').split(delimiter)) {
    if (!dir) continue;
    const found = tryBase(join(dir, cmd));
    if (found) return found;
  }
  return null;
}

/**
 * Racines d'installation d'Arduino IDE 2, qui embarque son propre arduino-cli
 * sous `resources/app/lib/backend/resources`.
 */
function racinesArduinoIde(): string[] {
  const env = process.env;
  if (process.platform === 'win32') {
    return [
      env.ProgramFiles && join(env.ProgramFiles, 'Arduino IDE'),
      env['ProgramFiles(x86)'] && join(env['ProgramFiles(x86)'], 'Arduino IDE'),
      env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Programs', 'Arduino IDE'),
    ].filter((b): b is string => !!b);
  }
  if (process.platform === 'darwin') {
    return [
      '/Applications/Arduino IDE.app/Contents',
      env.HOME && join(env.HOME, 'Applications', 'Arduino IDE.app', 'Contents'),
    ].filter((b): b is string => !!b);
  }
  return [
    '/opt/Arduino IDE',
    '/usr/share/arduino-ide',
    env.HOME && join(env.HOME, '.local', 'share', 'arduino-ide'),
  ].filter((b): b is string => !!b);
}

/** Emplacements d'installation usuels de arduino-cli, hors PATH et hors extension sœur. */
function candidatsUsuels(cmd: string): string[] {
  if (cmd !== 'arduino-cli') return [];
  const env = process.env;
  const ideRel = ['resources', 'app', 'lib', 'backend', 'resources'];
  const bases = racinesArduinoIde().map((r) => join(r, ...ideRel));
  if (process.platform === 'win32') {
    bases.push(
      ...[
        env.USERPROFILE && join(env.USERPROFILE, 'scoop', 'shims'),
        'C:\\ProgramData\\chocolatey\\bin',
        env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Microsoft', 'WinGet', 'Links'),
        env.USERPROFILE && join(env.USERPROFILE, '.arduino-cli', 'bin'),
      ].filter((b): b is string => !!b)
    );
  } else {
    bases.push(
      ...[
        '/usr/local/bin',
        '/usr/bin',
        '/opt/homebrew/bin',
        env.HOME && join(env.HOME, '.local', 'bin'),
        env.HOME && join(env.HOME, 'bin'),
      ].filter((b): b is string => !!b)
    );
  }
  return bases.map((b) => join(b, NOM_ARDUINO_CLI));
}

/**
 * Résout une commande en chemin exécutable : réglage explicite, puis dossier de
 * toolchain fourni, puis PATH, puis emplacements usuels. Renvoie null si absent.
 */
function resolveTool(cmd: string, opts: { override?: string; searchDir?: string } = {}): string | null {
  const { override, searchDir } = opts;
  if (override && override.trim()) {
    const o = override.trim();
    // isFileSync (et non existsSync) : si le réglage pointe un DOSSIER, on ne le
    // renvoie pas comme exécutable — on cherche l'exécutable À L'INTÉRIEUR
    // (cas « kablix.arduinoCliPath = C:\outils\arduino-cli\ »).
    if (isFileSync(o)) return o; // chemin direct vers l'exécutable
    const byName = whichSync(o); // nom de commande
    if (byName) return byName;
    const inDir = whichSync(join(o, cmd)); // dossier contenant l'exécutable
    if (inDir) return inDir;
  }
  if (searchDir) {
    const inSearch = whichSync(join(searchDir, cmd));
    if (inSearch) return inSearch;
  }
  const onPath = whichSync(cmd);
  if (onPath) return onPath;
  for (const candidate of candidatsUsuels(cmd)) {
    if (isFileSync(candidate)) return candidate;
  }
  return null;
}

/** Une piste de recherche de arduino-cli : d'où elle vient, où elle mène. */
export interface PisteCli {
  /** Origine lisible, affichée à l'utilisateur quand rien n'est trouvé. */
  origine: string;
  /** Chemin (fichier ou dossier) réellement examiné ; absent si l'origine n'a rien fourni. */
  chemin?: string;
}

/** Résultat détaillé d'une recherche de arduino-cli. */
export interface RechercheCli {
  /** Chemin de l'exécutable trouvé, ou null. */
  chemin: string | null;
  /** Origine qui a gagné (« PATH », « Arduino IDE 2 »…). */
  origine?: string;
  /** Toutes les pistes suivies, dans l'ordre — pour le message de diagnostic. */
  pistes: PisteCli[];
}

/**
 * Cherche arduino-cli en suivant, dans l'ordre : réglage Kablix, réglages de
 * l'extension « Arduino VS Code IDE », PATH, Arduino IDE 2, stockage global de
 * l'extension sœur, puis son dossier d'installation (emplacement d'avant sa
 * v2026.9.3). Retient le PREMIER exécutable qui existe vraiment sur le disque —
 * un dossier `arduino-cli` vide subsiste après migration, il ne compte pas.
 *
 * Rien n'est mémorisé : on rappelle cette fonction à chaque besoin, car le CLI
 * peut être installé après le démarrage de l'éditeur, ou déplacé par une mise à
 * jour de l'extension sœur.
 */
export function chercherArduinoCli(paths: ToolPaths = {}): RechercheCli {
  const pistes: PisteCli[] = [];
  const nom = NOM_ARDUINO_CLI;

  /** Enregistre la piste et renvoie le chemin s'il mène à un vrai fichier. */
  const essai = (origine: string, chemin: string | undefined | null, resoudre: () => string | null) => {
    pistes.push(chemin ? { origine, chemin } : { origine });
    return chemin ? resoudre() : null;
  };

  // 1) Réglage explicite de Kablix.
  const reglage = paths.arduinoCli?.trim();
  let trouve = essai('Réglage « kablix.arduinoCliPath »', reglage, () =>
    resolveTool('arduino-cli', { override: reglage })
  );
  if (trouve) return { chemin: trouve, origine: pistes[pistes.length - 1].origine, pistes };

  // 2) Réglages de l'extension « Arduino VS Code IDE » : un CLI choisi par
  //    l'utilisateur là-bas vaut pour ici aussi. Attention à leur sémantique :
  //    `arduino.path` est le DOSSIER, `arduino.commandPath` le NOM de
  //    l'exécutable (ou d'un script d'habillage) RELATIF à ce dossier — pas un
  //    chemin absolu. On les combine donc, tout en acceptant un `commandPath`
  //    absolu au cas où l'utilisateur en aurait mis un.
  const autrePath = paths.autrePath?.trim();
  const cmdPath = paths.autreCommandPath?.trim();
  const combine = cmdPath
    ? autrePath
      ? join(autrePath, cmdPath)
      : cmdPath
    : autrePath
      ? join(autrePath, nom)
      : undefined;
  const origineAutre =
    cmdPath && autrePath
      ? 'Réglages « arduino.path » + « arduino.commandPath »'
      : cmdPath
        ? 'Réglage « arduino.commandPath »'
        : 'Réglage « arduino.path »';
  trouve = essai(origineAutre, combine, () => {
    if (isFileSync(combine!)) return combine!;
    // `commandPath` seul peut être un simple nom de commande (« arduino-cli »),
    // à chercher dans le PATH ; Windows y ajoute les extensions de PATHEXT.
    return whichSync(combine!);
  });
  if (trouve) return { chemin: trouve, origine: pistes[pistes.length - 1].origine, pistes };

  // 3) PATH (et dossier de toolchain portable du réglage « kablix.toolchainPath »).
  const searchDir = paths.searchDir?.trim();
  if (searchDir) {
    const dansSearch = join(searchDir, nom);
    trouve = essai('Réglage « kablix.toolchainPath »', dansSearch, () =>
      isFileSync(dansSearch) ? dansSearch : null
    );
    if (trouve) return { chemin: trouve, origine: pistes[pistes.length - 1].origine, pistes };
  }
  const surPath = whichSync('arduino-cli');
  pistes.push({ origine: 'PATH' });
  if (surPath) return { chemin: surPath, origine: 'PATH', pistes };

  // 4) CLI embarqué d'Arduino IDE 2.
  const ideRel = ['resources', 'app', 'lib', 'backend', 'resources'];
  for (const racine of racinesArduinoIde()) {
    const candidat = join(racine, ...ideRel, nom);
    pistes.push({ origine: 'Arduino IDE 2', chemin: candidat });
    if (isFileSync(candidat)) return { chemin: candidat, origine: 'Arduino IDE 2', pistes };
  }

  // 5) Stockage global de l'extension sœur (emplacement depuis sa v2026.9.3).
  const stockage = paths.autreStockageGlobal?.trim();
  const dansStockage = stockage ? join(stockage, 'arduino-cli', nom) : undefined;
  trouve = essai('Extension Arduino VS Code IDE (stockage global)', dansStockage, () =>
    isFileSync(dansStockage!) ? dansStockage! : null
  );
  if (trouve) return { chemin: trouve, origine: pistes[pistes.length - 1].origine, pistes };

  // 6) Ancien emplacement : dossier d'installation de l'extension sœur (< v2026.9.3).
  const install = paths.autreInstallation?.trim();
  const dansInstall = install ? join(install, 'arduino-cli', nom) : undefined;
  trouve = essai('Extension Arduino VS Code IDE (dossier d\'installation)', dansInstall, () =>
    isFileSync(dansInstall!) ? dansInstall! : null
  );
  if (trouve) return { chemin: trouve, origine: pistes[pistes.length - 1].origine, pistes };

  // 7) Derniers recours : emplacements d'installation usuels du système.
  for (const candidat of candidatsUsuels('arduino-cli')) {
    if (isFileSync(candidat)) return { chemin: candidat, origine: 'Installation système', pistes };
  }
  pistes.push({ origine: 'Emplacements usuels du système' });

  return { chemin: null, pistes };
}

/** Message de diagnostic listant les emplacements réellement examinés. */
export function diagnosticCliIntrouvable(recherche: RechercheCli): string {
  const lignes = recherche.pistes.map((p) =>
    p.chemin ? `  • ${p.origine} : ${p.chemin}` : `  • ${p.origine} : (non renseigné)`
  );
  return `Emplacements cherchés :\n${lignes.join('\n')}`;
}

/** Chemin retenu pour arduino-cli (null si introuvable) — utile aux bancs de test. */
export function findArduinoCli(paths: ToolPaths = {}): string | null {
  return chercherArduinoCli(paths).chemin;
}

export function detectToolchain(paths: ToolPaths = {}): Toolchain {
  return {
    arduinoCli: chercherArduinoCli(paths).chemin !== null,
    avrGcc: resolveTool('avr-gcc', { searchDir: paths.searchDir }) !== null,
    armGcc: resolveTool('arm-none-eabi-gcc', { searchDir: paths.searchDir }) !== null,
  };
}

/** Analyse un fichier Intel HEX en tableau d'octets indexé par adresse. */
function parseIntelHex(text: string): Uint8Array {
  const bytes: number[] = [];
  let maxAddr = 0;
  let base = 0;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line.startsWith(':')) continue;
    const len = parseInt(line.substr(1, 2), 16);
    const addr = parseInt(line.substr(3, 4), 16);
    const type = parseInt(line.substr(7, 2), 16);
    if (type === 0x01) break;
    if (type === 0x02) {
      base = parseInt(line.substr(9, 4), 16) << 4;
      continue;
    }
    if (type === 0x04) {
      base = parseInt(line.substr(9, 4), 16) << 16;
      continue;
    }
    if (type !== 0x00) continue;
    for (let i = 0; i < len; i++) {
      const b = parseInt(line.substr(9 + i * 2, 2), 16);
      const a = base + addr + i;
      bytes[a] = b;
      if (a + 1 > maxAddr) maxAddr = a + 1;
    }
  }
  const out = new Uint8Array(maxAddr);
  for (let i = 0; i < maxAddr; i++) out[i] = bytes[i] ?? 0;
  return out;
}

function hexToProgmem(hexText: string): number[] {
  const bytes = parseIntelHex(hexText);
  const words: number[] = [];
  for (let i = 0; i < bytes.length; i += 2) {
    words.push((bytes[i] ?? 0) | ((bytes[i + 1] ?? 0) << 8));
  }
  return words;
}

const toB64 = (data: Uint8Array): string => Buffer.from(data).toString('base64');

const execFileAsync = promisify(execFile);

// Le vidage DWARF d'un gros sketch dépasse allègrement le méga-octet par défaut
// de Node : trop court, la lecture échouait en ENOBUFS et les infos de débogage
// disparaissaient sans explication.
const MAX_TOOL_OUTPUT = 64 * 1024 * 1024;

/** Échec d'un outil externe : le message est court, `output` porte tout ce qu'il a dit. */
export class ToolError extends Error {
  constructor(
    message: string,
    /** Sortie brute de l'outil (stderr puis stdout) : diagnostics du compilateur. */
    readonly output: string
  ) {
    super(message);
    this.name = 'ToolError';
  }
}

/**
 * Échec de compilation du code de l'élève. `log` porte les diagnostics COMPLETS
 * du compilateur : l'appelant les déverse dans le moniteur série (sans eux,
 * l'élève ne voyait qu'un « échec de la compilation » sans la moindre piste).
 */
export class CompileFailed extends Error {
  constructor(
    message: string,
    readonly log: string,
    /** Jeux d'options réellement essayés : 1 quand le refus vient du CODE. */
    readonly attempts = 1
  ) {
    super(message);
    this.name = 'CompileFailed';
  }
}

/**
 * Sketch .ino sans arduino-cli sur le poste. Erreur typée : le panneau propose
 * alors d'installer tout l'environnement Arduino (CLI, cœur, bibliothèques de
 * base) via l'extension sœur, au lieu d'un message que l'élève ne sait pas suivre.
 */
export class CliIntrouvable extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CliIntrouvable';
  }
}

/** Compilation arrêtée par l'utilisateur (■) : l'appelant se tait. */
export class CompileCancelled extends Error {
  constructor() {
    super('Compilation annulée.');
    this.name = 'CompileCancelled';
  }
}

/**
 * Outil resté muet au-delà du délai (rapport 05a0531b, 01/12/2026 : « Compilation »
 * affiché à vie, rien ne bouge, seul un redémarrage de VS Code en sortait).
 */
export class OutilBloque extends Error {
  constructor(outil: string, delaiMs: number) {
    super(
      `${outil} n'a pas répondu en ${Math.round(delaiMs / 1000)} s : compilation abandonnée. ` +
        'Relancez ▶ ; si le blocage revient, fermez les autres compilations en cours (extension Arduino, Arduino IDE).'
    );
    this.name = 'OutilBloque';
  }
}

/**
 * Délai maximal d'UN outil (arduino-cli, avr-gcc…). Large : la toute première
 * compilation du cœur Arduino sur un poste lent dépasse la minute.
 */
export const DELAI_OUTIL_MS = 180_000;

/**
 * Contexte d'une compilation, transmis à `run` sans le passer de fonction en
 * fonction : signal d'arrêt (■) et délai par outil (remplaçable par les bancs).
 */
const contexteOutils = new AsyncLocalStorage<{ signal?: AbortSignal; delaiMs?: number }>();

/**
 * Lance un outil externe SANS bloquer l'hôte de l'extension. C'était un
 * `execFileSync` : pendant les 3 à 6 secondes d'un `arduino-cli compile`, VS Code
 * entier était figé — la barre de progression elle-même ne tournait pas, d'où
 * l'impression d'une compilation interminable.
 */
async function run(cmd: string, args: string[]): Promise<string> {
  const ctx = contexteOutils.getStore();
  if (ctx?.signal?.aborted) throw new CompileCancelled();
  const delaiMs = ctx?.delaiMs ?? DELAI_OUTIL_MS;
  try {
    const { stdout } = await execFileAsync(cmd, args, {
      encoding: 'utf8',
      maxBuffer: MAX_TOOL_OUTPUT,
      timeout: delaiMs,
      signal: ctx?.signal,
    });
    return stdout;
  } catch (err) {
    const e = err as {
      stderr?: Buffer | string;
      stdout?: Buffer | string;
      message?: string;
      killed?: boolean;
      name?: string;
    };
    // Arrêt demandé (■ pendant la compilation) : pas un échec de l'outil.
    if (ctx?.signal?.aborted || e.name === 'AbortError') throw new CompileCancelled();
    // Délai dépassé : l'outil a été tué. Ce n'est PAS une erreur d'options —
    // l'appelant ne doit surtout pas relancer les autres jeux d'options.
    if (e.killed) throw new OutilBloque(basename(cmd), delaiMs);
    const stderr = e.stderr ? e.stderr.toString() : '';
    const stdout = e.stdout ? e.stdout.toString() : '';
    const output = [stderr, stdout].filter((s) => s.trim()).join('\n');
    throw new ToolError(`${cmd} a échoué :\n${output || e.message}`, output || (e.message ?? ''));
  }
}

// Diagnostic gcc/avr-gcc : « fichier.ino:12:5: error: … » (ou « fatal error » pour
// une bibliothèque introuvable). Sa présence prouve que le compilateur a bien
// tourné et que c'est le CODE qu'il refuse.
const DIAG_LINE = /^(.*?):(\d+):(?:(\d+):)?\s*(?:fatal error|error):\s*(.*)$/;

/** Vrai si la sortie contient un diagnostic du compilateur (le code est en cause). */
export function isSourceError(output: string): boolean {
  return output.split(/\r?\n/).some((l) => DIAG_LINE.test(l));
}

/**
 * Première erreur réelle, mise en forme courte pour la notification :
 * « blink.ino:12 : 'digitalWrit' was not declared in this scope ».
 */
export function firstErrorLine(output: string): string | undefined {
  for (const raw of output.split(/\r?\n/)) {
    const m = DIAG_LINE.exec(raw);
    if (m) return `${m[1].trim().split(/[\\/]/).pop()}:${m[2]} : ${m[4].trim()}`;
  }
  return undefined;
}

/**
 * Comme `run`, mais pour un COMPILATEUR : un refus accompagné de diagnostics
 * devient un `CompileFailed` — l'appelant sait alors qu'il tient un message
 * destiné à l'élève et le déverse dans le moniteur série.
 */
async function runSource(cmd: string, args: string[]): Promise<string> {
  try {
    return await run(cmd, args);
  } catch (err) {
    if (err instanceof ToolError && isSourceError(err.output)) {
      throw new CompileFailed(firstErrorLine(err.output) ?? 'Échec de la compilation.', err.output);
    }
    throw err;
  }
}

// --- Chargement d'artefacts déjà compilés -----------------------------------

/**
 * Charge un artefact compilé d'après son extension :
 *   .hex → Arduino Uno ; .uf2 → flash RP2040 ; .elf → flash ou RAM RP2040
 *   selon les adresses de chargement ; .bin → image RAM RP2040.
 */
export function loadArtifact(filePath: string): CompileResult {
  const ext = extname(filePath).toLowerCase();
  const name = basename(filePath);

  if (ext === '.hex') {
    return {
      payload: { board: 'uno', format: 'avr-progmem', bytes: hexToProgmem(readFileSync(filePath, 'utf8')) },
      log: `Artefact Intel HEX chargé : ${name}`,
    };
  }
  if (ext === '.uf2') {
    const segments = parseUf2(new Uint8Array(readFileSync(filePath)));
    return {
      payload: {
        board: 'pico',
        format: 'rp2040-flash',
        segments: segments.map((s) => ({ addr: s.addr, b64: toB64(s.data) })),
      },
      log: `Artefact UF2 chargé : ${name} (${segments.length} segment(s))`,
    };
  }
  if (ext === '.elf') {
    const image = parseElf32(new Uint8Array(readFileSync(filePath)));
    const inFlash = image.segments.some((s) => s.paddr >= FLASH_START && s.paddr < FLASH_END);
    if (inFlash) {
      return {
        payload: {
          board: 'pico',
          format: 'rp2040-flash',
          segments: image.segments
            .filter((s) => s.paddr >= FLASH_START && s.paddr < FLASH_END)
            .map((s) => ({ addr: s.paddr, b64: toB64(s.data) })),
        },
        log: `Artefact ELF (flash) chargé : ${name}`,
      };
    }
    // Image RAM : reconstitue un bloc unique à partir de 0x20000000.
    const ramSegs = image.segments.filter((s) => s.paddr >= RAM_START);
    if (ramSegs.length === 0) throw new Error(`${name} : aucun segment en flash ni en RAM.`);
    const end = Math.max(...ramSegs.map((s) => s.paddr + s.data.length));
    const image8 = new Uint8Array(end - RAM_START);
    for (const s of ramSegs) image8.set(s.data, s.paddr - RAM_START);
    return {
      payload: { board: 'pico', format: 'rp2040-ram', b64: toB64(image8) },
      log: `Artefact ELF (RAM) chargé : ${name}`,
    };
  }
  if (ext === '.bin') {
    return {
      payload: { board: 'pico', format: 'rp2040-ram', b64: toB64(new Uint8Array(readFileSync(filePath))) },
      log: `Image binaire RAM chargée : ${name}`,
    };
  }
  throw new Error(`Extension non reconnue : ${ext} (.hex, .uf2, .elf ou .bin attendus).`);
}

/** Un module utilisateur à rendre importable sur le Pico simulé. */
export interface PyLibModule {
  /** Nom d'import (ex. « lcd_api », « pico_i2c_lcd », « pkg.sub »). */
  name: string;
  data: Uint8Array;
  /** Chemin absolu du fichier source. */
  file: string;
  /** Chemin relatif au dossier du script principal (`lib/pkg/sub.py`). */
  rel: string;
}

// Taille totale max des librairies injectées (garde-fou : l'injection passe par
// le raw REPL, octet par octet — inutile d'y déverser des Mo).
const MAX_LIB_BYTES = 512 * 1024;

/** Nom de module d'import à partir d'un chemin relatif (`lib/pkg/sub.py` → `pkg.sub`). */
function moduleNameOf(rel: string): string {
  return rel
    .replace(/\\/g, '/')
    .replace(/^lib\//, '') // /lib est dans sys.path : modules de premier niveau
    .replace(/\.py$/i, '')
    .replace(/\/__init__$/, '') // paquet : dossier → nom du paquet
    .replace(/\//g, '.');
}

/**
 * Rustine du module `machine` pour le Pico SIMULÉ. Elle couvre deux sujets.
 *
 * **I²C** — deux problèmes de l'émulation I²C de rp2040js :
 *   1. `I2C.scan()` de MicroPython sonde chaque adresse par une écriture de
 *      longueur nulle → non menée à terme → figement ;
 *   2. toute transaction vers une adresse ABSENTE (NAK) se fige aussi.
 *
 * **LED embarquée du Pico W** — sur une vraie carte, `Pin("LED")` ne pilote PAS
 * un GPIO du RP2040 : la LED est câblée sur la puce Wi-Fi CYW43439, que
 * rp2040js n'émule pas. Le firmware imprime alors `[CYW43] Failed to start
 * CYW43` à CHAQUE écriture — sans lever d'exception, donc le `try/except` que
 * tout le monde écrit autour ne bascule jamais sur le repli GP25 et la LED
 * reste figée. Kablix simule la LED du Pico W sur GP25 (comme le Pico
 * classique) : `Pin("LED")` y est donc redirigé, et le pilote Wi-Fi n'est plus
 * sollicité du tout.
 *
 * On ne peut ni sous-classer `machine.I2C` ni réassigner un attribut du module
 * natif `machine` (lecture seule). On REMPLACE donc le module entier dans
 * `sys.modules` (comme le pont réseau pour `network`/`urequests`) : un module de
 * substitution délègue tout au vrai `machine` via `__getattr__`, sauf `I2C`/
 * `SoftI2C`/`Pin` qu'il enveloppe. Le wrapper I²C délègue `writeto`/`readfrom`…
 * au vrai objet (adresses présentes = OK) mais `scan()` NE SONDE PAS : il
 * renvoie les adresses connues de Kablix (injectées à la place de
 * `_KX_I2C_ADDRS = None` par le moteur, cf. pico.mts). Sans effet hors
 * simulation ; défensif (si ça échoue, rien n'est altéré et on retombe sur le
 * `machine` d'origine).
 */
const I2C_SCAN_SHIM = `_KX_I2C_ADDRS = None
try:
    import sys as _kx_sys, machine as _kx_rm
    def _kx_mk(_base):
        class _KxI2C:
            def __init__(self, *a, **k):
                self._kx = _base(*a, **k)
            def scan(self):
                return list(_KX_I2C_ADDRS) if _KX_I2C_ADDRS is not None else []
            def __getattr__(self, _n):
                if _n == "_kx":
                    raise AttributeError(_n)
                return getattr(self._kx, _n)
        return _KxI2C
    # Fabrique de Pin : un OBJET (et non une classe), pour que Pin.OUT et les
    # autres constantes restent celles du vrai module via __getattr__.
    class _KxPin:
        def __call__(self, _id, *a, **k):
            if _id == "LED" or _id == "WL_GPIO0":
                _id = 25   # LED embarquée : GP25 en simulation, y compris Pico W
            return _kx_rm.Pin(_id, *a, **k)
        def __getattr__(self, _n):
            return getattr(_kx_rm.Pin, _n)
    class _KxMachineMod:
        def __getattr__(self, _n):
            return getattr(_kx_rm, _n)
    _kx_mod = _KxMachineMod()
    _kx_mod.I2C = _kx_mk(_kx_rm.I2C)
    if hasattr(_kx_rm, "SoftI2C"):
        _kx_mod.SoftI2C = _kx_mk(_kx_rm.SoftI2C)
    _kx_mod.Pin = _KxPin()
    _kx_sys.modules["machine"] = _kx_mod
except Exception:
    pass
`;

/**
 * Extrait les noms de modules importés d'une source Python : `import a, b.c` et
 * `from x.y import z` → `a`, `b.c`, `x.y`. Heuristique par ligne (ignore les
 * `import` en commentaire/chaîne dans la plupart des cas ; un faux positif est
 * sans effet s'il ne correspond à aucun module local). Les imports relatifs
 * (`from . import ...`) sont ignorés (dépouillés de leurs points de tête).
 */
function parsePyImports(source: string): string[] {
  const names = new Set<string>();
  const re = /^[ \t]*(?:import[ \t]+(.+)|from[ \t]+(\.*[\w.]+)[ \t]+import\b)/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(source)) !== null) {
    if (m[2]) {
      const mod = m[2].replace(/^\.+/, ''); // ignore le préfixe relatif
      if (mod) names.add(mod);
    } else if (m[1]) {
      for (const part of m[1].split(',')) {
        const name = part.trim().split(/[ \t]+as[ \t]+/)[0].trim();
        if (name && /^[\w.]+$/.test(name)) names.add(name);
      }
    }
  }
  return [...names];
}

/**
 * Rassemble les modules utilisateur à rendre importables : UNIQUEMENT ceux que
 * le script principal importe (transitivement), résolus parmi les `.py` voisins
 * et ceux d'un sous-dossier `lib/`. On n'exécute JAMAIS les autres programmes du
 * dossier (ils seraient lancés à tort). Les modules retenus sont ensuite injectés
 * dans `sys.modules` (le Pico simulé n'a pas de système de fichiers accessible).
 */
export function collectPythonLibs(scriptPath: string, mainSource: string): PyLibModule[] {
  const dir = dirname(scriptPath);
  const main = basename(scriptPath);
  // 1) Indexe les modules locaux candidats (nom d'import → fichier), sans les lire.
  const index = new Map<string, { full: string; rel: string }>(); // nom de module → fichier
  const indexFile = (full: string, rel: string): void => {
    const name = moduleNameOf(rel);
    if (!index.has(name)) index.set(name, { full, rel: rel.replace(/\\/g, '/') });
  };
  const walk = (abs: string, rel: string): void => {
    for (const name of readdirSync(abs)) {
      const full = join(abs, name);
      const st = statSync(full);
      if (st.isDirectory()) walk(full, `${rel}${name}/`);
      else if (extname(name).toLowerCase() === '.py') indexFile(full, `${rel}${name}`);
    }
  };
  try {
    for (const name of readdirSync(dir)) {
      if (name === main || extname(name).toLowerCase() !== '.py') continue;
      const full = join(dir, name);
      if (statSync(full).isFile()) indexFile(full, name);
    }
    const libDir = join(dir, 'lib');
    if (existsSync(libDir) && statSync(libDir).isDirectory()) walk(libDir, 'lib/');
  } catch {
    return []; // dossier illisible : on n'injecte rien
  }
  // 2) Parcours en largeur depuis les imports du script : ne retient que les
  //    modules locaux réellement importés (+ dépendances + paquets parents).
  const needed = new Set<string>();
  const out: PyLibModule[] = [];
  const queue = parsePyImports(mainSource);
  let total = 0;
  while (queue.length > 0) {
    const name = queue.shift()!;
    if (needed.has(name)) continue;
    const entry = index.get(name);
    if (!entry) continue; // module standard / externe / inexistant : ignoré
    needed.add(name);
    let data: Uint8Array;
    try {
      data = new Uint8Array(readFileSync(entry.full));
    } catch {
      continue;
    }
    total += data.length;
    if (total > MAX_LIB_BYTES) break;
    out.push({ name, data, file: entry.full, rel: entry.rel });
    for (const dep of parsePyImports(new TextDecoder().decode(data))) queue.push(dep);
    const dot = name.lastIndexOf('.');
    if (dot > 0) queue.push(name.slice(0, dot)); // paquet parent (a.b → a)
  }
  return out;
}

/**
 * Préambule Python qui rend les modules utilisateur importables SANS système de
 * fichiers : chaque source (base64 → `ubinascii`) est exécutée dans son propre
 * espace de noms, puis l'objet module est déposé dans `sys.modules`. L'ordre des
 * dépendances est résolu par réessais (un module qui `import` un autre pas encore
 * prêt est reporté au tour suivant). Chaîne vide s'il n'y a aucune librairie.
 */
function pythonLibPreamble(libs: PyLibModule[]): string {
  if (libs.length === 0) return '';
  const entries = libs
    .map((l) => `    ${JSON.stringify(l.name)}: ${JSON.stringify(Buffer.from(l.data).toString('base64'))},`)
    .join('\n');
  return `import sys
try:
    import ubinascii as _kx_b
except ImportError:
    import binascii as _kx_b
def _kx_reg(_n, _s):
    _d = {}
    exec(_kx_b.a2b_base64(_s).decode(), _d)
    try:
        _m = type(sys)(_n)
    except Exception:
        _m = type(_n, (), {})()
    for _k in _d:
        if not _k.startswith("__"):
            try:
                setattr(_m, _k, _d[_k])
            except Exception:
                pass
    sys.modules[_n] = _m
_kx_src = {
${entries}
}
_kx_left = list(_kx_src)
_kx_err = None
while _kx_left:
    _kx_rest = []
    _kx_prog = False
    for _kx_n in _kx_left:
        try:
            _kx_reg(_kx_n, _kx_src[_kx_n])
            _kx_prog = True
        except Exception as _kx_e:
            _kx_err = _kx_e
            _kx_rest.append(_kx_n)
    if not _kx_prog:
        raise _kx_err
    _kx_left = _kx_rest
`;
}

// Taille totale max des fichiers web écrits dans le Pico simulé. Plus bas que
// MAX_LIB_BYTES : le préambule est compilé d'un bloc par le raw REPL, et ces
// octets (en base64, +33 %) tiennent dans le tas du RP2040 avec le script.
const MAX_WEB_BYTES = 24 * 1024;

/**
 * Retient les fichiers web qui tiennent dans la limite, dans l'ordre. Les
 * suivants sont rendus à part pour que le journal dise ce qui manque.
 */
function fitWebFiles(files: WebFile[]): { kept: WebFile[]; dropped: WebFile[] } {
  const kept: WebFile[] = [];
  const dropped: WebFile[] = [];
  let total = 0;
  for (const f of files) {
    if (total + f.size > MAX_WEB_BYTES) dropped.push(f);
    else {
      total += f.size;
      kept.push(f);
    }
  }
  return { kept, dropped };
}

/**
 * Préambule Python qui pose les fichiers web dans un système de fichiers du Pico
 * simulé, racine `/` = dossier du programme. Le programme les rouvre ensuite par
 * `open("www/index.html")` exactement comme sur la carte, avec la même
 * arborescence. Les dossiers sont créés au besoin ; un fichier qui ne s'écrit
 * pas n'arrête pas le programme. Chaîne vide s'il n'y a aucun fichier.
 *
 * Pourquoi un disque en RAM : la flash émulée (rp2040js) ne retient rien — les
 * écritures par les routines de la ROM sont sans effet (relecture à 0xFF), donc
 * `mkfs` sur `rp2.Flash()` échoue (ENOSPC) et rien n'est monté (ENODEV). Un
 * disque FAT en mémoire, monté sur `/`, donne au programme le même `open()`,
 * `os.listdir()` et `os.stat()` que la carte, pour la durée de la simulation.
 */
function pythonWebPreamble(files: Array<{ rel: string; data: Uint8Array }>): string {
  if (files.length === 0) return '';
  const entries = files
    .map((f) => `    (${JSON.stringify(f.rel)}, ${JSON.stringify(Buffer.from(f.data).toString('base64'))}),`)
    .join('\n');
  // Taille du disque : un secteur de 512 o par bloc de données (+1 de marge par
  // fichier pour l'arrondi) et ~48 secteurs de structure (démarrage, FAT, racine).
  const dirs = new Set<string>();
  for (const f of files) {
    const parts = f.rel.split('/').slice(0, -1);
    for (let i = 1; i <= parts.length; i++) dirs.add(parts.slice(0, i).join('/'));
  }
  const blocks = Math.max(
    64,
    48 + dirs.size * 2 + files.reduce((n, f) => n + Math.ceil(f.data.length / 512) + 1, 0)
  );
  return `import os as _kw_os
try:
    import ubinascii as _kw_b
except ImportError:
    import binascii as _kw_b
class _KwDisk:
    def __init__(self, _n):
        self._d = bytearray(_n * 512)
        self._n = _n
    def readblocks(self, _b, _buf, _off=0):
        _s = _b * 512 + _off
        _buf[:] = self._d[_s:_s + len(_buf)]
    def writeblocks(self, _b, _buf, _off=0):
        _s = _b * 512 + _off
        self._d[_s:_s + len(_buf)] = _buf
    def ioctl(self, _op, _arg):
        if _op == 4:
            return self._n
        if _op == 5:
            return 512
        return 0
try:
    import vfs as _kw_vfs
except ImportError:
    _kw_vfs = _kw_os
_kw_ok = False
try:
    _kw_disk = _KwDisk(${blocks})
    _kw_vfs.VfsFat.mkfs(_kw_disk)
    _kw_os.mount(_kw_vfs.VfsFat(_kw_disk), "/")
    _kw_ok = True
except Exception as _kw_e:
    print("[Kablix] cannot mount the web files disk", _kw_e)
def _kw_put(_p, _s):
    _d = ""
    for _part in _p.split("/")[:-1]:
        _d = _d + "/" + _part if _d else _part
        try:
            _kw_os.mkdir(_d)
        except OSError:
            pass
    _f = open(_p, "wb")
    _f.write(_kw_b.a2b_base64(_s))
    _f.close()
for _kw_p, _kw_s in (
${entries}
):
    if not _kw_ok:
        break
    try:
        _kw_put(_kw_p, _kw_s)
    except Exception as _kw_e:
        print("[Kablix] cannot write", _kw_p, _kw_e)
`;
}

/**
 * Prépare l'exécution d'un script MicroPython : firmware UF2 + code source.
 * Le script est injecté via le raw REPL une fois le firmware démarré. Si
 * `scriptPath` est fourni, les modules `.py` voisins et le dossier `lib/` sont
 * rendus importables (injectés dans `sys.modules` par un préambule) pour que les
 * `import` fonctionnent — le Pico simulé n'ayant pas de système de fichiers.
 */
export function loadPythonProgram(
  firmwareUf2Path: string,
  scriptSource: string,
  enableNetwork = false,
  scriptPath?: string
): CompileResult {
  const segments = parseUf2(new Uint8Array(readFileSync(firmwareUf2Path)));
  // Modules utilisateur injectés dans sys.modules AVANT tout le reste (le script
  // les importe ensuite comme sur une vraie carte, sans système de fichiers).
  // Seuls les modules RÉELLEMENT importés sont retenus (pas les autres .py du dossier).
  const libs = scriptPath ? collectPythonLibs(scriptPath, scriptSource) : [];
  // Fichiers web (www/, static/, fichiers nommés dans le code) : écrits dans le
  // système de fichiers du Pico simulé, comme l'envoi les poserait sur la carte.
  const webAll = scriptPath
    ? collectWebFiles(scriptPath, [scriptSource, ...libs.map((l) => new TextDecoder().decode(l.data))])
    : [];
  const web = fitWebFiles(webAll);
  const webData = web.kept.flatMap((f) => {
    try {
      return [{ rel: f.rel, data: new Uint8Array(readFileSync(f.file)) }];
    } catch {
      return [];
    }
  });
  const preamble = pythonLibPreamble(libs) + pythonWebPreamble(webData);
  // Préambules communs aux deux variantes. Ils viennent APRÈS l'instrumentation
  // (qui numérote les lignes du source de l'élève) : les numéros restent ceux du
  // fichier ouvert dans l'éditeur, quel que soit le nombre de lignes ajoutées.
  const withPreambles = (body: string): string => {
    // Pico W : pont réseau (faux network/urequests tunnelés vers l'hôte) avant
    // tout, pour patcher sys.modules avant les import du script.
    let s = enableNetwork ? NET_PREAMBLE + '\n' + body : body;
    if (preamble) s = preamble + s;
    // Rustine du scan I²C (évite le figement sur `bus.scan()` en simulation) — en
    // tout premier, avant l'import de `machine` par le script/les modules.
    return I2C_SCAN_SHIM + s;
  };
  // Deux variantes du même programme (cf. PicoEngine) : le script BRUT tourne à
  // pleine vitesse (l'instrumentation coûte ~25 % de régime, mesuré v2026.8.11),
  // et la variante instrumentée pour le pas à pas ne prend le relais que si un
  // point d'arrêt est posé. En cas d'échec de l'instrumentation, les deux sont
  // identiques : le débogage sera sans effet, mais le programme tournera.
  let instrumented = scriptSource;
  try {
    instrumented = instrumentPython(scriptSource);
  } catch {
    instrumented = scriptSource;
  }
  return {
    payload: {
      board: 'pico',
      format: 'rp2040-flash',
      segments: segments.map((s) => ({ addr: s.addr, b64: toB64(s.data) })),
      script: withPreambles(scriptSource),
      scriptDebug: withPreambles(instrumented),
    },
    log:
      `Firmware MicroPython : ${basename(firmwareUf2Path)}` +
      (libs.length ? ` (+ ${libs.length} module(s) : ${libs.map((l) => l.name).join(', ')})` : '') +
      (webData.length ? ` (+ ${webData.length} fichier(s) web)` : '') +
      (web.dropped.length
        ? ` — NON écrits en simulation (plus de ${MAX_WEB_BYTES / 1024} Ko) : ${web.dropped.map((f) => f.rel).join(', ')}`
        : ''),
  };
}

/**
 * Prépare le firmware MicroPython seul, sans script à injecter : une fois
 * démarré, `PicoEngine` laisse le raw REPL de côté (`onCdcConnected` sans
 * script n'envoie que CR/LF) et le moniteur série devient un vrai REPL
 * interactif MicroPython.
 */
export function loadMicropythonRepl(firmwareUf2Path: string): CompileResult {
  const segments = parseUf2(new Uint8Array(readFileSync(firmwareUf2Path)));
  return {
    payload: {
      board: 'pico',
      format: 'rp2040-flash',
      segments: segments.map((s) => ({ addr: s.addr, b64: toB64(s.data) })),
      script: undefined,
    },
    log: `Firmware MicroPython : ${basename(firmwareUf2Path)} (REPL interactif)`,
  };
}

// --- Infos de débogage AVR (DWARF via avr-objdump) ---------------------------

/**
 * Infos de débogage extraites de l'ELF compilé. Forme identique à
 * `AvrDebugInfo` de src/webview/engines/types.mts, redéclarée ici : le module
 * webview (.mts) ne doit pas être importé côté hôte de l'extension.
 */
export interface AvrDebugInfo {
  /** Table adresse flash (en octets) → ligne du fichier source de l'élève. */
  lines: Array<{ addr: number; line: number; file?: string }>;
  /** Globales : adresse espace données AVR (biais ELF 0x800000 retiré). */
  globals: Array<{ name: string; addr: number; size: number; type?: string }>;
  /**
   * Locales repérées dans le source mais NON lisibles (pile ou registre, pas
   * d'adresse fixe). Sert uniquement à nommer le manque dans le panneau : sans
   * cette liste, l'élève cherche une variable qui n'apparaît nulle part.
   */
  locals?: string[];
  /**
   * Fonctions du fichier de l'élève : adresses flash en octets, `hi` exclu.
   * Sans elles, le pas à pas ne sait pas qu'il est sorti du croquis : la table
   * des lignes ne connaît que des DÉBUTS de ligne, et main() ou delay() héritent
   * de la dernière ligne qui les précède en mémoire.
   */
  functions?: Array<{ name: string; lo: number; hi: number }>;
}

const AVR_DATA_BIAS = 0x800000; // biais ELF de l'espace données AVR
const AVR_SRAM_START = 0x100; // début de la SRAM dans l'espace données
const AVR_SRAM_END = 0x900; // fin de la SRAM ATmega328P (0x8FF inclus)

/** Dossier des données d'arduino-cli par défaut, selon le système. */
export function dossierDonneesArduinoParDefaut(
  env: NodeJS.ProcessEnv = process.env,
  plateforme: NodeJS.Platform = process.platform,
  maison: string = homedir()
): string | null {
  if (plateforme === 'win32') {
    const local = env.LOCALAPPDATA || (maison ? join(maison, 'AppData', 'Local') : '');
    return local ? join(local, 'Arduino15') : null;
  }
  if (!maison) return null;
  return plateforme === 'darwin' ? join(maison, 'Library', 'Arduino15') : join(maison, '.arduino15');
}

/**
 * Candidats au dossier des données d'arduino-cli, du plus sûr au plus deviné.
 * Rapports 475be41f et 0ab00d7a (01/12/2026) : sur un poste SANS
 * `arduino-cli.yaml` (installation neuve), `config dump` rend `{"config": {}}`
 * — les valeurs par défaut n'y figurent pas — d'où avr-objdump introuvable et
 * plus aucun point d'arrêt. `config get directories.data`, lui, rend toujours
 * le chemin effectif (défaut, variable d'environnement ou fichier).
 */
export async function dossiersDonneesArduino(arduinoCli: string | null): Promise<string[]> {
  const dossiers: string[] = [];
  const ajoute = (d: unknown) => {
    if (typeof d === 'string' && d.trim() && !dossiers.includes(d.trim())) dossiers.push(d.trim());
  };
  if (arduinoCli) {
    try {
      const cfg = JSON.parse(await run(arduinoCli, ['config', 'dump', '--format', 'json']));
      ajoute(cfg?.directories?.data ?? cfg?.config?.directories?.data);
    } catch {
      // Sortie illisible : on passe au candidat suivant.
    }
    if (dossiers.length === 0) {
      try {
        ajoute((await run(arduinoCli, ['config', 'get', 'directories.data'])).split(/\r?\n/)[0]);
      } catch {
        // `config get` absent des très vieux arduino-cli : défaut du système.
      }
    }
  }
  ajoute(dossierDonneesArduinoParDefaut());
  return dossiers;
}

/** Cherche avr-objdump dans la toolchain avr-gcc d'un dossier de données arduino-cli. */
export function avrObjdumpDansDonnees(data: string): string | null {
  const gccRoot = join(data, 'packages', 'arduino', 'tools', 'avr-gcc');
  let versions: string[];
  try {
    versions = readdirSync(gccRoot);
  } catch {
    return null;
  }
  // Plus récente d'abord (tri naturel : 7.3.0-atmel3.6.1-arduino7 > …arduino5).
  versions.sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  for (const version of versions) {
    for (const exe of ['avr-objdump.exe', 'avr-objdump']) {
      const candidate = join(gccRoot, version, 'bin', exe);
      if (existsSync(candidate)) return candidate;
    }
  }
  return null;
}

/** Localise avr-objdump : PATH d'abord, sinon toolchain gérée par arduino-cli. */
async function findAvrObjdump(arduinoCli: string | null, searchDir?: string): Promise<string | null> {
  const direct = resolveTool('avr-objdump', { searchDir });
  if (direct) return direct;
  for (const data of await dossiersDonneesArduino(arduinoCli)) {
    const trouve = avrObjdumpDansDonnees(data);
    if (trouve) return trouve;
  }
  return null;
}

/** Vrai si `file` désigne le fichier de l'élève (un .ino devient sketch.ino.cpp). */
function isStudentFile(file: string, srcBase: string, srcStem: string): boolean {
  const base = basename(file.replace(/\\/g, '/')).toLowerCase();
  return base === srcBase || base.startsWith(`${srcStem}.`);
}

/** Parse `avr-objdump --dwarf=decodedline` : table adresse flash → ligne source. */
function parseDecodedLines(text: string, srcPath: string): AvrDebugInfo['lines'] {
  const srcBase = basename(srcPath).toLowerCase();
  const srcStem = srcBase.replace(/\.[^.]+$/, '');
  const out: AvrDebugInfo['lines'] = [];
  for (const raw of text.split(/\r?\n/)) {
    // Format : "prog.c    12    0xa6" (en-têtes et lignes « CU: » ignorés).
    const m = /^(\S+)\s+(\d+)\s+0x([0-9a-fA-F]+)/.exec(raw.trim());
    if (!m || !isStudentFile(m[1], srcBase, srcStem)) continue;
    out.push({ addr: parseInt(m[3], 16), line: parseInt(m[2], 10) });
  }
  out.sort((a, b) => a.addr - b.addr || a.line - b.line);
  return out;
}

interface DwarfDie {
  tag: string;
  attrs: Map<string, string>;
  /** Profondeur du DIE (le « <1> » de l'en-tête) : sert à rattacher les enfants. */
  depth: number;
  /**
   * DIE enfants. Un tableau porte sa taille dans un DW_TAG_subrange_type enfant,
   * une structure ses champs dans des DW_TAG_member : sans cette relation, seul
   * le type de l'élément serait lisible, jamais le nombre de cases ni les champs.
   */
  children: DwarfDie[];
}

/** Valeur d'attribut DWARF : retire le préfixe « (indirect string, …): ». */
function attrValue(raw: string): string {
  const m = /^\(indirect string[^)]*\):\s*(.*)$/.exec(raw);
  return (m ? m[1] : raw).trim();
}

/** Référence de type d'un DIE (`DW_AT_type : <0x636>`), en offset de section. */
function typeRefOf(die: DwarfDie | undefined): number | null {
  const m = /<0x([0-9a-fA-F]+)>/.exec(die?.attrs.get('DW_AT_type') ?? '');
  return m ? parseInt(m[1], 16) : null;
}

/** Nom d'un DIE, préfixe « (indirect string…) » retiré. */
function dieName(die: DwarfDie): string | undefined {
  const raw = die.attrs.get('DW_AT_name');
  return raw ? attrValue(raw) : undefined;
}

/**
 * Traverse typedef/const/volatile jusqu'au DIE porteur du vrai type, en gardant
 * au passage le premier nom de typedef rencontré (`uint8_t` plutôt que
 * `unsigned char` : c'est ce que l'élève a écrit).
 */
function stripAliases(
  dies: Map<number, DwarfDie>,
  ref: number
): { die: DwarfDie; alias?: string } | null {
  let alias: string | undefined;
  for (let i = 0; i < 8; i++) {
    const die = dies.get(ref);
    if (!die) return null;
    if (!['DW_TAG_typedef', 'DW_TAG_const_type', 'DW_TAG_volatile_type'].includes(die.tag)) {
      return { die, alias };
    }
    if (die.tag === 'DW_TAG_typedef' && !alias) alias = dieName(die);
    const next = typeRefOf(die);
    if (next === null) return null;
    ref = next;
  }
  return null; // chaîne d'alias anormalement longue : on renonce plutôt que boucler
}

/**
 * Type résolu d'une variable. `kind` dit comment la LIRE en mémoire :
 *  - `scalar`  : un nombre, lu directement à son adresse ;
 *  - `pointer` : un scalaire de 2 octets (AVR) dont la valeur est une adresse ;
 *  - `array`   : `count` éléments de `element`, contigus ;
 *  - `struct`  : des `members`, chacun à son décalage depuis le début.
 */
interface DwarfType {
  kind: 'scalar' | 'pointer' | 'array' | 'struct';
  name?: string;
  size?: number;
  /** Type des éléments (tableaux) ou du pointé (pointeurs). */
  element?: DwarfType;
  /** Nombre d'éléments d'un tableau. */
  count?: number;
  /** Champs d'une structure, avec leur décalage en octets. */
  members?: Array<{ name: string; offset: number; type: DwarfType }>;
}

/**
 * Nombre d'éléments d'un DW_TAG_array_type. La taille est portée par un
 * DW_TAG_subrange_type ENFANT : `DW_AT_upper_bound` (dernier indice, donc
 * taille − 1) ou, plus rarement, `DW_AT_count` directement. Un tableau sans
 * borne (`int t[]`, déclaré ailleurs) n'en a aucun : il reste illisible.
 */
function arrayCount(die: DwarfDie): number | undefined {
  for (const child of die.children) {
    if (child.tag !== 'DW_TAG_subrange_type') continue;
    const count = child.attrs.get('DW_AT_count');
    if (count) return parseInt(count, 10);
    const upper = child.attrs.get('DW_AT_upper_bound');
    if (upper) {
      const n = parseInt(upper, 10);
      if (Number.isFinite(n)) return n + 1;
    }
  }
  return undefined;
}

/** Nombre de DIE traversés par résolution : garde-fou contre un type récursif. */
const DWARF_TYPE_BUDGET = 400;

/**
 * Résout le type d'une variable, agrégats compris. La récursion est BORNÉE de
 * deux façons : par la profondeur (une liste chaînée `struct T { T* suivant; }`
 * boucle sinon indéfiniment) et par un budget global de DIE traversés, qui
 * protège d'un tableau de structures de tableaux au coût explosif.
 */
function resolveType(
  dies: Map<number, DwarfDie>,
  ref: number,
  depth = 0,
  budget = { left: DWARF_TYPE_BUDGET }
): DwarfType | null {
  if (depth > 4 || budget.left <= 0) return null;
  budget.left--;
  const stripped = stripAliases(dies, ref);
  if (!stripped) return null;
  const { die, alias } = stripped;
  const sizeRaw = die.attrs.get('DW_AT_byte_size');
  const size = sizeRaw ? parseInt(sizeRaw, 10) : undefined;

  if (die.tag === 'DW_TAG_base_type' || die.tag === 'DW_TAG_enumeration_type') {
    return { kind: 'scalar', name: alias ?? dieName(die), size };
  }

  if (die.tag === 'DW_TAG_pointer_type') {
    // Le pointé n'est résolu que pour NOMMER le type (`int *`) : on n'affiche
    // jamais la cible, faute de savoir si l'adresse est encore valide.
    const inner = typeRefOf(die);
    const element = inner !== null ? resolveType(dies, inner, depth + 1, budget) : null;
    return {
      kind: 'pointer',
      name: alias ?? `${element?.name ?? 'void'} *`,
      size: size ?? 2, // AVR : pointeur de données sur 2 octets
      element: element ?? undefined,
    };
  }

  if (die.tag === 'DW_TAG_array_type') {
    const inner = typeRefOf(die);
    const element = inner !== null ? resolveType(dies, inner, depth + 1, budget) : null;
    const count = arrayCount(die);
    if (!element || !element.size || count === undefined) return null;
    return {
      kind: 'array',
      name: alias ?? `${element.name ?? '?'}[${count}]`,
      size: element.size * count,
      element,
      count,
    };
  }

  if (die.tag === 'DW_TAG_structure_type' || die.tag === 'DW_TAG_union_type') {
    const members: NonNullable<DwarfType['members']> = [];
    for (const child of die.children) {
      if (child.tag !== 'DW_TAG_member') continue;
      const name = dieName(child);
      const inner = typeRefOf(child);
      if (!name || inner === null) continue;
      const type = resolveType(dies, inner, depth + 1, budget);
      if (!type || !type.size) continue; // champ illisible : les autres restent
      // Décalage : « 2 byte block: 23 2 (DW_OP_plus_uconst: 2) », ou un entier nu
      // selon la version de DWARF. Une union n'en a pas : tous ses champs sont à 0.
      const locRaw = child.attrs.get('DW_AT_data_member_location') ?? '0';
      const viaOp = /DW_OP_plus_uconst:\s*(\d+)/.exec(locRaw);
      const offset = viaOp ? parseInt(viaOp[1], 10) : parseInt(locRaw.trim(), 10);
      members.push({ name, offset: Number.isFinite(offset) ? offset : 0, type });
    }
    if (members.length === 0) return null;
    return {
      kind: 'struct',
      name: alias ?? dieName(die) ?? (die.tag === 'DW_TAG_union_type' ? 'union' : 'struct'),
      size,
      members,
    };
  }

  return null; // fonction, type incomplet, tout ce qui ne se lit pas en mémoire
}

/**
 * Parse `avr-objdump --dwarf=info` : variables lisibles de l'unité de
 * compilation de l'élève, plus le nom des locales qui ne le sont pas.
 *
 * Est lisible toute variable ayant une ADRESSE FIXE (`DW_OP_addr`) : les
 * globales, mais aussi les `static` déclarées DANS une fonction — elles vivent
 * en .bss/.data exactement comme une globale, seule leur portée de nom diffère.
 * Une locale ordinaire vit dans le cadre de pile (`DW_OP_fbreg`) ou un registre
 * (`DW_OP_regN`) : son adresse change à chaque appel, elle n'est pas lisible
 * ici. On retient tout de même son NOM pour l'expliquer dans le panneau.
 */
function parseDwarfVariables(
  text: string,
  srcPath: string
): { globals: AvrDebugInfo['globals']; locals: string[]; functions: NonNullable<AvrDebugInfo['functions']> } {
  const srcBase = basename(srcPath).toLowerCase();
  const srcStem = srcBase.replace(/\.[^.]+$/, '');
  const dies = new Map<number, DwarfDie>(); // tous les DIE, par offset de section
  const candidates: DwarfDie[] = []; // DW_TAG_variable du fichier de l'élève
  const sousProgrammes: DwarfDie[] = []; // DW_TAG_subprogram du fichier de l'élève
  // Fonction englobante de chaque candidat (vide pour une globale) : sert à
  // qualifier le nom, deux fonctions pouvant déclarer un `static` homonyme.
  const scopeOf = new Map<DwarfDie, string>();
  let current: DwarfDie | null = null;
  let cuMatches = false;
  // Pile des DIE ouverts, indexée par profondeur : `stack[n]` est le dernier DIE
  // vu au niveau n, donc le parent de tout DIE de niveau n+1. Le format est
  // linéaire, l'imbrication n'existe que par ce numéro de niveau.
  const stack: DwarfDie[] = [];
  for (const raw of text.split(/\r?\n/)) {
    // En-tête de DIE : " <1><66b>: Abbrev Number: 5 (DW_TAG_variable)".
    const head = /^\s*<(\d+)><([0-9a-fA-F]+)>: Abbrev Number: \d+(?: \((DW_TAG_\w+)\))?/.exec(raw);
    if (head) {
      const depth = parseInt(head[1], 10);
      current = head[3] ? { tag: head[3], attrs: new Map(), depth, children: [] } : null;
      if (current) {
        dies.set(parseInt(head[2], 16), current);
        stack[depth] = current;
        stack.length = depth + 1; // les niveaux plus profonds sont refermés
        const parent = depth > 0 ? stack[depth - 1] : undefined;
        parent?.children.push(current);
        if (current.tag === 'DW_TAG_compile_unit') cuMatches = false; // tranché par DW_AT_name
        else if (current.tag === 'DW_TAG_subprogram' && cuMatches) sousProgrammes.push(current);
        else if (current.tag === 'DW_TAG_variable' && cuMatches) {
          // Niveau 1 = globale. Plus profond = déclarée dans une fonction : c'est
          // soit un `static` (adresse fixe, donc lisible), soit une locale
          // ordinaire — le tri se fait plus bas sur la PRÉSENCE de DW_OP_addr,
          // seul critère fiable. On remonte la pile des DIE ouverts pour
          // retrouver la fonction englobante, en traversant les blocs lexicaux
          // (`static` déclaré dans un `if` ou une boucle).
          candidates.push(current);
          for (let d = depth - 1; d > 0; d--) {
            if (stack[d]?.tag === 'DW_TAG_subprogram') {
              scopeOf.set(current, dieName(stack[d]) ?? '');
              break;
            }
          }
        }
      }
      continue;
    }
    // Attribut : "    <670>   DW_AT_type        : <0x636>".
    const attr = /^\s*<[0-9a-fA-F]+>\s+(DW_AT_\w+)\s*:\s*(.*)$/.exec(raw);
    if (attr && current) {
      current.attrs.set(attr[1], attr[2]);
      if (current.tag === 'DW_TAG_compile_unit' && attr[1] === 'DW_AT_name') {
        cuMatches = isStudentFile(attrValue(attr[2]), srcBase, srcStem);
      }
    }
  }

  const globals: AvrDebugInfo['globals'] = [];
  const locals = new Set<string>();
  const seen = new Set<string>();
  for (const die of candidates) {
    const nameRaw = die.attrs.get('DW_AT_name');
    const typeRef = typeRefOf(die);
    if (!nameRaw || typeRef === null) continue;
    const bare = attrValue(nameRaw);
    if (!bare || bare.startsWith('__')) continue;
    const scope = scopeOf.get(die) ?? '';
    const loc = /DW_OP_addr:?\s*([0-9a-fA-F]+)/.exec(die.attrs.get('DW_AT_location') ?? '');
    if (!loc) {
      // Pas d'adresse fixe : locale en pile ou en registre. Le panneau la
      // nommera comme non lisible plutôt que de la passer sous silence. Une
      // variable de fonction déclarée SANS `static` passe toujours par ici.
      // La VARIABLE d'abord, sa fonction ensuite (`valeurCtn -> loop()`) :
      // l'élève cherche un nom qu'il a écrit, pas une fonction (Frank, .91).
      if (scope) locals.add(`${bare} -> ${scope}()`);
      continue;
    }
    // Adresse fixe en SRAM uniquement (exclut registres/IO, EEPROM et flash).
    const addr = parseInt(loc[1], 16) - AVR_DATA_BIAS;
    if (addr < AVR_SRAM_START) continue;
    const type = resolveType(dies, typeRef);
    if (!type || !type.size) continue;
    if (addr + type.size > AVR_SRAM_END) continue;
    // Un `static` de fonction est qualifié par elle : deux fonctions peuvent
    // déclarer `compteur` sans que l'une masque l'autre dans le panneau.
    const name = scope ? `${scope}::${bare}` : bare;
    if (seen.has(name)) continue;
    seen.add(name);
    globals.push(...flattenGlobal(name, addr, type));
  }
  globals.sort((a, b) => a.name.localeCompare(b.name));

  // Étendue des fonctions : seules celles qui ont du code (une déclaration n'a
  // pas de DW_AT_low_pc). En DWARF 4, DW_AT_high_pc peut être une LONGUEUR et
  // non une adresse : une borne haute sous la basse ne peut être que ça.
  const functions: NonNullable<AvrDebugInfo['functions']> = [];
  for (const die of sousProgrammes) {
    const lo = parseInt(die.attrs.get('DW_AT_low_pc') ?? '', 16);
    let hi = parseInt(die.attrs.get('DW_AT_high_pc') ?? '', 16);
    if (!Number.isFinite(lo) || !Number.isFinite(hi)) continue;
    if (hi <= lo) hi += lo;
    if (hi > lo) functions.push({ name: dieName(die) ?? '?', lo, hi });
  }
  functions.sort((a, b) => a.lo - b.lo);
  return { globals, locals: [...locals].sort((a, b) => a.localeCompare(b)), functions };
}

/**
 * Nombre maximal de cases affichées d'un même tableau. Un `char tampon[512]`
 * remplirait le panneau de 512 lignes inutiles et ferait ramer le rendu à chaque
 * pas : au-delà, les cases suivantes sont muettes (le tableau reste lisible par
 * son début, qui est ce qu'on regarde en pratique).
 */
const ARRAY_DISPLAY_MAX = 32;

/**
 * Aplatit une globale en lignes affichables. Le panneau de débogage est un
 * tableau PLAT : une structure y devient une ligne par champ (`p1.x`, `p1.y`) et
 * un tableau une ligne par case (`notes[0]`…), exactement comme on les écrit
 * dans le code — l'élève retrouve le nom qu'il taperait.
 *
 * Les scalaires et les pointeurs produisent une seule ligne. Un agrégat ne
 * produit PAS de ligne pour lui-même : sa valeur n'aurait aucun sens à afficher.
 */
function flattenGlobal(
  name: string,
  addr: number,
  type: DwarfType,
  depth = 0
): AvrDebugInfo['globals'] {
  // Un agrégat de plus de 3 niveaux (tableau de structs de tableaux…) est
  // signalé mais pas déplié : passé cette profondeur, les noms deviennent
  // illisibles et le panneau ingérable.
  if (depth > 3) return [];

  if (type.kind === 'array' && type.element?.size && type.count !== undefined) {
    const out: AvrDebugInfo['globals'] = [];
    const shown = Math.min(type.count, ARRAY_DISPLAY_MAX);
    for (let i = 0; i < shown; i++) {
      out.push(...flattenGlobal(`${name}[${i}]`, addr + i * type.element.size, type.element, depth + 1));
    }
    return out;
  }

  if (type.kind === 'struct' && type.members) {
    const out: AvrDebugInfo['globals'] = [];
    for (const m of type.members) {
      out.push(...flattenGlobal(`${name}.${m.name}`, addr + m.offset, m.type, depth + 1));
    }
    return out;
  }

  // Scalaire ou pointeur : une ligne, lue directement à son adresse. Un scalaire
  // d'une taille que le moteur ne sait pas décoder (long long sur 8 octets) est
  // écarté ICI plutôt que d'afficher une valeur fausse.
  if (!type.size || ![1, 2, 4].includes(type.size)) return [];
  return [{ name, addr, size: type.size, type: type.name }];
}

/** Infos de débogage AVR, ou la raison de leur absence. */
interface AvrDebugResult {
  debug?: AvrDebugInfo;
  note?: 'absent' | 'failed';
}

/**
 * Extrait table des lignes et globales de l'ELF via avr-objdump. Toute
 * défaillance est non bloquante : la compilation aboutit sans infos de débogage.
 * Un échec de lecture est marqué `failed` : sans ces infos, aucun point d'arrêt
 * ne s'arrête, et le résultat ne doit pas entrer dans le cache (voir `compile`).
 */
async function extractAvrDebug(
  elfPath: string,
  srcPath: string,
  log: string[],
  arduinoCli: string | null,
  searchDir?: string
): Promise<AvrDebugResult> {
  try {
    if (!existsSync(elfPath)) return { note: 'failed' };
    const objdump = await findAvrObjdump(arduinoCli, searchDir);
    if (!objdump) {
      log.push('avr-objdump introuvable : pas à pas et variables indisponibles.');
      return { note: 'absent' };
    }
    // Les deux relevés DWARF sont indépendants : les lancer EN PARALLÈLE divise
    // l'attente par deux (mesuré : 5,1 s → 2,7 s sur un croquis moyen, l'essentiel
    // du coût étant le démarrage de l'outil, inspecté par l'antivirus).
    const releves = () =>
      Promise.all([run(objdump, ['--dwarf=decodedline', elfPath]), run(objdump, ['--dwarf=info', elfPath])]);
    let decoded: string;
    let info: string;
    try {
      [decoded, info] = await releves();
    } catch (err) {
      // Poste saturé (mémoire, antivirus) : le lancement peut échouer une fois
      // sans que l'outil soit en cause. Un second essai, après une pause.
      log.push(`avr-objdump a échoué, nouvel essai : ${(err as Error).message.split('\n')[0]}`);
      await new Promise((r) => setTimeout(r, 500));
      [decoded, info] = await releves();
    }
    const lines = parseDecodedLines(decoded, srcPath);
    const dwarf = parseDwarfVariables(info, srcPath);
    const { globals, locals } = dwarf;
    // L'unité du croquis contient aussi les copies hors ligne des fonctions
    // d'en-tête qu'il appelle (Serial.begin(9600) de HardwareSerial.h) : sans
    // ligne de l'élève, elles ne sont pas « dans le croquis » pour le pas à pas.
    const functions = dwarf.functions.filter((f) => lines.some((l) => l.addr >= f.lo && l.addr < f.hi));
    if (lines.length === 0 && globals.length === 0) return {};
    log.push(
      `Infos de débogage : ${lines.length} point(s) de ligne, ${globals.length} variable(s) lisible(s)` +
        (locals.length > 0 ? `, ${locals.length} locale(s) non lisible(s)` : '') +
        `, ${functions.length} fonction(s) bornée(s).`
    );
    return {
      debug: {
        lines,
        globals,
        locals: locals.length > 0 ? locals : undefined,
        functions: functions.length > 0 ? functions : undefined,
      },
    };
  } catch (err) {
    log.push(`Infos de débogage indisponibles : ${(err as Error).message}`);
    return { note: 'failed' };
  }
}

// --- Cache disque des compilations ------------------------------------------

/**
 * Compiler un croquis coûte de 3 à 25 s selon la machine (l'antivirus inspecte
 * chaque lancement d'outil, et il y en a des dizaines). Recompiler un croquis
 * INCHANGÉ est du temps perdu : le résultat est conservé sur disque, indexé par
 * le CONTENU des sources. Le mémo en mémoire du panneau (chemin + date de
 * modification) ne survit pas au rechargement de la fenêtre ; ce cache-ci, si.
 */
// 2 : les infos de débogage portent l'étendue des fonctions (pas à pas).
// 3 : écarte les entrées rangées sans infos de débogage après un échec
// d'avr-objdump (poste saturé : plus aucun point d'arrêt, durablement).
// 4 : écarte les entrées rangées « avr-objdump introuvable » (poste sans
// arduino-cli.yaml, rapports 475be41f et 0ab00d7a).
const CACHE_FORMAT = 4;
/** Nombre d'entrées gardées ; au-delà, les plus anciennes sont recyclées. */
const CACHE_MAX_ENTRIES = 60;
const CACHE_MAX_SOURCES = 300;
const CACHE_MAX_SOURCE_BYTES = 8 * 1024 * 1024;
const CACHE_MAX_ENTRY_BYTES = 16 * 1024 * 1024;
const SOURCE_EXTS = ['.ino', '.pde', '.h', '.hpp', '.hh', '.c', '.cpp', '.cc', '.cxx', '.s'];

interface CacheSlot {
  dir: string;
  file: string;
  hit?: CompileResult;
}

/**
 * Sources dont dépend la compilation : le dossier du croquis (comme
 * arduino-cli, sans descendre) plus son sous-dossier `src` s'il existe. Renvoie
 * null si l'arborescence est trop grosse : mieux vaut recompiler que hacher des
 * mégaoctets à chaque clic.
 */
function collectSources(filePath: string): string[] | null {
  const files: string[] = [];
  let total = 0;
  const scan = (dir: string, deep: boolean): boolean => {
    let entries: ReturnType<typeof readdirSync>;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return false;
    }
    for (const e of entries) {
      const full = join(dir, e.name);
      if (e.isDirectory()) {
        if (deep && !scan(full, true)) return false;
        continue;
      }
      if (!SOURCE_EXTS.includes(extname(e.name).toLowerCase())) continue;
      let size = 0;
      try {
        size = statSync(full).size;
      } catch {
        return false;
      }
      files.push(full);
      total += size;
      if (files.length > CACHE_MAX_SOURCES || total > CACHE_MAX_SOURCE_BYTES) return false;
    }
    return true;
  };
  const dir = dirname(filePath);
  if (!scan(dir, false)) return null;
  const src = join(dir, 'src');
  if (existsSync(src) && !scan(src, true)) return null;
  if (!files.includes(filePath)) files.push(filePath);
  files.sort();
  return files;
}

/** Version de l'extension : un nouveau Kablix ne doit pas resservir d'anciens résultats. */
const extensionVersions = new Map<string, string>();
function extensionVersion(extensionPath: string): string {
  const memo = extensionVersions.get(extensionPath);
  if (memo !== undefined) return memo;
  let version = '?';
  try {
    version = String(JSON.parse(readFileSync(join(extensionPath, 'package.json'), 'utf8')).version ?? '?');
  } catch {
    /* hors extension (bancs) : la clé reste valable, elle n'est juste pas versionnée */
  }
  extensionVersions.set(extensionPath, version);
  return version;
}

/** Prépare l'emplacement de cache d'une compilation et relit l'entrée existante. */
function cacheSlot(
  cacheDir: string,
  board: Board,
  filePath: string,
  extensionPath: string
): CacheSlot | undefined {
  const sources = collectSources(filePath);
  if (!sources) return undefined;
  const h = createHash('sha1');
  h.update(`${CACHE_FORMAT} ${board} ${filePath} ${extensionVersion(extensionPath)}`);
  for (const f of sources) {
    try {
      h.update(` ${f} `);
      h.update(new Uint8Array(readFileSync(f)));
    } catch {
      return undefined; // source illisible : on ne peut rien garantir, donc pas de cache
    }
  }
  const slot: CacheSlot = { dir: cacheDir, file: join(cacheDir, `${h.digest('hex')}.json`) };
  try {
    const entry = JSON.parse(readFileSync(slot.file, 'utf8'));
    if (entry?.format === CACHE_FORMAT && entry.payload) {
      slot.hit = { payload: entry.payload as ProgramPayload, log: String(entry.log ?? '') };
    }
  } catch {
    /* entrée absente ou illisible : on recompile */
  }
  return slot;
}

/**
 * Range le résultat. Les entrées sont des fichiers créés par Kablix dans son
 * propre dossier de cache : les plus anciennes sont recyclées pour que le
 * dossier ne grossisse pas indéfiniment.
 */
function cacheStore(slot: CacheSlot, res: CompileResult): void {
  try {
    const body = JSON.stringify({ format: CACHE_FORMAT, payload: res.payload, log: res.log });
    if (body.length > CACHE_MAX_ENTRY_BYTES) return;
    mkdirSync(slot.dir, { recursive: true });
    writeFileSync(slot.file, body);
    const entries = readdirSync(slot.dir)
      .filter((n) => n.endsWith('.json'))
      .map((n) => join(slot.dir, n));
    if (entries.length <= CACHE_MAX_ENTRIES) return;
    const dated = entries
      .map((f) => ({ f, t: statSync(f).mtimeMs }))
      .sort((a, b) => a.t - b.t);
    for (const { f } of dated.slice(0, dated.length - CACHE_MAX_ENTRIES)) rmSync(f, { force: true });
  } catch {
    /* cache indisponible (disque plein, droits) : la compilation reste valable */
  }
}

// --- Compilation ------------------------------------------------------------

/**
 * Stratégie de compilation qui a marché la dernière fois, mémorisée pour la
 * session. Sans elle, une chaîne qui refuse la 1re option la repayait à CHAQUE
 * lancement — et, pire, alternait les options d'un essai à l'autre, ce qui
 * invalide le cache de build d'arduino-cli et impose une reconstruction
 * complète à chaque fois (mesuré : 5,5 s au lieu de 3,4 s sur le même sketch).
 */
let avrStrategyMemo = 0;

/**
 * Bibliothèques dont les délais se comptent en CYCLES D'HORLOGE : elles fabriquent
 * des attentes de quelques microsecondes en comptant les instructions exécutées.
 * Compilées SANS optimisation, ces boucles ne tombent plus juste et la
 * bibliothèque lit de travers — mesuré sur SoftwareSerial à 9600 bauds : un bit
 * perdu tous les six, un numéro de badge RFID illisible. Un sketch qui en inclut
 * une se compile donc comme dans l'IDE Arduino (-Os). La liste s'allonge quand un
 * nouveau cas est MESURÉ, jamais par précaution.
 */
const LIBS_CHRONOMETREES = ['SoftwareSerial.h', 'SendOnlySoftwareSerial.h'];

/**
 * Nom de la première bibliothèque chronométrée incluse par le sketch (ou par un
 * fichier voisin du même dossier), sinon null.
 */
function libChronometree(filePath: string): string | null {
  const dir = dirname(filePath);
  let sources: string[];
  try {
    sources = readdirSync(dir).filter((f) => SOURCE_EXTS.includes(extname(f).toLowerCase()));
  } catch {
    sources = [basename(filePath)];
  }
  for (const f of sources) {
    let texte: string;
    try {
      texte = readFileSync(join(dir, f), 'utf8');
    } catch {
      continue;
    }
    for (const lib of LIBS_CHRONOMETREES) {
      const motif = new RegExp(`^\\s*#\\s*include\\s*[<"]\\s*${lib.replace('.', '\\.')}`, 'im');
      if (motif.test(texte)) return lib;
    }
  }
  return null;
}

/**
 * Compile le fichier indiqué pour la carte choisie. `cacheDir` active le cache
 * disque : un croquis dont AUCUNE source n'a bougé n'est pas recompilé. Sans ce
 * dossier (bancs de vérification), la chaîne d'outils est toujours sollicitée.
 */
export async function compile(
  board: Board,
  filePath: string,
  extensionPath: string,
  toolPaths: ToolPaths = {},
  cacheDir?: string,
  options: { signal?: AbortSignal; delaiOutilMs?: number } = {}
): Promise<CompileResult> {
  if (options.signal?.aborted) throw new CompileCancelled();
  const slot = cacheDir ? cacheSlot(cacheDir, board, filePath, extensionPath) : undefined;
  if (slot?.hit) {
    return { payload: slot.hit.payload, log: `${slot.hit.log}\nSources inchangées : programme repris du cache.`.trim() };
  }
  const res = await contexteOutils.run({ signal: options.signal, delaiMs: options.delaiOutilMs }, () =>
    compileFresh(board, filePath, extensionPath, toolPaths)
  );
  // Arrêt demandé pendant une étape qui avale ses erreurs (infos de débogage…) :
  // le résultat ne sert plus, et surtout ne part pas en cache.
  if (options.signal?.aborted) throw new CompileCancelled();
  // Infos de débogage ratées (poste saturé) : surtout pas en cache, sinon chaque
  // lancement suivant reprendrait ce programme sans aucun point d'arrêt.
  // Idem outil introuvable (rapports 475be41f, 0ab00d7a) : il peut être trouvé
  // ou installé plus tard, le programme doit alors être relu avec ses infos.
  const debugRate =
    res.payload.format === 'avr-progmem' && (res.payload.debugNote === 'failed' || res.payload.debugNote === 'absent');
  if (slot && !debugRate) cacheStore(slot, res);
  return res;
}

/** Compilation réelle, sans cache. */
async function compileFresh(
  board: Board,
  filePath: string,
  extensionPath: string,
  toolPaths: ToolPaths
): Promise<CompileResult> {
  // Dossier de travail jeté à la sortie, réussite ou échec : chaque compilation
  // laissait le sien dans le dossier temporaire du système, pour toujours.
  const tmp = mkdtempSync(join(tmpdir(), 'kablix-'));
  try {
    return await compileDans(tmp, board, filePath, extensionPath, toolPaths);
  } finally {
    try {
      rmSync(tmp, { recursive: true, force: true });
    } catch {
      /* fichier encore tenu par un outil : tant pis, le système fera le ménage */
    }
  }
}

async function compileDans(
  tmp: string,
  board: Board,
  filePath: string,
  extensionPath: string,
  toolPaths: ToolPaths
): Promise<CompileResult> {
  const searchDir = toolPaths.searchDir;
  const log: string[] = [];

  if (isAvrBoard(board)) {
    const ext = extname(filePath).toLowerCase();
    const { fqbn, mmcu } = avrTarget(board);
    // Résolu ICI, à chaque compilation : le CLI a pu être installé (ou déplacé
    // par une mise à jour de l'extension sœur) depuis le démarrage de l'éditeur.
    const recherche = chercherArduinoCli(toolPaths);
    const arduinoCli = recherche.chemin;

    // Sketch Arduino complet (API Arduino) via arduino-cli. Un .c/.cpp « nu »
    // n'est PAS un sketch valide pour arduino-cli (il lui faut un .ino dans un
    // dossier de même nom) : ces fichiers passent par avr-gcc en bare-metal.
    const withArduinoCli = async (cli: string): Promise<CompileResult> => {
      const compileWith = (extra: string[]): Promise<string> =>
        run(cli, ['compile', '--fqbn', fqbn, ...extra, '--output-dir', tmp, filePath]);
      // Stratégies de compilation, de la plus fidèle au débogage à la plus sûre.
      // On retombe sur la suivante si une échoue → la compilation n'est JAMAIS
      // cassée par les options de débogage.
      //   1) -O0 -fno-lto à la COMPILATION uniquement : aucune optimisation ni
      //      LTO sur le code de l'élève → pas à pas fidèle, variables globales
      //      lisibles. Le lien garde -flto (il accepte les objets non-LTO).
      //   2) --optimize-for-debug : le cœur AVR passe en -Og (bon compromis).
      //   3) standard : -Os (peut sauter des lignes / masquer des variables).
      const attempts: Array<{ extra: string[]; note: string }> = [
        {
          extra: [
            '--build-property', 'compiler.c.extra_flags=-O0 -fno-lto -g3',
            '--build-property', 'compiler.cpp.extra_flags=-O0 -fno-lto -g3',
          ],
          note: '-O0 -fno-lto (débogage fidèle)',
        },
        { extra: ['--optimize-for-debug'], note: '--optimize-for-debug (-Og)' },
        { extra: [], note: 'standard (-Os)' },
      ];
      // Une bibliothèque qui compte les CYCLES ne supporte pas `-O0` : ce
      // sketch-là part directement du jeu standard (-Os), quitte à perdre en
      // fidélité de pas à pas — sans quoi la bibliothèque lit de travers.
      const chrono = libChronometree(filePath);
      if (chrono) {
        log.push(
          `${chrono} compte ses délais en cycles d'horloge : compilation optimisée (-Os). ` +
            'Le pas à pas y sera moins fidèle, mais les délais tombent juste.'
        );
      }
      // La stratégie retenue la dernière fois passe en tête (cache de build chaud).
      const order = (chrono ? [attempts.length - 1, ...attempts.keys()] : [avrStrategyMemo, ...attempts.keys()]).filter(
        (i, k, all) => i < attempts.length && all.indexOf(i) === k
      );
      let compiled = false;
      let lastOutput = '';
      let tried = 0;
      for (const i of order) {
        const a = attempts[i];
        tried++;
        try {
          await compileWith(a.extra);
          log.push(`Compilation arduino-cli (${fqbn}) : ${a.note}.`);
          // Le repli forcé d'un sketch chronométré ne vaut que pour LUI : le
          // mémoriser ferait perdre le pas à pas fidèle à tous les suivants.
          if (!chrono) avrStrategyMemo = i;
          compiled = true;
          break;
        } catch (err) {
          // Arrêt (■) ou outil bloqué : réessayer avec d'autres options triplerait
          // l'attente pour rien.
          if (err instanceof CompileCancelled || err instanceof OutilBloque) throw err;
          lastOutput = err instanceof ToolError ? err.output : (err as Error).message;
          log.push(`Échec compilation (${a.note}) : ${firstErrorLine(lastOutput) ?? lastOutput.split('\n')[0]}`);
          // Le compilateur a parlé : c'est le CODE qui est faux, pas l'option.
          // Réessayer les autres jeux d'options ne ferait que tripler l'attente
          // pour aboutir au même refus (mesuré : 4,6 s au lieu de 1,4 s) — et
          // brouillerait le diagnostic affiché.
          if (isSourceError(lastOutput)) break;
        }
      }
      if (!compiled) {
        throw new CompileFailed(
          firstErrorLine(lastOutput) ?? 'Échec de la compilation arduino-cli.',
          lastOutput,
          tried
        );
      }
      const hex = readFileSync(join(tmp, `${basename(filePath)}.hex`), 'utf8');
      // L'ELF (compilé avec -g par la plateforme AVR) livre les infos de débogage.
      const { debug, note } = await extractAvrDebug(join(tmp, `${basename(filePath)}.elf`), filePath, log, cli, searchDir);
      return {
        payload: { board: 'uno', format: 'avr-progmem', bytes: hexToProgmem(hex), debug, debugNote: note },
        log: log.join('\n'),
      };
    };

    if (ext === '.ino') {
      if (arduinoCli) return withArduinoCli(arduinoCli);
      throw new CliIntrouvable(
        "arduino-cli est introuvable pour compiler un sketch .ino. Installez « arduino-cli » " +
          "ou indiquez son chemin complet dans le réglage « kablix.arduinoCliPath ». " +
          "Après installation, lancez « Kablix : redétecter arduino-cli » (pas besoin de redémarrer).\n" +
          diagnosticCliIntrouvable(recherche)
      );
    }

    // .c / .cpp : bare-metal avr-libc (avr-gcc / avr-g++).
    const isCpp = ['.cpp', '.cc', '.cxx'].includes(ext);
    const avrCompiler = resolveTool(isCpp ? 'avr-g++' : 'avr-gcc', { searchDir });
    if (avrCompiler) {
      log.push(`Compilation via avr-gcc (${mmcu}, bare-metal avr-libc, -O0)…`);
      const objcopy = resolveTool('avr-objcopy', { searchDir }) ?? 'avr-objcopy';
      const elf = join(tmp, 'out.elf');
      const hex = join(tmp, 'out.hex');
      // -O0 -g3 : débogage fidèle (lignes + variables non optimisées).
      await runSource(avrCompiler, [`-mmcu=${mmcu}`, '-O0', '-g3', '-DF_CPU=16000000UL', '-o', elf, filePath]);
      await run(objcopy, ['-O', 'ihex', '-R', '.eeprom', elf, hex]);
      const { debug, note } = await extractAvrDebug(elf, filePath, log, arduinoCli, searchDir);
      return {
        payload: {
          board: 'uno',
          format: 'avr-progmem',
          bytes: hexToProgmem(readFileSync(hex, 'utf8')),
          debug,
          debugNote: note,
        },
        log: log.join('\n'),
      };
    }
    // Repli : un .cpp peut être un sketch Arduino → arduino-cli s'il est présent.
    if (isCpp && arduinoCli) return withArduinoCli(arduinoCli);

    throw new Error(
      "Aucune toolchain AVR trouvée pour ce fichier. Pour un sketch Arduino, ouvrez/sélectionnez un fichier .ino " +
        "et installez « arduino-cli » (réglage « kablix.arduinoCliPath » si déjà installé mais introuvable). " +
        "Pour du C bare-metal, installez « avr-gcc » (ou indiquez « kablix.toolchainPath »).\n" +
        diagnosticCliIntrouvable(recherche)
    );
  }

  // Pico 2 / Pico 2 W : MicroPython seulement pour l'instant. Le bare-metal
  // RP2350 demande un autre cœur (-mcpu=cortex-m33), un autre script d'édition
  // de liens et le démarrage vectorisé du bootrom — rien de tout ça n'est écrit
  // ni testé, mieux vaut le dire que produire un binaire qui ne démarre pas.
  if (board === 'pico2' || board === 'pico2w') {
    throw new Error(
      "Le C bare-metal n'est pas encore pris en charge sur Pico 2 / Pico 2 W. " +
        'Utilisez un fichier MicroPython (.py), ou choisissez une carte Pico / Pico W ' +
        'pour compiler du C.'
    );
  }

  // Famille RP2040 (Pico / Pico W) : bare-metal exécuté en RAM (cohérent rp2040js).
  const isCpp = ['.cpp', '.cc'].includes(extname(filePath).toLowerCase());
  const armCompiler = resolveTool(isCpp ? 'arm-none-eabi-g++' : 'arm-none-eabi-gcc', { searchDir });
  if (!armCompiler) {
    throw new Error(
      "Toolchain ARM introuvable. Installez « arm-none-eabi-gcc » (paquet gcc-arm-none-eabi), " +
        "ou indiquez le dossier de la toolchain dans le réglage « kablix.toolchainPath », " +
        "puis redémarrez VS Code."
    );
  }
  log.push('Compilation via arm-none-eabi-gcc (RP2040, bare-metal RAM)…');
  const objcopy = resolveTool('arm-none-eabi-objcopy', { searchDir }) ?? 'arm-none-eabi-objcopy';
  const ld = join(extensionPath, 'firmware', 'pico', 'rp2040_ram.ld');
  const elf = join(tmp, 'out.elf');
  const bin = join(tmp, 'out.bin');
  await runSource(armCompiler, [
    // RP2040 bare-metal en RAM : on garde -Os (pas de débogage DWARF côté Pico,
    // et -nostdlib + -O0 risquerait des appels manquants à memcpy/memset).
    '-mcpu=cortex-m0plus', '-mthumb', '-Os', '-ffreestanding',
    '-nostdlib', '-nostartfiles', '-Wl,--build-id=none',
    '-T', ld, '-o', elf, filePath,
  ]);
  await run(objcopy, ['-O', 'binary', elf, bin]);
  return {
    // Le payload ne porte que la FAMILLE ('pico' = RP2040) ; Pico et Pico W
    // partagent le même cœur et le même binaire bare-metal.
    payload: { board: 'pico', format: 'rp2040-ram', b64: toB64(new Uint8Array(readFileSync(bin))) },
    log: log.join('\n'),
  };
}
