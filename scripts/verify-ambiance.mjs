// Banc : l'AMBIANCE COMMUNE (bouton à bascule de la barre de simulation).
//
// LA DEMANDE (Frank, 16/12/2026) : « Si elle est active, un changement de
// paramètre physique (luminosité, température, humidité...) sur un composant
// (n'importe lequel) change le paramètre sur tous les composants du projix. À la
// pose d'un nouveau composant, il adopte les paramètres en cours. Désactivé,
// fonctionnement indépendant. »
//
// Vrais HTML, CSS et sim.mts dans Chrome, VRAIE souris (CDP) : clic sur le
// bouton, champ de l'inspecteur, curseurs pendant la simulation, pose depuis la
// palette. On lit ensuite la propriété des éléments et ce que l'hôte reçoit pour
// l'écrire dans le .projix.
//
// Contre-épreuve : `node scripts/verify-ambiance.mjs --ancien` prend les
// fichiers du lot dans HEAD — le banc DOIT alors échouer.
import esbuild from 'esbuild';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-ambiance-'));
const PORT = 9441; // port propre à ce banc : les bancs CDP tournent en parallèle

let ok = 0;
const echecs = [];
const check = (cond, titre, detail = '') => {
	if (cond) { ok++; console.log(`  ✓ ${titre}`); return; }
	echecs.push(titre);
	console.log(`  ✗ ${titre}${detail === '' ? '' : ` — ${detail}`}`);
};
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

const ANCIEN = process.argv.includes('--ancien');
const LOT = ['src/webview-html.ts', 'src/webview/sim.mts', 'src/webview/diagram/editor.mts', 'src/webview/composants/custom-part.mts'];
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
	const clic = async ({ x, y }) => {
		const base = { x, y, button: 'left', clickCount: 1 };
		await cdp('Input.dispatchMouseEvent', { ...base, type: 'mouseMoved', buttons: 0 });
		await cdp('Input.dispatchMouseEvent', { ...base, type: 'mousePressed', buttons: 1 });
		await cdp('Input.dispatchMouseEvent', { ...base, type: 'mouseReleased', buttons: 0 });
		await attendre(200);
	};
	const centre = (expr) => ev(`(() => { const r = (${expr}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
	const hote = async (msg, ms = 250) => { await ev(`window.postMessage(${JSON.stringify(msg)}, '*')`); await attendre(ms); };
	/** Attribut enregistré d'un composant. */
	const attr = (pid, a) => ev(`window.__editor.diagram.parts.find((p) => p.id === '${pid}')?.attrs?.['${a}']`);
	/** Propriété vivante de l'élément (ce que lit la simulation). */
	const prop = (pid, p) => ev(`Number(window.__editor.elementOf('${pid}')['${p}'])`);
	/** Saisie dans l'inspecteur : champ numérique dont l'attribut vaut `a`. */
	const saisir = async (pid, a, valeur) => {
		await ev(`window.__editor.select({ kind: 'part', id: '${pid}' })`);
		const avant = await attr(pid, a);
		// Champ repéré par sa valeur courante parmi les cases de l'inspecteur.
		const c = await centre(`[...document.querySelectorAll('#inspector-scroll input.inspector__stepper-input')].find((i) => i.value === '${avant}')`);
		await clic(c);
		await ev('document.activeElement.select()');
		await cdp('Input.insertText', { text: String(valeur) });
		await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
		await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
		await attendre(150);
	};
	/** Vrai clic sur le curseur n° `n` d'un composant, à la fraction `f` de sa course. */
	const curseur = async (pid, f, n = 0) => {
		const r = await ev(`(() => { const i = window.__editor.elementOf('${pid}').shadowRoot.querySelectorAll('input[type=range]')[${n}];
			if (!i) return null; const r = i.getBoundingClientRect(); return { x: r.left, y: r.top + r.height / 2, w: r.width }; })()`);
		if (!r) throw new Error(`curseur absent sur ${pid}`);
		await clic({ x: r.x + r.w * f, y: r.y });
	};
	const dernierSync = () => ev(`window.__msgs.filter((m) => m?.type === 'syncDiagram').at(-1)?.diagram?.ambiance ?? null`);
	const allume = () => ev(`document.getElementById('toggle-ambiance')?.classList.contains('is-on') ?? null`);
	const visible = () => ev(`document.getElementById('toggle-ambiance').getBoundingClientRect().width > 0`);
	const basculer = async () => clic(await centre(`document.getElementById('toggle-ambiance')`));

	for (let i = 0; i < 150; i++) {
		if (await ev('(window.__msgs || []).some((m) => m && m.type === "ready")')) break;
		await attendre(200);
	}

	const p = (pid, type, x, y, attrs = {}) => ({ id: pid, type, x, y, attrs });
	if ((await ev(`!!document.getElementById('toggle-ambiance')`))) {
		// --- 0. Visible seulement s'il sert ----------------------------------------
		const poser = (...parts) => hote({ type: 'loadProject', diagram: { parts, wires: [] }, board: 'uno' }, 1200);
		await poser(p('U1', 'uno', 60, 420));
		check(!(await visible()), 'masqué sans capteur');
		await poser(p('D1', 'dht22', 60, 60), p('L1', 'ldr', 300, 60));
		check(!(await visible()), 'masqué quand aucune grandeur n’est partagée (DHT22 + photorésistance)');
		await ev(`window.__editor.addPart('ntc', 500, 60)`);
		check(await visible(), 'la pose d’une CTN à côté du DHT22 le fait apparaître');
		await basculer();
		const ntc = await ev('window.__editor.diagram.parts.at(-1).id');
		await ev(`window.__editor.select({ kind: 'part', id: '${ntc}' })`);
		await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Delete', code: 'Delete', windowsVirtualKeyCode: 46 });
		await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Delete', code: 'Delete', windowsVirtualKeyCode: 46 });
		await attendre(200);
		check((await ev('window.__editor.diagram.parts.length')) === 2 && !(await visible()), 'sa suppression le masque');
		await hote({ type: 'runBlank' }, 1500);
		await curseur('D1', 0.8, 1);
		check((await ev('JSON.stringify(window.__editor.ambiance.valeurs)')) === '{}', 'masqué : un curseur reste indépendant');
		await hote({ type: 'runBlank' }, 300);
		await clic(await centre(`document.getElementById('stop')`));
		await attendre(300);
		await ev('window.__editor.undo()');
		await attendre(300);
		check((await visible()) && (await allume()) === true, 'Ctrl+Z le ramène, toujours actif');
		await poser(p('F1', 'flame', 60, 60), p('F2', 'flame', 300, 60));
		check((await visible()) && (await allume()) === false, 'deux capteurs identiques suffisent');
	}

	// --- 1. Le bouton ----------------------------------------------------------
	const b = await ev(`(() => {
		const b = document.getElementById('toggle-ambiance'); if (!b) return null;
		const x = (id) => document.getElementById(id).getBoundingClientRect();
		const r = b.getBoundingClientRect(), img = b.querySelector('img');
		return { entre: x('speed').right <= r.left && r.right <= x('toggle-serial').left, l: r.width, h: r.height,
			icone: img.naturalWidth > 0 && /ambiance\\.svg$/.test(img.src), op: getComputedStyle(b).opacity };
	})()`);
	check(!!b, 'le bouton existe');
	if (!b) throw new Error('pas de bouton : la suite n’a pas de sens');
	check(b.entre, 'il est entre la vitesse et le moniteur série', JSON.stringify(b));
	check(b.icone && b.l >= 16 && b.h >= 16, 'son icône se charge', JSON.stringify(b));
	check(b.op === '0.45' && (await allume()) === false, 'coupé au départ, donc grisé', JSON.stringify(b));

	// --- 2. Le schéma d'essai ---------------------------------------------------
	const perso = (type, unit, min, max, step) => ({
		type, label: type, kind: 'decor', pins: [{ name: '1', x: 10, y: 30 }],
		svg: '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="40" viewBox="0 0 60 40"><rect width="60" height="40" fill="#ccc"/></svg>',
		control: { type: 'slider', label: 'V', unit, min, max, step },
	});
	const PERSOS = [perso('thermo-perso', '°C', -55, 150, 0.5), perso('remplissage-perso', '%', 0, 100, 1)];
	const PARTS = [
		p('U1', 'uno', 60, 420),
		p('T1', 'ntc', 60, 60, { temperature: '21', tmin: '-55', tmax: '125' }),
		p('T2', 'ptc', 220, 60, { temperature: '22', tmin: '-55', tmax: '125' }),
		p('D1', 'dht22', 380, 60, { temperature: '23', humidity: '51' }),
		p('D2', 'dht11', 540, 60, { temperature: '24', humidity: '52' }),
		p('S1', 'hcsr04', 700, 60, { temperature: '20' }),
		p('L1', 'ldr', 60, 240, { lux: '500' }),
		p('P1', 'photodiode', 220, 240, { ee: '1', eemax: '5' }),
		p('M1', 'photoresistor', 380, 240),
		p('K1', 'thermo-perso', 560, 260),
		p('K2', 'remplissage-perso', 700, 260),
	];
	const charger = (ambiance, parts = PARTS) =>
		hote({ type: 'loadProject', diagram: { parts, wires: [], ...(ambiance ? { ambiance } : {}) }, board: 'uno', customParts: PERSOS }, 1500);
	await charger();
	check((await ev('window.__editor.diagram.parts.length')) === PARTS.length, 'le schéma d’essai est complet');

	// --- 3. Coupé : chacun pour soi ----------------------------------------------
	// Le capteur à ultrasons est le seul dont l'inspecteur montre la température.
	await saisir('S1', 'temperature', 30);
	check((await attr('S1', 'temperature')) === '30' && (await attr('T2', 'temperature')) === '22' && (await attr('D1', 'temperature')) === '23',
		'COUPÉ : la température d’un composant ne touche pas les autres', `${await attr('S1', 'temperature')} / ${await attr('T2', 'temperature')}`);

	// --- 4. Actif : l'inspecteur -------------------------------------------------
	await charger();
	await basculer();
	check((await allume()) === true, 'un vrai clic l’active');
	check((await dernierSync())?.actif === true, 'l’état part avec le projet');
	check((await ev('window.__editor.isDirty()')) === false, 'sans marquer le projet « modifié »');
	check((await attr('T2', 'temperature')) === '22', 'activer ne change aucune valeur');
	await saisir('S1', 'temperature', 55);
	const temps = {};
	for (const i of ['T1', 'T2', 'D1', 'D2', 'S1']) temps[i] = await attr(i, 'temperature');
	check(JSON.stringify(temps) === JSON.stringify({ T1: '55', T2: '55', D1: '55', D2: '50', S1: '55' }),
		'ACTIF : 55 °C partout, chacun dans sa plage (DHT11 à 50)', JSON.stringify(temps));
	check((await attr('D1', 'humidity')) === '51' && (await attr('L1', 'lux')) === '500', 'les autres grandeurs ne bougent pas');
	await ev('window.__editor.undo()');
	await attendre(200);
	check((await attr('T1', 'temperature')) === '21' && (await attr('S1', 'temperature')) === '20' && (await attr('D2', 'temperature')) === '24',
		'un seul Ctrl+Z annule tout', `${await attr('T1', 'temperature')} / ${await attr('T2', 'temperature')}`);
	check((await allume()) === true && (await ev('window.__editor.ambiance.valeurs.temperature')) === undefined,
		'et la valeur annulée est oubliée, la bascule restant active');
	await ev('window.__editor.redo()');
	await attendre(200);

	// --- 5. Pose d'un nouveau composant -----------------------------------------
	const avant = await ev('window.__editor.diagram.parts.map((q) => q.id)');
	await saisir('S1', 'temperature', 35);
	await ev(`window.__editor.addPart('ntc-temp', 860, 60)`);
	const neuf = await ev(`window.__editor.diagram.parts.find((q) => !${JSON.stringify(avant)}.includes(q.id))?.id`);
	check((await attr(neuf, 'temperature')) === '35', 'un composant posé adopte la température en cours', await attr(neuf, 'temperature'));
	await ev(`window.__editor.addPart('ldr', 860, 240)`);
	const ldr2 = await ev('window.__editor.diagram.parts.at(-1).id');
	check((await attr(ldr2, 'lux')) === '1000', 'et la lumière du dernier capteur en place, même jamais réglée (photodiode, 1 mW/cm² = 1000 lx)', await attr(ldr2, 'lux'));

	// --- 6. Actif : les curseurs en simulation ------------------------------------
	await hote({ type: 'runBlank' }, 1500);
	check((await prop('K1', 'controlValue')) === 35, 'au lancement, le capteur de bibliothèque prend la température', await prop('K1', 'controlValue'));
	const k2 = await prop('K2', 'controlValue');
	await curseur('T1', 0.75);
	const t = await prop('T1', 'temperature');
	check(t > 80 && t < 125, 'le curseur a bougé', t); // au-dessus du maximum du DHT22 (80)
	const suivi = { T2: await prop('T2', 'temperature'), D1: await prop('D1', 'temperature'), D2: await prop('D2', 'temperature'), S1: await prop('S1', 'temperature'), K1: await prop('K1', 'controlValue') };
	check(suivi.T2 === t && suivi.D1 === Math.min(80, t) && suivi.D2 === 50 && suivi.S1 === 60 && suivi.K1 === t, 'tous les autres suivent', `${t} → ${JSON.stringify(suivi)}`);
	check((await ev(`Number(window.__editor.elementOf('K1').shadowRoot.querySelector('input[type=range]').value)`)) === t, 'le curseur AFFICHÉ du capteur de bibliothèque aussi');
	check((await ev(`Number(window.__editor.elementOf('T2').shadowRoot.querySelector('input[type=range]').value)`)) === t, 'et celui de la CTP');
	check((await prop('K2', 'controlValue')) === k2, 'un curseur en % quelconque ne bouge pas');
	// Un DHT porte deux curseurs et un seul événement.
	await curseur('D1', 0.7, 0);
	const h = await prop('D1', 'humidity');
	check(h !== 51 && (await prop('D2', 'humidity')) === Math.round(h) && (await prop('T1', 'temperature')) === t,
		'humidité : le DHT11 suit le DHT22, la température reste', `${h} → ${await prop('D2', 'humidity')}`);
	await curseur('K1', 0.5);
	check((await prop('T1', 'temperature')) === Math.round(await prop('K1', 'controlValue')), 'du capteur de bibliothèque vers la CTN', `${await prop('K1', 'controlValue')} → ${await prop('T1', 'temperature')}`);
	await curseur('L1', 0.8);
	const lux = await prop('L1', 'lux');
	check(lux > 600 && Math.abs((await prop('P1', 'ee')) - lux / 1000) < 0.011 && (await prop('M1', 'intensity')) === Math.round(lux / 10),
		'lumière : lux, mW/cm² et % restent d’accord', `${lux} lx → ${await prop('P1', 'ee')} mW/cm², ${await prop('M1', 'intensity')} %`);

	// --- 7. Arrêt, relance --------------------------------------------------------
	const tFin = await prop('T1', 'temperature');
	await clic(await centre(`document.getElementById('stop')`));
	await attendre(400);
	check((await attr('T2', 'temperature')) === String(tFin) && (await attr('L1', 'lux')) === String(lux), 'à l’arrêt, les propriétés disent l’ambiance réglée', `${await attr('T2', 'temperature')} / ${await attr('L1', 'lux')}`);
	await hote({ type: 'runBlank' }, 1500);
	check(Math.round(await prop('K1', 'controlValue')) === tFin && (await prop('M1', 'intensity')) === Math.round(lux / 10), 'à la relance, tout le monde la retrouve', `${await prop('K1', 'controlValue')} / ${await prop('M1', 'intensity')}`);

	// --- 8. Coupé en pleine simulation ---------------------------------------------
	await basculer();
	check((await allume()) === false, 'on peut la couper en simulation');
	await curseur('T1', 0.2);
	check((await prop('T1', 'temperature')) < 0 && (await prop('T2', 'temperature')) === tFin, 'COUPÉ : le curseur ne règle plus que le sien', `${await prop('T1', 'temperature')} / ${await prop('T2', 'temperature')}`);
	await clic(await centre(`document.getElementById('stop')`));
	await attendre(300);
	check((await attr('T1', 'temperature')) === String(tFin), 'et l’essai ne s’écrit pas dans le schéma', await attr('T1', 'temperature'));
	check((await ev('"ambiance" in window.__editor.serialize()')) === false, 'coupée, elle n’ajoute rien au fichier');

	// --- 9. Ouverture d'un projet ----------------------------------------------------
	await charger({ actif: true, valeurs: { temperature: 12, lumiere: 'x' } });
	check((await allume()) === true, 'projet enregistré avec l’ambiance : bouton actif à l’ouverture');
	check((await ev('JSON.stringify(window.__editor.ambiance.valeurs)')) === '{"temperature":12}', 'ses valeurs reviennent, une valeur abîmée est ignorée');
	await charger();
	check((await allume()) === false, 'projet sans ambiance : bouton coupé');
	check((await ev('window.__err.length')) === 0, 'aucune erreur dans la page', await ev('JSON.stringify(window.__err)'));
	if (process.argv.includes('--image')) {
		await basculer();
		const r = await cdp('Page.captureScreenshot', { format: 'png' });
		const f = join(process.env.KABLIX_IMAGE ?? tmpdir(), 'ambiance.png');
		writeFileSync(f, Buffer.from(r.result.data, 'base64'));
		console.log(`image : ${f}`);
	}
} catch (err) {
	check(false, 'le banc va jusqu’au bout', err?.message ?? String(err));
} finally {
	try { ws?.close(); } catch { /* déjà fermé */ }
	proc.kill();
}
try { rmSync(tmp, { recursive: true, force: true }); } catch { /* Chrome tient peut-être encore son profil */ }
if (echecs.length) {
	console.log(`\nambiance commune : ${echecs.length} ÉCHEC(S) sur ${ok + echecs.length} contrôles.`);
	process.exit(1);
}
console.log(`\nambiance commune : ${ok} contrôles OK.`);
process.exit(0);
