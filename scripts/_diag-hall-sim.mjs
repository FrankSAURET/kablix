// Diagnostic A2.1 (recette mécatronique, 29/11) : hall-uno, l'aimant de
// démonstration tiré à VRAIE souris dans la VRAIE page (vrais HTML, CSS,
// sim.mts). Argument : le .projix ; le .hex est pris dans testkablix/.build.
import esbuild from 'esbuild';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import JSZip from 'jszip';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-diag-hall-'));
const PORT = 9448;
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
const fichier = process.argv[2] ?? join(ROOT, 'testkablix', 'Arduino', 'hall-uno', 'hall-uno.projix');
const zip = await JSZip.loadAsync(readFileSync(fichier));
const diagram = JSON.parse(await zip.file('diagram.json').async('string'));
const board = JSON.parse(await zip.file('kablix.json').async('string')).board;

const fauxVscode = {
	name: 'faux-vscode',
	setup(build) {
		build.onResolve({ filter: /^vscode$/ }, () => ({ path: 'vscode', namespace: 'faux' }));
		build.onLoad({ filter: /.*/, namespace: 'faux' }, () => ({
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
	external: ['node:crypto'], plugins: [fauxVscode], absWorkingDir: ROOT,
});
writeFileSync(join(tmp, 'html.mjs'), htmlBundle.outputFiles[0].text);
const { buildWebviewHtml } = await import(pathToFileURL(join(tmp, 'html.mjs')).href);
let html = buildWebviewHtml({ asWebviewUri: (u) => String(u), cspSource: 'file:' }, pathToFileURL(ROOT).href);
const pont = `
window.__msgs = []; window.__err = [];
window.addEventListener('error', (e) => window.__err.push('ERR ' + e.message));
window.acquireVsCodeApi = () => ({ postMessage: (m) => window.__msgs.push(m), getState: () => undefined, setState: () => {} });
`;
const bundle = await esbuild.build({
	entryPoints: [join(ROOT, 'src', 'webview', 'sim.mts')],
	bundle: true, format: 'iife', write: false, logLevel: 'silent',
	define: { __BUILD_NUMBER__: JSON.stringify('test') },
	loader: { '.svg': 'text', '.webp': 'dataurl', '.png': 'dataurl', '.gif': 'dataurl', '.mp4': 'dataurl', '.ico': 'dataurl' },
	absWorkingDir: ROOT,
});
writeFileSync(join(tmp, 'pont.js'), pont);
writeFileSync(join(tmp, 'bundle.js'), bundle.outputFiles[0].text.replace(/var (\w+) = new MontageSim\(\);/, (m, v) => `${m} window.__montage = ${v};`));
html = html.replace(/<script[^>]*src="[^"]*webview\.js"[^>]*>[\s\S]*?<\/script>/,
	'<script src="pont.js"></scr' + 'ipt><script src="bundle.js"></scr' + 'ipt>');
html = html.replace(/<link[^>]*styles\.css[^>]*>/, `<style>${readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8')}</style>`);
html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
writeFileSync(join(tmp, 'p.html'), html);

const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--allow-file-access-from-files',
	`--remote-debugging-port=${PORT}`, `--user-data-dir=${join(tmp, 'profil')}`, '--window-size=1400,1000',
	pathToFileURL(join(tmp, 'p.html')).href], { stdio: 'ignore' });
let ws;
try {
	let liste = null;
	for (let i = 0; i < 120 && !liste; i++) {
		try { liste = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); } catch { await attendre(250); }
	}
	ws = new WebSocket(liste.find((x) => x.type === 'page').webSocketDebuggerUrl);
	let id = 0;
	const attentes = new Map();
	ws.addEventListener('message', (e) => {
		const m = JSON.parse(e.data);
		if (m.id && attentes.has(m.id)) { attentes.get(m.id)(m); attentes.delete(m.id); }
	});
	await new Promise((r) => ws.addEventListener('open', r, { once: true }));
	const cdp = (method, params = {}) => new Promise((res) => {
		const n = ++id; attentes.set(n, res); ws.send(JSON.stringify({ id: n, method, params }));
	});
	const ev = async (expr) => {
		const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
		if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
		return r.result?.result?.value;
	};
	for (let i = 0; i < 150; i++) {
		if (await ev('(window.__msgs || []).some((m) => m && m.type === "ready")')) break;
		await attendre(200);
	}
	// CUSTOM=<projix> : composants de bibliothèque repris de ce projet (paquets méca de Frank).
	const customParts = process.env.CUSTOM
		? JSON.parse(await (await JSZip.loadAsync(readFileSync(process.env.CUSTOM))).file('diagram.json').async('string')).customParts ?? []
		: [];
	await ev(`window.postMessage(${JSON.stringify({ type: 'loadProject', diagram, board, customParts })}, '*')`);
	await attendre(1500);
	const etat = (tag) => ev(`(() => {
		const h = document.querySelector('.part kablix-hall'); // pas l'icône de la palette
		const mag = h?.renderRoot?.querySelector('.magnet');
		const r = mag?.getBoundingClientRect();
		const cote = [...(h?.renderRoot?.querySelectorAll('text') ?? [])].map((t) => t.textContent).filter((t) => /mm/.test(t));
		const uno = document.querySelector('.part kablix-arduino-uno');
		const serie = (document.getElementById('serial')?.textContent ?? '').trim().split(/\s+/).slice(-3);
		return JSON.stringify({ tag: ${JSON.stringify(tag)}, hall: h && { n: document.querySelectorAll('kablix-hall').length, attr: h.hasAttribute('simulating'), locked: document.querySelector('.canvas--locked') !== null, sim: h.simulating, external: h.external, field: h.field, distance: h.distance, near: h.near, mag: r && [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], cote },
			led13: uno?.led13, serie, err: window.__err, msgs: window.__msgs.filter((m) => m && /fault|error|warn/i.test(m.type ?? '')).slice(-3) });
	})()`);
	console.log(await etat('chargé'));
	const hexFile = join(ROOT, 'testkablix', '.build', 'hall-uno.ino.hex');
	const bytes = [];
	for (const l of readFileSync(hexFile, 'utf8').split(/\r?\n/)) {
		if (!l.startsWith(':') || l.substr(7, 2) !== '00') continue;
		const n = parseInt(l.substr(1, 2), 16), a = parseInt(l.substr(3, 4), 16);
		for (let i = 0; i < n; i++) bytes[a + i] = parseInt(l.substr(9 + i * 2, 2), 16);
	}
	const words = [];
	for (let i = 0; i < bytes.length; i += 2) words.push((bytes[i] ?? 0) | ((bytes[i + 1] ?? 0) << 8));
	await ev(`window.postMessage(${JSON.stringify({ type: 'runProgram', board: 'uno', bytes: words })}, '*')`);
	await attendre(1500);
	const e1 = JSON.parse(await etat('lancé'));
	console.log(JSON.stringify(e1));
	const m = e1.hall?.mag;
	if (!m) { console.log('PAS D\'AIMANT DE DÉMONSTRATION'); }
	else {
		// Vraie souris : saisir l'aimant en son milieu, le pousser vers le boîtier (à gauche).
		const x0 = m[0] + m[2] / 2, y0 = m[1] + m[3] / 2;
		const souris = (type, x, y, buttons) => cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, clickCount: 1 });
		await souris('mouseMoved', x0, y0, 0);
		await souris('mousePressed', x0, y0, 1);
		for (let i = 1; i <= 20; i++) { await souris('mouseMoved', x0 - i * 4, y0, 1); await attendre(20); }
		await souris('mouseReleased', x0 - 80, y0, 0);
		for (let i = 0; i < 4; i++) { await attendre(500); console.log(await etat('tiré t' + i)); }
	}
} finally {
	try { ws?.close(); } catch { /* */ }
	proc.kill();
	await attendre(300);
	try { rmSync(tmp, { recursive: true, force: true }); } catch { /* */ }
}
