// `.micropico` posé au lancement d'une simulation Pico (Frank, 13/12/2026) :
// `ensureMicroPythonMarker` (src/micropythonProject.ts) avec un faux `vscode`,
// sur de vrais dossiers temporaires.
import esbuild from 'esbuild';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'kablix-micropico-'));

// Faux `vscode` : dossiers de travail réglables, écriture réelle sur disque.
writeFileSync(join(tmp, 'vscode-stub.mjs'), `
import { writeFileSync } from 'node:fs';
import { sep } from 'node:path';
export const state = (globalThis.__kxStub ??= { folders: [] });
const uri = (p) => ({ scheme: 'file', fsPath: p });
export const Uri = { file: uri };
export const workspace = {
  get workspaceFolders() { return state.folders.map((p) => ({ uri: uri(p) })); },
  getWorkspaceFolder(u) {
    const f = state.folders.find((p) => u.fsPath.toLowerCase().startsWith(p.toLowerCase() + sep));
    return f ? { uri: uri(f) } : undefined;
  },
  fs: { writeFile: async (u, bytes) => writeFileSync(u.fsPath, bytes) },
};
export const commands = { executeCommand: async () => undefined };
export const window = {};
`);
const out = join(tmp, 'mp.mjs');
await esbuild.build({
  entryPoints: [join(root, 'src/micropythonProject.ts')],
  outfile: out, bundle: true, platform: 'node', format: 'esm', logLevel: 'silent',
  alias: { vscode: join(tmp, 'vscode-stub.mjs') },
});
const mp = await import(pathToFileURL(out).href);
const { state, Uri } = await import(pathToFileURL(join(tmp, 'vscode-stub.mjs')).href);

let failures = 0;
const check = (label, ok) => {
  console.log(`${ok ? '✅' : '❌'} ${label}`);
  if (!ok) failures++;
};
const dossier = (nom) => {
  const d = join(tmp, nom);
  mkdirSync(join(d, 'src'), { recursive: true });
  return d;
};
const ATTENDU = { info: 'This file is just used to identify a project folder.' };

// 1. Programme .py dans un dossier de travail : marqueur à la racine du dossier.
{
  const ws = dossier('ws1');
  state.folders = [ws];
  const py = join(ws, 'src', 'main.py');
  writeFileSync(py, 'print(1)\n');
  const pose = await mp.ensureMicroPythonMarker(Uri.file(py));
  const f = join(ws, '.micropico');
  check('programme .py : .micropico créé à la racine du dossier de travail', pose && existsSync(f));
  check('contenu exact attendu par MicroPico', existsSync(f) && JSON.stringify(JSON.parse(readFileSync(f, 'utf-8'))) === JSON.stringify(ATTENDU));
  check('le programme est désormais reconnu MicroPython', mp.isMicroPythonFile(Uri.file(py)));
  check('second lancement : rien à faire', (await mp.ensureMicroPythonMarker(Uri.file(py))) === false);
}
// 2. Sketch Arduino sur Pico : pas de marqueur.
{
  const ws = dossier('ws2');
  state.folders = [ws];
  const ino = join(ws, 'src', 'blink.ino');
  writeFileSync(ino, '');
  check('sketch .ino : aucun .micropico', (await mp.ensureMicroPythonMarker(Uri.file(ino))) === false && !existsSync(join(ws, '.micropico')));
}
// 3. Un .micropico de l'utilisateur, même différent, n'est jamais écrasé.
{
  const ws = dossier('ws3');
  state.folders = [ws];
  writeFileSync(join(ws, '.micropico'), '{"autre": 1}');
  const py = join(ws, 'main.py');
  writeFileSync(py, '');
  await mp.ensureMicroPythonMarker(Uri.file(py));
  check('.micropico existant au contenu différent : laissé intact', readFileSync(join(ws, '.micropico'), 'utf-8') === '{"autre": 1}');
}
// 4. Hors dossier de travail : dans le dossier du programme.
{
  const d = dossier('seul');
  state.folders = [];
  const py = join(d, 'src', 'main.py');
  writeFileSync(py, '');
  await mp.ensureMicroPythonMarker(Uri.file(py));
  check('hors dossier de travail : .micropico à côté du programme', existsSync(join(d, 'src', '.micropico')));
}
// 5. Pas de programme (console MicroPython) : dossier du projet .projix.
{
  const ws = dossier('ws5');
  state.folders = [ws];
  const projix = join(ws, 'montage.projix');
  writeFileSync(projix, '{}');
  await mp.ensureMicroPythonMarker(undefined, Uri.file(projix));
  check('sans programme : .micropico dans le dossier de travail du projet', existsSync(join(ws, '.micropico')));
}

console.log(failures === 0 ? '\n✅ .micropico : tout est bon.' : `\n❌ ${failures} échec(s).`);
process.exit(failures === 0 ? 0 : 1);
