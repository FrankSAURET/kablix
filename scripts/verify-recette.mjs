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
// 4. Bouton Recharger, fusion des saisies et conflits (v2026.11.5.483), joués dans Chrome ;
//    réouverture sans clic quand l'accès au fichier est resté accordé ; plus de serveur local.
// 5. Images collées (v2026.11.5.531) : vrai Ctrl+V, vrai double-clic, vraies poignées de fichier.
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import vm from 'node:vm';
import { poserLiens } from './recette-liens.mjs';
import { mettreEnForme } from './recette-forme.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
// RECETTE_HTML : autre page à éprouver (contre-épreuve sur l'ancienne version).
const html = readFileSync(process.env.RECETTE_HTML ?? join(root, 'Recette mécatronique.html'), 'utf8');
const mdVrai = readFileSync(join(root, 'Recette mécatronique.md'), 'utf8').replace(/\r\n/g, '\n');
// Les scénarios de conflit attendent une recette sans conflit en cours : la section
// « ⚠ Conflits à régler » de la vraie recette, s'il y en a une, est retirée de la copie du banc.
const sansConflits = (t) => t.replace(/^# ⚠ Conflits à régler[\s\S]*?(?=^(?:# |<!-- #region))/m, '');
const md = sansConflits(mdVrai);

// Noyau et cinq parties Chrome indépendantes, joués en même temps (v2026.11.5.496), chacune avec son profil Chrome.
// PARTIE=noyau|rendu|focus|fusion|recents|images : n'en jouer qu'une.
const PARTIES = ['rendu', 'focus', 'fusion', 'recents', 'images'], PARTIE = process.env.PARTIE;
if (!PARTIE) {
  let bons = 0, total = 0, echec = false;
  await Promise.all(['noyau', ...PARTIES].map((nom) => new Promise((fini) => {
    const p = spawn(process.execPath, [fileURLToPath(import.meta.url)], { env: { ...process.env, PARTIE: nom } }); let txt = '';
    p.stdout.on('data', (d) => { txt += d; }); p.stderr.on('data', (d) => { txt += String(d).replace(/^.*external_registry_loader.*\n?/gm, ''); });
    p.on('close', (code) => {
      const bilan = /verify:recette — (\d+)\/(\d+)/.exec(txt);
      if (code !== 0 || !bilan) echec = true;
      bons += +(bilan?.[1] ?? 0); total += +(bilan?.[2] ?? 0);
      console.log(txt.replace(/\n\S+ verify:recette — .*\n/, '').trimEnd()); fini();
    });
  })));
  console.log(`\n${echec ? '❌' : '✅'} verify:recette — ${bons}/${total}`);
  process.exit(echec ? 1 : 0);
}
if (PARTIE !== 'noyau' && !PARTIES.includes(PARTIE)) { console.error('PARTIE inconnue : ' + PARTIE); process.exit(1); }
const profil = mkdtempSync(join(tmpdir(), 'recette-')); // profil Chrome jetable
process.on('exit', () => { try { rmSync(profil, { recursive: true, force: true }); } catch { /* encore tenu par Chrome */ } });

let ok = 0, ko = 0, partie = 'noyau';
const titre = (nom, t) => { partie = nom; if (PARTIE === nom) console.log(t); };
const verif = (cond, nom, detail = '') => { if (PARTIE !== partie) return; if (cond) { ok++; console.log('  ✅ ' + nom); } else { ko++; console.log('  ❌ ' + nom + (detail ? ' — ' + detail : '')); } };

// --- 1. Noyau
const m = /\/\/ #core-debut[^\n]*\n([\s\S]*?)\/\/ #core-fin/.exec(html);
if (!m) { console.error('❌ marqueurs #core-debut / #core-fin introuvables'); process.exit(1); }
const ctx = {};
vm.runInNewContext(m[1] + '\nthis.k = { analyser, appliquer, lireResultat, cellulesBrutes };', ctx);
const { analyser, appliquer, lireResultat } = ctx.k;

titre('noyau', 'Noyau :');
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
verif(r1.res.statut === 'nok' && r1.res.jeton === '❌', 'statut écrit en symbole (❌) et relu : nok');
verif(r1.cellules[r1.col].replace(/^❌ (P\d+ )?/, '') === 'le levier \\| reste bas<br>seconde ligne', 'saisie échappée (\\| et <br>)', r1.cellules[r1.col]);
verif(r1.cellules.slice(0, r1.col).join('§') === cible.cellules.slice(0, cible.col).join('§'), 'cases Faire / Attendu intactes');

// Fichier modifié ailleurs entre-temps : une ligne ajoutée plus haut, la saisie suit sa clé.
const decale = md.replace('\n# A. Kablix\n', '\nLigne ajoutée par Claude pendant la saisie.\n\n# A. Kablix\n');
const { texte: t2 } = appliquer(decale, { [cible.cle]: { statut: 'ok', saisie: '' } });
const r2 = analyser(t2).rangs.find((r) => r.cle === cible.cle);
verif(t2.includes('Ligne ajoutée par Claude') && r2.res.jeton === '✅' && r2.res.texte === '', 'saisie replacée par clé dans un fichier qui a bougé');

// Ligne disparue : signalée, saisie gardée dans la section des conflits en tête, rien d'autre touché.
const ote = (t) => { const l = t.split('\n'); const i = l.indexOf('# ⚠ Conflits à régler (page de recette)'); if (i < 0) return t; let f = l.findIndex((x, k) => k > i && /^\s*\|/.test(x)); while (/^\s*\|/.test(l[f])) f++; l.splice(i - 1, f + 1 - (i - 1)); return l.join('\n'); };
const { texte: t3, perdues: p3 } = appliquer(md, { 'Titre inexistant\u0001Z9\u00011': { statut: 'ok', saisie: 'vu ici' } });
verif(p3.length === 1 && t3.includes('« ✅ vu ici »') && ote(t3) === md, 'ligne disparue : saisie en tête (conflit), reste du fichier intact');

// Conflit : la case a changé dans le fichier ET dans la page. La ligne garde le fichier, les deux
// versions sont en tête ; un second conflit s'ajoute à la suite (X.2), sans seconde section.
{
  const base = cible.res.brut;
  const ailleurs = appliquer(md, { [cible.cle]: { statut: 'q', saisie: 'version de Claude' } }).texte;
  const c1 = appliquer(ailleurs, { [cible.cle]: { statut: 'nok', saisie: 'version de Frank', base } });
  const rc = analyser(c1.texte).rangs;
  const x1 = rc.find((r) => r.cellules[0] === 'X.1');
  verif(c1.conflits.length === 1 && rc.find((r) => r.cle === cible.cle).res.texte === 'version de Claude' && ote(c1.texte) === ailleurs, 'conflit : la ligne garde la version du fichier');
  verif(!!x1 && x1.ligne < rc.find((r) => r.cellules[0] === 'R.1').ligne && /version de Claude/.test(x1.cellules[1]) && /version de Frank/.test(x1.cellules[1]) && x1.res.statut === 'af', 'conflit : ligne X.1 tout en haut, les deux versions, à régler');
  const c2 = appliquer(c1.texte, { [cible.cle]: { statut: 'ok', saisie: 'encore', base } });
  verif(analyser(c2.texte).rangs.some((r) => r.cellules[0] === 'X.2') && c2.texte.split('# ⚠ Conflits').length === 2, 'second conflit : X.2 dans la même section');
  const pareil = appliquer(ailleurs, { [cible.cle]: { statut: 'q', saisie: 'version de Claude', base } });
  verif(pareil.conflits.length === 0 && pareil.texte === ailleurs, 'même réponse des deux côtés : pas de conflit');
}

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
verif(casDe(t5, cible.cle) === '❓ P2 pas compris', 'priorité 2 écrite après le statut', casDe(t5, cible.cle));
const { texte: t6 } = appliquer(t5, { [cible.cle]: { statut: 'q', saisie: 'pas compris', prio: 5 } });
verif(casDe(t6, cible.cle) === '❓ pas compris', 'priorité remise à 5 : jeton retiré', casDe(t6, cible.cle));
const { texte: t7 } = appliquer(t5, { [cible.cle]: { statut: 'q', saisie: 'texte changé' } });
verif(casDe(t7, cible.cle) === '❓ P2 texte changé', 'priorité non fournie : celle du fichier gardée', casDe(t7, cible.cle));

// Liens d'ouverture (v2026.11.5.494) : tout chemin existant est un lien, tout lien mène à un fichier,
// et la pose ne touche ni les titres ni la case Résultat (saisies de Frank).
{
  const { poses } = poserLiens(mdVrai);
  verif(poses === 0, 'tous les chemins existants sont des liens', `${poses} sans lien : node scripts/recette-liens.mjs`);
  const base = pathToFileURL(root);
  const locaux = [...mdVrai.matchAll(/(?<!!)\[[^\]]*\]\(([^)\s]+)\)/g)].map((x) => x[1]).filter((u) => !/^(https?:|#)/.test(u));
  // Un lien vers un dossier propre à la machine de Frank ne se juge que sous Windows.
  const morts = locaux.filter((u) => !/^file:/.test(u) || process.platform === 'win32').filter((u) => !existsSync(fileURLToPath(new URL(u, base))));
  verif(locaux.length > 200 && morts.length === 0, `liens vers des fichiers présents (${locaux.length})`, morts.join(', '));
  const nu = md.replace(/\[(`[^`]+`)\]\([^)]*\)/g, '$1');
  const pose = analyser(poserLiens(nu).texte).rangs, avant = analyser(nu).rangs;
  verif(poserLiens(nu).poses > 200 && pose.length === avant.length && pose.every((r, i) => r.cle === avant[i].cle && r.res.brut === avant[i].res.brut), 'pose des liens : titres et cases Résultat intacts');
}

// Mise en forme (v2026.11.5.496) : options et étapes une par ligne, pas de pavé ; saisies intactes.
{
  const { change } = mettreEnForme(mdVrai);
  verif(change === 0, 'recette mise en forme', `${change} ligne(s) en pavé : node scripts/recette-forme.mjs`);
  const pave = md.replace(/<br>/g, ' '), av = analyser(pave).rangs, f = mettreEnForme(pave), ap = analyser(f.texte).rangs;
  verif(f.change > 100 && ap.length === av.length && ap.every((r, i) => r.cle === av[i].cle && r.res.brut === av[i].res.brut), 'mise en forme : titres, numéros et cases Résultat intacts');
  const essai = mettreEnForme('# T\n\n| # | Faire | Résultat |\n| - | - | - |\n| 1 | Choisir : [A] rouge ; [B] vert ou [C] bleu. | [A] x [B] y |\n| 2 | Essai : (1) ouvrir ; (2) fermer. | |\n').texte;
  verif(/<br>\*\*\[A\]\*\* rouge<br>\*\*\[B\]\*\* vert<br>\*\*\[C\]\*\* bleu\./.test(essai) && essai.includes('| [A] x [B] y |') && /<br>\*\*1\.\*\* ouvrir<br>\*\*2\.\*\* fermer/.test(essai), 'options et étapes : une par ligne', essai);
}

// --- 2. Rendu Chrome
titre('rendu', 'Rendu Chrome :');
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome && PARTIE !== 'noyau') console.log('  Chrome introuvable — rendu sauté');
// Chrome reste parfois muet sans jamais sortir : sans délai, le banc attendait des heures.
// Un second essai, profil neuf, puis échec franc. DELAI_CHROME (ms) : pour éprouver ce délai.
const DELAI = Number(process.env.DELAI_CHROME ?? 120_000);
function lireDom(exe, args, options) {
  for (let essai = 1; ; essai++) {
    const dossier = essai === 1 ? profil : `${profil}-${essai}`;
    try {
      return execFileSync(exe, args.map((x) => (x.startsWith('--user-data-dir=') ? `--user-data-dir=${dossier}` : x)), { ...options, timeout: DELAI });
    } catch (e) {
      if (e.code !== 'ETIMEDOUT') throw e;
      console.log(`  ℹ️ Chrome muet après ${DELAI / 1000} s (essai ${essai})`);
      if (essai === 2) throw new Error('Chrome ne rend pas la page');
    } finally {
      if (essai > 1) try { rmSync(dossier, { recursive: true, force: true }); } catch { /* encore tenu par Chrome */ }
    }
  }
}
const cache = join(root, 'node_modules', '.cache-recette'); mkdirSync(cache, { recursive: true });
const page = html.replace('<script>', `<script>window.RECETTE_TEXTE = ${JSON.stringify(md).replace(/</g, '\\u003c')};</script>\n<script>`);
if (chrome && PARTIE === 'rendu') {
  writeFileSync(join(cache, 'p.html'), page);
  const dom = lireDom(chrome, ['--headless=new', `--user-data-dir=${profil}`, '--no-first-run', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', '--virtual-time-budget=5000', '--dump-dom',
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
  // Liens d'ouverture : fichiers vers VS Code, le reste dans un onglet, couleur propre aux liens.
  // Page périmée (v495) : même lot des deux côtés = bouton caché ; .md plus récent = bouton visible.
  const lot = (t, re) => +(re.exec(t)?.[1] ?? NaN), lotMd = lot(md, /<!-- page-recette: (\d+) -->/);
  verif(lotMd === lot(html, /const PAGE = (\d+);/), 'lot de la page = lot attendu par la recette');
  const caché = (d) => /<button id="b-perimee"[^>]* hidden/.test(d);
  const futur = join(cache, 'v.html'); writeFileSync(futur, html.replace('<script>', `<script>window.RECETTE_TEXTE = '\\u003c!-- page-recette: 99999 -->';</script>\n<script>`));
  verif(caché(dom) && !caché(lireDom(chrome, ['--headless=new', `--user-data-dir=${profil}`, '--no-first-run', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=1000', '--dump-dom', `file:///${futur.replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })), 'bouton « Page périmée » : caché à jour, visible sinon');
  const vsc = [...corps.matchAll(/<a class="ouvrir vsc" href="([^"]*)"/g)].map((x) => x[1]);
  verif(vsc.length > 100 && vsc.every((u) => /^vscode:\/\/file\/[^/]/.test(u)) && vsc.some((u) => /\.projix$/.test(u)) && vsc.some((u) => /\.kompix$/.test(u)), `liens vers VS Code (${vsc.length})`);
  verif(n(/<a class="ouvrir" href="[^"]*\.webp" target="_blank"/g) > 0 && !vsc.some((u) => /\.(webp|png|svg)$|\/$/.test(u)), 'images : onglet du navigateur');
  verif(n(/<a class="ouvrir dossier" [^>]*data-chemin="/g) > 3 && !/<a class="ouvrir" href="file:[^"]*\/"/.test(corps), `dossiers : chemin à copier (${n(/<a class="ouvrir dossier"/g)})`);
  verif(n(/<div class="ligne item"><b>\[A\]<\/b>/g) > 0 && n(/<div class="ligne item"><b>1\.<\/b>/g) > 0, 'options et étapes en retrait dans la page');
  verif(!/&amp;(lt|gt);/.test(corps.replace(/<div class="zone"[^]*?<\/div>/g, '')), '« <projet> » affiché en clair');
  // Clic sur un dossier : chemin du disque remis au presse-papiers (remplacé ici par un témoin), pas de navigation.
  writeFileSync(join(cache, 'd.html'), page.replace('</body>', () => `<script>setTimeout(async () => { let recu = ''; Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { recu = t; } } });
    const l = document.createElement('p'); l.innerHTML = enLigne('[\`x\`](file:///C:/a%20b/c%C3%A9/)'); document.querySelector('main').append(l); const a = l.querySelector('a'), va = a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 50)); document.body.dataset.essai = [recu, va, a.classList.contains('copie'), getComputedStyle(a).color !== getComputedStyle(document.querySelector('a.vsc')).color].join(';'); }, 300);</script></body>`));
  const domD = lireDom(chrome, ['--headless=new', `--user-data-dir=${profil}`, '--no-first-run', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=1000', '--dump-dom', `file:///${join(cache, 'd.html').replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const essaiD = /<body[^>]*data-essai="([^"]*)"/.exec(domD)?.[1];
  verif(essaiD === 'C:\\a b\\cé;false;true;true', 'clic sur un dossier : chemin copié, autre couleur', essaiD);
  writeFileSync(join(cache, 'l.html'), page.replace('</body>', () => `<script>setTimeout(() => { const a = document.querySelector('main a.ouvrir.vsc'), c = a?.querySelector('code');
    document.body.dataset.essai = a ? [getComputedStyle(a).color, c && getComputedStyle(c).color, getComputedStyle(document.body).color].join(';') : ''; }, 300);</script></body>`));
  const domL = lireDom(chrome, ['--headless=new', `--user-data-dir=${profil}`, '--no-first-run', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=3000', '--dump-dom',
    `file:///${join(cache, 'l.html').replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const [lien, codeLien, texteNormal] = (/data-essai="([^"]*)"/.exec(domL)?.[1] ?? '').split(';');
  verif(!!lien && lien === codeLien && lien !== texteNormal, `liens en couleur (${lien}, texte ${texteNormal})`);

}

  // 3. Sauvegarde sans perte de focus (réponse R.1 de Frank, v2026.11.5.477). Fichier simulé
  //    (poignée factice posée dans la variable « fichier » de la page) : clic ok sur A → écrit ;
  //    frappe dans B puis 1,5 s d'attente → B garde le focus (l'ancienne page redessinait tout
  //    une seconde après la frappe) ; sortie de B vers C avec le fichier modifié ailleurs →
  //    écrit, page réaffichée, focus rendu à C.
titre('focus', 'Sauvegarde sans perte de focus (Chrome) :');
if (chrome && PARTIE === 'focus') {
  const essai = `<script>
(async () => {
  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  let disque = window.RECETTE_TEXTE, ecritures = 0; const res = {};
  fichier = { name: 'recette.md', getFile: async () => ({ name: 'recette.md', text: async () => disque }),
    createWritable: async () => ({ write: async (t) => { disque = t; }, close: async () => { ecritures++; } }),
    queryPermission: async () => 'granted' };
  await dormir(100);
  const num = (tr) => tr.cells[0].textContent.trim(); const zone = (tr) => tr.querySelector('.zone');
  // Lignes relues ensuite par leur seul numéro (DOM redessiné, ligne du fichier) :
  // un numéro présent dans plusieurs sections (« 6 ») désignerait une autre ligne.
  const compte = {}; for (const tr of document.querySelectorAll('tr')) if (tr.cells[0]) compte[num(tr)] = (compte[num(tr)] ?? 0) + 1;
  const libres = [...document.querySelectorAll('tr.s-af')].filter((tr) => tr.querySelector('.zone') && /^\\s*$/.test(tr.querySelector('.zone').textContent) && compte[num(tr)] === 1);
  let [A, B, C, D] = [libres[0], libres[5], libres[10], libres[15]];
  res.lignes = [num(A), num(B), num(C), num(D)];
  const taper = (z, t) => { z.focus(); z.textContent = t; z.dispatchEvent(new Event('input', { bubbles: true })); };
  taper(zone(A), 'essai-a'); A.querySelector('.b-ok').click(); await dormir(300);
  res.clicEcrit = ecritures >= 1 && disque.includes('✅ essai-a');
  const zb = zone(B); taper(zb, 'essai-b'); await dormir(1500);
  res.focusGarde = document.activeElement === zb && zb.isConnected && zb.textContent === 'essai-b';
  disque = 'Ligne ajoutée ailleurs.\\n\\n' + disque;
  zone(C).focus(); zb.dispatchEvent(new Event('focusout', { bubbles: true })); await dormir(500);
  res.sortieEcrit = disque.includes('essai-b') && disque.includes('✅ essai-a') && disque.startsWith('Ligne ajoutée ailleurs.');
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
  // Recette R.11 : double-clic Windows = mot ET espace qui suit ; second clic sur G = gras retiré.
  taper(zd, 'un deux trois'); const choisirMot = () => { const n = zd.childNodes; const q = document.createRange(); q.setStart(n[0], 3); if (n.length === 1) q.setEnd(n[0], 8); else { q.setStart(n[1].firstChild, 0); q.setEnd(n[2], 1); } getSelection().removeAllRanges(); getSelection().addRange(q); };
  choisirMot(); D.querySelector('.b-gras').click(); res.motGras = zd.innerHTML;
  // Gras sans son espace (tel que relu du fichier), puis mot + espace sélectionnés.
  zd.innerHTML = 'un <b>deux</b> trois'; choisirMot(); D.querySelector('.b-gras').click(); res.motSansGras = zd.innerHTML;
  taper(zd, 'un deux');
  // Entrée au milieu (après « un ») : saut de ligne écrit en <br>.
  zd.focus(); const tn = zd.firstChild; getSelection().collapse(tn, 2);
  zd.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
  zone(A).focus(); zd.dispatchEvent(new Event('focusout', { bubbles: true })); await dormir(400);
  res.entree = /\\| (⬜ )?P2 un<br> deux *\\|\\s*$/.test(ligneDe(D)); res.ligneD3 = ligneDe(D).slice(-60);
  document.body.dataset.essai = JSON.stringify(res);
})();
</script>`;
  writeFileSync(join(cache, 'f.html'), page.replace('</body>', essai + '\n</body>'));
  const domF = lireDom(chrome, ['--headless=new', `--user-data-dir=${profil}`, '--no-first-run', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', '--virtual-time-budget=8000', '--dump-dom',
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
  verif(/(<|&lt;)b(>|&gt;)deux/.test(r.motGras ?? '') && !!r.motSansGras && !/(<|&lt;)b(>|&gt;)/.test(r.motSansGras), 'mot + espace (double-clic Windows) : gras mis puis retiré', `${r.motGras} → ${r.motSansGras}`);
  verif(r.entree, 'Entrée au milieu du texte : saut de ligne écrit en <br>', r.ligneD3);
}

// --- 4. Bouton Recharger, fusion et conflits ; réouverture sans clic ; plus de serveur.
titre('fusion', 'Rechargement, fusion et conflits :');
verif(!/127\.0\.0\.1|npm run recette|recette\.md'/.test(html) && !existsSync(join(root, 'scripts', 'recette-serveur.mjs')) && !JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).scripts.recette, 'plus de serveur local ni de commande « npm run recette »');
verif(/<link rel="icon" href="data:image\/svg\+xml,[^"]*%23FFD400[^"]*%23FF7A00[^"]*%3ER%3C/.test(html), 'icône d\'onglet : R jaune à contour orange');
if (chrome && PARTIE === 'fusion') {
  const essai = `<script>
(async () => {
  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  let disque = window.RECETTE_TEXTE0, date = 1; const res = {};
  const ailleurs = (t) => { disque = t; date++; };
  const poignee = (etat) => ({ name: 'recette.md', getFile: async () => { const t = disque, d = date; return { name: 'recette.md', lastModified: d, text: async () => t }; },
    createWritable: async () => ({ write: async (t) => { disque = t; date++; }, close: async () => {} }),
    queryPermission: async () => etat, requestPermission: async () => 'granted' });
  // Réouverture au chargement : accès perdu → un bouton ; accès gardé → recette affichée sans clic.
  await demarrer(poignee('prompt')); res.sansAcces = !modele && !document.getElementById('accueil-rouvrir').hidden;
  await demarrer(poignee('granted')); res.sansClic = document.querySelectorAll('.zone').length;
  const bt = document.getElementById('b-recharger'); document.getElementById('c-auto').checked = false;
  const num = (tr) => tr.cells[0].textContent.trim();
  const tr = (n) => [...document.querySelectorAll('tr')].find((x) => x.cells[0] && num(x) === n);
  const libres = [...document.querySelectorAll('tr.s-af')].filter((x) => x.querySelector('.zone') && !x.querySelector('.zone').textContent.trim()).map(num);
  const [A, B] = [libres[0], libres[5]]; res.lignes = [A, B];
  const cle = (n) => modele.rangs.find((x) => x.cellules[0] === n).cle;
  const kA = cle(A), kB = cle(B);
  const taper = (n, t) => { const z = tr(n).querySelector('.zone'); z.focus(); z.textContent = t; z.dispatchEvent(new Event('input', { bubbles: true })); };
  await dormir(2500); res.calme = !bt.classList.contains('rouge') && !bt.disabled;
  // Frank tape dans A sans enregistrer ; Claude change B : bouton rouge, puis fusion au clic.
  taper(A, 'saisie de Frank'); ailleurs(appliquer(disque, { [kB]: { statut: 'ok', saisie: 'fait par Claude' } }).texte);
  await dormir(2500); res.rouge = bt.classList.contains('rouge');
  bt.click(); await dormir(500);
  res.fusion = tr(A).querySelector('.zone').textContent === 'saisie de Frank' && !!modifs[kA] && tr(B).querySelector('.zone').textContent === 'fait par Claude' && !bt.classList.contains('rouge') && !disque.includes('saisie de Frank');
  await enregistrer(); res.ecrit = disque.includes('saisie de Frank') && disque.includes('✅ fait par Claude') && !disque.includes('# ⚠ Conflits');
  await dormir(2500); res.pasRougeApres = !bt.classList.contains('rouge');
  // Même case changée des deux côtés : section de conflit en tête, version du fichier gardée.
  taper(A, 'Frank, seconde version'); ailleurs(appliquer(disque, { [kA]: { statut: 'nok', saisie: 'Claude, seconde version' } }).texte);
  await enregistrer(); await dormir(200);
  const l = analyser(disque).rangs; const x = l.find((r) => r.cellules[0] === 'X.1');
  res.conflit = !!x && x.cellules[1].includes('Frank, seconde version') && x.cellules[1].includes('Claude, seconde version') && l.find((r) => r.cle === kA).res.texte === 'Claude, seconde version' && !!tr('X.1');
  res.reste = Object.keys(modifs).length;
  document.body.dataset.essai = JSON.stringify(res);
})().catch((e) => { document.body.dataset.essai = JSON.stringify({ erreur: String(e.stack) }); });
</script>`;
  writeFileSync(join(cache, 'c.html'), html.replace('<script>', `<script>window.RECETTE_TEXTE0 = ${JSON.stringify(md).replace(/</g, '\\u003c')};</script>\n<script>`).replace('</body>', () => essai + '\n</body>'));
  const domC = lireDom(chrome, ['--headless=new', `--user-data-dir=${profil}`, '--no-first-run', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', '--virtual-time-budget=20000', '--dump-dom',
    `file:///${join(cache, 'c.html').replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const brut = /data-essai="([^"]*)"/.exec(domC)?.[1];
  const c = brut ? JSON.parse(brut.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')) : {};
  verif(!!brut && !c.erreur, 'scénario joué', c.erreur ?? 'pas de data-essai dans le DOM');
  verif(c.sansAcces, 'accès non gardé : bouton « Rouvrir le dernier fichier »');
  verif(c.sansClic === a.rangs.length, `accès gardé : recette rouverte sans clic (${c.sansClic} zones)`);
  verif(c.calme, 'fichier inchangé : bouton Recharger actif, pas rouge');
  verif(c.rouge, 'fichier changé ailleurs : bouton Recharger rouge');
  verif(c.fusion, `Recharger : saisie de ${c.lignes?.[0]} gardée, changement de ${c.lignes?.[1]} affiché, rien d'écrit`);
  verif(c.ecrit, 'Enregistrer : les deux côtés dans le fichier, sans conflit');
  verif(c.pasRougeApres, 'sa propre écriture ne met pas le bouton en rouge');
  verif(c.conflit && c.reste === 0, 'même case changée des deux côtés : ligne X.1 en tête, version du fichier gardée');
}

// --- 5. Récents sur la page d'accueil (todo point 1 du 23/12) et script d'essai du conflit (R.15).
titre('recents', 'Récents et essai du conflit :');
if (PARTIE === 'recents') {
  // Script recette-conflit.mjs sur une copie (CRLF, comme une extraction Git) : seule R.12 change.
  const copie = join(cache, 'conflit.md'); writeFileSync(copie, md.replace(/\n/g, '\r\n'));
  execFileSync(process.execPath, [join(root, 'scripts', 'recette-conflit.mjs'), 'R.12', 'écrit par le script', '0'], { env: { ...process.env, RECETTE_MD: copie }, encoding: 'utf8' });
  const apres = readFileSync(copie, 'utf8');
  const l0 = md.split('\n'), l1 = apres.replace(/\r\n/g, '\n').split('\n');
  const changees = l0.map((l, i) => (l !== l1[i] ? l0[i].split('|')[1]?.trim() : null)).filter(Boolean);
  verif(apres.includes('\r\n') && changees.length === 1 && changees[0] === 'R.12' && analyser(apres.replace(/\r\n/g, '\n')).rangs.find((r) => r.cellules[0] === 'R.12').res.texte.endsWith('écrit par le script'),
    'recette-conflit.mjs : seule la case de R.12 change, fins de ligne gardées', changees.join(', '));
}
if (chrome && PARTIE === 'recents') {
  const essai = `<script>
(async () => {
  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  await dormir(300); // souvenir() du démarrage terminé
  const res = {};
  const faux = (nom) => { const h = { name: nom, kind: 'file', getFile: async () => ({ name: nom, lastModified: 1, text: async () => window.RECETTE_TEXTE0 }),
    createWritable: async () => ({ write: async () => {}, close: async () => {} }), queryPermission: async () => 'granted', requestPermission: async () => 'granted' };
    h.isSameEntry = async (o) => o === h; return h; };
  const poignees = Array.from({ length: 22 }, (_, i) => faux('recette-' + (i + 1) + '.md'));
  let l = []; for (const h of poignees) l = await ajouterRecent(l, h);
  res.max = l.length; res.tete = l[0].nom;
  l = await ajouterRecent(l, poignees[10]); res.remonte = l[0].nom === 'recette-11.md' && l.length === 20 && l.filter((r) => r.nom === 'recette-11.md').length === 1;
  recents = l; afficherRecents();
  const grille = document.getElementById('recents');
  res.dom = grille.querySelectorAll('.recent').length; res.croix = grille.querySelectorAll('.r-suppr').length;
  res.colonnes = getComputedStyle(grille).gridTemplateColumns.split(' ').length;
  res.boiteVue = !document.getElementById('recents-boite').hidden;
  grille.querySelectorAll('.r-suppr')[1].click(); // retire recette-22.md (2e de la liste)
  res.retire = recents.length === 19 && !recents.some((r) => r.nom === 'recette-22.md') && grille.querySelectorAll('.recent').length === 19;
  grille.querySelector('.r-ouvrir[data-i="3"]').click(); await dormir(400);
  res.ouvert = document.querySelectorAll('.zone').length; res.ouvertTete = recents[0]?.nom;
  await accueil(); await dormir(100);
  res.retour = !!document.getElementById('b-accueil') && !!document.getElementById('accueil-rouvrir') && document.querySelectorAll('.zone').length === 0
    && document.querySelectorAll('#recents .recent').length === 19 && document.querySelector('#recents .r-nom').textContent === res.ouvertTete;
  document.body.dataset.essai = JSON.stringify(res);
})().catch((e) => { document.body.dataset.essai = JSON.stringify({ erreur: String(e.stack) }); });
</script>`;
  writeFileSync(join(cache, 'r.html'), html.replace('<script>', `<script>window.RECETTE_TEXTE0 = ${JSON.stringify(md).replace(/</g, '\\u003c')};</script>\n<script>`).replace('</body>', () => essai + '\n</body>'));
  const domR = lireDom(chrome, ['--headless=new', `--user-data-dir=${profil}`, '--no-first-run', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', '--virtual-time-budget=8000', '--dump-dom',
    `file:///${join(cache, 'r.html').replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const brut = /data-essai="([^"]*)"/.exec(domR)?.[1];
  const c = brut ? JSON.parse(brut.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')) : {};
  verif(!!brut && !c.erreur, 'scénario joué', c.erreur ?? 'pas de data-essai dans le DOM');
  verif(c.max === 20 && c.tete === 'recette-22.md', `22 fichiers ouverts : 20 gardés, le dernier en tête (${c.max}, ${c.tete})`);
  verif(c.remonte, 'fichier rouvert : remonte en tête, sans doublon');
  verif(c.boiteVue && c.dom === 20 && c.croix === 20, `accueil : 20 récents, une croix chacun (${c.dom})`);
  verif(c.colonnes >= 3, `récents en plusieurs colonnes (${c.colonnes})`);
  verif(c.retire, 'croix : le fichier sort de la liste');
  verif(c.ouvert === a.rangs.length && c.ouvertTete === 'recette-19.md', `clic sur un récent : recette ouverte, fichier remonté en tête (${c.ouvert} zones, ${c.ouvertTete})`);
  verif(c.retour, 'bouton ⌂ Accueil : retour aux récents, le dernier ouvert en tête');
}

// --- 6. Images collées (P30.4). Chrome piloté en CDP : un collage fabriqué par script ne prouverait
// pas le geste. Page servie en local le temps du banc : le stockage privé du navigateur (OPFS), qui
// donne de vraies poignées de fichier et de dossier, n'existe pas en file://.
titre('images', 'Images collées :');
if (chrome && PARTIE === 'images') {
  const { createServer } = await import('node:http');
  const serveur = createServer((q, s) => {
    if (q.url === '/') s.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(html);
    else if (q.url === '/md') s.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' }).end(md);
    else s.writeHead(404).end();
  });
  await new Promise((fini) => serveur.listen(0, '127.0.0.1', fini));
  const adresse = `http://127.0.0.1:${serveur.address().port}/`;
  const dormir = (ms) => new Promise((fini) => setTimeout(fini, ms));
  const p = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profil}`, '--no-first-run', '--disable-gpu', '--no-sandbox', '--window-size=1600,1000', 'about:blank'], { stdio: 'ignore' });
  try {
    const actif = join(profil, 'DevToolsActivePort');
    for (let i = 0; i < 80 && !existsSync(actif); i++) await dormir(250);
    await dormir(200);
    const port = readFileSync(actif, 'utf8').split('\n')[0].trim();
    const pages = async () => (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).filter((x) => x.type === 'page');
    const ws = new WebSocket((await pages())[0].webSocketDebuggerUrl);
    await new Promise((fini) => ws.addEventListener('open', fini, { once: true }));
    let id = 0; const attentes = new Map();
    ws.addEventListener('message', (e) => { const x = JSON.parse(e.data); attentes.get(x.id)?.(x); attentes.delete(x.id); });
    const cdp = (method, params = {}) => new Promise((fini) => { attentes.set(++id, fini); ws.send(JSON.stringify({ id, method, params })); });
    const ev = async (expression) => {
      const x = await cdp('Runtime.evaluate', { expression: `(async () => { ${expression} })()`, returnByValue: true, awaitPromise: true, userGesture: true });
      if (x.result?.exceptionDetails) throw new Error(x.result.exceptionDetails.exception?.description ?? 'erreur dans la page');
      return x.result?.result?.value;
    };
    // Délai large (P30.19) : sous charge, une lecture de Chrome sur le disque prend jusqu'à 8 s. Rien n'est perdu quand ça va vite.
    const attendre = async (expression, ms = 60000) => { for (const fin = Date.now() + ms; Date.now() < fin; await dormir(100)) if (await ev(expression)) return true; return false; };
    const touche = async (key, code, vk, modifiers = 0, commands = []) => {
      await cdp('Input.dispatchKeyEvent', { type: 'rawKeyDown', key, code, windowsVirtualKeyCode: vk, modifiers, commands });
      await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk, modifiers });
    };
    const coller = () => touche('v', 'KeyV', 86, 2, ['paste']);
    const clic = async (cible, fois = 1) => {
      const [x, y] = await ev(`const e = ${cible}; e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2];`);
      for (let n = 1; n <= fois; n++) for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: n });
    };

    await cdp('Browser.grantPermissions', { origin: adresse.slice(0, -1), permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] });
    await cdp('Page.enable');
    // Outils du banc, reposés à chaque chargement. Le choix du dossier est la seule chose simulée :
    // sa fenêtre est celle de Windows, hors de portée de CDP.
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `
      window.demandes = 0; window.reponses = [];
      window.showDirectoryPicker = async () => { window.demandes++; const d = window.reponses.shift(); if (!d) throw new DOMException('annulé', 'AbortError'); return d; };
      window.dossier = async (nom) => (await navigator.storage.getDirectory()).getDirectoryHandle(nom, { create: true });
      // Fichier relu pendant que la page l'écrit : lecture ratée, à refaire.
      window.lireMd = async () => { try { return await (await (await (await dossier('recette')).getFileHandle('Recette.md')).getFile()).text(); } catch { return ''; } };
      window.images = async () => { const out = []; try { for await (const [n, h] of (await (await dossier('recette')).getDirectoryHandle('recette-images')).entries()) { const f = await h.getFile(); out.push([n, f.size, new TextDecoder('latin1').decode((await f.arrayBuffer()).slice(1, 4))]); } } catch {} return out.sort(); };
      window.presse = async (image, texte) => { const o = {};
        if (image) { const c = new OffscreenCanvas(64, 40); const g = c.getContext('2d'); g.fillStyle = '#c00'; g.fillRect(0, 0, 64, 40); o['image/png'] = await c.convertToBlob(); }
        if (texte) o['text/plain'] = new Blob([texte], { type: 'text/plain' });
        await navigator.clipboard.write([new ClipboardItem(o)]); };
      window.zoneDe = (cle) => lignesDom.get(cle).querySelector('.zone');` });
    await cdp('Page.navigate', { url: adresse });
    await attendre("return document.readyState === 'complete' && typeof lireHandle === 'function' && !!window.presse");
    const [cle, cle2] = await ev(`const h = await (await dossier('recette')).getFileHandle('Recette.md', { create: true });
      const w = await h.createWritable(); await w.write(await (await fetch('/md')).text()); await w.close();
      await lireHandle(h); await new Promise((f) => setTimeout(f, 300));
      const l = modele.rangs.filter((x) => x.res.statut === 'af' && !x.res.texte && /^[A-Z]+\\d+\\./.test(x.cle)).map((x) => x.cle); return [l[0], l[3]];`);
    const Z = `zoneDe(${JSON.stringify(cle)})`, Z2 = `zoneDe(${JSON.stringify(cle2)})`;
    const erreurVue = "return document.getElementById('message').classList.contains('erreur')";
    // Sections repliées : la ligne d'essai doit être visible pour recevoir la souris.
    const deplier = `for (const z of [${Z}, ${Z2}]) for (let d = z.closest('details'); d; d = d.parentElement?.closest('details')) d.open = true;`;
    await ev(deplier);

    await clic(Z); await cdp('Input.insertText', { text: 'avant ' });
    await ev('await presse(true)'); await coller();
    const annule = await attendre(erreurVue);
    verif(annule && await ev(`return demandes === 1 && !${Z}.querySelector('img') && ${Z}.textContent.startsWith('avant')`), 'choix du dossier annulé : message, texte intact');
    await ev("document.getElementById('message').className = 'message'; reponses.push(await dossier('autre'))"); await coller();
    const mauvais = await attendre(erreurVue);
    verif(mauvais && (await ev('return await images()')).length === 0, 'mauvais dossier : refusé, rien écrit');
    await ev("reponses.push(await dossier('recette'))"); await coller();
    const posee = await attendre(`return !!${Z}.querySelector('img.vignette')`);
    const i1 = await ev('return await images()');
    verif(posee && i1.length === 1 && i1[0][1] > 50 && i1[0][2] === 'PNG' && /^[A-Z]+\d+-[\w-]+-\d{8}-\d{6}\.png$/.test(i1[0][0]), `Ctrl+V d'une image : fichier écrit dans recette-images (${i1[0]?.[0] ?? 'aucun'})`);
    verif(posee && await attendre(`return ${Z}.querySelector('img').naturalWidth === 64`), "vignette affichée, lue dans le dossier de la recette");
    await cdp('Input.insertText', { text: ' après' });
    verif(await ev(`return deEditeur(${Z})`) === `avant ![${i1[0]?.[0]}](recette-images/${i1[0]?.[0]}) après`, 'image posée au curseur, la frappe continue derrière');
    await clic(Z2);
    verif(await attendre(`return (await lireMd()).includes('avant ![${i1[0]?.[0]}](recette-images/${i1[0]?.[0]}) après')`), 'zone quittée : lien écrit dans la case du .md');

    await coller(); await coller();
    const deux = await attendre(`return ${Z2}.querySelectorAll('img').length === 2`);
    const i2 = await ev('return await images()');
    const ordre = await ev(`return [...${Z2}.querySelectorAll('img')].map((x) => x.alt)`), neuves = i2.map((x) => x[0]).filter((n) => n !== i1[0]?.[0]);
    // Même seconde : la seconde image porte le suffixe -2, à comparer sans l'extension.
    neuves.sort((x, y) => x.replace('.png', '').localeCompare(y.replace('.png', '')));
    verif(deux && ordre.join() === neuves.join(), "deux collages de suite : images dans l'ordre", ordre.join(', '));
    verif(deux && i2.length === 3 && await ev('return demandes') === 3, `deux collages de suite : deux fichiers distincts, dossier non redemandé (${i2.length} images)`);
    await touche('Backspace', 'Backspace', 8);
    verif(deux && await ev(`return ${Z2}.querySelectorAll('img').length === 1 && deEditeur(${Z2}).split('![').length === 2`) && (await ev('return await images()')).length === 3, 'Retour arrière : vignette retirée, fichier gardé');
    await ev("await presse(true, 'texte du tableur')"); await coller();
    verif(await attendre(`return ${Z2}.textContent.includes('texte du tableur')`) && (await ev('return await images()')).length === 3, "texte et image ensemble : le texte l'emporte");
    await touche('a', 'KeyA', 65, 2, ['selectAll']); await touche('b', 'KeyB', 66, 2);
    verif(deux && await ev(`return ${Z2}.querySelectorAll('b img.vignette').length === 1 && /^\\*\\*!\\[.*texte du tableur\\*\\*$/.test(deEditeur(${Z2}))`), 'gras sur une image et du texte : image intacte');

    await clic(Z); await attendre('return !Object.keys(modifs).length');
    await ev('window.ancienne = true'); await cdp('Page.reload'); // récents relus dans IndexedDB
    const ligneLa = await attendre(`return !window.ancienne && typeof modele !== 'undefined' && !!modele && lignesDom.has(${JSON.stringify(cle)})`);
    if (!ligneLa) throw new Error('ligne absente après rechargement : ' + JSON.stringify(await ev('return { rangs: modele?.rangs?.length, lignes: lignesDom.size, texte: texteCharge.length }')));
    await ev(deplier);
    verif(await attendre(`return ${Z}.querySelector('img')?.naturalWidth === 64`), 'page rechargée : vignette toujours là');
    await clic(Z2); await ev('await presse(true)'); await coller();
    verif(await attendre(`return ${Z2}.querySelectorAll('img').length === 2`) && await ev('return demandes') === 0, 'page rechargée : dossier retenu, pas redemandé');
    const avant = (await pages()).length;
    if (posee) await clic(`${Z}.querySelector('img')`, 2);
    let onglets = avant; for (let i = 0; i < 200 && onglets === avant; i++) { await dormir(100); onglets = (await pages()).length; }
    verif(onglets === avant + 1, 'double-clic sur la vignette : image ouverte dans un onglet');

    // Stockage lent (P30.19) : lenteur fabriquée, la vraie ne vient que sur une machine chargée.
    titre('images', 'Réouverture avec un stockage lent :');
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `
      window.lent = { base: 0, fichier: +(sessionStorage.lentFichier ?? 0), panne: sessionStorage.panne ?? '' };
      const pause = (ms) => new Promise((f) => setTimeout(f, ms));
      const ouvrirBase = IDBFactory.prototype.open;
      IDBFactory.prototype.open = function (...a) { const q = ouvrirBase.apply(this, a), ms = lent.base;
        if (ms) Object.defineProperty(q, 'onsuccess', { set(f) { q.addEventListener('success', (e) => setTimeout(() => f(e), ms)); } }); return q; };
      // Premier récent réellement écrit, lu par une connexion à part, sans la lenteur fabriquée.
      window.teteEcrite = () => new Promise((ok) => { const q = ouvrirBase.call(indexedDB, 'recette-mecatronique'); q.onerror = () => ok(null); q.onsuccess = () => { const db = q.result, g = db.transaction('h').objectStore('h').get('recents'); g.onsuccess = () => { db.close(); ok(g.result?.[0]?.nom ?? null); }; }; });
      const lire = FileSystemFileHandle.prototype.getFile;
      FileSystemFileHandle.prototype.getFile = async function () { if (this.name === 'Seconde.md') {
        if (lent.panne) throw new DOMException(lent.panne, 'NotReadableError'); if (lent.fichier) await pause(lent.fichier); } return lire.call(this); };
      window.copie = async (nom) => { const h = await (await dossier('recette')).getFileHandle(nom, { create: true }); const w = await h.createWritable(); await w.write(await (await fetch('/md')).text()); await w.close(); return h; };` });
    const recharge = async () => { await ev('window.ancienne = true'); await cdp('Page.reload'); await attendre("return !window.ancienne && document.readyState === 'complete' && typeof recents !== 'undefined' && !!recents"); };
    const ouverte = (nom) => attendre(`return !!modele && nomFichier === '${nom}' && fichier?.name === '${nom}'`);
    // Page remise devant l'onglet de l'image, saisies enregistrées : sinon Chrome demande « Quitter le site ? » et tout attend.
    await cdp('Page.bringToFront'); await ev('document.activeElement?.blur(); await enregistrer()'); await attendre('return !Object.keys(modifs).length');
    await recharge(); await ouverte('Recette.md'); 
    // Ouvrir le stockage devient très lent : le fichier est quand même retenu, sans attendre une nouvelle
    // connexion ; un F5 rouvre donc CE fichier, pas le précédent.
    await ev("window.seconde = await copie('Seconde.md'); lent.base = 1e6; await lireHandle(seconde)"); const retenu = await attendre("return await teteEcrite() === 'Seconde.md'", 30000);
    await ev("sessionStorage.lentFichier = 6000"); await recharge();
    verif(retenu && await ev('return recents[0]?.nom') === 'Seconde.md', "stockage lent, puis F5 : dernier fichier ouvert retenu", String(await ev('return recents[0]?.nom')));
    verif(await ev("return !modele && document.getElementById('etat').textContent.includes('Réouverture de « Seconde.md »')"), 'lecture lente : « Réouverture de… » affiché');
    verif(await ouverte('Seconde.md'), 'lecture lente : recette rouverte quand même');
    // Autre fichier choisi pendant une réouverture lente : il reste, texte et poignée ensemble.
    await recharge();
    await ev("await lireHandle(await (await dossier('recette')).getFileHandle('Recette.md'))"); await attendre("return recents[0].nom === 'Recette.md'"); await dormir(7000);
    verif(await ev("return fichier.name === 'Recette.md' && nomFichier === 'Recette.md' && recents[0].nom === 'Recette.md'"), 'autre fichier ouvert pendant la lecture : il reste affiché', String(await ev('return nomFichier + ' / ' + fichier.name')));
    // Lecture impossible : raison affichée, bouton « Rouvrir ».
    await ev("sessionStorage.lentFichier = 0; await lireHandle(await (await dossier('recette')).getFileHandle('Seconde.md'))"); await attendre("return await teteEcrite() === 'Seconde.md'");
    await ev("sessionStorage.panne = 'disque absent'"); await recharge();
    verif(await attendre("return document.getElementById('message').textContent.includes('disque absent') && !document.getElementById('accueil-rouvrir').hidden"), 'lecture impossible : raison affichée, bouton « Rouvrir »');
    ws.close();
  } catch (e) { verif(false, 'scénario joué', String(e.stack)); }
  p.kill(); serveur.close(); await dormir(300);
}

console.log(`\n${ko ? '❌' : '✅'} verify:recette — ${ok}/${ok + ko}`);
process.exit(ko ? 1 : 0);
