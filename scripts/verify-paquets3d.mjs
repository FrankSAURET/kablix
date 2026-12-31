// Paquets 3D embarqués dans Kablix (recette A10.4e, réponse [A] de Frank).
//
// Huit étages :
//   A. `media/paquets3d/` contient exactement la liste de `embarquer-paquets3d.mjs` ;
//   B. chaque type `kompix` des exemples 3D (`docs/exemples/mecanique/`) y est ;
//   C. bibliothèque VIDE : chaque exemple 3D a tous ses volumes, sans problème ;
//   D. priorité : bibliothèque plus ancienne → paquet embarqué ; plus récente
//      ou sans version (paquet fait par l'utilisateur) → bibliothèque gardée ;
//   E. un type qui ressemble à un chemin n'est jamais lu ;
//   F. `.vscodeignore` laisse les paquets dans le .vsix ;
//   G. copies à jour avec Kompix Editor (avis seulement, dépôt absent = sauté) ;
//   H. section « Aspect en 3D » de l'inspecteur : mêmes bornes, choix et défauts
//      que le paquet embarqué, et chaque réglage change vraiment le volume.
//
// Usage : node scripts/verify-paquets3d.mjs
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { minimatch } from 'minimatch';
import { existsSync, mkdtempSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DOSSIER_EMBARQUE, PAQUETS_3D, depotKompixEditor, octetsDuPaquet, sourceDuPaquet } from './embarquer-paquets3d.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-paquets3d-'));

let ok = 0;
const fails = [];
const check = (cond, label, detail = '') => {
  if (cond) ok++;
  else {
    fails.push(label);
    console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ''}`);
  }
};

// ------------------------------------------------ modules testés, regroupés
const sortie = join(tmp, 'paquets3d.mjs');
const p = (f) => JSON.stringify(join(ROOT, f).replace(/\\/g, '/'));
await esbuild.build({
  stdin: {
    contents: [
      `export { problemesVolumes } from ${p('src/webview/mecanique/volumes.mts')};`,
      `export { lireSysteme } from ${p('src/systeme.ts')};`,
      `export { CATALOG } from ${p('src/webview/diagram/catalog.mts')};`,
      `export { volumesDuSysteme, paquetEmbarque } from ${p('src/systemeVolumes.ts')};`,
    ].join('\n'),
    resolveDir: ROOT, loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: sortie, logLevel: 'error',
  external: ['lit', 'lit/*'],
});
const M = await import(pathToFileURL(sortie).href);
const embarque = (t) => M.paquetEmbarque(ROOT, t);

// ------------------------------------------------ A. liste embarquée
console.log('A. contenu de media/paquets3d/');
const presents = existsSync(DOSSIER_EMBARQUE) ? readdirSync(DOSSIER_EMBARQUE).filter((f) => f.endsWith('.kompix')).map((f) => f.replace(/\.kompix$/, '')).sort() : [];
check(JSON.stringify(presents) === JSON.stringify([...PAQUETS_3D].sort()), 'paquets embarqués = liste de embarquer-paquets3d.mjs', presents.join(' '));

// ------------------------------------------------ B. types des exemples 3D
console.log('B. types des exemples 3D');
const base = join(ROOT, 'docs/exemples/mecanique');
const exemples = [];
for (const d of readdirSync(base)) {
  if (!statSync(join(base, d)).isDirectory()) continue;
  for (const f of readdirSync(join(base, d))) {
    if (!f.endsWith('.projix') || f.includes(' - Copie')) continue;
    const zip = await JSZip.loadAsync(readFileSync(join(base, d, f)));
    const brut = await zip.file('system.json')?.async('string');
    if (brut === undefined) continue;
    const { systeme } = M.lireSysteme(JSON.parse(brut));
    if (!systeme) continue;
    const fichiers = [];
    for (const n of Object.keys(zip.files)) if (n.startsWith('system/') && !n.endsWith('/')) fichiers.push({ path: n.slice(7), data: await zip.file(n).async('uint8array') });
    exemples.push({ nom: f, systeme, fichiers });
    for (const piece of systeme.pieces) {
      if (piece.source.kind === 'kompix') check(PAQUETS_3D.includes(piece.source.type), `${f} : paquet ${piece.source.type} embarqué`);
    }
  }
}
check(exemples.length >= 6, `exemples 3D lus (${exemples.length})`);

// ------------------------------------------------ C. bibliothèque vide
console.log('C. bibliothèque vide, paquets embarqués seuls');
for (const { nom, systeme, fichiers } of exemples) {
  const v = await M.volumesDuSysteme(systeme, () => undefined, fichiers, undefined, embarque);
  const pv = M.problemesVolumes(systeme, v);
  check(pv.length === 0, `${nom} : toutes les pièces ont un volume`, JSON.stringify(pv));
  const sans = await M.volumesDuSysteme(systeme, () => undefined, fichiers);
  const kompix = systeme.pieces.some((q) => q.source.kind === 'kompix');
  if (kompix) check(M.problemesVolumes(systeme, sans).some((q) => q.code === 'paquet-absent'), `${nom} : contre-épreuve, sans secours le paquet manque`);
}

// ------------------------------------------------ D. priorité
console.log('D. priorité bibliothèque / embarqué');
const avecVersion = async (version) => {
  const zip = await JSZip.loadAsync(embarque('led'));
  const m = JSON.parse(await zip.file('manifest.json').async('string'));
  if (version === undefined) delete m.version;
  else m.version = version;
  zip.file('manifest.json', JSON.stringify(m));
  return zip.generateAsync({ type: 'uint8array' });
};
const versionEmb = JSON.parse(await (await JSZip.loadAsync(embarque('led'))).file('manifest.json').async('string')).version;
check(typeof versionEmb === 'string', `led embarqué versionné (${versionEmb})`);
const docLed = M.lireSysteme({ format: 'kablix-system', version: 1, pieces: [{ id: 'L1', source: { kind: 'kompix', type: 'led' } }], liaisons: [] }).systeme;
check(!!docLed, 'document d\'essai lu');
if (docLed) {
  for (const [lib, attendu, label] of [
    ['2000.1.0', versionEmb, 'bibliothèque plus ancienne → embarqué'],
    ['2999.1.0', '2999.1.0', 'bibliothèque plus récente → bibliothèque'],
    [undefined, undefined, 'bibliothèque sans version → bibliothèque'],
  ]) {
    const octets = await avecVersion(lib);
    const v = await M.volumesDuSysteme(docLed, (t) => (t === 'led' ? octets : undefined), [], undefined, embarque);
    check(v.paquets.led && v.paquets.led.version === attendu, label, JSON.stringify(v.paquets.led?.version));
  }
}

// Recette A10.7c : bibliothèque de Frank, `fin-de-course` publié avec son seul
// dessin 2D et une version PLUS RÉCENTE que l'embarqué → volume embarqué.
{
  const plat = async (casse) => {
    const zip = await JSZip.loadAsync(embarque('fin-de-course'));
    const m = JSON.parse(await zip.file('manifest.json').async('string'));
    m.version = '2999.1.0';
    if (!casse) delete m.model3d; // le paquet publié n'annonce aucun volume
    zip.file('manifest.json', JSON.stringify(m));
    if (casse) zip.file('model3d.json', '{ cassé');
    else zip.remove('model3d.json');
    return zip.generateAsync({ type: 'uint8array' });
  };
  const docF = M.lireSysteme({ format: 'kablix-system', version: 1, pieces: [{ id: 'S1', source: { kind: 'kompix', type: 'fin-de-course' } }], liaisons: [] }).systeme;
  const lire = async (octets, secours) => (await M.volumesDuSysteme(docF, (t) => (t === 'fin-de-course' ? octets : undefined), [], undefined, secours)).paquets['fin-de-course'];
  const sans = await plat(false);
  const v = await lire(sans, embarque);
  check(!!v?.model && v.version !== '2999.1.0', 'bibliothèque plus récente mais sans volume → embarqué', JSON.stringify([v?.version, !!v?.model]));
  check(!(await lire(sans))?.model, 'même paquet, sans secours : pas de volume');
  const c = await lire(await plat(true), embarque);
  check(!!c?.erreur && !c.model, 'volume cassé dans la bibliothèque : erreur gardée visible', JSON.stringify([c?.version, c?.erreur]));
}

// ------------------------------------------------ E. types interdits
console.log('E. types qui ressemblent à un chemin');
for (const t of ['../package', '..\\package', 'led/../led', 'C:led', '']) check(embarque(t) === undefined, `« ${t} » jamais lu`);
check(embarque('led') instanceof Uint8Array, 'led lu');

// ------------------------------------------------ F. .vscodeignore
console.log('F. paquets dans le .vsix');
const motifs = readFileSync(join(ROOT, '.vscodeignore'), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
for (const t of PAQUETS_3D) {
  const chemin = `media/paquets3d/${t}.kompix`;
  let exclu = false;
  for (const m of motifs) {
    if (m.startsWith('!')) { if (minimatch(chemin, m.slice(1), { dot: true })) exclu = false; }
    else if (minimatch(chemin, m, { dot: true })) exclu = true;
  }
  check(!exclu, `${chemin} livré`);
}

// ------------------------------------------------ G. à jour avec Kompix Editor
const depot = depotKompixEditor();
if (depot) {
  console.log(`G. copies comparées à ${join(depot, 'components')}`);
  const retard = PAQUETS_3D.filter((t) => {
    const src = sourceDuPaquet(depot, t);
    const dst = join(DOSSIER_EMBARQUE, `${t}.kompix`);
    return src && existsSync(dst) && !octetsDuPaquet(depot, src).equals(readFileSync(dst));
  });
  if (retard.length) console.log(`  ⚠ copies en retard sur Kompix Editor : ${retard.join(', ')} — relancer node scripts/embarquer-paquets3d.mjs`);
  else console.log('  ✓ toutes à jour');
} else {
  console.log('G. ⚠ dépôt de Kompix Editor absent : comparaison sautée');
}

// ------------------------------------------------ H. aspect en 3D
console.log('H. réglages « Aspect en 3D » de la feuille');
const reglages = M.CATALOG.flatMap((d) => (d.props ?? []).filter((q) => q.group === '3D appearance').map((q) => [d.type, q]));
check(reglages.length === 9, `neuf réglages au catalogue (${reglages.map(([t, q]) => `${t}.${q.attr}`).join(' ')})`);
for (const [type, q] of reglages) {
  const octets = embarque(type);
  check(!!octets, `${type} : paquet embarqué`);
  if (!octets) continue;
  const m = JSON.parse(await (await JSZip.loadAsync(octets)).file('manifest.json').async('string'));
  const par = (m.params ?? []).find((x) => x.name === q.attr);
  check(!!par, `${type}.${q.attr} : paramètre du paquet`);
  if (!par) continue;
  check(String(par.value) === q.fallback, `${type}.${q.attr} : même défaut`, `${par.value} / ${q.fallback}`);
  if (q.kind === 'number') check(par.min === q.min && par.max === q.max, `${type}.${q.attr} : mêmes bornes`, JSON.stringify([par.min, par.max]));
  else {
    const choix = (par.choices ?? par.options ?? []).map((c) => String(c?.value ?? c));
    check(JSON.stringify(choix) === JSON.stringify(q.options), `${type}.${q.attr} : mêmes choix`, JSON.stringify(choix));
  }
  const { systeme } = M.lireSysteme({ format: 'kablix-system', version: 1, pieces: [{ id: 'p', ref: 'X1', source: { kind: 'kompix', type } }], liaisons: [] });
  const volume = async (attrs) => {
    const v = await M.volumesDuSysteme(systeme, () => undefined, [], undefined, embarque, () => attrs);
    return JSON.stringify(v.parPiece?.p?.model ?? v.paquets[type]?.model);
  };
  const base3d = await volume({});
  check(!!base3d && (await volume({ [q.attr]: q.fallback })) === base3d, `${type}.${q.attr} : défaut = volume du paquet`);
  const autres = q.kind === 'number' ? [String(q.min)] : q.options.filter((o) => o !== q.fallback);
  for (const o of autres) check((await volume({ [q.attr]: o })) !== base3d, `${type}.${q.attr} = ${o} : volume changé`);
}

console.log(`\n${ok} vérification(s) réussie(s), ${fails.length} échec(s)`);
process.exit(fails.length ? 1 : 0);
