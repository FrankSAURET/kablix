// « Ouvrir la bibliothèque de composants » s'ouvre DANS le dossier (recette A10.4).
//
// `revealFileInOS` sur un dossier montre son parent : Frank déposait ses
// paquets dans `electropol-fr.kablix/`, jamais lus. `cibleRevelation` rend un
// fichier du dossier. Contre-épreuve : l'ancien code révélait le dossier, dont
// le parent n'est pas la bibliothèque — vérifié ici en comparant le dossier
// qui s'ouvrira (`dirname` de la cible) au dossier voulu.
//
// Usage : node scripts/verify-ouvrir-dossier.mjs
import esbuild from 'esbuild';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-ouvrir-'));
let ok = 0;
const fails = [];
const check = (cond, label, detail = '') => {
  if (cond) ok++;
  else {
    fails.push(label);
    console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ''}`);
  }
};

try {
  const out = join(tmp, 'dossierOs.mjs');
  await esbuild.build({ entryPoints: [join(ROOT, 'src/dossierOs.ts')], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'silent' });
  const { cibleRevelation } = await import(pathToFileURL(out).href);

  // Bibliothèque garnie : un paquet .kompix, ouvert dans la bibliothèque.
  const lib = join(tmp, 'electropol-fr.kablix', 'kablix_components');
  mkdirSync(join(lib, 'sous-dossier'), { recursive: true });
  writeFileSync(join(lib, '.kompix-index.json'), '{}');
  writeFileSync(join(lib, 'servo.kompix'), '');
  writeFileSync(join(lib, 'led.kompix'), '');
  const c1 = cibleRevelation(lib);
  check(c1 === join(lib, 'led.kompix'), 'premier paquet par ordre alphabétique', c1);
  check(dirname(c1) === lib, "l'explorateur s'ouvre dans la bibliothèque", dirname(c1));

  // Sans paquet : un autre fichier du dossier (jamais un sous-dossier).
  const lib2 = join(tmp, 'b', 'kablix_components');
  mkdirSync(join(lib2, 'aaa'), { recursive: true });
  writeFileSync(join(lib2, '.kompix-index.json'), '{}');
  const c2 = cibleRevelation(lib2);
  check(c2 === join(lib2, '.kompix-index.json'), 'sans paquet : le fichier index', c2);

  // Dossier absent : créé, rendu tel quel (vide, rien de mieux).
  const lib3 = join(tmp, 'c', 'kablix_components');
  const c3 = cibleRevelation(lib3);
  check(c3 === lib3, 'dossier absent : le dossier lui-même', c3);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log(`verify-ouvrir-dossier : ${ok} ok, ${fails.length} échec(s)`);
process.exit(fails.length ? 1 : 0);
