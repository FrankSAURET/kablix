// Banc de la page de saisie « Recette mécatronique.html » (v2026.11.5.473).
//
// 1. Noyau (lecture / réécriture du Markdown), extrait de la page et joué sous node :
//    - la vraie recette se relit sans rien perdre (toutes les lignes à case Résultat
//      ont une clé unique) ;
//    - aucune modification = texte rendu octet pour octet ;
//    - une saisie ne change QUE sa ligne, et seulement la case Résultat ;
//    - la saisie est replacée par clé même si le fichier a bougé entre-temps
//      (ligne ajoutée plus haut), et une ligne disparue est signalée, pas écrite ;
//    - « | » et sauts de ligne de la saisie sont échappés (\| et <br>).
// 2. Rendu dans Chrome headless (--dump-dom) avec la vraie recette injectée :
//    une section repliable par titre, trois boutons + une zone par ligne,
//    sections traitées (région ✅) repliées, sections avec du ⬜ dépliées.
// 3. Sauvegarde sans perte de focus (v2026.11.5.477), scénario joué dans Chrome.
// 4. Serveur local « npm run recette » : lecture, écriture d'une seule ligne, CRLF,
//    images, rien hors du dépôt, page servie chargée sans sélecteur.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, execFile } from 'node:child_process';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
// RECETTE_HTML : autre page à éprouver (contre-épreuve sur l'ancienne version).
const html = readFileSync(process.env.RECETTE_HTML ?? join(root, 'Recette mécatronique.html'), 'utf8');
const md = readFileSync(join(root, 'Recette mécatronique.md'), 'utf8').replace(/\r\n/g, '\n');

let ok = 0, ko = 0;
const verif = (cond, nom, detail = '') => { if (cond) { ok++; console.log('  ✅ ' + nom); } else { ko++; console.log('  ❌ ' + nom + (detail ? ' — ' + detail : '')); } };

// --- 1. Noyau
const m = /\/\/ #core-debut[^\n]*\n([\s\S]*?)\/\/ #core-fin/.exec(html);
if (!m) { console.error('❌ marqueurs #core-debut / #core-fin introuvables'); process.exit(1); }
const ctx = {};
vm.runInNewContext(m[1] + '\nthis.k = { analyser, appliquer, lireResultat, cellulesBrutes };', ctx);
const { analyser, appliquer, lireResultat } = ctx.k;

console.log('Noyau :');
const a = analyser(md);
const cles = new Set(a.rangs.map((r) => r.cle));
verif(a.rangs.length > 300, `lignes de recette relevées (${a.rangs.length})`);
verif(cles.size === a.rangs.length, 'clés uniques');
verif(appliquer(md, {}).texte === md, 'sans modification : texte identique');

const titres = a.blocs.filter((b) => b.type === 'titre');
const nbTitresMd = md.split('\n').filter((l) => /^#{1,6}\s/.test(l)).length;
verif(titres.length === nbTitresMd, `titres relevés (${titres.length}/${nbTitresMd})`);
const nbTraites = (md.match(/<!--\s*#region/g) ?? []).length;
verif(titres.filter((t) => t.traite).length === nbTraites, `sections traitées repérées (${nbTraites})`);

const statuts = { '⬜ x': 'af', 'ok': 'ok', 'OK — vu': 'ok', 'nok le servo tourne': 'nok', '?? quoi': 'q', 'NN': 'af', '✅': 'ok', '❌ non': 'nok', '❓': 'q', '': 'af', 'okay': 'af', 'Rien à voir': 'af' };
verif(Object.entries(statuts).every(([s, st]) => lireResultat(s).statut === st), 'jetons de statut (ok, nok, ??, NN, symboles, casse)',
  Object.entries(statuts).filter(([s, st]) => lireResultat(s).statut !== st).map(([s]) => JSON.stringify(s)).join(', '));

// Une saisie sur une ligne ⬜ : seule la case Résultat de cette ligne change.
const cible = a.rangs.find((r) => r.res.statut === 'af' && r.res.jeton === '⬜');
const { texte: t1, perdues: p1 } = appliquer(md, { [cible.cle]: { statut: 'nok', saisie: 'le levier | reste bas\nseconde ligne' } });
const l0 = md.split('\n'), l1 = t1.split('\n');
const diff = l0.map((l, i) => (l !== l1[i] ? i : -1)).filter((i) => i >= 0);
verif(p1.length === 0 && diff.length === 1 && diff[0] === cible.ligne, `une seule ligne changée (${cible.cellules[0]})`, JSON.stringify(diff));
const r1 = analyser(t1).rangs.find((r) => r.cle === cible.cle);
verif(r1.res.statut === 'nok' && r1.res.jeton === 'nok', 'statut relu : nok');
verif(r1.cellules[r1.col] === 'nok ' + cible.res.texte.replace(/\|/g, '\\|') || r1.cellules[r1.col] === 'nok le levier \\| reste bas<br>seconde ligne', 'saisie échappée (\\| et <br>)', r1.cellules[r1.col]);
verif(r1.cellules.slice(0, r1.col).join('§') === cible.cellules.slice(0, cible.col).join('§'), 'cases Faire / Attendu intactes');

// Fichier modifié ailleurs entre-temps : une ligne ajoutée plus haut, la saisie suit sa clé.
const decale = md.replace('\n# A. Kablix\n', '\nLigne ajoutée par Claude pendant la saisie.\n\n# A. Kablix\n');
const { texte: t2 } = appliquer(decale, { [cible.cle]: { statut: 'ok', saisie: '' } });
const r2 = analyser(t2).rangs.find((r) => r.cle === cible.cle);
verif(t2.includes('Ligne ajoutée par Claude') && r2.res.jeton === 'ok' && r2.res.texte === '', 'saisie replacée par clé dans un fichier qui a bougé');

// Ligne disparue : signalée, rien d'écrit.
const { texte: t3, perdues: p3 } = appliquer(md, { 'Titre inexistant\u0001Z9\u00011': { statut: 'ok', saisie: '' } });
verif(p3.length === 1 && t3 === md, 'ligne disparue signalée, fichier intact');

// Statut inchangé, texte ajouté : le jeton d'origine est gardé.
const okRang = a.rangs.find((r) => r.res.jeton === '✅');
const { texte: t4 } = appliquer(md, { [okRang.cle]: { statut: 'ok', saisie: 'vu' } });
verif(analyser(t4).rangs.find((r) => r.cle === okRang.cle).cellules[okRang.col] === '✅ vu', 'statut inchangé : jeton ✅ gardé');

// Priorité (recette R.6, v2026.11.5.478) : jeton P1…P10 après le statut, rien pour 5.
const prios = { '?? P2 quoi': [2, 'q', 'quoi'], 'nok P10': [10, 'nok', ''], 'P3 texte': [3, 'af', 'texte'], 'ok mot': [5, 'ok', 'mot'], 'ok P11 x': [5, 'ok', 'P11 x'], '✅ Pas de souci': [5, 'ok', 'Pas de souci'] };
verif(Object.entries(prios).every(([s, [p, st, tx]]) => { const l = lireResultat(s); return l.prio === p && l.statut === st && l.texte === tx; }), 'jeton de priorité lu (P1 à P10, 5 par défaut)',
  Object.entries(prios).filter(([s, [p, st, tx]]) => { const l = lireResultat(s); return !(l.prio === p && l.statut === st && l.texte === tx); }).map(([s]) => JSON.stringify(s)).join(', '));
const casDe = (t, cle) => { const r = analyser(t).rangs.find((x) => x.cle === cle); return r.cellules[r.col]; };
const { texte: t5 } = appliquer(md, { [cible.cle]: { statut: 'q', saisie: 'pas compris', prio: 2 } });
verif(casDe(t5, cible.cle) === '?? P2 pas compris', 'priorité 2 écrite après le statut', casDe(t5, cible.cle));
const { texte: t6 } = appliquer(t5, { [cible.cle]: { statut: 'q', saisie: 'pas compris', prio: 5 } });
verif(casDe(t6, cible.cle) === '?? pas compris', 'priorité remise à 5 : jeton retiré', casDe(t6, cible.cle));
const { texte: t7 } = appliquer(t5, { [cible.cle]: { statut: 'q', saisie: 'texte changé' } });
verif(casDe(t7, cible.cle) === '?? P2 texte changé', 'priorité non fournie : celle du fichier gardée', casDe(t7, cible.cle));

// --- 2. Rendu Chrome
console.log('Rendu Chrome :');
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome) console.log('  Chrome introuvable — rendu sauté');
else {
  const cache = join(root, 'node_modules', '.cache-recette'); mkdirSync(cache, { recursive: true });
  const page = html.replace('<script>', `<script>window.RECETTE_TEXTE = ${JSON.stringify(md).replace(/</g, '\\u003c')};</script>\n<script>`);
  writeFileSync(join(cache, 'p.html'), page);
  const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', '--virtual-time-budget=5000', '--dump-dom',
    `file:///${join(cache, 'p.html').replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  // Compter dans <main> seulement : le texte du script de la page figure aussi dans le DOM.
  const corps = dom.slice(dom.indexOf('<main'), dom.indexOf('</main>'));
  const n = (re) => (corps.match(re) ?? []).length;
  verif(n(/<details /g) === titres.length, `une section repliable par titre (${n(/<details /g)})`);
  verif(n(/class="zone"/g) === a.rangs.length, `une zone de saisie par ligne (${n(/class="zone"/g)})`);
  verif(n(/class="b-ok/g) === a.rangs.length && n(/class="b-nok/g) === a.rangs.length && n(/class="b-q/g) === a.rangs.length, 'trois boutons ok / nok / ?? par ligne');
  verif(n(/<select class="prio/g) === a.rangs.length && n(/class="b-gras/g) === a.rangs.length, 'liste de priorité et bouton gras par ligne');
  // Une case du fichier avec du **gras** s'affiche en gras dans sa zone.
  const avecGras = a.rangs.filter((r) => /\*\*[^*]+\*\*/.test(r.res.texte)).length;
  verif(avecGras === 0 || n(/<div class="zone"[^>]*>[^]*?<b>/g) > 0, `**…** affiché en gras dans les zones (${avecGras} case(s) concernée(s))`);
  const traites = [...dom.matchAll(/<details ([^>]*)class="traite[^"]*"([^>]*)>/g)].map((x) => x[0]);
  verif(traites.length === nbTraites && traites.every((d) => !/\sopen/.test(d)), `sections traitées repliées (${traites.length})`);
  const restants = [...dom.matchAll(/<details ([^>]*)>/g)].map((x) => x[0]).filter((d) => /data-reste="[1-9]/.test(d));
  verif(restants.length > 0 && restants.every((d) => /\sopen/.test(d)), `sections avec du reste à faire dépliées (${restants.length})`);
  verif(/id="compte"><span class="k-af">⬜ \d+/.test(dom), 'compteurs en tête');

  // 3. Sauvegarde sans perte de focus (réponse R.1 de Frank, v2026.11.5.477). Fichier simulé
  //    (poignée factice posée dans la variable « fichier » de la page) : clic ok sur A → écrit ;
  //    frappe dans B puis 1,5 s d'attente → B garde le focus (l'ancienne page redessinait tout
  //    une seconde après la frappe) ; sortie de B vers C avec le fichier modifié ailleurs →
  //    écrit, page réaffichée, focus rendu à C.
  console.log('Sauvegarde sans perte de focus (Chrome) :');
  const essai = `<script>
(async () => {
  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  let disque = window.RECETTE_TEXTE, ecritures = 0; const res = {};
  fichier = { name: 'recette.md', getFile: async () => ({ name: 'recette.md', text: async () => disque }),
    createWritable: async () => ({ write: async (t) => { disque = t; }, close: async () => { ecritures++; } }),
    queryPermission: async () => 'granted' };
  await dormir(100);
  const libres = [...document.querySelectorAll('tr.s-af')].filter((tr) => tr.querySelector('.zone') && /^\\s*$/.test(tr.querySelector('.zone').textContent));
  let [A, B, C, D] = [libres[0], libres[5], libres[10], libres[15]];
  const num = (tr) => tr.cells[0].textContent.trim(); const zone = (tr) => tr.querySelector('.zone');
  res.lignes = [num(A), num(B), num(C), num(D)];
  const taper = (z, t) => { z.focus(); z.textContent = t; z.dispatchEvent(new Event('input', { bubbles: true })); };
  taper(zone(A), 'essai-a'); A.querySelector('.b-ok').click(); await dormir(300);
  res.clicEcrit = ecritures >= 1 && disque.includes('ok essai-a');
  const zb = zone(B); taper(zb, 'essai-b'); await dormir(1500);
  res.focusGarde = document.activeElement === zb && zb.isConnected && zb.textContent === 'essai-b';
  disque = 'Ligne ajoutée ailleurs.\\n\\n' + disque;
  zone(C).focus(); zb.dispatchEvent(new Event('focusout', { bubbles: true })); await dormir(500);
  res.sortieEcrit = disque.includes('essai-b') && disque.includes('ok essai-a') && disque.startsWith('Ligne ajoutée ailleurs.');
  const act = document.activeElement;
  res.focusRendu = act?.classList.contains('zone') && num(act.closest('tr')) === res.lignes[2];
  // Priorité (R.6) : liste à 2 sur D → « P2 » écrit aussitôt après le statut.
  // La page vient d'être redessinée (fichier modifié ailleurs) : D relu dans le DOM actuel.
  D = [...document.querySelectorAll('tr')].find((tr) => tr.cells[0] && num(tr) === res.lignes[3]);
  A = [...document.querySelectorAll('tr')].find((tr) => tr.cells[0] && num(tr) === res.lignes[0]);
  const sel = D.querySelector('select.prio'); sel.value = '2'; sel.dispatchEvent(new Event('change', { bubbles: true })); await dormir(300);
  const ligneDe = (tr) => disque.split('\\n').find((l) => l.startsWith('| ' + num(tr) + ' ') || l.startsWith('| ' + num(tr) + '|')) ?? '';
  res.prioEcrite = / P2 *\\|\\s*$/.test(ligneDe(D)) && sel.classList.contains('forte');
  // Gras (R.6) : « un deux », « deux » sélectionné, bouton G → « un **deux** » après la sortie.
  const zd = zone(D); taper(zd, 'un deux');
  const t = zd.firstChild; const r = document.createRange(); r.setStart(t, 3); r.setEnd(t, 7); getSelection().removeAllRanges(); getSelection().addRange(r);
  D.querySelector('.b-gras').dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); D.querySelector('.b-gras').click();
  res.grasDom = zd.innerHTML; zone(A).focus(); zd.dispatchEvent(new Event('focusout', { bubbles: true })); await dormir(400);
  res.grasEcrit = /\\| (⬜ )?P2 un \\*\\*deux\\*\\* *\\|\\s*$/.test(ligneDe(D)); res.ligneD = ligneDe(D).slice(-60);
  // Regras sur la même sélection : gras retiré.
  zd.focus(); const r2 = document.createRange(); r2.selectNodeContents(zd.querySelector('b') ?? zd); getSelection().removeAllRanges(); getSelection().addRange(r2);
  D.querySelector('.b-gras').click(); zone(A).focus(); zd.dispatchEvent(new Event('focusout', { bubbles: true })); await dormir(400);
  res.grasRetire = /\\| (⬜ )?P2 un deux *\\|\\s*$/.test(ligneDe(D)); res.ligneD2 = ligneDe(D).slice(-60);
  // Entrée au milieu (après « un ») : saut de ligne écrit en <br>.
  zd.focus(); const tn = zd.firstChild; getSelection().collapse(tn, 2);
  zd.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
  zone(A).focus(); zd.dispatchEvent(new Event('focusout', { bubbles: true })); await dormir(400);
  res.entree = /\\| (⬜ )?P2 un<br> deux *\\|\\s*$/.test(ligneDe(D)); res.ligneD3 = ligneDe(D).slice(-60);
  document.body.dataset.essai = JSON.stringify(res);
})();
</script>`;
  writeFileSync(join(cache, 'f.html'), page.replace('</body>', essai + '\n</body>'));
  const domF = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', '--virtual-time-budget=8000', '--dump-dom',
    `file:///${join(cache, 'f.html').replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const brutEssai = /data-essai="([^"]*)"/.exec(domF)?.[1];
  const r = brutEssai ? JSON.parse(brutEssai.replace(/&quot;/g, '"').replace(/&amp;/g, '&')) : {};
  verif(!!brutEssai, 'scénario joué', 'pas de data-essai dans le DOM');
  verif(r.clicEcrit, `clic ok sur ${r.lignes?.[0]} : enregistré aussitôt`);
  verif(r.focusGarde, `frappe dans ${r.lignes?.[1]} puis 1,5 s : focus et texte gardés`);
  verif(r.sortieEcrit, `sortie de ${r.lignes?.[1]} : enregistré dans le fichier modifié ailleurs`);
  verif(r.focusRendu, `page réaffichée : focus rendu à ${r.lignes?.[2]}`);
  verif(r.prioEcrite, `priorité 2 choisie sur ${r.lignes?.[3]} : « P2 » écrit aussitôt`);
  verif(r.grasEcrit, `bouton G sur une sélection de ${r.lignes?.[3]} : « **deux** » écrit`, `${r.grasDom} → ${r.ligneD}`);
  verif(r.grasRetire, 'bouton G sur du gras : gras retiré', r.ligneD2);
  verif(r.entree, 'Entrée au milieu du texte : saut de ligne écrit en <br>', r.ligneD3);
}

// --- 4. Serveur local (npm run recette) : ouverture directe et écriture par le serveur.
console.log('Serveur local :');
{
  const { spawn } = await import('node:child_process');
  const cache = join(root, 'node_modules', '.cache-recette'); mkdirSync(cache, { recursive: true });
  const copie = join(cache, 'recette-serveur.md');
  const crlfMd = md.replace(/\n/g, '\r\n');
  writeFileSync(copie, crlfMd);
  const port = 9421 + Math.floor(Math.random() * 400);
  const proc = spawn(process.execPath, [join(root, 'scripts', 'recette-serveur.mjs'), `--port=${port}`, `--fichier=${copie}`], { stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    await new Promise((ok, ko) => { proc.stdout.on('data', (d) => { if (/127\.0\.0\.1/.test(d)) ok(); }); proc.on('exit', () => ko(new Error('serveur arrêté'))); setTimeout(() => ko(new Error('serveur muet')), 5000); });
    const url = `http://127.0.0.1:${port}/`;
    const page0 = await (await fetch(url)).text();
    verif(page0.includes('<title>Recette mécatronique</title>'), 'GET / : la page');
    const lu = await (await fetch(url + 'recette.md')).text();
    verif(lu === crlfMd, 'GET /recette.md : le fichier tel quel');
    const rep = await (await fetch(url + 'recette.md', { method: 'PUT', body: JSON.stringify({ modifs: { [cible.cle]: { statut: 'nok', saisie: 'par le serveur' }, 'Titre inexistant\u0001Z9\u00011': { statut: 'ok', saisie: '' } } }) })).json();
    const ecrit = readFileSync(copie, 'utf8');
    const d0 = crlfMd.split('\r\n'), d1 = ecrit.split('\r\n');
    const lignesChangees = d0.map((l, i) => (l !== d1[i] ? i : -1)).filter((i) => i >= 0);
    verif(lignesChangees.length === 1 && lignesChangees[0] === cible.ligne && d1[cible.ligne].includes('nok par le serveur'), `PUT : seule la ligne ${cible.cellules[0]} réécrite`, JSON.stringify(lignesChangees));
    verif(!/[^\r]\n/.test(ecrit) && rep.perdues?.length === 1, 'PUT : fins de ligne CRLF gardées, ligne disparue signalée');
    const img = existsSync(join(root, 'docs/img/recette')) ? (await import('node:fs')).readdirSync(join(root, 'docs/img/recette'))[0] : null;
    if (img) verif((await fetch(url + 'docs/img/recette/' + encodeURIComponent(img))).status === 200, 'images du dépôt servies');
    // Chemin brut (fetch normaliserait les « .. ») : « %2f » décodé par le serveur.
    const { get } = await import('node:http');
    const statutBrut = (chemin) => new Promise((ok) => get({ host: '127.0.0.1', port, path: chemin }, (r) => { r.resume(); ok(r.statusCode); }).on('error', () => ok(0)));
    verif((await statutBrut('/..%2f..%2fKablix-mecatronique%2fpackage.json')) === 404 && (await statutBrut('/package.json')) === 200, 'rien hors du dépôt');
    // Page servie dans Chrome : le fichier se charge tout seul, sans sélecteur.
    if (chrome) {
      const domS = await new Promise((ok, ko) => execFile(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', '--virtual-time-budget=5000', '--dump-dom', url],
        { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }, (e, out) => (e ? ko(e) : ok(out))));
      const corpsS = domS.slice(domS.indexOf('<main'), domS.indexOf('</main>'));
      const nz = (corpsS.match(/class="zone"/g) ?? []).length;
      verif(nz === a.rangs.length, `page servie : recette chargée sans sélecteur (${nz} zones)`);
      verif(/id="b-ouvrir"[^>]*>↻ Recharger/.test(domS), 'page servie : bouton « Recharger »');
    }
    // Recette R.7 : la page ouverte en file:// (origine « null ») trouve le serveur et passe par lui.
    const { request } = await import('node:http');
    const entetes = (chemin, origine, methode = 'GET') => new Promise((ok) => {
      const q = request({ host: '127.0.0.1', port, path: chemin, method: methode, headers: { Origin: origine, 'Access-Control-Request-Method': 'PUT' } },
        (r) => { let c = ''; r.setEncoding('utf8'); r.on('data', (d) => (c += d)); r.on('end', () => ok({ h: r.headers, s: r.statusCode, c })); });
      q.on('error', () => ok({ h: {}, s: 0, c: '' })); q.end();
    });
    const pn = await entetes('/ping', 'null');
    const pj = JSON.parse(pn.c);
    const norme = (s) => s.replace(/\\/g, '/').toLowerCase().replace(/\/$/, '');
    verif(pn.h['access-control-allow-origin'] === 'null' && pj.recette === true && norme(pj.dossier) === norme(root), 'GET /ping depuis file:// : sonde accordée, dossier du dépôt');
    const pre = await entetes('/recette.md', 'null', 'OPTIONS');
    verif(pre.s === 204 && /PUT/.test(pre.h['access-control-allow-methods'] ?? ''), 'pré-vol PUT depuis file:// accordé');
    const site = await entetes('/recette.md', 'https://exemple.com');
    verif(!site.h['access-control-allow-origin'], 'un site web n\'obtient pas l\'accès (pas d\'en-tête CORS)');
    if (chrome) {
      const pageFichier = 'file:///' + join(root, 'Recette mécatronique.html').replace(/\\/g, '/').replace(/^\/+/, '') + `?port=${port}`;
      const domF = await new Promise((ok, ko) => execFile(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', '--virtual-time-budget=8000', '--dump-dom', encodeURI(pageFichier)],
        { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }, (e, out) => (e ? ko(e) : ok(out))));
      const corpsF = domF.slice(domF.indexOf('<main'), domF.indexOf('</main>'));
      const nzF = (corpsF.match(/class="zone"/g) ?? []).length;
      verif(nzF === a.rangs.length && /↻ Recharger/.test(domF), `page en file:// : lue par le serveur, sans permission (${nzF} zones)`, (domF.match(/id="message"[^>]*>[^<]*/) ?? [domF.slice(0, 300)])[0]);
    }
  } catch (e) { verif(false, 'serveur', e.message); }
  finally { proc.kill(); }
}

console.log(`\n${ko ? '❌' : '✅'} verify:recette — ${ok}/${ok + ko}`);
process.exit(ko ? 1 : 0);
