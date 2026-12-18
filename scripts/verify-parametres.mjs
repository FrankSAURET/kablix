// Onglet « Paramètres de Kablix » (src/settingsPage.ts + settingsPanel.ts).
//
// Demande de Frank (18/12/2026) : la page des paramètres comme dans Arduino
// VS Code IDE — un onglet ouvert par-dessus Kablix, propriétés triées par
// catégories. Le banc suit la chaîne : manifeste rangé en catégories traduites
// → chaque réglage présent une fois, avec libellé FR → page rendue dans Chrome
// avec son VRAI script, qui écrit, valide, rétablit le défaut et met en
// évidence un réglage précis.
import esbuild from 'esbuild';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { findChrome } from './_lire-contours.mjs';
import { reglagesDuManifeste } from './_reglages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
let ok = 0;
const fails = [];
const check = (label, cond, detail) => {
	if (cond) {
		ok++;
		console.log(`✅ ${label}`);
	} else {
		fails.push(label);
		console.log(`❌ ${label}${detail ? ` — ${detail}` : ''}`);
	}
};
const lireJson = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));

const pkg = lireJson('package.json');
const nlsEn = lireJson('package.nls.json');
const nlsFr = lireJson('package.nls.fr.json');
const bundleFr = lireJson('l10n/bundle.l10n.fr.json');

const tmp = mkdtempSync(join(tmpdir(), 'kablix-parametres-'));
const sortie = join(tmp, 'page.mjs');
await esbuild.build({
	entryPoints: [join(ROOT, 'src/settingsPage.ts')],
	bundle: true,
	format: 'esm',
	platform: 'node',
	outfile: sortie,
	logLevel: 'silent',
});
const { lireCategories, LIBELLES, pageComplete, descriptionHtml } = await import(pathToFileURL(sortie).href);

// --- 1. Manifeste ------------------------------------------------------------
const conf = pkg.contributes.configuration;
check('manifeste : réglages rangés en catégories (tableau)', Array.isArray(conf) && conf.length >= 5, typeof conf);
for (const c of conf) {
	const cle = c.title?.replace(/%/g, '');
	check(`catégorie ${c.id} : titre EN et FR`, !!nlsEn[cle] && !!nlsFr[cle], cle);
}
const cats = lireCategories(pkg, nlsFr, nlsEn);
const ordres = conf.map((c) => c.order);
check('catégories dans l’ordre voulu', JSON.stringify(cats.map((c) => c.titre)) ===
	JSON.stringify([...conf].sort((a, b) => a.order - b.order).map((c) => nlsFr[c.title.replace(/%/g, '')])), ordres.join(','));
const toutes = Object.keys(reglagesDuManifeste(pkg));
const affichees = cats.flatMap((c) => c.reglages.map((r) => r.cle));
check(`les ${toutes.length} réglages affichés, chacun une fois`,
	affichees.length === toutes.length && new Set(affichees).size === toutes.length && toutes.every((k) => affichees.includes(k)),
	`${affichees.length} affichés`);
const sansLibelle = toutes.filter((k) => !LIBELLES[k]);
check('chaque réglage a son libellé court', sansLibelle.length === 0, sansLibelle.join(', '));
const sansFr = Object.values(LIBELLES).filter((s) => !bundleFr[s]);
check('chaque libellé est traduit en français', sansFr.length === 0, sansFr.join(' | '));
for (const s of ['Kablix settings', 'Open in VS Code settings', 'Report a problem', 'Restore the default value']) {
	check(`texte « ${s} » traduit en français`, !!bundleFr[s]);
}
const fr = cats.flatMap((c) => c.reglages).find((r) => r.cle === 'kablix.lintCode');
check('descriptions servies dans la langue d’affichage', fr?.description === nlsFr['kablix.config.lintCode']);
const md = cats.flatMap((c) => c.reglages).find((r) => r.cle === 'kablix.componentsFolder');
const mdHtml = md ? descriptionHtml(md) : '';
check('description Markdown : puces, code et gras rendus', /<ul><li>/.test(mdHtml) && /<code>/.test(mdHtml) && /<b>/.test(mdHtml), mdHtml.slice(0, 120));
check('description : HTML échappé', descriptionHtml({ cle: 'x', description: '<img onerror=1>', markdown: false }).includes('&lt;img'));

// --- 2. Branchements ---------------------------------------------------------
const ext = readFileSync(join(ROOT, 'src/extension.ts'), 'utf8');
check('commande kablix.openSettings → onglet Kablix', /kablix\.openSettings'[\s\S]{0,300}SettingsPanel\.show\(/.test(ext));
check('arduino-cli introuvable → onglet Kablix sur le bon réglage',
	readFileSync(join(ROOT, 'src/arduinoCliPistes.ts'), 'utf8').includes("'kablix.openSettings', 'kablix.arduinoCliPath'"));
const panelSrc = readFileSync(join(ROOT, 'src/settingsPanel.ts'), 'utf8');
check('onglet ouvert dans le groupe du simulateur', /colonneSimulateur\(\) \?\? repli/.test(panelSrc));
check('écriture limitée aux clés affichées (liste blanche)', /this\.cles\.includes\(m\.cle\)/.test(panelSrc));

// --- 3. Page réelle dans Chrome ---------------------------------------------
const nonce = 'banc123';
const t = (s) => bundleFr[s] ?? s;
let html = pageComplete({ langue: 'fr', cats, t, nonce });
// Hôte simulé : avant le script de la page, sous le même nonce.
const valeurs = Object.fromEntries(affichees.map((k) => [k, { valeur: reglagesDuManifeste(pkg)[k].default, modifie: false }]));
valeurs['kablix.lintCode'] = { valeur: false, modifie: true };
const hote = `<script nonce="${nonce}">
window.__msgs = [];
window.acquireVsCodeApi = () => ({ postMessage: (m) => {
  window.__msgs.push(m);
  if (m.type === 'pret') setTimeout(() => {
    window.postMessage({ type: 'valeurs', valeurs: ${JSON.stringify(valeurs)} }, '*');
    setTimeout(() => window.postMessage({ type: 'montrer', cle: 'kablix.toolchainPath' }, '*'), 20);
  }, 0);
}});
</script>`;
const essai = `<script nonce="${nonce}">
setTimeout(() => {
  const R = {};
  const $ = (id) => document.getElementById(id);
  const item = (k) => document.querySelector('[data-item="' + k + '"]');
  R.groupes = [...document.querySelectorAll('.groupe h3')].map((h) => h.textContent);
  R.liens = document.querySelectorAll('.sommaire a').length;
  R.lintCoche = $('kablix.lintCode').checked;
  R.lintModifie = item('kablix.lintCode').classList.contains('modifie');
  R.resetVisible = getComputedStyle(item('kablix.lintCode').querySelector('.defaut')).visibility;
  R.resetCache = getComputedStyle(item('kablix.simulationWorker').querySelector('.defaut')).visibility;
  R.workerCoche = $('kablix.simulationWorker').checked;
  R.couleur = $('kablix.selectionColor').value;
  R.nuancier = item('kablix.selectionColor').querySelector('[data-pair]').value;
  R.depots = $('kablix.componentRepositories').value;
  R.vise = item('kablix.toolchainPath').classList.contains('vise');
  R.focus = document.activeElement && document.activeElement.id;
  const n0 = __msgs.length;
  const c = $('kablix.simulationWorker'); c.checked = false; c.dispatchEvent(new Event('change'));
  const col = $('kablix.selectionColor'); col.value = 'rouge'; col.dispatchEvent(new Event('input')); col.dispatchEvent(new Event('change'));
  R.couleurInvalide = col.classList.contains('invalide');
  col.value = '#112233'; col.dispatchEvent(new Event('change'));
  const z = $('kablix.componentRepositories'); z.value = ' https://a/ \\n\\n https://b/ '; z.dispatchEvent(new Event('change'));
  item('kablix.lintCode').querySelector('.defaut').click();
  document.getElementById('signaler').click();
  document.getElementById('natif').click();
  R.envois = __msgs.slice(n0);
  window.postMessage({ type: 'enregistre', cle: 'kablix.simulationWorker' }, '*');
  setTimeout(() => {
    R.coche = item('kablix.simulationWorker').querySelector('.enregistre').classList.contains('vu');
    R.premier = __msgs[0];
    const pre = document.createElement('pre'); pre.id = 'm';
    pre.textContent = JSON.stringify(R); document.body.appendChild(pre);
  }, 20);
}, 200);
</script>`;
html = html.replace('<script nonce', hote + '<script nonce').replace('</body>', essai + '</body>');
writeFileSync(join(tmp, 'p.html'), html);
const dom = execFileSync(findChrome(), ['--headless=new', '--disable-gpu', '--no-sandbox',
	'--virtual-time-budget=5000', '--dump-dom', pathToFileURL(join(tmp, 'p.html')).href],
	{ encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
const raw = /<pre id="m">([\s\S]*?)<\/pre>/.exec(dom);
const R = raw ? JSON.parse(raw[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')) : null;
check('page : se rend avec son script (CSP + nonce)', !!R, dom.slice(0, 300));
if (R) {
	check('page : une section par catégorie, titres traduits', JSON.stringify(R.groupes) === JSON.stringify(cats.map((c) => c.titre)), R.groupes.join(' / '));
	check('page : sommaire latéral, un lien par catégorie', R.liens === cats.length, R.liens);
	check('page : le script dit « prêt » à l’hôte', R.premier?.type === 'pret');
	check('page : valeurs de l’hôte posées (case, couleur, liste)',
		R.lintCoche === false && R.workerCoche === true && R.couleur === '#e973e9' && R.nuancier === '#e973e9' &&
		R.depots === reglagesDuManifeste(pkg)['kablix.componentRepositories'].default.join('\n'),
		JSON.stringify({ l: R.lintCoche, w: R.workerCoche, c: R.couleur, n: R.nuancier }));
	check('page : réglage modifié marqué, bouton ↺ visible ; sinon caché',
		R.lintModifie && R.resetVisible === 'visible' && R.resetCache === 'hidden', `${R.resetVisible}/${R.resetCache}`);
	check('page : réglage demandé mis en évidence et focalisé', R.vise && R.focus === 'kablix.toolchainPath', `${R.vise} ${R.focus}`);
	const e = R.envois;
	const ecrit = (k) => e.filter((m) => m.type === 'ecrire' && m.cle === k);
	check('case décochée → écrit false', JSON.stringify(ecrit('kablix.simulationWorker').map((m) => m.valeur)) === '[false]');
	check('couleur invalide : signalée, rien écrit ; valide : écrite',
		R.couleurInvalide && JSON.stringify(ecrit('kablix.selectionColor').map((m) => m.valeur)) === '["#112233"]',
		JSON.stringify(ecrit('kablix.selectionColor')));
	check('liste : une entrée par ligne, blancs et lignes vides ôtés',
		JSON.stringify(ecrit('kablix.componentRepositories')[0]?.valeur) === '["https://a/","https://b/"]',
		JSON.stringify(ecrit('kablix.componentRepositories')));
	check('↺ → demande le défaut', e.some((m) => m.type === 'defaut' && m.cle === 'kablix.lintCode'));
	check('boutons « Signaler un problème » et « paramètres de VS Code »', e.some((m) => m.type === 'signaler') && e.some((m) => m.type === 'natif'));
	check('✓ affiché à l’enregistrement', R.coche);
}

if (fails.length) {
	console.log(`\nparametres : ${fails.length} ÉCHEC(S) sur ${ok + fails.length} contrôles.`);
	process.exit(1);
}
console.log(`\nparametres : ${ok} contrôles OK — onglet de paramètres par catégories.`);
