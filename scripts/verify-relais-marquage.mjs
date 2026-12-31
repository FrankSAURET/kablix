// Banc : inscription de la tension de bobine d'un relais de BIBLIOTHÈQUE (SRD).
//
// Le paquet `relais-srd.kompix` calcule son dessin par `shape.mjs` (« 12VDC »
// à 12 V), mais Kablix pose sur la feuille le `schema.svg` figé à 5 V. Depuis
// v2026.11.5.493, `custom-part.mts` fait suivre à chaque `<text>` « <n>VDC »
// la propriété que désigne `sim.voltage` (`$voltage`) — recette A11.6.
//
// Deux sources du même composant : le paquet de Kompix Editor, et la copie
// embarquée dans le test `relais-srd-uno.projix` (lue seulement), car c'est
// celle-là que Frank ouvre.
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { lireKompix } from './_lire-kompix.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const CACHE = join(ROOT, 'node_modules', '.cache-relais-marquage');
mkdirSync(CACHE, { recursive: true });

let failures = 0;
function check(label, ok, detail = '') {
	console.log(`${ok ? '  ✓' : '  ✗'} ${label}${!ok && detail ? ` — ${detail}` : ''}`);
	if (!ok) failures++;
}

const paquet = await lireKompix('editor:relais-srd');
console.log('Paquet relais-srd :');
check('le bloc sim désigne la propriété de tension ($voltage)', paquet.sim?.voltage === '$voltage', JSON.stringify(paquet.sim));
check('le dessin figé porte « 5VDC »', />5VDC</.test(paquet.svg), '');

// Copie embarquée dans le test (lecture seule).
let embarque = null;
const projix = join(ROOT, 'testkablix', 'Arduino', 'relais-srd-uno', 'relais-srd-uno.projix');
if (existsSync(projix)) {
	const zip = await JSZip.loadAsync(readFileSync(projix));
	const diag = JSON.parse(await zip.file('diagram.json').async('string'));
	embarque = (diag.customParts ?? []).find((c) => c.type === 'relais-srd') ?? null;
}
check('copie embarquée dans relais-srd-uno.projix trouvée', !!embarque, projix);

const entry = `
import { partDef, registerCustomPart } from '../../src/webview/diagram/catalog.mjs';
import '../../src/webview/composants/custom-part.mjs';
const checks = [];
const check = (name, ok, detail = '') => checks.push({ name, ok: !!ok, detail: String(detail) });
const sources = ${JSON.stringify({ paquet: { ...paquet, behaviorScript: undefined }, embarque })};
const textes = (el) => Array.from(el.shadowRoot.querySelectorAll('text')).map((t) => t.textContent.trim());
const attendre = () => new Promise((r) => setTimeout(r, 0));
async function run() {
	for (const [nom, data] of Object.entries(sources)) {
		if (!data) continue;
		registerCustomPart(data);
		const el = document.createElement('kablix-custom-part');
		document.body.appendChild(el);
		el.definition = partDef('relais-srd');
		check(nom + ' : au départ « 5VDC », « SRD » intact', textes(el).includes('5VDC') && textes(el).includes('SRD'), textes(el));
		el.setAttribute('prm_voltage', '12');
		await attendre();
		check(nom + ' : propriété à 12 → « 12VDC »', textes(el).includes('12VDC') && !textes(el).includes('5VDC'), textes(el));
		el.setAttribute('prm_voltage', '24');
		await attendre();
		check(nom + ' : propriété à 24 → « 24VDC », « SRD » intact', textes(el).includes('24VDC') && textes(el).includes('SRD'), textes(el));
		// Retouche de la définition (réaffectée par l'éditeur) : l'inscription reste juste.
		el.definition = partDef('relais-srd');
		await attendre();
		check(nom + ' : définition réaffectée → « 24VDC » gardé', textes(el).includes('24VDC'), textes(el));
		el.remove();
	}
	// Un composant de bibliothèque sans tension de bobine : rien ne change.
	registerCustomPart({ type: 'essai-vdc', label: 'essai', kind: 'led',
		svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><text>9VDC</text></svg>',
		pins: [] });
	const autre = document.createElement('kablix-custom-part');
	document.body.appendChild(autre);
	autre.definition = partDef('essai-vdc');
	autre.setAttribute('prm_voltage', '12');
	await attendre();
	check('composant sans sim.voltage : « 9VDC » intact', textes(autre).includes('9VDC'), textes(autre));
}
function rendre() {
	const out = document.createElement('pre');
	out.id = 'measures';
	out.textContent = JSON.stringify(checks);
	document.body.appendChild(out);
}
run().then(rendre, (e) => {
	checks.push({ name: 'exception : ' + (e && e.message), ok: false, detail: String(e && e.stack).slice(0, 400) });
	rendre();
});
`;
writeFileSync(join(CACHE, 'e.mjs'), entry);
const b = await esbuild.build({
	entryPoints: [join(CACHE, 'e.mjs')], bundle: true, format: 'iife', write: false,
	loader: { '.svg': 'text', '.webp': 'dataurl' }, absWorkingDir: ROOT, logLevel: 'silent',
});
writeFileSync(join(CACHE, 'p.html'),
	`<!doctype html><meta charset=utf8><body><script>${b.outputFiles[0].text}</script></body>`);
const chrome = [
	process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
].find(existsSync);
console.log('Dessin dans le navigateur (Chrome headless) :');
if (!chrome) {
	console.log('  – Chrome introuvable, dessin non vérifié');
} else {
	const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox',
		'--virtual-time-budget=10000', '--dump-dom',
		`file:///${join(CACHE, 'p.html').replace(/\\/g, '/')}`],
		{ encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
	const m = dom.match(/<pre id="measures"[^>]*>([\s\S]*?)<\/pre>/);
	if (!m) check('mesures relevées', false, 'aucune mesure dans le DOM');
	else for (const r of JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'))) {
		check(r.name, r.ok, r.detail);
	}
}

// Contacts : NO au nord, NF au sud (paquet 2026.12.4). Les deux projets d'essai
// portent leur propre copie du SRD : elle doit suivre le paquet, et le fil de
// la LED doit partir de NO, que le relais ferme en collant.
console.log('Contacts NO et NF des projets d\'essai :');
// KABLIX_TESTS : autre dossier de projets, pour la contre-épreuve.
const TESTS = process.env.KABLIX_TESTS ?? join(ROOT, 'testkablix');
const patte = (def, nom) => def.pins.find((p) => p.name === nom);
check('paquet : NO au nord, NF au sud', patte(paquet, 'NO').y < patte(paquet, 'NF').y, JSON.stringify(paquet.pins));
const sortie = join(CACHE, 'modele.mjs');
await esbuild.build({
	stdin: {
		contents: "export * as model from './src/webview/diagram/model.mts';\n"
			+ "export * as catalog from './src/webview/diagram/catalog.mjs';\n",
		resolveDir: ROOT, loader: 'ts',
	},
	outfile: sortie, bundle: true, platform: 'node', format: 'esm', logLevel: 'silent',
});
const { model, catalog } = await import(`${pathToFileURL(sortie).href}?t=${Date.now()}`);
/** Contacts fermés d'un relais, ponts résolus comme dans sim.mts (point fixe). */
function contacts(diag, repere, broche, haut, vcc) {
	const lire = (p) => haut && p === broche;
	model.setActiveBridges([]);
	let ponts = [];
	for (let tour = 0; tour < 3; tour++) {
		ponts = model.commandedBridges(diag, lire, vcc);
		model.setActiveBridges(ponts);
	}
	model.setActiveBridges([]);
	return ponts.filter((p) => p.partId === repere).map((p) => [p.a, p.b].sort().join('-')).join(',');
}
for (const [nom, fichier, broche, vcc] of [
	['relais-srd-uno', join('Arduino', 'relais-srd-uno', 'relais-srd-uno.projix'), '8', 5],
	['relais-srd-pico', 'relais-srd-pico.projix', 'GP15', 3.3],
]) {
	const zip = await JSZip.loadAsync(readFileSync(join(TESTS, fichier)));
	const diag = JSON.parse(await zip.file('diagram.json').async('string'));
	const copie = diag.customParts.find((c) => c.type === 'relais-srd');
	check(`${nom} : pattes de la copie = paquet`, JSON.stringify(copie.pins) === JSON.stringify(paquet.pins), JSON.stringify(copie.pins));
	check(`${nom} : dessin de la copie = paquet`, copie.svg === paquet.svg);
	const tensions = (def) => def.params.find((p) => p.name === 'voltage')?.choices?.join();
	check(`${nom} : tensions de la copie = paquet`, tensions(copie) === tensions(paquet), tensions(copie));
	catalog.registerCustomPart(copie);
	// Le fil de NO sort à la hauteur de la patte : pas de tracé en biais.
	const rl1 = diag.parts.find((p) => p.id === 'Rl1');
	const fil = diag.wires.find((w) => [w.a, w.b].some((e) => e.partId === 'Rl1' && e.pin === 'NO'));
	const pts = fil?.points ?? [];
	const coude = fil?.a.partId === 'Rl1' ? pts[0] : pts[pts.length - 1];
	check(`${nom} : le fil de la LED part de NO, à l'horizontale`,
		!!coude && Math.abs(coude.y - (rl1.y + patte(copie, 'NO').y)) < 0.5, JSON.stringify(fil));
	const repos = contacts(diag, 'Rl1', broche, false, vcc);
	const colle = contacts(diag, 'Rl1', broche, true, vcc);
	check(`${nom} : au repos, Rl1 ferme Com-NF seulement`, repos === 'Com-NF', repos);
	check(`${nom} : collé, Rl1 ferme Com-NO seulement`, colle === 'Com-NO', colle);
}

console.log(failures === 0 ? 'RESULTAT: OK' : `RESULTAT: ${failures} échec(s)`);
process.exit(failures === 0 ? 0 : 1);
