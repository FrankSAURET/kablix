// Démonstrateur d'un montage importé d'un STEP (piste 11, lot D8c).
//
// Fabrique docs/exemples/mecanique/robot-step/ : le STEP `robot-mini.step` de
// Kompix Editor (assemblage FreeCAD : châssis, servo:S1 avec palonnier,
// aimant:A1, hall:U3) converti EXACTEMENT comme le fait sa commande
// « Importer un assemblage STEP… » (lot D8b) : lecture par `occt-import-js`,
// `stepToSystem` de kompix-core sans `recentrer` (pose nulle, coordonnées
// globales du STEP), STL binaires sous `system/meshes/`. Le schéma porte les
// repères des rôles (servo S1, aimant A1 fixé au palonnier, capteur U3).
//
// Le code de conversion n'est pas recopié dans Kablix : ce script le prend dans
// le dépôt de Kompix Editor (KOMPIX_EDITOR, sinon ../Kablix/kompix_editor).
// Le résultat est enregistré : le banc verify:exemples-meca n'a pas besoin de
// Kompix Editor pour le lire.
//
// Usage : node scripts/_exemple-step.mjs [--complet | --avant-import]
//   projet déjà là : feuille et programme gardés, 3D réécrite ; `--complet`
//   refait tout le dossier robot-step.
//   `--avant-import` : remet à neuf docs/exemples/mecanique/import-step/, même
//   feuille et même programme, SANS montage 3D (recette B4 et B5 : projet qui
//   reçoit l'import STEP fait à la main). Ne touche pas à robot-step.
import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ecrireDemonstrateur } from './_projix-demonstrateur.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NOM = 'robot-step';
// EXEMPLES_MECA : autre dossier de sortie (banc sur une copie), comme _exemples-meca.mjs.
const DOSSIER = join(process.env.EXEMPLES_MECA || join(ROOT, 'docs/exemples/mecanique'), NOM);
const app = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;

const editeur = [process.env.KOMPIX_EDITOR, join(ROOT, '../Kablix/kompix_editor')]
  .filter(Boolean).find((d) => existsSync(join(d, 'packages/kompix-core/src/step.ts')));
if (!editeur) {
  console.error('Dépôt de Kompix Editor introuvable (KOMPIX_EDITOR pour l\'indiquer).');
  process.exit(1);
}
const core = join(editeur, 'packages/kompix-core');
const STEP = join(core, 'test/fixtures/robot-mini.step');
// kompix-core est en TypeScript : Node 24 retire les types à l'import.
const { stepToSystem } = await import(pathToFileURL(join(core, 'src/step.ts')).href);
const { writeSystem } = await import(pathToFileURL(join(core, 'src/system.ts')).href);
const occtimportjs = createRequire(join(core, 'package.json'))('occt-import-js');
const occt = await occtimportjs();

// Même appel que `importStepIntoProjix` (step-import.ts de Kompix Editor).
const lu = occt.ReadStepFile(new Uint8Array(readFileSync(STEP)), { linearUnit: 'millimeter' });
const { doc, files, problems } = stepToSystem(lu);
if (problems.length) {
  console.error('Conversion avec problèmes :', JSON.stringify(problems));
  process.exit(1);
}
// Le STEP de FreeCAD ne porte aucune couleur : tout sortait gris, pièces
// indiscernables (recette A8.1). Couleurs posées après l'import, comme le ferait
// l'utilisateur ; la conversion reste celle de Kompix Editor. Place : champ
// `extra.couleur` du FICHIER, seul lu par la vue 3D. En mémoire, `p.extra` tient
// les champs inconnus de kompix-core, que `writeSystem` remet à la racine de la
// pièce : d'où `p.extra.extra` ici, et l'écriture par `writeSystem` plus bas.
const COULEURS = {
  chassis: '#d08c3c', 'servo-s1': '#2f5fa8', 'aimant-a1': '#c0392b', 'hall-u3': '#2b2b2b', entretoise: '#c9a227',
};
for (const p of doc.pieces) if (COULEURS[p.id]) p.extra = { ...p.extra, extra: { ...p.extra?.extra, couleur: COULEURS[p.id] } };

const fil = (id, a, pa, b, pb, color) => ({ id, a: { partId: a, pin: pa }, b: { partId: b, pin: pb }, color });
const diagram = {
  parts: [
    { id: 'U1', type: 'uno', x: 40, y: 60 },
    { id: 'S1', type: 'servo', x: 620, y: 80, attrs: { horn: 'single', pulsemin: '500', pulsemax: '2500' } },
    { id: 'A1', type: 'aimant', x: 685, y: 80, attrs: { mount: 'S1' } },
    { id: 'U3', type: 'hall', x: 740, y: 135, attrs: { text: 'A3144', vplus: '1', gnd: '2', s: '3' } },
    { id: 'R1', type: 'resistor', x: 500, y: 60, attrs: { value: '10000' } },
  ],
  wires: [
    fil('w1', 'S1', 'V+', 'U1', '5V', 'red'),
    fil('w2', 'S1', 'GND', 'U1', 'GND.1', 'black'),
    fil('w3', 'S1', 'PWM', 'U1', '9', 'orange'),
    fil('w4', 'U3', 'V+', 'U1', '5V', 'red'),
    fil('w5', 'U3', 'GND', 'U1', 'GND.1', 'black'),
    fil('w6', 'U3', 'S', 'U1', '2', 'yellow'),
    fil('w7', 'R1', '1', 'U3', 'S', 'orange'),
    fil('w8', 'R1', '2', 'U1', '5V', 'red'),
  ],
  customParts: [],
};

const code = `// Démonstrateur de la vue 3D : montage importé d'un STEP.
// Le montage 3D vient de robot-mini.step (assemblage FreeCAD), importé par la
// commande « Importer un assemblage STEP… » de Kompix Editor. Les noms des
// pièces dans le STEP (servo:S1, aimant:A1, hall:U3) leur donnent leur rôle.
// Un STEP ne porte aucune liaison : le montage reste fixe dans la vue 3D, le
// servo ne tourne que sur la feuille. Le capteur U3 lit la distance de
// l'aimant A1 dans la scène : 17 mm. Distance de déclenchement de U3 à 10 mm
// (défaut) → « rien » ; à 20 mm ou plus → « AIMANT ».
#include <Servo.h>

const int HALL = 2;
Servo servo;

void setup() {
  pinMode(HALL, INPUT);
  pinMode(LED_BUILTIN, OUTPUT);
  servo.attach(9);
  Serial.begin(115200);
}

// Un pas du balayage : angle du servo, puis état du capteur.
void pas(int angle) {
  servo.write(angle);
  bool aimant = digitalRead(HALL) == LOW;  // sortie active basse
  digitalWrite(LED_BUILTIN, aimant ? HIGH : LOW);
  Serial.print(angle);
  Serial.print(" deg : ");
  Serial.println(aimant ? "AIMANT" : "rien");
  delay(100);
}

// Balayage continu 0 → 180 → 0 degrés, par pas de 10.
void loop() {
  for (int angle = 0; angle <= 180; angle += 10) pas(angle);
  for (int angle = 170; angle > 0; angle -= 10) pas(angle);
}
`;

// Projet d'essai de l'import à la main : feuille seule, toujours refait en entier.
if (process.argv.includes('--avant-import')) {
  const NOM_ESSAI = 'import-step';
  const dossierEssai = join(dirname(DOSSIER), NOM_ESSAI);
  await ecrireDemonstrateur({ dossier: dossierEssai, nom: NOM_ESSAI, app, diagram, system: null, code, complet: true });
  copyFileSync(STEP, join(dossierEssai, 'robot-mini.step'));
  console.log(`✓ ${NOM_ESSAI} : feuille S1, A1, U3 sans montage 3D, prête pour l'import de robot-mini.step`);
  process.exit(0);
}

// Projet déjà là : feuille et programme gardés, seule la 3D réécrite (règle
// commune de _projix-demonstrateur.mjs) ; `--complet` refait tout.
const fait = await ecrireDemonstrateur({
  dossier: DOSSIER, nom: NOM, app, diagram, system: writeSystem(doc), code,
  systemFiles: [...files].map(([path, data]) => ({ path, data })),
  complet: process.argv.includes('--complet'),
});
// Le STEP d'origine, pour refaire l'import à la main dans Kompix Editor.
copyFileSync(STEP, join(DOSSIER, 'robot-mini.step'));
console.log(`✓ ${NOM} : ${doc.pieces.length} pièces (${doc.pieces.map((p) => p.nom).join(', ')})${fait === '3d' ? ', feuille et programme gardés' : ''}`);
