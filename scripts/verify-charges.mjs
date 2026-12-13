// Audit électrique des charges (13/12/2026, après la LED en série avec un
// potentiomètre) : chaque charge — LED, LED RGB, 7 segments, barre de LED,
// buzzer, relais, ventilateur, moteur, transistor — montée de onze façons,
// jugée broche haute ET broche basse.
//
// Montages qui étaient faux avant ce banc (40 cas sur 110) :
//  - charge en série avec un potentiomètre en rhéostat → jamais alimentée ;
//  - rappel 10 kΩ à la masse sur la commande (base de transistor) → jamais active ;
//  - rappel 10 kΩ au + sur la broche → active même broche basse.
// Hors modèle (non testé) : ventilateur ou moteur alimenté EN PUITS par une
// broche — leur circuit ne lit pas le niveau des broches, et 40 mA n'entraînent
// de toute façon aucun des deux.
import esbuild from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(mkdtempSync(join(tmpdir(), 'kablix-charges-')), 'model.mjs');
await esbuild.build({
  entryPoints: [join(root, 'src/webview/diagram/model.mts')],
  outfile: out, bundle: true, platform: 'node', format: 'esm', logLevel: 'silent',
});
const M = await import(pathToFileURL(out).href);

let failures = 0;
const check = (label, ok) => {
  console.log(`${ok ? '✅' : '❌'} ${label}`);
  if (!ok) failures++;
};

let nFil = 0;
const W = (a, b) => ({ id: 'w' + (++nFil), a, b });
const P = (partId, pin) => ({ partId, pin });
const uno = { id: 'uno', type: 'uno', x: 0, y: 0 };
const D13 = P('uno', '13');
const GND = P('uno', 'GND.1');
const R = (id, v) => ({ id, type: 'resistor', x: 0, y: 0, attrs: { value: String(v) } });
const pot = (id) => ({ id, type: 'pot-rot2', x: 0, y: 0, attrs: { min: '0', max: '100', value: '50', ohms: '1000' } });

// Charges : bornes haute/basse et verdict « alimentée ». `passive` : le circuit
// ne lit pas les broches (ventilateur, moteur), seul le cas « haut » se juge.
const LOADS = {
  led: { part: { type: 'led', attrs: { color: 'red' } }, hi: 'A', lo: 'C', on: (d, r) => M.ledOn(d, 'X', r) },
  'LED RGB': { part: { type: 'rgb-led', attrs: {} }, hi: 'R', lo: 'COM', on: (d, r) => M.rgbLedState(d, 'X', r).red },
  'LED RGB anode commune': { part: { type: 'rgb-led', attrs: { common: 'anode' } }, hi: 'COM', lo: 'R', on: (d, r) => M.rgbLedState(d, 'X', r).red },
  '7 segments': { part: { type: '7seg', attrs: {} }, hi: 'A', lo: 'COM.1', on: (d, r) => M.sevenSegmentState(d, 'X', r)[0] === 1 },
  '7 segments multiplexé': { part: { type: '7seg', attrs: { digits: '4' } }, hi: 'A', lo: 'DIG1', on: (d, r) => M.sevenSegmentDigit(d, 'X', r, 'DIG1', false).values[0] === 1 },
  'barre de LED': { part: { type: 'led-bar', attrs: {} }, hi: 'A1', lo: 'C1', on: (d, r) => M.ledBarState(d, 'X', r)[0] === 1 },
  buzzer: { part: { type: 'buzzer', attrs: {} }, hi: '1', lo: '2', on: (d, r) => M.buzzerOn(d, 'X', r) },
  relais: { part: { type: 'relais', attrs: {} }, hi: 'B1', lo: 'B2', on: (d, r) => !!M.relayStates(d, r, 5).find((s) => s.partId === 'X')?.commanded },
  ventilateur: { passive: true, part: { type: 'ventilo', attrs: {} }, hi: '+', lo: '-', on: (d) => (M.fanCircuit(d, 'X', 5)?.supplyVolts ?? 0) > 0 },
  moteur: { passive: true, part: { type: 'moteur-dc', attrs: {} }, hi: '1', lo: '2', on: (d) => !!M.motorStates(d, 5).find((s) => s.partId === 'X')?.powered },
};

// Montages « source » : D13 alimente, actif broche HAUTE.
const SOURCE = {
  'en direct': (hi, lo) => ({ parts: [], wires: [W(D13, P('X', hi)), W(P('X', lo), GND)] }),
  'R 220 côté haut': (hi, lo) => ({ parts: [R('r1', 220)], wires: [W(D13, P('r1', '1')), W(P('r1', '2'), P('X', hi)), W(P('X', lo), GND)] }),
  'R 220 côté bas': (hi, lo) => ({ parts: [R('r1', 220)], wires: [W(D13, P('X', hi)), W(P('X', lo), P('r1', '1')), W(P('r1', '2'), GND)] }),
  'pot en rhéostat côté haut': (hi, lo) => ({ parts: [pot('p')], wires: [W(D13, P('p', 'SIG')), W(P('p', 'GND'), P('X', hi)), W(P('X', lo), GND)] }),
  'pot en rhéostat côté bas': (hi, lo) => ({ parts: [pot('p')], wires: [W(D13, P('X', hi)), W(P('X', lo), P('p', 'SIG')), W(P('p', 'GND'), GND)] }),
  'pot en rhéostat (VCC–SIG) côté bas': (hi, lo) => ({ parts: [pot('p')], wires: [W(D13, P('X', hi)), W(P('X', lo), P('p', 'SIG')), W(P('p', 'VCC'), GND)] }),
  'LDR côté bas': (hi, lo) => ({ parts: [{ id: 'l', type: 'ldr', x: 0, y: 0, attrs: { lux: '500' } }], wires: [W(D13, P('X', hi)), W(P('X', lo), P('l', '1')), W(P('l', '2'), GND)] }),
  'ampèremètre en série': (hi, lo) => ({ parts: [{ id: 'm', type: 'multimetre', x: 0, y: 0, attrs: { mode: 'current' } }], wires: [W(D13, P('m', '+')), W(P('m', 'GND'), P('X', hi)), W(P('X', lo), GND)] }),
  'diode en série': (hi, lo) => ({ parts: [{ id: 'd', type: 'diode', x: 0, y: 0, attrs: { vf: '0.6' } }], wires: [W(D13, P('d', 'A')), W(P('d', 'K'), P('X', hi)), W(P('X', lo), GND)] }),
  'R 220 + rappel 10 kΩ à la masse': (hi, lo) => ({ parts: [R('r1', 220), R('r2', 10000)], wires: [W(D13, P('r1', '1')), W(P('r1', '2'), P('X', hi)), W(P('X', hi), P('r2', '1')), W(P('r2', '2'), GND), W(P('X', lo), GND)] }),
  'rappel 10 kΩ au + sur la broche': (hi, lo) => ({ parts: [R('r1', 10000)], wires: [W(D13, P('X', hi)), W(D13, P('r1', '1')), W(P('r1', '2'), P('uno', '5V')), W(P('X', lo), GND)] }),
};
// Montages « puits » : D13 absorbe, actif broche BASSE.
const PUITS = {
  'puits : 5V → R 220 → charge → D13': (hi, lo) => ({ parts: [R('r1', 220)], wires: [W(P('uno', '5V'), P('r1', '1')), W(P('r1', '2'), P('X', hi)), W(P('X', lo), D13)] }),
  'puits : 5V → pot → charge → D13': (hi, lo) => ({ parts: [pot('p')], wires: [W(P('uno', '5V'), P('p', 'SIG')), W(P('p', 'GND'), P('X', hi)), W(P('X', lo), D13)] }),
};

const haut = (n) => n === '13';
const bas = () => false;
for (const [nom, L] of Object.entries(LOADS)) {
  const montages = [...Object.entries(SOURCE).map((m) => [...m, true]), ...(L.passive ? [] : Object.entries(PUITS).map((m) => [...m, false]))];
  for (const [mNom, monte, actifHaut] of montages) {
    const m = monte(L.hi, L.lo);
    const d = { parts: [uno, { id: 'X', x: 0, y: 0, ...L.part }, ...m.parts], wires: m.wires };
    const sousHaut = L.on(d, haut);
    const sousBas = L.on(d, bas);
    const ok = L.passive ? sousHaut === true : actifHaut ? sousHaut === true && sousBas === false : sousBas === true && sousHaut === false;
    check(`${nom} — ${mNom} (D13 haute : ${sousHaut ? 'active' : 'inactive'}, basse : ${sousBas ? 'active' : 'inactive'})`, ok);
  }
}

// Transistor NPN en commutation côté bas : 5V → 220 → LED → C ; E → GND ; base par D13.
function npn({ rappel = false, potBase = false } = {}) {
  const parts = [uno, { id: 'led', type: 'led', x: 0, y: 0, attrs: { color: 'red' } }, R('r1', 220), { id: 'q', type: 'npn', x: 0, y: 0, attrs: {} }];
  const wires = [W(P('uno', '5V'), P('r1', '1')), W(P('r1', '2'), P('led', 'A')), W(P('led', 'C'), P('q', '3')), W(P('q', '1'), GND)];
  if (potBase) {
    parts.push(pot('p'));
    wires.push(W(D13, P('p', 'SIG')), W(P('p', 'GND'), P('q', '2')));
  } else {
    parts.push(R('rb', 1000));
    wires.push(W(D13, P('rb', '1')), W(P('rb', '2'), P('q', '2')));
  }
  if (rappel) {
    parts.push(R('rp', 10000));
    wires.push(W(P('q', '2'), P('rp', '1')), W(P('rp', '2'), GND));
  }
  return { parts, wires };
}
for (const [nom, d] of [
  ['base par 1 kΩ', npn()],
  ['base par 1 kΩ + rappel 10 kΩ à la masse', npn({ rappel: true })],
  ['base par potentiomètre', npn({ potBase: true })],
]) {
  const conduit = (r) => M.transistorStates(d, r, 5).find((s) => s.partId === 'q')?.on === true;
  const led = (r) => {
    M.setActiveBridges(M.commandedBridges(d, r, 5));
    const on = M.ledOn(d, 'led', r);
    M.setActiveBridges([]);
    return on;
  };
  check(`NPN — ${nom} : conduit broche haute, bloqué broche basse`, conduit(haut) && !conduit(bas));
  check(`NPN — ${nom} : LED du collecteur allumée broche haute, éteinte broche basse`, led(haut) && !led(bas));
}

// PWM : la broche qui attaque une LED à travers un potentiomètre est retrouvée.
{
  const d = {
    parts: [uno, { id: 'X', type: 'led', x: 0, y: 0, attrs: { color: 'red' } }, pot('p')],
    wires: [W(P('uno', '9'), P('p', 'SIG')), W(P('p', 'GND'), P('X', 'A')), W(P('X', 'C'), GND)],
  };
  check('PWM : broche 9 retrouvée derrière le potentiomètre côté anode', M.ledMcuPin(d, 'X') === '9');
}

console.log(failures === 0 ? '\n✅ Toutes les charges sont jugées correctement.' : `\n❌ ${failures} échec(s).`);
process.exit(failures === 0 ? 0 : 1);
