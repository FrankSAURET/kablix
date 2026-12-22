// Banc de MESURE (pas un test) : coût des halos de LED pendant la simulation.
// Point 7 de Frank (10/12/2026). Résultats commentés dans docs/etude-halos-led.md.
//
// Rien ici ne touche au rendu livré : les variantes de halo sont des SOUS-CLASSES
// de LEDElement définies dans la page de banc (balises `bench-led-*`).
//
// Modèle reproduit (relevé dans src/webview/sim.mts) :
//   - les LED reçoivent `value`/`brightness` UNE fois par image (renderTick, rAF) ;
//   - le moteur tourne par défaut dans un Worker (`kablix.simulationWorker`), en
//     repli sur le fil principal, par tranches cédées via MessageChannel.
// Le moteur est remplacé par une boucle de calcul fixe : « travail fait par
// seconde » ÷ celui du témoin sans LED = part de vitesse de simulation gardée.
//
// Variantes :
//   none     : halo jamais montré (#g30 masqué) — le témoin du dessin seul ;
//   actuel   : halo livré — deux filtres feGaussianBlur jusqu'à la v2026.11.5.468,
//              dégradé radial calé sur le flou (#rg28/29/30) depuis la v.469 ;
//   radial   : variante d'étude du 11/12 (dégradé plus grossier) ; depuis la
//              v.469 elle s'applique par-dessus le dégradé livré : à ignorer ;
//   shadow   : #g30 masqué, CSS `filter: drop-shadow()` sur le dessin allumé ;
//   canvas   : #g30 masqué, un SEUL <canvas> par-dessus le schéma, lueurs
//              additives (globalCompositeOperation 'lighter') redessinées à l'image.
// Modes : onoff (chaque LED bascule à ~4 Hz, phases décalées) ; pwm (luminosité
// changée à CHAQUE image, comme un fondu analogWrite).
//
// Usage : node scripts/bench-halos-led.mjs [--duree=3000] [--gpu] [--n=1,10,60,300]
import { mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'node_modules', '.cache-bench', 'halos');
const PORT = 9417;
const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d;
const DUREE = Number(arg('duree', 3000));
const GPU = process.argv.includes('--gpu');
const NS = arg('n', '1,10,60,300').split(',').map(Number);
const VARIANTES = arg('v', 'none,actuel,radial,shadow,canvas').split(',');
const MODES = arg('m', 'onoff,pwm').split(',');
const MOTEURS = arg('moteur', 'worker,principal').split(',');

const entry = `
import { LEDElement } from '../../../src/webview/composants/led-element.mjs';

const lueur = { red: '#ff8080', green: '#80ff80', blue: '#8080ff', yellow: '#ffff80' };
const couleurs = Object.keys(lueur);
const allumee = (el) => el.value && el.brightness > Number.EPSILON;

class Aucun extends LEDElement {
  updated(c) { super.updated(c); const g = this.renderRoot.querySelector('#g30'); if (g) g.style.display = 'none'; }
}
class Radial extends LEDElement {
  firstUpdated(c) {
    super.firstUpdated?.(c);
    const svg = this.renderRoot.querySelector('svg');
    const defs = svg.querySelector('defs');
    // Un dégradé par cercle : centre plein, bord transparent (imite le flou).
    defs.insertAdjacentHTML('beforeend',
      '<radialGradient id="rg28"><stop offset="0" stop-color="#ff8080" stop-opacity="1"/><stop offset="1" stop-color="#ff8080" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="rgw"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>');
    const c28 = svg.querySelector('#ellipse28');
    c28.removeAttribute('filter'); c28.setAttribute('r', '21'); c28.setAttribute('fill', 'url(#rg28)');
    for (const id of ['#ellipse29', '#ellipse30']) {
      const c = svg.querySelector(id); c.removeAttribute('filter'); c.setAttribute('r', '9'); c.setAttribute('fill', 'url(#rgw)');
    }
  }
  updated(c) {
    super.updated(c);
    const col = this.lightColor || lueur[this.color] || this.color;
    // updated() du parent remet fill=couleur sur #ellipse28 : on reprend la main.
    this.renderRoot.querySelector('#ellipse28')?.setAttribute('fill', 'url(#rg28)');
    for (const s of this.renderRoot.querySelectorAll('#rg28 stop')) s.setAttribute('stop-color', col);
  }
}
class Ombre extends LEDElement {
  updated(c) {
    super.updated(c);
    const r = this.renderRoot;
    const g = r.querySelector('#g30'); if (g) g.style.display = 'none';
    const svg = r.querySelector('svg');
    const col = this.lightColor || lueur[this.color] || this.color;
    svg.style.filter = allumee(this) && !this.burned
      ? 'drop-shadow(0 -6px ' + (3 + 5 * this.brightness).toFixed(1) + 'px ' + col + ')' : '';
  }
}
class Calque extends Aucun {}
customElements.define('bench-led-none', Aucun);
customElements.define('bench-led-radial', Radial);
customElements.define('bench-led-shadow', Ombre);
customElements.define('bench-led-canvas', Calque);
const balise = { none: 'bench-led-none', actuel: 'kablix-led', radial: 'bench-led-radial', shadow: 'bench-led-shadow', canvas: 'bench-led-canvas' };

// --- Moteur factice : calcul fixe par tranches de 4 ms ------------------------
const TRANCHE = 4;
const travail = (ms) => { const fin = performance.now() + ms; let x = 0, n = 0;
  while (performance.now() < fin) { for (let i = 0; i < 2000; i++) x = (x * 1103515245 + 12345) | 0; n++; }
  return n; };
let moteurActif = false, unites = 0;
const canal = new MessageChannel();
canal.port1.onmessage = () => { if (!moteurActif) return; unites += travail(TRANCHE); canal.port2.postMessage(0); };
const workerSrc = 'let on=false,u=0;const t=(ms)=>{const f=performance.now()+ms;let x=0,n=0;while(performance.now()<f){for(let i=0;i<2000;i++)x=(x*1103515245+12345)|0;n++;}return n;};' +
  // Le worker s'arrête SEUL à l'échéance : un ordre « stop » venu de la page
  // resterait coincé derrière sa propre file de MessageChannel.
  'let fin=0;const ch=new MessageChannel();ch.port1.onmessage=()=>{if(!on)return;if(performance.now()>=fin){on=false;postMessage(u);return;}u+=t(' + TRANCHE + ');ch.port2.postMessage(0);};' +
  'onmessage=(e)=>{on=true;u=0;fin=performance.now()+e.data;ch.port2.postMessage(0);};';
const worker = new Worker(URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' })));

// --- Une mesure ---------------------------------------------------------------
async function mesurer({ variante, n, mode, moteur, duree }) {
  const scene = document.getElementById('scene');
  scene.innerHTML = '';
  const cols = 30, pas = 40;
  const leds = [];
  for (let i = 0; i < n; i++) {
    const el = document.createElement(balise[variante]);
    el.color = couleurs[i % 4];
    el.style.cssText = 'position:absolute;left:' + (20 + (i % cols) * pas) + 'px;top:' + (20 + Math.floor(i / cols) * 60) + 'px';
    scene.appendChild(el); leds.push(el);
  }
  const cv = document.getElementById('lueurs');
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  cv.hidden = variante !== 'canvas';
  await new Promise((r) => setTimeout(r, 300));
  const pos = leds.map((el) => ({ x: el.offsetLeft + 15, y: el.offsetTop + 17 }));

  const images = [];
  let longues = 0;
  const obs = new PerformanceObserver((l) => { for (const e of l.getEntries()) longues += e.duration; });
  try { obs.observe({ type: 'longtask', buffered: false }); } catch {}
  let script = 0; // temps passé à pousser l'état aux LED (côté JS, + rendu lit en microtâche)
  let fini = false;
  if (window.signal) { window.signal('debut'); await new Promise((r) => setTimeout(r, 30)); }
  const t0 = performance.now();
  let prec = t0;
  const image = (t) => {
    if (fini) return;
    images.push(t - prec); prec = t;
    const a = performance.now();
    const s = (t - t0) / 1000;
    for (let i = 0; i < n; i++) {
      const el = leds[i];
      if (mode === 'onoff') { el.value = ((s * 8 + i * 0.37) | 0) % 2 === 0; el.brightness = 1; }
      else { el.value = true; el.brightness = 0.02 + 0.98 * (0.5 + 0.5 * Math.sin(s * 6 + i * 0.5)); }
    }
    if (variante === 'canvas') {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < n; i++) {
        const el = leds[i];
        if (!el.value || el.brightness <= 0) continue;
        const { x, y } = pos[i];
        const g = ctx.createRadialGradient(x, y, 0, x, y, 22);
        g.addColorStop(0, lueur[el.color]); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.3 + 0.7 * el.brightness;
        ctx.fillStyle = g; ctx.fillRect(x - 22, y - 22, 44, 44);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    // Rendu lit (microtâches) compris : on attend sa fin avant de chronométrer.
    Promise.all(leds.map((el) => el.updateComplete)).then(() => { script += performance.now() - a; });
    requestAnimationFrame(image);
  };
  unites = 0;
  let uw = 0;
  const reponse = moteur === 'principal' ? null : new Promise((r) => { worker.onmessage = (e) => r(e.data); });
  if (moteur === 'principal') { moteurActif = true; canal.port2.postMessage(0); }
  else worker.postMessage(duree);
  requestAnimationFrame(image);
  await new Promise((r) => setTimeout(r, duree));
  fini = true;
  if (moteur === 'principal') moteurActif = false;
  else uw = await Promise.race([reponse, new Promise((r) => setTimeout(() => r(-1), 5000))]);
  if (uw < 0) throw new Error('worker muet');
  const dt = performance.now() - t0;
  if (window.signal) { window.signal('fin'); await new Promise((r) => setTimeout(r, 30)); }
  obs.disconnect();
  await new Promise((r) => setTimeout(r, 50));
  const im = images.slice(2).sort((x, y) => x - y);
  const q = (p) => im.length ? im[Math.min(im.length - 1, Math.floor(p * im.length))] : 0;
  return {
    variante, n, mode, moteur, dureeS: dt / 1000,
    ips: images.length / (dt / 1000),
    imageMed: q(0.5), image95: q(0.95),
    scriptParImage: script / Math.max(1, images.length),
    travailParS: (moteur === 'principal' ? unites : uw) / (dt / 1000),
    longues,
  };
}
window.mesurer = mesurer;
window.pret = true;
`;

const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(CACHE, { recursive: true });
writeFileSync(join(CACHE, 'e.mjs'), entry);
const b = await esbuild({
	entryPoints: [join(CACHE, 'e.mjs')], bundle: true, format: 'iife', write: false,
	loader: { '.svg': 'text', '.webp': 'dataurl', '.png': 'dataurl' }, absWorkingDir: ROOT,
});
// Fond sombre proche du thème VS Code ; le canvas des lueurs couvre la scène.
writeFileSync(join(CACHE, 'p.html'),
	`<!doctype html><meta charset=utf8><body style="margin:0;background:#1e1e1e">` +
	`<div id="scene" style="position:relative;width:1240px;height:680px"></div>` +
	`<canvas id="lueurs" width="1240" height="680" style="position:absolute;left:0;top:0;pointer-events:none"></canvas>` +
	`<script>${b.outputFiles[0].text}</script></body>`);

const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome) { console.log('Chrome introuvable — banc sauté'); process.exit(0); }
const profil = join(CACHE, 'profil');
rmSync(profil, { recursive: true, force: true });
const proc = spawn(chrome, ['--headless=new', ...(GPU ? [] : ['--disable-gpu']), '--no-sandbox',
	`--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`, '--window-size=1280,720',
	// Sans ces deux options, un onglet sans fenêtre visible est ralenti par Chrome.
	'--disable-background-timer-throttling', '--disable-renderer-backgrounding',
	`file:///${join(CACHE, 'p.html').replace(/\\/g, '/')}`], { stdio: 'ignore' });

let ws = null;
const resultats = [];
try {
	let liste = null;
	for (let i = 0; i < 40 && !liste; i++) {
		try { liste = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); } catch { await attendre(250); }
	}
	if (!liste) throw new Error('Chrome ne répond pas');
	ws = new WebSocket(liste.find((c) => c.type === 'page').webSocketDebuggerUrl);
	let id = 0;
	const attentes = new Map();
	const releves = {};
	ws.addEventListener('message', (e) => {
		const m = JSON.parse(e.data);
		if (m.id && attentes.has(m.id)) { attentes.get(m.id)(m); attentes.delete(m.id); }
		// Le signal de la page déclenche un relevé des compteurs du fil principal.
		if (m.method === 'Runtime.bindingCalled') {
			const quand = m.params.payload;
			cdp('Performance.getMetrics').then((r) => { releves[quand] = Object.fromEntries(r.result.metrics.map((x) => [x.name, x.value])); });
		}
	});
	await new Promise((r) => ws.addEventListener('open', r, { once: true }));
	const cdp = (method, params = {}) => new Promise((res) => { const k = ++id; attentes.set(k, res); ws.send(JSON.stringify({ id: k, method, params })); });
	const ev = async (expr) => {
		const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
		if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
		return r.result?.result?.value;
	};
	await cdp('Performance.enable', { timeDomain: 'threadTicks' });
	await cdp('Runtime.addBinding', { name: 'signal' });
	for (let i = 0; i < 40 && !(await ev('window.pret === true')); i++) await attendre(250);
	if (!(await ev('window.pret === true'))) throw new Error('page non montée');

	// Témoin : moteur seul, zéro LED, pour chaque moteur.
	const temoin = {};
	for (const moteur of MOTEURS) {
		const r = await ev(`mesurer(${JSON.stringify({ variante: 'none', n: 0, mode: 'onoff', moteur, duree: DUREE })})`);
		temoin[moteur] = r.travailParS;
		console.log(`témoin ${moteur} : ${r.ips.toFixed(1)} img/s, travail ${r.travailParS.toFixed(0)}/s`);
	}
	for (const moteur of MOTEURS) for (const mode of MODES) for (const n of NS) for (const variante of VARIANTES) {
		const r = await ev(`mesurer(${JSON.stringify({ variante, n, mode, moteur, duree: DUREE })})`);
		r.vitesse = r.travailParS / temoin[moteur];
		// Temps du fil principal par image : style, mise en page, et total des tâches.
		const d = (k) => ((releves.fin?.[k] ?? 0) - (releves.debut?.[k] ?? 0)) * 1000 / Math.max(1, r.ips * r.dureeS);
		r.styleMs = d('RecalcStyleDuration'); r.layoutMs = d('LayoutDuration'); r.tachesMs = d('TaskDuration'); r.scriptMs = d('ScriptDuration');
		resultats.push(r);
		console.log(`${moteur.padEnd(9)} ${mode.padEnd(5)} n=${String(n).padStart(3)} ${variante.padEnd(6)} ` +
			`${r.ips.toFixed(1).padStart(5)} img/s  méd ${r.imageMed.toFixed(1).padStart(5)} ms  p95 ${r.image95.toFixed(1).padStart(5)} ms  ` +
			`fil princ. ${(r.tachesMs - (moteur === 'principal' ? 0 : 0)).toFixed(2).padStart(6)} ms/img (style ${r.styleMs.toFixed(2)})  JS+lit ${r.scriptParImage.toFixed(2).padStart(5)}  vitesse sim ${(100 * r.vitesse).toFixed(0).padStart(3)} %`);
	}
	const sortie = join(CACHE, `resultats-${GPU ? 'gpu' : 'logiciel'}.json`);
	writeFileSync(sortie, JSON.stringify({ duree: DUREE, gpu: GPU, temoin, resultats }, null, 1));
	console.log(`→ ${sortie}`);
} finally {
	ws?.close();
	// Sous Windows, tuer le seul processus parent laisse vivre ses enfants (et le port).
	if (process.platform === 'win32') { try { (await import('node:child_process')).execFileSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], { stdio: 'ignore' }); } catch {} }
	else proc.kill();
}
