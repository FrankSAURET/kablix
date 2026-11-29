// Diagnostic A1.7 (recette mécatronique, 29/11) : l'aimant suit-il le palonnier
// dans la VRAIE page (vrais HTML, CSS, sim.mts), schéma de test de Frank ?
import esbuild from 'esbuild';
import { mkdirSync, mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import JSZip from 'jszip';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-diag-aimant-'));
const PORT = 9447;
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
const fichier = process.argv[2] ?? join(ROOT, 'testkablix', 'Arduino', 'aimant-uno', 'aimant-uno.projix');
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
	await ev(`window.postMessage(${JSON.stringify({ type: 'loadProject', diagram, board, customParts: [] })}, '*')`);
	await attendre(1500);
	const etat = (tag) => ev(`(() => {
		const servos = [...document.querySelectorAll('kablix-servo')];
		const aimants = [...document.querySelectorAll('kablix-aimant')];
		return JSON.stringify({ tag: ${JSON.stringify(tag)},
			servos: servos.map((s) => ({ angle: s.angle, shown: s.shown, tag: s.tagName, hm: typeof s.hornMatrix, m: (() => { const m = s.hornMatrix?.(); return m && [m.a, m.b, m.c, m.d, m.e, m.f].map((v) => +v.toFixed(2)).join(' '); })(), rot: s.renderRoot?.querySelector('#horn-rot')?.getAttribute('transform'), part: s.closest('.part')?.dataset?.id ?? s.closest('.part')?.id })),
			aimants: aimants.map((a) => { const c = a.centerClient?.(); const cont = a.closest('.part');
				return { mount: a.mount, c: c && [Math.round(c.x), Math.round(c.y)], tf: cont?.style.transform }; }),
			err: window.__err, mt: window.__montage && { mounts: window.__montage.mounts.length, aimants: window.__montage.aimants.length, halls: window.__montage.halls.length, ed: !!window.__montage.ed } });
	})()`);
	console.log(await etat('chargé'));
	await ev(`(() => { const pile = () => new Error().stack.split(String.fromCharCode(10)).slice(2, 10).map((x) => x.trim().split(' (')[0]).join(' < ');
		const a = (n) => n && n.nodeType === 1 && (n.tagName === 'KABLIX-SERVO' || n.querySelector?.('kablix-servo'));
		const r = Element.prototype.remove; Element.prototype.remove = function () { if (a(this)) window.__disc.push('remove ' + pile()); return r.call(this); };
		const rc = Node.prototype.removeChild; Node.prototype.removeChild = function (c) { if (a(c)) window.__disc.push('removeChild ' + pile()); return rc.call(this, c); };
		const rch = Element.prototype.replaceChildren; Element.prototype.replaceChildren = function (...c) { if (a(this)) window.__disc.push('replaceChildren ' + pile()); return rch.apply(this, c); };
		const ih = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML'); Object.defineProperty(Element.prototype, 'innerHTML', { set(v) { if (a(this)) window.__disc.push('innerHTML ' + pile()); ih.set.call(this, v); }, get() { return ih.get.call(this); } });
	})()`);
	await ev(`window.__disc = []; document.querySelectorAll('kablix-servo').forEach((s) => { s.__marque = 'avant'; const o = s.disconnectedCallback.bind(s); s.disconnectedCallback = () => { window.__disc.push(new Error().stack.split(String.fromCharCode(10)).slice(1, 9).map((x) => x.trim().split(' (')[0]).join(' < ')); o(); }; })`);
	await ev(`(() => { const M = window.__montage; const orig = M.start.bind(M); window.__starts = [];
		M.start = (d, h, ed, say) => { const a = d.parts.find((p) => p.type === 'aimant'); const s = a && ed.elementOf(a.attrs?.mount);
			const g = a && ed.elementOf(a.id); const m = s?.hornMatrix?.();
			const info = { mount: a?.attrs?.mount, servo: !!s, marque: s?.__marque, conn: s?.isConnected, upd: s?.hasUpdated, rr: !!s?.renderRoot?.querySelector?.('#horn-rot'), disp: s && getComputedStyle(s.closest('.part') ?? s).display, cd: s && getComputedStyle(document.querySelector('.canvas') ?? s).display, m: m ? [m.a, m.e, m.f].join(' ') : String(m), c: JSON.stringify(g?.centerClient?.()), stack: new Error().stack.split('\\n').slice(2, 6).join(' | ') };
			orig(d, h, ed, say); info.mounts = M.mounts.length; window.__starts.push(info); }; })()`);
	const hexFile = join(ROOT, 'testkablix', '.build', 'aimant-uno.ino.hex');
	if (board === 'uno' && !process.env.BLANK) {
		const bytes = [];
		for (const l of readFileSync(hexFile, 'utf8').split(/\r?\n/)) {
			if (!l.startsWith(':') || l.substr(7, 2) !== '00') continue;
			const n = parseInt(l.substr(1, 2), 16), a = parseInt(l.substr(3, 4), 16);
			for (let i = 0; i < n; i++) bytes[a + i] = parseInt(l.substr(9 + i * 2, 2), 16);
		}
		const words = [];
		for (let i = 0; i < bytes.length; i += 2) words.push((bytes[i] ?? 0) | ((bytes[i + 1] ?? 0) << 8));
		await ev(`window.postMessage(${JSON.stringify({ type: 'runProgram', board: 'uno', bytes: words })}, '*')`);
	} else await ev(`window.postMessage({ type: 'runBlank' }, '*')`);
	await attendre(800);
	console.log(await etat('lancé'));
	console.log('STARTS', await ev('JSON.stringify(window.__starts, null, 1)'));
	console.log('DISC', await ev('JSON.stringify(window.__disc, null, 1)'));
	if (process.env.STOP1) { proc.kill(); process.exit(0); }
	for (let i = 0; i < 6; i++) { await attendre(700); console.log(await etat('t' + i)); }
	console.log(await ev(`(() => { const M = window.__montage, ed = M.ed; const dits = [];
		M.start(ed.diagram, M.halls, ed, (x) => dits.push(x)); return JSON.stringify({ dits, mounts: M.mounts.length }); })()`));
	for (let i = 0; i < 6; i++) { await attendre(700); console.log(await etat('après start manuel t' + i)); }
} finally {
	try { ws?.close(); } catch { /* */ }
	proc.kill();
	await attendre(300);
	try { rmSync(tmp, { recursive: true, force: true }); } catch { /* */ }
}
