// Icône Kablix : RÉVÉLER l'atelier .projix déjà ouvert au lieu d'empiler un
// « nouveau projet » (src/openproject.ts).
//
// Défaut signalé par Frank : « si je change de dossier, il ouvre un nouveau
// kablix dans un nouveau panneau ; je veux le même panneau s'il en existe un
// d'ouvert ». Cause : après un rechargement de fenêtre, VS Code restaure bien
// l'onglet .projix, mais un éditeur PERSONNALISÉ n'est résolu que lorsqu'il
// devient visible — `SimulatorPanel.active()` renvoie donc `undefined` alors
// qu'un atelier est là, replié dans un autre groupe. L'icône ouvrait un second
// atelier à côté du premier.
//
// Le vrai module est bundlé avec un faux `vscode` (mêmes classes `TabInput*`,
// donc le même `instanceof` que dans VS Code) : on vérifie les commandes
// RÉELLEMENT émises, pas une réécriture.
//
// Usage : node scripts/verify-reveal.mjs
import esbuild from 'esbuild';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-reveal-'));

// --- Faux module `vscode` ----------------------------------------------------
// Piloté par globalThis.__vs (groupes d'onglets, groupe actif, commandes émises).
// `TabInputCustom` / `TabInputText` / `TabInputNotebook` sont de VRAIES classes,
// comme dans l'API : le module testé les distingue par `instanceof`.
const STUB = `
export class TabInputCustom { constructor(uri, viewType) { this.uri = uri; this.viewType = viewType; } }
export class TabInputText { constructor(uri) { this.uri = uri; } }
export class TabInputNotebook { constructor(uri, notebookType) { this.uri = uri; this.notebookType = notebookType; } }
export const ViewColumn = { One: 1, Two: 2 };
export const l10n = { t: (s, ...a) => s.replace(/\\{(\\d+)\\}/g, (_m, i) => a[i]) };
export const Uri = { parse: (s) => ({ scheme: s.split(':')[0], path: s.slice(s.indexOf(':') + 1), toString: () => s }) };
Uri.joinPath = (u, n) => Uri.parse(String(u) + '/' + n);
export const FileType = { File: 1, Directory: 2 };
export class CancellationTokenSource { constructor() { this.token = {}; } cancel() { globalThis.__vs.cancelled = true; } dispose() {} }
export const workspace = {
  get workspaceFolders() { return globalThis.__vs.folder ? [{ uri: Uri.parse(globalThis.__vs.folder) }] : undefined; },
  fs: { readDirectory: async () => {
    if (globalThis.__vs.root === 'illisible') throw new Error('lecteur absent');
    return globalThis.__vs.root ?? [];
  } },
  findFiles: async () => {
    globalThis.__vs.searched = true;
    if (globalThis.__vs.slow) return new Promise(() => {});
    return (globalThis.__vs.deep ?? []).map((p) => Uri.parse(globalThis.__vs.folder + '/' + p));
  },
  asRelativePath: (u) => String(u).slice(globalThis.__vs.folder.length + 1),
};
export const window = {
  showQuickPick: async (items) => {
    globalThis.__vs.picks.push(items);
    return globalThis.__vs.pick?.(items);
  },
  get tabGroups() {
    return {
      all: globalThis.__vs.groups,
      activeTabGroup: globalThis.__vs.groups.find((g) => g.isActive),
      close: async (tab, preserveFocus) => {
        globalThis.__vs.closed.push({ tab, preserveFocus });
        return true;
      },
    };
  },
  setStatusBarMessage: (m) => globalThis.__vs.status.push(m),
  showErrorMessage: (m) => globalThis.__vs.errors.push(m),
  showWarningMessage: async (m, ...items) => {
    globalThis.__vs.warnings.push({ m, items });
    return globalThis.__vs.warnAnswer;
  },
};
export const commands = {
  executeCommand: async (name, ...args) => {
    globalThis.__vs.calls.push({ name, args });
    if (globalThis.__vs.failing.includes(name)) throw new Error('échec simulé : ' + name);
    // Fichier disparu du disque : seule l'ouverture de CETTE uri échoue.
    if (globalThis.__vs.failingUri && String(args[0]) === globalThis.__vs.failingUri) {
      throw new Error('fichier introuvable : ' + args[0]);
    }
    if (name === 'vscode.getEditorLayout') return globalThis.__vs.layout;
    // VS Code résout l'onglet ouvert (resolveCustomEditor) — sauf onglet fantôme.
    if (name === 'vscode.openWith') globalThis.__vs.onOpen?.(args[0]);
    return undefined;
  },
};
// Les classes sont publiées sur globalThis : le stub est INLINÉ dans le bundle,
// donc l'importer à part depuis le test donnerait des classes JUMELLES et tous
// les \`instanceof\` du module testé échoueraient.
globalThis.__vscodeStub = { TabInputCustom, TabInputText, TabInputNotebook };
`;
writeFileSync(join(tmp, 'vscode-stub.mjs'), STUB);

const stubPlugin = {
  name: 'vscode-stub',
  setup(build) {
    build.onResolve({ filter: /^vscode$/ }, () => ({ path: join(tmp, 'vscode-stub.mjs') }));
  },
};
const out = join(tmp, 'openproject.mjs');
await esbuild.build({
  entryPoints: [join(ROOT, 'src', 'openproject.ts')],
  outfile: out,
  bundle: true,
  platform: 'node',
  format: 'esm',
  plugins: [stubPlugin],
  logLevel: 'silent',
});
const O = await import(pathToFileURL(out).href);
const V = globalThis.__vscodeStub;

// --- Bancs -------------------------------------------------------------------
const checks = [];
const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });

/** Contexte d'extension minimal : un globalState en mémoire. */
const makeContext = (state = {}) => ({
  globalState: {
    get: (k, d) => (k in state ? state[k] : d),
    update: async (k, v) => {
      state[k] = v;
    },
  },
  _state: state,
});

const projixTab = (uri) => ({ input: new V.TabInputCustom(uri, 'kablix.projix') });
const textTab = (uri) => ({ input: new V.TabInputText(uri) });
const otherCustomTab = (uri) => ({ input: new V.TabInputCustom(uri, 'imagePreview.previewEditor') });
const notebookTab = (uri) => ({ input: new V.TabInputNotebook(uri, 'jupyter-notebook') });

/**
 * Monde à N groupes. `spec` : tableau d'objets { tabs, active, isActive } où
 * `active` est l'index de l'onglet au premier plan du groupe.
 */
function setWorld(spec, { failing = [], failingUri, ghost = false } = {}) {
  const groups = spec.map((g, i) => {
    const group = { viewColumn: i + 1, tabs: g.tabs, isActive: !!g.isActive };
    group.activeTab = g.tabs[g.active ?? 0];
    for (const t of g.tabs) t.group = group;
    return group;
  });
  // Par défaut VS Code résout l'onglet ouvert ; `ghost` : il ne le résout jamais
  // (hôte d'extensions redémarré sous un .projix ouvert, rapport 3a526ef1).
  const onOpen = ghost ? undefined : (uri) => O.noteProjixResolved?.(uri);
  globalThis.__vs = { groups, calls: [], status: [], errors: [], warnings: [], picks: [], failing, failingUri, onOpen, closed: [] };
}

/** Appels `vscode.openWith` émis depuis la remise à zéro du monde. */
const openings = () =>
  globalThis.__vs.calls
    .filter((c) => c.name === 'vscode.openWith')
    .map((c) => ({ uri: String(c.args[0]), viewType: c.args[1], column: c.args[2] }));

// 1. Aucun atelier ouvert → nouveau projet (comportement historique préservé).
setWorld([{ tabs: [textTab('main.py')], isActive: true }]);
await O.openOrRevealProjix(makeContext({ 'kablix.layout.kablixSide': 'right' }));
let opened = openings();
ok(
  'aucun .projix ouvert → un « nouveau projet » untitled est créé',
  opened.length === 1 && opened[0].uri.startsWith('untitled:') && opened[0].viewType === 'kablix.projix',
  JSON.stringify(opened)
);
ok('nouveau projet : posé dans la colonne Kablix mémorisée (droite → 2)', opened[0]?.column === 2, opened[0]?.column);

setWorld([{ tabs: [textTab('main.py')], isActive: true }]);
await O.openOrRevealProjix(makeContext({ 'kablix.layout.kablixSide': 'left' }));
ok('nouveau projet : côté gauche mémorisé → colonne 1', openings()[0]?.column === 1, openings()[0]?.column);

// 2. RÉGRESSION (changement de dossier) : l'onglet .projix est restauré dans un
//    autre groupe et n'est PAS au premier plan. Aucune session vivante — c'est
//    exactement le cas où l'icône empilait un second atelier.
setWorld([
  { tabs: [textTab('main.py')], isActive: true },
  { tabs: [textTab('notes.md'), projixTab('projet.projix')], active: 0 },
]);
await O.openOrRevealProjix(makeContext({ 'kablix.layout.kablixSide': 'right' }));
opened = openings();
ok(
  'atelier restauré dans un autre groupe → il est RÉVÉLÉ (aucun nouveau projet)',
  opened.length === 1 && opened[0].uri === 'projet.projix',
  JSON.stringify(opened)
);
ok(
  'atelier révélé : dans SA colonne (celle de son groupe), pas la colonne mémorisée',
  opened[0]?.column === 2,
  opened[0]?.column
);
ok('atelier révélé : rouvert dans le MÊME viewType (sinon VS Code ouvrirait un éditeur différent)',
  opened[0]?.viewType === 'kablix.projix', opened[0]?.viewType);
ok('atelier révélé : aucun untitled créé au passage',
  opened.every((o) => !o.uri.startsWith('untitled:')), JSON.stringify(opened));

// 3. Un « nouveau projet » jamais enregistré est un atelier comme un autre : il
//    est révélé, pas doublé par un second untitled.
setWorld([{ tabs: [projixTab('untitled:Nouveau projet.projix')], isActive: true }]);
await O.openOrRevealProjix(makeContext());
opened = openings();
ok(
  'atelier untitled restauré → révélé, pas un second « nouveau projet »',
  opened.length === 1 && opened[0].uri === 'untitled:Nouveau projet.projix',
  JSON.stringify(opened)
);

// 4. Priorités de choix.
setWorld([
  { tabs: [projixTab('gauche.projix')], isActive: false },
  { tabs: [projixTab('droite.projix')], isActive: true },
]);
ok(
  'priorité : l’atelier du groupe ACTIF l’emporte',
  O.findOpenProjixTab()?.input.uri === 'droite.projix',
  O.findOpenProjixTab()?.input.uri
);

setWorld([
  { tabs: [textTab('main.py')], isActive: true },
  { tabs: [textTab('notes.md'), projixTab('caché.projix')], active: 0 },
  { tabs: [projixTab('devant.projix')], active: 0 },
]);
ok(
  'priorité : un atelier au PREMIER PLAN de son groupe passe devant un atelier en arrière-plan',
  O.findOpenProjixTab()?.input.uri === 'devant.projix',
  O.findOpenProjixTab()?.input.uri
);

setWorld([
  { tabs: [textTab('main.py')], isActive: true },
  { tabs: [textTab('notes.md'), projixTab('seul.projix')], active: 0 },
]);
ok(
  'priorité : aucun atelier au premier plan → le premier trouvé, même en arrière-plan',
  O.findOpenProjixTab()?.input.uri === 'seul.projix',
  O.findOpenProjixTab()?.input.uri
);

// 5. Onglets étrangers : jamais pris pour un atelier.
setWorld([
  { tabs: [textTab('x.projix'), otherCustomTab('photo.png'), notebookTab('essai.ipynb')], isActive: true },
]);
ok(
  'un fichier texte nommé .projix n’est pas un atelier (l’éditeur personnalisé seul compte)',
  O.findOpenProjixTab() === undefined
);
ok('un autre éditeur personnalisé (aperçu d’image) n’est pas un atelier', O.findOpenProjixTab() === undefined);
await O.openOrRevealProjix(makeContext({ 'kablix.layout.kablixSide': 'right' }));
ok(
  'onglets étrangers seuls → on retombe bien sur un nouveau projet',
  openings().length === 1 && openings()[0].uri.startsWith('untitled:'),
  JSON.stringify(openings())
);

// 6. Aucun groupe du tout (fenêtre vide) : pas d'exception.
setWorld([]);
ok('fenêtre sans aucun groupe → aucun atelier trouvé, pas d’exception', O.findOpenProjixTab() === undefined);
await O.openOrRevealProjix(makeContext());
ok('fenêtre sans aucun groupe → un nouveau projet est ouvert', openings().length === 1);

// 7. Chaque « nouveau projet » a une URI DISTINCTE (même URI ⇒ VS Code se
//    contenterait de révéler l'onglet déjà ouvert).
setWorld([{ tabs: [textTab('main.py')], isActive: true }]);
const ctx = makeContext();
await O.openNewProjix(ctx);
await O.openNewProjix(ctx);
await O.openNewProjix(ctx);
const uris = openings().map((o) => o.uri);
ok('nouveaux projets : trois URI untitled distinctes', new Set(uris).size === 3, uris.join(' · '));

// 8. ROBUSTESSE : l'onglet restauré pointe un fichier disparu → on ne laisse pas
//    l'icône sans effet (l'appelant fait `void`, un rejet passerait inaperçu).
setWorld([{ tabs: [projixTab('disparu.projix')], isActive: true }], {
  failingUri: 'disparu.projix',
});
let rejected = false;
await O.openOrRevealProjix(makeContext()).catch(() => {
  rejected = true;
});
ok('robustesse : openOrRevealProjix ne rejette pas si l’ouverture échoue', !rejected);
ok(
  'robustesse : fichier disparu → repli sur un nouveau projet',
  openings().length === 2 && openings()[1].uri.startsWith('untitled:'),
  JSON.stringify(openings())
);

// 8 bis. ONGLET FANTÔME (rapport 3a526ef1) : VS Code a redémarré l'hôte
//    d'extensions sous un .projix ouvert ; l'onglet ne se résout plus, openWith
//    ne fait rien. L'icône doit le fermer puis le rouvrir.
const logs = [];
const log = (m) => logs.push(m);
setWorld([{ tabs: [projixTab('fantome.projix')], isActive: true }], { ghost: true });
await O.openOrRevealProjix(makeContext(), { log, resolveWaitMs: 30 });
ok(
  'onglet fantôme : fermé',
  globalThis.__vs.closed.length === 1 && globalThis.__vs.closed[0].tab.input.uri === 'fantome.projix',
  JSON.stringify(globalThis.__vs.closed.map((c) => c.tab.input.uri))
);
ok(
  'onglet fantôme : rouvert dans sa colonne, même uri, même viewType, sans nouveau projet',
  openings().length === 2 &&
    openings().every((o) => o.uri === 'fantome.projix' && o.viewType === 'kablix.projix' && o.column === 1),
  JSON.stringify(openings())
);
ok('onglet fantôme : la trace le dit', logs.some((m) => /fantôme/.test(m)), logs.join(' | '));

// Fantôme MODIFIÉ (●) : on ne le ferme pas (question « enregistrer ? » sur un
// document que l'extension ne voit pas).
logs.length = 0;
const dirtyGhost = { ...projixTab('fantome-modifie.projix'), label: 'Spot.projix', isDirty: true };
setWorld([{ tabs: [dirtyGhost], isActive: true }], { ghost: true });
await O.openOrRevealProjix(makeContext(), { log, resolveWaitMs: 30 });
ok(
  'onglet fantôme modifié : ni fermé ni doublé',
  globalThis.__vs.closed.length === 0 && openings().length === 1,
  JSON.stringify(openings())
);
// Rapport 2fc7af18 : la page orpheline restait modifiable, ▶ bloqué à vie. On
// avertit, et le bouton recharge la fenêtre.
const flush = () => new Promise((r) => setTimeout(r, 10));
await flush();
ok(
  'onglet fantôme modifié : l’utilisateur est averti, avec le nom de l’atelier et un bouton de rechargement',
  globalThis.__vs.warnings.length === 1 &&
    /Spot\.projix/.test(globalThis.__vs.warnings[0].m) &&
    globalThis.__vs.warnings[0].items.includes('Reload Window'),
  JSON.stringify(globalThis.__vs.warnings)
);
ok(
  'onglet fantôme modifié : sans clic sur le bouton, aucun rechargement',
  !globalThis.__vs.calls.some((c) => c.name === 'workbench.action.reloadWindow')
);
logs.length = 0;
setWorld([{ tabs: [{ ...dirtyGhost }], isActive: true }], { ghost: true });
globalThis.__vs.warnAnswer = 'Reload Window';
await O.openOrRevealProjix(makeContext(), { log, resolveWaitMs: 30 });
await flush();
ok(
  'onglet fantôme modifié : le bouton recharge la fenêtre',
  globalThis.__vs.calls.some((c) => c.name === 'workbench.action.reloadWindow'),
  JSON.stringify(globalThis.__vs.calls.map((c) => c.name))
);
ok('onglet fantôme modifié : la trace dit « averti »', logs.some((m) => /averti/.test(m)), logs.join(' | '));

// Au DÉMARRAGE (activation) : un .projix visible jamais résolu est traité sans
// attendre un clic sur l'icône.
logs.length = 0;
setWorld([{ tabs: [projixTab('demarrage.projix')], isActive: true }], { ghost: true });
await O.checkOrphanProjixAtStartup?.({ log, waitMs: 30 });
ok(
  'démarrage : fantôme visible non modifié → fermé puis rouvert',
  globalThis.__vs.closed.length === 1 && openings().length === 1 && openings()[0].uri === 'demarrage.projix',
  JSON.stringify(openings())
);
setWorld([{ tabs: [{ ...projixTab('demarrage-modifie.projix'), label: 'Spot.projix', isDirty: true }], isActive: true }], {
  ghost: true,
});
await O.checkOrphanProjixAtStartup?.({ log, waitMs: 30 });
await flush();
ok(
  'démarrage : fantôme visible modifié → averti, ni fermé ni rouvert',
  globalThis.__vs.warnings.length === 1 && globalThis.__vs.closed.length === 0 && openings().length === 0,
  JSON.stringify(globalThis.__vs.warnings)
);
// Onglet sain qui se résout PENDANT l'attente : rien à faire.
setWorld([{ tabs: [projixTab('lent.projix')], isActive: true }], { ghost: true });
setTimeout(() => O.noteProjixResolved('lent.projix'), 10);
await O.checkOrphanProjixAtStartup?.({ log, waitMs: 200 });
ok(
  'démarrage : onglet résolu pendant l’attente → ni fermé ni signalé',
  globalThis.__vs.closed.length === 0 && globalThis.__vs.warnings.length === 0
);
// Onglet .projix en arrière-plan : VS Code ne le résout qu'à l'affichage, ce
// n'est pas un fantôme.
setWorld([{ tabs: [textTab('main.ino'), projixTab('cache.projix')], active: 0, isActive: true }], { ghost: true });
await O.checkOrphanProjixAtStartup?.({ log, waitMs: 30 });
ok(
  'démarrage : .projix en arrière-plan ignoré',
  globalThis.__vs.closed.length === 0 && globalThis.__vs.warnings.length === 0
);

// Onglet sain : jamais fermé.
setWorld([{ tabs: [projixTab('sain.projix')], isActive: true }]);
await O.openOrRevealProjix(makeContext(), { log, resolveWaitMs: 30 });
ok('onglet sain : révélé sans être fermé', globalThis.__vs.closed.length === 0 && openings().length === 1);

// Onglet déjà résolu puis fermé : sa trace est effacée (sinon un onglet
// homonyme rouvert plus tard passerait pour sain sans l'être).
O.noteProjixDisposed?.('sain.projix');
setWorld([{ tabs: [projixTab('sain.projix')], isActive: true }], { ghost: true });
await O.openOrRevealProjix(makeContext(), { log, resolveWaitMs: 30 });
ok('onglet fermé puis fantôme : traité comme fantôme', globalThis.__vs.closed.length === 1);

// 8 ter. AUCUN ATELIER OUVERT : le projet du dossier plutôt qu'un projet vide
//    (rapport a24cb102, choix de Frank du 16/12/2026).
const dossier = async (monde, options = {}) => {
  setWorld([{ tabs: [textTab('main.ino')], isActive: true }], monde.echec ? { failingUri: monde.echec } : {});
  Object.assign(globalThis.__vs, { folder: 'file:/proj' }, monde);
  return O.openOrRevealProjix(makeContext(), { log, ...options });
};
let rendu = await dossier({ root: [['Spot.projix', 1], ['Spot.ino', 1], ['vieux.projix', 2]], deep: ['sous/autre.projix'] });
ok(
  'dossier : un seul .projix à la racine → ouvert sans question, colonne Kablix',
  rendu === true && openings().length === 1 && openings()[0].uri === 'file:/proj/Spot.projix' &&
    openings()[0].viewType === 'kablix.projix' && openings()[0].column === 2 && globalThis.__vs.picks.length === 0,
  JSON.stringify(openings())
);
ok('dossier : projet à la racine → sous-dossiers non parcourus', !globalThis.__vs.searched);
await dossier({ root: [['a', 2]], deep: ['a/seul.projix'] });
ok('dossier : rien à la racine, un seul en sous-dossier → ouvert', openings()[0]?.uri === 'file:/proj/a/seul.projix', JSON.stringify(openings()));
await dossier({ deep: ['tp10/x.projix', 'tp2/y.projix'], pick: (items) => items[0] });
ok(
  'dossier : plusieurs → liste triée (tp2 avant tp10), « Nouveau projet » en dernier',
  globalThis.__vs.picks[0]?.map((i) => i.description + '|' + i.label).join(' ') === 'tp2|y.projix tp10|x.projix undefined|$(add) New project',
  JSON.stringify(globalThis.__vs.picks)
);
ok('dossier : le projet choisi est ouvert', openings().length === 1 && openings()[0].uri === 'file:/proj/tp2/y.projix', JSON.stringify(openings()));
await dossier({ deep: ['a.projix', 'b.projix'], pick: (items) => items.at(-1) });
ok('dossier : « Nouveau projet » choisi → projet vide', openings().length === 1 && openings()[0].uri.startsWith('untitled:'));
rendu = await dossier({ deep: ['a.projix', 'b.projix'] });
ok('dossier : liste refermée → rien ouvert, et l’appelant le sait', rendu === false && openings().length === 0);
await dossier({});
ok('dossier : aucun .projix → projet vide', openings().length === 1 && openings()[0].uri.startsWith('untitled:'));
await dossier({ root: 'illisible' });
ok('dossier : illisible → projet vide, sans exception', openings().length === 1 && openings()[0].uri.startsWith('untitled:'));
await dossier({ slow: true }, { searchWaitMs: 20 });
ok('dossier : recherche trop longue → annulée, projet vide', globalThis.__vs.cancelled && openings()[0]?.uri.startsWith('untitled:'));
await dossier({ root: [['casse.projix', 1]], echec: 'file:/proj/casse.projix' });
ok('dossier : .projix impossible à ouvrir → projet vide', openings().length === 2 && openings()[1].uri.startsWith('untitled:'));

// 9. Garde-fous de source : le câblage réel de l'icône Kablix.
const extSrc = readFileSync(join(ROOT, 'src', 'extension.ts'), 'utf8');
// Ce que fait l'icône de la barre d'activité, isolé du reste du fichier :
// `openWorkshop` l'ouvre, `registerProjixEditor` le suit. La tranche couvre les
// DEUX chemins qui y mènent — l'événement de visibilité et, depuis l'activation
// paresseuse, le rattrapage « volet déjà visible quand `activate()` tourne ».
const handler = extSrc.slice(
  extSrc.indexOf('const openWorkshop'),
  extSrc.indexOf('registerProjixEditor(context)')
);
ok(
  'extension.ts : sans session vivante, l’icône passe par openOrRevealProjix',
  /openOrRevealProjix\(context\b/.test(handler)
);
ok(
  'extension.ts : liste refermée sans choix → pas de disposition, volet replié',
  /if \(ouvert\) relayout\(120\);[\s\S]{0,250}?closeSidebar/.test(handler)
);
ok(
  'projix-editor.ts : resolveCustomEditor note l’onglet vivant, et sa fermeture',
  /async resolveCustomEditor\([\s\S]{0,400}?noteProjixResolved\(document\.uri\)[\s\S]{0,200}?noteProjixDisposed\(document\.uri\)/.test(
    readFileSync(join(ROOT, 'src', 'projix-editor.ts'), 'utf8')
  )
);
ok(
  'extension.ts : les ateliers fantômes sont cherchés dès l’activation',
  /registerProjixEditor\(context\);[\s\S]{0,300}?checkOrphanProjixAtStartup\(/.test(extSrc)
);
ok(
  'extension.ts : l’icône n’appelle plus openNewProjix directement (source du doublon)',
  handler.length > 100 && !/openNewProjix\(/.test(handler),
  `${handler.length} caractères`
);
ok(
  'extension.ts : une session vivante est toujours révélée telle quelle',
  /const active = SimulatorPanel\.active\(\);[\s\S]{0,400}?active\??\.reveal\(\)/.test(handler)
);
// reveal() sur un onglet disparu : faux au lieu de « Webview is disposed », et
// l'icône retombe alors sur l'ouverture d'un atelier (build 320).
ok(
  'extension.ts : une session dont l’onglet a disparu retombe sur l’ouverture',
  /if \(active\?\.reveal\(\)\)[\s\S]{0,200}?return;[\s\S]{0,600}?openOrRevealProjix\(/.test(handler)
);
ok(
  'panel.ts : reveal() rend faux au lieu de lever sur un onglet fermé',
  /public reveal\(\): boolean \{[\s\S]{0,120}?try \{[\s\S]{0,80}?return true;[\s\S]{0,40}?catch/.test(
    readFileSync(join(ROOT, 'src', 'panel.ts'), 'utf8')
  )
);

// 10. Le type d'éditeur a UNE seule source : un littéral en double se
//     désynchroniserait sans que rien ne le signale.
const editorSrc = readFileSync(join(ROOT, 'src', 'projix-editor.ts'), 'utf8');
const manifest = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
ok(
  'projix-editor.ts : viewType repris de PROJIX_VIEW_TYPE (plus de littéral en double)',
  /viewType = PROJIX_VIEW_TYPE;/.test(editorSrc) && !/viewType = 'kablix\.projix'/.test(editorSrc)
);
ok(
  'package.json : l’éditeur personnalisé déclaré porte bien ce viewType',
  (manifest.contributes?.customEditors ?? []).some((e) => e.viewType === O.PROJIX_VIEW_TYPE),
  O.PROJIX_VIEW_TYPE
);

// Trace des onglets (journal des actions) : genre et état, jamais le nom.
{
  const adresse = (chemin) => ({ scheme: 'file', path: chemin, toString: () => `file://${chemin}` });
  const atelier = projixTab(adresse('/home/jeanne/secret.projix'));
  const code = textTab(adresse('/home/jeanne/main.py'));
  atelier.isActive = true;
  code.isDirty = true;
  setWorld([{ tabs: [atelier], isActive: true }, { tabs: [code, { input: undefined }] }]);
  const avant = O.resumeOnglets();
  ok('resumeOnglets : zones, extensions, états', avant === 'zone 1 [.projix* (non résolu)] zone 2 [.py●, autre]', avant);
  ok('resumeOnglets : aucun nom de fichier ni de dossier', !/jeanne|secret|main/.test(avant), avant);
  O.noteProjixResolved(atelier.input.uri);
  ok('resumeOnglets : atelier connu de l’hôte', O.resumeOnglets().startsWith('zone 1 [.projix*]'), O.resumeOnglets());
}

// 11. Activation paresseuse : l'extension ne doit plus s'allumer dans les fenêtres
//     qui ne s'en servent pas, et le clic sur l'icône doit quand même ouvrir
//     l'atelier DU PREMIER COUP.
ok(
  'package.json : plus d’onStartupFinished (l’extension ne s’allume plus à chaque fenêtre)',
  !(manifest.activationEvents ?? []).includes('onStartupFinished'),
  JSON.stringify(manifest.activationEvents ?? [])
);
// Les trois portes qui doivent rester déclarées, sans quoi plus RIEN n'active
// l'extension : les commandes, la vue de la barre d'activité, l'éditeur .projix.
ok(
  'package.json : les trois points d’activation implicites sont déclarés',
  (manifest.contributes?.commands ?? []).length > 0 &&
    (manifest.contributes?.views?.kablix ?? []).some((v) => v.id === 'kablix.home') &&
    (manifest.contributes?.customEditors ?? []).length > 0
);
ok(
  'extension.ts : le volet déjà visible à l’activation ouvre l’atelier (1er clic sur l’icône)',
  /if \(homeView\.visible\) openWorkshop\(/.test(extSrc)
);
// Le garde-fou anti-parasite ne peut plus se caler sur `activate()` : en activation
// paresseuse, il tomberait sur le clic au lieu de la restauration de session.
ok(
  'extension.ts : le garde-fou de démarrage se cale sur l’âge du processus, pas sur activate()',
  /process\.uptime\(\)/.test(extSrc) && /STARTUP_GRACE_MS/.test(extSrc)
);
ok(
  'extension.ts : une seule ouverture si les deux chemins tombent ensemble',
  /lastOpen/.test(handler)
);

// --- Rapport -----------------------------------------------------------------
let failed = 0;
for (const c of checks) {
  if (!c.ok) failed++;
  console.log(`${c.ok ? '✅' : '❌'} ${c.name}${c.ok || !c.detail ? '' : ` — ${c.detail}`}`);
}
console.log(`\n${checks.length - failed}/${checks.length} contrôles OK`);
process.exit(failed ? 1 : 0);
