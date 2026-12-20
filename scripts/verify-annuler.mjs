// Banc : ANNULER / RÉTABLIR et le point ● du projet.
//
// Annuler rejoue un schéma par `loadDiagram`, comme une ouverture de fichier :
// l'éditeur se déclarait alors « propre ». Enregistrer, annuler, fermer : VS Code
// ne demandait rien et le fichier gardait la version d'avant l'annulation.
//
// Contre-épreuve : `node scripts/verify-annuler.mjs --ancien` prend l'éditeur
// dans HEAD — le banc DOIT alors échouer (sur l'ancien code, avant la v367).
import esbuild from 'esbuild';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-annuler-'));
const PORT = 9457; // port propre à ce banc : les bancs CDP tournent en parallèle

let ok = 0;
const echecs = [];
const check = (cond, titre, detail = '') => {
	if (cond) { ok++; console.log(`  ✓ ${titre}`); return; }
	echecs.push(titre);
	console.log(`  ✗ ${titre}${detail === '' ? '' : ` — ${detail}`}`);
};
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

const ANCIEN = process.argv.includes('--ancien');
const LOT = ['src/webview/diagram/editor.mts'];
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
			// Le banc a besoin de l'éditeur pour sélectionner un composant et lire le schéma.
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

const htmlBundle = await esbuild.build({
	entryPoints: [join(ROOT, 'src', 'webview-html.ts')],
	bundle: true, format: 'esm', write: false, platform: 'node',
	external: ['node:crypto'], plugins: [fauxVscode, sources], absWorkingDir: ROOT,
});
writeFileSync(join(tmp, 'html.mjs'), htmlBundle.outputFiles[0].text);
const { buildWebviewHtml } = await import(pathToFileURL(join(tmp, 'html.mjs')).href);
let html = buildWebviewHtml({ asWebviewUri: (u) => String(u), cspSource: 'file:' }, pathToFileURL(ROOT).href);
const bundle = await esbuild.build({
	entryPoints: [join(ROOT, 'src', 'webview', 'sim.mts')],
	bundle: true, format: 'iife', write: false, logLevel: 'silent',
	define: { __BUILD_NUMBER__: JSON.stringify('test') },
	loader: { '.svg': 'text', '.webp': 'dataurl', '.png': 'dataurl', '.gif': 'dataurl', '.mp4': 'dataurl', '.ico': 'dataurl' },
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
	/** Évalue une expression dans la page et rend sa valeur. */
	const ev = async (expr) => {
		const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
		if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 600));
		return r.result?.result?.value;
	};
	const hote = async (msg, ms = 250) => { await ev(`window.postMessage(${JSON.stringify(msg)}, '*')`); await attendre(ms); };
	const propre = async () => !(await ev('window.__editor.isDirty()'));
	const nb = () => ev('window.__editor.diagram.parts.length');
	for (let i = 0; i < 150; i++) {
		if (await ev('(window.__msgs || []).some((m) => m && m.type === "ready")')) break;
		await attendre(200);
	}
	const stable = () => attendre(1500); // au-delà de la fenêtre de recalage des broches
	await hote({ type: 'loadProject', diagram: { parts: [{ id: 'U1', type: 'uno', x: 60, y: 420, attrs: {} }], wires: [] }, board: 'uno' }, 1500);
	check(await propre(), 'projet ouvert : propre');
	await ev("window.__editor.addPart('led', 300, 60)");
	await stable();
	check(!(await propre()), 'LED posée : à enregistrer');
	await ev('window.__editor.markSaved()');
	check(await propre(), 'enregistré : propre');
	await ev('window.__editor.undo()');
	await stable();
	check((await nb()) === 1 && !(await propre()), 'annuler APRÈS l’enregistrement : à enregistrer', String(await nb()));
	await ev('window.__editor.redo()');
	await stable();
	check((await nb()) === 2 && (await propre()), 'rétablir ramène au fichier : propre', String(await nb()));
	await ev("window.__editor.addPart('resistor', 500, 60)");
	await stable();
	await ev('window.__editor.undo()');
	await stable();
	check((await nb()) === 2 && (await propre()), 'modifier puis annuler : retour au fichier, propre', String(await nb()));
	await hote({ type: 'loadProject', diagram: { parts: [{ id: 'U1', type: 'uno', x: 60, y: 420, attrs: {} }, { id: 'L1', type: 'led', x: 300, y: 60, attrs: {} }], wires: [] }, board: 'uno' }, 1500);
	check(await propre(), 'rouvrir un projet reste propre');
	check((await ev('window.__err.length')) === 0, 'aucune erreur dans la page', await ev('JSON.stringify(window.__err)'));
} catch (err) {
	check(false, 'le banc va jusqu’au bout', err?.message ?? String(err));
} finally {
	try { ws?.close(); } catch { /* déjà fermé */ }
	proc.kill();
}
try { rmSync(tmp, { recursive: true, force: true }); } catch { /* Chrome tient peut-être encore son profil */ }
if (echecs.length) {
	console.log(`\nannuler et rétablir : ${echecs.length} ÉCHEC(S) sur ${ok + echecs.length} contrôles.`);
	process.exit(1);
}
console.log(`\nannuler et rétablir : ${ok} contrôles OK.`);
process.exit(0);
