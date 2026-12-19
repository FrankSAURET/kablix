// Rechargement d'un .projix modifié hors de Kablix : la décision (src/projixReload.ts).
// Le watcher lui-même exige l'hôte VS Code ; ce qui se décide — reconnaître nos
// propres écritures, ne jamais écraser un travail non enregistré ni une simulation,
// ne pas redemander une version déjà refusée — est pur et s'éprouve ici.
import esbuild from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'kablix-projix-reload-'));
const out = join(tmp, 'projixReload.mjs');
await esbuild.build({
  entryPoints: [join(root, 'src/projixReload.ts')],
  outfile: out,
  bundle: true,
  platform: 'node',
  format: 'esm',
  logLevel: 'silent',
});
const { decider, empreinte, DELAI_RECHARGEMENT_MS } = await import(pathToFileURL(out).href);

let echecs = 0;
function check(label, ok, detail = '') {
  console.log(`  ${ok ? '✅' : '❌'} ${label}${ok || !detail ? '' : ` — ${detail}`}`);
  if (!ok) echecs++;
}

const A = empreinte(new TextEncoder().encode('projet A'));
const B = empreinte(new TextEncoder().encode('projet B'));
const C = empreinte(new TextEncoder().encode('projet C'));
const base = { connue: A, refusee: undefined, modifie: false, simulation: false };

console.log('Empreinte :');
check('SHA-256 hexadécimal de 64 caractères', /^[0-9a-f]{64}$/.test(A), A);
check('stable pour les mêmes octets', A === empreinte(new TextEncoder().encode('projet A')));
check('différente pour d’autres octets', A !== B);

console.log('Décision :');
check('notre propre écriture (même empreinte) → ignorer', decider({ ...base, disque: A }) === 'ignorer');
check('notre écriture ignorée même document modifié ou simulation en cours',
  decider({ ...base, disque: A, modifie: true, simulation: true }) === 'ignorer');
check('changement externe, document propre, simulation arrêtée → recharger',
  decider({ ...base, disque: B }) === 'recharger');
check('changement externe, document modifié (●) → demander',
  decider({ ...base, disque: B, modifie: true }) === 'demander');
check('changement externe, simulation en cours → demander',
  decider({ ...base, disque: B, simulation: true }) === 'demander');
check('version déjà refusée → ignorer, sans redemander',
  decider({ ...base, disque: B, modifie: true, refusee: B }) === 'ignorer');
check('une AUTRE version après un refus → redemander',
  decider({ ...base, disque: C, modifie: true, refusee: B }) === 'demander');
check('rien de connu encore (premier événement) → recharger si propre',
  decider({ ...base, connue: undefined, disque: B }) === 'recharger');

console.log('Délai :');
check('assez long pour un ZIP réécrit en plusieurs fois', DELAI_RECHARGEMENT_MS >= 100 && DELAI_RECHARGEMENT_MS <= 1000,
  String(DELAI_RECHARGEMENT_MS));

console.log(echecs ? `\nRESULTAT: ECHEC (${echecs} contrôle(s))` : '\nRESULTAT: OK');
process.exit(echecs ? 1 : 0);
