// Banc : le panneau GRANDEURS PHYSIQUES, à côté du moniteur série et du traceur.
//
// LA DEMANDE (Frank, 20/12/2026) : « Elle s'ouvre automatiquement au lancement de
// la simulation si un environnement programmé est exécuté ou si le bouton qui
// apparaît si 2 composants font varier le même paramètre est actionné. Dedans un
// picto par grandeur physique. Seuls les pictos utiles apparaissent. Un curseur
// permet de changer par composant. En gros s'affiche la valeur actuelle. »
//
// Vrais HTML, CSS et sim.mts dans Chrome, VRAIE souris (CDP).
//
// Contre-épreuve : `node scripts/verify-grandeurs.mjs --ancien` prend les fichiers
// du lot dans HEAD — le banc DOIT alors échouer.
// `--image` enregistre le panneau en thème clair et sombre.
import esbuild from 'esbuild';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-grandeurs-'));
const PORT = 9443; // port propre à ce banc : les bancs CDP tournent en parallèle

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
const LOT = ['src/webview-html.ts', 'src/webview/sim.mts'];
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
				'export const env = { language: "fr" };',
				'export const extensions = { getExtension: () => ({ packageJSON: {} }) };',
				'export const ExtensionMode = { Production: 1, Development: 2, Test: 3 };',
			].join('\n'),
			loader: 'js',
		}));
	},
};
const CHARGEURS = { '.svg': 'text', '.webp': 'dataurl', '.png': 'dataurl', '.gif': 'dataurl', '.mp4': 'dataurl', '.ico': 'dataurl' };

const r0 = await esbuild.build({
	stdin: { contents: `export * from './src/webview-html.ts';`, resolveDir: ROOT, loader: 'ts' },
	bundle: true, format: 'esm', write: false, platform: 'node', logLevel: 'silent', loader: CHARGEURS,
	banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
	plugins: [fauxVscode, sources], absWorkingDir: ROOT,
});
writeFileSync(join(tmp, 'html.mjs'), r0.outputFiles[0].text);
const { buildWebviewHtml } = await import(pathToFileURL(join(tmp, 'html.mjs')).href);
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
// Couleurs de VS Code (Light Modern, Dark Modern) : la lisibilité se juge dans les deux.
const THEMES = `
body { --vscode-foreground: #3b3b3b; --vscode-editorWidget-background: #f8f8f8; --vscode-focusBorder: #005fb8; background: #fff; color: #3b3b3b; }
body.vscode-dark { --vscode-foreground: #cccccc; --vscode-editorWidget-background: #202020; --vscode-focusBorder: #0078d4; background: #1f1f1f; color: #ccc; }
`;
html = html
	.replace(/<script[^>]*src="[^"]*webview\.js"[^>]*>[\s\S]*?<\/script>/, '<script src="pont.js"></scr' + 'ipt><script src="bundle.js"></scr' + 'ipt>')
	.replace(/<link[^>]*styles\.css[^>]*>/, () => `<style>${readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8')}${THEMES}</style>`)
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
	const souris = (type, { x, y }, buttons) => cdp('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' && !buttons ? 'none' : 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1 });
	const clic = async (c) => {
		await souris('mouseMoved', c, 0);
		await souris('mousePressed', c, 1);
		await souris('mouseReleased', c, 0);
		await attendre(250);
	};
	const centre = (expr) => ev(`(() => { const r = (${expr}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
	const cliquer = async (idBouton) => clic(await centre(`document.getElementById('${idBouton}')`));
	const hote = async (msg, ms = 400) => { await ev(`window.postMessage(${JSON.stringify(msg)}, '*')`); await attendre(ms); };
	const prop = (pid, nom) => ev(`Number(window.__editor.elementOf('${pid}')['${nom}'])`);
	const montre = (idEl) => ev(`(document.getElementById('${idEl}')?.getBoundingClientRect().height ?? 0) > 0`);
	const ouvert = () => montre('grandeurs-section');
	const cartes = () => ev(`[...document.querySelectorAll('.grandeurs__carte')].map((c) => [c.dataset.grandeur, [...c.querySelectorAll('.grandeurs__ligne')].map((l) => l.dataset.part).join(' ')])`);
	const LIGNE = (g, pid) => `document.querySelector('.grandeurs__carte[data-grandeur="${g}"] [data-part="${pid}"]')`;
	const valeur = (g, pid) => ev(`${LIGNE(g, pid)}.querySelector('output').textContent`);
	const entree = (g, pid) => ev(`(() => { const i = ${LIGNE(g, pid)}.querySelector('input'); return i.type === 'checkbox' ? i.checked : Number(i.value); })()`);
	/** Vrai clic sur le curseur du panneau, à la fraction donnée. */
	const glisser = async (g, pid, f) => {
		const r = await ev(`(() => { const i = ${LIGNE(g, pid)}.querySelector('input'); i.scrollIntoView({ block: 'nearest' }); const r = i.getBoundingClientRect(); return { x: r.left, y: r.top + r.height / 2, w: r.width }; })()`);
		await clic({ x: r.x + r.w * f, y: r.y });
	};
	const jusqua = async (lire, cond, ms = 20000) => {
		const fin = Date.now() + ms;
		let v;
		do { v = await lire(); if (cond(v)) return v; await attendre(40); } while (Date.now() < fin);
		return v;
	};
	const lancer = () => hote({ type: 'runBlank' }, 1200);
	const stop = async () => { await cliquer('stop'); await attendre(300); };

	for (let i = 0; i < 150; i++) {
		if (await ev('(window.__msgs || []).some((m) => m && m.type === "ready")')) break;
		await attendre(200);
	}
	const p = (pid, type, x = 0, y = 0, attrs = {}) => ({ id: pid, type, x, y, attrs });
	const perso = {
		type: 'porte-perso', label: 'porte', kind: 'decor', pins: [{ name: '1', x: 10, y: 30 }],
		svg: '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="40" viewBox="0 0 60 40"><rect width="60" height="40" fill="#ccc"/></svg>',
		control: { type: 'switch', label: 'Porte' },
	};
	const sol = { ...perso, type: 'soil-moisture-sensor', label: 'sol', control: { type: 'slider', label: 'H', unit: '%', min: 0, max: 100, step: 1 } };
	const solGrove = { ...sol, type: 'grove-soil-moisture', label: 'sol Grove' };
	const DEUX = [
		p('U1', 'uno', 60, 420), p('D1', 'dht22', 60, 60, { temperature: '20', humidity: '50' }), p('D2', 'dht11', 220, 60, { temperature: '20', humidity: '50' }),
		p('L1', 'ldr', 380, 60, { lux: '500' }), p('P1', 'pir', 760, 60),
	];
	const TOUT = [
		...DEUX, p('S1', 'hcsr04', 540, 60),
		p('H1', 'hall', 60, 240), p('T1', 'tilt', 220, 240), p('C1', 'heartbeat', 380, 240), p('K1', 'porte-perso', 560, 240),
		p('F1', 'flame', 700, 240), p('G1', 'gas-sensor', 860, 240), p('B1', 'sound', 1020, 240), p('M1', 'soil-moisture-sensor', 1180, 240), p('M2', 'grove-soil-moisture', 1340, 240),
	];
	const charger = (parts, environnement) => hote({
		type: 'loadProject', board: 'uno', customParts: [perso, sol, solGrove],
		diagram: { parts, wires: [], ...(environnement ? { environnement } : {}) },
	}, 1200);

	console.log('Sans environnement ni ambiance');
	await charger([p('U1', 'uno', 60, 420), p('L9', 'led', 60, 60)]);
	await lancer();
	egal([await ouvert(), await montre('toggle-grandeurs')], [false, false], 'rien à régler : ni panneau ni bouton');
	await stop();
	await charger(DEUX);
	egal([await ouvert(), await montre('toggle-grandeurs')], [false, false], 'hors simulation : ni panneau ni bouton');
	await lancer();
	egal([await ouvert(), await montre('toggle-grandeurs')], [false, true], 'au lancement : le bouton seul, panneau fermé');
	if (!(await montre('toggle-grandeurs'))) throw new Error('pas de bouton : le reste n’a pas de sens');
	await cliquer('toggle-grandeurs');
	check(await ouvert(), 'un clic sur le bouton ouvre le panneau');
	egal(await cartes(), [['temperature', 'D1 D2'], ['humidite', 'D1 D2'], ['lumiere', 'L1'], ['presence', 'P1']], 'une carte par grandeur du schéma, une ligne par composant');

	console.log('Curseurs du panneau');
	egal([await valeur('temperature', 'D1'), await valeur('lumiere', 'L1'), await valeur('presence', 'P1')], ['20,0 °C', '500 lx', 'non'], 'valeurs actuelles, avec l’unité');
	await glisser('lumiere', 'L1', 0.8);
	const lux = await prop('L1', 'lux');
	check(lux > 500 && (await entree('lumiere', 'L1')) === lux, 'le curseur règle le composant', lux);
	await glisser('temperature', 'D1', 0.9);
	check((await prop('D1', 'temperature')) > 40 && (await prop('D2', 'temperature')) === 20, 'sans ambiance commune : ce composant seul', [await prop('D1', 'temperature'), await prop('D2', 'temperature')]);
	await glisser('presence', 'P1', 0.5);
	egal([await entree('presence', 'P1'), await valeur('presence', 'P1'), await prop('P1', 'motion')], [true, 'oui', 1], 'une présence se coche');
	// Dans l'autre sens : le curseur du composant, sur le schéma.
	const r = await ev(`(() => { const r = window.__editor.elementOf('L1').shadowRoot.querySelector('input[type=range]').getBoundingClientRect(); return { x: r.left, y: r.top + r.height / 2, w: r.width }; })()`);
	await clic({ x: r.x + r.w * 0.3, y: r.y });
	const duSchema = await prop('L1', 'lux');
	check(duSchema !== lux, 'le curseur du schéma règle toujours', duSchema);
	egal([await entree('lumiere', 'L1'), await valeur('lumiere', 'L1')], [duSchema, `${duSchema} lx`], 'et le panneau le suit');

	console.log('Poignée et fermeture');
	const g = await centre(`document.querySelector('#grandeurs-section .vsplit')`);
	const h0 = await ev(`document.getElementById('grandeurs-liste').clientHeight`);
	await souris('mouseMoved', g, 0);
	await souris('mousePressed', g, 1);
	await souris('mouseMoved', { x: g.x, y: g.y - 200 }, 1);
	await souris('mouseReleased', { x: g.x, y: g.y - 200 }, 0);
	const h1 = await ev(`document.getElementById('grandeurs-liste').clientHeight`);
	check(h1 > 235 && h1 > h0 + 100, 'la poignée agrandit, au-delà de la hauteur de départ', `${h0} → ${h1}`);
	await ev(`void (document.getElementById('grandeurs-liste').style.height = '')`);
	await cliquer('close-grandeurs');
	egal([await ouvert(), await montre('toggle-grandeurs')], [false, true], 'la croix ferme, le bouton reste');
	await cliquer('toggle-ambiance');
	check(await ouvert(), 'activer l’ambiance commune en simulation l’ouvre');
	await glisser('temperature', 'D2', 0.5);
	const commune = await prop('D2', 'temperature');
	check(commune !== 20 && Math.abs((await prop('D1', 'temperature')) - commune) < 1, 'ambiance commune : les deux capteurs suivent', [commune, await prop('D1', 'temperature')]);
	await stop();
	egal([await ouvert(), await montre('toggle-grandeurs')], [false, false], 'à l’arrêt : tout se ferme');
	await lancer();
	check(await ouvert(), 'lancement avec l’ambiance commune : ouvert tout seul');
	await cliquer('close-grandeurs');
	await stop();
	await lancer();
	check(await ouvert(), 'fermé d’une croix : rouvert au lancement suivant');
	await stop();

	console.log('Environnement programmé');
	const TEXTE = '0s : température = 30\n1s-3s : lumière = 900\n2s : P1.présence = oui';
	await charger(TOUT, { actif: true, texte: TEXTE });
	await lancer();
	check(await ouvert(), 'lancement avec un environnement : ouvert tout seul');
	egal((await cartes()).length, 13, 'toutes les grandeurs du schéma complet', JSON.stringify(await cartes()));
	egal((await cartes()).find((c) => c[0] === 'sol'), ['sol', 'M1 M2'], 'les deux humidimètres de sol, Grove compris, sur la même carte');
	const dessins = await ev(`[...document.querySelectorAll('.grandeurs__picto')].map((s) => [s.getBoundingClientRect().width > 20, s.innerHTML])`);
	check(dessins.length === 13 && dessins.every((d) => d[0]) && new Set(dessins.map((d) => d[1])).size === 13, 'chacune a son propre dessin', `${new Set(dessins.map((d) => d[1])).size} dessins différents`);
	egal([await valeur('temperature', 'D1'), await valeur('temperature', 'D2')], ['30,0 °C', '30 °C'], 'la valeur programmée s’affiche');
	egal(await jusqua(() => valeur('lumiere', 'L1'), (v) => v === '900 lx'), '900 lx', 'elle suit la variation en direct');
	egal(await jusqua(() => valeur('presence', 'P1'), (v) => v === 'oui'), 'oui', 'la présence aussi');
	await glisser('lumiere', 'L1', 0.2);
	const main = await prop('L1', 'lux');
	await attendre(500);
	check(main !== 900 && (await prop('L1', 'lux')) === main, 'le curseur du panneau garde la main sur l’environnement', main);
	await cliquer('close-grandeurs');
	await hote({ type: 'environnement', texte: '0s : température = 12' });
	egal([await ouvert(), await prop('D1', 'temperature')], [false, 12], 'texte réécrit : le panneau fermé le reste');
	await cliquer('toggle-environnement');
	await attendre(600); // deux clics rapprochés feraient un double-clic
	await cliquer('toggle-environnement');
	check(await ouvert(), 'environnement rallumé en simulation : ouvert');
	const place = await ev(`(() => {
		const s = document.getElementById('grandeurs-section').getBoundingClientRect();
		const l = document.getElementById('grandeurs-liste');
		const deborde = [...l.querySelectorAll('.grandeurs__carte')].filter((c) => c.scrollWidth > c.clientWidth + 1).length;
		return { bas: s.bottom <= innerHeight, sousSchema: s.top >= document.getElementById('canvas').getBoundingClientRect().bottom - 1, deborde, haut: l.clientHeight };
	})()`);
	check(place.bas && place.sousSchema && place.deborde === 0 && place.haut <= 230, 'sous le schéma, dans la fenêtre, sans débordement', JSON.stringify(place));
	if (process.argv.includes('--image')) {
		const dossier = process.env.KABLIX_IMAGE ?? tmpdir();
		for (const theme of ['clair', 'sombre']) {
			await ev(`document.body.classList.toggle('vscode-dark', ${theme === 'sombre'})`);
			await attendre(200);
			const s = await cdp('Page.captureScreenshot', { format: 'png' });
			writeFileSync(join(dossier, `grandeurs-${theme}.png`), Buffer.from(s.result.data, 'base64'));
			console.log(`image : ${join(dossier, `grandeurs-${theme}.png`)}`);
		}
	}
	await stop();
	egal(await ev('window.__err'), [], 'aucune erreur dans la page');
} catch (err) {
	check(false, 'le banc va jusqu’au bout', err?.message ?? String(err));
} finally {
	try { ws?.close(); } catch { /* déjà fermé */ }
	proc.kill();
}
try { rmSync(tmp, { recursive: true, force: true }); } catch { /* Chrome tient peut-être encore son profil */ }
if (echecs.length) {
	console.log(`\ngrandeurs physiques : ${echecs.length} ÉCHEC(S) sur ${ok + echecs.length} contrôles.`);
	process.exit(1);
}
console.log(`\ngrandeurs physiques : ${ok} contrôles OK.`);
process.exit(0);
