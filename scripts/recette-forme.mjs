// Mise en forme lisible de la recette (v2026.11.5.496, demande de Frank du 23/12).
//
// Dans les cases de « Recette mécatronique.md » (sauf Résultat, saisies de Frank, et la 1re colonne) :
// - options [A] [B] [C] et étapes (1) (2) (3) ou (a) (b) (c) : une par ligne, repère en gras ;
// - case longue : une phrase par ligne ; liste « … ; … ; … » : un élément par ligne.
// Hors tableau : un long paragraphe devient sa première phrase, suivie d'une liste à puces.
// Titres jamais touchés (la page retrouve chaque ligne par son titre). Rejouable sans effet.
//
// Usage : node scripts/recette-forme.mjs             met en forme
//         node scripts/recette-forme.mjs --verifier  n'écrit rien, sort en erreur s'il en manque
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const LONG = 120, LONG_TEXTE = 400, COURT = 40;
/** Longueur à l'écran : sans les adresses des liens ni les étoiles. */
const vue = (s) => s.replace(/\]\([^)]*\)/g, ']').replace(/\*\*/g, '').length;

/** Positions hors code, liens, gras, guillemets et parenthèses : là où on peut couper. */
function libres(s) {
  const ok = new Array(s.length).fill(true); let prof = 0, gras = false;
  for (let i = 0; i < s.length; i++) {
    const saut = /^(`[^`]+`|\]\([^)]*\))/.exec(s.slice(i))?.[0];
    if (saut) { if (saut[0] === ']') prof = Math.max(0, prof - 1); ok.fill(false, i, i + saut.length); i += saut.length - 1; continue; }
    if (s.startsWith('**', i)) { gras = !gras; ok[i] = ok[i + 1] = false; i++; continue; }
    if ('([«'.includes(s[i])) prof++;
    ok[i] = prof === 0 && !gras;
    if (')]»'.includes(s[i])) prof = Math.max(0, prof - 1);
  }
  return ok;
}
/** Coupe après chaque séparateur (expression collante) trouvé en position libre. */
function couper(s, re) {
  const ok = libres(s), out = []; let debut = 0;
  for (const m of s.matchAll(re)) if (ok[m.index + m[0].length - 1]) { out.push(s.slice(debut, m.index + m[0].length).trim()); debut = m.index + m[0].length; }
  out.push(s.slice(debut).trim());
  return out.filter(Boolean);
}
const phrases = (s) => couper(s, /(?:[.!?…]|[.!?…] ?»|[.!?…]\)|(?<!\*\*\w)[.!?…]\*\*)\s+(?=[\p{Lu}«`[*(→⚠↻])/gu);

/** Options et étapes numérotées : une par ligne, repère en gras. */
function enumerer(s) {
  for (const [suite, forme, rendu] of [['ABCDEFGH', (c) => `[${c}]`, (c) => `**[${c}]**`], ['123456789', (c) => `(${c})`, (c) => `**${c}.**`], ['abcdefgh', (c) => `(${c})`, (c) => `**${c}.**`]]) {
    const pos = []; let de = 0;
    for (const c of suite) {
      let p = s.indexOf(forme(c), de);
      while (p >= 0 && (s[p + 3] !== ' ' || (p > 0 && s[p - 1] !== ' '))) p = s.indexOf(forme(c), p + 1);
      if (p < 0) break;
      pos.push([p, c]); de = p + 3;
    }
    if (pos.length < 2) continue;
    let out = s.slice(0, pos[0][0]);
    pos.forEach(([p, c], k) => {
      out = out.replace(/\s*(?:<br>)?\s*(?:[/;,]|\bou|\bet)?\s*$/, '') + (out.trim() ? '<br>' : '') + rendu(c) + s.slice(p + 3, pos[k + 1]?.[0] ?? s.length);
    });
    s = out;
  }
  return s;
}

function formerCase(c) {
  const [, avant, corps, apres] = /^(\s*)([\s\S]*?)(\s*)$/.exec(c);
  const lignes = enumerer(corps).split(/<br>/).flatMap((seg) => {
    if (vue(seg) <= LONG) return [seg];
    const parts = phrases(seg).flatMap((p) => { const l = couper(p, / ;\s+/g); return l.length > 2 ? l : [p]; });
    // Une phrase très courte (« Arrêter. ») reste avec la suivante.
    return parts.reduce((out, p) => { const d = out.at(-1); if (d && vue(d) < COURT && vue(d) + vue(p) < LONG && !d.endsWith(';')) out[out.length - 1] = d + ' ' + p; else out.push(p); return out; }, []);
  });
  return avant + lignes.map((l) => l.trim()).join('<br>') + apres;
}

export function mettreEnForme(texte) {
  let entete = null, change = 0;
  const lignes = texte.split('\n').flatMap((l) => {
    if (/^\s*\|/.test(l)) {
      const cases = l.split(/(?<!\\)\|/);
      if (!entete) { entete = cases.map((c) => c.trim()); return [l]; }
      if (/^\s*\|[\s:|-]+$/.test(l)) return [l];
      const n = cases.map((c, k) => (k < 2 || k >= cases.length - 1 || entete[k] === 'Résultat' ? c : formerCase(c))).join('|');
      if (n !== l) change++;
      return [n];
    }
    entete = null;
    if (/^\s*(#|<!--|[-*>] |\d+\. |---)/.test(l) || vue(l) <= LONG_TEXTE) return [l];
    const p = phrases(l);
    if (p.length < 3) return [l];
    change++;
    return [p[0], '', ...p.slice(1).map((x) => '- ' + x)];
  });
  return { texte: lignes.join('\n'), change };
}

if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  const chemin = process.env.RECETTE_MD ?? join(fileURLToPath(new URL('..', import.meta.url)), 'Recette mécatronique.md');
  const brut = readFileSync(chemin, 'utf8');
  const { texte, change } = mettreEnForme(brut.replace(/\r\n/g, '\n'));
  if (process.argv.includes('--verifier')) {
    console.log(change ? `❌ ${change} ligne(s) à mettre en forme : node scripts/recette-forme.mjs` : '✅ recette mise en forme');
    process.exit(change ? 1 : 0);
  }
  if (change) writeFileSync(chemin, brut.includes('\r\n') ? texte.replace(/\n/g, '\r\n') : texte);
  console.log(`✅ ${change} ligne(s) mise(s) en forme`);
}
