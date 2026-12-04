// Banc à VRAIE souris : hors simulation, l'aimant fixé sur un servo SUIT son
// servo quand on le déplace, le tourne ou le retourne (recette A1.13, Frank,
// 04/12 : « si un élément méca est connecté à un composant élec, il le suit
// lors des déplacements »).
//
// Gestes émis par Chrome lui-même (CDP `Input.dispatchMouseEvent` /
// `Input.dispatchKeyEvent`), jamais de `PointerEvent` fabriqué (voir l'en-tête
// de verify-souris.mjs).
//
// Invariant contrôlé après chaque geste : le centre de l'aimant, exprimé dans
// le repère du palonnier au repos (`hornRestMatrix`), ne bouge pas ; l'angle de
// l'aimant relatif au palonnier non plus ; le sens (miroir) reste le même.
//
// Contre-épreuve : `git stash` (ancien éditeur) — le banc DOIT échouer.
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'node_modules', '.cache-aimant-suit');
const PORT = 9451; // port propre à ce banc : la suite enchaîne les bancs CDP

const entry = `
import { Editor } from '../../src/webview/diagram/editor.mjs';
import '../../src/webview/composants/servo-element.mjs';
import '../../src/webview/composants/aimant-element.mjs';
const canvas = document.getElementById('canvas');
const editor = new Editor(canvas, document.getElementById('palette'),
	document.getElementById('wires'), document.getElementById('inspector'));
editor.setCamera({ zoom: 1, panX: 0, panY: 0 });
window.editor = editor;
window.pret = true;
`;

const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
const checks = [];
const ok = (name, cond, detail = '') => {
	checks.push({ name, ok: !!cond, detail: String(detail) });
	console.log(`${cond ? '✅' : '❌'} ${name}${cond ? '' : ` — ${detail}`}`);
};

mkdirSync(CACHE, { recursive: true });
writeFileSync(join(CACHE, 'e.mjs'), entry);
const b = await esbuild({
	entryPoints: [join(CACHE, 'e.mjs')], bundle: true, format: 'iife', write: false,
	loader: { '.svg': 'text', '.webp': 'dataurl', '.png': 'dataurl' }, absWorkingDir: ROOT,
});
const css = readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8');
writeFileSync(
	join(CACHE, 'p.html'),
	`<!doctype html><meta charset=utf8><style>${css}</style><body style="margin:0">` +
	`<div class="workshop"><aside id="palette" class="palette"></aside>` +
	`<div id="canvas" class="canvas" style="width:1200px;height:900px"><svg id="wires" class="wires"></svg></div>` +
	`<aside id="inspector" class="inspector"></aside></div>` +
	`<script>${b.outputFiles[0].text}</script></body>`
);

const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
if (!chrome) { console.log('Chrome introuvable — test sauté'); process.exit(0); }

const profil = join(CACHE, 'profil');
rmSync(profil, { recursive: true, force: true });
const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox',
	`--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`, '--window-size=1400,1000',
	`file:///${join(CACHE, 'p.html').replace(/\\/g, '/')}`], { stdio: 'ignore' });

let ws = null;
try {
	let liste = null;
	for (let i = 0; i < 40 && !liste; i++) {
		try { liste = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); }
		catch { await attendre(250); }
	}
	if (!liste) throw new Error('Chrome ne répond pas sur le port de mise au point');
	const cible = liste.find((c) => c.type === 'page');
	ws = new WebSocket(cible.webSocketDebuggerUrl);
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
		if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
		return r.result?.result?.value;
	};
	for (let i = 0; i < 40 && !(await ev('window.pret === true')); i++) await attendre(250);
	if (!(await ev('window.pret === true'))) throw new Error('éditeur non monté');

	const charger = async (parts) => {
		await ev(`(() => { window.editor.loadDiagram({ parts: ${JSON.stringify(parts)}, wires: [] });
			window.editor.setCamera({ zoom: 1, panX: 0, panY: 0 }); })()`);
		await attendre(500);
	};
	const part = async (pid) => JSON.parse(await ev(`JSON.stringify(window.editor.serialize().parts.find((x) => x.id === '${pid}'))`));
	// Relation aimant ↔ palonnier, mesurée sur les dessins.
	const relation = async () => JSON.parse(await ev(`(() => {
		const m = window.editor.elementOf('Act1').hornRestMatrix();
		const a = window.editor.elementOf('A1');
		const c = a.centerClient();
		const ma = a.shadowRoot.querySelector('svg').getScreenCTM();
		const p = new DOMPoint(c.x, c.y).matrixTransform(m.inverse());
		const ang = (k) => Math.atan2(k.b, k.a) * 180 / Math.PI;
		const det = (k) => Math.sign(k.a * k.d - k.b * k.c);
		const sens = det(m) * det(ma);
		// Angle relatif : sous un repère miroir, il se lit dans l'autre sens.
		let rel = (ang(ma) - ang(m)) * det(m);
		rel = ((rel % 360) + 540) % 360 - 180;
		return JSON.stringify({ x: p.x, y: p.y, rel, sens, cx: c.x, cy: c.y });
	})()`));
	const pareil = (r0, r1, nom) => {
		const dp = Math.hypot(r1.x - r0.x, r1.y - r0.y);
		ok(`${nom} : l'aimant garde sa place sur le palonnier`, dp < 0.6, `écart ${dp.toFixed(2)} (${JSON.stringify({ r0, r1 })})`);
		const da = Math.abs(((r1.rel - r0.rel) % 360 + 540) % 360 - 180);
		ok(`${nom} : l'aimant garde son angle sur le palonnier`, da < 0.5, `écart ${da.toFixed(2)}°`);
		ok(`${nom} : l'aimant garde son sens (miroir suivi)`, r1.sens === r0.sens, `${r0.sens} → ${r1.sens}`);
	};
	const souris = async (type, x, y, extra = {}) =>
		cdp('Input.dispatchMouseEvent', { type, x: Math.round(x), y: Math.round(y), button: 'left', ...extra });
	const glisser = async (a, z) => {
		await souris('mouseMoved', a.x, a.y, { buttons: 0 });
		await souris('mousePressed', a.x, a.y, { buttons: 1, clickCount: 1 });
		for (const k of [0.2, 0.4, 0.6, 0.8, 1]) await souris('mouseMoved', a.x + (z.x - a.x) * k, a.y + (z.y - a.y) * k, { buttons: 1 });
		await attendre(60);
		await souris('mouseReleased', z.x, z.y, { buttons: 0, clickCount: 1 });
		await attendre(300);
	};
	const cliquer = async (p) => {
		await souris('mouseMoved', p.x, p.y, { buttons: 0 });
		await souris('mousePressed', p.x, p.y, { buttons: 1, clickCount: 1 });
		await souris('mouseReleased', p.x, p.y, { buttons: 0, clickCount: 1 });
		await attendre(200);
	};
	const touche = async (key) => {
		await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, text: key, unmodifiedText: key });
		await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key });
		await attendre(250);
	};
	const centreHorn = async () => JSON.parse(await ev(`(() => {
		const r = window.editor.elementOf('Act1').hornClientRect();
		return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height / 2 }); })()`));
	// Point du corps du servo loin du palonnier ET de l'aimant.
	const pointCorps = async () => JSON.parse(await ev(`(() => {
		const el = window.editor.elementOf('Act1');
		const h = el.hornClientRect();
		const a = window.editor.elementOf('A1').closest('.part').getBoundingClientRect();
		const c = el.closest('.part').getBoundingClientRect();
		const loin = (r, x, y) => x < r.left - 20 || x > r.right + 20 || y < r.top - 20 || y > r.bottom + 20;
		for (let y = c.top + 15; y < c.bottom - 15; y += 5) for (let x = c.left + 15; x < c.right - 15; x += 5) {
			if (loin(h, x, y) && loin(a, x, y) && document.elementFromPoint(x, y)?.closest('.part')?.querySelector('kablix-servo')) return JSON.stringify({ x, y });
		}
		return 'null'; })()`));
	const bouton = async (titre) => JSON.parse(await ev(`(() => {
		const b = [...document.querySelectorAll('#inspector .inspector__transform-btn')].find((x) => x.title === ${JSON.stringify(titre)});
		if (!b) return 'null';
		b.scrollIntoView({ block: 'center' });
		const r = b.getBoundingClientRect();
		return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height / 2 }); })()`));

	// --- Mise en place : aimant glissé sur le palonnier, un peu décentré ---------
	await charger([
		{ id: 'Act1', type: 'servo', x: 300, y: 200, attrs: {} },
		{ id: 'A1', type: 'aimant', x: 300, y: 650, attrs: {} },
	]);
	const h = await centreHorn();
	const a0 = JSON.parse(await ev(`JSON.stringify(window.editor.elementOf('A1').centerClient())`));
	await glisser(a0, { x: h.x + 6, y: h.y + 3 });
	ok('mise en place : aimant fixé sur Act1', (await part('A1')).attrs?.mount === 'Act1', JSON.stringify((await part('A1')).attrs));

	// --- 1. Glisser le servo ---------------------------------------------------
	let r0 = await relation();
	const s0 = await part('Act1');
	const m0 = await part('A1');
	const corps = await pointCorps();
	ok('un point du corps du servo est saisissable', !!corps, JSON.stringify(corps));
	await glisser(corps, { x: corps.x + 120, y: corps.y + 70 });
	const s1 = await part('Act1');
	const m1 = await part('A1');
	ok('glisser : le servo a bougé', s1.x !== s0.x || s1.y !== s0.y, JSON.stringify({ s0, s1 }));
	ok('glisser : l\'aimant a bougé du même vecteur que le servo',
		Math.abs((m1.x - m0.x) - (s1.x - s0.x)) < 1e-6 && Math.abs((m1.y - m0.y) - (s1.y - s0.y)) < 1e-6,
		JSON.stringify({ servo: [s1.x - s0.x, s1.y - s0.y], aimant: [m1.x - m0.x, m1.y - m0.y] }));
	ok('glisser : l\'aimant reste fixé sur Act1', m1.attrs?.mount === 'Act1', JSON.stringify(m1.attrs));
	pareil(r0, await relation(), 'glisser');

	// --- 2. Tourner le servo au clavier (+ deux fois = 90°) ---------------------
	await cliquer(await pointCorps());
	ok('le servo est sélectionné', await ev(`!!document.querySelector('#inspector .inspector__transform-btn')`));
	r0 = await relation();
	await touche('+');
	await touche('+');
	const s2 = await part('Act1');
	ok('touche + ×2 : servo à 90°', s2.rotation === 90, s2.rotation);
	const rr = await relation();
	ok('touche + ×2 : l\'aimant s\'est déplacé à l\'écran', Math.hypot(rr.cx - r0.cx, rr.cy - r0.cy) > 5, JSON.stringify({ r0, rr }));
	ok('touche + ×2 : l\'aimant a tourné de 90° lui aussi', Math.abs(((await part('A1')).rotation ?? 0) - 90) < 0.01, (await part('A1')).rotation);
	pareil(r0, rr, 'rotation 90°');

	// --- 3. Retourner horizontalement (bouton de l'inspecteur) ------------------
	r0 = await relation();
	const bh = await bouton('Flip horizontally');
	ok('bouton « Retourner horizontalement » trouvé', !!bh);
	if (bh) await cliquer(bh);
	ok('miroir H : servo retourné', (await part('Act1')).flipH === true, JSON.stringify(await part('Act1')));
	ok('miroir H : aimant retourné lui aussi', (await part('A1')).flipH === true, JSON.stringify(await part('A1')));
	pareil(r0, await relation(), 'miroir H');

	// --- 4. Tourner le servo retourné (bouton −90°) ------------------------------
	r0 = await relation();
	const bg = await bouton('Rotate left (−90°)');
	ok('bouton « Tourner à gauche » trouvé', !!bg);
	if (bg) await cliquer(bg);
	ok('servo retourné puis tourné : rotation 0°', (await part('Act1')).rotation === 0, (await part('Act1')).rotation);
	pareil(r0, await relation(), 'rotation d\'un servo retourné');

	// --- 5. Miroir vertical ------------------------------------------------------
	r0 = await relation();
	const bv = await bouton('Flip vertically');
	if (bv) await cliquer(bv);
	ok('miroir V : servo et aimant retournés', (await part('Act1')).flipV === true && (await part('A1')).flipV === true);
	pareil(r0, await relation(), 'miroir V');

	// --- 6. Un aimant LIBRE ne suit pas -----------------------------------------
	await charger([
		{ id: 'Act1', type: 'servo', x: 300, y: 200, attrs: {} },
		{ id: 'A1', type: 'aimant', x: 300, y: 650, attrs: {} },
	]);
	const libre0 = await part('A1');
	const c6 = await pointCorps();
	await glisser(c6, { x: c6.x + 100, y: c6.y + 50 });
	await cliquer(await pointCorps());
	await touche('+');
	const libre1 = await part('A1');
	ok('aimant libre : ni déplacé ni tourné avec le servo',
		libre1.x === libre0.x && libre1.y === libre0.y && !(libre1.rotation), JSON.stringify({ libre0, libre1 }));
} catch (e) {
	ok('le banc va jusqu au bout sans exception', false, (e && e.stack) || String(e));
} finally {
	try { ws?.close(); } catch { /* déjà fermé */ }
	proc.kill();
}

if (checks.length < 25) {
	ok('le banc a joué tous ses contrôles', false, `seulement ${checks.length} contrôle(s) exécuté(s)`);
}
const fail = checks.filter((c) => !c.ok).length;
console.log(fail ? `aimant-suit : ${fail} échec(s).` : `aimant-suit : ${checks.length} contrôles OK — l'aimant suit son servo hors simulation.`);
process.exit(fail ? 1 : 0);
