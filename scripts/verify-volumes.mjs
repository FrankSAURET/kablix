// Volumes et axes des pièces d'un montage (piste 11, lot D6b).
//
// Deux étages :
//   A. le robot à deux roues de `docs/bibliotheque.md` de Kompix Editor, avec
//      les VRAIS paquets de `components/meca/` : volumes lus (`model3d.json`),
//      roue calculée par son `shape.mjs`, arbre cinématique sans problème,
//      roulage droit et rotation sur place (étage sauté, avec un avis, si le
//      dépôt de Kompix Editor n'est pas sur le poste) ;
//   B. cas propres à Kablix, paquets fabriqués ici : priorité paquet > élément
//      intégré, élément intégré seul (araignée), miroir, forme en boucle sans
//      fin arrêtée au délai, import refusé, paquet sans volume, fichier
//      maillé présent ou absent.
//
// Usage : node scripts/verify-volumes.mjs
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { existsSync, mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-volumes-'));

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
const sortie = join(tmp, 'volumes.mjs');
const p = (f) => JSON.stringify(join(ROOT, f).replace(/\\/g, '/'));
await esbuild.build({
  stdin: {
    contents: [
      `export * from ${p('src/webview/mecanique/volumes.mts')};`,
      `export { solve, rollStart, rollStep } from ${p('src/webview/mecanique/cinematique.mts')};`,
      `export { lireSysteme } from ${p('src/systeme.ts')};`,
      `export { volumeDePaquet, volumesDuSysteme, lancerForme } from ${p('src/systemeVolumes.ts')};`,
      `export { groveShieldPins } from ${p('src/webview/diagram/grove-shield.mts')};`,
      `export { breadboardPins, breadboardDims, BREADBOARD_SIZES } from ${p('src/webview/diagram/breadboard.mts')};`,
    ].join('\n'),
    resolveDir: ROOT, loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: sortie, logLevel: 'error',
  external: ['lit', 'lit/*'],
});
const M = await import(pathToFileURL(sortie).href);

// ------------------------------------------------ dépôt de Kompix Editor
const editeur = [process.env.KOMPIX_EDITOR, join(ROOT, '../Kablix/kompix_editor'), join(ROOT, 'kompix_editor')]
  .filter(Boolean).find((d) => existsSync(join(d, 'components/meca')) && existsSync(join(d, 'docs/bibliotheque.md')));

// ------------------------------------------------ A. robot à deux roues
if (editeur) {
  console.log(`A. robot à deux roues, paquets de ${join(editeur, 'components/meca')}`);
  const meca = join(editeur, 'components/meca');
  const paquets = new Map();
  for (const f of readdirSync(meca)) if (f.endsWith('.kompix')) paquets.set(f.replace(/\.kompix$/, ''), readFileSync(join(meca, f)));
  const md = readFileSync(join(editeur, 'docs/bibliotheque.md'), 'utf8').replace(/\r\n/g, '\n');
  const bloc = /## Exemple de `system\.json`[^\n]*\n[\s\S]*?```json\n([\s\S]*?)\n```/.exec(md);
  check(!!bloc, 'exemple du robot trouvé dans bibliotheque.md');
  const { systeme: doc, problemes } = M.lireSysteme(JSON.parse(bloc[1]));
  check(doc && problemes.length === 0, 'exemple lu sans problème', JSON.stringify(problemes));
  const sol = [{ path: 'sol.glb', data: new Uint8Array([0x67, 0x6c, 0x54, 0x46]) }];
  const v = await M.volumesDuSysteme(doc, (t) => paquets.get(t), sol);
  check(v.paquets.roue?.origine === 'shape', 'roue : volume rendu par shape.mjs', JSON.stringify(v.paquets.roue?.erreur ?? v.paquets.roue?.origine));
  check(v.paquets['moteur-dc']?.origine === 'model3d' && v.paquets['chassis-2-roues']?.origine === 'model3d', 'moteur et châssis : model3d.json');
  check(v.fichiers['sol.glb']?.format === 'glb', 'sol : maillage glb envoyé');
  check(M.problemesVolumes(doc, v).length === 0, 'toutes les pièces ont un volume', JSON.stringify(M.problemesVolumes(doc, v)));
  const axesRoue = M.axesDePiece(doc.pieces.find((x) => x.id === 'rg'), v);
  check(axesRoue?.moyeu?.dir === 'x', 'roue : axe moyeu selon X', JSON.stringify(axesRoue));
  const { tree, problems } = M.montageCinematique(doc, v);
  check(problems.length === 0, 'arbre cinématique sans problème', JSON.stringify(problems));
  check(tree.wheels.length === 2 && tree.wheels.every((w) => w.chassis === 'chassis'), 'deux roues sur le châssis');
  const s0 = M.rollStart(tree);
  const avant = M.rollStep(s0, tree, { Pg: 90, Pd: 90 });
  const d = 32.5 * Math.PI / 2;
  check(near(Math.hypot(avant.x - s0.x, avant.y - s0.y), d, 1e-6) && near(avant.lacet, s0.lacet), 'roulage droit : 32,5 × π/2 mm, sans virage',
    JSON.stringify(avant));
  // Roues opposées : le châssis tourne autour du milieu de l'essieu (0, −45),
  // son origine reste à 45 mm de ce point. Voie = écart des roues (2 × 73,5 =
  // 147 mm), pas celui des points d'axe du châssis (90 mm, défaut corrigé dans
  // kompix-core v2026.10.0.19) : lacet = 2 × 32,5 × π/2 / 147 rad.
  const tour = M.rollStep(s0, tree, { Pg: 90, Pd: -90 });
  check(near(Math.hypot(tour.x - 0, tour.y + 45), 45, 1e-6) && !near(tour.lacet, s0.lacet), 'roues opposées : rotation autour du milieu de l\'essieu', JSON.stringify(tour));
  const lacet = (2 * d / 147) * 180 / Math.PI;
  check(near(Math.abs(tour.lacet - s0.lacet), lacet, 1e-6), `roues opposées : voie de 147 mm, virage de ${lacet.toFixed(3)}°`, JSON.stringify(tour));
  const pose = M.solve(tree, { Pg: 45 }).poses.rg;
  check(pose && near(pose.pos.x, -73.5, 1e-6) && near(pose.rot.x, 45, 1e-6), 'roue gauche tournée de 45° autour de son moyeu', JSON.stringify(pose?.pos) + JSON.stringify(pose?.rot));
  // Engrenage : forme calculée, propriété par défaut.
  const eng = await M.volumeDePaquet(paquets.get('engrenage'));
  check(eng.origine === 'shape' && M.axesDuModele(eng.model).moyeu?.dir === 'z', 'engrenage : volume calculé, axe moyeu selon Z', JSON.stringify(eng.erreur));
  // Sans le sol : la pièce est signalée, le montage tient.
  const v2 = await M.volumesDuSysteme(doc, (t) => paquets.get(t), []);
  const pb = M.problemesVolumes(doc, v2);
  check(pb.length === 1 && pb[0].code === 'fichier-absent' && pb[0].target === 'sol', 'sol absent : fichier-absent', JSON.stringify(pb));

  // A2. Cartes du schéma (`uno`, `mega`, `pico`…) : volume pris dans les
  // paquets `arduino-uno`, `arduino-mega`, `pico` de Kompix Editor (v2026.10.0.87),
  // et `arduino-nano` (C6au, v2026.10.0.146).
  const comp = join(editeur, 'components');
  const cartes = new Map();
  for (const t of ['arduino-uno', 'arduino-mega', 'pico', 'arduino-nano']) if (existsSync(join(comp, `${t}.kompix`))) cartes.set(t, readFileSync(join(comp, `${t}.kompix`)));
  if (cartes.size === 4) {
    const pose0 = { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } };
    const types = ['uno', 'mega', 'pico', 'picow', 'pico2', 'pico2w', 'nano'];
    const { systeme: dc } = M.lireSysteme({
      format: 'kablix-system', version: 1,
      pieces: types.map((t, i) => ({ id: `c${i}`, ref: `U${i}`, source: { kind: 'kompix', type: t }, pose: pose0 })),
      liaisons: [{ id: 'F', type: 'encastrement', a: { piece: 'c0', axe: 'fixation-1' }, b: { piece: 'c2', axe: 'dessous' } }],
    });
    const demandes = [];
    const vc = await M.volumesDuSysteme(dc, (t) => (demandes.push(t), cartes.get(t)), []);
    check(Object.keys(vc.paquets).sort().join() === 'mega,nano,pico,pico2,pico2w,picow,uno', 'cartes : un volume par type du schéma, rangé sous ce type', Object.keys(vc.paquets).join());
    check(vc.paquets.uno?.origine === 'model3d' && vc.paquets.mega?.origine === 'model3d' && vc.paquets.pico?.origine === 'shape', 'cartes : model3d.json lus (Uno, Mega), forme calculée (Pico)', JSON.stringify(vc.paquets.uno?.erreur));
    check(demandes.includes('uno') && demandes.includes('arduino-uno'), 'carte : type exact demandé d\'abord, paquet de la table ensuite', demandes.join());
    const axU = M.axesDePiece(dc.pieces[0], vc);
    check(axU?.['fixation-1']?.dir === 'z' && axU?.usb && axU?.dessous, 'Uno : axes fixation-1, usb, dessous', JSON.stringify(Object.keys(axU ?? {})));
    const axW = M.axesDePiece(dc.pieces[3], vc);
    check(axW?.dessous && JSON.stringify(axW) === JSON.stringify(M.axesDePiece(dc.pieces[2], vc)), 'Pico W : mêmes axes que le Pico');
    const pbc = M.problemesVolumes(dc, vc).map((q) => `${q.target}:${q.code}`).join();
    check(pbc === '', 'cartes : aucune carte sans volume (Nano comprise)', pbc);
    // Nano : son paquet `arduino-nano`, mêmes axes nommés que le Uno, sa puce.
    check(demandes.includes('nano') && demandes.includes('arduino-nano'), 'Nano : type exact demandé d\'abord, puis `arduino-nano`', demandes.join());
    const axN = Object.keys(M.axesDePiece(dc.pieces[6], vc) ?? {}).sort().join();
    check(axN === 'dessous,fixation-1,fixation-2,fixation-3,fixation-4,patte-1,usb', 'Nano : axes fixation-1 à 4, patte-1, usb, dessous', axN);
    const idsN = Object.values(vc.paquets.nano?.model?.assemblies ?? {}).flatMap((a) => a.pieces).map((p) => String(p.id ?? p.name ?? ''));
    check(idsN.length === 16 && idsN.some((i) => i.includes('atmega328p')), 'Nano : 16 pièces, puce atmega328p', `${idsN.length} : ${idsN.join()}`);
    const kc = M.montageCinematique(dc, vc);
    check(!kc.problems.some((q) => q.code === 'axe-absent'), 'encastrement sur fixation-1 / dessous : axes trouvés', JSON.stringify(kc.problems));
  } else {
    console.log('A2. ⚠ paquets de cartes absents de Kompix Editor : étage sauté');
  }
} else {
  console.log('A. ⚠ dépôt de Kompix Editor absent : robot sauté (KOMPIX_EDITOR pour l\'indiquer)');
}

// ------------------------------------------------ B. cas propres à Kablix
console.log('B. paquets fabriqués');
const kompix = async (manifeste, fichiers = {}) => {
  const z = new JSZip();
  z.file('manifest.json', JSON.stringify(manifeste));
  for (const [n, c] of Object.entries(fichiers)) z.file(n, c);
  return z.generateAsync({ type: 'uint8array' });
};
const ensemble = (axes, pieces = []) => ({ source: 'test', box: { x: 10, y: 10, z: 10 }, axes, pieces });
const servo = await kompix({ type: 'servo', model3d: 'model3d.json' }, {
  'model3d.json': JSON.stringify({ assemblies: { servo: ensemble({ horn: { x: 5, y: 2, z: 20, dir: 'z' } },
    [{ name: 'corps', plan: 'dessus', mat: 'pla', ep: 20, pos: { x: 0, y: 0, z: 0 }, w: 10, h: 10, poly: [], mesh: 'meshes/servo.stl' }]) } }),
  'meshes/servo.stl': 'solid s\nendsolid s\n',
});
const vs = await M.volumeDePaquet(servo);
check(vs.type === 'servo' && vs.origine === 'model3d', 'paquet model3d lu');
check(typeof vs.maillages?.['meshes/servo.stl'] === 'string', 'maillage du paquet joint en base64');

const forme = await kompix({ type: 'came', shape: 'shape.mjs', params: [{ name: 'r', value: 7 }] }, {
  'shape.mjs': 'export default function shape(p) { return { width: 10, height: 10, svg: "", pins: [], model3d: { assemblies: { came: { source: "s", box: { x: 1, y: 1, z: 1 }, axes: { arbre: { x: p.r, y: 0, z: 0, dir: "z" } }, pieces: [] } } } }; }',
});
const vf = await M.volumeDePaquet(forme);
check(vf.origine === 'shape' && M.axesDuModele(vf.model).arbre?.x === 7, 'shape.mjs lancé avec la valeur par défaut des propriétés', JSON.stringify(vf));

const boucle = await kompix({ type: 'boucle', shape: 'shape.mjs' }, { 'shape.mjs': 'export default function shape() { for (;;) {} }' });
const t0 = Date.now();
const vb = await M.volumeDePaquet(boucle, 200);
check(!vb.model && /timed out/i.test(vb.erreur ?? '') && Date.now() - t0 < 3000, 'boucle sans fin : arrêtée au délai, sans lever', vb.erreur);

const imp = await kompix({ type: 'imp', shape: 'shape.mjs' }, { 'shape.mjs': 'import fs from "node:fs";\nexport default () => ({})' });
check(/imports are not allowed/.test((await M.volumeDePaquet(imp)).erreur ?? ''), 'import dans shape.mjs refusé');

const plat = await kompix({ type: 'plat' });
const vp = await M.volumeDePaquet(plat);
check(vp.type === 'plat' && !vp.model && !vp.erreur, 'paquet à plat : ni volume ni erreur');
check(!!(await M.volumeDePaquet(new Uint8Array([1, 2, 3]))).erreur, 'paquet illisible : erreur, sans lever');

// Document fabriqué : servo (paquet), araignée (élément intégré), plat, fichier.
const brut = {
  format: 'kablix-system', version: 1,
  pieces: [
    { id: 'base', source: { kind: 'fichier', path: 'meshes/base.stl' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } },
    { id: 's', source: { kind: 'kompix', type: 'servo' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } },
    { id: 'sm', source: { kind: 'kompix', type: 'servo' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 }, miroir: true } },
    { id: 'robot', source: { kind: 'kompix', type: 'araignee' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } },
    { id: 'p', source: { kind: 'kompix', type: 'plat' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } },
    { id: 'x', source: { kind: 'kompix', type: 'inconnu' }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } },
  ],
  liaisons: [
    { id: 'E', type: 'encastrement', a: { piece: 's' }, b: { piece: 'base' } },
    { id: 'P', type: 'pivot', a: { piece: 'p' }, b: { piece: 's', axe: 'horn' } },
  ],
};
const { systeme: doc } = M.lireSysteme(brut);
const lib = new Map([['servo', servo], ['plat', plat]]);
const v = await M.volumesDuSysteme(doc, (t) => lib.get(t), [{ path: 'meshes/base.stl', data: new Uint8Array([1]) }]);
check(Object.keys(v.paquets).sort().join() === 'plat,servo', 'un paquet par type, types absents de la bibliothèque non lus');
const piece = (id) => doc.pieces.find((q) => q.id === id);
check(M.volumeDePiece(piece('s'), v).de === 'paquet', 'servo : le paquet passe avant tout');
check(M.volumeDePiece(piece('robot'), v).de === 'integre', 'araignée : élément intégré de Kablix');
check(M.axesDePiece(piece('robot'), v)?.['coxa-gh']?.dir === 'z', 'araignée : axes de ses assemblages');
check(M.volumeDePiece(piece('base'), v).de === 'fichier' && v.fichiers['meshes/base.stl'].format === 'stl', 'pièce fichier : maillage stl');
check(M.axesDePiece(piece('base'), v) === undefined, 'pièce fichier : pas d\'axe nommé');
const ax = M.axesDePiece(piece('s'), v).horn;
const axm = M.axesDePiece(piece('sm'), v).horn;
check(ax.x === 5 && axm.x === -5 && axm.y === 2 && axm.z === 20 && axm.dir === 'z', 'miroir : X du point retourné, direction gardée', JSON.stringify(axm));
const pbs = M.problemesVolumes(doc, v).map((q) => `${q.target}:${q.code}`).sort().join();
check(pbs === 'p:paquet-sans-volume,x:paquet-absent', 'pièces sans volume signalées', pbs);
const kin = M.montageCinematique(doc, v);
check(kin.problems.length === 0 && kin.tree.joints.P?.type === 'pivot', 'pivot sur l\'axe horn du paquet accepté', JSON.stringify(kin.problems));
// Paquet du même type qu'un élément intégré à volume : le paquet l'emporte.
const araigneePaquet = await kompix({ type: 'araignee' }, { 'model3d.json': JSON.stringify({ assemblies: { a: ensemble({ seul: { x: 1, y: 1, z: 1 } }) } }) });
const va = await M.volumesDuSysteme(doc, (t) => (t === 'araignee' ? araigneePaquet : lib.get(t)), []);
check(M.volumeDePiece(piece('robot'), va).de === 'paquet' && 'seul' in M.axesDePiece(piece('robot'), va), 'type intégré à volume : le paquet de bibliothèque passe devant');
const sansPaquet = M.montageCinematique(doc, { paquets: {}, fichiers: {} });
check(sansPaquet.problems.some((q) => q.code === 'axe-absent' && q.target === 'P'), 'paquet du servo absent : axe-absent', JSON.stringify(sansPaquet.problems));

// Version minimale du paquet (recette A8.2 : servo 2026.11.0 resté dans la
// bibliothèque, radar qui balayait à l'envers). Paquet plus ancien : monté,
// défaut `paquet-ancien` ; même version ou plus récent : rien.
check(M.comparerVersions('2026.11.0', '2026.12.0') < 0 && M.comparerVersions('2026.12.1', '2026.12.0') > 0
  && M.comparerVersions('2027.1.0', '2026.12.9') > 0 && M.comparerVersions('2026.12', '2026.12.0') === 0, 'versions calver comparées segment par segment');
const docVersion = (version) => M.lireSysteme({ format: 'kablix-system', version: 1, pieces: [
  { id: 's', source: { kind: 'kompix', type: 'servo', ...(version ? { version } : {}) }, pose: { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } } },
], liaisons: [] }).systeme;
check(docVersion('2026.12.0').pieces[0].source.version === '2026.12.0' && docVersion('pas une version').pieces[0].source.version === undefined, 'version du paquet lue dans system.json, texte invalide ignoré');
for (const [lue, attendue, code] of [['2026.11.0', '2026.12.0', 's:paquet-ancien'], ['2026.12.0', '2026.12.0', ''], ['2026.12.1', '2026.12.0', ''], [undefined, '2026.12.0', ''], ['2026.11.0', undefined, '']]) {
  const vv = { paquets: { servo: { ...vs, ...(lue ? { version: lue } : { version: undefined }) } }, fichiers: {} };
  const d = docVersion(attendue);
  const r = M.problemesVolumes(d, vv).map((q) => `${q.target}:${q.code}`).join();
  check(r === code && M.volumeDePiece(d.pieces[0], vv).de === 'paquet', `paquet ${lue ?? '(sans version)'} pour ${attendue ?? '(rien d\'attendu)'} : ${code || 'aucun défaut'}, pièce montée`, r);
}
const servoVersionne = await kompix({ type: 'servo', version: '2026.11.0', model3d: 'model3d.json' }, { 'model3d.json': JSON.stringify({ assemblies: { servo: ensemble({ horn: { x: 0, y: 0, z: 1, dir: 'z' } }) } }) });
check((await M.volumeDePaquet(servoVersionne)).version === '2026.11.0', 'version du paquet lue dans son manifest.json');

// B2. Forme calculée avec les propriétés du composant de la feuille (relecture
// C6ao, 25/12/2026 : un transistor posé en TO-220 sortait en TO-92 en 3D).
const came = await kompix({ type: 'came', shape: 'shape.mjs', params: [
  { name: 'r', type: 'number', value: 7, min: 1, max: 20 },
  { name: 'forme', type: 'enum', value: 'a', choices: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] },
] }, {
  'shape.mjs': 'export default function shape(p) { return { width: 10, height: 10, svg: "", pins: [], model3d: { assemblies: { came: { source: p.forme, box: { x: 1, y: 1, z: 1 }, axes: { arbre: { x: p.r, y: 0, z: 0, dir: "z" } }, pieces: [] } } } }; }',
});
const pose0 = { pos: { x: 0, y: 0, z: 0 }, rot: { x: 0, y: 0, z: 0 } };
const docCames = { format: 'kablix-system', version: 1, liaisons: [], pieces: ['C1', 'C2', 'C3', 'C4', 'C5'].map((r) => ({ id: r.toLowerCase(), ref: r, source: { kind: 'kompix', type: 'came' }, pose: pose0 })) };
const feuille = { C1: { prm_r: '9' }, C2: { r: '50' }, C3: { forme: 'z' }, C4: { forme: 'b', r: '7' }, C5: { r: '7' } };
const vc = await M.volumesDuSysteme(docCames, (t) => (t === 'came' ? came : undefined), [], undefined, undefined, (r) => feuille[r]);
const arbre = (id) => M.axesDePiece(docCames.pieces.find((q) => q.id === id), vc)?.arbre?.x;
check(arbre('c1') === 9 && vc.parPiece?.c1?.origine === 'shape', 'forme calculée : `prm_r` de la feuille repris (9, pas 7)', JSON.stringify(vc.parPiece));
check(arbre('c2') === 7 && !vc.parPiece?.c2, 'forme calculée : nombre hors bornes refusé, défaut gardé');
check(!vc.parPiece?.c3, 'forme calculée : choix absent de la liste refusé');
check(vc.parPiece?.c4?.model?.assemblies?.came?.source === 'b' && arbre('c4') === 7, 'forme calculée : choix de la liste repris');
check(!vc.parPiece?.c5 && Object.keys(vc.parPiece ?? {}).sort().join() === 'c1,c4', 'forme calculée : rien de neuf = volume du type, pas de copie');
const sansFeuille = await M.volumesDuSysteme(docCames, (t) => (t === 'came' ? came : undefined), []);
check(!sansFeuille.parPiece && arbre('c1') === 9, 'sans feuille : volume du type seul');
const vservo = await M.volumesDuSysteme({ ...docCames, pieces: [{ id: 's', ref: 'M1', source: { kind: 'kompix', type: 'servo' }, pose: pose0 }] }, (t) => (t === 'servo' ? servo : undefined), [], undefined, undefined, () => ({ r: '3' }));
check(!vservo.parPiece, 'paquet model3d : jamais de volume par pièce');
// Le vrai transistor générique de Kompix Editor (C6ao) : TO-220 ≠ TO-92.
const transistor = editeur && join(editeur, 'components/transistor.kompix');
if (transistor && existsSync(transistor)) {
  const octetsT = readFileSync(transistor);
  const boite = (v) => Object.values(v.model?.assemblies ?? {}).map((a) => `${a.box.x}x${a.box.y}x${a.box.z}`).join();
  const t92 = await M.volumeDePaquet(octetsT);
  const t220 = await M.volumeDePaquet(octetsT, undefined, { pkg: 'to220', symbol: 'nmos' });
  check(t92.origine === 'shape' && t220.propre === true && boite(t220) !== boite(t92), `transistor.kompix : TO-220 (${boite(t220)}) ≠ TO-92 (${boite(t92)})`, JSON.stringify(t220.erreur));
  const docT = { ...docCames, pieces: [{ id: 'q', ref: 'Q1', source: { kind: 'kompix', type: 'transistor' }, pose: pose0 }] };
  const vt = await M.volumesDuSysteme(docT, (t) => (t === 'transistor' ? octetsT : undefined), [], undefined, undefined, () => ({ pkg: 'to220', symbol: 'npn', text: 'TIP120' }));
  check(boite(vt.parPiece?.q ?? {}) === boite(t220) && M.volumeDePiece(docT.pieces[0], vt).de === 'paquet', 'transistor posé en TO-220 sur la feuille : volume TO-220 dans la vue 3D');
} else {
  console.log('  (transistor.kompix de Kompix Editor absent : cas réel sauté)');
}

// La vraie carte microSD de Kompix Editor (C6ap, relecture du 25/12/2026) :
// volume fixe, monté tel quel ; pattes du paquet = pattes de l'élément de Kablix.
const microsd = editeur && join(editeur, 'components/microsd.kompix');
if (microsd && existsSync(microsd)) {
  const octetsSd = readFileSync(microsd);
  const vsd = await M.volumeDePaquet(octetsSd, undefined, { prm_x: '1' });
  const pieces = Object.values(vsd.model?.assemblies ?? {}).flatMap((a) => a.pieces);
  check(vsd.type === 'microsd' && vsd.origine === 'model3d' && !vsd.propre && pieces.length === 11, `microsd.kompix : volume fixe, ${pieces.length} pièces`, JSON.stringify(vsd.erreur));
  const docSd = { ...docCames, pieces: [{ id: 'sd', ref: 'SD1', source: { kind: 'kompix', type: 'microsd' }, pose: pose0 }] };
  const vs = await M.volumesDuSysteme(docSd, (t) => (t === 'microsd' ? octetsSd : undefined), [], undefined, undefined, () => ({ x: '40' }));
  check(!vs.parPiece && M.volumeDePiece(docSd.pieces[0], vs).de === 'paquet' && M.problemesVolumes(docSd, vs).length === 0, 'carte microSD posée : volume du paquet, aucun défaut, pas de copie par pièce');
  const zip = await JSZip.loadAsync(octetsSd);
  const manif = JSON.parse(await zip.file('manifest.json').async('string'));
  const duPaquet = manif.pins.map((p) => `${p.name}@${p.x},${p.y}`).join(' ');
  const element = readFileSync(join(ROOT,'src/webview/composants/microsd-card-element.mts'), 'utf8');
  const deKablix = [...element.matchAll(/\{ name: '([^']+)', x: (\d+), y: (\d+)/g)].map((m) => `${m[1]}@${m[2]},${m[3]}`).join(' ');
  check(duPaquet === deKablix, 'microsd.kompix : mêmes pattes, même ordre que `kablix-microsd-card`', `${duPaquet} ≠ ${deKablix}`);
} else {
  console.log('  (microsd.kompix de Kompix Editor absent : cas réel sauté)');
}

// La vraie batterie externe de Kompix Editor (C6aq, relecture du 25/12/2026) :
// volume fixe monté tel quel ; pattes et attributs = ceux de Kablix.
const powerbank = editeur && join(editeur, 'components/powerbank.kompix');
if (powerbank && existsSync(powerbank)) {
  const octetsPb = readFileSync(powerbank);
  const vpb = await M.volumeDePaquet(octetsPb, undefined, { capacity: '20000' });
  const pieces = Object.values(vpb.model?.assemblies ?? {}).flatMap((a) => a.pieces);
  check(vpb.type === 'powerbank' && vpb.origine === 'model3d' && !vpb.propre && pieces.length === 12, `powerbank.kompix : volume fixe, ${pieces.length} pièces`, JSON.stringify(vpb.erreur));
  const docPb = { ...docCames, pieces: [{ id: 'pb', ref: 'PB1', source: { kind: 'kompix', type: 'powerbank' }, pose: pose0 }] };
  const vs = await M.volumesDuSysteme(docPb, (t) => (t === 'powerbank' ? octetsPb : undefined), [], undefined, undefined, () => ({ capacity: '20000', maxcurrent: '3' }));
  check(!vs.parPiece && M.volumeDePiece(docPb.pieces[0], vs).de === 'paquet' && M.problemesVolumes(docPb, vs).length === 0, 'batterie externe posée : volume du paquet, aucun défaut, pas de copie par pièce');
  const zip = await JSZip.loadAsync(octetsPb);
  const manif = JSON.parse(await zip.file('manifest.json').async('string'));
  const duPaquet = manif.pins.map((p) => `${p.name}@${p.x},${p.y}`).join(' ');
  const element = readFileSync(join(ROOT,'src/webview/composants/powerbank-element.mts'), 'utf8');
  const deKablix = [...element.matchAll(/\{ name: '([^']+)', x: (\d+), y: (\d+)/g)].map((m) => `${m[1]}@${m[2]},${m[3]}`).join(' ');
  check(duPaquet === deKablix, 'powerbank.kompix : mêmes pattes, même ordre que `kablix-powerbank`', `${duPaquet} ≠ ${deKablix}`);
  // Attributs du catalogue de Kablix (hors `etiquette`, propre aux instruments de mesure).
  const catalogue = readFileSync(join(ROOT,'src/webview/diagram/catalog.mts'), 'utf8');
  const ligne = catalogue.slice(catalogue.indexOf("type: 'powerbank'")).match(/attrs: \{([^}]*)\}/)?.[1] ?? '';
  const attrsKablix = Object.fromEntries([...ligne.matchAll(/(\w+): '([^']*)'/g)].map((m) => [m[1], m[2]]).filter(([k]) => k !== 'etiquette'));
  check(JSON.stringify(attrsKablix) === JSON.stringify(manif.attrs), 'powerbank.kompix : mêmes attributs par défaut que le catalogue de Kablix', `${JSON.stringify(manif.attrs)} ≠ ${JSON.stringify(attrsKablix)}`);
} else {
  console.log('  (powerbank.kompix de Kompix Editor absent : cas réel sauté)');
}

// La vraie alimentation de laboratoire de Kompix Editor (C6av, relecture du
// 25/12/2026) : volume fixe monté tel quel ; pattes (cotes décimales) et
// attributs = ceux de Kablix, hors `etiquette`.
const alim = editeur && join(editeur, 'components/alim.kompix');
if (alim && existsSync(alim)) {
  const octetsAl = readFileSync(alim);
  const val = await M.volumeDePaquet(octetsAl, undefined, { voltage: '5', maxcurrent: '1' });
  const pieces = Object.values(val.model?.assemblies ?? {}).flatMap((a) => a.pieces);
  check(val.type === 'alim' && val.origine === 'model3d' && !val.propre && pieces.length === 7, `alim.kompix : volume fixe, ${pieces.length} pièces`, JSON.stringify(val.erreur));
  const docAl = { ...docCames, pieces: [{ id: 'al', ref: 'AL1', source: { kind: 'kompix', type: 'alim' }, pose: pose0 }] };
  const vs = await M.volumesDuSysteme(docAl, (t) => (t === 'alim' ? octetsAl : undefined), [], undefined, undefined, () => ({ voltage: '12', maxcurrent: '2' }));
  check(!vs.parPiece && M.volumeDePiece(docAl.pieces[0], vs).de === 'paquet' && M.problemesVolumes(docAl, vs).length === 0, 'alimentation posée : volume du paquet, aucun défaut, pas de copie par pièce');
  const zip = await JSZip.loadAsync(octetsAl);
  const manif = JSON.parse(await zip.file('manifest.json').async('string'));
  const duPaquet = manif.pins.map((p) => `${p.name}@${p.x},${p.y}`).join(' ');
  const element = readFileSync(join(ROOT,'src/webview/composants/alim-element.mts'), 'utf8');
  const deKablix = [...element.matchAll(/\{ name: '([^']+)', x: ([\d.]+), y: ([\d.]+)/g)].map((m) => `${m[1]}@${Number(m[2])},${Number(m[3])}`).join(' ');
  check(duPaquet === deKablix, 'alim.kompix : mêmes pattes, même ordre que `kablix-alim`', `${duPaquet} ≠ ${deKablix}`);
  const catalogue = readFileSync(join(ROOT,'src/webview/diagram/catalog.mts'), 'utf8');
  const ligne = catalogue.slice(catalogue.indexOf("type: 'alim'")).match(/attrs: \{([^}]*)\}/)?.[1] ?? '';
  const attrsKablix = Object.fromEntries([...ligne.matchAll(/(\w+): '([^']*)'/g)].map((m) => [m[1], m[2]]).filter(([k]) => k !== 'etiquette'));
  check(JSON.stringify(attrsKablix) === JSON.stringify(manif.attrs), 'alim.kompix : mêmes attributs par défaut que le catalogue de Kablix', `${JSON.stringify(manif.attrs)} ≠ ${JSON.stringify(attrsKablix)}`);
} else {
  console.log('  (alim.kompix de Kompix Editor absent : cas réel sauté)');
}

// Le vrai générateur BF de Kompix Editor (C6aw, relecture du 25/12/2026) :
// volume fixe de 13 pièces monté tel quel ; pattes et cinq attributs = ceux de
// Kablix, hors `etiquette` (valeurs ET ordre du catalogue).
const gbf = editeur && join(editeur, 'components/gbf.kompix');
if (gbf && existsSync(gbf)) {
  const octetsGb = readFileSync(gbf);
  const vgb = await M.volumeDePaquet(octetsGb, undefined, { frequency: '1000', amplitude: '5', offset: '0', duty: '50', waveform: 'sinus' });
  const pieces = Object.values(vgb.model?.assemblies ?? {}).flatMap((a) => a.pieces);
  check(vgb.type === 'gbf' && vgb.origine === 'model3d' && !vgb.propre && pieces.length === 13, `gbf.kompix : volume fixe, ${pieces.length} pièces`, JSON.stringify(vgb.erreur));
  const docGb = { ...docCames, pieces: [{ id: 'gb', ref: 'GB1', source: { kind: 'kompix', type: 'gbf' }, pose: pose0 }] };
  const vs = await M.volumesDuSysteme(docGb, (t) => (t === 'gbf' ? octetsGb : undefined), [], undefined, undefined, () => ({ frequency: '50', amplitude: '3', offset: '1.5', duty: '25', waveform: 'carre' }));
  check(!vs.parPiece && M.volumeDePiece(docGb.pieces[0], vs).de === 'paquet' && M.problemesVolumes(docGb, vs).length === 0, 'générateur BF posé : volume du paquet, aucun défaut, pas de copie par pièce');
  const zip = await JSZip.loadAsync(octetsGb);
  const manif = JSON.parse(await zip.file('manifest.json').async('string'));
  const duPaquet = manif.pins.map((p) => `${p.name}@${p.x},${p.y}`).join(' ');
  const element = readFileSync(join(ROOT,'src/webview/composants/gbf-element.mts'), 'utf8');
  const deKablix = [...element.matchAll(/\{ name: '([^']+)', x: ([\d.]+), y: ([\d.]+)/g)].map((m) => `${m[1]}@${Number(m[2])},${Number(m[3])}`).join(' ');
  check(duPaquet === deKablix, 'gbf.kompix : mêmes pattes, même ordre que `kablix-gbf`', `${duPaquet} ≠ ${deKablix}`);
  const catalogue = readFileSync(join(ROOT,'src/webview/diagram/catalog.mts'), 'utf8');
  const ligne = catalogue.slice(catalogue.indexOf("type: 'gbf'")).match(/attrs: \{([^}]*)\}/)?.[1] ?? '';
  const attrsKablix = Object.fromEntries([...ligne.matchAll(/(\w+): '([^']*)'/g)].map((m) => [m[1], m[2]]).filter(([k]) => k !== 'etiquette'));
  check(JSON.stringify(attrsKablix) === JSON.stringify(manif.attrs), 'gbf.kompix : mêmes attributs par défaut que le catalogue de Kablix (valeurs et ordre)', `${JSON.stringify(manif.attrs)} ≠ ${JSON.stringify(attrsKablix)}`);
  check(manif.kind === 'analog-source', 'gbf.kompix : même `kind` que le catalogue (`analog-source`)', manif.kind);
} else {
  console.log('  (gbf.kompix de Kompix Editor absent : cas réel sauté)');
}

// Le vrai multimètre de Kompix Editor (C6ax, relecture du 25/12/2026) : volume
// fixe de 6 pièces, le même en tension et en courant (Kablix teint la coque
// sur la feuille, pas le volume) ; pattes, attribut `mode` et `kind` = Kablix.
const multimetre = editeur && join(editeur, 'components/multimetre.kompix');
if (multimetre && existsSync(multimetre)) {
  const octetsMm = readFileSync(multimetre);
  const vmm = await M.volumeDePaquet(octetsMm, undefined, { mode: 'voltage' });
  const pieces = Object.values(vmm.model?.assemblies ?? {}).flatMap((a) => a.pieces);
  check(vmm.type === 'multimetre' && vmm.origine === 'model3d' && !vmm.propre && pieces.length === 6, `multimetre.kompix : volume fixe, ${pieces.length} pièces`, JSON.stringify(vmm.erreur));
  const docMm = { ...docCames, pieces: [{ id: 'mm', ref: 'MM1', source: { kind: 'kompix', type: 'multimetre' }, pose: pose0 }] };
  const vs = await M.volumesDuSysteme(docMm, (t) => (t === 'multimetre' ? octetsMm : undefined), [], undefined, undefined, () => ({ mode: 'current' }));
  check(!vs.parPiece && M.volumeDePiece(docMm.pieces[0], vs).de === 'paquet' && M.problemesVolumes(docMm, vs).length === 0, 'multimètre posé en ampèremètre : volume du paquet, aucun défaut, pas de copie par pièce');
  const zip = await JSZip.loadAsync(octetsMm);
  const manif = JSON.parse(await zip.file('manifest.json').async('string'));
  const duPaquet = manif.pins.map((p) => `${p.name}@${p.x},${p.y}`).join(' ');
  const element = readFileSync(join(ROOT,'src/webview/composants/multimetre-element.mts'), 'utf8');
  const deKablix = [...element.matchAll(/\{ name: '([^']+)', x: ([\d.]+), y: ([\d.]+)/g)].map((m) => `${m[1]}@${Number(m[2])},${Number(m[3])}`).join(' ');
  check(duPaquet === deKablix, 'multimetre.kompix : mêmes pattes, même ordre que `kablix-multimetre`', `${duPaquet} ≠ ${deKablix}`);
  const catalogue = readFileSync(join(ROOT,'src/webview/diagram/catalog.mts'), 'utf8');
  const ligne = catalogue.slice(catalogue.indexOf("type: 'multimetre'")).match(/attrs: \{([^}]*)\}/)?.[1] ?? '';
  const attrsKablix = Object.fromEntries([...ligne.matchAll(/(\w+): '([^']*)'/g)].map((m) => [m[1], m[2]]).filter(([k]) => k !== 'etiquette'));
  check(JSON.stringify(attrsKablix) === JSON.stringify(manif.attrs), 'multimetre.kompix : même attribut par défaut que le catalogue de Kablix (`mode` `voltage`)', `${JSON.stringify(manif.attrs)} ≠ ${JSON.stringify(attrsKablix)}`);
  check(manif.kind === 'meter', 'multimetre.kompix : même `kind` que le catalogue (`meter`)', manif.kind);
} else {
  console.log('  (multimetre.kompix de Kompix Editor absent : cas réel sauté)');
}

// Le vrai oscilloscope de Kompix Editor (C6ay, relecture du 26/12/2026) : volume
// fixe de 8 pièces quels que soient les réglages (la trace reste sur la feuille) ;
// pattes, neuf attributs (valeurs et ordre), choix Volts/div et `kind` = Kablix.
const oscillo = editeur && join(editeur, 'components/oscillo.kompix');
if (oscillo && existsSync(oscillo)) {
  const octetsOs = readFileSync(oscillo);
  const vos = await M.volumeDePaquet(octetsOs, undefined, { voltsdiv: '1', sdiv: '1' });
  const pieces = Object.values(vos.model?.assemblies ?? {}).flatMap((a) => a.pieces);
  check(vos.type === 'oscillo' && vos.origine === 'model3d' && !vos.propre && pieces.length === 8, `oscillo.kompix : volume fixe, ${pieces.length} pièces`, JSON.stringify(vos.erreur));
  const docOs = { ...docCames, pieces: [{ id: 'os', ref: 'OS1', source: { kind: 'kompix', type: 'oscillo' }, pose: pose0 }] };
  const vs = await M.volumesDuSysteme(docOs, (t) => (t === 'oscillo' ? octetsOs : undefined), [], undefined, undefined, () => ({ voltsdiv: '5', sdiv: '0.001', triggeredge: 'falling' }));
  check(!vs.parPiece && M.volumeDePiece(docOs.pieces[0], vs).de === 'paquet' && M.problemesVolumes(docOs, vs).length === 0, 'oscilloscope réglé autrement (5 V/div, 1 ms/div, front descendant) : volume du paquet, aucun défaut, pas de copie par pièce');
  const zip = await JSZip.loadAsync(octetsOs);
  const manif = JSON.parse(await zip.file('manifest.json').async('string'));
  const duPaquet = manif.pins.map((p) => `${p.name}@${p.x},${p.y}`).join(' ');
  const element = readFileSync(join(ROOT,'src/webview/composants/oscillo-element.mts'), 'utf8');
  const deKablix = [...element.matchAll(/\{ name: '([^']+)', x: ([\d.]+), y: ([\d.]+)/g)].map((m) => `${m[1]}@${Number(m[2])},${Number(m[3])}`).join(' ');
  check(duPaquet === deKablix, 'oscillo.kompix : mêmes pattes, même ordre que `kablix-oscillo`', `${duPaquet} ≠ ${deKablix}`);
  const catalogue = readFileSync(join(ROOT,'src/webview/diagram/catalog.mts'), 'utf8');
  const bloc = catalogue.slice(catalogue.indexOf("type: 'oscillo'"));
  const ligne = bloc.match(/attrs: \{([^}]*)\}/)?.[1] ?? '';
  const attrsKablix = Object.fromEntries([...ligne.matchAll(/(\w+): '([^']*)'/g)].map((m) => [m[1], m[2]]).filter(([k]) => k !== 'etiquette'));
  check(JSON.stringify(attrsKablix) === JSON.stringify(manif.attrs), 'oscillo.kompix : mêmes neuf attributs par défaut que le catalogue de Kablix (valeurs et ordre)', `${JSON.stringify(manif.attrs)} ≠ ${JSON.stringify(attrsKablix)}`);
  const choixKablix = bloc.match(/attr: 'voltsdiv'[^\]]*options: \[([^\]]*)\]/)?.[1].match(/'([^']*)'/g)?.map((s) => s.slice(1, -1)).join(',');
  const choixPaquet = manif.params.find((p) => p.name === 'voltsdiv')?.choices?.map((c) => c.value).join(',');
  check(choixKablix === choixPaquet, 'oscillo.kompix : mêmes choix Volts/div que Kablix', `${choixPaquet} ≠ ${choixKablix}`);
  check(manif.kind === 'scope', 'oscillo.kompix : même `kind` que le catalogue (`scope`)', manif.kind);
} else {
  console.log('  (oscillo.kompix de Kompix Editor absent : cas réel sauté)');
}

// La vraie sonde logique de Kompix Editor (C6az, relecture du 26/12/2026) : volume
// fixe de 5 pièces quelle que soit la voie (couleur fixe en 3D) ; patte G, deux
// attributs, choix de couleur = palette des voies de Kablix ; `fenetre` (réglage
// global de l'éditeur) hors paquet ; `kind` = Kablix.
const sonde = editeur && join(editeur, 'components/sonde-logique.kompix');
if (sonde && existsSync(sonde)) {
  const octetsSo = readFileSync(sonde);
  const vso = await M.volumeDePaquet(octetsSo, undefined, { voie: '' });
  const pieces = Object.values(vso.model?.assemblies ?? {}).flatMap((a) => a.pieces);
  check(vso.type === 'sonde-logique' && vso.origine === 'model3d' && !vso.propre && pieces.length === 5, `sonde-logique.kompix : volume fixe, ${pieces.length} pièces`, JSON.stringify(vso.erreur));
  const docSo = { ...docCames, pieces: [{ id: 'so', ref: 'SL1', source: { kind: 'kompix', type: 'sonde-logique' }, pose: pose0 }] };
  const vs = await M.volumesDuSysteme(docSo, (t) => (t === 'sonde-logique' ? octetsSo : undefined), [], undefined, undefined, () => ({ voie: '3', accroche: 'D13' }));
  check(!vs.parPiece && M.volumeDePiece(docSo.pieces[0], vs).de === 'paquet' && M.problemesVolumes(docSo, vs).length === 0, 'sonde logique sur la voie 4 (vert foncé), accrochée : volume du paquet, aucun défaut, pas de copie par pièce');
  const zip = await JSZip.loadAsync(octetsSo);
  const manif = JSON.parse(await zip.file('manifest.json').async('string'));
  const duPaquet = manif.pins.map((p) => `${p.name}@${p.x},${p.y}`).join(' ');
  const element = readFileSync(join(ROOT,'src/webview/composants/sonde-logique-element.mts'), 'utf8');
  const pin = element.match(/SONDE_PIN = \{ x: ([\d.]+), y: ([\d.]+) \}/);
  const deKablix = pin ? `G@${Number(pin[1])},${Number(pin[2])}` : '?';
  check(duPaquet === deKablix, 'sonde-logique.kompix : même patte que `kablix-sonde-logique` (G sur SONDE_PIN)', `${duPaquet} ≠ ${deKablix}`);
  const catalogue = readFileSync(join(ROOT,'src/webview/diagram/catalog.mts'), 'utf8');
  const bloc = catalogue.slice(catalogue.indexOf("type: 'sonde-logique'"));
  const ligne = bloc.match(/attrs: \{([^}]*)\}/)?.[1] ?? '';
  const attrsKablix = Object.fromEntries([...ligne.matchAll(/(\w+): '([^']*)'/g)].map((m) => [m[1], m[2]]).filter(([k]) => k !== 'etiquette'));
  check(JSON.stringify(attrsKablix) === JSON.stringify(manif.attrs), 'sonde-logique.kompix : mêmes attributs par défaut que le catalogue de Kablix (`voie`, `accroche`, vides)', `${JSON.stringify(manif.attrs)} ≠ ${JSON.stringify(attrsKablix)}`);
  const voies = readFileSync(join(ROOT,'src/webview/voies-couleurs.mts'), 'utf8');
  const noms = voies.match(/NOMS_VOIES = \[([^\]]*)\]/)?.[1].match(/'([^']*)'/g)?.map((s) => s.slice(1, -1)) ?? [];
  const attendus = ['', ...noms.map((_, i) => String(i))].join(',') + ' | ' + noms.join(',');
  const choix = manif.params.find((p) => p.name === 'voie')?.choices ?? [];
  const obtenus = choix.map((c) => c.value).join(',') + ' | ' + choix.filter((c) => c.value !== '').map((c) => c.label).join(',');
  check(noms.length === 8 && obtenus === attendus, 'sonde-logique.kompix : choix de couleur = « attribuée à la pose » + les huit voies de Kablix (indices et noms)', `${obtenus} ≠ ${attendus}`);
  check(!manif.params.some((p) => p.name === 'fenetre') && !('fenetre' in (manif.attrs ?? {})), 'sonde-logique.kompix : `fenetre` absente (réglage global de l\'éditeur, pas du projet)');
  check(manif.kind === 'logic-probe', 'sonde-logique.kompix : même `kind` que le catalogue (`logic-probe`)', manif.kind);
} else {
  console.log('  (sonde-logique.kompix de Kompix Editor absent : cas réel sauté)');
}

// Le vrai Grove Shield pour Pico de Kompix Editor (C6ba, relecture du 26/12/2026) :
// volume fixe de 19 pièces quel que soit le rail choisi ; 126 pattes dans l'ordre
// de `groveShieldPins()` ; attribut et choix `pwr` = catalogue ; `kind` = Kablix ;
// la Pico encastrée sur l'axe `socle` se pose sur le shield, pas dedans.
const grove = editeur && join(editeur, 'components/grove-pico.kompix');
const picoG = editeur && join(editeur, 'components/pico.kompix');
if (grove && existsSync(grove) && existsSync(picoG)) {
  const octetsGr = readFileSync(grove);
  const octetsPi = readFileSync(picoG);
  const vgr = await M.volumeDePaquet(octetsGr, undefined, { pwr: '3v3' });
  const pieces = Object.values(vgr.model?.assemblies ?? {}).flatMap((a) => a.pieces);
  check(vgr.type === 'grove-pico' && vgr.origine === 'model3d' && !vgr.propre && pieces.length === 19, `grove-pico.kompix : volume fixe, ${pieces.length} pièces`, JSON.stringify(vgr.erreur));
  const docGr = { ...docCames, pieces: [{ id: 'gr', ref: 'SH1', source: { kind: 'kompix', type: 'grove-pico' }, pose: pose0 }] };
  const vs = await M.volumesDuSysteme(docGr, (t) => (t === 'grove-pico' ? octetsGr : undefined), [], undefined, undefined, () => ({ pwr: '5v' }));
  check(!vs.parPiece && M.volumeDePiece(docGr.pieces[0], vs).de === 'paquet' && M.problemesVolumes(docGr, vs).length === 0, 'Grove Shield sur le rail 5 V : volume du paquet, aucun défaut, pas de copie par pièce');
  const zip = await JSZip.loadAsync(octetsGr);
  const manif = JSON.parse(await zip.file('manifest.json').async('string'));
  const duPaquet = manif.pins.map((q) => `${q.name}@${q.x},${q.y}`).join(' ');
  const deKablix = M.groveShieldPins().map((q) => `${q.name}@${q.x},${q.y}`).join(' ');
  check(manif.pins.length === 126 && duPaquet === deKablix, 'grove-pico.kompix : 126 pattes, mêmes noms, même place, même ordre que `groveShieldPins()`', `${manif.pins.length} pattes`);
  const catalogue = readFileSync(join(ROOT,'src/webview/diagram/catalog.mts'), 'utf8');
  const bloc = catalogue.slice(catalogue.indexOf("type: 'grove-pico'"));
  const ligne = bloc.match(/attrs: \{([^}]*)\}/)?.[1] ?? '';
  const attrsKablix = Object.fromEntries([...ligne.matchAll(/(\w+): '([^']*)'/g)].map((m) => [m[1], m[2]]).filter(([k]) => k !== 'etiquette'));
  check(JSON.stringify(attrsKablix) === JSON.stringify(manif.attrs), 'grove-pico.kompix : même attribut par défaut que le catalogue de Kablix (`pwr` `3v3`)', `${JSON.stringify(manif.attrs)} ≠ ${JSON.stringify(attrsKablix)}`);
  const choixKablix = bloc.match(/attr: 'pwr'[^\]]*options: \[([^\]]*)\]/)?.[1].match(/'([^']*)'/g)?.map((s) => s.slice(1, -1)).join(',');
  const choixPaquet = manif.params.find((q) => q.name === 'pwr')?.choices?.map((c) => c.value).join(',');
  check(choixKablix === choixPaquet, 'grove-pico.kompix : mêmes choix de rail que Kablix', `${choixPaquet} ≠ ${choixKablix}`);
  check(manif.kind === 'grove-shield', 'grove-pico.kompix : même `kind` que le catalogue (`grove-shield`)', manif.kind);
  // Pico enfichée : encastrement de son axe `dessous` (enfant `a`) sur l'axe `socle` du shield.
  const docEnf = { format: 'kablix-system', version: 1, pieces: [
    { id: 'gr', ref: 'SH1', source: { kind: 'kompix', type: 'grove-pico' }, pose: pose0 },
    { id: 'pi', ref: 'U1', source: { kind: 'kompix', type: 'pico' }, pose: pose0 },
  ], liaisons: [{ id: 'E', type: 'encastrement', a: { piece: 'pi', axe: 'dessous' }, b: { piece: 'gr', axe: 'socle' } }] };
  const ve = await M.volumesDuSysteme(docEnf, (t) => (t === 'grove-pico' ? octetsGr : t === 'pico' ? octetsPi : undefined), []);
  const axG = M.axesDePiece(docEnf.pieces[0], ve);
  check(axG?.socle?.dir === 'z' && axG?.dessous?.dir === 'z', 'grove-pico.kompix : axes `dessous` et `socle` vers le haut', JSON.stringify(Object.keys(axG ?? {})));
  const kc = M.montageCinematique(docEnf, ve);
  check(kc.problems.length === 0 && M.problemesVolumes(docEnf, ve).length === 0, 'Pico encastrée sur le socle du shield : aucun défaut', JSON.stringify(kc.problems));
  // L'axe `socle` est sur le dessus des deux barrettes femelles, à mi-chemin entre elles.
  const parNom = Object.fromEntries(pieces.map((q) => [q.name, q]));
  const haut = parNom['socle-haut'];
  const bas = parNom['socle-bas'];
  check(haut && bas && near(axG.socle.z, haut.pos.z + haut.ep / 2, 1e-3) && near(axG.socle.z, bas.pos.z + bas.ep / 2, 1e-3), `axe \`socle\` au ras du dessus des barrettes (${axG.socle.z} mm)`);
  check(haut && bas && near(axG.socle.x, haut.pos.x, 1e-3) && near(axG.socle.y, (haut.pos.y + bas.pos.y) / 2, 1e-3), 'axe `socle` centré entre les deux barrettes');
  // L'encastrement garde la pose du document (pas d'alignement d'axes, comme
  // dans Kompix Editor) : la Pico posée sur le socle y reste quand le shield bouge.
  const enHaut = { pos: { x: axG.socle.x, y: axG.socle.y, z: axG.socle.z }, rot: { x: 0, y: 0, z: 0 } };
  const leve = { pos: { x: 30, y: -20, z: 5 }, rot: { x: 0, y: 0, z: 0 } };
  const docPose = { ...docEnf, pieces: [{ ...docEnf.pieces[0] }, { ...docEnf.pieces[1], pose: enHaut }] };
  const kp = M.montageCinematique(docPose, ve);
  const solBase = M.solve(kp.tree, {}, { gr: leve }).poses.pi?.pos;
  check(kp.problems.length === 0 && solBase && near(solBase.z, axG.socle.z + 5, 1e-6) && near(solBase.x, axG.socle.x + 30, 1e-6), `Pico posée sur le socle : suit le shield déplacé (z ${solBase?.z} mm)`, JSON.stringify(solBase));
} else {
  console.log('  (grove-pico.kompix ou pico.kompix de Kompix Editor absent : cas réel sauté)');
}

// La vraie platine d'essai de Kompix Editor (C6bb, relecture du 26/12/2026) :
// forme calculée selon `size` ; pour chaque taille, mêmes trous (noms, place,
// ordre) et même cadre que `breadboardPins()` / `breadboardDims()` ; un trou
// percé par patte dans le plateau ; chaque platine de la feuille a son volume.
const platine = editeur && join(editeur, 'components/breadboard.kompix');
if (platine && existsSync(platine)) {
  const octetsBb = readFileSync(platine);
  const zip = await JSZip.loadAsync(octetsBb);
  const manif = JSON.parse(await zip.file('manifest.json').async('string'));
  const source = await zip.file(manif.shape).async('string');
  check(manif.kind === 'breadboard' && typeof manif.shape === 'string', 'breadboard.kompix : forme calculée, même `kind` que le catalogue (`breadboard`)', manif.kind);
  const tailles = Object.keys(M.BREADBOARD_SIZES);
  const choix = manif.params.find((q) => q.name === 'size')?.choices?.map((c) => c.value).join(',');
  check(choix === tailles.join(','), 'breadboard.kompix : mêmes tailles que Kablix (mini, half, full)', choix);
  check(manif.attrs?.size === 'half' && Object.keys(manif.attrs).length === 1, 'breadboard.kompix : même attribut par défaut que le catalogue (`size` `half`)', JSON.stringify(manif.attrs));
  const dimsMm = {};
  for (const size of tailles) {
    const r = M.lancerForme(source, { size });
    const duPaquet = r.pins.map((q) => `${q.name}@${q.x},${q.y}`).join(' ');
    const kablix = M.breadboardPins(size);
    const deKablix = kablix.map((q) => `${q.name}@${q.x},${q.y}`).join(' ');
    check(duPaquet === deKablix, `platine ${size} : ${kablix.length} trous, mêmes noms, même place, même ordre que \`breadboardPins()\``, `${r.pins.length} pattes`);
    const d = M.breadboardDims(size);
    check(r.width === d.width && r.height === d.height, `platine ${size} : même cadre que \`breadboardDims()\` (${d.width} × ${d.height} px)`, `${r.width} × ${r.height}`);
    const a = r.model3d.assemblies.breadboard;
    // Mini : un seul plateau, la rainure centrale est un trou de plus. Moyenne et
    // grande : quatre blocs percés (deux plateaux, deux rubans), rainure ouverte.
    const perces = a.pieces.filter((q) => /^(plateau|ruban)/.test(q.name));
    const trous = perces.reduce((s, q) => s + (q.holes?.length ?? 0), 0);
    const mini = perces.length === 1;
    check(mini === (size === 'mini') && trous === kablix.length + (mini ? 1 : 0), `platine ${size} : un trou par patte${mini ? ', plus la rainure' : ', sur quatre blocs'}`, `${perces.length} blocs, ${trous} trous`);
    check(near(a.box.x, d.width * 0.254, 1e-3) && near(a.box.y, d.height * 0.254, 1e-3), `platine ${size} : volume aux cotes du dessin (${a.box.x} × ${a.box.y} mm)`, JSON.stringify(a.box));
    // Bandes des rails : présentes seulement avec les rails.
    const rails = a.pieces.filter((q) => q.name.startsWith('rail-')).length;
    check((rails > 0) === M.BREADBOARD_SIZES[size].rails, `platine ${size} : bandes de rail ${M.BREADBOARD_SIZES[size].rails ? 'présentes' : 'absentes'}`, String(rails));
    dimsMm[size] = a.box.x;
  }
  // Deux platines de tailles différentes sur la feuille : chacune son volume.
  const docBb = { ...docCames, pieces: [
    { id: 'p1', ref: 'BB1', source: { kind: 'kompix', type: 'breadboard' }, pose: pose0 },
    { id: 'p2', ref: 'BB2', source: { kind: 'kompix', type: 'breadboard' }, pose: pose0 },
  ] };
  const feuilleBb = { BB1: { size: 'mini' }, BB2: { size: 'full' } };
  const vbb = await M.volumesDuSysteme(docBb, (t) => (t === 'breadboard' ? octetsBb : undefined), [], undefined, undefined, (r) => feuilleBb[r]);
  const largeur = (id) => vbb.parPiece?.[id]?.model?.assemblies?.breadboard?.box?.x;
  check(vbb.paquets.breadboard?.origine === 'shape' && near(largeur('p1'), dimsMm.mini, 1e-6) && near(largeur('p2'), dimsMm.full, 1e-6), `platines mini et grande sur la feuille : chacune son volume (${largeur('p1')} et ${largeur('p2')} mm)`, JSON.stringify(Object.keys(vbb.parPiece ?? {})));
  check(M.problemesVolumes(docBb, vbb).length === 0, 'platines posées : aucun défaut', JSON.stringify(M.problemesVolumes(docBb, vbb)));
  const axB = M.axesDePiece(docBb.pieces[0], vbb);
  check(axB?.dessus?.dir === 'z' && axB?.dessous?.dir === 'z' && near(axB.dessus.z, 8.5, 1e-6), `breadboard.kompix : axes \`dessus\` (z ${axB?.dessus?.z} mm) et \`dessous\` vers le haut`, JSON.stringify(axB));
} else {
  console.log('  (breadboard.kompix de Kompix Editor absent : cas réel sauté)');
}

// Les vraies variantes de la Pico de Kompix Editor (Pico W : C6ar ; Pico 2 :
// C6as ; Pico 2 W : C6at, relectures du 25/12/2026) : leur paquet passe avant
// celui du Pico, d'où qu'il vienne ; sans lui, repli sur `pico`.
const picoK = editeur && join(editeur, 'components/pico.kompix');
for (const { type, nom, pieces, puce, wifi } of [
  { type: 'picow', nom: 'Pico W', pieces: 17, wifi: true },
  { type: 'pico2', nom: 'Pico 2', pieces: 16, puce: 'rp2350', wifi: false },
  { type: 'pico2w', nom: 'Pico 2 W', pieces: 17, puce: 'rp2350', wifi: true },
]) {
  const fichier = editeur && join(editeur, `components/${type}.kompix`);
  if (!(fichier && existsSync(fichier) && existsSync(picoK))) {
    console.log(`  (${type}.kompix de Kompix Editor absent : cas réel sauté)`);
    continue;
  }
  const octetsV = readFileSync(fichier);
  const octetsP = readFileSync(picoK);
  // Par les NOMS de pièces : Pico et Pico 2 en ont le même nombre.
  const noms = (v) => Object.values(v?.model?.assemblies ?? {}).flatMap((a) => a.pieces).map((p) => String(p.id ?? p.name ?? ''));
  const docV = { ...docCames, pieces: [{ id: 'v', ref: 'U1', source: { kind: 'kompix', type }, pose: pose0 }, { id: 'p', ref: 'U2', source: { kind: 'kompix', type: 'pico' }, pose: pose0 }] };
  const bib = (t) => (t === type ? octetsV : t === 'pico' ? octetsP : undefined);
  const vv = await M.volumesDuSysteme(docV, bib, []);
  const ids = noms(vv.paquets[type]);
  const idsP = noms(vv.paquets.pico);
  // Volume calculé depuis le réglage « Barrettes de broches » (P30.8).
  check(vv.paquets[type]?.origine === 'shape' && ids.length === pieces && ids.join() !== idsP.join(), `${nom} : son propre paquet (${ids.length} pièces), pas celui du Pico (${idsP.length})`, `${ids.length} : ${ids.join()} ${JSON.stringify(vv.paquets[type]?.erreur)}`);
  check(M.problemesVolumes(docV, vv).length === 0, `${nom} et Pico posées : aucun défaut`);
  const axV = Object.keys(M.axesDePiece(docV.pieces[0], vv) ?? {}).sort().join();
  const axP = Object.keys(M.axesDePiece(docV.pieces[1], vv) ?? {}).sort().join();
  check(axV && axV === axP, `${nom} : mêmes axes nommés que le Pico`, `${axV} ≠ ${axP}`);
  if (puce) {
    // Puce propre à la variante : présente, et plus de RP2040.
    check(ids.some((i) => i.includes(puce)) && !ids.some((i) => i.includes('rp2040')), `${nom} : puce ${puce}, pas de rp2040`, ids.join());
  }
  if (wifi !== undefined) {
    // Blindage du module radio : présent sur les variantes W seulement.
    check(ids.some((i) => i.includes('blindage-radio')) === wifi, `${nom} : capot wifi ${wifi ? 'présent' : 'absent'}`, ids.join());
  }
  const sans = await M.volumesDuSysteme(docV, (t) => (t === 'pico' ? octetsP : undefined), []);
  check(noms(sans.paquets[type]).join() === idsP.join(), `bibliothèque sans ${type} : repli sur le paquet du Pico`);
  // Variante embarquée contre Pico de bibliothèque plus récente : le type exact gagne.
  const vieux = await M.volumesDuSysteme(docV, (t) => (t === 'pico' ? octetsP : undefined), [], undefined, (t) => (t === type ? octetsV : undefined));
  check(noms(vieux.paquets[type]).join() === ids.join(), `${nom} embarquée : passe avant le repli sur le Pico de la bibliothèque`, noms(vieux.paquets[type]).join());
}

console.log(`\n${ok}/${ok + fails.length} vérifications passées.`);
if (fails.length) {
  console.log(`ÉCHECS : ${fails.join(' ; ')}`);
  process.exit(1);
}
