// Fenêtre du créateur de composants (v2026.7.239) : vrai PartCreator ouvert
// dans un Chrome headless avec la vraie feuille de style.
//  - zone du modèle « transistor » : E/B/C empilés, Vce max, gain, Ic max,
//    boîtier (→ vue externe, dessinée par le vrai composant) et symbole
//    NPN/PNP (→ vue interne) ;
//  - retouche des deux dessins dans l'éditeur SVG du système, actualisation au
//    retour du fichier (marqueurs relus) ;
//  - les trois zones se redimensionnent à la poignée ;
//  - le contrôle de simulation n'apparaît qu'après un clic sur ＋.
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build as esbuild } from 'esbuild';
import { reglagesDuManifeste } from './_reglages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'node_modules', '.cache-creator-ui');

const entry = `
import { PartCreator } from '../../src/webview/diagram/creator.mjs';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const checks = [];
const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });

const modal = () => document.querySelector('.creator');
const byText = (sel, txt) => [...modal().querySelectorAll(sel)].find((e) => (e.textContent || '').includes(txt));
/** Libellés de la zone du modèle, dans l'ordre d'affichage. */
const rowLabels = () => [...modal().querySelectorAll('#cr-roles .creator__ctrlrow label')].map((l) => l.textContent);

async function run() {
	let saved = null;
	const edits = [];
	const creator = new PartCreator((data) => { saved = data; });
	creator.onEditSvg = (which, svg) => edits.push({ which, svg });
	creator.open();
	await wait(120);

	// --- 1. Contrôle de simulation : rien tant qu'on n'a pas cliqué ＋ ----------
	ok('contrôle : aucun formulaire à l ouverture',
		modal().querySelector('#cr-ctrl').children.length === 0);
	ok('contrôle : bouton ＋ proposé', !!modal().querySelector('#cr-ctrl-add'));
	modal().querySelector('#cr-ctrl-add').click();
	await wait(30);
	const ctrlType = modal().querySelector('#cr-ctrl-type');
	ok('contrôle : le ＋ crée un curseur réglable', !!ctrlType && ctrlType.value === 'slider');
	ok('contrôle : le ＋ s efface tant qu un contrôle existe',
		modal().querySelector('#cr-ctrl-add').style.visibility === 'hidden');
	ok('contrôle : min/max/pas proposés avec le curseur',
		[...modal().querySelectorAll('#cr-ctrl input')].length >= 4);
	modal().querySelector('#cr-ctrl-del').click();
	await wait(30);
	ok('contrôle : le ✕ le retire et rend le ＋',
		modal().querySelector('#cr-ctrl').children.length === 0 &&
		modal().querySelector('#cr-ctrl-add').style.visibility !== 'hidden');

	// --- 2. Zone du modèle transistor -----------------------------------------
	modal().querySelector('#cr-name').value = 'KB 741';
	const kind = modal().querySelector('#cr-kind');
	kind.value = 'transistor';
	kind.dispatchEvent(new Event('change'));
	await wait(40);
	const labels = rowLabels();
	ok('transistor : E, B et C l un au-dessus de l autre',
		labels[0] === 'E' && labels[1] === 'B' && labels[2] === 'C', JSON.stringify(labels));
	ok('transistor : Vce max, gain, Ic max, boîtier puis symbole',
		labels.length === 8 && !!modal().querySelector('#cr-pkg') && !!modal().querySelector('#cr-symbol'),
		JSON.stringify(labels));
	ok('transistor : une ligne = un libellé + un champ (pas deux lignes)',
		modal().querySelectorAll('#cr-roles .creator__ctrlrow').length === 8);

	// --- 3. Boîtier choisi → vue externe --------------------------------------
	const pkg = modal().querySelector('#cr-pkg');
	pkg.value = 'to92';
	pkg.dispatchEvent(new Event('change'));
	await wait(200);
	const ext = modal().querySelector('#cr-preview-ext svg');
	ok('boîtier : le dessin TO-92 arrive dans la vue externe',
		!!ext && Number(ext.getAttribute('width')) === 40, ext && ext.outerHTML.slice(0, 60));
	const pinDots = [...modal().querySelectorAll('#cr-preview-ext .pin')].map((d) => parseFloat(d.style.left) + ',' + parseFloat(d.style.top));
	ok('boîtier : les 3 pattes sont posées au bon endroit',
		pinDots.join(' ') === '10,40 20,40 30,40', JSON.stringify(pinDots));
	ok('boîtier : le nom saisi est inscrit sur la face plate',
		!!ext && /KB/.test(ext.textContent || '') && /741/.test(ext.textContent || ''), ext && ext.textContent);
	ok('boîtier : l inscription emporte sa police (hors du shadow DOM)',
		!!ext && /font-family/.test(ext.innerHTML));
	ok('boîtier : les rôles E/B/C peuvent viser les pattes détectées',
		[...modal().querySelectorAll('select[data-role]')].every((s) => s.options.length === 3));

	// --- 4. Symbole choisi → vue interne --------------------------------------
	const sym = modal().querySelector('#cr-symbol');
	sym.value = 'pnp';
	sym.dispatchEvent(new Event('change'));
	await wait(60);
	const int = modal().querySelector('#cr-preview-int svg');
	ok('symbole : le schéma PNP arrive dans la vue interne', !!int && int.querySelectorAll('path').length > 2,
		int && int.outerHTML.slice(0, 80));
	ok('symbole : vue interne à la taille du dessin externe',
		!!int && Number(int.getAttribute('width')) === 40, int && int.getAttribute('width'));
	ok('symbole : superposition activée pour contrôler le calage',
		modal().querySelector('#cr-int-overlay').checked);

	// --- 5. Grille de 10 px des aperçus ---------------------------------------
	const zoomOf = () => parseFloat(modal().querySelector('#cr-zoom-label').textContent) / 100;
	const gridStep = (sel) => parseFloat(getComputedStyle(modal().querySelector(sel)).backgroundSize);
	ok('grille : un carreau = 10 px du composant',
		Math.abs(gridStep('#cr-preview-ext') - 10 * zoomOf()) < 0.5,
		gridStep('#cr-preview-ext') + ' pour un zoom de ' + zoomOf());
	ok('grille : même pas dans les deux vues',
		Math.abs(gridStep('#cr-preview-int') - gridStep('#cr-preview-ext')) < 0.01);
	// (on dézoome : l'accueil cale déjà le dessin au zoom maximal)
	const before = gridStep('#cr-preview-ext');
	modal().querySelector('#cr-zoom-out').click();
	await wait(40);
	ok('grille : le carreau suit le zoom (÷1,25)',
		Math.abs(gridStep('#cr-preview-ext') - before / 1.25) < 0.5,
		before + ' → ' + gridStep('#cr-preview-ext'));
	ok('grille : elle défile avec le dessin',
		getComputedStyle(modal().querySelector('#cr-preview-ext')).backgroundAttachment.includes('local'));
	// Clic hors croisement : la broche posée tombe quand même sur la grille.
	const pv = modal().querySelector('#cr-preview-ext');
	const box = pv.getBoundingClientRect();
	const z = zoomOf();
	pv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true,
		clientX: box.left + 23.7 * z, clientY: box.top + 46.2 * z, pointerId: 7 }));
	await wait(40);
	const last = [...modal().querySelectorAll('#cr-preview-ext .pin')].pop();
	const lx = parseFloat(last.style.left), ly = parseFloat(last.style.top);
	ok('grille : une broche posée au clic s accroche au croisement',
		lx % 10 === 0 && ly % 10 === 0, lx + ',' + ly);
	ok('grille : les pastilles de l aperçu sont visibles',
		getComputedStyle(last).backgroundColor !== 'rgba(0, 0, 0, 0)', getComputedStyle(last).backgroundColor);
	// Retour au zoom d origine et retrait de la broche d essai.
	modal().querySelector('#cr-zoom-in').click();
	[...modal().querySelectorAll('#cr-pins .creator__pinrow')].pop().querySelector('button').click();
	await wait(40);

	// --- 6. Retouche dans l éditeur du système --------------------------------
	byText('button', 'SVG editor').click();
	await wait(20);
	ok('éditeur externe : le dessin externe part en retouche',
		edits.length === 1 && edits[0].which === 'ext' && /svg/.test(edits[0].svg), JSON.stringify(edits.length));
	// Retour du fichier enregistré : deux pastilles rouges = deux broches.
	creator.applyEditedSvg('ext', '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="40">' +
		'<rect x="0" y="0" width="60" height="40" fill="#333"/>' +
		'<circle cx="10" cy="30" r="1.5" fill="#ff0000" fill-opacity="0.8"/>' +
		'<circle cx="50" cy="30" r="1.5" fill="#ff0000" fill-opacity="0.8"/>' +
		'<text x="10" y="26" fill="#ff0000" text-anchor="middle">IN</text>' +
		'<text x="50" y="26" fill="#ff0000" text-anchor="middle">OUT</text></svg>');
	await wait(40);
	const ext2 = modal().querySelector('#cr-preview-ext svg');
	ok('éditeur externe : le dessin enregistré remplace l ancien',
		!!ext2 && Number(ext2.getAttribute('width')) === 60, ext2 && ext2.getAttribute('width'));
	const names = [...modal().querySelectorAll('#cr-pins .creator__pinrow input:not(.creator__coord)')].map((i) => i.value);
	ok('éditeur externe : les pastilles rouges ajoutées deviennent des broches',
		names.join(',') === 'IN,OUT', JSON.stringify(names));
	byText('button', 'SVG editor').click();
	// (le second bouton porte le même libellé : on vise celui de la vue interne)
	modal().querySelector('#cr-int-edit').click();
	await wait(20);
	ok('éditeur externe : la vue interne aussi peut être retouchée',
		edits.some((e) => e.which === 'int'), JSON.stringify(edits.map((e) => e.which)));

	// --- 7. Trois zones redimensionnables -------------------------------------
	const form = modal().querySelector('.creator__form');
	const gutter = modal().querySelector('.creator__gutter[data-gutter="0"]');
	ok('zones : deux poignées entre les trois zones',
		modal().querySelectorAll('.creator__gutter').length === 2);
	const w0 = form.getBoundingClientRect().width;
	const g = gutter.getBoundingClientRect();
	gutter.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: g.left + 3, clientY: g.top + 20, pointerId: 1 }));
	gutter.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: g.left + 123, clientY: g.top + 20, pointerId: 1 }));
	gutter.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: g.left + 123, clientY: g.top + 20, pointerId: 1 }));
	await wait(40);
	const w1 = form.getBoundingClientRect().width;
	ok('zones : la poignée élargit le formulaire de ce qu on la tire',
		Math.abs(w1 - w0 - 120) < 3, w0 + ' → ' + w1);
	const extPane = modal().querySelectorAll('.creator__pane')[0].getBoundingClientRect().width;
	const intPane = modal().querySelectorAll('.creator__pane')[1].getBoundingClientRect().width;
	ok('zones : seule la frontière bouge (la vue interne garde sa largeur)',
		Math.abs(intPane - (extPane + 120)) < 4, 'ext=' + extPane + ' int=' + intPane);
	// Le glissement s'arrête avant d'écraser la zone voisine.
	const g2 = gutter.getBoundingClientRect();
	gutter.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: g2.left + 3, clientY: g2.top + 20, pointerId: 2 }));
	gutter.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: g2.left + 5000, clientY: g2.top + 20, pointerId: 2 }));
	gutter.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: g2.left + 5000, clientY: g2.top + 20, pointerId: 2 }));
	await wait(40);
	ok('zones : la vue externe ne peut pas être écrasée (160 px au minimum)',
		modal().querySelectorAll('.creator__pane')[0].getBoundingClientRect().width >= 159,
		modal().querySelectorAll('.creator__pane')[0].getBoundingClientRect().width);

	// --- 8. Composant enregistré ----------------------------------------------
	for (const s of modal().querySelectorAll('select[data-role]')) s.value = s.options[0].value;
	modal().querySelector('#cr-save').click();
	await wait(40);
	ok('enregistrement : modèle « transistor » retenu', saved && saved.kind === 'transistor', saved && saved.kind);
	ok('enregistrement : caractéristiques saisies embarquées',
		saved && saved.attrs && saved.attrs.symbol === 'pnp' && saved.attrs.gain === '100' &&
		saved.attrs.vcemax === '40' && saved.attrs.icmax === '0.6', saved && JSON.stringify(saved.attrs));
	ok('enregistrement : rôles E/B/C posés sur des pattes réelles',
		saved && saved.pinRoles && saved.pins.some((p) => p.name === saved.pinRoles.E),
		saved && JSON.stringify(saved.pinRoles));
	ok('enregistrement : la vue interne suit le composant', saved && !!saved.innerSvg);
	ok('fermeture : la surveillance des dessins est arrêtée', !document.querySelector('.creator'));

	// --- 9. Retouche d'un composant de bibliothèque : rien ne se perd ---------
	const svg = '<svg width="60" height="40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40"/></svg>';
	const pile = {
		type: 'custom-pile', label: 'Pile', kind: 'psu', svg,
		pins: [{ name: '+', x: 10, y: 40 }, { name: '-', x: 50, y: 40 }],
		pinRoles: { 'V+': '+', GND: '-' },
		attrs: { voltage: '9', maxcurrent: '0.5' },
		battery: { cells: 6 }, regulator: { voltages: [5, 9], thermal: true }, minSupply: 4.5,
		rfid: { uid: 'DEADBEEF' }, openDrain: ['+'],
	};
	const retouche = async (data, modifier) => {
		saved = null;
		creator.open(data);
		await wait(60);
		if (modifier) await modifier();
		modal().querySelector('#cr-save').click();
		await wait(40);
		return saved;
	};
	const memes = (a, b, cles) => cles.filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
	let r = await retouche(pile);
	ok('retouche : une pile reste une pile', r && r.kind === 'psu', r && r.kind);
	ok('retouche : réglages, rôles et blocs d une pile gardés',
		r && memes(pile, r, ['attrs', 'pinRoles', 'battery', 'regulator', 'minSupply', 'rfid', 'openDrain']).length === 0,
		r && memes(pile, r, ['attrs', 'pinRoles', 'battery', 'regulator', 'minSupply', 'rfid', 'openDrain']).join(', '));
	r = await retouche(pile, async () => {
		const champ = modal().querySelector('#cr-pins .creator__pinrow input:not(.creator__coord)');
		champ.value = 'VCC';
		champ.dispatchEvent(new Event('change'));
		await wait(30);
	});
	ok('retouche : le rôle suit la patte renommée',
		r && r.pinRoles && r.pinRoles['V+'] === 'VCC' && r.pinRoles.GND === '-', r && JSON.stringify(r.pinRoles));
	r = await retouche(pile, async () => {
		const choix = modal().querySelector('#cr-kind');
		choix.value = 'led';
		choix.dispatchEvent(new Event('change'));
		await wait(30);
	});
	ok('retouche : un autre modèle repart sans les réglages de l ancien',
		r && r.kind === 'led' && !r.attrs && !('V+' in (r.pinRoles || {})), r && r.kind + JSON.stringify(r.attrs));
	const capteur = { type: 'custom-cap', label: 'Capteur', kind: 'analog-source', svg,
		pins: [{ name: 'AO', x: 10, y: 40 }], pinRoles: { AO: 'AO' }, attrs: { value: '73' } };
	r = await retouche(capteur);
	ok('retouche : la valeur de départ d un capteur gardée', r && r.attrs && r.attrs.value === '73', r && JSON.stringify(r.attrs));

	const out = document.createElement('pre');
	out.id = 'measures';
	out.textContent = JSON.stringify(checks);
	document.body.appendChild(out);
}
run().catch((e) => {
	const out = document.createElement('pre');
	out.id = 'measures';
	out.textContent = JSON.stringify([{ name: 'exception : ' + (e && e.message), ok: false, detail: String(e && e.stack).slice(0, 300) }]);
	document.body.appendChild(out);
});
`;

mkdirSync(CACHE, { recursive: true });
writeFileSync(join(CACHE, 'e.mjs'), entry);
const b = await esbuild({
	entryPoints: [join(CACHE, 'e.mjs')], bundle: true, format: 'iife', write: false,
	loader: { '.svg': 'text', '.webp': 'dataurl' }, absWorkingDir: ROOT,
});
const css = readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8');
writeFileSync(
	join(CACHE, 'p.html'),
	`<!doctype html><meta charset=utf8><style>${css}</style><body style="margin:0">` +
	`<script>${b.outputFiles[0].text}</script></body>`
);
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome) { console.log('Chrome introuvable — test sauté'); process.exit(0); }
const dom = execFileSync(
	chrome,
	['--headless=new', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', '--virtual-time-budget=20000',
		'--dump-dom', `file:///${join(CACHE, 'p.html').replace(/\\/g, '/')}`],
	{ encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }
);
const m = dom.match(/<pre id="measures"[^>]*>([\s\S]*?)<\/pre>/);
if (!m) { console.log('MESURES INTROUVABLES'); process.exit(1); }
const rows = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
// Contrôles i18n côté Node (le banc Chrome tourne en anglais).
const i18n = readFileSync(join(ROOT, 'src', 'webview', 'i18n.mts'), 'utf8');
for (const [key, label] of [
	["'Open in the SVG editor…'", 'bouton de retouche externe'],
	["'Add a simulation control \\(slider, switch\\)'", 'bouton ＋ du contrôle'],
	["'Free drawing'", 'boîtier « dessin libre »'],
	["'Drag to resize'", 'infobulle des poignées'],
]) {
	rows.push({
		name: `i18n : ${label} traduit`,
		ok: new RegExp(`${key}:\\s*[^,]`).test(i18n),
		detail: 'clé absente du catalogue FR',
	});
}
// Choix de l'éditeur SVG : réglage déclaré, commande offerte, messages traduits.
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const bundle = JSON.parse(readFileSync(join(ROOT, 'l10n', 'bundle.l10n.fr.json'), 'utf8'));
const nlsFr = JSON.parse(readFileSync(join(ROOT, 'package.nls.fr.json'), 'utf8'));
rows.push({
	name: 'éditeur SVG : réglage kablix.svgEditorPath déclaré',
	ok: !!reglagesDuManifeste(pkg)['kablix.svgEditorPath'],
	detail: 'absent de package.json',
});
rows.push({
	name: 'éditeur SVG : commande de changement offerte',
	ok: pkg.contributes.commands.some((c) => c.command === 'kablix.chooseSvgEditor') &&
		!!nlsFr['kablix.cmd.chooseSvgEditor'] && !!nlsFr['kablix.config.svgEditorPath'],
	detail: 'commande ou traduction manquante',
});
rows.push({
	name: 'éditeur SVG : messages du choix traduits',
	ok: ['Choose the SVG editor', 'Kablix: SVG editor not found ({0}).',
		'Kablix: could not save the SVG editor in the settings (kablix.svgEditorPath).',
		'Kablix: could not start {0}.'].every((k) => !!bundle[k]),
	detail: 'clé absente de bundle.l10n.fr.json',
});
// La fenêtre ne doit pas pousser Inkscape, et doit s'ouvrir dans le dossier
// des applications du système (Program Files / /Applications / /usr/bin).
const panelSrc = readFileSync(join(ROOT, 'src', 'panel.ts'), 'utf8');
const detectSrc = readFileSync(join(ROOT, 'src', 'svgEditorDetect.ts'), 'utf8');
rows.push({
	name: 'éditeur SVG : la fenêtre de choix ne préconise aucune application',
	ok: !/title:\s*l10n\.t\('Choose the SVG editor[^']*Inkscape/.test(panelSrc) &&
		!Object.keys(bundle).some((k) => /Choose the SVG editor.*Inkscape/.test(k)),
	detail: 'Inkscape encore cité dans le titre de la fenêtre',
});
rows.push({
	name: 'éditeur SVG : fenêtre ouverte dans le dossier des applications de l’OS',
	ok: /export function defaultAppsDirPath\(\)/.test(detectSrc) &&
		/ProgramFiles/.test(detectSrc) && /\/Applications/.test(detectSrc) &&
		/\/usr\/bin/.test(detectSrc) && /defaultUri:\s*defaultAppsDir\(\)/.test(panelSrc),
	detail: 'defaultUri absent ou dossier par OS incomplet',
});
// v2026.7.243 : on ne DEMANDE plus tant qu'on peut TROUVER, et ce qu'on trouve
// est écrit dans les réglages (relecture vérifiée).
rows.push({
	name: 'éditeur SVG : trouvé tout seul avant d’être demandé',
	ok: /const detected = await detectSvgEditor\(\)/.test(panelSrc) &&
		panelSrc.indexOf('await detectSvgEditor()') < panelSrc.indexOf('await chooseSvgEditor()) ?? \'\''),
	detail: 'la fenêtre de choix passe avant la détection',
});
rows.push({
	name: 'éditeur SVG : plus de message à boutons avant la fenêtre de choix',
	ok: !/Which application should open the drawing/.test(panelSrc),
	detail: 'le message intermédiaire (qui se referme tout seul) est de retour',
});
rows.push({
	name: 'éditeur SVG : l’écriture du réglage est relue et signalée si elle échoue',
	ok: /async function rememberSvgEditor/.test(panelSrc) &&
		/inspect<string>\('svgEditorPath'\)\?\.globalValue/.test(panelSrc) &&
		/could not save the SVG editor/.test(panelSrc),
	detail: 'réglage écrit sans contrôle de relecture',
});
// v2026.7.250 : la relecture criait au loup. On relit la valeur ÉCRITE (et pas
// l'effective, qu'un réglage de dossier masque), on compare les chemins comme
// Windows le fait (casse, séparateurs), on laisse au modèle un tick pour se
// mettre à jour, et l'erreur d'écriture n'est plus avalée.
rows.push({
	name: 'éditeur SVG : la relecture ne compare plus la valeur EFFECTIVE',
	ok: !/get<string>\('svgEditorPath'\) \?\? ''/.test(
		panelSrc.slice(panelSrc.indexOf('async function rememberSvgEditor'), panelSrc.indexOf('export async function chooseSvgEditor'))),
	detail: 'rememberSvgEditor relit encore la valeur effective',
});
rows.push({
	name: 'éditeur SVG : chemins comparés à la façon de Windows (casse, séparateurs)',
	ok: /function samePath\(/.test(panelSrc) && /toLowerCase\(\)/.test(panelSrc) &&
		/samePath\(ecrit, fsPath\)/.test(panelSrc),
	detail: 'comparaison au caractère près',
});
rows.push({
	name: 'éditeur SVG : deuxième chance avant de conclure à l’échec',
	ok: /for \(let essai = 0; essai < 2; essai\+\+\)/.test(panelSrc) &&
		/setTimeout\(resolve, 50\)/.test(panelSrc),
	detail: 'relecture unique, juste après l’écriture',
});
rows.push({
	name: 'éditeur SVG : la cause du refus est DITE, avec accès aux réglages',
	ok: /cause = err instanceof Error \? err\.message/.test(panelSrc) &&
		/kablix\.openSettings', 'kablix\.svgEditorPath'/.test(panelSrc) &&
		!!bundle['Open settings'],
	detail: 'erreur avalée par un catch vide',
});
// v2026.7.255 : « kablix.svgEditorPath n'est pas une configuration inscrite ».
// VS Code n'enregistre les réglages d'une extension qu'au chargement de la
// fenêtre : un .vsix installé puis utilisé dans la foulée refuse l'écriture,
// sans que rien ne soit cassé. Le choix passe donc par un filet (mémoire de
// l'extension), réinscrit au démarrage suivant, et l'utilisateur n'est plus
// alerté pour une situation qui se répare toute seule.
const extSrc = readFileSync(join(ROOT, 'src', 'extension.ts'), 'utf8');
rows.push({
	name: 'éditeur SVG : filet de mémoire branché à l’activation',
	ok: /export function useSvgEditorMemory\(memory: vscode\.Memento\)/.test(panelSrc) &&
		/useSvgEditorMemory\(context\.globalState\)/.test(extSrc) &&
		/useSvgEditorMemory/.test(extSrc.slice(0, extSrc.indexOf('export function activate'))),
	detail: 'globalState non confiée au panneau',
});
{
	const corps = panelSrc.slice(panelSrc.indexOf('async function rememberSvgEditor'),
		panelSrc.indexOf('export async function chooseSvgEditor'));
	rows.push({
		name: 'éditeur SVG : le choix est rangé dans le filet AVANT d’écrire le réglage',
		ok: corps.indexOf('svgEditorMemory?.update(SVG_EDITOR_KEY') > 0 &&
			corps.indexOf('svgEditorMemory?.update(SVG_EDITOR_KEY') <
			corps.indexOf(".update('svgEditorPath'"),
		detail: 'le filet ne se pose qu’après l’échec',
	});
	rows.push({
		name: 'éditeur SVG : plus d’alerte quand le filet a retenu le choix',
		ok: /if \(svgEditorMemory\) \{[\s\S]*?return true;/.test(corps) &&
			corps.indexOf('if (svgEditorMemory) {') < corps.indexOf('could not save the SVG editor'),
		detail: 'la popup passe avant le filet',
	});
}
rows.push({
	name: 'éditeur SVG : le filet est relu et RÉINSCRIT au démarrage suivant',
	ok: /svgEditorMemory\?\.get<string>\(SVG_EDITOR_KEY\)/.test(panelSrc) &&
		/const filet = [\s\S]{0,120}await rememberSvgEditor\(filet\)/.test(panelSrc),
	detail: 'choix gardé mais jamais remis dans les réglages',
});

// --- Le module de détection, exécuté pour de vrai (aucune dépendance vscode) --
{
	const out = join(CACHE, 'detect.mjs');
	await esbuild({
		entryPoints: [join(ROOT, 'src', 'svgEditorDetect.ts')],
		bundle: true, format: 'esm', platform: 'node', external: ['node:*'], outfile: out,
	});
	const d = await import(pathToFileURL(out).href);
	const push = (name, ok, detail = '') => rows.push({ name, ok: !!ok, detail });

	push('détection : chemin entre guillemets du registre',
		d.parseShellCommandExe('"C:\\Program Files\\Inkscape\\bin\\inkscape.exe" "%1"')
			=== 'C:\\Program Files\\Inkscape\\bin\\inkscape.exe',
		'guillemets mal retirés');
	push('détection : chemin SANS guillemets, espaces compris',
		d.parseShellCommandExe('C:\\Program Files\\App\\mon app.exe %1')
			=== 'C:\\Program Files\\App\\mon app.exe',
		'coupé au premier espace');
	process.env.ProgramFiles ??= 'C:\\Program Files'; // absent hors Windows (conteneur Linux)
	push('détection : REG_EXPAND_SZ développé',
		d.parseShellCommandExe('"%ProgramFiles%\\Inkscape\\bin\\inkscape.exe" "%1"')
			=== `${process.env.ProgramFiles}\\Inkscape\\bin\\inkscape.exe`,
		'%ProgramFiles% laissé tel quel');
	push('détection : un éditeur est retenu, un simple visualiseur non',
		d.isUsableSvgEditor('C:\\x\\inkscape.exe') &&
		d.isUsableSvgEditor('/usr/bin/inkscape') &&
		!d.isUsableSvgEditor('C:\\x\\chrome.exe') &&
		!d.isUsableSvgEditor('C:\\x\\msedge.exe') &&
		!d.isUsableSvgEditor('C:\\x\\Code.exe'),
		'navigateur accepté ou éditeur refusé');
	push('détection : lancement direct d’un exécutable',
		JSON.stringify(d.svgEditorLaunch('C:\\x\\inkscape.exe', 'C:\\a.svg'))
			=== JSON.stringify({ cmd: 'C:\\x\\inkscape.exe', args: ['C:\\a.svg'] }),
		'ligne de lancement inattendue');
	// Les deux cas qu'un spawn direct rate (vérifiés quel que soit l'OS du banc,
	// via le nom de la fonction : le code de lancement est le même partout).
	push('détection : les cas .app / .bat sont prévus',
		/darwin.*\.app/s.test(detectSrc) && /open', args: \['-a'/.test(detectSrc) &&
		/\.\(bat\|cmd\)/.test(detectSrc) && /ComSpec/.test(detectSrc),
		'paquet macOS ou script Windows non traités');
	const found = await d.detectSvgEditor();
	push('détection : éditeur du système trouvé sur cette machine',
		found === null || (existsSync(found) && d.isUsableSvgEditor(found)),
		`chemin invalide : ${found}`);
	console.log(`   (éditeur SVG trouvé ici : ${found ?? 'aucun'})`);
}
let fail = 0;
for (const r of rows) {
	if (!r.ok) fail++;
	console.log(`${r.ok ? '✅' : '❌'} ${r.name}${r.detail && !r.ok ? ` — ${r.detail}` : ''}`);
}
console.log(fail
	? `creator-ui : ${fail} échec(s).`
	: `creator-ui : ${rows.length} contrôles OK — zone transistor, retouche externe, zones ajustables, contrôle à la demande.`);
process.exit(fail ? 1 : 0);
