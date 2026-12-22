// Ensemble de Kompix Editor → document système de Kablix (`assemblage3d.mts`).
//
// Trois étages :
//   A. pas de dérive : les fonctions copiées de kompix-core (`roundMm`,
//      `round3`, `componentOrigin`, `systemFromAssembly`, `SOLVER_TYPE`) sont
//      comparées, fonction par fonction, à leur original ;
//   B. ensemble fabriqué ici (sans le dépôt de Kompix Editor) : pièce dessinée
//      écartée, axes renommés vers le paquet, rotule sautée, pivot glissant
//      ramené au pivot, contrainte devenue encastrement, pièce déjà enfant
//      d'une liaison laissée telle quelle ;
//   C. l'araignée montée dans Kompix Editor (`docs/exemples/
//      araignee-assemblee.model3d.json`) avec les VRAIS paquets : 18 pièces,
//      8 pivots, 9 encastrements, arbre cinématique sans problème, chaque axe
//      de liaison retombe à sa place de l'ensemble (0,01 mm), et un pivot de
//      hanche tourné emporte servo du genou et tibia, pas le reste.
// A et C sont sautés (avec un avis) sans le dépôt de Kompix Editor.
//
// Usage : node scripts/verify-assemblage-systeme.mjs
import esbuild from 'esbuild';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-assemblage-'));

let ok = 0;
const fails = [];
const check = (cond, label, detail = '') => {
  if (cond) ok++;
  else {
    fails.push(label);
    console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ''}`);
  }
};
const near = (a, b, eps) => Math.abs(a - b) < eps;

const editeur = [process.env.KOMPIX_EDITOR, join(ROOT, '../Kablix/kompix_editor'), join(ROOT, 'kompix_editor')]
  .filter(Boolean).find((d) => existsSync(join(d, 'packages/kompix-core/src/insert.ts')));

// ------------------------------------------------ A. pas de dérive
// Bloc d'une déclaration : de sa première ligne à la première ligne qui ferme
// au niveau 0 (`}` ou `};`), ou la ligne seule si elle se ferme d'elle-même.
const bloc = (txt, debut) => {
  const lignes = txt.replace(/\r\n/g, '\n').split('\n');
  const i = lignes.findIndex((l) => l.startsWith(debut));
  if (i < 0) return undefined;
  if (/;\s*$/.test(lignes[i])) return lignes[i];
  const j = lignes.findIndex((l, k) => k > i && /^\}/.test(l));
  return lignes.slice(i, j + 1).join('\n');
};
const copie = readFileSync(join(ROOT, 'src/webview/mecanique/assemblage3d.mts'), 'utf8');
if (editeur) {
  console.log('A. fonctions copiées comparées à kompix-core');
  const src = (f) => readFileSync(join(editeur, 'packages/kompix-core/src', f), 'utf8');
  for (const [fichier, debut] of [
    ['pose.ts', 'export const roundMm '],
    ['insert.ts', 'const round3 '],
    ['insert.ts', 'export function componentOrigin('],
    ['insert.ts', 'export function systemFromAssembly('],
    ['constraints.ts', 'const SOLVER_TYPE:'],
    ['constraints.ts', 'export function linkFrameWorld('],
    ['constraints.ts', 'export function linkPosition('],
  ]) {
    const a = bloc(src(fichier), debut);
    const b = bloc(copie, debut);
    check(a !== undefined && a === b, `${debut.trim()} identique à ${fichier}`, a === undefined ? 'absent de l\'original' : `\n--- kompix-core\n${a}\n--- Kablix\n${b}`);
  }
} else {
  console.log('A. ⚠ dépôt de Kompix Editor absent : comparaison sautée (KOMPIX_EDITOR pour l\'indiquer)');
}

// ------------------------------------------------ module sous Node
const sortie = join(tmp, 'assemblage.mjs');
const p = (f) => JSON.stringify(join(ROOT, f).replace(/\\/g, '/'));
await esbuild.build({
  stdin: {
    contents: [
      `export * from ${p('src/webview/mecanique/assemblage3d.mts')};`,
      `export { lireSysteme } from ${p('src/systeme.ts')};`,
      `export { volumesDuSysteme } from ${p('src/systemeVolumes.ts')};`,
      `export { montageCinematique, axesDePiece } from ${p('src/webview/mecanique/volumes.mts')};`,
      `export { solve, buildKinematics, poseToMat, matPoint, matDir } from ${p('src/webview/mecanique/cinematique.mts')};`,
      `export { axisVector } from ${p('src/webview/mecanique/socle.mts')};`,
    ].join('\n'),
    resolveDir: ROOT, loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: sortie, logLevel: 'error',
  external: ['lit', 'lit/*'],
});
const M = await import(pathToFileURL(sortie).href);

// ------------------------------------------------ B. ensemble fabriqué
console.log('B. ensemble fabriqué : tri des pièces, liaisons et contraintes');
{
  const piece = (name, type, pos, axes, rot) => ({
    name, plan: 'dessus', mat: 'alu', ep: 10, w: 10, h: 10, pos, poly: [],
    ...(rot ? { rot } : {}),
    ...(type ? { kompix: { type, center: { x: 0, y: 0, z: 5 }, ...(axes ? { axes } : {}) } } : {}),
  });
  const face = { kind: 'face', point: { x: 0, y: 0, z: 0 }, normal: { x: 0, y: 0, z: 1 } };
  const model = {
    assemblies: {
      e: {
        axes: {
          horn: { x: 0, y: 0, z: 20, dir: 'z', piece: 's1' },
          horn_2: { x: 50, y: 0, z: 20, dir: 'z', piece: 's2' },
          palonnier: { x: 0, y: 0, z: 25, dir: 'z', piece: 'bras' },
          trou: { x: 0, y: 30, z: 0, dir: 'z', piece: 'plaque' },
        },
        pieces: [
          piece('plaque', undefined, { x: 0, y: 0, z: 1 }),
          piece('s1', 'servo', { x: 0, y: 0, z: 5 }, { horn: 'horn' }),
          piece('s2', 'servo', { x: 50, y: 0, z: 5 }, { horn: 'horn_2' }, { x: 0, y: 0, z: 90 }),
          piece('bras', 'femur', { x: 0, y: 0, z: 30 }, { palonnier: 'palonnier' }),
        ],
        liaisons: [
          { id: 'l-pivot', type: 'pivot', a: { piece: 'bras', axe: 'palonnier' }, b: { piece: 's1', axe: 'horn' } },
          { id: 'l-glissant', type: 'pivot-glissant', a: { piece: 's2', axe: 'horn_2' }, b: { piece: 's1', axe: 'horn' } },
          { id: 'l-rotule', type: 'rotule', a: { piece: 'bras', axe: 'palonnier' }, b: { piece: 's2', axe: 'horn_2' } },
          { id: 'l-dessinee', type: 'pivot', a: { piece: 's1', axe: 'horn' }, b: { piece: 'plaque', axe: 'trou' } },
        ],
        contraintes: [
          { id: 'c-plaque', type: 'face', a: { piece: 's1', feature: face }, b: { piece: 'plaque', feature: face } },
          { id: 'c-bras', type: 'face', a: { piece: 'bras', feature: face }, b: { piece: 's2', feature: face } },
          { id: 'c-s2', type: 'face', a: { piece: 's2', feature: face }, b: { piece: 's1', feature: face } },
        ],
      },
    },
  };
  const r = M.systemeDeLAssemblage(model, 'e');
  check(r.doc.pieces.map((q) => q.id).join() === 's1,s2,bras', 'pièces à paquet seules, dans l\'ordre', r.doc.pieces.map((q) => q.id).join());
  check(r.sansPaquet.join() === 'plaque', 'pièce dessinée signalée', r.sansPaquet.join());
  const s2 = r.doc.pieces.find((q) => q.id === 's2');
  check(s2.source.kind === 'kompix' && s2.source.type === 'servo' && s2.pose.pos.z === 0 && s2.pose.rot.z === 90,
    'pose = origine du composant (pos − centre), rotation gardée', JSON.stringify(s2));
  const par = Object.fromEntries(r.doc.liaisons.map((l) => [l.id, l]));
  check(par['l-pivot']?.type === 'pivot' && par['l-pivot'].a.axe === 'palonnier' && par['l-pivot'].b.axe === 'horn', 'pivot gardé, axes du paquet', JSON.stringify(par['l-pivot']));
  check(par['l-glissant']?.type === 'pivot' && par['l-glissant'].a.axe === 'horn' && par['l-glissant'].b.piece === 's1',
    'pivot glissant ramené au pivot, horn_2 renommé horn', JSON.stringify(par['l-glissant']));
  check(r.liaisonsSautees.join() === 'l-rotule,l-dessinee', 'rotule et liaison vers une pièce dessinée sautées', r.liaisonsSautees.join());
  check(r.encastrements.join() === '' && !par['c-bras'] && !par['c-s2'] && !par['c-plaque'],
    'pièces déjà enfants d\'une liaison, ou calées sur une pièce dessinée : aucun encastrement', r.encastrements.join());
  // Sans les liaisons : les contraintes encastrent, une seule par pièce.
  const sans = structuredClone(model);
  sans.assemblies.e.liaisons = [];
  const r2 = M.systemeDeLAssemblage(sans, 'e');
  check(r2.encastrements.join() === 'c-bras,c-s2', 'contraintes devenues encastrements (une par pièce)', r2.encastrements.join());
  const enc = r2.doc.liaisons.find((l) => l.id === 'c-bras');
  check(enc?.type === 'encastrement' && enc.a.piece === 'bras' && enc.b.piece === 's2' && enc.a.axe === undefined,
    'encastrement : pièce bougée → pièce restée fixe, sans axe', JSON.stringify(enc));
  const lu = M.lireSysteme(JSON.parse(JSON.stringify(r.doc)));
  check(lu.systeme && lu.problemes.length === 0, 'document relu par lireSysteme sans problème', JSON.stringify(lu.problemes));
  let erreur = '';
  try { M.systemeDeLAssemblage(model, 'absent'); } catch (e) { erreur = String(e.message); }
  check(/unknown assembly/.test(erreur), 'ensemble inconnu : erreur', erreur);
}

// ------------------------------------------------ B2. butées des liaisons
// Proposition 7 (Kompix Editor v2026.10.0.119) : `min`/`max` passent dans
// `params`, avec `zero` = valeur de la pose actuelle ; le solveur sature.
console.log('B2. butées des liaisons : params gardés, solveur saturé');
{
  const piece = (name, pos) => ({
    name, plan: 'dessus', mat: 'alu', ep: 10, w: 10, h: 10, pos, poly: [],
    kompix: { type: name, center: { x: 0, y: 0, z: 0 }, axes: { axe: `${name}_axe` } },
  });
  const model = {
    assemblies: {
      e: {
        axes: {
          socle_axe: { x: 0, y: 0, z: 0, dir: 'z', piece: 'socle' },
          bras_axe: { x: 0, y: 0, z: 0, dir: 'z', piece: 'bras' },
          rail_axe: { x: 100, y: 0, z: 0, dir: 'x', piece: 'rail' },
          chariot_axe: { x: 112.5, y: 0, z: 0, dir: 'x', piece: 'chariot' },
          libre_axe: { x: 0, y: 50, z: 0, dir: 'z', piece: 'libre' },
        },
        pieces: [
          piece('socle', { x: 0, y: 0, z: 0 }),
          piece('bras', { x: 0, y: 0, z: 0 }),
          piece('rail', { x: 100, y: 0, z: 0 }),
          piece('chariot', { x: 112.5, y: 0, z: 0 }),
          piece('libre', { x: 0, y: 50, z: 0 }),
        ],
        liaisons: [
          { id: 'l-pivot', type: 'pivot', a: { piece: 'bras', axe: 'bras_axe' }, b: { piece: 'socle', axe: 'socle_axe' }, angle: 30, min: 0, max: 90 },
          { id: 'l-glis', type: 'glissiere', a: { piece: 'chariot', axe: 'chariot_axe' }, b: { piece: 'rail', axe: 'rail_axe' }, min: 0, max: 40 },
          { id: 'l-libre', type: 'pivot', a: { piece: 'libre', axe: 'libre_axe' }, b: { piece: 'socle', axe: 'socle_axe' }, angle: 45 },
        ],
      },
    },
  };
  const r = M.systemeDeLAssemblage(model, 'e');
  const par = Object.fromEntries(r.doc.liaisons.map((l) => [l.id, l]));
  check(JSON.stringify(par['l-pivot']?.params) === '{"min":0,"max":90,"zero":30}', 'pivot borné : min, max et zero = angle actuel', JSON.stringify(par['l-pivot']?.params));
  check(JSON.stringify(par['l-glis']?.params) === '{"min":0,"max":40,"zero":12.5}', 'glissière bornée : zero = course actuelle (12,5 mm)', JSON.stringify(par['l-glis']?.params));
  check(par['l-libre'] && par['l-libre'].params === undefined, 'liaison sans butée : pas de params', JSON.stringify(par['l-libre']?.params));
  const lu = M.lireSysteme(JSON.parse(JSON.stringify(r.doc)));
  check(lu.systeme && lu.problemes.length === 0, 'document relu sans problème, params gardés',
    JSON.stringify(lu.problemes) + JSON.stringify(lu.systeme?.liaisons.find((l) => l.id === 'l-pivot')?.params));
  // Axes des paquets dans le repère de la pièce : toutes à l'origine.
  const axes = { socle: { axe: { x: 0, y: 0, z: 0, dir: 'z' } }, bras: { axe: { x: 0, y: 0, z: 0, dir: 'z' } },
    rail: { axe: { x: 0, y: 0, z: 0, dir: 'x' } }, chariot: { axe: { x: 0, y: 0, z: 0, dir: 'x' } }, libre: { axe: { x: 0, y: 0, z: 0, dir: 'z' } } };
  const { tree, problems } = M.buildKinematics(lu.systeme, (q) => axes[q.id]);
  check(problems.length === 0, 'arbre cinématique sans problème', JSON.stringify(problems));
  const s = M.solve(tree, { 'l-pivot': 120, 'l-glis': 55, 'l-libre': 300 });
  check(s.saturated['l-pivot'] === 'max' && s.values['l-pivot'] === 90, 'pivot 0..90 demandé à 120° : saturé à 90', JSON.stringify(s.saturated) + JSON.stringify(s.values));
  check(s.saturated['l-glis'] === 'max' && s.values['l-glis'] === 40, 'glissière 0..40 demandée à 55 mm : arrêtée à 40', JSON.stringify(s.values));
  check(Math.abs(s.poses.chariot.pos.x - 140) < 1e-6, 'chariot posé à sa butée (x = 100 + 40)', JSON.stringify(s.poses.chariot.pos));
  check(s.saturated['l-libre'] === undefined && s.values['l-libre'] === 300, 'pivot sans butée : libre', JSON.stringify(s.values));
  const repos = M.solve(tree, {});
  check(Math.abs(repos.poses.chariot.pos.x - 112.5) < 1e-6 && repos.saturated['l-pivot'] === undefined, 'sans consigne : poses du document', JSON.stringify(repos.poses.chariot.pos));
}

// ------------------------------------------------ C. araignée de Kompix Editor
const araignee = editeur && join(editeur, 'docs/exemples/araignee-assemblee.model3d.json');
if (araignee && existsSync(araignee)) {
  console.log('C. araignée montée dans Kompix Editor, vrais paquets');
  const model = JSON.parse(readFileSync(araignee, 'utf8'));
  const A = model.assemblies.araignee;
  const r = M.systemeDeLAssemblage(model, 'araignee');
  const types = (t) => r.doc.liaisons.filter((l) => l.type === t).length;
  check(r.doc.pieces.length === 18 && r.sansPaquet.length === 0, '18 pièces, toutes à paquet', `${r.doc.pieces.length} / ${r.sansPaquet.join()}`);
  check(types('pivot') === 8 && r.liaisonsSautees.length === 0, '8 pivots, aucune liaison sautée', `${types('pivot')} / ${r.liaisonsSautees.join()}`);
  check(types('encastrement') === 9, '9 encastrements (carte et 4 servos de hanche sur le corps, 4 servos de genou sur les fémurs)', types('encastrement'));
  const lu = M.lireSysteme(JSON.parse(JSON.stringify(r.doc)));
  check(lu.systeme && lu.problemes.length === 0, 'document relu par lireSysteme sans problème', JSON.stringify(lu.problemes));

  const paquets = new Map();
  for (const dir of [join(editeur, 'components/meca'), join(editeur, 'components')]) {
    for (const f of readdirSync(dir)) if (f.endsWith('.kompix')) paquets.set(f.replace(/\.kompix$/, ''), readFileSync(join(dir, f)));
  }
  const volumes = await M.volumesDuSysteme(lu.systeme, (t) => paquets.get(t), []);
  const sansVolume = Object.entries(volumes.paquets).filter(([, v]) => !v.model).map(([t, v]) => `${t}: ${v.erreur ?? '?'}`);
  check(sansVolume.length === 0, 'chaque paquet a un volume', sansVolume.join(' ; '));
  const { tree, problems } = M.montageCinematique(lu.systeme, volumes);
  check(problems.length === 0, 'arbre cinématique sans problème', JSON.stringify(problems));
  const racines = lu.systeme.pieces.filter((q) => !tree.nodes[q.id].joint).map((q) => q.id);
  check(racines.join() === 'corps', 'une seule racine : le corps', racines.join());

  // Chaque bout de liaison : axe du paquet posé par la pièce = axe de l'ensemble.
  const parId = Object.fromEntries(lu.systeme.pieces.map((q) => [q.id, q]));
  let ecartMax = 0;
  let sensFaux = [];
  for (const l of A.liaisons) {
    for (const bout of ['a', 'b']) {
      const ens = A.axes[l[bout].axe];
      const pkg = r.doc.liaisons.find((x) => x.id === l.id)[bout];
      const q = parId[pkg.piece];
      const ax = M.axesDePiece(q, volumes)?.[pkg.axe];
      if (!ax) { sensFaux.push(`${l.id}.${bout} : axe ${pkg.axe} absent`); continue; }
      const m = M.poseToMat(q.pose);
      const w = M.matPoint(m, ax);
      ecartMax = Math.max(ecartMax, Math.hypot(w.x - ens.x, w.y - ens.y, w.z - ens.z));
      if (ens.dir && ax.dir) {
        const d = M.matDir(m, M.axisVector(ax.dir, ax.inverse));
        const e = M.axisVector(ens.dir, ens.inverse);
        if (Math.abs(Math.abs(d.x * e.x + d.y * e.y + d.z * e.z) - 1) > 1e-6) sensFaux.push(`${l.id}.${bout}`);
      }
    }
  }
  check(ecartMax < 0.01, 'axes des liaisons à leur place de l\'ensemble (< 0,01 mm)', `écart max ${ecartMax.toFixed(4)} mm`);
  check(sensFaux.length === 0, 'axes des liaisons dans la direction de l\'ensemble', sensFaux.join(' ; '));

  // Hanche avant gauche tournée de 30° : sa patte suit (position ou
  // orientation), le reste non.
  const hanche = r.doc.liaisons.find((l) => l.type === 'pivot' && l.a.piece === 'femur-gh');
  const repos = M.solve(tree, {});
  const tourne = M.solve(tree, { [hanche.id]: 30 });
  const bouge = (id) => {
    const a = repos.poses[id].pos;
    const b = tourne.poses[id].pos;
    const ra = repos.poses[id].matrix.r;
    const rb = tourne.poses[id].matrix.r;
    return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) > 0.5 || ra.some((v, k) => Math.abs(v - rb[k]) > 1e-3);
  };
  check(bouge('femur-gh') && bouge('servo-genou-gh') && bouge('tibia-gh'), 'hanche à 30° : fémur, servo du genou et tibia suivent',
    ['femur-gh', 'servo-genou-gh', 'tibia-gh'].map((id) => `${id}:${bouge(id)}`).join(' '));
  check(!bouge('corps') && !bouge('servo-hanche-gh') && !bouge('tibia-dh') && !bouge('pico'), 'corps, servo de hanche, autre patte et carte immobiles');
} else {
  console.log('C. ⚠ araignée de Kompix Editor absente : étage sauté');
}

rmSync(tmp, { recursive: true, force: true });
console.log(`\n${ok} vérification(s) réussie(s), ${fails.length} échec(s).`);
if (fails.length) {
  for (const f of fails) console.log(`  ✗ ${f}`);
  process.exit(1);
}
