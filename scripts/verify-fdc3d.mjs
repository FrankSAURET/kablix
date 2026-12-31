// Banc : fin de course actionné par la vue 3D, de BOUT EN BOUT (lot D7c).
//
// `verify:vue3d` prouve que la scène SAIT dire « levier touché ». Ce banc-ci
// prouve le reste de la chaîne : vraie page (HTML, CSS, sim.mts), vraie vue 3D
// du démonstrateur `fin-de-course-3d`, vrai simulateur AVR. Le programme,
// assemblé ici, met le servo 2 s à 0° puis 2 s à 90° et recopie le contact
// (D2, contact NO vers GND) sur la LED de la carte. Contrôlé :
//   - à 90° la came actionne le contact et la LED s'allume ; à 0° non ;
//   - la VRAIE souris actionne toujours le fin de course, vue ouverte ;
//   - vue JAMAIS ouverte, ou fermée en route : la came actionne quand même le
//     contact (P29.5), sans sursaut quand la vue s'ouvre ou se ferme ;
//   - simulation arrêtée : contact relâché, vue ouverte ou non.
//
// Conditions de Frank (recette A10.7c) : paquets embarqués, et une bibliothèque
// dont le `fin-de-course` est plus récent mais n'a que son dessin 2D.
// Puis `barre-led-3d` (recette A10.8a) : cinq broches à 1, cinq segments
// allumés dans la scène, et les bons.
// `CAPTURES=<dossier>` : enregistre les images des deux vues.
//
// Contre-épreuves : `COUPE=1` neutralise la liaison scène → feuille dans le
// paquet chargé, `COUPE=barre` l'envoi de la barre à la scène,
// `COUPE=fermee` le calcul vue fermée (comme avant P29.5) — le banc DOIT échouer.
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 9453;
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
const fails = [];
let n = 0;
const check = (cond, nom, detail = '') => {
	n++;
	console.log(`  ${cond ? '✅' : '❌'} ${nom}${cond || !detail ? '' : ` — ${detail}`}`);
	if (!cond) fails.push(nom);
};

const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((c) => c && existsSync(c));
if (!chrome) {
	console.log('⚠ Chrome absent : banc sauté');
	process.exit(0);
}
const tmp = mkdtempSync(join(tmpdir(), 'kablix-fdc3d-'));

// ------------------------------------------------ programme AVR (mots de 16 bits)
const ldi = (d, k) => 0xe000 | ((k & 0xf0) << 4) | ((d - 16) << 4) | (k & 0xf);
const out = (a, r) => 0xb800 | ((a & 0x30) << 5) | (r << 4) | (a & 0xf);
const brne = (k) => 0xf401 | ((k & 0x7f) << 3);
const charge = (v) => [ldi(24, v & 0xff), ldi(25, v >> 8)]; // r25:r24, boucle de 4 cycles
// `impulsions` : paliers successifs du servo, ~2 s chacun, en boucle.
function programme(impulsions = [2000, 6000]) { // 500 µs = 0°, 1500 µs = 90°
	const mots = [
		ldi(16, 0xff), out(0x3d, 16), ldi(16, 0x08), out(0x3e, 16), // pile
		0x9a25, 0x9a21, 0x9a5a, // D13 et D9 en sortie, rappel sur D2
	];
	const debut = mots.length;
	const appels = [];
	for (const impulsion of impulsions) {
		mots.push(ldi(20, 120));
		const tour = mots.length;
		mots.push(...charge(impulsion));
		appels.push(mots.length);
		mots.push(0, 0x940a | (20 << 4)); // rcall (complété plus bas), dec r20
		mots.push(brne(tour - mots.length - 1));
	}
	mots.push(0xc000 | ((debut - mots.length - 1) & 0xfff));
	const trame = mots.length;
	for (const a of appels) mots[a] = 0xd000 | ((trame - a - 1) & 0xfff);
	mots.push(0x9a29, 0x9701, brne(-2), 0x9829); // impulsion sur D9
	mots.push(0x9b4a, 0x9a2d, 0x994a, 0x982d); // LED = contact fermé (D2 à 0)
	mots.push(...charge(65000), 0x9701, brne(-2), 0x9508); // repos ~16 ms, retour
	return mots;
}

/** Broches D2 à D6 à 1, D7 à D11 à 0, puis boucle sans fin (barre-led-3d). */
const PROGRAMME_BARRE = [ldi(16, 0xfc), out(0x0a, 16), ldi(16, 0x0f), out(0x04, 16), ldi(16, 0x7c), out(0x0b, 16), 0xcfff];

// ------------------------------------------------ données de la vue (comme l'extension)
const p = (f) => JSON.stringify(join(ROOT, f).replace(/\\/g, '/'));
await esbuild.build({
	stdin: {
		contents: `export { lireSysteme } from ${p('src/systeme.ts')}; export { volumesDuSysteme, paquetEmbarque } from ${p('src/systemeVolumes.ts')};`,
		resolveDir: ROOT, loader: 'ts',
	},
	bundle: true, platform: 'node', format: 'esm', outfile: join(tmp, 'donnees.mjs'), logLevel: 'error', external: ['lit', 'lit/*'],
});
const M = await import(pathToFileURL(join(tmp, 'donnees.mjs')).href);
const embarque = (t) => M.paquetEmbarque(ROOT, t);
// `fin-de-course` tel que publié : dessin 2D seul, version au-dessus de l'embarquée.
const platZip = await JSZip.loadAsync(embarque('fin-de-course'));
const manifestePlat = JSON.parse(await platZip.file('manifest.json').async('string'));
platZip.file('manifest.json', JSON.stringify({ ...manifestePlat, version: '2999.1.0', model3d: undefined }));
platZip.remove('model3d.json');
const plat = await platZip.generateAsync({ type: 'uint8array' });
const exemple = async (nom) => {
	const zip = await JSZip.loadAsync(readFileSync(join(ROOT, `docs/exemples/mecanique/${nom}/${nom}.projix`)));
	const lire = async (f) => JSON.parse(await zip.file(f).async('string'));
	const doc = M.lireSysteme(await lire('system.json')).systeme;
	const volumes = await M.volumesDuSysteme(doc, (t) => (t === 'fin-de-course' ? plat : undefined), [], undefined, embarque);
	return { diagram: await lire('diagram.json'), donnees: { doc, volumes, problemes: [] } };
};
const { diagram, donnees } = await exemple('fin-de-course-3d');
const barre = await exemple('barre-led-3d');

// ------------------------------------------------ vraie page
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
await esbuild.build({
	entryPoints: [join(ROOT, 'src', 'webview-html.ts')], bundle: true, format: 'esm', platform: 'node',
	outfile: join(tmp, 'html.mjs'), external: ['node:crypto'], plugins: [fauxVscode], absWorkingDir: ROOT, logLevel: 'error',
});
const loader = { '.svg': 'text', '.webp': 'dataurl', '.png': 'dataurl', '.gif': 'dataurl', '.mp4': 'dataurl', '.ico': 'dataurl' };
const sim = await esbuild.build({
	entryPoints: [join(ROOT, 'src', 'webview', 'sim.mts')], bundle: true, format: 'iife', write: false, logLevel: 'silent',
	define: { __BUILD_NUMBER__: JSON.stringify('test') }, loader, absWorkingDir: ROOT,
});
await esbuild.build({
	entryPoints: [join(ROOT, 'src/webview/vue3d.mts')], bundle: true, format: 'iife', platform: 'browser',
	outfile: join(tmp, 'vue3d.js'), logLevel: 'error',
});
let code = sim.outputFiles[0].text;
if (process.env.COUPE) {
	const coupe = process.env.COUPE === 'barre' ? code.replace(/ \|\| kind === "led-bar"\) \{/, ') {')
		: process.env.COUPE === 'fermee' ? code.replace(/suivie: \(\) => ouverte !== void 0 \|\| aFinDeCourse\(\)/, 'suivie: () => ouverte !== void 0')
		: code.replace(/lireFdcVue3d\(lectures\?\.fdc \?\? \{\}\);/, '');
	if (coupe === code) throw new Error('COUPE : code à neutraliser introuvable');
	code = coupe;
}
writeFileSync(join(tmp, 'bundle.js'), code);
writeFileSync(join(tmp, 'pont.js'), `
window.__msgs = []; window.__err = [];
window.KABLIX_VUE3D_URL = 'vue3d.js';
window.addEventListener('error', (e) => window.__err.push('ERR ' + e.message));
// Garde la vue ouverte sous la main du banc (window.__vue), sans changer la page.
{ let api; Object.defineProperty(window, 'KablixVue3D', { configurable: true, get: () => api, set: (v) => {
	api = { ...v, ouvrir: async (...a) => (window.__vue = await v.ouvrir(...a)) }; } }); }
window.acquireVsCodeApi = () => ({ postMessage: (m) => {
	window.__msgs.push(m);
	// Demande silencieuse de la simulation (vue fermée) : l'extension répond avec le même numéro.
	if (m && m.type === 'vue3dDemande' && m.calcul !== undefined && window.__donnees)
		setTimeout(() => window.postMessage({ type: 'vue3d', donnees: window.__donnees, calcul: m.calcul }, '*'), 50);
}, getState: () => undefined, setState: () => {} });
`);
const { buildWebviewHtml } = await import(pathToFileURL(join(tmp, 'html.mjs')).href);
const html = buildWebviewHtml({ asWebviewUri: (u) => String(u), cspSource: 'file:' }, pathToFileURL(ROOT).href)
	.replace(/<script[^>]*src="[^"]*webview\.js"[^>]*>[\s\S]*?<\/script>/, '<script src="pont.js"></script><script src="bundle.js"></script>')
	.replace(/<link[^>]*styles\.css[^>]*>/, () => `<style>${readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8')}</style>`)
	.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
writeFileSync(join(tmp, 'p.html'), html);

const proc = spawn(chrome, ['--headless=new', '--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
	'--allow-file-access-from-files', `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(tmp, 'profil')}`,
	'--window-size=1500,1000', pathToFileURL(join(tmp, 'p.html')).href], { stdio: 'ignore' });
let ws;
try {
	let cible;
	for (let i = 0; i < 120 && !cible; i++) {
		try { cible = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((x) => x.type === 'page'); } catch { /* pas prêt */ }
		if (!cible) await attendre(250);
	}
	if (!cible) throw new Error('Chrome ne répond pas');
	ws = new WebSocket(cible.webSocketDebuggerUrl);
	let id = 0;
	const attentes = new Map();
	ws.addEventListener('message', (e) => {
		const m = JSON.parse(e.data);
		if (m.id && attentes.has(m.id)) { attentes.get(m.id)(m); attentes.delete(m.id); }
	});
	await new Promise((r) => ws.addEventListener('open', r, { once: true }));
	const cdp = (method, params = {}) => new Promise((res) => {
		const k = ++id; attentes.set(k, res); ws.send(JSON.stringify({ id: k, method, params }));
	});
	const ev = async (expression) => {
		const r = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
		if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
		return r.result?.result?.value;
	};
	// Rendu 3D logiciel (swiftshader) : sur une machine chargée, une commande CDP
	// met parfois 20 s à revenir. Toute attente et tout geste lié au temps du
	// servo se font donc DANS la page, en une seule commande.
	/** Attend qu'une expression de la page soit vraie, puis exécute `alors` dans la page ; rend false au délai dépassé. */
	// Réponse perdue (page encore en chargement : l'attente meurt avec son
	// contexte) → relancée tant que le délai n'est pas écoulé.
	const jusqua = async (expression, ms = 20000, alors = '') => {
		for (const fin = Date.now() + ms; Date.now() < fin; await attendre(100)) {
			const v = await ev(`new Promise((ok) => { const fin = performance.now() + ${Math.max(fin - Date.now(), 0)};
				const t = setInterval(() => { let v = false; try { v = !!(${expression}); } catch { /* pas encore là */ }
					if (v) { ${alors}; } if (v || performance.now() > fin) { clearInterval(t); ok(v); } }, 20); })`).catch(() => undefined);
			if (typeof v === 'boolean') return v;
		}
		return false;
	};
	/** Attente dans la page, sans aller-retour CDP. */
	const patienter = (ms) => ev(`new Promise((ok) => setTimeout(ok, ${ms}))`);
	// Panneau réduit dans le coin : rendu 3D moins lourd, et le fin de course reste à découvert.
	const reduireVue = () => ev(`Object.assign(document.getElementById('vue3d').style, { left: '10px', top: '10px', width: '260px', height: '200px' })`);
	const lancer = (impulsions) => ev(`window.postMessage(${JSON.stringify({ type: 'runProgram', board: 'uno', bytes: programme(impulsions) })}, '*')`);
	const FDC = `document.querySelector('.part kablix-fin-de-course')`;
	const LED = `document.querySelector('.part kablix-arduino-uno')?.led13`;
	const ANGLE = `Number(document.querySelector('.part kablix-servo')?.shown ?? document.querySelector('.part kablix-servo')?.angle)`;
	// Échantillons { angle, contact, LED } pris dans la page toutes les 20 ms.
	const relever = (ms) => ev(`new Promise((fin) => { const l = []; const t = setInterval(() => l.push([${ANGLE}, ${FDC}.pressed === true, !!${LED}]), 20); setTimeout(() => { clearInterval(t); fin(l); }, ${ms}); })`);

	check(await jusqua('(window.__msgs || []).some((m) => m && m.type === "ready")', 60000), 'page prête');
	// Dessin de Frank sur le bouton (P30.2) : mesuré à l'écran, l'attribut hidden
	// seul ne prouve rien (un display de la feuille de style l'emporte sur lui).
	const BOUTON = `document.getElementById('view-3d')`;
	check(await ev(`getComputedStyle(${BOUTON}).display`) === 'none', 'sans montage, bouton « 3D » absent de la barre');
	await ev(`window.postMessage(${JSON.stringify({ type: 'loadProject', diagram, board: 'uno', customParts: diagram.customParts ?? [], hasSystem: true })}, '*')`);
	check(await jusqua(`${FDC} && !document.getElementById('view-3d').hidden`), 'projet chargé, bouton « 3D » visible');
	const vu = await jusqua(`${BOUTON}.querySelector('img')?.naturalWidth > 0`, 5000) && await ev(`(() => { const i = ${BOUTON}.querySelector('img'), r = i.getBoundingClientRect(), v = document.querySelector('#text-mode img').getBoundingClientRect();
		return { texte: ${BOUTON}.textContent.trim(), src: i.src.split('/').pop(), l: r.width, h: r.height, voisin: v.height }; })()`);
	check(vu && vu.texte === '' && vu.src === 'vue3d.svg' && vu.h === vu.voisin && Math.abs(vu.l - vu.h) < 1, 'bouton « 3D » : dessin chargé, à la taille des icônes voisines, sans texte', JSON.stringify(vu));
	// Recadrer (P30.9) : même dessin que dans la barre de Kompix Editor.
	const cadre = await jusqua(`document.querySelector('#fit-view img')?.naturalWidth > 0`, 5000) && await ev(`(() => { const i = document.querySelector('#fit-view img'), r = i.getBoundingClientRect(), v = document.querySelector('#toggle-grid img').getBoundingClientRect();
		return { src: i.src.split('/').pop(), l: r.width, h: r.height, voisin: v.height }; })()`);
	check(cadre && cadre.src === 'recadrer.svg' && cadre.h === cadre.voisin && Math.abs(cadre.l - cadre.h) < 1, 'bouton « Recadrer » : dessin chargé, à la taille de l\'icône voisine', JSON.stringify(cadre));
	if (process.env.CAPTURE) {
		const z = await ev(`(() => { const r = document.querySelector('.canvas-controls--right').getBoundingClientRect(); return { x: r.x - 6, y: r.y - 6, width: r.width + 12, height: r.height + 12 }; })()`);
		const image = await cdp('Page.captureScreenshot', { format: 'png', clip: { ...z, scale: 4 } });
		writeFileSync(process.env.CAPTURE, Buffer.from(image.result.data, 'base64'));
	}
	const ouvrirVue = async (d = donnees) => {
		await ev(`window.__vue = null, window.postMessage(${JSON.stringify({ type: 'vue3d', donnees: d })}, '*')`);
		const ok = await jusqua(`document.querySelector('#vue3d-scene canvas')`);
		await reduireVue();
		return ok;
	};
	// Vue jamais ouverte (P29.5) : le montage est calculé sans être affiché.
	await ev(`window.__donnees = ${JSON.stringify(donnees)}, 0`);
	const SANS_VUE = `!document.querySelector('#vue3d-scene canvas') && document.getElementById('vue3d').hidden`;
	const silencieuses = () => ev(`window.__msgs.filter((m) => m && m.type === 'vue3dDemande' && m.calcul !== undefined).length`);
	const paliers = (l) => {
		const ok = l.filter(([a], i) => i >= 40 && l.slice(i - 40, i).every(([b]) => Math.abs(a - b) < 0.5));
		return [ok.filter(([a]) => a < 5), ok.filter(([a]) => a > 88 && a < 92)];
	};
	await lancer();
	check(await jusqua(`${FDC}.pressed`), 'vue jamais ouverte : la came actionne le fin de course de la feuille');
	const [j0, j90] = paliers(await relever(9000));
	check(j0.length > 5 && j90.length > 5 && j0.every(([, c, l]) => !c && !l) && j90.every(([, c, l]) => c && l),
		'vue jamais ouverte : contact et LED de la carte suivent le bras, 0° et 90°', `${j0.length} / ${j90.length} relevés`);
	check(await ev(SANS_VUE), 'vue jamais ouverte : aucun affichage 3D créé');
	check(await silencieuses() === 1, 'une seule demande de montage par lancement', String(await silencieuses()));
	check(await jusqua(`${FDC}.pressed`, 20000, `document.getElementById('stop').click()`), 'vue jamais ouverte : contact actionné, puis arrêt');
	check(await jusqua(`!${FDC}.pressed`, 1000), 'arrêt, vue jamais ouverte : le contact est relâché');

	// Vue ouverte puis fermée pendant que la came TIENT le contact : aucun relâchement.
	await lancer([6000]);
	check(await jusqua(`${ANGLE} > 89 && ${FDC}.pressed`), 'servo tenu à 90°, vue fermée : contact actionné');
	await ev(`window.__sauts = 0, ${FDC}.addEventListener('button-release', () => window.__sauts++), 0`);
	check(await ouvrirVue(), 'vue 3D ouverte en simulation');
	await patienter(1500);
	await ev(`document.getElementById('vue3d-close').click()`);
	await patienter(1500);
	check(await ev(`${FDC}.pressed && window.__sauts === 0 && ${SANS_VUE}`), 'vue ouverte puis fermée : le contact tient sans sursaut', String(await ev('window.__sauts')));

	check(await ouvrirVue(), 'vue 3D ouverte');
	await lancer();

	check(await jusqua(`${FDC}.pressed`), 'la came actionne le fin de course de la feuille');
	const r = await relever(9000);
	// Paliers établis seulement (angle inchangé depuis 0,8 s) : sur une machine
	// chargée, la LED de la carte suit le contact avec quelques images de retard.
	const etabli = r.filter(([a], i) => i >= 40 && r.slice(i - 40, i).every(([b]) => Math.abs(a - b) < 0.5));
	const a0 = etabli.filter(([a]) => a < 5), a90 = etabli.filter(([a]) => a > 88 && a < 92);
	check(a0.length > 5 && a90.length > 5, 'le servo passe par 0° et 90°', `${a0.length} / ${a90.length} relevés`);
	check(a0.every(([, c]) => !c) && a90.every(([, c]) => c), 'contact : au repos à 0°, actionné à 90°');
	check(a0.every(([, , l]) => !l) && a90.every(([, , l]) => l), 'le programme lit le contact : LED de la carte éteinte à 0°, allumée à 90°');

	// Vraie souris, vue ouverte. Programme qui TIENT le servo à 0° : la scène ne
	// touche rien pendant tout le geste, quelle que soit la lenteur des commandes
	// (avec le balayage, la came repassait pendant le clic et le relâchait).
	await lancer([2000]);
	check(await jusqua(`${ANGLE} < 5 && !${FDC}.pressed`), 'servo tenu à 0°, contact au repos');
	await patienter(1000);
	const [x, y, dessus] = await ev(`(() => { const b = ${FDC}.getBoundingClientRect(); const x = b.x + b.width / 2, y = b.y + b.height / 2;
		return [x, y, !!document.elementFromPoint(x, y)?.closest('.part')?.querySelector('kablix-fin-de-course')]; })()`);
	check(dessus, 'fin de course accessible à la souris (pas caché par la vue)');
	const souris = (type, buttons) => cdp('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', buttons, clickCount: 1 });
	await souris('mouseMoved', 0);
	await souris('mousePressed', 1);
	await jusqua(`${FDC}.pressed`, 5000);
	await patienter(500); // plusieurs images de la scène pendant que le clic est tenu
	const tenu = await ev(`[${FDC}.pressed === true, ${ANGLE}]`);
	check(tenu[0] && tenu[1] < 5, 'clic maintenu : actionné et tenu, la scène ne le relâche pas', JSON.stringify(tenu));
	await souris('mouseReleased', 0);
	check(await jusqua(`!${FDC}.pressed`, 5000), 'clic relâché : au repos');

	// Vue fermée pendant que la came touche : le montage calculé prend la suite.
	// Fermeture faite DANS la page, à l'instant où le contact est actionné.
	await lancer();
	check(await jusqua(`${FDC}.pressed`, 20000, `document.getElementById('vue3d-close').click()`), 'came de nouveau sur le levier, vue fermée');
	const [f0, f90] = paliers(await relever(9000));
	check(f0.length > 5 && f90.length > 5 && f0.every(([, c]) => !c) && f90.every(([, c]) => c), 'vue fermée en route : le contact suit toujours le bras', `${f0.length} / ${f90.length} relevés`);

	// Simulation arrêtée pendant que la came touche.
	await ouvrirVue();
	check(await jusqua(`${FDC}.pressed`, 20000, `document.getElementById('stop').click()`), 'vue rouverte en simulation : la came agit de nouveau');
	check(await jusqua(`!${FDC}.pressed`, 1000), 'simulation arrêtée : le contact est relâché');

	// Images à regarder : vue agrandie, prise à l'instant voulu.
	const capturer = async (nom, condition) => {
		if (!process.env.CAPTURES) return;
		await ev(`Object.assign(document.getElementById('vue3d').style, { left: '10px', top: '10px', width: '900px', height: '700px' })`);
		await jusqua(condition, 20000);
		await patienter(400);
		const r = await cdp('Page.captureScreenshot', { format: 'png', clip: { x: 10, y: 10, width: 900, height: 700, scale: 1 } });
		writeFileSync(join(process.env.CAPTURES, `${nom}.png`), Buffer.from(r.result.data, 'base64'));
		await reduireVue();
	};
	await lancer([6000]); // tenu à 90°
	await capturer('fin-de-course-3d', `${ANGLE} > 89 && ${FDC}.pressed`);
	await ev(`document.getElementById('stop').click()`);

	// barre-led-3d : D2 à D6 à 1 → segments 0 à 4 allumés dans la scène.
	await ev(`document.getElementById('vue3d-close').click()`);
	await ev(`window.postMessage(${JSON.stringify({ type: 'loadProject', diagram: barre.diagram, board: 'uno', customParts: barre.diagram.customParts ?? [], hasSystem: true })}, '*')`);
	const BARRE = `document.querySelector('.part kablix-led-bar-graph')`;
	check(await jusqua(`${BARRE} && !${FDC}`), 'barre-led-3d chargé');
	await ouvrirVue(barre.donnees);
	check(await jusqua('window.__vue && window.__vue.lumieres().points === 10'), 'barre : 10 points lumineux dans la vue');
	await ev(`window.postMessage(${JSON.stringify({ type: 'runProgram', board: 'uno', bytes: PROGRAMME_BARRE })}, '*')`);
	check(await jusqua(`${BARRE}.values.filter((v) => v > 0).length === 5`), 'barre : 5 segments allumés sur la feuille');
	check(await jusqua('window.__vue.lumieres().allumes === 5', 5000), 'barre : 5 segments allumés dans la vue 3D', JSON.stringify(await ev('window.__vue.lumieres()')));
	await capturer('barre-led-3d', 'true');
	await ev(`document.getElementById('stop').click()`);
	check(await jusqua('window.__vue.lumieres().allumes === 0', 5000), 'simulation arrêtée : barre éteinte');
	const err = await ev('window.__err');
	check(err.length === 0, 'aucune erreur dans la page', JSON.stringify(err));
} catch (e) {
	check(false, 'banc interrompu', e.stack ?? String(e));
} finally {
	try { ws?.close(); } catch { /* déjà fermé */ }
	proc.kill();
	await attendre(300);
	try { rmSync(tmp, { recursive: true, force: true }); } catch { /* profil encore tenu par Chrome */ }
}
console.log(fails.length ? `\n❌ ${fails.length} échec(s) sur ${n}` : `\n✅ ${n}/${n}`);
process.exit(fails.length ? 1 : 0);
