// Essai du conflit de la page de recette (recette R.15, v2026.11.5.488).
//
// Frank ne peut pas, à la main, écrire dans la page ET dans VS Code en même temps : passer d'une
// fenêtre à l'autre fait perdre le focus à la page, qui enregistre aussitôt. Ce script joue le
// rôle de Claude : il attend quelques secondes, puis écrit un texte dans la case Résultat d'une
// ligne du .md, pendant que Frank tape dans la même case de la page sans la quitter.
//
// Usage : node scripts/recette-conflit.mjs [ligne] [texte] [délai en s]
//         défauts : R.12  « fichier »  10
// Le texte est écrit comme le ferait la page (même noyau, extrait de « Recette mécatronique.html »),
// statut de la ligne gardé, fins de ligne du fichier gardées.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const chemin = process.env.RECETTE_MD ?? join(root, 'Recette mécatronique.md');
const [ligne = 'R.12', texte = 'fichier', delai = '10'] = process.argv.slice(2);

const html = readFileSync(join(root, 'Recette mécatronique.html'), 'utf8');
const m = /\/\/ #core-debut[^\n]*\n([\s\S]*?)\/\/ #core-fin/.exec(html);
if (!m) { console.error('Marqueurs #core-debut / #core-fin introuvables dans la page.'); process.exit(1); }
const ctx = {};
vm.runInNewContext(m[1] + '\nthis.k = { analyser, appliquer };', ctx);
const { analyser, appliquer } = ctx.k;

// Vérifier la ligne tout de suite : une faute de frappe se voit avant l'attente.
const rangDe = (t) => analyser(t).rangs.find((r) => r.cellules[0] === ligne);
if (!rangDe(readFileSync(chemin, 'utf8').replace(/\r\n/g, '\n'))) { console.error(`Ligne « ${ligne} » introuvable dans la recette.`); process.exit(1); }

const s = Math.max(0, Number(delai) || 0);
console.log(`Dans ${s} s, « ${texte} » sera écrit dans la case Résultat de ${ligne}. Va dans la page et tape dans la même case, sans la quitter.`);
setTimeout(() => {
  // Relu au dernier moment : la page a pu enregistrer pendant l'attente.
  const brut = readFileSync(chemin, 'utf8');
  const crlf = brut.includes('\r\n');
  const t = brut.replace(/\r\n/g, '\n');
  const r = rangDe(t);
  const { texte: sortie } = appliquer(t, { [r.cle]: { statut: r.res.statut, saisie: texte } });
  writeFileSync(chemin, crlf ? sortie.replace(/\n/g, '\r\n') : sortie);
  console.log(`Écrit dans ${ligne}. Dans la page : le bouton « ↻ Recharger » passe au rouge ; quitte la case pour enregistrer.`);
}, s * 1000);
