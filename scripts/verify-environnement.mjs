// Banc : l'ENVIRONNEMENT PROGRAMMÉ (texte « quand : quoi = combien »).
//
// LA DEMANDE (Frank, 19/12/2026) : « Ajouter une possibilité de programmer
// l'environnement. […] On doit pouvoir modifier tous les paramètres physiques.
// […] Le fichier environnement.txt doit rappeler tout ça. Il se crée au double
// clic sur le bouton environnement. »
//
// 1. La lecture du texte et le déroulé, en Node, à l'heure qu'on veut.
// 2. L'aller-retour de `environnement.phys` dans le .projix, la complétion et
//    la déclaration du langage (les couleurs elles-mêmes se regardent dans VS Code).
// 3. Vrais HTML, CSS et sim.mts dans Chrome, VRAIE souris (CDP) : clic,
//    double-clic, simulation, curseur pris à la main, pause, arrêt.
//
// Contre-épreuve : `node scripts/verify-environnement.mjs --ancien` prend les
// fichiers du lot dans HEAD — le banc DOIT alors échouer.
import esbuild from 'esbuild';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-environnement-'));
const PORT = 9442; // port propre à ce banc : les bancs CDP tournent en parallèle

let ok = 0;
const echecs = [];
const check = (cond, titre, detail = '') => {
	if (cond) { ok++; console.log(`  ✓ ${titre}`); return; }
	echecs.push(titre);
	console.log(`  ✗ ${titre}${detail === '' ? '' : ` — ${detail}`}`);
};
const egal = (vu, voulu, titre) => check(JSON.stringify(vu) === JSON.stringify(voulu), titre, `vu ${JSON.stringify(vu)}`);
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

const ANCIEN = process.argv.includes('--ancien');
const LOT = ['src/webview-html.ts', 'src/webview/sim.mts', 'src/webview/diagram/editor.mts', 'src/projix.ts',
	'src/webview/composants/custom-part.mts', 'src/webview/composants/pir-motion-sensor-element.mts',
	'src/webview/diagram/environnement.mts', 'src/environnement-saisie.ts'];
if (ANCIEN) console.log('(contre-épreuve : fichiers du lot en version HEAD)');
const sources = {
	name: 'sources',
	setup(b) {
		b.onLoad({ filter: /[\\/]src[\\/].*\.m?ts$/ }, (args) => {
			const rel = relative(ROOT, args.path).replace(/\\/g, '/');
			const ancien = ANCIEN && LOT.includes(rel);
			if (!ancien && rel !== 'src/webview/sim.mts') return undefined;
			let contents = ancien
				? execFileSync('git', ['show', `HEAD:${rel}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
				: readFileSync(args.path, 'utf8');
			if (rel === 'src/webview/sim.mts') contents += '\n(window as unknown as Record<string, unknown>).__editor = editor;\n';
			return { contents, loader: 'ts', resolveDir: dirname(args.path) };
		});
	},
};
const fauxVscode = {
	name: 'faux-vscode',
	setup(b) {
		b.onResolve({ filter: /^vscode$/ }, () => ({ path: 'vscode', namespace: 'faux' }));
		b.onLoad({ filter: /.*/, namespace: 'faux' }, () => ({
			contents: [
				'export const l10n = { t: (s, ...a) => String(s).replace(/\\{(\\d+)\\}/g, (_, i) => a[i]) };',
				'export const Uri = { joinPath: (...p) => p.join("/") };',
				'export const workspace = { getConfiguration: () => ({ get: () => undefined }) };',
				'export const env = { language: "en" };',
				'export const extensions = { getExtension: () => ({ packageJSON: {} }) };',
				'export const ExtensionMode = { Production: 1, Development: 2, Test: 3 };',
			].join('\n'),
			loader: 'js',
		}));
	},
};
const CHARGEURS = { '.svg': 'text', '.webp': 'dataurl', '.png': 'dataurl', '.gif': 'dataurl', '.mp4': 'dataurl', '.ico': 'dataurl' };
/** Compile un bout de TypeScript pour Node et l'importe. */
const importer = async (nom, contents) => {
	const r = await esbuild.build({
		stdin: { contents, resolveDir: ROOT, loader: 'ts' },
		bundle: true, format: 'esm', write: false, platform: 'node', logLevel: 'silent', loader: CHARGEURS,
		banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
		plugins: [fauxVscode, sources], absWorkingDir: ROOT,
	});
	writeFileSync(join(tmp, `${nom}.mjs`), r.outputFiles[0].text);
	return import(pathToFileURL(join(tmp, `${nom}.mjs`)).href);
};

const p = (pid, type, x = 0, y = 0, attrs = {}) => ({ id: pid, type, x, y, attrs });

// --- 1. Le texte --------------------------------------------------------------
console.log('Lecture du texte');
const M = await importer('texte', `
	export * from './src/webview/diagram/environnement.mts';
	export { initLocale } from './src/webview/i18n.mts';
`);
const PARTS = [
	p('U1', 'uno'), p('Capt1', 'dht22', 0, 0, { temperature: '20', humidity: '50' }), p('Capt2', 'dht11', 0, 0, { temperature: '20', humidity: '50' }),
	p('L1', 'ldr', 0, 0, { lux: '500' }), p('sonar1', 'hcsr04'), p('pir1', 'pir'), p('R1', 'resistor'),
];
const EXEMPLE = `# Serre : le soleil se lève, puis quelqu'un approche
0s      : température = 18 ; humidité = 60 ; lumière = 0
5s-15s  : lumière = 800
5s-25s  : température = 32,5
12s     : son = 90
20s-23s : sonar1.distance = 15
25s     : pir1.présence = oui
40s     : répéter
`;
M.initLocale('fr');
const exemple = M.analyser(EXEMPLE, PARTS);
egal(exemple.erreurs, [], 'l’exemple validé par Frank se lit sans erreur');
egal([exemple.evenements.length, exemple.periode], [8, 40000], 'il donne huit réglages et une reprise à 40 s');
const forme = (texte) => M.analyser(texte, PARTS).evenements.map((e) => [e.debut, e.fin, e.composant, e.grandeur, e.valeur]);
egal(forme('5S:TEMPERATURE=32.5'), forme('  5 s  :  Température  =  32,5 °C '), 'accents, majuscules, espaces, virgule et unité sont libres');
egal(forme('5 : light = 10'), [[5000, 5000, null, forme('5s : lumière = 10')[0][3], 10]], 'sans unité : des secondes ; les mots anglais passent aussi');
egal(forme('200ms : son = 1\n1min : son = 2\n1,5s : son = 3').map((e) => e[0]), [200, 1500, 60000], 'ms, s, min ; l’ordre des lignes est libre');
egal(forme('5-15s : son = 1')[0].slice(0, 2), [5000, 15000], '« 5-15s » vaut « 5s-15s »');
egal(forme('30-1min : son = 1')[0]?.slice(0, 2), [30000, 60000], '« 30-1min » vaut « 30s-1min » : sans unité, des secondes');
egal(forme('200-800ms : son = 1')[0]?.slice(0, 2), [200, 800], '« 200-800ms » : des secondes tomberaient après la fin, donc des ms');
egal(forme('1min30 : son = 1\n2 MIN 5 s : son = 2\n1min30-2min : son = 3\n30-1min30s : son = 4').map((e) => e.slice(0, 2)), [[30000, 90000], [90000, 90000], [90000, 120000], [125000, 125000]], '« 1min30 », « 2 min 5 s », seuls ou dans un intervalle');
for (const l of ['1min90', '1min500ms', '1,5min30']) egal(M.analyser(`${l} : son = 1`, PARTS).erreurs.length, 1, `« ${l} » : refusé`);
egal(forme('0s : CAPT1.Température = 25')[0][2], 'capt1', 'le repère du composant se lit sans égard aux majuscules');
egal(forme('# rien\n\n   \n5s : son = 3 # bruit : fort = oui').length, 1, 'commentaires et lignes vides ignorés');

/** Une seule erreur attendue : message, et bout de ligne souligné. */
const fautif = (ligne, motif, souligne) => {
	const { erreurs } = M.analyser(ligne, PARTS);
	const e = erreurs[0];
	check(erreurs.length === 1 && motif.test(e.message) && ligne.slice(e.debut, e.fin) === souligne,
		`« ${ligne} » → ${e?.message}`, JSON.stringify(erreurs));
};
fautif('5s température = 20', /Il manque « : »/, '5s température = 20');
fautif('bientôt : son = 2', /Instant incompris/, 'bientôt');
fautif('9s-5s : son = 2', /après son début/, '9s-5s');
fautif('9-5s : son = 2', /après son début/, '9-5s');
fautif('5s : ', /Rien après/, '5s :');
fautif('5s : son', /Il manque « = »/, 'son');
fautif('5s : chaleur = 2', /Grandeur inconnue « chaleur ».*température/, 'chaleur');
fautif('5s : distance = 2', /écrire « sonar1\.distance »/, 'distance');
fautif('5s : sonar9.distance = 2', /Aucun composant « sonar9 »/, 'sonar9');
fautif('5s : R1.distance = 2', /rien à régler/, 'distance');
fautif('5s : sonar1.son = 2', /n'a pas de « son »/, 'son');
fautif('5s : pir1.présence = 2', /« oui » ou « non »/, '2');
fautif('5s-8s : pir1.présence = oui', /pas un intervalle/, '5s-8s');
fautif('5s : son = fort', /nombre est attendu/, 'fort');
fautif('5s : lumière = 20 °C', /Unité attendue : lx/, '20 °C');
fautif('0s : répéter', /après 0s/, 'répéter');
egal(M.analyser('5s : répéter\n9s : son = 4', PARTS).erreurs.map((e) => [e.ligne, e.message]), [[1, 'Jamais atteint : tout recommence avant cet instant.']], 'une ligne après « répéter » est signalée');
egal(M.analyser('faux\n5s : son = 4', PARTS).evenements.length, 1, 'une ligne fausse n’arrête pas les autres');

// --- 2. Le déroulé, à l'heure qu'on veut ----------------------------------------
console.log('Déroulé');
const banc = (texte) => {
	const valeurs = new Map();
	const depart = { temperature: 20, humidity: 50, lux: 500, distance: 200, presence: 0 };
	const cle = (c) => `${c.partId}.${c.prop}`;
	const acces = { lire: (c) => valeurs.get(cle(c)) ?? depart[c.prop], ecrire: (c, v) => valeurs.set(cle(c), v) };
	const ex = new M.Execution(M.analyser(texte, PARTS), PARTS, acces);
	return { ex, valeurs, v: (k) => valeurs.get(k) ?? depart[k.split('.')[1]] };
};
{
	const { ex, v, valeurs } = banc(EXEMPLE);
	ex.avancer(0);
	egal([v('Capt1.temperature'), v('Capt2.temperature'), v('Capt1.humidity'), v('L1.lux')], [18, 18, 60, 0], '0s : toute la carte est réglée');
	ex.avancer(10000);
	egal(v('L1.lux'), 400, '5s-15s : à mi-chemin à 10 s');
	ex.avancer(21500);
	egal(v('L1.lux'), 800, 'la valeur d’arrivée est atteinte, puis tenue');
	check(v('sonar1.distance') < 200 && v('sonar1.distance') > 15, 'la distance part de la valeur en cours', v('sonar1.distance'));
	ex.avancer(26000);
	egal([v('Capt1.temperature'), v('sonar1.distance'), v('pir1.presence')], [32.5, 15, 1], 'à 26 s tout est arrivé');
	ex.avancer(40010);
	egal([v('Capt1.temperature'), v('L1.lux'), v('pir1.presence'), v('sonar1.distance')], [18, 0, 0, 200], '40s : tout recommence, réglages propres compris');
	valeurs.set('L1.lux', 777);
	ex.avancer(43000);
	egal(v('L1.lux'), 777, 'un curseur pris à la main garde la main');
	ex.avancer(50000);
	check(v('L1.lux') > 777 && v('L1.lux') < 800, 'jusqu’à la prochaine ligne, qui repart de là', v('L1.lux'));
	ex.terminer();
	egal([v('Capt1.temperature'), v('L1.lux')], [20, 500], 'coupé : les valeurs de départ reviennent');
}
{
	const { ex, v } = banc('0s : température = 70 ; capt1.température = 25\n2s : température = 60');
	ex.avancer(3000);
	egal([v('Capt1.temperature'), v('Capt2.temperature')], [25, 50], 'le réglage d’un composant prime ; hors plage, le DHT11 reste à 50');
}
{
	const { ex, v } = banc('1s-3s : lumière = 0\n2s : lumière = 900');
	ex.avancer(1999);
	check(v('L1.lux') < 260 && v('L1.lux') >= 250, 'variation en cours', v('L1.lux'));
	ex.avancer(5000);
	egal(v('L1.lux'), 900, 'une ligne plus récente remplace la variation en cours, même sautée d’un coup');
}

// --- 3. Le modèle créé au double-clic ---------------------------------------------
console.log('Texte créé');
for (const [langue, parts] of [['fr', PARTS], ['en', PARTS], ['fr', [p('U1', 'uno')]], ['fr', [p('pir1', 'pir')]]]) {
	M.initLocale(langue);
	const texte = M.modeleEnvironnement(parts);
	const a = M.analyser(texte, parts);
	egal(a.erreurs, [], `(${langue}, ${parts.length} composant(s)) se lit sans erreur, ${a.evenements.length} réglage(s)`);
	check(parts.length === 1 && parts[0].type === 'uno' ? a.evenements.length === 0 : a.evenements.length > 0 && a.periode > 0, '  et son exemple fonctionne tout de suite');
}
M.initLocale('fr');
const modele = M.modeleEnvironnement(PARTS);
for (const mot of ['quand : quoi = combien', '5s-15s', 'répéter', 'commentaire', 'ms, s ou min', 'oui / non', 'TOUTE LA CARTE', 'UN SEUL COMPOSANT', 'À LA MAIN', 'soulignée', 'sonar1.distance', 'pir1.présence'])
	check(modele.includes(mot), `il rappelle « ${mot} »`);

// --- 4. Dans le .projix --------------------------------------------------------------
console.log('Fichier projet');
try {
	const P = await importer('projix', `export * from './src/projix.ts'; export { default as JSZip } from 'jszip';`);
	const diagram = { parts: PARTS, wires: [], environnement: { actif: true, texte: EXEMPLE } };
	const manifest = { format: 'projix', version: 1, app: 'test', board: 'uno', createdAt: '' };
	const octets = await P.packProject({ manifest, diagramJson: JSON.stringify(diagram) });
	const zip = await P.JSZip.loadAsync(octets);
	check((await zip.file('environnement.phys')?.async('string')) === EXEMPLE, 'environnement.phys est un vrai fichier de l’archive');
	const relu = await P.unpackProject(octets);
	egal(relu.diagram.environnement, { actif: true, texte: EXEMPLE }, 'il revient à l’identique à l’ouverture');
	const sans = await P.JSZip.loadAsync(await P.packProject({ manifest, diagramJson: JSON.stringify({ parts: PARTS, wires: [] }) }));
	check(!sans.file('environnement.phys'), 'un projet sans environnement n’a pas ce fichier');
	// Projet de la v364 : même texte, sous l'ancien nom.
	zip.remove('environnement.phys');
	zip.file('environnement.txt', EXEMPLE);
	const vieux = await P.unpackProject(await zip.generateAsync({ type: 'uint8array' }));
	egal(vieux.diagram.environnement, { actif: true, texte: EXEMPLE }, 'un projet de la v364 (environnement.txt) se relit');
} catch (err) {
	check(false, 'aller-retour du projet', err?.stack ?? String(err));
}

// --- Langage -----------------------------------------------------------------------
console.log('Langage');
{
	const { languages, grammars } = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).contributes;
	const langue = languages.find((l) => l.id === 'kablix-phys');
	const couleurs = grammars.find((g) => g.language === 'kablix-phys');
	check(langue?.extensions.includes('.phys'), 'les fichiers .phys ont leur langage');
	const grammaire = JSON.parse(readFileSync(join(ROOT, couleurs.path), 'utf8'));
	egal(grammaire.scopeName, couleurs.scopeName, 'sa grammaire est lisible et porte le nom déclaré');
	egal(JSON.parse(readFileSync(join(ROOT, langue.configuration), 'utf8')).comments.lineComment, '#', 'Ctrl+/ commente avec #');
}

// --- Complétion --------------------------------------------------------------------
console.log('Complétion');
{
	const C = await importer('saisie', `export * from './src/environnement-saisie.ts';`);
	const textes = { immediat: 'd’un coup', intervalle: 'peu à peu', repeter: 'reprise', aucun: 'aucun', minimum: 'minimum', maximum: 'maximum' };
	M.initLocale('fr');
	const voc = M.vocabulaire(PARTS);
	/** `|` marque le curseur. Rend les lignes obtenues en acceptant chaque proposition. */
	const acceptees = (texte, v = voc) => {
		const col = texte.indexOf('|');
		const ligne = texte.replace('|', '');
		return C.proposer(ligne, col, v, textes).map((x) => ligne.slice(0, x.debut) + x.insertion + ligne.slice(col));
	};
	egal(acceptees('|'), ['0s : ', '5s : ', '5s-15s : '], 'ligne vide : des instants');
	egal(acceptees('5|'), ['5s : ', '5s-', '5min : ', '5min-', '5ms : ', '5ms-'], 'un nombre : ses unités');
	egal(acceptees('5s-|'), ['5s-15s : '], '« 5s- » : une fin d’intervalle');
	egal(acceptees('5s-20|'), ['5s-20s : ', '5s-20min : '], '« 5s-20 » : ses unités, sauf celles qui finiraient avant le début');
	egal(acceptees('5-|'), ['5s-15s : '], '« 5- » : l’unité du départ s’écrit');
	egal(acceptees('30-1|'), ['30s-1min : '], '« 30-1 » : 30s-1min est proposé');
	// Frank, 20/12/2026 : « capt » en début de ligne, sans instant, ne donnait rien.
	egal(acceptees('capt|'), ['0s : Capt1.', '0s : Capt2.'], 'sans instant : les composants, et « 0s : » est ajouté');
	egal(acceptees('Capt2.|'), ['0s : Capt2.température = ', '0s : Capt2.humidité = '], 'sans instant, après « Capt2. » : température et humidité');
	egal(acceptees('Capt2.hu|'), ['0s : Capt2.humidité = '], '« Capt2.hu » : humidité');
	egal(acceptees('  lum|'), ['  0s : lumière = '], 'une grandeur aussi, retrait conservé');
	egal(acceptees('5s capt|'), ['5s : Capt1.', '5s : Capt2.'], '« 5s capt » : le « : » oublié est ajouté');
	egal(acceptees('5-15s lum|'), ['5-15s : lumière = '], 'derrière un intervalle aussi');
	egal(acceptees('1min30|'), ['1min30 : ', '1min30-'], '« 1min30 » : un instant, ou un départ');
	egal(acceptees('1min30-|'), ['1min30-2min : '], '« 1min30- » : la minute suivante');
	egal(acceptees('1min30-2|'), ['1min30-2min : '], '« 1min30-2 » : 2 s tomberait avant');
	egal(acceptees('30-1min30|'), ['30s-1min30 : '], '« 30-1min30 » : l’unité du départ s’écrit');
	egal(acceptees('1min30 lum|'), ['1min30 : lumière = '], '« 1min30 lum » : « : » ajouté');
	egal(acceptees('40s rép|'), ['40s : répéter'], '« 40s rép » : répéter');
	egal(acceptees('rép|'), [], '« rép » sans instant : rien, répéter à 0s serait faux');
	egal(acceptees('5| : son = 2')[0], '5s : son = 2', '« : » déjà là : pas doublé');
	egal(acceptees('5s : TEMP|'), ['5s : température = '], 'sans accents ni égard aux majuscules');
	egal(acceptees('5s :lum|'), ['5s : lumière = '], 'espace ajouté après « : »');
	egal(acceptees('5s : light|'), ['5s : lumière = '], 'le mot anglais mène au français');
	const tout = acceptees('5s : |');
	for (const l of ['5s : température = ', '5s : Capt1.', '5s : sonar1.', '5s : pir1.', '5s : répéter']) check(tout.includes(l), `après « : » : « ${l} »`, JSON.stringify(tout));
	check(!tout.some((l) => l.includes('R1') || l.includes('U1')), 'pas un composant sans réglage');
	check(tout.indexOf('5s : gaz = ') > tout.indexOf('5s : lumière = '), 'les grandeurs que rien ne mesure viennent après');
	check(acceptees('5s : son = 2 ; |').includes('5s : son = 2 ; lumière = ') && !acceptees('5s : son = 2 ; |').some((l) => l.includes('répéter')), 'après « ; » : les grandeurs, pas « répéter »');
	check(!acceptees('5s-9s : |').some((l) => l.includes('répéter')), 'ni dans un intervalle');
	egal(acceptees('5s : capt1.|'), ['5s : capt1.température = ', '5s : capt1.humidité = '], 'après « Capt1. » : ses deux grandeurs');
	egal(acceptees('5s : pir1.|'), ['5s : pir1.présence = '], 'après « pir1. » : la sienne');
	egal(acceptees('5s : pir1.présence = |'), ['5s : pir1.présence = oui', '5s : pir1.présence = non'], 'oui ou non');
	egal(acceptees('5s : pir1.présence = o|'), ['5s : pir1.présence = oui'], '« o » : oui');
	egal(acceptees('5s : sonar1.distance =|'), ['5s : sonar1.distance = 2 cm', '5s : sonar1.distance = 400 cm'], 'les deux bornes, avec l’unité');
	for (const l of ['5s : son = 20|', '5s : répéter|', '5s : pir1.présence = oui|', '5s : R1.|', '# 5|', '5s : son = 2 # |', 'bientôt|']) egal(acceptees(l), [], `« ${l} » : rien à proposer, Entrée passe à la ligne`);
	egal([C.proposer('5', 1, undefined, textes).length, C.proposer('5s : ', 5, undefined, textes).length], [6, 0], 'sans atelier ouvert : les instants seulement');
	// Tout ce qui est proposé doit se lire sans erreur.
	const finir = (l, n = 0) => (n > 6 ? [l] : C.proposer(l, l.length, voc, textes).flatMap((x) => {
		const suivante = l.slice(0, x.debut) + x.insertion;
		return x.suite ? finir(suivante, n + 1) : [suivante];
	}));
	const lignes = finir('7s : ');
	const ratees = lignes.filter((l) => M.analyser(l, PARTS).erreurs.length > 0 && !/= $/.test(l));
	check(lignes.length > 15 && ratees.length === 0, `les ${lignes.length} lignes bâties de proposition en proposition se lisent sans erreur`, JSON.stringify(ratees));
	M.initLocale('en');
	egal(C.proposer('5s : pir1.', 10, M.vocabulaire(PARTS), textes)[0].insertion, 'presence = ', 'en anglais, des mots anglais');
	M.initLocale('fr');
}

// --- 5. Dans la page --------------------------------------------------------------------
console.log('Page, vraie souris');
const { buildWebviewHtml } = await importer('html', `export * from './src/webview-html.ts';`);
let html = buildWebviewHtml({ asWebviewUri: (u) => String(u), cspSource: 'file:' }, pathToFileURL(ROOT).href);
const bundle = await esbuild.build({
	entryPoints: [join(ROOT, 'src', 'webview', 'sim.mts')],
	bundle: true, format: 'iife', write: false, logLevel: 'silent',
	define: { __BUILD_NUMBER__: JSON.stringify('test') }, loader: CHARGEURS,
	plugins: [sources], absWorkingDir: ROOT,
});
writeFileSync(join(tmp, 'pont.js'), `
window.__msgs = [];
window.__err = [];
window.addEventListener('error', (e) => window.__err.push('ERR ' + e.message));
window.acquireVsCodeApi = () => ({ postMessage: (m) => window.__msgs.push(m), getState: () => undefined, setState: () => {} });
`);
writeFileSync(join(tmp, 'bundle.js'), bundle.outputFiles[0].text);
html = html
	.replace(/<script[^>]*src="[^"]*webview\.js"[^>]*>[\s\S]*?<\/script>/, '<script src="pont.js"></scr' + 'ipt><script src="bundle.js"></scr' + 'ipt>')
	.replace(/<link[^>]*styles\.css[^>]*>/, () => `<style>${readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8')}</style>`)
	.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
writeFileSync(join(tmp, 'p.html'), html);

const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome) {
	console.log('  ✗ Chrome introuvable — le banc n’a pas pu tourner');
	process.exit(1);
}
const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--allow-file-access-from-files',
	`--remote-debugging-port=${PORT}`, `--user-data-dir=${join(tmp, 'profil')}`, '--window-size=1700,1100',
	pathToFileURL(join(tmp, 'p.html')).href], { stdio: 'ignore' });
let ws = null;
try {
	let liste = null;
	for (let i = 0; i < 120 && !liste; i++) {
		try { liste = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); } catch { await attendre(250); }
	}
	if (!liste) throw new Error('Chrome ne répond pas sur le port de mise au point');
	ws = new WebSocket(liste.find((x) => x.type === 'page').webSocketDebuggerUrl);
	let id = 0;
	const attentes = new Map();
	ws.addEventListener('message', (e) => {
		const m = JSON.parse(e.data);
		if (m.id && attentes.has(m.id)) { attentes.get(m.id)(m); attentes.delete(m.id); }
	});
	await new Promise((r) => ws.addEventListener('open', r, { once: true }));
	const cdp = (method, params = {}) => new Promise((res) => {
		const n = ++id;
		attentes.set(n, res);
		ws.send(JSON.stringify({ id: n, method, params }));
	});
	const ev = async (expr) => {
		const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
		if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 600));
		return r.result?.result?.value;
	};
	const appui = async ({ x, y }, clickCount) => {
		const base = { x, y, button: 'left', clickCount };
		await cdp('Input.dispatchMouseEvent', { ...base, type: 'mousePressed', buttons: 1 });
		await cdp('Input.dispatchMouseEvent', { ...base, type: 'mouseReleased', buttons: 0 });
	};
	const viser = ({ x, y }) => cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, buttons: 0 });
	const clic = async (c) => { await viser(c); await appui(c, 1); await attendre(200); };
	const doubleClic = async (c) => { await viser(c); await appui(c, 1); await appui(c, 2); await attendre(250); };
	const centre = (expr) => ev(`(() => { const r = (${expr}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
	const hote = async (msg, ms = 250) => { await ev(`window.postMessage(${JSON.stringify(msg)}, '*')`); await attendre(ms); };
	const prop = (pid, nom) => ev(`Number(window.__editor.elementOf('${pid}')['${nom}'])`);
	const attr = (pid, a) => ev(`window.__editor.diagram.parts.find((q) => q.id === '${pid}')?.attrs?.['${a}']`);
	const bouton = () => centre(`document.getElementById('toggle-environnement')`);
	const allume = () => ev(`document.getElementById('toggle-environnement').classList.contains('is-on')`);
	const env = () => ev('({ ...window.__editor.environnement })');
	const messages = (type) => ev(`window.__msgs.filter((m) => m?.type === '${type}')`);
	const oublier = () => ev('void (window.__msgs.length = 0)');
	const stop = async () => { await clic(await centre(`document.getElementById('stop')`)); await attendre(300); };
	/** Attend qu'une propriété vérifie une condition (la machine peut être chargée). */
	const jusqua = async (pid, nom, cond, ms = 20000) => {
		const fin = Date.now() + ms;
		let v;
		do { v = await prop(pid, nom); if (cond(v)) return v; await attendre(40); } while (Date.now() < fin);
		return v;
	};

	for (let i = 0; i < 150; i++) {
		if (await ev('(window.__msgs || []).some((m) => m && m.type === "ready")')) break;
		await attendre(200);
	}
	const perso = {
		type: 'porte-perso', label: 'porte', kind: 'decor', pins: [{ name: '1', x: 10, y: 30 }],
		svg: '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="40" viewBox="0 0 60 40"><rect width="60" height="40" fill="#ccc"/></svg>',
		control: { type: 'switch', label: 'Porte' },
	};
	const sol = { ...perso, type: 'soil-moisture-sensor', label: 'sol', control: { type: 'slider', label: 'H', unit: '%', min: 0, max: 100, step: 1 } };
	const SCHEMA = [
		p('U1', 'uno', 60, 420), p('D1', 'dht22', 60, 60, { temperature: '20', humidity: '50' }), p('D2', 'dht11', 220, 60, { temperature: '20', humidity: '50' }),
		p('L1', 'ldr', 380, 60, { lux: '500' }), p('S1', 'hcsr04', 540, 60), p('P1', 'pir', 760, 60),
		p('H1', 'hall', 60, 240), p('T1', 'tilt', 220, 240), p('C1', 'heartbeat', 380, 240), p('K1', 'porte-perso', 560, 240),
		p('F1', 'flame', 700, 240), p('G1', 'gas-sensor', 860, 240), p('B1', 'sound', 1020, 240), p('M1', 'soil-moisture-sensor', 1180, 240),
	];
	const charger = (environnement) => hote({
		type: 'loadProject', board: 'uno', customParts: [perso, sol],
		diagram: { parts: SCHEMA, wires: [], ...(environnement ? { environnement } : {}) },
	}, 1500);
	await charger();
	check((await ev('window.__editor.diagram.parts.length')) === SCHEMA.length, 'le schéma d’essai est complet', await ev('window.__editor.diagram.parts.length'));

	const mots = (await messages('environnementVocabulaire')).at(-1)?.vocabulaire;
	check(mots?.composants?.some((c) => c.id === 'S1') && mots.composants.some((c) => c.id === 'K1' && c.grandeurs[0].noms.includes('porte')), 'les mots du schéma partent vers VS Code', JSON.stringify(mots)?.slice(0, 200));
	const b = await ev(`(() => {
		const b = document.getElementById('toggle-environnement'); if (!b) return null;
		const r = b.getBoundingClientRect(), img = b.querySelector('img');
		return { l: r.width, h: r.height, icone: img.naturalWidth > 0, op: getComputedStyle(b).opacity,
			avantSerie: r.right <= document.getElementById('toggle-serial').getBoundingClientRect().left };
	})()`);
	check(!!b, 'le bouton existe');
	if (!b) throw new Error('pas de bouton : la suite n’a pas de sens');
	check(b.icone && b.l >= 16 && b.h >= 16 && b.avantSerie, 'son icône se charge, avant le moniteur série', JSON.stringify(b));
	check(b.op === '0.45', 'coupé au départ, donc grisé', b.op);

	// Clic simple sans texte : rien n'est créé.
	await oublier();
	await clic(await bouton());
	egal(await env(), { actif: false, texte: '' }, 'un clic sans texte ne crée rien');
	egal((await messages('environnementOuvrir')).length, 0, 'et n’ouvre rien');
	// Un message dans la barre d'état décalait les boutons entre les deux clics.
	const etat = () => ev(`document.getElementById('status').textContent`);
	const etatAvant = await etat();
	const placeAvant = await bouton();
	await clic(placeAvant);
	egal([await etat(), await bouton()], [etatAvant, placeAvant], 'ni message, ni barre qui bouge');
	check(!/programm/i.test(etatAvant), 'la barre d’état n’en parle pas', etatAvant);
	await attendre(700); // au-delà du délai de double-clic

	// Double-clic : création.
	await doubleClic(await bouton());
	let ouv = await messages('environnementOuvrir');
	check(ouv.length === 1 && ouv[0].cree === true && ouv[0].text.length > 500, 'un vrai double-clic crée le texte et l’ouvre', JSON.stringify(ouv).slice(0, 200));
	check((await allume()) && (await env()).actif, 'il est actif');
	check(await ev('window.__editor.isDirty()'), 'le projet est « à enregistrer »');
	egal(await messages('environnementErreurs'), [], 'le texte créé n’a aucune erreur');
	await ev('window.__editor.markSaved()');
	await attendre(700);

	// Clic : bascule.
	await clic(await bouton());
	check(!(await allume()) && (await env()).texte.length > 500, 'un clic le coupe sans perdre le texte');
	check((await ev('window.__editor.isDirty()')) === false, 'sans marquer le projet « modifié »');
	egal((await messages('syncDiagram')).at(-1)?.diagram?.environnement?.actif, false, 'l’état part avec le projet');
	await attendre(700);
	await oublier();
	const texteAvant = (await env()).texte;
	await doubleClic(await bouton());
	ouv = await messages('environnementOuvrir');
	check(ouv.length === 1 && ouv[0].cree === false && ouv[0].text === texteAvant, 'un nouveau double-clic rouvre le même texte');
	check(await allume(), 'et l’active');

	// Texte enregistré dans VS Code, avec une faute.
	await oublier();
	await hote({ type: 'environnement', texte: '0s : température = 30\n2s : sonar9.distance = 5' });
	const err = (await messages('environnementErreurs')).at(-1)?.erreurs;
	check(err?.length === 1 && err[0].ligne === 1 && err[0].debut === 5 && err[0].fin === 11, 'la faute est située pour être soulignée', JSON.stringify(err));
	// Au fil de la frappe, sans enregistrer : souligné, mais ni projet ni simulation touchés.
	await ev('window.__editor.markSaved()');
	const enregistre = (await env()).texte;
	await oublier();
	await hote({ type: 'environnementVerifier', texte: '0s : température = 30' });
	egal((await messages('environnementErreurs')).at(-1)?.erreurs, [], 'faute corrigée, pas encore enregistrée : plus rien de souligné');
	egal([(await env()).texte === enregistre, await ev('window.__editor.isDirty()'), (await messages('syncDiagram')).length], [true, false, 0], 'le projet n’a pas bougé');
	check((await messages('environnementVocabulaire')).length === 1, 'les mots du schéma repartent avec');
	await hote({ type: 'environnementVerifier', texte: null });
	egal((await messages('environnementErreurs')).at(-1)?.erreurs?.length, 1, 'frappe abandonnée : c’est le texte du projet qui est jugé');
	// Double-clic sur un texte FAUX : la barre ne bouge pas entre les deux clics.
	await oublier();
	const place = await bouton();
	await clic(place);
	egal(await bouton(), place, 'texte faux : un clic ne décale pas le bouton');
	await attendre(700);
	await clic(place);
	egal(await bouton(), place, 'ni le suivant');
	await attendre(700);
	await doubleClic(place);
	egal((await messages('environnementOuvrir')).length, 1, 'et le double-clic l’ouvre');
	await hote({ type: 'environnement', texte: '0s : température = 30' });
	egal((await messages('environnementErreurs')).at(-1)?.erreurs, [], 'corrigée, le soulignement disparaît');

	// Simulation : tous les paramètres physiques.
	await hote({ type: 'environnement', texte: [
		'0s : température = 30 ; humidité = 70 ; lumière = 100 ; flamme = 11 ; gaz = 22 ; son = 33 ; sol = 44',
		'0s : D2.température = 12 ; S1.distance = 50 ; P1.présence = oui ; H1.proximité = 4 ; T1.inclinaison = oui ; C1.pouls = 90 ; K1.porte = oui',
		'2s-4s : lumière = 900',
		'9s : lumière = 5',
	].join('\n') });
	egal((await messages('environnementErreurs')).at(-1)?.erreurs, [], 'toutes les grandeurs se lisent sur le schéma réel');
	await hote({ type: 'runBlank' }, 600);
	egal([await prop('D1', 'temperature'), await prop('D2', 'temperature'), await prop('D1', 'humidity'), await prop('L1', 'lux')], [30, 12, 70, 100], 'au départ : la carte, et le DHT11 à part');
	egal([await prop('S1', 'distance'), await prop('P1', 'motion'), await prop('H1', 'distance'), await prop('T1', 'tilted'), await prop('C1', 'bpm'), await prop('K1', 'switchOn')], [50, 1, 4, 1, 90, 1], 'distance, présence, proximité, inclinaison, pouls, interrupteur');
	const niveaux = await ev(`['F1','G1','B1','M1'].map((i) => { const e = window.__editor.elementOf(i); return e.intensity ?? e.controlValue ?? null; })`);
	egal(niveaux.map(Number), [11, 22, 33, 44], 'flamme, gaz, son, sol');
	egal(await ev(`Number(window.__editor.elementOf('L1').shadowRoot.querySelector('input[type=range]')?.value)`), 100, 'le curseur AFFICHÉ suit');
	check(await ev(`window.__editor.elementOf('K1').shadowRoot.querySelector('input[type=checkbox]')?.checked === true`), 'l’interrupteur affiché aussi');
	const milieu = await jusqua('L1', 'lux', (v) => v > 150);
	check(milieu > 150 && milieu < 900, '2s-4s : la lumière monte peu à peu', milieu);
	// Pause : le temps de la simulation s'arrête.
	await clic(await centre(`document.getElementById('pause')`));
	const gele = await prop('L1', 'lux');
	await attendre(700);
	egal(await prop('L1', 'lux'), gele, 'en pause, plus rien ne bouge');
	await clic(await centre(`document.getElementById('pause')`));
	egal(await jusqua('L1', 'lux', (v) => v === 900), 900, 'à la reprise, la lumière arrive à 900');
	// Curseur pris à la main.
	const r = await ev(`(() => { const r = window.__editor.elementOf('L1').shadowRoot.querySelector('input[type=range]').getBoundingClientRect(); return { x: r.left, y: r.top + r.height / 2, w: r.width }; })()`);
	await clic({ x: r.x + r.w * 0.3, y: r.y });
	const main = await prop('L1', 'lux');
	await attendre(400);
	check(main !== 900 && (await prop('L1', 'lux')) === main, 'un curseur pris à la main garde sa valeur', `${main} → ${await prop('L1', 'lux')}`);
	egal(await jusqua('L1', 'lux', (v) => v === 5, 30000), 5, 'jusqu’à la prochaine ligne qui le concerne');
	// Texte changé en pleine simulation, puis coupé.
	await hote({ type: 'environnement', texte: '0s : température = 41' }, 400);
	egal(await prop('D1', 'temperature'), 41, 'un texte enregistré en simulation s’applique aussitôt');
	await clic(await bouton());
	egal(await prop('D1', 'temperature'), 20, 'coupé en simulation : la valeur de départ revient');
	await attendre(700);
	await clic(await bouton());
	egal(await prop('D1', 'temperature'), 41, 'réactivé : il reprend');
	await stop();
	egal([await attr('D1', 'temperature'), await attr('L1', 'lux')], ['20', '500'], 'à l’arrêt, les propriétés du schéma sont intactes');
	egal(await prop('P1', 'motion'), 0, 'et le PIR ne voit plus personne');

	// Ouverture d'un projet.
	await charger({ actif: true, texte: '0s : lumière = 7' });
	check(await allume(), 'projet enregistré avec un environnement actif : bouton allumé');
	check((await ev('window.__editor.isDirty()')) === false, 'l’ouverture ne marque pas le projet « modifié »');
	await charger();
	check(!(await allume()), 'projet sans environnement : bouton éteint');
	check((await ev('"environnement" in window.__editor.serialize()')) === false, 'et rien n’est ajouté au fichier');
	await hote({ type: 'runBlank' }, 800);
	egal([await prop('D1', 'temperature'), await prop('L1', 'lux')], [20, 500], 'sans ce texte, la simulation est inchangée');
	await stop();
	egal(await ev('window.__err'), [], 'aucune erreur dans la page');
	if (process.argv.includes('--image')) {
		// Le bouton éteint, puis allumé, agrandi huit fois.
		const dossier = process.env.KABLIX_IMAGE ?? tmpdir();
		await hote({ type: 'environnement', texte: '0s : lumière = 7' });
		const c = await bouton();
		const s = await cdp('Page.captureScreenshot', { format: 'png', clip: { x: c.x - 70, y: c.y - 16, width: 140, height: 32, scale: 8 } });
		writeFileSync(join(dossier, 'environnement.png'), Buffer.from(s.result.data, 'base64'));
		console.log(`image : ${join(dossier, 'environnement.png')}`);
	}
} catch (err) {
	check(false, 'le banc va jusqu’au bout', err?.message ?? String(err));
} finally {
	try { ws?.close(); } catch { /* déjà fermé */ }
	proc.kill();
}
try { rmSync(tmp, { recursive: true, force: true }); } catch { /* Chrome tient peut-être encore son profil */ }
if (echecs.length) {
	console.log(`\nenvironnement programmé : ${echecs.length} ÉCHEC(S) sur ${ok + echecs.length} contrôles.`);
	process.exit(1);
}
console.log(`\nenvironnement programmé : ${ok} contrôles OK.`);
process.exit(0);
