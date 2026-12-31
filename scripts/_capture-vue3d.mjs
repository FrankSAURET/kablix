// Capture de la vue 3D d'un projet `.projix` → image `.webp` (point 1.14 du
// todo, demande de Frank en recette A7.1 : « mets une image webp de
// l'attendu »).
//
// Rend la VRAIE vue (`src/webview/vue3d.mts`, three.js, cube de navigation,
// styles de `media/styles.css`, libellés français) dans Chrome sans fenêtre
// (WebGL logiciel, comme `verify-vue3d.mjs`), puis capture le panneau par
// CDP `Page.captureScreenshot` au format WebP (encodeur de Chrome, aucun outil
// externe).
//
// Volumes : `system.json` + `system/` du projet ; paquets `.kompix` cherchés
// dans `components/meca/` de Kompix Editor (KOMPIX_EDITOR pour l'indiquer),
// comme les bancs, puis dans `media/paquets3d/`. Propriétés de la feuille
// (`diagram.json`) appliquées, comme dans Kablix. Un projet sans paquet (montage STEP) n'en a pas besoin.
//
// Usage :
//   node scripts/_capture-vue3d.mjs <projet.projix> <sortie.webp> [options]
//   node scripts/_capture-vue3d.mjs --recette      → toutes les images de la recette
// Options :
//   --taille=800x600            taille du panneau capturé
//   --servo=S1:90               angle d'un servo (répétable), une image simulée
//   --moteur=M1:1               vitesse d'un moteur (fraction du nominal), idem
//   --duree=1                   secondes simulées avant la capture (pas de 20 ms)
//   --camera=x,y,z,cx,cy,cz     position de la caméra puis point visé (mm), pour un gros plan
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

// Images de la recette mécatronique : une par étape qui montre la vue 3D.
// Sources de référence, jamais la copie de travail (Frank y fait ses essais) :
// `genere` = démonstrateur refait par `_exemples-meca.mjs` dans le cache,
// `git` = version enregistrée du fichier.
const EX = 'docs/exemples/mecanique';
const RECETTE = [
  { genere: 'robot-deux-roues', sortie: 'docs/img/recette/A4.1.webp' },
  { genere: 'bras-servo-aimant', sortie: 'docs/img/recette/A5.1.webp', servos: { Act1: 90 } },
  // Robot STEP : refait par son propre générateur (couleurs posées après l'import).
  { genere: 'robot-step', script: '_exemple-step.mjs', sortie: 'docs/img/recette/A7.1.webp' },
  // Radar : servo à 90°, le capteur fait face au mur (derrière le servo).
  { genere: 'radar-ultrason', sortie: 'docs/img/recette/A8.2.webp', servos: { Act1: 90 }, duree: 2 },
];

// ------------------------------------------------ arguments
const args = process.argv.slice(2);
const opt = (nom) => args.filter((a) => a.startsWith(`--${nom}=`)).map((a) => a.slice(nom.length + 3));
const paires = (liste) => Object.fromEntries(liste.map((p) => { const [k, v] = p.split(':'); return [k, Number(v)]; }));
const [larg, haut] = (opt('taille')[0] ?? '800x600').split('x').map(Number);
let travaux;
if (args.includes('--recette')) travaux = RECETTE;
else {
  const pos = args.filter((a) => !a.startsWith('--'));
  if (pos.length !== 2) {
    console.error('Usage : node scripts/_capture-vue3d.mjs <projet.projix> <sortie.webp> [--taille=800x600] [--servo=S1:90] [--moteur=M1:1] [--duree=1]\n        node scripts/_capture-vue3d.mjs --recette');
    process.exit(1);
  }
  travaux = [{ projet: pos[0], sortie: pos[1], servos: paires(opt('servo')), moteurs: paires(opt('moteur')), duree: Number(opt('duree')[0] ?? 1), camera: opt('camera')[0]?.split(',').map(Number) }];
}

const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find((c) => c && existsSync(c));
if (!chrome) { console.error('Chrome introuvable — capture impossible.'); process.exit(1); }

const editeur = [process.env.KOMPIX_EDITOR, join(ROOT, '../Kablix/kompix_editor'), join(ROOT, 'kompix_editor')]
  .filter(Boolean).find((d) => existsSync(join(d, 'components/meca')));
const paquets = new Map();
if (editeur) for (const f of readdirSync(join(editeur, 'components/meca'))) if (f.endsWith('.kompix')) paquets.set(f.replace(/\.kompix$/, ''), readFileSync(join(editeur, 'components/meca', f)));

// ------------------------------------------------ modules (Node et page)
const CACHE = join(ROOT, 'node_modules', '.cache-capture-vue3d');
mkdirSync(CACHE, { recursive: true });
const p = (f) => JSON.stringify(join(ROOT, f).replace(/\\/g, '/'));
const sortieNode = join(CACHE, 'donnees.mjs');
await esbuild.build({
  stdin: {
    contents: [
      `export { lireSysteme } from ${p('src/systeme.ts')};`,
      `export { volumesDuSysteme } from ${p('src/systemeVolumes.ts')};`,
    ].join('\n'),
    resolveDir: ROOT, loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: sortieNode, logLevel: 'error', external: ['lit', 'lit/*'],
});
const M = await import(pathToFileURL(sortieNode).href);
const vue = await esbuild.build({
  entryPoints: [join(ROOT, 'src/webview/vue3d.mts')], bundle: true, format: 'iife', write: false, platform: 'browser', logLevel: 'error',
});
// Libellés : ceux de la webview, en français (table FR de i18n.mts).
const lib = await esbuild.build({
  stdin: {
    contents: `import { initLocale, t } from ${p('src/webview/i18n.mts')}; initLocale('fr');
window.textes = { role: t('role'), repere: t('reference'), mecanique: t('mechanical part'),
  sansWebgl: t('3D view unavailable: WebGL is disabled.'), butee: t('End stop'), sansSource: t('Not driven by the simulation'), defauts: {},
  cube: { top: t('TOP'), bottom: t('BOTTOM'), front: t('FRONT'), rear: t('REAR'), right: t('RIGHT'), left: t('LEFT'),
    orthographic: t('Orthographic'), perspective: t('Perspective'), fitAll: t('Fit view'), menu: t('View menu'),
    rotateLeft: t('Rotate left'), rotateRight: t('Rotate right'), rotateUp: t('Rotate up'), rotateDown: t('Rotate down'),
    rollLeft: t('Roll counterclockwise'), rollRight: t('Roll clockwise') } };
window.titre = t('3D view of the assembly');`,
    resolveDir: ROOT, loader: 'ts',
  },
  bundle: true, format: 'iife', write: false, platform: 'browser', logLevel: 'error',
});
const css = readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8');

/** Octets du `.projix` d'un travail (fichier, version enregistrée ou démonstrateur refait). */
function octetsDe(travail) {
  if (travail.projet) return readFileSync(resolve(ROOT, travail.projet));
  if (travail.git) return execFileSync('git', ['show', `HEAD:${travail.git}`], { cwd: ROOT, maxBuffer: 1 << 28 });
  const dossier = join(CACHE, 'exemples');
  execFileSync(process.execPath, [join(ROOT, 'scripts', travail.script ?? '_exemples-meca.mjs'), travail.genere], { cwd: ROOT, env: { ...process.env, EXEMPLES_MECA: dossier }, stdio: 'ignore' });
  return readFileSync(join(dossier, travail.genere, `${travail.genere}.projix`));
}

/** Paquet embarqué dans Kablix (`media/paquets3d/`), secours de Kompix Editor. */
function embarque(type) {
  const f = join(ROOT, 'media/paquets3d', `${type}.kompix`);
  return existsSync(f) ? readFileSync(f) : undefined;
}

/** Données de la vue pour un `.projix` (comme l'extension : document lu + volumes). */
async function donneesDe(travail) {
  const projet = travail.projet ?? travail.git ?? travail.genere;
  const zip = await JSZip.loadAsync(octetsDe(travail));
  const entree = zip.file('system.json');
  if (!entree) throw new Error(`${projet} : pas de system.json`);
  const { systeme, problemes } = M.lireSysteme(JSON.parse(await entree.async('string')));
  if (!systeme) throw new Error(`${projet} : system.json illisible (${JSON.stringify(problemes)})`);
  const fichiers = [];
  for (const [chemin, f] of Object.entries(zip.files)) {
    if (!f.dir && chemin.startsWith('system/')) fichiers.push({ path: chemin.slice(7), data: await f.async('uint8array') });
  }
  // Propriétés de la feuille : couleur, longueur des pattes, teinte…
  const feuille = zip.file('diagram.json');
  const parts = feuille ? JSON.parse(await feuille.async('string')).parts ?? [] : [];
  const attrs = new Map(parts.map((q) => [q.id, q.attrs]));
  const manquants = [...new Set(systeme.pieces.filter((q) => q.source.kind === 'kompix' && !paquets.has(q.source.type) && !embarque(q.source.type)).map((q) => q.source.type))];
  if (manquants.length) console.warn(`  ⚠ paquets introuvables (${manquants.join(', ')}) : pièces en défaut sur l'image${editeur ? '' : ' — KOMPIX_EDITOR pour indiquer Kompix Editor'}`);
  const volumes = await M.volumesDuSysteme(systeme, (t) => paquets.get(t), fichiers, undefined, embarque, (r) => attrs.get(r));
  return { doc: systeme, volumes, problemes: [] };
}

// ------------------------------------------------ Chrome piloté en CDP
async function capturer(travail) {
  const donnees = await donneesDe(travail);
  const page = join(CACHE, 'p.html');
  const c = travail.camera;
  const options = c?.length === 6 ? { cadrage: { camera: c.slice(0, 3), cible: c.slice(3), haut: [0, 0, 1] } } : {};
  writeFileSync(page,
    `<!doctype html><meta charset=utf8><style>${css}</style><body style="margin:0">` +
    `<div id="vue3d" class="vue3d" style="left:0;top:0;width:${larg}px;height:${haut}px">` +
    `<div class="vue3d__head"><span class="vue3d__titre" id="titre"></span></div>` +
    `<div id="vue3d-scene" class="vue3d__scene"></div></div>` +
    `<script>${lib.outputFiles[0].text}</script><script>${vue.outputFiles[0].text}</script>` +
    `<script>document.getElementById('titre').textContent = window.titre;` +
    `window.donnees = ${JSON.stringify(donnees).replace(/</g, '\\u003c')};` +
    `KablixVue3D.ouvrir(document.getElementById('vue3d-scene'), window.donnees, window.textes, ${JSON.stringify(options)})` +
    `.then((v) => { window.vue = v; window.pret = true; }, (e) => { window.erreur = String(e && e.stack || e); });</script></body>`);
  const profil = join(CACHE, 'profil');
  rmSync(profil, { recursive: true, force: true });
  const proc = spawn(chrome, ['--headless=new', '--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--remote-debugging-port=0', `--user-data-dir=${profil}`, `--window-size=${larg + 100},${haut + 100}`, '--hide-scrollbars',
    `file:///${page.replace(/\\/g, '/')}`], { stdio: 'ignore' });
  let ws = null;
  try {
    let port = 0;
    for (let i = 0; i < 60 && !port; i++) {
      try { port = Number(readFileSync(join(profil, 'DevToolsActivePort'), 'utf8').split('\n')[0]); } catch { await attendre(250); }
    }
    if (!port) throw new Error('Chrome n\'a pas ouvert de port de mise au point');
    let liste = null;
    for (let i = 0; i < 40 && !liste; i++) {
      try { liste = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await attendre(250); }
    }
    ws = new WebSocket(liste.find((c) => c.type === 'page').webSocketDebuggerUrl);
    let id = 0;
    const attentes = new Map();
    ws.addEventListener('message', (e) => {
      const m = JSON.parse(e.data);
      if (m.id && attentes.has(m.id)) { attentes.get(m.id)(m); attentes.delete(m.id); }
    });
    await new Promise((r) => ws.addEventListener('open', r, { once: true }));
    const cdp = (method, params = {}) => new Promise((res) => { const n = ++id; attentes.set(n, res); ws.send(JSON.stringify({ id: n, method, params })); });
    const ev = async (expr) => (await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;
    // Fenêtre ≠ zone d'affichage en mode sans fenêtre : imposer la zone, sinon
    // le bas du panneau sort de l'écran et la capture y met du blanc.
    await cdp('Emulation.setDeviceMetricsOverride', { width: larg, height: haut, deviceScaleFactor: 1, mobile: false });
    for (let i = 0; i < 80 && !(await ev('window.pret === true || !!window.erreur')); i++) await attendre(250);
    const err = await ev('window.erreur || ""');
    if (err || !(await ev('window.pret === true'))) throw new Error(err || 'la vue ne s\'ouvre pas (délai dépassé)');
    if (!(await ev('!!document.querySelector(".vue3d__canvas")'))) throw new Error('pas de canvas WebGL');
    // Image simulée : la vue avance par pas de 20 ms, comme `renderTick`.
    const servos = travail.servos ?? {}, moteurs = travail.moteurs ?? {};
    if (Object.keys(servos).length || Object.keys(moteurs).length) {
      const pas = Math.max(1, Math.round((travail.duree ?? 1) / 0.02));
      await ev(`(() => { for (let k = 0; k < ${pas}; k++) window.vue.simuler(${JSON.stringify({ servos, moteurs })}, 0.02); })()`);
    }
    await attendre(400); // quelques images rendues
    const enDefaut = JSON.parse(await ev('JSON.stringify(window.vue.etat().enDefaut)'));
    if (enDefaut.length) console.warn(`  ⚠ pièces en défaut : ${enDefaut.join(', ')}`);
    const r = await cdp('Page.captureScreenshot', { format: 'webp', quality: 92, clip: { x: 0, y: 0, width: larg, height: haut, scale: 1 } });
    if (!r.result?.data) throw new Error(`capture refusée : ${JSON.stringify(r.error ?? r)}`);
    const sortie = resolve(ROOT, travail.sortie);
    mkdirSync(dirname(sortie), { recursive: true });
    writeFileSync(sortie, Buffer.from(r.result.data, 'base64'));
    console.log(`  ✓ ${travail.sortie} (${larg}×${haut}, ${(readFileSync(sortie).length / 1024).toFixed(0)} Ko)`);
  } finally {
    try { ws?.close(); } catch { /* déjà fermé */ }
    proc.kill();
    await attendre(300);
    // Chrome peut tenir encore son profil (EPERM) : l'image est déjà écrite.
    try { rmSync(profil, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); } catch { /* effacé à la capture suivante */ }
  }
}

let echecs = 0;
for (const t of travaux) {
  console.log(t.projet ?? t.git ?? `${t.genere} (démonstrateur refait)`);
  try { await capturer(t); } catch (e) { echecs++; console.error(`  ✗ ${e.message}`); }
}
process.exit(echecs ? 1 : 0);
