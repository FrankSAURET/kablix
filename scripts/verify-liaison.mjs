// Contrôle de liaison page ↔ hôte (src/webview/liaison.mts), rapport 2fc7af18 :
// VS Code redémarre l'hôte d'extensions sous un atelier ouvert ; la page reste
// modifiable mais ne parle plus à personne. Elle doit le dire d'elle-même.
//
// Le vrai module est bundlé et piloté par une horloge et une minuterie
// factices ; le branchement page/hôte est contrôlé dans les sources.
//
// Usage : node scripts/verify-liaison.mjs
import esbuild from 'esbuild';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-liaison-'));
const out = join(tmp, 'liaison.mjs');
await esbuild.build({
  entryPoints: [join(ROOT, 'src', 'webview', 'liaison.mts')],
  outfile: out,
  bundle: true,
  platform: 'node',
  format: 'esm',
  logLevel: 'silent',
});
const L = await import(pathToFileURL(out).href);

const checks = [];
const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });

/** Monde factice : horloge, minuterie à la main, messages envoyés, signaux. */
function monde() {
  const m = { t: 0, tour: undefined, envoyes: [], signaux: [], annule: false };
  m.liaison = L.surveillerLiaison({
    envoyer: (id) => m.envoyes.push(id),
    signaler: (perdue) => m.signaux.push(perdue),
    maintenant: () => m.t,
    programmer: (fn) => {
      m.tour = fn;
      return 'h';
    },
    annuler: (h) => {
      m.annule = h === 'h';
    },
  });
  /** Avance de `ms` en tours réguliers de 5 s ; `repond` : l'hôte répond à chaque tour. */
  m.avance = (ms, repond) => {
    for (let fait = 0; fait < ms; fait += 5000) {
      m.t += 5000;
      m.tour();
      if (repond) m.liaison.recu();
    }
  };
  return m;
}

// 1. Hôte vivant : jamais d'alerte.
let m = monde();
m.avance(120000, true);
ok('hôte vivant : une interrogation toutes les 5 s', m.envoyes.length === 24, m.envoyes.length);
ok('hôte vivant : aucune alerte en 2 min', m.signaux.length === 0, JSON.stringify(m.signaux));

// 2. Hôte muet (redémarré sous l'atelier) : alerte au bout de 15 s, une seule fois.
m = monde();
m.avance(10000, false);
ok('hôte muet : pas d’alerte avant 15 s', m.signaux.length === 0, JSON.stringify(m.signaux));
m.avance(5000, false);
ok('hôte muet : alerte à 15 s', JSON.stringify(m.signaux) === '[true]', JSON.stringify(m.signaux));
m.avance(60000, false);
ok('hôte muet : l’alerte n’est pas répétée', m.signaux.length === 1, JSON.stringify(m.signaux));
ok('hôte muet : la page continue d’interroger', m.envoyes.length === 15, m.envoyes.length);

// 3. Hôte simplement occupé : la réponse tardive efface l'alerte.
m.liaison.recu();
ok('réponse tardive : l’alerte est effacée', JSON.stringify(m.signaux) === '[true,false]', JSON.stringify(m.signaux));
m.avance(10000, true);
ok('réponse tardive : plus d’alerte ensuite', m.signaux.length === 2, JSON.stringify(m.signaux));

// 4. Veille de l'ordinateur / page masquée étranglée : un tour très en retard ne
//    vaut pas déconnexion.
m = monde();
m.avance(5000, true);
m.t += 10 * 60 * 1000; // 10 min sans tour
m.tour();
ok('tour en retard (veille) : pas d’alerte au réveil', m.signaux.length === 0, JSON.stringify(m.signaux));
m.avance(15000, false);
ok('après le réveil, un vrai silence de 15 s est bien signalé', JSON.stringify(m.signaux) === '[true]', JSON.stringify(m.signaux));

// 5. arreter() coupe la minuterie.
m.liaison.arreter();
ok('arreter() annule la minuterie', m.annule);

// 6. Branchement réel.
const sim = readFileSync(join(ROOT, 'src', 'webview', 'sim.mts'), 'utf8');
const panel = readFileSync(join(ROOT, 'src', 'panel.ts'), 'utf8');
const html = readFileSync(join(ROOT, 'src', 'webview-html.ts'), 'utf8');
const css = readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8');
const i18n = readFileSync(join(ROOT, 'src', 'webview', 'i18n.mts'), 'utf8');
ok(
  'sim.mts : la surveillance démarre après « ready » et interroge par le message liaison',
  /type: 'ready' \}\);[\s\S]{0,800}?surveillerLiaison\(\{[\s\S]{0,200}?type: 'liaison'/.test(sim)
);
ok('sim.mts : la réponse liaisonOk est transmise à la surveillance', /case 'liaisonOk':\s*liaison\?\.recu\(\);/.test(sim));
ok('sim.mts : l’alerte affiche/masque le bandeau host-banner', /getElementById\('host-banner'\)[\s\S]{0,600}?hostBanner\.hidden = !perdue/.test(sim));
const debutMsg = panel.indexOf("if (msg?.type === 'liaison')");
const lastActive = panel.indexOf('SimulatorPanel.lastActive = this;', debutMsg > 0 ? debutMsg - 2000 : 0);
ok(
  'panel.ts : l’hôte répond liaisonOk AVANT de marquer la session active (sinon vol de cible)',
  debutMsg > 0 && lastActive > debutMsg && /type: 'liaisonOk'[\s\S]{0,40}?return;/.test(panel.slice(debutMsg, lastActive))
);
ok('webview-html.ts : bandeau host-banner caché au départ', /id="host-banner"[^>]*hidden/.test(html));
ok('styles.css : host-banner placé sous le bandeau de simulation', /\.host-banner\s*\{[^}]*top:\s*76px/.test(css));
ok('i18n.mts : texte FR du bandeau', /Kablix ne répond plus à cet atelier/.test(i18n));

// 7. La VRAIE page dans Chrome headless (temps virtuel) : hôte muet → bandeau ;
//    hôte qui répond à chaque interrogation → jamais de bandeau.
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome) {
  console.log('Chrome introuvable — mesures de page sautées.');
} else {
  const fauxVscode = {
    name: 'faux-vscode',
    setup(build) {
      build.onResolve({ filter: /^vscode$/ }, () => ({ path: 'vscode', namespace: 'faux' }));
      build.onLoad({ filter: /.*/, namespace: 'faux' }, () => ({
        contents: [
          'export const l10n = { t: (s, ...a) => String(s).replace(/\\{(\\d+)\\}/g, (_, i) => a[i]) };',
          'export const Uri = { joinPath: (...p) => p.join("/") };',
          'export const workspace = { getConfiguration: () => ({ get: (k, d) => d }) };',
          'export const env = { language: "en" };',
          'export const ExtensionMode = { Production: 1, Development: 2, Test: 3 };',
          'export const extensions = { getExtension: () => ({ packageJSON: { version: "2050.1.0", buildNumber: 1 } }) };',
        ].join('\n'),
        loader: 'js',
      }));
    },
  };
  const entree = join(tmp, 'entree-html.ts');
  writeFileSync(entree, [
    `import { buildWebviewHtml } from ${JSON.stringify(join(ROOT, 'src', 'webview-html').replace(/\\/g, '/'))};`,
    'export const html = buildWebviewHtml({ asWebviewUri: (u) => String(u), cspSource: "file:" }, "media");',
  ].join('\n'));
  const paquetHtml = await esbuild.build({
    entryPoints: [entree], bundle: true, format: 'esm', write: false, platform: 'node',
    external: ['node:crypto'], plugins: [fauxVscode], absWorkingDir: ROOT, logLevel: 'silent',
  });
  writeFileSync(join(tmp, 'html.mjs'), paquetHtml.outputFiles[0].text);
  const { html } = await import(pathToFileURL(join(tmp, 'html.mjs')).href);
  const bundle = await esbuild.build({
    entryPoints: [join(ROOT, 'src', 'webview', 'sim.mts')],
    bundle: true, format: 'iife', write: false,
    define: { __BUILD_NUMBER__: '"1"' },
    loader: { '.svg': 'text', '.webp': 'dataurl', '.png': 'dataurl', '.gif': 'dataurl', '.mp4': 'dataurl', '.ico': 'dataurl' },
    absWorkingDir: ROOT, logLevel: 'silent',
  });
  writeFileSync(join(tmp, 'bundle.js'), bundle.outputFiles[0].text);
  const css = readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8');

  /** Rend la page ; `repond` : le faux hôte répond liaisonOk à chaque interrogation. */
  const rendre = (repond, nom) => {
    const pont = `window.__liaisons = 0;
window.acquireVsCodeApi = () => ({
  postMessage: (m) => {
    if (m && m.type === 'liaison') {
      window.__liaisons++;
      ${repond ? "setTimeout(() => window.postMessage({ type: 'liaisonOk' }, '*'), 50);" : ''}
    }
  },
  getState: () => undefined, setState: () => {},
});`;
    writeFileSync(join(tmp, `pont-${nom}.js`), pont);
    let page = html
      .replace(/<script[^>]*src="[^"]*webview\.js"[^>]*>[\s\S]*?<\/script>/,
        `<script src="pont-${nom}.js"></scr` + 'ipt><script src="bundle.js"></scr' + 'ipt>')
      .replace(/<link[^>]*styles\.css[^>]*>/, `<style>${css}</style>`)
      .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
    page += `<script>window.addEventListener('load', () => setTimeout(() => {
      const b = document.getElementById('host-banner');
      const p = document.createElement('pre');
      p.id = 'mesures';
      p.textContent = JSON.stringify({ present: !!b, visible: !!b && !b.hidden && getComputedStyle(b).display !== 'none',
        texte: b ? b.textContent : '', liaisons: window.__liaisons });
      document.body.appendChild(p);
    }, 18000));</scr` + 'ipt>';
    const f = join(tmp, `${nom}.html`);
    writeFileSync(f, page);
    const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--allow-file-access-from-files',
      '--virtual-time-budget=25000', '--dump-dom', `file:///${f.replace(/\\/g, '/')}`],
      { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    const mm = dom.match(/<pre id="mesures"[^>]*>([\s\S]*?)<\/pre>/);
    return mm ? JSON.parse(mm[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')) : null;
  };
  const muet = rendre(false, 'muet');
  const vivant = rendre(true, 'vivant');
  ok('vraie page, hôte muet : la page interroge l’hôte', muet && muet.liaisons >= 3, JSON.stringify(muet));
  ok('vraie page, hôte muet : bandeau affiché au bout de 18 s, avec son texte',
    muet && muet.visible && /no longer responding/.test(muet.texte), JSON.stringify(muet));
  ok('vraie page, hôte vivant : aucun bandeau', vivant && vivant.present && !vivant.visible, JSON.stringify(vivant));
}

let failed = 0;
for (const c of checks) {
  if (!c.ok) failed++;
  console.log(`${c.ok ? '✅' : '❌'} ${c.name}${c.ok || !c.detail ? '' : ` — ${c.detail}`}`);
}
console.log(`\n${checks.length - failed}/${checks.length} contrôles OK`);
process.exit(failed ? 1 : 0);
