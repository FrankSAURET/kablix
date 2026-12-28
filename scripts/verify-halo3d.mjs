// LED allumées dans la vue 3D (`src/webview/mecanique/halo3d.mts`) : point 5
// de Frank (17/12/2026) et point 8 de la priorité du 15/12.
//
//   A. sous Node, three.js : montage de LED réelles (paquets `led`, `rgb-led`,
//      `led-ring` de Kompix Editor) posées par leur repère ; un point lumineux
//      par LED simple ou RVB, un par rang `pixel` de l'anneau ; l'état de la
//      simulation allume la matière et le halo, rang par rang ; éteint, tout
//      revient à la matière d'origine ; une pièce sans repère reste éteinte ;
//   B. Chrome headless (WebGL logiciel) : la vraie vue, deux LED ; allumée, la
//      zone autour de la LED s'éclaircit (pixels lus dans le canvas), plus
//      large avec le halo que sans ; éteinte, l'image revient à l'identique ;
//   C. `--mesure` : 1, 10, 60 et 300 LED, avec et sans halo, images par
//      seconde et durée d'une image (`simuler` + rendu), LED qui changent à
//      chaque image (pire cas). `--gpu` : sans SwiftShader.
//
// A est sauté sans le dépôt de Kompix Editor (paquets), B et C sans Chrome.
// Contre-épreuve : sans le branchement dans `vue3d.mts`, A passe (module
// seul) mais B échoue.
//
// Usage : node scripts/verify-halo3d.mjs [--mesure] [--gpu] [--duree=3000] [--n=1,10,60,300]
import esbuild from 'esbuild';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-halo3d-'));
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
const MESURE = process.argv.includes('--mesure');
const GPU = process.argv.includes('--gpu');
const DUREE = Number(/--duree=(\d+)/.exec(process.argv.join(' '))?.[1] ?? 3000);
const NOMBRES = (/--n=([\d,]+)/.exec(process.argv.join(' '))?.[1] ?? '1,10,60,300').split(',').map(Number);

let ok = 0;
const fails = [];
const check = (cond, label, detail = '') => {
  if (cond) ok++;
  else {
    fails.push(label);
    console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ''}`);
  }
};

const editeur = [process.env.KOMPIX_EDITOR, join(ROOT, '../Kablix/kompix_editor'), join(ROOT, 'kompix_editor')]
  .filter(Boolean).find((d) => existsSync(join(d, 'components/led.kompix')));
if (!editeur) {
  console.log('⚠ dépôt de Kompix Editor absent (paquets led) : banc sauté');
  process.exit(0);
}

// ------------------------------------------------ modules sous Node
const sortie = join(tmp, 'halo3d.mjs');
const p = (f) => JSON.stringify(join(ROOT, f).replace(/\\/g, '/'));
await esbuild.build({
  stdin: {
    contents: [
      `export * from ${p('src/webview/mecanique/vue3d-donnees.mts')};`,
      `export * from ${p('src/webview/mecanique/scene3d.mts')};`,
      `export * from ${p('src/webview/mecanique/halo3d.mts')};`,
      `export * from ${p('src/webview/mecanique/lumiere.mts')};`,
      `export { lireSysteme } from ${p('src/systeme.ts')};`,
      `export { volumesDuSysteme } from ${p('src/systemeVolumes.ts')};`,
    ].join('\n'),
    resolveDir: ROOT, loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: sortie, logLevel: 'error',
  external: ['lit', 'lit/*'],
});
const M = await import(pathToFileURL(sortie).href);
const paquet = (t) => {
  const f = join(editeur, 'components', `${t}.kompix`);
  return existsSync(f) ? readFileSync(f) : undefined;
};

/** Document : `n` LED simples en grille (D1…Dn), plus les extras demandés. */
const piece = (id, type, x, y, ref) => ({
  id, ...(ref ? { ref } : {}), source: { kind: 'kompix', type },
  pose: { pos: { x, y, z: 0 }, rot: { x: 0, y: 0, z: 0 } },
});
const documentLed = (n, extras = []) => {
  const cols = Math.ceil(Math.sqrt(n * 4 / 3));
  const pieces = Array.from({ length: n }, (_, i) => piece(`led${i + 1}`, 'led', (i % cols) * 10, Math.floor(i / cols) * 10, `D${i + 1}`));
  return { format: 'kablix-system', version: 1, pieces: [...pieces, ...extras] };
};
const donneesDe = async (brut) => {
  const { systeme: doc, problemes } = M.lireSysteme(brut);
  const volumes = await M.volumesDuSysteme(doc, paquet, []);
  return { doc, volumes, problemes };
};

// ------------------------------------------------ A. sous Node
console.log('A. points lumineux du montage, sous Node');
{
  const l = M.lumiereLed('green', 0.5);
  check(Math.abs(l.g - 0.5) < 1e-9 && l.r < l.g, 'lumiereLed : vert à mi-luminosité', JSON.stringify(l));
  check(M.lumiereLed('bidon', 1).r === 1 && M.lumiereLed('#00ff00', 1).g === 1, 'lumiereLed : couleur inconnue = rouge, #rrggbb lu');
  check(M.lumiereRvb(255, 0, 128, 255).b > 0.5 && M.lumiereRvb(2, 0, 0).r === 1, 'lumiereRvb : 0-255 ramené à 0-1, borné');

  const brut = documentLed(1, [
    piece('rvb', 'rgb-led', 30, 0, 'L2'),
    piece('anneau', 'led-ring', 80, 0, 'R1'),
    piece('muette', 'led', 0, 40),
  ]);
  const donnees = await donneesDe(brut);
  const vue = M.vue3D(donnees);
  const sains = vue.pieces.filter((q) => !q.defauts.length).map((q) => q.id).sort().join(',');
  check(sains === 'anneau,led1,muette,rvb', 'LED, LED RVB et anneau ont un volume (paquets lus)', `${sains} — ${JSON.stringify(vue.pieces.map((q) => [q.id, q.defauts]))}`);
  const sc = await M.construireScene(vue);
  const reperes = new Map(vue.pieces.filter((q) => q.repere).map((q) => [q.id, q.repere]));
  const L = M.lumieresDuMontage(sc.pieces, sc.objets, reperes);
  const pixels = sc.objets.filter((o) => o.userData.piece === 'anneau' && Number.isInteger(o.userData.pixel));
  const rangs = new Set(pixels.map((o) => o.userData.pixel)).size;
  check(rangs >= 12, 'anneau : pièces `pixel` portées par userData', rangs);
  const e0 = L.etat();
  check(e0.points === 2 + rangs && e0.allumes === 0 && e0.halos === 0, `points : 1 LED + 1 RVB + ${rangs} pixels, tout éteint`, JSON.stringify(e0));
  const anneau = Array.from({ length: rangs }, (_, i) => (i % 2 ? { r: 0, g: 0, b: 0 } : { r: 0, g: 0, b: 1 }));
  L.appliquer({ D1: [M.lumiereLed('red', 1)], L2: [{ r: 0, g: 1, b: 0 }], R1: anneau });
  const e1 = L.etat();
  const pairs = Math.ceil(rangs / 2);
  check(e1.allumes === 2 + pairs && e1.halos === 2 + pairs, `allumés : LED, RVB et ${pairs} pixels sur ${rangs}`, JSON.stringify(e1));
  const corps = sc.objets.find((o) => o.userData.piece === 'led1' && o.userData.sous === 'corps');
  check(corps && corps.material.emissive.r > 0.9 && corps.material.emissive.g < 0.2, 'LED rouge : matière éclairée en rouge', corps?.material.emissive.getHexString());
  const patte = sc.objets.find((o) => o.userData.piece === 'led1' && /^patte/.test(o.userData.sous));
  check(patte && patte.material.emissive.getHex() === 0, 'patte de la LED : pas éclairée');
  const halo = sc.pieces.get('led1').getObjectByName('halo:led1:0');
  check(halo?.isSprite && halo.material.blending === 2 && halo.material.depthWrite === false, 'halo : Sprite additif, sans écriture de profondeur');
  const halo2 = sc.pieces.get('rvb').getObjectByName('halo:rvb:0');
  check(halo.material.map === halo2.material.map, 'halo : texture partagée');
  const muette = sc.objets.find((o) => o.userData.piece === 'muette' && o.userData.sous === 'corps');
  check(muette.material.emissive.getHex() === 0 && !sc.pieces.get('muette').getObjectByName('halo:muette:0'), 'LED sans repère : ni halo ni éclairage');
  L.appliquer({ D1: [M.lumiereLed('red', 0.002)] });
  const e2 = L.etat();
  check(e2.allumes === 0 && e2.halos === 0, 'luminosité infime ou repère absent de l\'état : éteint', JSON.stringify(e2));
  check(corps.material.emissive.getHex() === 0, 'éteinte : matière d\'origine');
  L.appliquer(undefined);
  check(L.etat().halos === 0, 'fin de simulation : tout éteint');
  const sansHalo = M.lumieresDuMontage(sc.pieces, sc.objets, reperes, false);
  sansHalo.appliquer({ D1: [M.lumiereLed('red', 1)] });
  check(sansHalo.etat().allumes === 1 && sansHalo.etat().halos === 0, 'option sans halo : matière seule');
  sansHalo.appliquer(undefined);

  // Barre de 10 LED (recette A10.8a) : un point par `segment-N`, couleurs de la palette.
  const db = await donneesDe({ format: 'kablix-system', version: 1, pieces: [piece('barre', 'led-bar', 0, 0, 'Aff1')] });
  const vb = M.vue3D(db);
  const sb = await M.construireScene(vb);
  const B = M.lumieresDuMontage(sb.pieces, sb.objets, new Map([['barre', 'Aff1']]));
  const seg = (i) => sb.objets.find((o) => o.userData.sous === `segment-${i}`)?.material;
  check(B.etat().points === 10 && B.etat().allumes === 0, 'barre : 10 points, éteints', JSON.stringify(B.etat()));
  B.appliquer({ Aff1: M.lumieresBarre('GYR', [1, 0, 0, 0, 0, 1, 0, 0, 0, 1]) });
  check(B.etat().allumes === 3 && B.etat().halos === 3, 'barre : segments 0, 5 et 9 allumés, eux seuls', JSON.stringify(B.etat()));
  const [v0, j5, r9, e1b] = [0, 5, 9, 1].map((i) => seg(i)?.emissive);
  check(v0 && v0.g > v0.r && j5.r > 0.5 && j5.g > 0.5 && r9.r > 0.9 && r9.g < 0.1 && e1b.getHex() === 0, 'barre GYR : vert, jaune, rouge, voisin éteint', [v0, j5, r9, e1b].map((c) => c?.getHexString()).join());
  check(M.lumieresBarre(undefined, [1])[0].g > 0.9 && M.lumieresBarre('blue', [1])[0].b === 1, 'barre : sans couleur = GYR, couleur nommée suivie');
  B.appliquer({ Aff1: M.lumieresBarre('GYR', Array(10).fill(0)) });
  check(B.etat().allumes === 0, 'barre : tout à zéro, éteinte');
  B.dispose();
  sb.dispose();
  L.dispose();
  check(!sc.pieces.get('led1').getObjectByName('halo:led1:0'), 'dispose : halos retirés');
  sc.dispose();
}

// ------------------------------------------------ B / C. Chrome
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find((c) => c && existsSync(c));

async function navigateur(fn) {
  const CACHE = join(ROOT, 'node_modules', '.cache-halo3d');
  mkdirSync(CACHE, { recursive: true });
  const b = await esbuild.build({
    entryPoints: [join(ROOT, 'src/webview/vue3d.mts')], bundle: true, format: 'iife', write: false,
    platform: 'browser', logLevel: 'error',
  });
  const css = readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8');
  writeFileSync(join(CACHE, 'p.html'),
    `<!doctype html><meta charset=utf8><style>${css}</style><body style="margin:0">` +
    `<div id="vue3d" class="vue3d" style="left:0;top:0;width:800px;height:600px"><div class="vue3d__head">3D</div>` +
    `<div id="vue3d-scene" class="vue3d__scene"></div></div>` +
    `<script>${b.outputFiles[0].text}</script></body>`);
  const profil = join(CACHE, 'profil');
  rmSync(profil, { recursive: true, force: true });
  const rendu = GPU ? [] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
  const proc = spawn(chrome, ['--headless=new', '--no-sandbox', ...rendu, '--remote-debugging-port=0',
    `--user-data-dir=${profil}`, '--window-size=900,700', `file:///${join(CACHE, 'p.html').replace(/\\/g, '/')}`], { stdio: 'ignore' });
  let ws = null;
  try {
    let port = 0;
    for (let i = 0; i < 60 && !port; i++) {
      try { port = Number(readFileSync(join(profil, 'DevToolsActivePort'), 'utf8').split('\n')[0]); } catch { await attendre(250); }
    }
    if (!port) throw new Error('Chrome n\'a pas ouvert de port de mise au point');
    let liste = null;
    for (let i = 0; i < 40 && !liste; i++) {
      try { liste = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await attendre(250); }
    }
    ws = new WebSocket(liste.find((c) => c.type === 'page').webSocketDebuggerUrl);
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
      if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 800));
      return r.result?.result?.value;
    };
    for (let i = 0; i < 40 && !(await ev('typeof KablixVue3D === "object"')); i++) await attendre(250);
    // Ouvre une vue sur `donnees` ; `halo` = false : matière seule.
    const ouvrir = async (donnees, halo = true) => {
      await ev(`(window.vue && window.vue.fermer(), window.vue = null, true)`);
      const r = await ev(`KablixVue3D.ouvrir(document.getElementById('vue3d-scene'), ${JSON.stringify(donnees).replace(/</g, '\\u003c')},
        { role: 'rôle', repere: 'repère', mecanique: 'pièce', sansWebgl: 'sans WebGL', butee: 'butée', sansSource: 'non piloté', defauts: {} },
        { halo: ${halo} }).then((v) => { window.vue = v; return 'ok'; }, (e) => String(e && e.stack || e))`);
      if (r !== 'ok') throw new Error(r);
    };
    await fn({ ev, ouvrir });
  } finally {
    ws?.close();
    proc.kill();
  }
}

// Lit le canvas : nombre de pixels « rouges » (r > g + 60) et somme de r.
const LIRE = `(() => { const c = document.querySelector('.vue3d__canvas');
  const o = document.createElement('canvas'); o.width = c.width; o.height = c.height;
  const x = o.getContext('2d'); x.drawImage(c, 0, 0);
  const d = x.getImageData(0, 0, o.width, o.height).data; let rouges = 0, somme = 0;
  for (let i = 0; i < d.length; i += 4) { somme += d[i]; if (d[i] > d[i + 1] + 60 && d[i] > 120) rouges++; }
  return JSON.stringify({ rouges, somme }); })()`;
const ETAT = (allume) => `({ servos: {}, moteurs: {}, lumieres: ${allume ? "{ D1: [{ r: 1, g: 0.1, b: 0.1 }], D2: [{ r: 1, g: 0.1, b: 0.1 }] }" : '{}'} })`;

if (!chrome) {
  console.log('B. ⚠ Chrome introuvable : étage sauté');
} else if (!MESURE) {
  console.log('B. Chrome headless, vraie vue');
  const donnees = await donneesDe(documentLed(2));
  await navigateur(async ({ ev, ouvrir }) => {
    const mesurer = async (halo) => {
      await ouvrir(donnees, halo);
      const l = JSON.parse(await ev('JSON.stringify(window.vue.lumieres())'));
      const eteint = JSON.parse(await ev(LIRE));
      await ev(`(window.vue.simuler(${ETAT(true)}, 0.02), true)`);
      const allume = JSON.parse(await ev(LIRE));
      const l2 = JSON.parse(await ev('JSON.stringify(window.vue.lumieres())'));
      await ev(`(window.vue.simuler(${ETAT(false)}, 0.02), true)`);
      const reteint = JSON.parse(await ev(LIRE));
      await ev('(window.vue.arreter(), true)');
      return { l, l2, eteint, allume, reteint };
    };
    const avec = await mesurer(true);
    const sans = await mesurer(false);
    check(avec.l.points === 2 && avec.l2.allumes === 2 && avec.l2.halos === 2, 'vue réelle : 2 points lumineux, allumés par simuler', JSON.stringify([avec.l, avec.l2]));
    check(avec.allume.somme > avec.eteint.somme, 'allumée : l\'image s\'éclaircit', `${avec.eteint.somme} → ${avec.allume.somme}`);
    check(avec.allume.rouges > sans.allume.rouges, 'halo : zone rouge plus large qu\'avec la matière seule', `${sans.allume.rouges} px sans halo, ${avec.allume.rouges} px avec`);
    check(sans.allume.somme > sans.eteint.somme, 'sans halo : la matière s\'éclaire quand même', `${sans.eteint.somme} → ${sans.allume.somme}`);
    check(avec.reteint.somme === avec.eteint.somme, 'éteinte : image identique à l\'image de départ', `${avec.eteint.somme} / ${avec.reteint.somme}`);
  });
} else {
  console.log(`C. mesure (${GPU ? 'GPU' : 'rendu logiciel'}, ${DUREE} ms par cas)`);
  const resultats = [];
  await navigateur(async ({ ev, ouvrir }) => {
    for (const n of NOMBRES) {
      const donnees = await donneesDe(documentLed(n));
      for (const halo of [false, true]) {
        await ouvrir(donnees, halo);
        // Pire cas : chaque LED change de luminosité à chaque image.
        const r = JSON.parse(await ev(`new Promise((fin) => {
          const n = ${n}; const t0 = performance.now(); let images = 0, travail = 0;
          const pas = () => {
            const lum = {}; for (let i = 1; i <= n; i++) { const k = (Math.sin(images / 7 + i) + 1) / 2; lum['D' + i] = [{ r: k, g: 0.1 * k, b: 0.1 * k }]; }
            const a = performance.now(); window.vue.simuler({ servos: {}, moteurs: {}, lumieres: lum }, 1 / 60); travail += performance.now() - a;
            images++;
            if (performance.now() - t0 < ${DUREE}) requestAnimationFrame(pas);
            else fin(JSON.stringify({ ips: images * 1000 / (performance.now() - t0), ms: travail / images }));
          };
          requestAnimationFrame(pas);
        })`));
        resultats.push({ n, halo, ...r });
        console.log(`  ${String(n).padStart(3)} LED ${halo ? 'avec halo' : 'sans halo'} : ${r.ips.toFixed(1)} images/s, ${r.ms.toFixed(2)} ms par image`);
      }
    }
  });
  writeFileSync(join(ROOT, 'node_modules', '.cache-halo3d', `mesures-${GPU ? 'gpu' : 'logiciel'}.json`), JSON.stringify(resultats, null, 1));
}

rmSync(tmp, { recursive: true, force: true });
console.log(fails.length ? `\n${fails.length} échec(s), ${ok} réussite(s)` : `\nverify:halo3d — ${ok} vérifications vertes`);
process.exit(fails.length ? 1 : 0);
