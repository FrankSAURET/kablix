// Écriture d'un projet démonstrateur (.projix + programme), commune à
// `_exemples-meca.mjs` et `_exemple-step.mjs`.
//
// Règle de Frank (15/12/2026, choix [A]) : le script garde la feuille et ne met
// à jour que la 3D. Si le .projix existe déjà, toutes ses entrées sont reprises
// à l'identique (kablix.json, diagram.json, composants embarqués…), seules
// `system.json` et `system/` sont réécrites ; le programme existant est gardé.
// Fabrication complète seulement pour un projet absent, ou sur demande
// (`complet`, option `--complet` des scripts).
import JSZip from 'jszip';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Date fixe des entrées écrites par le script : un .projix régénéré ne change
// pas d'octets d'une génération à l'autre.
const DATE = new Date('2026-11-24T00:00:00Z');

/**
 * @param {object} opts `board` : carte du projet ; une Pico a un programme
 *   MicroPython (`.py`), les autres un `.ino`. `system` nul = pas de montage 3D écrit (et l'ancien retiré).
 * @returns {Promise<'neuf' | '3d'>} `neuf` = projet fabriqué en entier,
 *   `3d` = feuille gardée, seule la 3D réécrite.
 */
export async function ecrireDemonstrateur({ dossier, nom, app, diagram, system, systemFiles = [], code, board = 'uno', complet = false }) {
  mkdirSync(dossier, { recursive: true });
  const fichier = join(dossier, `${nom}.projix`);
  const programme = `${nom}.${board.startsWith('pico') ? 'py' : 'ino'}`;
  const ino = join(dossier, programme);
  const garder = !complet && existsSync(fichier);
  let zip;
  if (garder) {
    zip = await JSZip.loadAsync(readFileSync(fichier));
    // Ancienne 3D retirée : un fichier de `system/` disparu du générateur ne
    // doit pas traîner dans le projet.
    for (const n of Object.keys(zip.files)) if (n === 'system.json' || n === 'system/' || n.startsWith('system/')) zip.remove(n);
  } else {
    zip = new JSZip();
    // Même disposition que packProject (src/projix.ts) ; le programme est
    // retrouvé à côté du projet (référence relative au dossier du .projix).
    zip.file('kablix.json', JSON.stringify({
      format: 'projix', version: 1, app, board, createdAt: '2026-11-24T00:00:00.000Z', codeFile: programme,
    }, null, 2), { date: DATE });
    zip.file('diagram.json', JSON.stringify(diagram, null, 2), { date: DATE });
  }
  // `system` nul : projet sans montage 3D (feuille seule, prête pour un import).
  if (system) zip.file('system.json', JSON.stringify(system, null, 2), { date: DATE });
  for (const f of systemFiles) zip.file('system/' + f.path, f.data, { date: DATE });
  // Dossiers créés par JSZip pour les fichiers de `system/` : même date fixe.
  for (const [n, e] of Object.entries(zip.files)) if (n.startsWith('system')) e.date = DATE;
  writeFileSync(fichier, await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE', compressionOptions: { level: 6 } }));
  // Programme de Frank gardé lui aussi, sauf fabrication complète demandée.
  if (complet || !existsSync(ino)) writeFileSync(ino, code);
  return garder ? '3d' : 'neuf';
}
