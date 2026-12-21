// Plafond de sortie d'un curseur de bibliothèque (`control.fullScale`).
//
// Demande de Frank (21/12/2026) : le capteur d'humidité du sol Grove rend
// 0 à 0 % et 950 à 100 % sur un CAN 10 bits, la même proportion sur les autres
// résolutions. Le banc prend le `fullScale` dans le VRAI paquet
// `grove-soil-moisture.kompix`, calcule le niveau avec la fonction de la
// simulation (`niveauCurseur`), puis le fait convertir par les VRAIS CAN :
//   - avr8js (Uno, 10 bits), conversion lancée par registres ;
//   - MicroPython réel sur Pico 1 et Pico 2 (12 bits, lus par `read_u16`).
//
// Contre-épreuve : `--ancien` prend le paquet d'origine, enregistrement
// c73938b (v2026.12.3.374, sans plafond) — le
// banc DOIT échouer (1023 au lieu de 950).
import esbuild from 'esbuild';
import JSZip from 'jszip';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CPU, AVRADC, adcConfig, avrInstruction } from 'avr8js';
import { CARTES_PICO, firmwareAbsent, firmwarePico } from './_firmware.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const ANCIEN = process.argv.includes('--ancien');
const tmp = mkdtempSync(join(tmpdir(), 'kablix-plafond-'));

let ok = 0;
const echecs = [];
const check = (titre, cond, detail = '') => {
	if (cond) { ok++; console.log(`  ✓ ${titre}`); return; }
	echecs.push(titre);
	console.log(`  ✗ ${titre}${detail === '' ? '' : ` — ${detail}`}`);
};

async function charger(entree, nom) {
	const out = join(tmp, nom);
	await esbuild.build({ entryPoints: [join(ROOT, entree)], outfile: out, bundle: true, platform: 'node', format: 'esm', logLevel: 'silent' });
	return import(pathToFileURL(out).href);
}
const { niveauCurseur } = await charger('src/webview/diagram/niveau-curseur.mts', 'niveau.mjs');
const { parseUf2 } = await charger('src/shared/uf2.ts', 'uf2.mjs');
const { PicoEngine } = await charger('src/webview/engines/pico.mts', 'pico.mjs');

// --- Le contrôle tel que livré dans le paquet -------------------------------
const PAQUET = 'kablix_components/grove-soil-moisture.kompix';
const octets = ANCIEN
	? execFileSync('git', ['show', `c73938b:${PAQUET}`], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 })
	: readFileSync(join(ROOT, PAQUET));
if (ANCIEN) console.log('(contre-épreuve : paquet d’origine c73938b)');
const zip = await JSZip.loadAsync(octets);
const manifeste = JSON.parse(await zip.file('manifest.json').async('string'));
const ctrl = manifeste.control;
console.log(`fullScale du paquet : ${ctrl.fullScale}`);
const niveau = (pourcent, c = ctrl) => niveauCurseur(pourcent, c.min ?? 0, c.max ?? 100, c.fullScale);

// --- Uno : avr8js, 10 bits ---------------------------------------------------
const VREF_UNO = 5;
function convertirUno(fraction) {
	const cpu = new CPU(new Uint16Array(0x4000));
	const adc = new AVRADC(cpu, adcConfig);
	adc.channelValues[0] = fraction * VREF_UNO;
	cpu.writeData(0x7c, 0x40); // ADMUX : référence AVCC, canal 0
	cpu.writeData(0x7a, 0xc7); // ADCSRA : ADEN | ADSC | prédiviseur 128
	for (let i = 0; i < 40000 && cpu.readData(0x7a) & 0x40; i++) {
		avrInstruction(cpu);
		cpu.tick();
	}
	return cpu.readData(0x78) | (cpu.readData(0x79) << 8); // ADCL puis ADCH
}
console.log('\nUno (CAN 10 bits, avr8js)');
check('0 % → 0', convertirUno(niveau(0)) === 0, convertirUno(niveau(0)));
check('100 % → 950', convertirUno(niveau(100)) === 950, convertirUno(niveau(100)));
const mi = convertirUno(niveau(50));
check('50 % → la moitié de 950 (475)', mi === 475, mi);
const sansPlafond = convertirUno(niveau(100, { ...ctrl, fullScale: undefined }));
check('sans plafond, un curseur ordinaire va toujours jusqu’à 1023', sansPlafond === 1023, sansPlafond);

// --- Pico 1 et 2 : MicroPython réel, 12 bits rendus sur 16 par read_u16 -------
// 12 bits : 950/1023 × 4095 = 3803 ; read_u16 étale 3803 en 60862.
const POINTS = [0, 50, 100];
const ATTENDU_U16 = { 0: 0, 50: 30423, 100: 60862 };
const script = [
	'from machine import ADC',
	'import time',
	'a = ADC(26)',
	'for nom in ("P0", "P50", "P100"):',
	'    print("ATTENTE", nom)',
	'    time.sleep_ms(400)',
	'    print(nom, a.read_u16())',
	"print('KX_DONE')",
	'',
].join('\n');

async function essaiPico(carte) {
	console.log(`\n${carte.nom} (CAN 12 bits, MicroPython)`);
	const fw = firmwarePico(carte.prefixe);
	if (!fw) { console.log(`  SKIP : ${firmwareAbsent(carte.prefixe)}`); return; }
	const segments = parseUf2(new Uint8Array(readFileSync(fw))).map((s) => ({ addr: s.addr, data: s.data }));
	const engine = new PicoEngine({ kind: 'flash', segments, script }, carte.famille);
	let serial = '';
	// Le niveau est posé dès que le programme annonce la mesure suivante.
	// Sur le tampon entier : une ligne peut arriver coupée en deux morceaux.
	const poses = new Set();
	engine.onSerial = (bout) => {
		serial += bout;
		for (const p of POINTS) {
			if (poses.has(p) || !serial.includes(`ATTENTE P${p}`)) continue;
			poses.add(p);
			engine.setAnalog('GP26', niveau(p));
		}
	};
	const debut = Date.now();
	engine.start();
	await new Promise((fin) => {
		const t = setInterval(() => {
			if (!serial.includes('KX_DONE') && Date.now() - debut < 120000) return;
			clearInterval(t);
			engine.dispose();
			fin();
		}, 300);
	});
	for (const p of POINTS) {
		const lu = Number((serial.match(new RegExp(`^P${p} (\\d+)`, 'm')) ?? [])[1]);
		check(`${p} % → ${ATTENDU_U16[p]} (read_u16)`, lu === ATTENDU_U16[p], lu);
	}
}
for (const carte of CARTES_PICO) await essaiPico(carte);

console.log(echecs.length ? `\nplafond du curseur : ${echecs.length} ÉCHEC(S) sur ${ok + echecs.length} contrôles.` : `\nplafond du curseur : ${ok} contrôles OK.`);
process.exit(echecs.length ? 1 : 0);
