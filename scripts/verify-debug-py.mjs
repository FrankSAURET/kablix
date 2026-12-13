// Vérification du débogage MicroPython (lot 3, option A) :
//  1. tests unitaires de instrumentPython (toujours exécutés, sans firmware) ;
//  2. test de bout en bout : pause / pas à pas / variables / reprise dans le
//     simulateur PicoEngine avec le firmware MicroPython réel.
// Nécessite RPI_PICO-*.uf2 (test-assets/ ou cache VS Code) pour la partie 2 (sautée sinon).
import esbuild from 'esbuild';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { firmwarePico } from './_firmware.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'kablix-dbgpy-'));

async function load(entry, name) {
  const out = join(tmp, name);
  await esbuild.build({
    entryPoints: [join(root, entry)],
    outfile: out,
    bundle: true,
    platform: 'node',
    format: 'esm',
    logLevel: 'silent',
  });
  return import(pathToFileURL(out).href);
}

let failures = 0;
function check(label, ok, detail = '') {
  console.log(`  ${ok ? '✓' : '✗'} ${label}${ok || !detail ? '' : ` — ${detail}`}`);
  if (!ok) failures++;
}

const { instrumentPython } = await load('src/shared/pydebug.ts', 'pydebug.mjs');

// --- 1. Tests unitaires de instrumentPython ----------------------------------
console.log('Tests unitaires de instrumentPython :');

const sample = [
  'x = 1',
  'if x > 0:',
  '    y = 2',
  'else:',
  '    y = 3',
  'for i in range(3):',
  '    total = (x +',
  '             y)',
  's = """abc',
  'def"""',
  'z = x + \\',
  '    y',
  '# commentaire',
  '',
  'if x: y = 1',
  '@decorateur',
  'def f():',
  '    return x',
].join('\n');

const instrumented = instrumentPython(sample);
const allLines = instrumented.split('\n');
const endIdx = allLines.indexOf('# --- fin du preambule Kablix ---');
check('préambule présent (def __kx)', endIdx > 0 && instrumented.includes('def __kx('));

// Corps attendu : `__kx_on and __kx(N)` avant chaque ligne pas-à-pasable, N =
// ligne d'origine. La garde `__kx_on and` évite l'appel (et l'allocation des
// lambdas de locales) tant que personne ne débogue.
const expectedBody = [
  '__kx_on and __kx(1)',
  'x = 1',
  '__kx_on and __kx(2)',
  'if x > 0:',
  '    __kx_on and __kx(3)',
  '    y = 2',
  'else:', //                          mot-clé de suite de bloc : non instrumenté
  '    __kx_on and __kx(5)',
  '    y = 3',
  '__kx_on and __kx(6)',
  'for i in range(3):',
  '    __kx_on and __kx(7)',
  '    total = (x +',
  '             y)', //                continuation (parenthèse ouverte)
  '__kx_on and __kx(9)',
  's = """abc',
  'def"""', //                        intérieur de chaîne triple-quotée
  '__kx_on and __kx(11)',
  'z = x + \\',
  '    y', //                         continuation par backslash
  '# commentaire',
  '',
  '__kx_on and __kx(15)',
  'if x: y = 1', //                   une seule instrumentation pour la ligne entière
  '@decorateur', //                   décorateur : non instrumenté
  'def f():', //                      rien ne doit s'insérer entre @deco et def
  '    __kx_on and __kx(18)',
  '    return x',
];
const body = allLines.slice(endIdx + 1);
const bodyOk = JSON.stringify(body) === JSON.stringify(expectedBody);
check(
  'corps instrumenté conforme',
  bodyOk,
  bodyOk ? '' : `\n--- obtenu ---\n${body.join('\n')}\n--- attendu ---\n${expectedBody.join('\n')}`
);

// --- Variables locales (détection statique par def) ---------------------------
const sampleLoc = [
  'def melange(r, g=2, *args, **kw):', // 1 : params (self/cls exclus ailleurs)
  '    b = r + g', //                     2 : affectation simple
  '    for k in range(3):', //            3 : cible de for
  '        b += k', //                    4 : affectation augmentée
  '    with open("f") as fh:', //         5 : with … as
  '        pass', //                      6
  '    global seuil', //                  7 : global → jamais remonté en locale
  '    seuil = b', //                     8 : seuil exclu (global)
  '    return b', //                      9
  'class Truc:', //                      10
  '    attr = 1', //                     11 : corps de classe → pas de lambda
  '    def methode(self, n):', //        12 : self exclu
  '        total = n * 2', //            13
  '        return total', //             14
  'x = 1', //                            15 : module → pas de lambda
].join('\n');
const instLoc = instrumentPython(sampleLoc).split('\n');
const lineFor = (n) => instLoc.find((l) => l.includes(`__kx(${n})`) || l.includes(`__kx(${n},`)) ?? '';
check(
  'locales : params + affectations + for + as capturés (ligne 2)',
  lineFor(2).includes("('r',lambda:r)") &&
    lineFor(2).includes("('g',lambda:g)") &&
    lineFor(2).includes("('b',lambda:b)") &&
    lineFor(2).includes("('k',lambda:k)") &&
    lineFor(2).includes("('fh',lambda:fh)") &&
    lineFor(2).includes("('args',lambda:args)") &&
    lineFor(2).includes("('kw',lambda:kw)"),
  lineFor(2)
);
check('locales : nom global exclu (seuil)', !lineFor(2).includes("'seuil'"), lineFor(2));
check(
  'locales : corps de classe sans lambda',
  lineFor(11) === '    __kx_on and __kx(11)',
  lineFor(11)
);
check(
  'locales : méthode = n/total, sans self',
  lineFor(13).includes("('n',lambda:n)") &&
    lineFor(13).includes("('total',lambda:total)") &&
    !lineFor(13).includes("'self'"),
  lineFor(13)
);
check('locales : niveau module sans lambda', lineFor(15) === '__kx_on and __kx(15)', lineFor(15));

// Armement à l'injection (v2026.12.1.341) : points d'arrêt et pas à pas connus
// avant le lancement sont écrits en fin de préambule, actifs dès la 1re ligne.
const { armPyPreamble, PY_PREAMBLE_END } = await load('src/webview/engines/breakpoints.mts', 'bps.mjs');
check('armement : marqueur de fin de préambule partagé', allLines.includes(PY_PREAMBLE_END));
check('armement : rien à armer → script inchangé', armPyPreamble(instrumented, [], false) === instrumented);
const armed = armPyPreamble(
  instrumented,
  [{ line: 3, condition: "x == 'a\"b\\\\c'", hitCondition: '>2', logMessage: 'v={x}\n' }],
  true
);
const armedLines = armed.split('\n');
const armLine = armedLines[armedLines.indexOf(PY_PREAMBLE_END) - 1] ?? '';
check(
  'armement : ligne posée juste avant la fin du préambule',
  armLine.startsWith('__kx_set_bps(') && armLine.endsWith('; __kx_step = True; __kx_arm()'),
  armLine
);
check('armement : une seule ligne ajoutée', armedLines.length === allLines.length + 1);

// Si un Python local est disponible, vérifie que le résultat compile (syntaxe).
let pyChecked = false;
for (const py of ['python', 'python3', 'py']) {
  try {
    execFileSync(py, ['-c', 'import sys; compile(sys.stdin.read(), "<kx>", "exec")'], {
      input: armed + '\n' + instrumentPython(sampleLoc),
      stdio: ['pipe', 'ignore', 'pipe'],
    });
    check(`syntaxe Python valide (${py})`, true);
    // Le littéral Python relu doit redonner exactement le JSON des points d'arrêt.
    const lit = armLine.slice('__kx_set_bps('.length, armLine.indexOf('); __kx_step'));
    const relu = execFileSync(py, ['-c', 'import sys, ast; sys.stdout.write(ast.literal_eval(sys.stdin.read()))'], {
      input: lit,
      encoding: 'utf8',
    });
    check('armement : littéral Python = JSON des points d’arrêt', relu === JSON.parse(lit), relu);
    pyChecked = true;
    break;
  } catch (err) {
    if (err.code === 'ENOENT') continue; // interpréteur absent : on essaie le suivant
    check('syntaxe Python valide', false, String(err.stderr ?? err.message));
    pyChecked = true;
    break;
  }
}
if (!pyChecked) console.log('  - syntaxe Python : non vérifiée (aucun interpréteur local).');

// --- 2. Test de bout en bout avec le firmware MicroPython --------------------
const fw = firmwarePico();
if (!fw) {
  console.log('\nSKIP bout en bout : firmware absent (RPI_PICO-*.uf2 (test-assets/ ou cache VS Code)).');
  console.log(failures === 0 ? '\nRESULTAT: OK' : '\nRESULTAT: ECHEC');
  process.exit(failures === 0 ? 0 : 1);
}

console.log('\nTest de bout en bout (pause / pas / variables / reprise) :');
const { parseUf2 } = await load('src/shared/uf2.ts', 'uf2.mjs');
const { PicoEngine } = await load('src/webview/engines/pico.mts', 'pico.mjs');

const segments = parseUf2(new Uint8Array(readFileSync(fw))).map((s) => ({
  addr: s.addr,
  data: s.data,
}));

// 3 globales + une fonction (locales r/g/b) + boucle : TICK régulier pour
// synchroniser le test. Lignes 13-17 (en fin de boucle, pour ne pas décaler les
// numéros des autres contrôles) : une broche, un bus I2C et un PWM — seul l'état
// de la broche doit apparaître dans les variables (v2026.10.1.222).
const script = [
  "print('START')", //   ligne 1
  'compteur = 0', //     ligne 2
  'seuil = 3', //        ligne 3
  "nom = 'kx'", //       ligne 4
  'def melange(r, g):', //               ligne 5
  '    b = r + g', //                    ligne 6
  '    return b * 2', //                 ligne 7
  'while True:', //      ligne 8
  '    compteur = compteur + 1', //      ligne 9
  '    total = melange(compteur, seuil)', // ligne 10
  '    if compteur % 10 == 0:', //       ligne 11
  "        print('TICK', compteur)", //  ligne 12
  '    if compteur == 1:', //            ligne 13
  '        from machine import Pin, I2C, PWM', // ligne 14
  '        led = Pin(25, Pin.OUT)', //   ligne 15
  '        bus = I2C(0, sda=Pin(8), scl=Pin(9))', // ligne 16
  '        pwm = PWM(Pin(15))', //       ligne 17
  '',
].join('\n');

const engine = new PicoEngine({ kind: 'flash', segments, script: instrumentPython(script) });
let serial = '';
const states = [];
engine.onSerial = (chunk) => {
  serial += chunk;
};
engine.onDebugPause = (state) => states.push(state);

const countTicks = () => (serial.match(/TICK \d+/g) ?? []).length;
function waitFor(pred, timeoutMs, label) {
  const t0 = Date.now();
  return new Promise((resolve, reject) => {
    const it = setInterval(() => {
      if (pred()) {
        clearInterval(it);
        resolve(undefined);
      } else if (Date.now() - t0 > timeoutMs) {
        clearInterval(it);
        reject(new Error(`délai dépassé : ${label}`));
      }
    }, 100);
  });
}

console.log('  Démarrage de MicroPython dans le simulateur (max 240 s)…');
const started = Date.now();
engine.start();

try {
  // Attend le démarrage du script, puis que la boucle tourne (toutes les
  // globales sont alors affectées).
  await waitFor(() => serial.includes('START'), 300000, "'START' (boot + injection raw REPL)");
  console.log(`  ✓ script démarré en ${((Date.now() - started) / 1000).toFixed(1)} s`);
  await waitFor(() => countTicks() >= 1, 120000, "premier 'TICK'");
  console.log(`  ✓ premier TICK en ${((Date.now() - started) / 1000).toFixed(1)} s`);

  // Pause coopérative (\x05) : un état KX doit arriver.
  engine.pause();
  await waitFor(() => states.length >= 1, 60000, 'état de pause après \\x05');
  check('pause : état KX reçu', true);
  check('pause : engine.paused', engine.paused === true);

  // Deux pas (\x06) : deux nouveaux états.
  engine.step();
  await waitFor(() => states.length >= 2, 60000, 'état après le 1er pas');
  engine.step();
  await waitFor(() => states.length >= 3, 60000, 'état après le 2e pas');
  check('pas à pas : 3 états reçus', states.length >= 3);

  // Lignes : numéros du source ORIGINAL, dans la boucle ou la fonction, et qui évoluent.
  const lines = states.slice(0, 3).map((s) => s.line);
  check(
    'lignes dans la boucle ou la fonction (6..13)',
    lines.every((l) => typeof l === 'number' && l >= 6 && l <= 13),
    `lignes reçues : ${JSON.stringify(lines)}`
  );
  check(
    'la ligne change entre deux pas',
    lines[0] !== lines[1] || lines[1] !== lines[2],
    `lignes reçues : ${JSON.stringify(lines)}`
  );

  // Variables globales remontées (repr) ; les noms __kx* sont filtrés.
  const last = states[2];
  const vars = Object.fromEntries(last.variables.map((v) => [v.name, v.value]));
  check(
    'variables : compteur/seuil/nom présentes',
    'compteur' in vars && vars.seuil === '3' && vars.nom === "'kx'",
    JSON.stringify(vars)
  );
  check(
    'variables : pas de noms internes __kx*',
    last.variables.every((v) => !v.name.startsWith('_'))
  );
  check('variables : la broche montre son état (led.value)', vars['led.value'] === '0', JSON.stringify(vars));
  const objets = ['bus', 'pwm', 'led', 'Pin', 'I2C', 'PWM'].filter((n) => n in vars);
  check('variables : ni objet (I2C, PWM) ni classe affichés', objets.length === 0, objets.join(', '));

  // Le moniteur série ne doit jamais voir les séquences de débogage.
  check('moniteur sans séquence \\x1bKX', !serial.includes('\x1bKX') && !serial.includes('"l":'));
  check("moniteur : sortie normale visible (START/TICK)", serial.includes('START') && countTicks() >= 1);

  // Reprise (\x07) : la boucle repart (nouveaux TICK), plus d'états KX.
  const ticksBefore = countTicks();
  const statesBefore = states.length;
  engine.resume();
  check('reprise : engine.paused redevient faux', engine.paused === false);
  await waitFor(() => countTicks() > ticksBefore, 120000, 'TICK après reprise');
  check('reprise : la boucle repart', true);
  await new Promise((r) => setTimeout(r, 2000)); // délai de grâce
  check('reprise : plus aucun état KX', states.length === statesBefore);

  // --- Variables locales (arrêt DANS la fonction) -------------------------------
  // Arrêt ligne 6 (avant `b = r + g`) : r et g (paramètres) sont visibles, b pas
  // encore affectée doit être ABSENTE (thunk NameError ignoré). Un pas → ligne 7 :
  // b apparaît et vaut r + g.
  const locBefore = states.length;
  engine.setBreakpoints([{ line: 6 }]);
  await waitFor(() => states.length > locBefore, 120000, 'arrêt dans la fonction (ligne 6)');
  engine.setBreakpoints([]); // retiré tout de suite : ne pas re-déclencher au tour suivant
  const locState6 = states[states.length - 1];
  const locVars6 = Object.fromEntries(locState6.variables.map((v) => [v.name, v.value]));
  check('locales : arrêt sur la ligne 6 (corps de fonction)', locState6.line === 6, `ligne=${locState6.line}`);
  check(
    'locales : paramètres r et g remontés (g = seuil = 3)',
    'r' in locVars6 && locVars6.g === '3',
    JSON.stringify(locVars6)
  );
  check('locales : b absente avant son affectation', !('b' in locVars6), JSON.stringify(locVars6));
  check('locales : les globales restent visibles (compteur, nom)', 'compteur' in locVars6 && locVars6.nom === "'kx'");
  const stepBefore = states.length;
  engine.step();
  await waitFor(() => states.length > stepBefore, 60000, 'pas vers la ligne 7');
  const locState7 = states[states.length - 1];
  const locVars7 = Object.fromEntries(locState7.variables.map((v) => [v.name, v.value]));
  check('locales : le pas mène à la ligne 7', locState7.line === 7, `ligne=${locState7.line}`);
  check(
    'locales : b = r + g après affectation',
    Number(locVars7.b) === Number(locVars7.r) + Number(locVars7.g),
    JSON.stringify(locVars7)
  );
  const ticksAtLoc = countTicks();
  engine.resume();
  await waitFor(() => countTicks() > ticksAtLoc, 120000, 'reprise après le test des locales');
  check('locales : reprise après le test', true);

  // --- Point d'arrêt CONDITIONNEL ---------------------------------------------
  // Arrêt sur la ligne 12 (print TICK, atteinte seulement quand compteur % 10 == 0)
  // si la condition « compteur > 100 and compteur % 7 == 0 » est vraie. La boucle
  // tourne vite : on ne peut pas prédire la valeur exacte, mais l'arrêt DOIT
  // respecter la condition (sinon le filtrage conditionnel ne marche pas).
  const condBefore = states.length;
  engine.setBreakpoints([{ line: 12, condition: 'compteur > 100 and compteur % 7 == 0' }]);
  await waitFor(() => states.length > condBefore, 120000, 'arrêt sur breakpoint conditionnel');
  const condState = states[states.length - 1];
  const condVars = Object.fromEntries(condState.variables.map((v) => [v.name, v.value]));
  const condCnt = Number(condVars.compteur);
  check('breakpoint conditionnel : arrêt sur la ligne 12', condState.line === 12, `ligne=${condState.line}`);
  // La ligne 12 n'est atteinte que si compteur % 10 == 0 ; la condition impose en
  // plus > 100 et % 7 == 0. Un arrêt qui ne respecte pas la condition prouverait
  // que le filtrage est ignoré (régression de l'item « points d'arrêt conditionnels »).
  check(
    'breakpoint conditionnel : la condition est respectée (compteur > 100 et %7==0 et %10==0)',
    condCnt > 100 && condCnt % 7 === 0 && condCnt % 10 === 0,
    `compteur=${condVars.compteur}`
  );
  check('breakpoint conditionnel : engine.paused', engine.paused === true);
  // Retrait du point d'arrêt : le programme doit reprendre tout seul.
  const ticksAtBp = countTicks();
  engine.setBreakpoints([]);
  engine.resume();
  await waitFor(() => countTicks() > ticksAtBp, 120000, 'reprise après retrait du breakpoint conditionnel');
  check('breakpoint conditionnel : reprise après retrait', true);
} catch (err) {
  // Diagnostic : phase REPL interne (champ privé TS, accessible à l'exécution).
  const phase = engine.replPhase ?? '?';
  check(
    String(err.message ?? err),
    false,
    `phase REPL=${phase}, états=${states.length}, série reçue : ${JSON.stringify(serial.slice(-300))}`
  );
} finally {
  engine.dispose();
}

// --- 3. Hybride : script rapide, bascule en débogage au 1er point d'arrêt -----
// Le programme tourne SANS instrumentation (régime 1,00) ; poser un point
// d'arrêt à chaud le relance en version instrumentée, en silence, jusqu'à ce
// point d'arrêt. C'est le comportement réel : le compilateur fournit les deux
// variantes (payload.script + payload.scriptDebug).
console.log('\nTest hybride (script rapide → bascule en débogage) :');
const hybrid = new PicoEngine({
  kind: 'flash',
  segments,
  script,
  scriptDebug: instrumentPython(script),
});
let hSerial = '';
const hStates = [];
const restarts = [];
let mutedChars = 0; //     caractères affichés PENDANT le rejeu (doit rester 0)
let muted = false;
hybrid.onSerial = (chunk) => {
  hSerial += chunk;
  if (muted) mutedChars += chunk.length;
};
hybrid.onDebugPause = (state) => hStates.push(state);
hybrid.onDebugRestart = (phase) => {
  restarts.push(phase);
  muted = phase === 'start';
};
const hTicks = () => (hSerial.match(/TICK \d+/g) ?? []).length;

hybrid.start();
try {
  await waitFor(() => hSerial.includes('START'), 300000, "'START' (script rapide)");
  await waitFor(() => hTicks() >= 2, 120000, 'boucle lancée (script rapide)');
  check('hybride : le script rapide tourne', true);
  check('hybride : aucun état de débogage sans point d’arrêt', hStates.length === 0);

  // Pause pendant le script rapide : gel du simulateur, sans relance.
  const ticksBeforePause = hTicks();
  hybrid.pause();
  check('hybride : pause immédiate (engine.paused)', hybrid.paused === true);
  await new Promise((r) => setTimeout(r, 1500));
  check('hybride : la pause fige vraiment le programme', hTicks() === ticksBeforePause);
  check('hybride : la pause ne relance pas le programme', restarts.length === 0);
  hybrid.resume();
  await waitFor(() => hTicks() > ticksBeforePause, 120000, 'reprise après la pause du script rapide');
  check('hybride : reprise après pause', true);

  // Point d'arrêt posé à chaud : bascule + rejeu silencieux jusqu'à la ligne 12.
  hybrid.setBreakpoints([{ line: 12 }]);
  check('hybride : redémarrage annoncé (start)', restarts[0] === 'start', JSON.stringify(restarts));
  await waitFor(() => hStates.length >= 1, 180000, 'arrêt sur le point d’arrêt après bascule');
  const hState = hStates[hStates.length - 1];
  check('hybride : arrêt sur la ligne 12', hState.line === 12, `ligne=${hState.line}`);
  check('hybride : engine.paused après bascule', hybrid.paused === true);
  check('hybride : fin du rejeu annoncée (end)', restarts.includes('end'), JSON.stringify(restarts));
  check('hybride : rien ne s’affiche pendant le rejeu', mutedChars === 0, `${mutedChars} caractère(s)`);
  const hVars = Object.fromEntries(hState.variables.map((v) => [v.name, v.value]));
  check('hybride : variables lisibles après bascule', 'compteur' in hVars, JSON.stringify(hVars));

  // Le pas à pas fonctionne sur le programme rebasculé.
  const hBefore = hStates.length;
  hybrid.setBreakpoints([]);
  hybrid.step();
  await waitFor(() => hStates.length > hBefore, 60000, 'pas à pas après bascule');
  check('hybride : pas à pas après bascule', hStates.length > hBefore);
  const ticksAtBp = hTicks();
  hybrid.resume();
  await waitFor(() => hTicks() > ticksAtBp, 120000, 'reprise après le point d’arrêt');
  check('hybride : reprise finale', true);
} catch (err) {
  check(
    String(err.message ?? err),
    false,
    `phase REPL=${hybrid.replPhase ?? '?'}, états=${hStates.length}, bascules=${JSON.stringify(restarts)}, ` +
      `série : ${JSON.stringify(hSerial.slice(-300))}`
  );
} finally {
  hybrid.dispose();
}

// --- 4. Avant le lancement : point d'arrêt sur la 1re ligne, pas à pas ------
// Défaut du 13/12/2026 : les points d'arrêt n'arrivaient au script que par
// stdin APRÈS son démarrage (sonde 50 ms) ; les premières lignes passaient sans
// arrêt. Ils sont désormais écrits dans le préambule à l'injection.
async function avantLancement(label, preparer, ligneAttendue) {
  console.log(`\nAvant le lancement — ${label} :`);
  const eng = new PicoEngine({ kind: 'flash', segments, script, scriptDebug: instrumentPython(script) });
  const st = [];
  const rs = [];
  let out = '';
  eng.onSerial = (c) => (out += c);
  eng.onDebugPause = (s) => st.push(s);
  eng.onDebugRestart = (p) => rs.push(p);
  const avecLigne = () => st.filter((s) => typeof s.line === 'number');
  try {
    preparer(eng);
    await waitFor(() => avecLigne().length >= 1, 300000, `1er arrêt (${label})`);
    const s = avecLigne()[0];
    check(`${label} : 1er arrêt sur la ligne ${ligneAttendue}`, s.line === ligneAttendue, `ligne=${s.line}`);
    check(`${label} : engine.paused`, eng.paused === true);
    check(`${label} : aucun rejeu silencieux`, rs.length === 0, JSON.stringify(rs));
    // La suite reste pilotable : un pas mène à la ligne suivante.
    eng.setBreakpoints([]);
    const n = avecLigne().length;
    eng.step();
    await waitFor(() => avecLigne().length > n, 60000, `pas après le 1er arrêt (${label})`);
    const s2 = avecLigne()[n];
    check(`${label} : le pas mène à la ligne ${ligneAttendue + 1}`, s2.line === ligneAttendue + 1, `ligne=${s2.line}`);
    eng.resume();
    await waitFor(() => (out.match(/TICK \d+/g) ?? []).length >= 1, 120000, `reprise (${label})`);
    check(`${label} : reprise`, true);
  } catch (err) {
    check(String(err.message ?? err), false, `états=${JSON.stringify(st.map((x) => x.line))}, série : ${JSON.stringify(out.slice(-300))}`);
  } finally {
    eng.dispose();
  }
}

// Point d'arrêt sur la 1re ligne utile après le print (ligne 2, exécutée une
// seule fois, en quelques microsecondes) — le cas de sonde-logique-pico.py.
await avantLancement(
  'point d’arrêt ligne 2',
  (eng) => {
    eng.setBreakpoints([{ line: 2 }]);
    eng.start();
  },
  2
);
// Pause pendant le démarrage du firmware, puis pas : arrêt sur la ligne 1.
await avantLancement(
  'pas à pas',
  (eng) => {
    eng.start();
    eng.pause();
    eng.step();
  },
  1
);

console.log(failures === 0 ? '\nRESULTAT: OK' : '\nRESULTAT: ECHEC');
process.exit(failures === 0 ? 0 : 1);
