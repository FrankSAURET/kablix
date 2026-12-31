// Vue 3D du montage (piste 11, lot D6c).
//
// Trois étages :
//   A. pas de dérive : `modele3d.mts` et `montage3d.mts` sont des COPIES de
//      `model3d.ts` et `montage.ts` de kompix-core ; on les compare, lignes
//      `import` et `// Kablix :` exceptées (comme `verify:cinematique`) ;
//   B. sous Node, avec three.js : le robot à deux roues de Kompix Editor (VRAIS
//      paquets de `components/meca/`), enrichi d'un repère absent du schéma,
//      d'un rôle et d'une pièce au paquet inconnu → `vue3D` puis
//      `construireScene` : pièces posées, roues à ±73,5 mm, défauts répartis et
//      marqués en rouge, bulle de survol ;
//   C. Chrome headless (WebGL logiciel) piloté en CDP, VRAIE souris : la vue
//      s'ouvre, un glisser fait tourner la caméra, le survol d'une pièce ouvre
//      sa bulle, la molette rapproche la caméra ;
//   D. pilotage par la simulation (lot D6d) : sous Node, les rôles mènent les
//      pivots (moteur intégré en angle, servo absolu, butée, pièce inerte,
//      roulage du robot, retour à la pose du document) ; dans Chrome,
//      `simuler` déplace le châssis et `arreter` le ramène ;
//   E. capteurs lus dans la scène (lot D7a) : écart des boîtes, tri des
//      pièces sous Node ; dans Chrome, le servo amène l'aimant devant le
//      capteur Hall et `simuler` rend l'écart mesuré dans la vraie scène ;
//   F. télémètres (lot D7b) : tri, conversion, bornage sous Node ; dans
//      Chrome, le rayon du paquet `hcsr04` (axe `faisceau`) touche un
//      roulement à 8,9 cm, et rien sans obstacle ;
//   F2. fins de course (lot D7c) : tri, contact du levier sous Node (vrai
//      paquet `fin-de-course`, maillages `levier…`) ; dans Chrome, un aimant
//      posé sur le galet l'actionne, au-dessus ou sous le boîtier non ;
//   G. montage importé d'un STEP (lot D8c) : le démonstrateur robot-step,
//      pièces `fichier` à leur place du STEP (non recentrées), rôles, Hall
//      lu, couleur `extra.couleur` ;
//   H. cube de navigation : `navcube.mts` comparé à la copie d'origine de
//      Kompix Editor et ses tests Node rejoués contre lui (avec A) ; dans
//      Chrome, VRAIE souris : clic sur HAUT, glisser sans saut, flèche,
//      disposition FreeCAD (132 px, pas de menu, cible), flèche courbe
//      horaire, cible = vue d'ensemble, orthographique par l'API, glisser
//      sur le cube sans effet.
// A et B sont sautés (avec un avis) sans le dépôt de Kompix Editor ; C sans
// Chrome. Contre-épreuve : sans `src/webview/vue3d.mts`, B et C échouent.
//
// Usage : node scripts/verify-vue3d.mjs
import esbuild from 'esbuild';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-vue3d-'));
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

let ok = 0;
const fails = [];
const check = (cond, label, detail = '') => {
  if (cond) ok++;
  else {
    fails.push(label);
    console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ''}`);
  }
};
const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;

const editeur = [process.env.KOMPIX_EDITOR, join(ROOT, '../Kablix/kompix_editor'), join(ROOT, 'kompix_editor')]
  .filter(Boolean).find((d) => existsSync(join(d, 'packages/kompix-core/src/montage.ts')));

// ------------------------------------------------ A. pas de dérive
const corps = (txt) => txt.replace(/\r\n/g, '\n').split('\n')
  .filter((l) => !/^import\s/.test(l) && !/^\/\/ Kablix :/.test(l));
if (editeur) {
  console.log('A. copies comparées à kompix-core');
  for (const [orig, copie] of [['model3d.ts', 'modele3d.mts'], ['montage.ts', 'montage3d.mts']]) {
    const a = corps(readFileSync(join(editeur, 'packages/kompix-core/src', orig), 'utf8'));
    const b = corps(readFileSync(join(ROOT, 'src/webview/mecanique', copie), 'utf8'));
    const i = a.findIndex((l, k) => l !== b[k]);
    check(i < 0 && a.length === b.length, `${copie} identique à ${orig}`,
      i < 0 ? `longueurs ${a.length} / ${b.length}` : `ligne ${i + 1} : « ${a[i]} » / « ${b[i] ?? ''} »`);
  }
  // Cube de navigation : copie de la visionneuse de Kompix Editor.
  const navOrig = join(editeur, 'packages/kompix-editor/src/webview/navcube.ts');
  const navCopie = join(ROOT, 'src/webview/mecanique/navcube.mts');
  if (existsSync(navOrig)) {
    const a = corps(readFileSync(navOrig, 'utf8'));
    const b = corps(readFileSync(navCopie, 'utf8'));
    const i = a.findIndex((l, k) => l !== b[k]);
    check(i < 0 && a.length === b.length, 'navcube.mts identique à navcube.ts de Kompix Editor',
      i < 0 ? `longueurs ${a.length} / ${b.length}` : `ligne ${i + 1} : « ${a[i]} » / « ${b[i] ?? ''} »`);
    // Tests Node du cube rejoués tels quels contre la copie de Kablix (three
    // laissé externe : celui de Kablix, résolu depuis node_modules).
    const navTest = join(editeur, 'packages/kompix-editor/test/navcube.test.ts');
    if (existsSync(navTest)) {
      const cache = join(ROOT, 'node_modules', '.cache-vue3d');
      mkdirSync(cache, { recursive: true });
      const sortieNav = join(cache, 'navcube.test.mjs');
      await esbuild.build({
        entryPoints: [navTest], bundle: true, platform: 'node', format: 'esm', outfile: sortieNav, logLevel: 'error',
        external: ['three', 'three/*'],
        plugins: [{ name: 'navcube-kablix', setup(bd) { bd.onResolve({ filter: /\/navcube\.ts$/ }, () => ({ path: navCopie })); } }],
      });
      const r = spawnSync(process.execPath, ['--test', '--test-reporter=tap', sortieNav], { encoding: 'utf8' });
      const passes = Number(/# pass (\d+)/.exec(r.stdout)?.[1] ?? 0);
      const echecs = Number(/# fail (\d+)/.exec(r.stdout)?.[1] ?? -1);
      check(r.status === 0 && passes > 0 && echecs === 0, `tests du cube de Kompix Editor rejoués contre la copie (${passes} verts)`,
        `${echecs} échec(s)\n${r.stdout.slice(-1500)}${r.stderr.slice(-800)}`);
    }
  }
} else {
  console.log('A. ⚠ dépôt de Kompix Editor absent : comparaison sautée (KOMPIX_EDITOR pour l\'indiquer)');
}

// ------------------------------------------------ B. scène sous Node
let donnees;
let donneesHall;
const donneesTele = {};
const donneesFdc = {};
const galetsFdc = {};
if (editeur && existsSync(join(editeur, 'components/meca'))) {
  console.log('B. robot à deux roues, scène three.js sous Node');
  const sortie = join(tmp, 'vue3d.mjs');
  const p = (f) => JSON.stringify(join(ROOT, f).replace(/\\/g, '/'));
  await esbuild.build({
    stdin: {
      contents: [
        `export * from ${p('src/webview/mecanique/vue3d-donnees.mts')};`,
        `export * from ${p('src/webview/mecanique/scene3d.mts')};`,
        `export { lireSysteme, lireRole } from ${p('src/systeme.ts')};`,
        `export { volumesDuSysteme } from ${p('src/systemeVolumes.ts')};`,
        `export * from ${p('src/webview/mecanique/pilotage.mts')};`,
        `export { montageCinematique } from ${p('src/webview/mecanique/volumes.mts')};`,
        `export * from ${p('src/webview/mecanique/capteurs.mts')};`,
        `export * from ${p('src/webview/mecanique/levier.mts')};`,
        `export { calculerMontage } from ${p('src/webview/mecanique/calcul3d.mts')};`,
      ].join('\n'),
      resolveDir: ROOT, loader: 'ts',
    },
    bundle: true, platform: 'node', format: 'esm', outfile: sortie, logLevel: 'error',
    external: ['lit', 'lit/*'],
  });
  const M = await import(pathToFileURL(sortie).href);

  const meca = join(editeur, 'components/meca');
  const paquets = new Map();
  for (const f of readdirSync(meca)) if (f.endsWith('.kompix')) paquets.set(f.replace(/\.kompix$/, ''), readFileSync(join(meca, f)));
  const md = readFileSync(join(editeur, 'docs/bibliotheque.md'), 'utf8').replace(/\r\n/g, '\n');
  const bloc = /## Exemple de `system\.json`[^\n]*\n[\s\S]*?```json\n([\s\S]*?)\n```/.exec(md);
  check(!!bloc, 'exemple du robot trouvé dans bibliotheque.md');
  const brut = JSON.parse(bloc[1]);
  // Enrichi : repère absent du schéma (mg), rôle (md), paquet inconnu (x).
  brut.pieces.find((q) => q.id === 'mg').ref = 'M1';
  brut.pieces.find((q) => q.id === 'md').nom = 'moteur:M2';
  brut.pieces.find((q) => q.id === 'rd').nom = 'roue:M2';
  brut.pieces.push({ id: 'x', source: { kind: 'kompix', type: 'introuvable' }, pose: { pos: { x: 0, y: 80, z: 10 }, rot: { x: 0, y: 0, z: 0 } } });
  const { systeme: doc, problemes } = M.lireSysteme(brut);
  check(doc && problemes.length === 0, 'robot enrichi lu sans problème', JSON.stringify(problemes));
  const stl = 'solid sol\nfacet normal 0 0 1\nouter loop\nvertex 0 0 0\nvertex 100 0 0\nvertex 0 100 0\nendloop\nendfacet\nendsolid sol\n';
  const volumes = await M.volumesDuSysteme(doc, (t) => paquets.get(t), [{ path: 'sol.glb', data: new Uint8Array([1, 2, 3, 4]) }]);
  donnees = { doc, volumes, problemes: [{ cle: 'ref-absente', cible: 'M1' }, { cle: 'version-future', cible: '9' }] };

  const vue = M.vue3D(donnees);
  const par = Object.fromEntries(vue.pieces.map((q) => [q.id, q]));
  check(vue.pieces.length === 7, '7 pièces dans la vue', vue.pieces.length);
  check(near(par.rg.matrice.t.x, -73.5, 1e-6) && near(par.rd.matrice.t.x, 73.5, 1e-6), 'roues posées à ±73,5 mm',
    `${par.rg.matrice.t.x} / ${par.rd.matrice.t.x}`);
  check(par.mg.defauts.includes('ref-absente'), 'repère absent : défaut sur mg', JSON.stringify(par.mg.defauts));
  check(par.x.defauts.includes('paquet-absent'), 'paquet inconnu : défaut sur x', JSON.stringify(par.x.defauts));
  check(par.rg.defauts.length === 0 && par.chassis.defauts.length === 0, 'roue et châssis sains');
  check(vue.generaux.includes('version-future'), 'problème sans pièce : rangé à part', JSON.stringify(vue.generaux));
  check(par.md.role?.nom === 'moteur' && par.md.repere === 'M2', 'rôle et repère lus dans le nom', JSON.stringify(par.md.role));
  const textes = { role: 'rôle', repere: 'repère', mecanique: 'pièce mécanique', defauts: { 'ref-absente': 'Repère absent' } };
  const bm = M.bulleDePiece(par.md, textes);
  check(bm.join('|') === 'moteur:M2|rôle : moteur|repère : M2', 'bulle d\'une pièce à rôle', bm.join('|'));
  const bg = M.bulleDePiece(par.mg, textes);
  check(bg.join('|') === 'mg|repère : M1|⚠ Repère absent', 'bulle d\'une pièce en défaut', bg.join('|'));
  check(M.bulleDePiece(par.rg, textes).join('|') === 'rg|pièce mécanique', 'bulle d\'une pièce mécanique');

  const sc = await M.construireScene(M.vue3D(donnees));
  check(sc.pieces.size === 7, 'scène : un groupe par pièce', sc.pieces.size);
  const enDefaut = [...sc.enDefaut].sort().join(',');
  check(enDefaut === 'mg,sol,x', 'scène : mg, sol (maillage illisible) et x marqués', enDefaut);
  check(!!sc.racine.getObjectByName('defaut:mg') && !sc.racine.getObjectByName('defaut:rg'), 'scène : cadre rouge sur la pièce en défaut seulement');
  check(sc.objets.length > 0 && sc.objets.every((o) => typeof o.userData.piece === 'string'), 'scène : objets touchables portent leur pièce', sc.objets.length);
  sc.racine.updateMatrixWorld(true);
  const xRoue = new (sc.racine.position.constructor)().setFromMatrixPosition(sc.pieces.get('rg').matrixWorld).x;
  check(near(xRoue, -73.5, 1e-6), 'scène : groupe de la roue gauche à x = −73,5', xRoue);
  // Sol en STL lisible : plus de défaut.
  const v2 = await M.volumesDuSysteme(doc, (t) => paquets.get(t), [{ path: 'sol.glb', data: new TextEncoder().encode(stl) }]);
  const brut2 = structuredClone(brut);
  brut2.pieces.find((q) => q.id === 'sol').source.path = 'sol.stl';
  const doc2 = M.lireSysteme(brut2).systeme;
  const v3 = await M.volumesDuSysteme(doc2, (t) => paquets.get(t), [{ path: 'sol.stl', data: new TextEncoder().encode(stl) }]);
  const sc2 = await M.construireScene(M.vue3D({ doc: doc2, volumes: v3, problemes: [] }));
  check(!sc2.enDefaut.has('sol'), 'sol en STL lisible : pas de défaut', [...sc2.enDefaut].join(','));
  void v2;
  // GLB compressé (meshopt) des paquets de Kompix Editor (v2026.10.0.81 et
  // suivants) : décodé, et non remplacé par une boîte grise.
  const JSZip = (await import('jszip')).default;
  const glbDe = async (type) => {
    const z = await JSZip.loadAsync(paquets.get(type));
    const f = Object.keys(z.files).find((n) => n.endsWith('.glb'));
    return { nom: f, b64: f ? await z.file(f).async('base64') : '' };
  };
  const roul = await glbDe('roulement');
  if (roul.nom) {
    let gR = null, err = '';
    try { gR = await M.geometrieMaillage(roul.b64, 'glb'); } catch (e) { err = String(e); }
    check(!!gR, `GLB compressé lu (${roul.nom})`, err);
    if (gR) {
      gR.computeBoundingBox();
      const b = gR.boundingBox, t = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z].map((v) => +v.toFixed(2)).sort((p, q) => p - q);
      const tri = (gR.index ? gR.index.count : gR.getAttribute('position').count) / 3;
      check(!!gR.index && tri > 500, 'GLB : indices gardés, maillage complet', `${tri} triangles`);
      check(near(t[0], 7, 0.05) && near(t[1], 22, 0.05) && near(t[2], 22, 0.05), 'GLB : 608ZZ Ø 22 × 7 mm (quantification remise en mm)', t.join(' × '));
      check(gR.hasAttribute('normal'), 'GLB : normales du fichier gardées');
      gR.dispose();
    }
  } else console.log('  ⚠ roulement.kompix sans GLB : contrôle du GLB compressé sauté');
  // Dans la scène : la roue du robot (maillage GLB) n'est plus une boîte de 12 triangles.
  const roue = await glbDe('roue');
  if (roue.nom) {
    const maillesRoue = sc.objets.filter((o) => o.userData.piece === 'rg' && o.geometry.index && o.geometry.index.count / 3 > 100);
    check(maillesRoue.length > 0, 'scène : roue du robot en maillage GLB réel', sc.objets.filter((o) => o.userData.piece === 'rg').map((o) => o.geometry.type).join(','));
  }
  sc.dispose();
  sc2.dispose();

  // ---------------------------------------------- D. pilotage sous Node
  console.log('D. pilotage par la simulation (Node)');
  const INERTE = new Set(['role-inconnu', 'role-sans-repere', 'role-doublon', 'role-type', 'role-repere-absent', 'ref-absente']);
  const pilote = (dn) => {
    const v = M.vue3D(dn);
    const { tree } = M.montageCinematique(dn.doc, dn.volumes);
    return new M.Pilotage(tree, v.pieces.map((q) => ({ id: q.id, role: q.role, repere: q.repere, inerte: q.defauts.some((c) => INERTE.has(c)) })));
  };
  // Robot : chaque roue suit son moteur.
  const br = structuredClone(brut);
  br.pieces = br.pieces.filter((q) => q.id !== 'x');
  for (const [id, nom] of [['mg', 'moteur:M1'], ['md', 'moteur:M2'], ['rg', 'roue:M1'], ['rd', 'roue:M2']]) {
    const q = br.pieces.find((z) => z.id === id);
    q.nom = nom;
    delete q.ref;
  }
  const dr = M.lireSysteme(br).systeme;
  const vr = await M.volumesDuSysteme(dr, (t) => paquets.get(t), [{ path: 'sol.glb', data: new TextEncoder().encode(stl) }]);
  const pr = pilote({ doc: dr, volumes: vr, problemes: [] });
  const cmds = pr.commandes.map((c) => `${c.liaison}<${c.repere}`).sort().join(',');
  check(cmds === 'Pd<M2,Pg<M1', 'robot : chaque roue menée par son moteur', cmds);
  // 1 s au régime nominal, en 4 images : 200 tr/min → 1200°, 32,5 × 2π × 10/3 mm.
  let im;
  for (let k = 0; k < 4; k++) im = pr.pas({ servos: {}, moteurs: { M1: 1, M2: 1 } }, 0.25);
  check(near(im.solution.values.Pg, 1200, 1e-6) && near(im.solution.values.Pd, 1200, 1e-6), 'moteur : vitesse intégrée en angle (1200° en 1 s)', JSON.stringify(im.solution.values));
  const c1 = im.solution.poses.chassis.pos;
  const att = 32.5 * 2 * Math.PI * (200 / 60);
  check(near(Math.hypot(c1.x, c1.y), att, 1e-6) && near(im.solution.poses.chassis.rot.z, 0, 1e-9), 'deux moteurs égaux : ligne droite de 680,7 mm', `${c1.x.toFixed(3)}, ${c1.y.toFixed(3)} pour ${att.toFixed(3)}`);
  check(near(im.solution.poses.chassis.pos.z, 43.75, 1e-9), 'le châssis garde sa hauteur', im.solution.poses.chassis.pos.z);
  check(near(im.solution.poses.rg.pos.y - c1.y, -45, 1e-6), 'la roue suit le châssis', im.solution.poses.rg.pos.y);
  const r0 = pr.remettre();
  check(near(r0.solution.poses.chassis.pos.x, 0) && near(r0.solution.poses.chassis.pos.y, 0) && near(r0.solution.values.Pg, 0), 'arrêt : retour à la pose du document');
  im = pr.pas({ servos: {}, moteurs: { M1: 1, M2: 0 } }, 0.25);
  const lacet = im.solution.poses.chassis.rot.z;
  const lacetAtt = (32.5 * (300 * Math.PI / 180) / 147) * 180 / Math.PI;
  check(near(Math.abs(lacet), lacetAtt, 1e-6), 'un seul moteur : le robot tourne (voie 147 mm)', `${lacet} pour ±${lacetAtt}`);
  pr.remettre();
  im = pr.pas({ servos: {}, moteurs: { M1: 1 } }, 0.25);
  check(im.sansSource.join() === 'Pd', 'moteur absent de la simulation : liaison signalée', JSON.stringify(im.sansSource));
  check(pr.pas({ servos: {}, moteurs: { M1: 1, M2: 1 } }, 0).solution.values.Pg === im.solution.values.Pg, 'temps nul : rien ne tourne');
  // Vue ouverte en cours de simulation (P29.5) : le pilotage neuf continue l'ancien.
  const suite = pilote({ doc: dr, volumes: vr, problemes: [] });
  suite.reprendre(pr);
  const etatSuite = { servos: {}, moteurs: { M1: 1, M2: 0.5 } };
  const poseDe = (i) => JSON.stringify([i.solution.values, i.solution.poses.chassis.pos, i.solution.poses.chassis.rot]);
  const attendue = poseDe(pr.pas(etatSuite, 0.2));
  const continuee = poseDe(suite.pas(etatSuite, 0.2));
  check(continuee === attendue, 'vue ouverte en route : moteurs et robot continuent où ils en étaient', `${continuee} pour ${attendue}`);

  // Servo + aimant : pivot borné, servo absolu, pièce inerte.
  const servoDoc = (nomServo, max) => M.lireSysteme({
    format: 'kablix-system', version: 1,
    pieces: [
      { id: 's', nom: nomServo, source: { kind: 'kompix', type: 'servo' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } },
      // Aimant au bout du palonnier au repos (servo 2026.12.0 : vers +Y).
      { id: 'a', source: { kind: 'kompix', type: 'aimant' }, pose: { pos: { x: 0, y: 20, z: 30.7 }, rot: { x: 0, y: 0, z: 0 } } },
    ],
    liaisons: [{ id: 'P', type: 'pivot', a: { piece: 'a', axe: 'pose' }, b: { piece: 's', axe: 'horn' }, params: { min: 0, max } }],
  }).systeme;
  const ds = servoDoc('servo:Act1', 120);
  const vs = await M.volumesDuSysteme(ds, (t) => paquets.get(t), []);
  const ps = pilote({ doc: ds, volumes: vs, problemes: [] });
  check(ps.commandes.length === 1 && ps.commandes[0].liaison === 'P' && ps.commandes[0].repere === 'Act1', 'servo : le pivot dont il est le parent le suit', JSON.stringify(ps.commandes));
  im = ps.pas({ servos: { Act1: 90 }, moteurs: {} }, 0.02);
  const pa = im.solution.poses.a.pos;
  // Axe `horn` inversé : sens horaire vu de dessus, comme `rotate(angle)` de la feuille.
  check(near(pa.x, 20, 1e-6) && near(pa.y, 0, 1e-6) && near(pa.z, 30.7, 1e-6), 'servo à 90° : l\'aimant tourne autour du palonnier en sens horaire (+Y → +X)', JSON.stringify(pa));
  check(Object.keys(im.saturees).length === 0, 'servo à 90° : pas de butée');
  im = ps.pas({ servos: { Act1: 180 }, moteurs: {} }, 0.02);
  check(im.saturees.P === 'max' && near(im.solution.values.P, 120), 'servo à 180°, borne 120° : butée signalée', JSON.stringify(im.saturees));
  const pi = pilote({ doc: ds, volumes: vs, problemes: [{ cle: 'role-type', cible: 's' }] });
  check(pi.commandes.length === 0, 'pièce en défaut de rôle : inerte, rien n\'est piloté', JSON.stringify(pi.commandes));

  // ---------------------------------------------- E. capteurs (lot D7a)
  console.log('E. capteurs Hall lus dans la scène (Node)');
  const bx = (x, y, z, c = 5) => ({ min: [x - c, y - c, z - c], max: [x + c, y + c, z + c] });
  check(M.ecartBoites(bx(0, 0, 0), bx(30, 0, 0)) === 20, 'écart de deux boîtes alignées', String(M.ecartBoites(bx(0, 0, 0), bx(30, 0, 0))));
  check(near(M.ecartBoites(bx(0, 0, 0), bx(13, 14, 0)), 5), 'écart en diagonale : 3-4-5', String(M.ecartBoites(bx(0, 0, 0), bx(13, 14, 0))));
  check(M.ecartBoites(bx(0, 0, 0), bx(4, 0, 0)) === 0, 'boîtes qui se chevauchent : écart nul');
  const pcs = M.piecesCapteurs([
    { id: 'h1', role: { nom: 'hall', repere: 'U1' }, repere: 'U1', inerte: false },
    { id: 'h2', role: { nom: 'hall', repere: 'U1' }, repere: 'U1', inerte: false },
    { id: 'h3', role: { nom: 'hall', repere: 'U3' }, repere: 'U3', inerte: true },
    { id: 'a1', role: { nom: 'aimant', repere: 'A1' }, repere: 'A1', inerte: false },
    { id: 'a2', role: { nom: 'aimant', repere: 'A2' }, repere: 'A2', inerte: false },
    { id: 'a3', inerte: false },
  ]);
  check(JSON.stringify(pcs) === '{"hall":[{"piece":"h1","repere":"U1"}],"aimants":["a1","a2"],"ultrason":[],"fdc":[]}', 'tri des pièces : un Hall par repère, inertes écartés', JSON.stringify(pcs));
  const bts = { h1: bx(0, 0, 0), a1: bx(40, 0, 0), a2: bx(0, 18, 0) };
  const lu = M.lireCapteurs(pcs, (id) => bts[id] ?? null);
  check(JSON.stringify(lu) === '{"hall":{"U1":8},"ultrason":{},"fdc":{}}', 'Hall : l\'aimant le plus proche l\'emporte', JSON.stringify(lu));
  check(M.lireCapteurs({ ...pcs, aimants: [] }, (id) => bts[id] ?? null).hall.U1 === Infinity, 'sans aimant : écart infini (la scène pilote quand même)');
  check(JSON.stringify(M.lireCapteurs({ hall: [], aimants: ['a1'], ultrason: [], fdc: [] }, () => bx(0, 0, 0))) === '{"hall":{},"ultrason":{},"fdc":{}}', 'sans pièce Hall : rien n\'est lu');

  // ---------------------------------------------- F. télémètres (lot D7b)
  console.log('F. télémètres HC-SR04 lus dans la scène (Node)');
  const pcu = M.piecesCapteurs([
    { id: 'u1', role: { nom: 'ultrason', repere: 'U4' }, repere: 'U4', inerte: false },
    { id: 'u2', role: { nom: 'ultrason', repere: 'U4' }, repere: 'U4', inerte: false },
    { id: 'u3', role: { nom: 'ultrason', repere: 'U5' }, repere: 'U5', inerte: true },
    { id: 'u6', role: { nom: 'ultrason', repere: 'U6' }, repere: 'U6', inerte: false },
    { id: 'h1', role: { nom: 'hall', repere: 'U4' }, repere: 'U4', inerte: false },
  ]);
  check(JSON.stringify(pcu) === '{"hall":[],"aimants":[],"ultrason":[{"piece":"u1","repere":"U4"},{"piece":"u6","repere":"U6"}],"fdc":[]}', 'tri : un télémètre par repère, inertes écartés, un Hall ne double pas le repère', JSON.stringify(pcu));
  const lancers = { u1: 965, u6: null };
  const luU = M.lireCapteurs(pcu, () => null, (id) => lancers[id] ?? null);
  check(JSON.stringify(luU) === '{"hall":{},"ultrason":{"U4":96.5},"fdc":{}}', 'distance du rayon en cm ; pièce sans faisceau : non lue', JSON.stringify(luU));
  check(M.lireCapteurs(pcu, () => null, (id) => (id === 'u1' ? Infinity : null)).ultrason.U4 === Infinity, 'sans obstacle : distance infinie');
  check(JSON.stringify(M.lireCapteurs(pcu, () => null).ultrason) === '{}', 'sans lanceur : aucun télémètre lu');
  check(JSON.stringify(M.rayonLocal({ x: 0, y: 0, z: 13.6, dir: 'z' })) === '{"origine":[0,0,13.6],"direction":[0,0,1]}', 'rayon local : départ au point de l\'axe, sens +dir');
  check(JSON.stringify(M.rayonLocal({ x: 1, y: 2, z: 3 }).direction) === '[0,0,1]', 'rayon local : Z par défaut');
  check(JSON.stringify(M.rayonLocal({ x: 0, y: 0, z: 0, dir: 'y' }).direction) === '[0,1,0]', 'rayon local : axe Y');
  check(M.distanceUltrason(96.5, 2, 400) === 96.5, 'distance dans la plage : inchangée');
  check(M.distanceUltrason(1, 2, 400) === 2 && M.distanceUltrason(900, 2, 400) === 400, 'distance bornée par la plage du composant');
  check(M.distanceUltrason(Infinity, 2, 400) === 400, 'sans obstacle : borne haute');
  check(M.distanceUltrason(12.345, 400, 2) === 12.3, 'plage inversée tolérée, arrondi au mm');
  check(M.angleServoDessine({ shown: 42, angle: 180 }) === 42, 'servo : angle dessiné préféré à la consigne (A5.1)');
  check(M.angleServoDessine({ angle: '90' }) === 90 && Number.isNaN(M.angleServoDessine(null)), 'servo sans angle dessiné : la consigne, sinon rien');
  check(M.lireRole('ultrason:U4')?.role === 'ultrason' && M.lireRole('ultrason:U4')?.sorte === 'propre', 'rôle ultrason reconnu (propre)');
  // Montage pour Chrome : télémètre couché (faisceau vers +X), roulement 608
  // debout à 113,6 mm : le rayon (Y = Z = 0) touche sa bague extérieure (Ø 22)
  // à X = 102,6, soit 89 mm du départ (13,6).
  const teleBrut = (avecObstacle, nomCapteur = 'ultrason:U4') => ({
    format: 'kablix-system', version: 1,
    pieces: [
      { id: 'u', nom: nomCapteur, source: { kind: 'kompix', type: 'hcsr04' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 90, z: 0 } } },
      ...(avecObstacle ? [{ id: 'o', nom: 'obstacle', source: { kind: 'kompix', type: 'palier' }, pose: { pos: { x: 113.6, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } }] : []),
    ],
    liaisons: [],
  });
  for (const [cle, brut] of [['avec', teleBrut(true)], ['sans', teleBrut(false)]]) {
    const dt = M.lireSysteme(brut).systeme;
    check(!!dt, `montage télémètre ${cle} obstacle lu`);
    // Ancien nom `palier` lu comme `roulement` (alias de kompix-core, recette B1.6).
    if (cle === 'avec') check(dt?.pieces.find((q) => q.id === 'o')?.source.type === 'roulement', 'type `palier` lu comme `roulement` (alias)', JSON.stringify(dt?.pieces.find((q) => q.id === 'o')?.source));
    donneesTele[cle] = { doc: dt, volumes: await M.volumesDuSysteme(dt, (t) => paquets.get(t), []), problemes: [] };
  }
  check(!!paquets.get('hcsr04'), 'paquet hcsr04 présent dans la bibliothèque mécanique de Kompix Editor');
  // Montage pour Chrome : servo, aimant porté, capteur Hall fixe à 32 mm en Y.
  const hallBrut = (aimantNom, hallNom) => ({
    format: 'kablix-system', version: 1,
    pieces: [
      { id: 's', nom: 'servo:Act1', source: { kind: 'kompix', type: 'servo' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } },
      { id: 'a', nom: aimantNom, source: { kind: 'kompix', type: 'aimant' }, pose: { pos: { x: 0, y: 20, z: 30.7 }, rot: { x: 0, y: 0, z: 0 } } },
      { id: 'h', nom: hallNom, source: { kind: 'kompix', type: 'hall' }, pose: { pos: { x: 32, y: 0, z: 30.7 }, rot: { x: 0, y: 0, z: 0 } } },
    ],
    liaisons: [{ id: 'P', type: 'pivot', a: { piece: 'a', axe: 'pose' }, b: { piece: 's', axe: 'horn' }, params: { min: 0, max: 180 } }],
  });
  const dh = M.lireSysteme(hallBrut('aimant:A1', 'hall:U1')).systeme;
  check(!!dh, 'montage servo + aimant + Hall lu');
  donneesHall = { doc: dh, volumes: await M.volumesDuSysteme(dh, (t) => paquets.get(t), []), problemes: [] };

  // ---------------------------------------------- F2. fins de course (lot D7c)
  {
  console.log('F2. fins de course lus dans la scène (Node)');
  check(M.lireRole('fdc:S1')?.role === 'fdc' && M.lireRole('fdc:S1')?.sorte === 'propre', 'rôle fdc reconnu (propre)');
  const pcf = M.piecesCapteurs([
    { id: 'f1', role: { nom: 'fdc', repere: 'S1' }, repere: 'S1', inerte: false },
    { id: 'f2', role: { nom: 'fdc', repere: 'S1' }, repere: 'S1', inerte: false },
    { id: 'f3', role: { nom: 'fdc', repere: 'S3' }, repere: 'S3', inerte: true },
    { id: 'f4', role: { nom: 'fdc', repere: 'S4' }, repere: 'S4', inerte: false },
  ]);
  check(JSON.stringify(pcf.fdc) === '[{"piece":"f1","repere":"S1"},{"piece":"f4","repere":"S4"}]', 'tri : un fin de course par repère, inertes écartés', JSON.stringify(pcf.fdc));
  const luF = M.lireCapteurs(pcf, () => null, () => null, (id) => (id === 'f1' ? true : null));
  check(JSON.stringify(luF.fdc) === '{"S1":true}', 'levier touché lu ; pièce sans levier : non lue', JSON.stringify(luF.fdc));
  // Levier poussé (P29.4) : barre de 20 mm articulée en x = 0, obstacle au-dessus.
  const pave = (x0, y0, z0, x1, y1, z1) => {
    const q = (i) => [i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0];
    return [[0, 2, 1], [1, 2, 3], [4, 5, 6], [5, 7, 6], [0, 1, 4], [1, 5, 4], [2, 6, 3], [3, 6, 7], [0, 4, 2], [2, 4, 6], [1, 3, 5], [3, 7, 5]].flat().flatMap(q);
  };
  const barre = [M.convexeDe(pave(0, -2, -1, 20, 2, 0))];
  const axeB = { x: 0, y: 0, z: 0, dir: 'y' };
  const angleB = (...o) => M.angleLevier(barre, axeB, o);
  check(angleB() === 0 && angleB(pave(18, -1, 0, 19, 1, 5)) === 0 && angleB(pave(18, 3, -1, 19, 5, 5)) === 0, 'levier : rien, pièce posée dessus ou passant à côté → 0°');
  const [e1, e2] = [angleB(pave(18, -1, -0.5, 19, 1, 5)), angleB(pave(18, -1, -1, 19, 1, 5))];
  const th = (h) => Math.atan(h / 19) * 180 / Math.PI;
  check(Math.abs(e1 - th(0.5)) < 0.15 && Math.abs(e2 - th(1)) < 0.15, "levier : angle proportionnel à l'enfoncement (0,5 puis 1 mm)", `${e1.toFixed(2)} / ${e2.toFixed(2)} pour ${th(0.5).toFixed(2)} / ${th(1).toFixed(2)}`);
  check(angleB(pave(18, -1, -9, 19, 1, 5)) === M.BUTEE_LEVIER_FDC && angleB(pave(-50, -50, -50, 50, 50, 50)) === M.BUTEE_LEVIER_FDC, 'levier : enfoncé trop loin, ou noyé dans une pièce → butée');
  check(M.angleLevier(barre, { ...axeB, inverse: true }, [pave(18, -1, -5, 19, 1, -0.5)]) > 1, 'levier : axe `inverse` → pivote dans l’autre sens');
  check(!!paquets.get('fin-de-course'), 'paquet fin-de-course présent dans la bibliothèque mécanique de Kompix Editor');
  // Montage pour Chrome : fin de course seul, puis un aimant qui enfonce le
  // galet de 1,2 mm (actionné), de 0,3 mm (levier poussé, contact ouvert), 5 mm au-dessus (non) ou contre le dessous du boîtier
  // (non : seul le levier compte, pas la pièce qui porte le fin de course).
  const { Box3, Vector3 } = await import('three');
  const fdcBrut = (aimantZ) => ({
    format: 'kablix-system', version: 1,
    pieces: [
      { id: 'f', nom: 'fdc:S1', source: { kind: 'kompix', type: 'fin-de-course' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } },
      ...(aimantZ === undefined ? [] : [{ id: 'a', nom: 'obstacle', source: { kind: 'kompix', type: 'aimant' }, pose: { pos: { x: aimantZ.x, y: 0, z: aimantZ.z }, rot: { x: 0, y: 0, z: 0 } } }]),
    ],
    liaisons: [],
  });
  const charger = async (brut) => {
    const d = M.lireSysteme(brut).systeme;
    return { doc: d, volumes: await M.volumesDuSysteme(d, (t) => paquets.get(t), []), problemes: [] };
  };
  // Boîtes mesurées dans la vraie scène : levier du paquet, aimant à l'origine.
  const seul = await charger(fdcBrut(undefined));
  const scF = await M.construireScene(M.vue3D(seul));
  scF.racine.updateMatrixWorld(true);
  const sousLevier = scF.objets.filter((o) => o.userData.piece === 'f' && /^levier/i.test(o.userData.sous ?? '')).map((o) => o.userData.sous);
  check(sousLevier.length >= 2 && sousLevier.includes('levier') && sousLevier.includes('levier-galet'), 'paquet : maillages du levier et du galet repérés', JSON.stringify(sousLevier));
  // Le galet : c'est lui que la pièce mobile vient pousser.
  const bL = new Box3();
  for (const o of scF.objets) if (o.userData.piece === 'f' && o.userData.sous === 'levier-galet') bL.expandByObject(o);
  const bF = new Box3().setFromObject(scF.pieces.get('f'));
  scF.dispose();
  const avecA = await charger(fdcBrut({ x: 0, z: 0 }));
  const scA = await M.construireScene(M.vue3D(avecA));
  scA.racine.updateMatrixWorld(true);
  const bA = new Box3().setFromObject(scA.pieces.get('a'));
  scA.dispose();
  const cx = (bL.min.x + bL.max.x) / 2;
  // Aimant centré sur le galet en X, son dessous plus ou moins bas.
  const pose = (dessous) => ({ x: cx - (bA.min.x + bA.max.x) / 2, z: dessous - bA.min.z });
  donneesFdc.sur = await charger(fdcBrut(pose(bL.max.z - 1.2)));
  donneesFdc.effleure = await charger(fdcBrut(pose(bL.max.z - 0.3)));
  donneesFdc.loin = await charger(fdcBrut(pose(bL.max.z + 5)));
  // Sous le boîtier : le haut de l'aimant contre le dessous du fin de course.
  donneesFdc.dessous = await charger(fdcBrut({ x: -(bA.min.x + bA.max.x) / 2, z: bF.min.z - bA.max.z }));
  // Démonstrateur fin-de-course-3d (_exemples-meca.mjs) : came sur le palonnier.
  const JSZipF = (await import('jszip')).default;
  const zf = await JSZipF.loadAsync(readFileSync(join(ROOT, 'docs/exemples/mecanique/fin-de-course-3d/fin-de-course-3d.projix')));
  const dDemo = M.lireSysteme(JSON.parse(await zf.file('system.json').async('string'))).systeme;
  check(!!dDemo, 'démonstrateur fin-de-course-3d lu');
  if (dDemo) {
    donneesFdc.demo = { doc: dDemo, volumes: await M.volumesDuSysteme(dDemo, (t) => paquets.get(t), []), problemes: [] };
    // P30.18 : le poussoir rouge reste SOUS le levier à toutes les positions du
    // bras, et dépasse encore du boîtier. Mesuré sur les sommets des maillages
    // posés, sans passer par le calcul de la course.
    const cal = await M.calculerMontage(donneesFdc.demo);
    const idF = dDemo.pieces.find((q) => /^fdc:/.test(q.nom ?? ''))?.id;
    const sommetsDe = (sous) => {
      const o = cal.montage.objets.find((q) => q.userData.piece === idF && q.userData.sous === sous);
      const g = o.geometry.getAttribute('position');
      return Array.from({ length: g.count }, (_, i) => new Vector3().fromBufferAttribute(g, i).applyMatrix4(o.matrix));
    };
    const ecart = () => {
      // Dessous du levier : la droite qui joint le sommet le plus bas de chaque bout.
      const lv = sommetsDe('levier');
      const x0 = Math.min(...lv.map((q) => q.x)), x1 = Math.max(...lv.map((q) => q.x));
      const bas = (x) => lv.filter((q) => Math.abs(q.x - x) < 0.2).reduce((m, q) => (q.z < m.z ? q : m));
      const [a, b] = [bas(x0), bas(x1)];
      const po = sommetsDe('poussoir');
      return { jeu: Math.min(...po.map((q) => a.z + (b.z - a.z) * (q.x - a.x) / (b.x - a.x) - q.z)), haut: Math.max(...po.map((q) => q.z)) };
    };
    const poussoirs = [{ a: 'ouverture', ...ecart() }];
    for (let a = 60; a <= 120; a += 5) {
      cal.avancer({ servos: { Act1: a }, moteurs: {} }, 0.02);
      cal.lire(true);
      poussoirs.push({ a, ...ecart() });
    }
    const texteP = poussoirs.map((q) => `${q.a} : jeu ${q.jeu.toFixed(2)}, haut ${q.haut.toFixed(2)}`).join(' ; ');
    check(poussoirs.every((q) => q.jeu > -0.03), 'poussoir du fin de course : ne traverse jamais le levier', texteP);
    check(poussoirs.every((q) => q.jeu < 0.03), 'poussoir du fin de course : reste au contact du levier', texteP);
    const hauts = poussoirs.map((q) => q.haut);
    check(Math.min(...hauts) > 10 && hauts[0] - Math.min(...hauts) > 0.4 && Math.abs(hauts[0] - hauts.at(-1)) < 1e-6,
      'poussoir du fin de course : s\'enfonce, dépasse encore du boîtier, puis revient', texteP);
    cal.dispose();
    // Recette A10.6b : le BRAS lui-même pousse le galet, pas seulement la came.
    donneesFdc.demoSansCame = { ...donneesFdc.demo, doc: { ...dDemo, pieces: dDemo.pieces.filter((q) => q.id !== 'came'), liaisons: [] } };
  }
  }

  // ---------------------------------------------- G. montage importé d'un STEP (D8c)
  // Démonstrateur robot-step (fabriqué par _exemple-step.mjs avec le vrai
  // `stepToSystem`) : pièces `fichier` en coordonnées globales, pose nulle.
  // Elles doivent rester où le STEP les met, pas s'empiler à l'origine.
  // N'utilise aucun paquet de Kompix Editor ; placé ici pour réutiliser M.
  {
  console.log('G. montage importé d\'un STEP (Node)');
  const JSZip = (await import('jszip')).default;
  const zs = await JSZip.loadAsync(readFileSync(join(ROOT, 'docs/exemples/mecanique/robot-step/robot-step.projix')));
  const brutStep = JSON.parse(await zs.file('system.json').async('string'));
  const fichiersStep = [];
  for (const [chemin, f] of Object.entries(zs.files)) {
    if (!f.dir && chemin.startsWith('system/')) fichiersStep.push({ path: chemin.slice(7), data: await f.async('uint8array') });
  }
  /** Boîte d'un STL binaire, lue dans ses octets. */
  const boiteStl = (o) => {
    const dv = new DataView(o.buffer, o.byteOffset, o.byteLength);
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let t = 0, n = dv.getUint32(80, true); t < n; t++) {
      for (let s = 0; s < 3; s++) for (let k = 0; k < 3; k++) {
        const v = dv.getFloat32(84 + t * 50 + 12 + s * 12 + k * 4, true);
        min[k] = Math.min(min[k], v);
        max[k] = Math.max(max[k], v);
      }
    }
    return { min, max };
  };
  const ds = M.lireSysteme(brutStep).systeme;
  check(!!ds && ds.pieces.length === 5 && ds.pieces.every((q) => q.source.kind === 'fichier'), 'STEP : 5 pièces fichier lues', ds?.pieces.length);
  const vs = await M.volumesDuSysteme(ds, () => undefined, fichiersStep);
  const vueS = M.vue3D({ doc: ds, volumes: vs, problemes: [] });
  check(vueS.pieces.every((q) => q.defauts.length === 0), 'STEP : aucune pièce en défaut', JSON.stringify(vueS.pieces.filter((q) => q.defauts.length).map((q) => [q.id, q.defauts])));
  const roles = vueS.pieces.filter((q) => q.role).map((q) => `${q.role.nom}:${q.repere}`).sort().join(',');
  check(roles === 'aimant:A1,hall:U3,servo:S1', 'STEP : rôles lus dans les noms du STEP', roles);
  const scS = await M.construireScene(vueS);
  scS.racine.updateMatrixWorld(true);
  const Box3 = (await import('three')).Box3;
  let places = 0;
  const centres = new Set();
  for (const q of ds.pieces) {
    const attendu = boiteStl(fichiersStep.find((f) => f.path === q.source.path).data);
    const b = new Box3().setFromObject(scS.pieces.get(q.id));
    const egal = [0, 1, 2].every((k) => near(b.min.getComponent(k), attendu.min[k], 1e-3) && near(b.max.getComponent(k), attendu.max[k], 1e-3));
    if (egal) places++;
    else console.log(`    ${q.id} : vue ${b.min.toArray().map((x) => x.toFixed(2))} → ${b.max.toArray().map((x) => x.toFixed(2))}, STL ${attendu.min.map((x) => x.toFixed(2))} → ${attendu.max.map((x) => x.toFixed(2))}`);
    centres.add(b.getCenter(b.min.clone()).toArray().map((x) => x.toFixed(1)).join());
  }
  check(places === 5, 'STEP : chaque pièce à sa place du STEP (boîte de la vue = boîte du STL)', `${places}/5`);
  check(centres.size === 5, 'STEP : pièces séparées, pas empilées à l\'origine', [...centres].join(' | '));
  const boiteDe = (id) => { const b = new Box3().setFromObject(scS.pieces.get(id)); return { min: b.min.toArray(), max: b.max.toArray() }; };
  const ecartHall = M.ecartBoites(boiteDe('hall-u3'), boiteDe('aimant-a1'));
  check(Number.isFinite(ecartHall) && ecartHall > 0, 'STEP : le capteur U3 mesure l\'aimant A1 dans la scène', ecartHall);
  // 17 mm : la recette (A7.2) et le programme le disent — « rien » au seuil
  // de 10 mm par défaut, « AIMANT » dès 20 mm (borne du réglage : 25 mm).
  check(near(ecartHall, 17, 1e-3), 'STEP : écart aimant/capteur de 17 mm (entre le seuil par défaut et la borne du réglage)', ecartHall);
  scS.dispose();
  // Couleur de l'import (`extra.couleur`) : appliquée ; mal écrite : ignorée.
  const brutC = structuredClone(brutStep);
  brutC.pieces[0].extra = { couleur: '#FF0000' };
  brutC.pieces[1].extra = { couleur: 'rouge' };
  const dc = M.lireSysteme(brutC).systeme;
  check(dc.pieces[0].couleur === '#ff0000' && dc.pieces[1].couleur === undefined, 'couleur : #rrggbb lue, texte libre ignoré', JSON.stringify(dc.pieces.slice(0, 2).map((q) => q.couleur)));
  const scC = await M.construireScene(M.vue3D({ doc: dc, volumes: await M.volumesDuSysteme(dc, () => undefined, fichiersStep), problemes: [] }));
  const coul = (id) => scC.objets.find((o) => o.userData.piece === id).material.color.getHexString();
  check(coul(dc.pieces[0].id) === 'ff0000' && coul(dc.pieces[1].id) === 'b0b0b0', 'couleur : rouge sur la pièce colorée, gris par défaut ailleurs', `${coul(dc.pieces[0].id)} / ${coul(dc.pieces[1].id)}`);
  scC.dispose();
  }
} else {
  console.log('B. ⚠ dépôt de Kompix Editor absent : scène sautée');
}

// ------------------------------------------------ C. Chrome, vraie souris
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find((c) => c && existsSync(c));
if (!donnees) {
  console.log('C. ⚠ pas de données (étage B sauté) : Chrome sauté');
} else if (!chrome) {
  console.log('C. ⚠ Chrome introuvable : étage sauté');
} else {
  console.log('C. Chrome headless, gestes réels');
  const CACHE = join(ROOT, 'node_modules', '.cache-vue3d');
  mkdirSync(CACHE, { recursive: true });
  const b = await esbuild.build({
    entryPoints: [join(ROOT, 'src/webview/vue3d.mts')], bundle: true, format: 'iife', write: false,
    platform: 'browser', logLevel: 'error',
  });
  // Servo de la feuille + lecture de son angle par la simulation (recette A5.1).
  const bServo = await esbuild.build({
    stdin: {
      contents: `import './src/webview/composants/servo-element.mts';\n` +
        `import { angleServoDessine } from './src/webview/mecanique/capteurs.mts';\n` +
        `window.angleServoDessine = angleServoDessine;\n`,
      resolveDir: ROOT, loader: 'ts',
    },
    bundle: true, format: 'iife', write: false, platform: 'browser', logLevel: 'error',
    loader: { '.svg': 'text', '.webp': 'dataurl' },
  });
  const css = readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8');
  const textes = { role: 'rôle', repere: 'repère', mecanique: 'pièce mécanique', sansWebgl: 'sans WebGL', butee: 'En butée', sansSource: 'Non piloté', sansDefaut: 'Simulation sans défaut', defauts: { 'ref-absente': 'Repère absent' } };
  writeFileSync(join(CACHE, 'p.html'),
    `<!doctype html><meta charset=utf8><style>${css}</style><body style="margin:0">` +
    `<div id="vue3d" class="vue3d" style="left:0;top:0;width:800px;height:600px"><div class="vue3d__head">3D</div>` +
    `<div id="vue3d-scene" class="vue3d__scene"></div></div>` +
    `<script>${b.outputFiles[0].text}</script>` +
    `<script>${bServo.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script>` +
    `<script>window.donnees = ${JSON.stringify(donnees).replace(/</g, '\\u003c')};` +
    `KablixVue3D.ouvrir(document.getElementById('vue3d-scene'), window.donnees, ${JSON.stringify(textes)}, { choisir: (r) => (window.choisis ??= []).push(r) })` +
    `.then((v) => { window.vue = v; window.pret = true; }, (e) => { window.erreur = String(e && e.stack || e); });</script></body>`);

  const profil = join(CACHE, 'profil');
  rmSync(profil, { recursive: true, force: true });
  // Port 0 : Chrome choisit un port libre et l'écrit dans DevToolsActivePort
  // (les bancs tournent en parallèle, un port fixe se disputerait).
  const proc = spawn(chrome, ['--headless=new', '--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--remote-debugging-port=0', `--user-data-dir=${profil}`, '--window-size=900,700',
    `file:///${join(CACHE, 'p.html').replace(/\\/g, '/')}`], { stdio: 'ignore' });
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
    const cible = liste.find((c) => c.type === 'page');
    ws = new WebSocket(cible.webSocketDebuggerUrl);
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
      if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
      return r.result?.result?.value;
    };
    for (let i = 0; i < 80 && !(await ev('window.pret === true || !!window.erreur')); i++) await attendre(250);
    const err = await ev('window.erreur || ""');
    check(!err && (await ev('window.pret === true')), 'la vue s\'ouvre', err || 'délai dépassé');
    if (await ev('window.pret === true')) {
      check(await ev('!!document.querySelector(".vue3d__canvas")'), 'un canvas WebGL est posé (pas le message sans WebGL)');
      const etat = async () => JSON.parse(await ev('JSON.stringify(window.vue.etat())'));
      const e0 = await etat();
      check(e0.pieces === 7 && e0.enDefaut.sort().join(',') === 'mg,sol,x', 'état : 7 pièces, 3 en défaut', JSON.stringify(e0));
      const bouge = async (x, y, buttons = 0) => cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, buttons, button: buttons ? 'left' : 'none' });

      // Survol : chercher un point de la roue gauche, puis y mener la VRAIE souris.
      // Point du MILIEU de la zone de mg (le premier trouvé serait un bord).
      const pt = JSON.parse(await ev(`(() => { const r = document.querySelector('.vue3d__canvas').getBoundingClientRect();
        const pts = [];
        for (let y = Math.ceil(r.top) + 5; y < r.bottom; y += 4) for (let x = Math.ceil(r.left) + 5; x < r.right; x += 4)
          if (window.vue.pieceSous(x, y) === 'mg') pts.push({ x, y });
        return pts.length ? JSON.stringify(pts[Math.floor(pts.length / 2)]) : 'null'; })()`));
      check(!!pt, 'la pièce mg est visible à l\'écran');
      if (pt) {
        await bouge(pt.x - 3, pt.y - 3);
        await bouge(pt.x, pt.y);
        await attendre(150);
        const bulle = JSON.parse(await ev(`(() => { const b = document.querySelector('.vue3d__bulle');
          return JSON.stringify({ visible: !b.hidden && getComputedStyle(b).display !== 'none', piece: b.dataset.piece, texte: b.innerText }); })()`));
        check(bulle.visible && bulle.piece === 'mg', 'survol réel : la bulle de mg s\'ouvre', JSON.stringify(bulle));
        check(/Repère absent/.test(bulle.texte), 'la bulle montre le défaut', bulle.texte);
        await bouge(5, 300); // hors de toute pièce
        await bouge(3, 300);
        await attendre(100);
        check(await ev('document.querySelector(".vue3d__bulle").hidden'), 'hors des pièces : la bulle se ferme');
      }

      // Clic sur une pièce reliée à un composant (recette A10.9) : son repère est
      // rendu ; un glisser parti de la même pièce, même revenu au départ, non.
      const cible3d = JSON.parse(await ev(`(() => { const r = document.querySelector('.vue3d__canvas').getBoundingClientRect();
        const reperes = new Map(window.donnees.doc.pieces.filter((p) => p.ref).map((p) => [p.id, p.ref]));
        const pts = new Map();
        for (let y = Math.ceil(r.top) + 5; y < r.bottom; y += 4) for (let x = Math.ceil(r.left) + 5; x < r.right; x += 4) {
          const id = window.vue.pieceSous(x, y);
          if (!reperes.has(id) || document.elementFromPoint(x, y)?.className !== 'vue3d__canvas') continue;
          if (!pts.has(id)) pts.set(id, []);
          pts.get(id).push({ x, y, ref: reperes.get(id) });
        }
        const zone = [...pts.values()].sort((a, b) => b.length - a.length)[0];
        return JSON.stringify(zone ? zone[Math.floor(zone.length / 2)] : null); })()`));
      check(!!cible3d, 'une pièce reliée à un composant est visible');
      if (cible3d) {
        const { x, y, ref } = cible3d;
        const bouton = (type, buttons) => cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, clickCount: 1 });
        const choisis = () => ev('JSON.stringify(window.choisis ?? [])');
        await bouge(x, y);
        await bouton('mousePressed', 1);
        await bouge(x + 30, y, 1);
        await bouge(x, y, 1);
        await bouton('mouseReleased', 0);
        await attendre(100);
        check((await choisis()) === '[]', 'glisser depuis une pièce : aucun composant choisi', await choisis());
        await bouton('mousePressed', 1);
        await bouton('mouseReleased', 0);
        await attendre(100);
        check((await choisis()) === JSON.stringify([ref]), 'clic réel sur une pièce : le repère de son composant est rendu', `${await choisis()} au lieu de ${ref}`);
      }

      // Orbite : glisser réel du bouton gauche.
      await bouge(400, 350);
      await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: 400, y: 350, button: 'left', buttons: 1, clickCount: 1 });
      for (let k = 1; k <= 10; k++) await bouge(400 + k * 15, 350, 1);
      await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 550, y: 350, button: 'left', buttons: 0, clickCount: 1 });
      await attendre(150);
      const e1 = await etat();
      const d = Math.hypot(e1.camera[0] - e0.camera[0], e1.camera[1] - e0.camera[1], e1.camera[2] - e0.camera[2]);
      const r0 = Math.hypot(...e0.camera.map((c, i) => c - e0.cible[i]));
      const r1 = Math.hypot(...e1.camera.map((c, i) => c - e1.cible[i]));
      check(d > r0 * 0.1, 'glisser réel : la caméra tourne', `déplacement ${d.toFixed(1)} pour un recul de ${r0.toFixed(1)}`);
      check(near(r0, r1, r0 * 1e-3) && near(e0.cible[0], e1.cible[0]) && near(e0.cible[1], e1.cible[1]), 'orbite : même recul, même cible', `${r0} / ${r1}`);
      check(near(Math.atan2(e1.camera[2] - e1.cible[2], 1), Math.atan2(e0.camera[2] - e0.cible[2], 1), 1e-3), 'glisser horizontal : la hauteur de la caméra ne change pas (Z en haut)');

      // Tour complet au glisser vertical (Kompix Editor v2026.10.0.131) : une
      // demi-hauteur de vue = demi-tour, la caméra passe SOUS la cible (OrbitControls
      // butait au pôle) ; une seconde demi-hauteur ramène au point de départ.
      const hVue = await ev('document.querySelector("#vue3d-scene canvas").clientHeight');
      const demiTour = async () => {
        await bouge(400, 150);
        await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: 400, y: 150, button: 'left', buttons: 1, clickCount: 1 });
        for (let k = 1; k <= 20; k++) await bouge(400, 150 + (k * hVue) / 40, 1);
        await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 400, y: 150 + hVue / 2, button: 'left', buttons: 0, clickCount: 1 });
        await attendre(150);
        return etat();
      };
      const eDemi = await demiTour();
      check(eDemi.camera[2] < eDemi.cible[2] - r1 * 0.2, 'glisser vertical d\'une demi-hauteur : la caméra passe sous la cible (pas de butée au pôle)',
        `z caméra ${eDemi.camera[2].toFixed(1)}, z cible ${eDemi.cible[2].toFixed(1)}`);
      const eTour = await demiTour();
      const ecartTour = Math.hypot(...eTour.camera.map((c, i) => c - e1.camera[i]));
      check(ecartTour < r1 * 0.02, 'glisser vertical d\'une hauteur entière : tour complet, retour au point de départ', `écart ${ecartTour.toFixed(2)} pour un recul de ${r1.toFixed(1)}`);

      // Molette : rapproche.
      await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 400, y: 350, deltaX: 0, deltaY: -300 });
      await attendre(150);
      const e2 = await etat();
      const r2 = Math.hypot(...e2.camera.map((c, i) => c - e2.cible[i]));
      check(r2 < r1 * 0.95, 'molette réelle : la caméra se rapproche', `${r1.toFixed(1)} → ${r2.toFixed(1)}`);

      // Scène reconstruite après un déplacement sur la feuille (point 1 de Frank,
      // 23/12/2026) : le point de vue repris tel quel, pas le cadrage d'ensemble.
      {
        const r = JSON.parse(await ev(`(async () => { const c = window.vue.cadrage(); const d = document.createElement('div');
          d.style.cssText = 'position:absolute;left:0;top:0;width:400px;height:300px'; document.body.append(d);
          const v = await KablixVue3D.ouvrir(d, window.donnees, ${JSON.stringify(textes)}, { cadrage: c });
          const e = v.etat(); const sans = await KablixVue3D.ouvrir(d, window.donnees, ${JSON.stringify(textes)});
          const f = sans.etat(); v.fermer(); sans.fermer(); d.remove(); return JSON.stringify({ c, e, f }); })()`));
        const ecart = (a, b) => Math.hypot(...a.map((x, i) => x - b[i]));
        check(ecart(r.e.camera, r.c.camera) < 1e-6 && ecart(r.e.cible, r.c.cible) < 1e-6,
          'vue reconstruite avec son cadrage : même caméra, même cible', JSON.stringify(r));
        check(ecart(r.f.camera, r.c.camera) > 1, 'contre-épreuve : sans cadrage, la vue rouvre au cadrage d’ensemble', JSON.stringify(r.f));
      }

      // H. cube de navigation (copie de Kompix Editor), VRAIE souris.
      const clic = async (x, y) => {
        await bouge(x - 2, y - 2);
        await bouge(x, y);
        await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1 });
        await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1 });
      };
      const centreDe = async (sel) => JSON.parse(await ev(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect();
        return JSON.stringify({ x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }); })()`));
      const visee = (e) => { // direction caméra → cible, unitaire
        const v = e.cible.map((c, i) => c - e.camera[i]);
        const n = Math.hypot(...v);
        return v.map((c) => c / n);
      };
      const angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) * 180 / Math.PI;
      const finAnim = async () => {
        for (let i = 0; i < 40 && (await ev('window.vue.cube().animating()')); i++) await attendre(50);
        await attendre(50);
      };
      const cubeVu = JSON.parse(await ev(`(() => { const n = document.querySelector('#vue3d-scene .navcube');
        const s = document.getElementById('vue3d-scene').getBoundingClientRect();
        if (!n || n.hidden) return 'null';
        const r = n.getBoundingClientRect();
        return JSON.stringify({ droite: s.right - r.right, haut: r.top - s.top }); })()`));
      check(!!cubeVu && cubeVu.droite >= 0 && cubeVu.droite < 20 && cubeVu.haut >= 0 && cubeVu.haut < 20, 'cube : affiché en haut à droite de la scène', JSON.stringify(cubeVu));
      if (cubeVu) {
        // Clic sur la face HAUT : vue de dessus (caméra au-dessus de la cible).
        const haut = JSON.parse(await ev('JSON.stringify(window.vue.cube().locate([0, 0, 1]))'));
        check(!!haut, 'cube : face HAUT visible en vue trois quarts');
        if (haut) {
          await clic(haut.x, haut.y);
          await finAnim();
          const eh = await etat();
          check(angle(visee(eh), [0, 0, -1]) < 0.5, 'clic réel sur HAUT : la caméra regarde vers −Z', visee(eh).map((c) => c.toFixed(4)).join(', '));
          check(near(Math.hypot(...eh.camera.map((c, i) => c - eh.cible[i])), r2, r2 * 1e-3), 'vue de dessus : même recul');
          // Glisser de 10 px dans la scène juste après : rotation douce, aucun saut.
          await bouge(400, 350);
          await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: 400, y: 350, button: 'left', buttons: 1, clickCount: 1 });
          for (let k = 1; k <= 5; k++) await bouge(400 + k * 2, 350, 1);
          await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 410, y: 350, button: 'left', buttons: 0, clickCount: 1 });
          await attendre(100);
          const eg = await etat();
          const a = angle(visee(eh), visee(eg));
          check(a < 15, 'après la vue de dessus, un glisser de 10 px ne fait pas sauter la vue', `${a.toFixed(2)}°`);
        }
        // Flèche « pivoter à droite » : 90° nets.
        const ea = await etat();
        await clic(...Object.values(await centreDe('[data-navcube="right"]')));
        await finAnim();
        const eb = await etat();
        check(Math.abs(angle(visee(ea), visee(eb)) - 90) < 0.5, 'flèche droite : la vue pivote de 90°', `${angle(visee(ea), visee(eb)).toFixed(2)}°`);
        // Disposition FreeCAD (Frank, 04/12) : bloc de 132 px, plus de menu,
        // bouton cible, « Tourner » et non plus « Rouler ».
        const dispo = JSON.parse(await ev(`(() => { const n = document.querySelector('#vue3d-scene .navcube'); const r = n.getBoundingClientRect();
          const t = (k) => n.querySelector('[data-navcube="' + k + '"]')?.querySelector('title')?.textContent ?? n.querySelector('[data-navcube="' + k + '"]')?.getAttribute('title') ?? '';
          return JSON.stringify({ l: Math.round(r.width), h: Math.round(r.height), menu: !!n.querySelector('[data-navcube="menu"], [data-navcube="menu-list"]'),
            fit: !!n.querySelector('[data-navcube="fit"]'), rl: t('rollLeft'), rr: t('rollRight') }); })()`));
        check(dispo.l === 132 && dispo.h === 132, 'cube : bloc de 132 px comme FreeCAD', JSON.stringify(dispo));
        check(!dispo.menu && dispo.fit, 'cube : plus de menu, un bouton cible', JSON.stringify(dispo));
        check(/^Rotate counterclockwise$/.test(dispo.rl) && /^Rotate clockwise$/.test(dispo.rr), 'flèches courbes : « Rotate », plus « Roll »', JSON.stringify(dispo));
        // Flèche courbe horaire, VRAIE souris : même visée, l'image tourne d'un quart
        // de tour dans le sens horaire (point (dx, dy) → (−dy, dx), y vers le bas).
        const cvs = await centreDe('[data-navcube="cube"]');
        const zones = [];
        for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) if (x || y || z) zones.push([x, y, z]);
        const reperes = async () => JSON.parse(await ev(`JSON.stringify(${JSON.stringify(zones)}.map((c) => window.vue.cube().locate(c)))`));
        const avantRoulis = await reperes();
        const er0 = await etat();
        await clic(...Object.values(await centreDe('[data-navcube="rollRight"]')));
        await finAnim();
        const er1 = await etat();
        const apresRoulis = await reperes();
        check(angle(visee(er0), visee(er1)) < 0.5, 'flèche courbe horaire : la visée ne change pas', `${angle(visee(er0), visee(er1)).toFixed(2)}°`);
        let ecartMax = -1;
        zones.forEach((_, k) => {
          const a = avantRoulis[k], b = apresRoulis[k];
          if (!a || !b || Math.hypot(a.x - cvs.x, a.y - cvs.y) < 15) return;
          const dx = a.x - cvs.x, dy = a.y - cvs.y;
          ecartMax = Math.max(ecartMax, Math.hypot(b.x - (cvs.x - dy), b.y - (cvs.y + dx)));
        });
        check(ecartMax >= 0 && ecartMax < 4, 'flèche courbe horaire : l\'image tourne de 90° dans le sens horaire', `écart ${ecartMax.toFixed(1)} px`);
        // Bouton cible : vue d'ensemble, en perspective.
        await clic(...Object.values(await centreDe('[data-navcube="fit"]')));
        await attendre(100);
        const efp = await etat();
        check(efp.camera.every((c, i) => near(c, e0.camera[i], 1e-3)) && efp.projection === 'perspective', 'clic réel sur la cible : cadrage d\'ouverture', JSON.stringify(efp.camera));
        // L'orthographique n'a plus de bouton : l'API la garde, le survol doit suivre.
        await ev('window.vue.cube().setProjection("orthographic")');
        await attendre(100);
        check((await etat()).projection === 'orthographic', 'API : bascule en orthographique');
        await clic(...Object.values(await centreDe('[data-navcube="fit"]')));
        await attendre(100);
        const ef = await etat();
        check(ef.camera.every((c, i) => near(c, e0.camera[i], 1e-3)) && ef.projection === 'orthographic', 'vue d\'ensemble : cadrage d\'ouverture, toujours en orthographique', JSON.stringify(ef.camera));
        const vu = await ev(`(() => { const r = document.querySelector('.vue3d__canvas').getBoundingClientRect();
          for (let y = r.top + 5; y < r.bottom; y += 6) for (let x = r.left + 5; x < r.right; x += 6) if (window.vue.pieceSous(x, y)) return true;
          return false; })()`);
        check(vu, 'orthographique : le survol trouve encore les pièces');
        // Glisser sur le cube : sans effet sur la caméra.
        const cc = await centreDe('[data-navcube="cube"]');
        await bouge(cc.x, cc.y);
        await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: cc.x, y: cc.y, button: 'left', buttons: 1, clickCount: 1 });
        for (let k = 1; k <= 5; k++) await bouge(cc.x - k * 6, cc.y, 1);
        await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: cc.x - 30, y: cc.y, button: 'left', buttons: 0, clickCount: 1 });
        await attendre(100);
        const ec = await etat();
        check(ec.camera.every((c, i) => near(c, ef.camera[i], 1e-6)), 'glisser sur le cube : la caméra ne bouge pas');
        await ev('window.vue.cube().setProjection("perspective")');
        await attendre(100);
        const ep = await etat();
        check(ep.projection === 'perspective' && near(Math.hypot(...ep.camera.map((c, i) => c - ep.cible[i])), r0, r0 * 1e-3), 'retour en perspective : même taille apparente (recul d\'ouverture)');
      }

      // D. pilotage dans Chrome : la roue droite suit M2, le robot tourne.
      const p0 = JSON.parse(await ev('JSON.stringify(window.vue.pose("chassis"))'));
      for (let k = 0; k < 5; k++) await ev('window.vue.simuler({ servos: {}, moteurs: { M2: 1 } }, 0.1)');
      const p1 = JSON.parse(await ev('JSON.stringify(window.vue.pose("chassis"))'));
      check(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 10, 'simuler : le châssis roule dans la vue', `${p0} → ${p1}`);
      await ev('window.vue.simuler({ servos: {}, moteurs: {} }, 0.1)');
      const lg = JSON.parse(await ev('JSON.stringify(window.vue.lignesEtat())'));
      check(lg.some((l) => /Pd/.test(l)) && await ev('!document.querySelector(".vue3d__etat").hidden'), 'moteur absent : l\'encart d\'état le dit', JSON.stringify(lg));
      await ev('window.vue.arreter()');
      const p2 = JSON.parse(await ev('JSON.stringify(window.vue.pose("chassis"))'));
      check(near(p2[0], p0[0]) && near(p2[1], p0[1]) && near(p2[2], p0[2]), 'arreter : retour à la pose du document', `${p2}`);
      // Ce robot a une pièce en rouge : l'encart garde son défaut, sans les constats de la simulation.
      const la = JSON.parse(await ev('JSON.stringify(window.vue.lignesEtat())'));
      check(la.length > 0 && la.every((l) => l.startsWith('⚠')) && la.length < lg.length, 'arreter : l\'encart ne garde que les défauts du montage', JSON.stringify([lg, la]));

      await ev('window.vue.fermer()');
      check(await ev('document.getElementById("vue3d-scene").childElementCount === 0'), 'fermer vide la scène');

      // E. capteur Hall dans la vraie scène : l'aimant tourne avec le palonnier.
      if (donneesHall) {
        await ev(`KablixVue3D.ouvrir(document.getElementById('vue3d-scene'), ${JSON.stringify(donneesHall).replace(/</g, '\u003c')}, ${JSON.stringify(textes)}).then((v) => { window.vue = v; })`, true);
        const lit = async (angle) => JSON.parse(await ev(`JSON.stringify(window.vue.simuler({ servos: { Act1: ${angle} }, moteurs: {} }, 0.02).hall.U1 ?? null)`));
        const loin = await lit(0);
        const pres = await lit(90);
        check(typeof loin === 'number' && loin > 10, 'servo à 0° : aimant hors de portée du Hall (> 10 mm)', String(loin));
        check(typeof pres === 'number' && pres <= 10, 'servo à 90° : aimant devant le Hall (≤ 10 mm)', String(pres));
        // Recette A5.3 : montage sain en simulation → encart visible, « sans défaut », cadre vert.
        const encart = JSON.parse(await ev(`JSON.stringify((() => { const e = document.querySelector('.vue3d__etat'); return { vu: !e.hidden && e.getBoundingClientRect().height > 0, texte: e.textContent, sain: e.classList.contains('vue3d__etat--sain'), lignes: window.vue.lignesEtat() }; })())`));
        check(encart.vu && encart.texte === 'Simulation sans défaut' && encart.sain && encart.lignes.length === 0, 'montage sain en simulation : encart « sans défaut » affiché', JSON.stringify(encart));
        // Recette A5.1 : le palonnier (sous-pièces `palonnier*` du paquet) tourne
        // avec le servo autour de l'axe `horn`, et revient à l'arrêt.
        const pal = async () => JSON.parse(await ev('JSON.stringify(window.vue.palonnier("s"))'));
        const p90 = await pal();
        await lit(0);
        const p0 = await pal();
        const cap = (p) => Math.atan2(p[1], p[0]) * 180 / Math.PI;
        check(Array.isArray(p0) && Array.isArray(p90), 'palonnier du servo repéré dans la scène', JSON.stringify([p0, p90]));
        if (Array.isArray(p0) && Array.isArray(p90)) {
          // Sens horaire vu de dessus (axe `horn` inversé) : le cap DIMINUE de 90°.
          const d = ((cap(p0) - cap(p90)) % 360 + 360) % 360;
          check(Math.abs(d - 90) < 0.5 && near(p0[2], p90[2], 1e-6), 'servo à 90° : le palonnier a tourné d\'un quart de tour en sens horaire autour de horn', `${d.toFixed(2)}°`);
          await lit(90);
          await ev('window.vue.arreter()');
          const pa = await pal();
          check(pa.every((c, i) => near(c, p0[i], 1e-6)), 'arreter : palonnier revenu à la pose du document', JSON.stringify(pa));
          check(await ev('document.querySelector(".vue3d__etat").hidden'), 'arreter (montage sain) : encart masqué');
        }
        await ev('window.vue.fermer()');

        // Recette A5.1 : servo de la bibliothèque plus ancien que celui du projet.
        // Le cadre rouge ne doit jamais côtoyer « sans défaut » : l'encart dit la
        // cause et la pièce, dès l'ouverture, pendant et après la simulation.
        const vieux = structuredClone(donneesHall);
        const ps = vieux.doc.pieces.find((q) => q.id === 's');
        ps.source.version = '2099.1.0';
        await ev(`KablixVue3D.ouvrir(document.getElementById('vue3d-scene'), ${JSON.stringify(vieux).replace(/</g, '\u003c')}, ${JSON.stringify({ ...textes, defauts: { ...textes.defauts, 'paquet-ancien': 'Paquet trop ancien' } })}).then((v) => { window.vue = v; })`, true);
        const lu = async () => JSON.parse(await ev(`JSON.stringify((() => { const e = document.querySelector('.vue3d__etat'); return { vu: !e.hidden && e.getBoundingClientRect().height > 0, texte: e.textContent, sain: e.classList.contains('vue3d__etat--sain') }; })())`));
        const bon = (e) => e.vu && !e.sain && e.texte === `⚠ Paquet trop ancien (${ps.nom ?? ps.id})`;
        const avant = await lu();
        check(bon(avant), 'paquet ancien : l\'encart le dit dès l\'ouverture', JSON.stringify(avant));
        await lit(90);
        const pendant = await lu();
        check(bon(pendant), 'paquet ancien : l\'encart le dit en simulation, pas « sans défaut »', JSON.stringify(pendant));
        await ev('window.vue.arreter()');
        const apres = await lu();
        check(bon(apres), 'paquet ancien : l\'encart reste après l\'arrêt', JSON.stringify(apres));
        await ev('window.vue.fermer()');
      }

      // F. télémètre dans la vraie scène : rayon jusqu'au roulement, ou rien.
      for (const cle of ['avec', 'sans']) {
        if (!donneesTele[cle]) continue;
        await ev(`KablixVue3D.ouvrir(document.getElementById('vue3d-scene'), ${JSON.stringify(donneesTele[cle]).replace(/</g, '<')}, ${JSON.stringify(textes)}).then((v) => { window.vue = v; })`, true);
        const d = await ev('String(window.vue.simuler({ servos: {}, moteurs: {} }, 0.02).ultrason.U4)');
        if (cle === 'avec') check(Math.abs(Number(d) - 8.9) < 0.1, 'télémètre : 8,9 cm jusqu\'au roulement', d);
        else check(d === 'Infinity', 'télémètre sans obstacle : distance infinie', d);
        await ev('window.vue.fermer()');
      }

      // F2. fin de course dans la vraie scène : aimant sur le levier, ou pas.
      const libelles = { sur: 'enfonce le galet de 1,2 mm : actionné', effleure: 'enfonce le galet de 0,3 mm : pas encore actionné', loin: '5 mm au-dessus du galet : non actionné', dessous: 'contre le dessous du boîtier : non actionné' };
      for (const [cle, attendu, mini, maxi] of [['sur', true, 3, 5], ['effleure', false, 0.3, 2], ['loin', false, 0, 0], ['dessous', false, 0, 0]]) {
        if (!donneesFdc[cle]) continue;
        await ev(`KablixVue3D.ouvrir(document.getElementById('vue3d-scene'), ${JSON.stringify(donneesFdc[cle]).replace(/</g, '<')}, ${JSON.stringify(textes)}).then((v) => { window.vue = v; })`, true);
        const t = await ev('String(window.vue.simuler({ servos: {}, moteurs: {} }, 0.02).fdc.S1)');
        check(t === String(attendu), `fin de course, aimant ${libelles[cle]}`, t);
        // Recettes A10.7b et A10.7d : le levier est poussé d'autant, et la
        // 2e image rend la même chose (pas de battement).
        const lv = JSON.parse(await ev('JSON.stringify(window.vue.levier("f"))'));
        const t2 = await ev('String(window.vue.simuler({ servos: {}, moteurs: {} }, 0.02).fdc.S1)');
        check(lv && lv.angle >= mini && lv.angle <= maxi && t2 === t, `levier entre ${mini} et ${maxi}°, contact stable à l'image suivante`, JSON.stringify({ lv, t2 }));
        galetsFdc[cle] = lv?.galet;
        await ev('window.vue.fermer()');
      }
      const descente = (c) => (galetsFdc.loin?.[2] ?? NaN) - (galetsFdc[c]?.[2] ?? NaN);
      check(Math.abs(descente('sur') - 1.2) < 0.1 && Math.abs(descente('effleure') - 0.3) < 0.1,
        "le galet descend juste de ce dont l'aimant l'enfonce (1,2 et 0,3 mm)", `${descente('sur').toFixed(2)} / ${descente('effleure').toFixed(2)}`);
      // Démonstrateur : la came ne pousse le galet qu'à 90°.
      if (donneesFdc.demo) {
        await ev(`KablixVue3D.ouvrir(document.getElementById('vue3d-scene'), ${JSON.stringify(donneesFdc.demo).replace(/</g, '<')}, ${JSON.stringify(textes)}).then((v) => { window.vue = v; })`, true);
        const idFdc = donneesFdc.demo.doc.pieces.find((p) => /^fdc:/.test(p.nom ?? ''))?.id;
        const lu = async (a) => ev(`(() => { const s = String(window.vue.simuler({ servos: { Act1: ${a} }, moteurs: {} }, 0.02).fdc.S1);
          return s + '/' + (window.vue.levier(${JSON.stringify(idFdc)})?.angle?.toFixed(2) ?? 'sans levier'); })()`);
        const r = [await lu(0), await lu(90), await lu(180), await lu(90)];
        const net = (x) => x === 'false/0.00';
        const pousse = (x) => x.startsWith('true/') && Number(x.slice(5)) >= 3 && Number(x.slice(5)) < 6.5;
        check(net(r[0]) && pousse(r[1]) && net(r[2]) && r[3] === r[1], 'démonstrateur fin-de-course-3d : levier poussé à 90° seulement (0°, 90°, 180°, 90°)', r.join());
        // Recette A10.7d : le levier suit le bras, il ne saute pas d'un coup.
        const balayage = [];
        for (let a = 60; a <= 120; a += 1) balayage.push([a, ...(await lu(a)).split('/')]);
        const angles = balayage.map((q) => Number(q[2]));
        const saut = Math.max(...angles.slice(1).map((v, i) => Math.abs(v - angles[i])));
        const partiels = balayage.filter((q) => Number(q[2]) > 0.05 && q[1] === 'false').length;
        console.log('    ' + balayage.filter((q) => Number(q[2]) > 0).map((q) => `${q[0]}°→${q[2]}${q[1] === 'true' ? '*' : ''}`).join(' '));
        check(partiels >= 4 && saut < 1, 'balayage du servo : levier poussé peu à peu, contact fermé en cours de course', `${partiels} angles intermédiaires, saut ${saut.toFixed(2)}°`);
        check(balayage.every((q) => (q[1] === 'true') === (Number(q[2]) >= 3)), 'contact fermé à partir de 3°, et seulement là');
        // Bout du bras à x = 18. Au repos, le galet est EN TRAVERS du passage du
        // bras (au moins 1 mm) ; basculé, il s'appuie contre lui.
        const bordGalet = async (a) => { await lu(a); return JSON.parse(await ev(`JSON.stringify(window.vue.levier(${JSON.stringify(idFdc)}).galet)`))[0] - 2.4; };
        const [g0, g90] = [await bordGalet(0), await bordGalet(90)];
        check(g0 < 17 && Math.abs(g90 - 18) < 0.1, 'démonstrateur : galet en travers du bras au repos, contre son bout une fois basculé', `${g0.toFixed(2)} → ${g90.toFixed(2)}`);
        await ev('window.vue.fermer()');
        await ev(`KablixVue3D.ouvrir(document.getElementById('vue3d-scene'), ${JSON.stringify(donneesFdc.demoSansCame).replace(/</g, '<')}, ${JSON.stringify(textes)}).then((v) => { window.vue = v; })`, true);
        const rb = [await lu(0), await lu(90), await lu(180)];
        check(net(rb[0]) && pousse(rb[1]) && net(rb[2]), 'démonstrateur sans came : le bras du servo pousse le galet à 90°', rb.join());
        await ev('window.vue.fermer()');
      }

      // Recette A5.1 : la 3D suit le servo de la feuille à SA vitesse. Angle
      // lu = angle dessiné, qui rattrape la consigne, et non la consigne brute
      // qui faisait sauter le palonnier d'un coup. Servo LENT (un tour en 20 s,
      // 18°/s : 10 s pour 180°) pour que le contrôle tienne sous la charge des
      // tests en parallèle, puis rapide (0,2 s) pour finir la course.
      const pause = (ms) => ev(`new Promise((r) => setTimeout(() => r(true), ${ms}))`);
      await ev(`(() => { const s = document.createElement('kablix-servo'); s.id = 'srv'; s.speed = 20; document.body.appendChild(s); return true; })()`);
      await pause(100);
      const a0 = Number(await ev('window.angleServoDessine(document.getElementById("srv"))'));
      await ev('document.getElementById("srv").angle = 180; true');
      await pause(300);
      const aMi = Number(await ev('window.angleServoDessine(document.getElementById("srv"))'));
      await ev('document.getElementById("srv").speed = 0.2; true');
      await pause(1000);
      const aFin = Number(await ev('window.angleServoDessine(document.getElementById("srv"))'));
      check(a0 === 0, 'servo de la feuille : angle lu 0° au repos', String(a0));
      check(aMi > 0 && aMi < 150, 'consigne 180° : 300 ms après, l\'angle lu est en chemin (vitesse du servo)', aMi.toFixed(1));
      check(aFin === 180, 'consigne 180° : angle lu atteint en fin de course', String(aFin));
    }
  } catch (e) {
    check(false, 'étage C sans exception', (e && e.stack) || String(e));
  } finally {
    try { ws?.close(); } catch { /* déjà fermé */ }
    proc.kill();
  }
}

if (ok + fails.length === 0) check(false, 'au moins un contrôle joué');
console.log(fails.length ? `vue3d : ${fails.length} échec(s) sur ${ok + fails.length}.` : `vue3d : ${ok} contrôles OK.`);
process.exit(fails.length ? 1 : 0);
