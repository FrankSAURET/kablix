// Projets démonstrateurs de la vue 3D (piste 11, lot D6e) :
// docs/exemples/mecanique/{bras-servo-aimant,robot-deux-roues,robot-step}.
//
// Trois étages :
//   A. chaque .projix lu par le vrai `unpackProject` : schéma, document système
//      sans problème (lecture, contrôle contre le schéma, rôles, fichiers),
//      fils sur des composants du schéma, programme à côté du projet ;
//   B. avec les paquets mécaniques de Kompix Editor (étage sauté, avec un avis,
//      si son dépôt n'est pas sur le poste) : toutes les pièces ont un volume,
//      arbre cinématique sans problème, commandes attendues, mouvement simulé
//      (servo à 90° : aimant à 90° ; deux moteurs : ligne droite ; un moteur :
//      virage) ;
//   C. compilation des deux programmes (sautée sans arduino-cli) ;
//   D. générateur relancé sur une copie d'un projet existant : feuille et
//      programme gardés, 3D seule réécrite ; projet absent fabriqué en entier.
//
// Usage : node scripts/verify-exemples-meca.mjs
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-exmeca-'));
// EXEMPLES_MECA : autre dossier (copie produite par `_exemples-meca.mjs`).
const DOSSIER = process.env.EXEMPLES_MECA || join(ROOT, 'docs/exemples/mecanique');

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

// ------------------------------------------------ modules testés, regroupés
// `vscode` remplacé par un module vide : projix.ts ne s'en sert que pour
// l'écriture du code (packProject), pas pour la lecture.
const sortie = join(tmp, 'exmeca.mjs');
const p = (f) => JSON.stringify(join(ROOT, f).replace(/\\/g, '/'));
await esbuild.build({
  stdin: {
    contents: [
      `export { unpackProject } from ${p('src/projix.ts')};`,
      `export { lireSysteme, controlerSysteme, reperesDuSchema, typesDuSchema } from ${p('src/systeme.ts')};`,
      `export { volumesDuSysteme } from ${p('src/systemeVolumes.ts')};`,
      `export { montageCinematique, problemesVolumes } from ${p('src/webview/mecanique/volumes.mts')};`,
      `export { vue3D } from ${p('src/webview/mecanique/vue3d-donnees.mts')};`,
      `export { Pilotage } from ${p('src/webview/mecanique/pilotage.mts')};`,
      // Scène three.js sous Node : boîtes monde de l'aimant et du Hall du bras.
      `export { construireScene, matricePiece } from ${p('src/webview/mecanique/scene3d.mts')};`,
      `export { ecartBoites } from ${p('src/webview/mecanique/capteurs.mts')};`,
      `export { Box3 } from 'three';`,
    ].join('\n'),
    resolveDir: ROOT, loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: sortie, logLevel: 'error',
  external: ['lit', 'lit/*'],
  plugins: [{
    name: 'vscode-vide',
    setup(b) {
      b.onResolve({ filter: /^vscode$/ }, () => ({ path: 'vscode', namespace: 'vide' }));
      b.onLoad({ filter: /.*/, namespace: 'vide' }, () => ({ contents: 'module.exports = {};', loader: 'js' }));
    },
  }],
});
const M = await import(pathToFileURL(sortie).href);

// ------------------------------------------------ A. lecture des projets
const ATTENDUS = {
  // Servo, aimant porté, capteur à effet Hall fixe (recette A5.1).
  'bras-servo-aimant': { pieces: 3, commandes: 'Palonnier<Act1' },
  'robot-deux-roues': { pieces: 6, commandes: 'Pd<Act2,Pg<Act1' },
  // Montage importé d'un STEP (lot D8c, _exemple-step.mjs) : aucune liaison,
  // donc aucune commande ; ses pièces `fichier` n'ont besoin d'aucun paquet.
  'robot-step': { pieces: 5, commandes: '' },
  // Radar à ultrason (recette A8.2) : servo, HC-SR04 porté, boîte, mur.
  'radar-ultrason': { pieces: 4, commandes: 'Palonnier<Act1' },
  // Deux LED allumées en 3D (recette A10.4) : aucune liaison.
  'led-3d': { pieces: 2, commandes: '' },
  // Deux LED RVB, boîtier diffusant et transparent (recette A10.9a).
  'led-rvb-3d': { pieces: 2, commandes: '' },
  // Fin de course actionné par une came sur le palonnier (recette A10.7).
  'fin-de-course-3d': { pieces: 3, commandes: 'Palonnier<Act1' },
  // Barre de LED, volume réel du paquet `led-bar` (recette 0.7) : aucune liaison.
  'barre-led-3d': { pieces: 1, commandes: '' },
  // Pico W, barrettes de broches au choix (P30.8), et sa LED : aucune liaison.
  'picow-3d': { pieces: 2, commandes: '', carte: 'picow' },
};
const projets = {};
console.log('A. projets lus');
for (const [nom, att] of Object.entries(ATTENDUS)) {
  const fichier = join(DOSSIER, nom, `${nom}.projix`);
  check(existsSync(fichier), `${nom} : .projix présent`);
  if (!existsSync(fichier)) continue;
  const u = await M.unpackProject(new Uint8Array(readFileSync(fichier)));
  // Mêmes candidats que `restoreCodeFile` (src/panel.ts) hors workspace :
  // référence relative au dossier du projet, puis son nom seul. Un projet
  // enregistré par Kablix depuis un autre workspace porte un préfixe de
  // dossier (`radar-ultrason/radar-ultrason.ino`) : accepté seulement si
  // Kablix retrouve ainsi LE programme du projet.
  const ref = u.manifest?.codeFile ?? '?';
  const trouve = [join(DOSSIER, nom, ref), join(DOSSIER, nom, ref.split(/[\\/]/).pop())].find((c) => existsSync(c));
  const carte = att.carte ?? 'uno';
  check(u.manifest?.board === carte && trouve?.replace(/\\/g, '/').endsWith(`/${nom}/${nom}.${carte === 'uno' ? 'ino' : 'py'}`), `${nom} : programme à côté du projet, retrouvé par Kablix`, ref);
  const diagram = typeof u.diagram === 'string' ? JSON.parse(u.diagram) : u.diagram;
  const ids = new Set(diagram.parts.map((q) => q.id));
  const orphelins = diagram.wires.filter((w) => !ids.has(w.a.partId) || !ids.has(w.b.partId)).map((w) => w.id);
  check(orphelins.length === 0, `${nom} : fils sur des composants du schéma`, orphelins.join());
  const { systeme, problemes } = M.lireSysteme(u.system);
  check(systeme && problemes.length === 0, `${nom} : document système lu sans problème`, JSON.stringify(problemes));
  if (!systeme) continue;
  check(systeme.pieces.length === att.pieces, `${nom} : ${att.pieces} pièces`, String(systeme.pieces.length));
  const controle = M.controlerSysteme(systeme, M.reperesDuSchema(diagram), u.systemFiles.map((f) => f.path), M.typesDuSchema(diagram));
  check(controle.length === 0, `${nom} : contrôle contre le schéma (repères, rôles, fichiers) sans problème`, JSON.stringify(controle));
  projets[nom] = { systeme, fichiers: u.systemFiles, att };
}

// ------------------------------------------------ B. volumes et mouvement
const editeur = [process.env.KOMPIX_EDITOR, join(ROOT, '../Kablix/kompix_editor'), join(ROOT, 'kompix_editor')]
  .filter(Boolean).find((d) => existsSync(join(d, 'components/meca')));
// Dépôt absent (intégration continue) : paquets embarqués dans Kablix
// (`media/paquets3d/`, recette A10.4e), les mêmes que la vue 3D prend en secours.
// KOMPIX_EDITOR=aucun : force ce cas sur le poste.
const sources = editeur && process.env.KOMPIX_EDITOR !== 'aucun'
  ?[join(editeur, 'components/meca'), join(editeur, 'components')]
  : [join(ROOT, 'media/paquets3d')];
if (sources.every((d) => existsSync(d))) {
  console.log(`B. paquets de ${sources.join(' + ')}`);
  const paquets = new Map();
  // Paquets électroniques (`led` de led-3d) : à la racine de components/, lus après meca/.
  for (const d of sources) {
    for (const f of readdirSync(d)) if (f.endsWith('.kompix') && !paquets.has(f.replace(/\.kompix$/, ''))) paquets.set(f.replace(/\.kompix$/, ''), readFileSync(join(d, f)));
  }
  const piloter = {};
  for (const [nom, { systeme, fichiers, att }] of Object.entries(projets)) {
    const volumes = await M.volumesDuSysteme(systeme, (t) => paquets.get(t), fichiers);
    const pv = M.problemesVolumes(systeme, volumes);
    check(pv.length === 0, `${nom} : toutes les pièces ont un volume`, JSON.stringify(pv));
    const { tree, problems } = M.montageCinematique(systeme, volumes);
    check(problems.length === 0, `${nom} : arbre cinématique sans problème`, JSON.stringify(problems));
    const v = M.vue3D({ doc: systeme, volumes, problemes: [] });
    check(v.pieces.every((q) => q.defauts.length === 0), `${nom} : aucune pièce en défaut dans la vue`, JSON.stringify(v.pieces.filter((q) => q.defauts.length).map((q) => [q.id, q.defauts])));
    const pil = new M.Pilotage(tree, v.pieces.map((q) => ({ id: q.id, role: q.role, repere: q.repere, inerte: false })));
    const cmds = pil.commandes.map((c) => `${c.liaison}<${c.repere}`).sort().join(',');
    check(cmds === att.commandes, `${nom} : commandes ${att.commandes}`, cmds);
    piloter[nom] = pil;
    // Servo : version minimale 2026.12.0 notée dans le projet (axe `horn`
    // inversé), pour que la vue 3D signale un servo 2026.11.0 resté dans la
    // bibliothèque (recette A8.2).
    for (const q of systeme.pieces.filter((x) => x.source.kind === 'kompix' && x.source.type === 'servo')) {
      check(q.source.version === '2026.12.0', `${nom} : servo ${q.id} attend le paquet 2026.12.0`, JSON.stringify(q.source));
      const vieux = { ...volumes, paquets: { ...volumes.paquets, servo: { ...volumes.paquets.servo, version: '2026.11.0' } } };
      const dv = M.vue3D({ doc: systeme, volumes: vieux, problemes: [] }).pieces.find((x) => x.id === q.id);
      check(dv.defauts.includes('paquet-ancien'), `${nom} : servo 2026.11.0 dans la bibliothèque → défaut paquet-ancien`, JSON.stringify(dv.defauts));
    }
    if (nom === 'barre-led-3d') {
      // Recette 0.7 : barre 2026.12.0 (vrai bargraphe, 10 segments) attendue ;
      // une copie 2026.11.0 restée dans la bibliothèque est signalée.
      const q = systeme.pieces[0];
      check(q.source.version === '2026.12.0' && volumes.paquets['led-bar']?.version === '2026.12.0', `${nom} : barre de LED 2026.12.0 attendue et lue`, JSON.stringify([q.source, volumes.paquets['led-bar']?.version]));
      const vieux = { ...volumes, paquets: { ...volumes.paquets, 'led-bar': { ...volumes.paquets['led-bar'], version: '2026.11.0' } } };
      const dv = M.vue3D({ doc: systeme, volumes: vieux, problemes: [] }).pieces[0];
      check(dv.defauts.includes('paquet-ancien'), `${nom} : barre 2026.11.0 dans la bibliothèque → défaut paquet-ancien`, JSON.stringify(dv.defauts));
    }
    if (nom === 'bras-servo-aimant') {
      // Recette A5.1 : l'aimant repose SUR le bras du palonnier du paquet
      // (servo 2026.12.0 : bras au repos vers +Y, axe `horn` inversé).
      const servo = v.pieces.find((q) => q.id === 'servo')?.source;
      const assS = servo?.model?.assemblies?.servo;
      const brasP = assS?.pieces?.find((q) => q.name === 'palonnier-bras');
      check(assS?.axes?.horn?.inverse === true, 'bras : axe horn du paquet servo inversé (sens horaire, comme la feuille)', JSON.stringify(assS?.axes?.horn));
      const a = systeme.pieces.find((q) => q.id === 'aimant')?.pose.pos;
      if (brasP && a) {
        const ys = brasP.poly.map((q) => q.y + brasP.pos.y);
        const dessus = brasP.pos.z + brasP.ep / 2;
        check(a.y - 5 >= Math.min(...ys) - 1e-6 && a.y + 5 <= Math.max(...ys) + 1e-6 && near(a.z, dessus, 1e-3) && near(a.x, 0),
          'bras : l\'aimant (10 mm) repose sur le bras du palonnier', `aimant ${JSON.stringify(a)}, bras y ${Math.min(...ys)}..${Math.max(...ys)}, dessus ${dessus}`);
      } else check(false, 'bras : palonnier-bras trouvé dans le paquet servo');
      // Hall en face de 90° : écart des boîtes monde (règle de capteurs.mts)
      // sous le seuil du schéma (10 mm, défaut de `trigger`) à 90° seulement.
      const sc = await M.construireScene(v);
      const pil = piloter[nom];
      const boite = (id) => {
        const b = new M.Box3().setFromObject(sc.pieces.get(id));
        return { min: b.min.toArray(), max: b.max.toArray() };
      };
      const ecartA = (angle) => {
        pil.remettre();
        const im = pil.pas({ servos: { Act1: angle }, moteurs: {} }, 0.02);
        for (const [id, pose] of Object.entries(im.solution.poses)) {
          const g = sc.pieces.get(id), q = v.pieces.find((x) => x.id === id);
          if (g && q) g.matrix.copy(M.matricePiece({ matrice: pose.matrix, miroir: q.miroir }));
        }
        sc.racine.updateMatrixWorld(true);
        return M.ecartBoites(boite('hall'), boite('aimant'));
      };
      const ecarts = {};
      for (const angle of [0, 90, 180]) ecarts[angle] = ecartA(angle);
      check(ecarts[90] < 10 && ecarts[0] > 10 && ecarts[180] > 10, 'bras : le Hall ne voit l\'aimant qu\'à 90° (écart < 10 mm)', JSON.stringify(ecarts));
      // Recette A5.1 (23/12) : au retour 180 → 0, le servo (180°/s, vitesse
      // par défaut de <kablix-servo>) passe devant le Hall. Une image à 60/s
      // = 3° : le capteur doit voir l'aimant sur plusieurs images.
      const vues = [];
      for (let angle = 180; angle >= 0; angle -= 3) if (ecartA(angle) < 10) vues.push(angle);
      pil.remettre();
      check(vues.length >= 3, 'bras : retour 180 → 0 à 180°/s, le Hall voit l\'aimant au passage (≥ 3 images à 60/s)', `${vues.length} images, de ${vues.at(-1)}° à ${vues[0]}°`);
      // …mais le programme ne lit le capteur qu'à l'arrêt : il doit s'arrêter
      // à 90° au retour aussi, sinon l'aimant n'est vu qu'à l'aller.
      const ino = readFileSync(join(DOSSIER, nom, `${nom}.ino`), 'utf8');
      const boucle = ino.slice(ino.indexOf('void loop()')).match(/mesure\((\d+)\)/g)?.map((m) => Number(m.slice(7, -1))) ?? [];
      check(JSON.stringify(boucle) === '[0,90,180,90]', 'bras : loop() s\'arrête à 90° à l\'aller ET au retour (0, 90, 180, 90)', JSON.stringify(boucle));
    }
  }
  const bras = piloter['bras-servo-aimant'];
  if (bras) {
    const im = bras.pas({ servos: { Act1: 90 }, moteurs: {} }, 0.02);
    const a = im.solution.poses.aimant.pos;
    // Distance à l'axe lue dans le projet : Frank fait glisser l'aimant le long du bras.
    const rayon = projets['bras-servo-aimant'].systeme.pieces.find((q) => q.id === 'aimant').pose.pos.y;
    check(rayon > 5 && near(a.x, rayon) && near(a.y, 0) && near(a.z, 30.7), 'bras : servo à 90°, l\'aimant a tourné d\'un quart de tour en sens horaire (vers +X, comme la feuille)', JSON.stringify(a));
    check(Object.keys(im.saturees).length === 0 && im.sansSource.length === 0, 'bras : ni butée ni commande sans source', JSON.stringify(im));
    check(im.palonniers.servo === 90, 'bras : servo à 90°, le palonnier tourne d\'un quart de tour avec l\'aimant', JSON.stringify(im.palonniers));
    check(bras.remettre().palonniers.servo === 0, 'bras : à l\'arrêt, palonnier revenu à la pose du document');
  }
  const radar = piloter['radar-ultrason'];
  if (radar) {
    // Rayon de l'axe `faisceau` du paquet hcsr04, mis dans le monde par la
    // pose résolue du capteur, contre les boîtes des deux obstacles (lues
    // dans leurs STL) : même mesure que la vue 3D, sans three.js.
    const { systeme, fichiers } = projets['radar-ultrason'];
    const boiteStl = (chemin) => {
      const f = fichiers.find((q) => q.path === chemin);
      const pts = [...new TextDecoder().decode(f.data).matchAll(/vertex (\S+) (\S+) (\S+)/g)].map((m) => m.slice(1, 4).map(Number));
      return { min: [0, 1, 2].map((i) => Math.min(...pts.map((q) => q[i]))), max: [0, 1, 2].map((i) => Math.max(...pts.map((q) => q[i]))) };
    };
    const obstacles = systeme.pieces.filter((q) => q.source.kind === 'fichier').map((q) => boiteStl(q.source.path));
    const hc = await M.volumesDuSysteme({ ...systeme, pieces: systeme.pieces.filter((q) => q.id === 'capteur') }, (t) => paquets.get(t), []);
    const v = M.vue3D({ doc: systeme, volumes: hc, problemes: [] }).pieces.find((q) => q.id === 'capteur');
    const fx = v?.source?.model?.assemblies?.hcsr04?.axes?.faisceau;
    check(fx?.dir === 'z', 'radar : axe faisceau du paquet hcsr04 trouvé', JSON.stringify(fx));
    const lancer = (angle) => {
      radar.remettre();
      const m = radar.pas({ servos: { Act1: angle }, moteurs: {} }, 0.02).solution.poses.capteur.matrix;
      const o = [m.r[0] * fx.x + m.r[1] * fx.y + m.r[2] * fx.z + m.t.x, m.r[3] * fx.x + m.r[4] * fx.y + m.r[5] * fx.z + m.t.y, m.r[6] * fx.x + m.r[7] * fx.y + m.r[8] * fx.z + m.t.z];
      const d = [m.r[2], m.r[5], m.r[8]];
      let best = Infinity;
      for (const b of obstacles) {
        let t0 = 0, t1 = Infinity;
        for (let i = 0; i < 3; i++) {
          if (Math.abs(d[i]) < 1e-12) { if (o[i] < b.min[i] || o[i] > b.max[i]) t0 = Infinity; continue; }
          const ta = (b.min[i] - o[i]) / d[i], tb = (b.max[i] - o[i]) / d[i];
          t0 = Math.max(t0, Math.min(ta, tb)); t1 = Math.min(t1, Math.max(ta, tb));
        }
        if (t0 <= t1) best = Math.min(best, t0);
      }
      return { mm: best, o, d };
    };
    const r0 = lancer(0), r90 = lancer(90), r180 = lancer(180);
    check(near(r0.d[2], 0) && r0.o[2] > 50, 'radar : rayon horizontal, au-dessus du servo', JSON.stringify(r0));
    // Sens du rayon (recette A8.2, Frank 11/12) : à 0° vers −X (boîte), à 90°
    // vers +Y (mur derrière le servo, face à la caméra de la vue par défaut).
    check(near(r0.d[0], -1, 1e-9) && near(r90.d[1], 1, 1e-9), 'radar : rayon vers −X à 0°, vers +Y (mur, derrière le servo) à 90°', JSON.stringify({ d0: r0.d, d90: r90.d }));
    check(near(r0.mm, 107, 1e-3), 'radar : à 0°, la boîte à 10,7 cm', String(r0.mm));
    check(near(r90.mm, 237, 1e-3), 'radar : à 90°, le mur à 23,7 cm', String(r90.mm));
    check(r180.mm === Infinity, 'radar : à 180°, rien (borne haute du composant)', String(r180.mm));
    radar.remettre();
  }
  const robot = piloter['robot-deux-roues'];
  if (robot) {
    let im;
    for (let k = 0; k < 4; k++) im = robot.pas({ servos: {}, moteurs: { Act1: 1, Act2: 1 } }, 0.25);
    const c = im.solution.poses.chassis;
    const att = 32.5 * 2 * Math.PI * (200 / 60);
    check(near(Math.hypot(c.pos.x, c.pos.y), att) && near(c.rot.z, 0, 1e-9) && near(c.pos.z, 43.75), 'robot : deux moteurs, ligne droite de 680,7 mm', JSON.stringify(c.pos));
    robot.remettre();
    im = robot.pas({ servos: {}, moteurs: { Act1: 1, Act2: 0 } }, 0.25);
    check(Math.abs(im.solution.poses.chassis.rot.z) > 1, 'robot : moteur gauche seul, le robot tourne', String(im.solution.poses.chassis.rot.z));
  }
} else {
  console.log('B. ⚠ ni dépôt de Kompix Editor ni media/paquets3d/ : volumes et mouvement sautés (KOMPIX_EDITOR pour l\'indiquer)');
}

// ------------------------------------------------ C. compilation
const out = join(tmp, 'compiler.mjs');
await esbuild.build({ entryPoints: [join(ROOT, 'src/compiler.ts')], outfile: out, bundle: true, platform: 'node', format: 'esm', logLevel: 'silent' });
const { compile, detectToolchain } = await import(pathToFileURL(out).href);
if (detectToolchain().arduinoCli) {
  console.log('C. compilation (arduino-cli)');
  for (const nom of Object.keys(ATTENDUS)) {
    let err;
    try { await compile('uno', join(DOSSIER, nom, `${nom}.ino`), ROOT); } catch (e) { err = e; }
    check(!err, `${nom}.ino compilé pour l'Uno`, err?.message);
  }
} else {
  console.log('C. ⚠ arduino-cli absent : compilation sautée');
}

// Programme du robot STEP (recette A7.2) : celui du générateur, et un
// balayage continu — l'ancien n'écrivait l'angle qu'une fois, le capteur
// voyant toujours la même chose dans un montage fixe.
{
  const gen = readFileSync(join(ROOT, 'scripts/_exemple-step.mjs'), 'utf8');
  const modele = gen.slice(gen.indexOf('const code = `') + 14, gen.indexOf('`;', gen.indexOf('const code = `')));
  const ino = readFileSync(join(DOSSIER, 'robot-step', 'robot-step.ino'), 'utf8');
  check(ino === modele, 'robot-step.ino = programme de _exemple-step.mjs');
  check(/servo\.write\(angle\)/.test(ino) && /angle \+= 10/.test(ino) && /angle -= 10/.test(ino), 'robot-step.ino : balayage continu du servo, aller et retour');
}

// Couleurs du robot STEP (recette A8.1) : le STEP n'en porte aucune, tout
// sortait gris ; chaque pièce reçoit la sienne, toutes différentes.
if (projets['robot-step']) {
  const couleurs = projets['robot-step'].systeme.pieces.map((p) => p.couleur);
  check(couleurs.every((c) => /^#[0-9a-f]{6}$/i.test(c ?? '')), 'robot-step : une couleur par pièce', couleurs.join());
  check(new Set(couleurs).size === couleurs.length, 'robot-step : couleurs toutes différentes', couleurs.join());
}

// ------------------------------------------------ D. feuille gardée
// Choix de Frank (15/12/2026) : relancer le générateur sur un projet existant
// garde sa feuille et son programme, et ne réécrit que la 3D. Sur une copie :
// feuille déplacée, 3D abîmée, programme retouché, puis script relancé.
console.log('D. générateur relancé sur un projet existant (copie)');
{
  const copie = mkdtempSync(join(tmpdir(), 'kablix-exmeca-feuille-'));
  const nom = 'bras-servo-aimant';
  mkdirSync(join(copie, nom));
  const z = await JSZip.loadAsync(readFileSync(join(DOSSIER, nom, `${nom}.projix`)));
  const d = JSON.parse(await z.file('diagram.json').async('string'));
  d.parts.find((q) => q.id === 'U1').x += 123;
  const feuille = JSON.stringify(d, null, 2);
  z.file('diagram.json', feuille);
  const manifeste = await z.file('kablix.json').async('string');
  const s = JSON.parse(await z.file('system.json').async('string'));
  s.pieces = s.pieces.slice(0, 1);
  z.file('system.json', JSON.stringify(s));
  z.file('system/trace.stl', 'solid trace\nendsolid trace\n');
  writeFileSync(join(copie, nom, `${nom}.projix`), await z.generateAsync({ type: 'uint8array' }));
  const programme = '// programme retouché par Frank\nvoid setup() {}\nvoid loop() {}\n';
  writeFileSync(join(copie, nom, `${nom}.ino`), programme);
  const env = { ...process.env, EXEMPLES_MECA: copie };
  execFileSync(process.execPath, [join(ROOT, 'scripts/_exemples-meca.mjs'), nom, 'led-3d'], { env, cwd: ROOT, stdio: 'pipe' });
  const r = await JSZip.loadAsync(readFileSync(join(copie, nom, `${nom}.projix`)));
  check(await r.file('diagram.json').async('string') === feuille, 'feuille : diagram.json repris à l\'identique (U1 déplacé gardé)');
  check(await r.file('kablix.json').async('string') === manifeste, 'feuille : kablix.json repris à l\'identique');
  const s2 = JSON.parse(await r.file('system.json').async('string'));
  check(s2.pieces.length === ATTENDUS[nom].pieces, 'feuille : 3D réécrite (3 pièces, Hall compris)', String(s2.pieces.length));
  check(!r.file('system/trace.stl'), 'feuille : ancien fichier de system/ retiré');
  check(readFileSync(join(copie, nom, `${nom}.ino`), 'utf8') === programme, 'feuille : programme de Frank gardé');
  // Projet absent : fabrication complète (feuille du générateur, programme).
  const neuf = await JSZip.loadAsync(readFileSync(join(copie, 'led-3d', 'led-3d.projix')));
  check(neuf.file('diagram.json') && neuf.file('system.json') && existsSync(join(copie, 'led-3d', 'led-3d.ino')), 'projet absent : fabriqué en entier');
}

console.log(fails.length ? `\n❌ ${fails.length} échec(s), ${ok} réussite(s)` : `\n✅ ${ok}/${ok} démonstrateurs mécaniques`);
process.exit(fails.length ? 1 : 0);
