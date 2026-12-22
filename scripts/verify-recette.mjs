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
  verif(n(/<textarea /g) === a.rangs.length, `une zone de saisie par ligne (${n(/<textarea /g)})`);
  verif(n(/class="b-ok/g) === a.rangs.length && n(/class="b-nok/g) === a.rangs.length && n(/class="b-q/g) === a.rangs.length, 'trois boutons ok / nok / ?? par ligne');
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
  const libres = [...document.querySelectorAll('tr.s-af')].filter((tr) => tr.querySelector('textarea') && /^\\s*$/.test(tr.querySelector('textarea').value));
  const [A, B, C] = [libres[0], libres[5], libres[10]];
  const num = (tr) => tr.cells[0].textContent.trim(); const zone = (tr) => tr.querySelector('textarea');
  res.lignes = [num(A), num(B), num(C)];
  const taper = (z, t) => { z.focus(); z.value = t; z.dispatchEvent(new Event('input', { bubbles: true })); };
  taper(zone(A), 'essai-a'); A.querySelector('.b-ok').click(); await dormir(300);
  res.clicEcrit = ecritures >= 1 && disque.includes('ok essai-a');
  const zb = zone(B); taper(zb, 'essai-b'); await dormir(1500);
  res.focusGarde = document.activeElement === zb && zb.isConnected && zb.value === 'essai-b';
  disque = 'Ligne ajoutée ailleurs.\\n\\n' + disque;
  zone(C).focus(); zb.dispatchEvent(new Event('change', { bubbles: true })); await dormir(500);
  res.sortieEcrit = disque.includes('essai-b') && disque.includes('ok essai-a') && disque.startsWith('Ligne ajoutée ailleurs.');
  const act = document.activeElement;
  res.focusRendu = act?.tagName === 'TEXTAREA' && num(act.closest('tr')) === res.lignes[2];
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
      verif((corpsS.match(/<textarea /g) ?? []).length === a.rangs.length, `page servie : recette chargée sans sélecteur (${(corpsS.match(/<textarea /g) ?? []).length} zones)`);
      verif(/id="b-ouvrir"[^>]*>↻ Recharger/.test(domS), 'page servie : bouton « Recharger »');
    }
  } catch (e) { verif(false, 'serveur', e.message); }
  finally { proc.kill(); }
}

console.log(`\n${ko ? '❌' : '✅'} verify:recette — ${ok}/${ok + ko}`);
process.exit(ko ? 1 : 0);
