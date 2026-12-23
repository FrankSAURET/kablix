// Liens d'ouverture de la recette (v2026.11.5.494, demande de Frank du 23/12).
//
// Tout chemin de fichier ou de dossier écrit entre accents graves dans « Recette mécatronique.md »
// devient un lien Markdown vers ce fichier. Dans VS Code : Ctrl+clic (ou clic dans l'aperçu).
// Dans la page « Recette mécatronique.html » : clic, le fichier s'ouvre dans VS Code.
//
// - Jamais touchés : la case Résultat (saisies de Frank) et les titres (la page retrouve chaque
//   ligne par son titre de section). Un titre qui cite des fichiers reçoit une ligne « À ouvrir : »
//   juste dessous.
// - Seuls les chemins qui existent sur le disque deviennent des liens ; les autres sont listés.
// - Rejouable : un chemin déjà en lien est laissé tel quel.
//
// Usage : node scripts/recette-liens.mjs             écrit les liens
//         node scripts/recette-liens.mjs --verifier  n'écrit rien, sort en erreur s'il en manque
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const extensions = dirname(root);
const KOMPIX = join(extensions, 'Kablix', 'kompix_editor');
// Noms trop courants pour deviner à quel projet ils appartiennent.
const AMBIGUS = new Set(['todo.md', 'readme.md', 'package.json', 'tests.md']);
const MORCEAU = /(!?\[[^\]]*\]\([^)]*\))|`([^`]+)`/g;

const estDossier = (p) => statSync(p).isDirectory();
const existe = (p, dossierPermis) => existsSync(p) && (dossierPermis || !estDossier(p));

/** Chemin absolu d'un texte entre accents graves ; null = pas un chemin ; { absent } = chemin introuvable. */
function resoudre(code, connus) {
  const c = code.trim();
  if (/[<>*…?"]/.test(c)) return null;
  const prefixe = [[/^Kablix-mecatronique[\\/]/, root], [/^kompix_editor[\\/]/, KOMPIX],
    [/^%APPDATA%[\\/]/, process.env.APPDATA ?? '']].find(([re]) => re.test(c));
  if (prefixe || /^[A-Z]:[\\/]/.test(c)) {
    const p = prefixe ? join(prefixe[1], c.replace(prefixe[0], '')) : resolve(c);
    return existe(p, true) ? p : { absent: c };
  }
  if (AMBIGUS.has(c.toLowerCase()) || !/\.[A-Za-z0-9]{2,6}$/.test(c)) return null;
  if (/[\\/]/.test(c)) return [root, KOMPIX].map((b) => join(b, c)).find((p) => existe(p, false)) ?? null;
  // Nom seul : seulement s'il désigne un unique fichier cité ailleurs avec son chemin.
  const memes = connus.get(c.toLowerCase());
  return memes?.size === 1 ? [...memes][0] : null;
}

/** Cible du lien : relative (dépôts voisins), sinon file:/// (autre dossier du disque). */
function cible(p) {
  const rel = relative(root, p);
  const proche = !isAbsolute(rel) && resolve(p).toLowerCase().startsWith(extensions.toLowerCase());
  const url = proche ? encodeURI((rel || '.').replace(/\\/g, '/')).replace(/#/g, '%23') : pathToFileURL(p).href;
  return url.replace(/\(/g, '%28').replace(/\)/g, '%29') + (estDossier(p) && !url.endsWith('/') ? '/' : '');
}

export function poserLiens(texte) {
  const lignes = texte.split('\n');
  const connus = new Map();
  for (const m of texte.matchAll(/`([^`\n]+)`/g)) {
    const p = resoudre(m[1], new Map());
    if (typeof p === 'string' && !estDossier(p)) {
      const n = basename(p).toLowerCase();
      if (!connus.has(n)) connus.set(n, new Set());
      connus.get(n).add(p);
    }
  }
  let poses = 0; const absents = new Set();
  const lier = (s) => s.replace(MORCEAU, (tout, lien, code) => {
    if (lien) return tout;
    const p = resoudre(code, connus);
    if (p?.absent) { absents.add(p.absent); return tout; }
    if (!p) return tout;
    poses++; return `[\`${code}\`](${cible(p)})`;
  });
  const sortie = []; let colRes = -1, dansTable = false;
  lignes.forEach((l, i) => {
    if (/^#{1,6}\s/.test(l)) {
      dansTable = false; sortie.push(l);
      const liens = [...l.matchAll(/`[^`]+`/g)].map((m) => m[0]).filter((c) => typeof resoudre(c.slice(1, -1), connus) === 'string');
      const suite = lignes.slice(i + 1).find((x) => x.trim());
      if (liens.length && !suite?.startsWith('À ouvrir : ')) sortie.push('', 'À ouvrir : ' + liens.map(lier).join(', '));
      return;
    }
    if (!/^\s*\|/.test(l)) { dansTable = false; sortie.push(lier(l)); return; }
    const cases = l.split(/(?<!\\)\|/);
    if (!dansTable) { dansTable = true; colRes = cases.findIndex((c) => c.trim() === 'Résultat'); }
    sortie.push(cases.map((c, k) => (k === colRes ? c : lier(c))).join('|'));
  });
  return { texte: sortie.join('\n'), poses, absents: [...absents] };
}

if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  const chemin = process.env.RECETTE_MD ?? join(root, 'Recette mécatronique.md');
  const brut = readFileSync(chemin, 'utf8');
  const { texte, poses, absents } = poserLiens(brut.replace(/\r\n/g, '\n'));
  for (const a of absents) console.log('  ℹ️ introuvable, pas de lien : ' + a);
  if (process.argv.includes('--verifier')) {
    console.log(poses ? `❌ ${poses} chemin(s) sans lien : node scripts/recette-liens.mjs` : '✅ tous les chemins existants sont des liens');
    process.exit(poses ? 1 : 0);
  }
  if (poses) writeFileSync(chemin, brut.includes('\r\n') ? texte.replace(/\n/g, '\r\n') : texte);
  console.log(`✅ ${poses} lien(s) posé(s)`);
}
