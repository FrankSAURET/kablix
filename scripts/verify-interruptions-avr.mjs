// Interruptions de broches de la vraie AvrEngine, Uno et Mega (v2026.12.3.382).
//
// LE DÉFAUT. La Mega reprenait le câblage du 328P : INT0/INT1 sur PD2/PD3, rien
// sur PE4/PE5 (D2/D3), vecteurs PCINT du 328P. `attachInterrupt()` sur D2 ou D3
// restait muet.
//
// Chaque broche est réglée par ses registres, reçoit un front, et le banc lit le
// vecteur servi (adresse en mots, datasheets 328P table 12-6, 2560 table 14-1).
// Contre-épreuve : `--ancien` ou `--ancien=<réf>` compile avr.mts de cette version.
import esbuild from 'esbuild';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const ancien = process.argv.find((a) => a.startsWith('--ancien'));
const ref = ancien?.split('=')[1] ?? 'HEAD';
const out = join(mkdtempSync(join(tmpdir(), 'kablix-int-avr-')), 'avr.mjs');
await esbuild.build({
	entryPoints: [join(root, 'src/webview/engines/avr.mts')],
	outfile: out, bundle: true, format: 'esm', platform: 'node', logLevel: 'error',
	plugins: [{
		name: 'version-ancienne',
		setup(b) {
			b.onLoad({ filter: /[\\/]engines[\\/]avr\.mts$/ }, (args) => (ancien ? {
				contents: execFileSync('git', ['show', `${ref}:src/webview/engines/avr.mts`], { cwd: root, encoding: 'utf8' }),
				loader: 'ts', resolveDir: dirname(args.path),
			} : undefined));
		},
	}],
});
const { AvrEngine } = await import(pathToFileURL(out).href);

let echecs = 0;
const check = (ok, nom, detail) => {
	if (!ok) echecs++;
	console.log(`${ok ? '  ✓' : '  ✗'} ${nom}${ok ? '' : ` — ${detail}`}`);
};
const EIMSK = 0x3d, SREG = 0x5f, PCICR = 0x68, EICRA = 0x69, PCMSK0 = 0x6b;
const DEPART = 0x500;

/** Règle les registres, envoie un front montant sur la broche, rend le vecteur servi (0 = aucun). */
function vecteur(famille, [port, bit], reglages) {
	const eng = new AvrEngine(new Uint16Array(0x4000), null, famille);
	const { cpu } = eng;
	cpu.data[SREG] = 0x80;
	for (const [reg, val] of reglages) cpu.writeData(reg, val);
	eng.ports[port].setPin(bit, true);
	cpu.pc = DEPART;
	cpu.tick();
	const pc = cpu.pc;
	eng.dispose?.();
	return pc === DEPART ? 0 : pc;
}
const hex = (v) => (v ? `0x${v.toString(16)}` : 'aucun');
const attendu = (famille, nom, broche, reglages, voulu) => {
	const v = vecteur(famille, broche, reglages);
	check(v === voulu, `${nom} -> ${hex(voulu)}`, `servi : ${hex(v)}`);
};
/** INTn sur front montant seulement (ISCn = 3), le champ des autres INT à 0. */
const regInt = (n) => [[EICRA + (n >> 2), 3 << ((n % 4) * 2)], [EIMSK, 1 << n]];
const regPcint = (n) => [[PCICR, 1 << (n >> 3)], [PCMSK0 + (n >> 3), 1 << (n % 8)]];

console.log('Uno (inchangée)');
attendu('avr328', 'INT0 = D2', ['D', 2], regInt(0), 0x02);
attendu('avr328', 'INT1 = D3', ['D', 3], regInt(1), 0x04);
attendu('avr328', 'PCINT0 = D8', ['B', 0], regPcint(0), 0x06);
attendu('avr328', 'PCINT8 = A0', ['C', 0], regPcint(8), 0x08);
attendu('avr328', 'PCINT16 = D0', ['D', 0], regPcint(16), 0x0a);

console.log('Mega : interruptions externes');
const INT_MEGA = [['D21', 'D', 0], ['D20', 'D', 1], ['D19', 'D', 2], ['D18', 'D', 3],
	['D2', 'E', 4], ['D3', 'E', 5], ['PE6', 'E', 6], ['PE7', 'E', 7]];
INT_MEGA.forEach(([nom, port, bit], n) =>
	attendu('avr2560', `INT${n} = ${nom}`, [port, bit], regInt(n), 0x02 + 2 * n));

console.log('Mega : changement d’état (PCINT)');
for (let n = 0; n < 24; n++) {
	const broche = n < 8 ? ['B', n] : n === 8 ? ['E', 0] : n < 16 ? ['J', n - 9] : ['K', n - 16];
	attendu('avr2560', `PCINT${n} = P${broche.join('')}`, broche, regPcint(n), 0x12 + 2 * (n >> 3));
}
console.log('Mega : broches sans PCINT');
attendu('avr2560', 'PC0, groupe 1 autorisé', ['C', 0], [[PCICR, 7], [PCMSK0 + 1, 0xff]], 0);
attendu('avr2560', 'PD0, groupe 2 autorisé', ['D', 0], [[PCICR, 7], [PCMSK0 + 2, 0xff]], 0);
attendu('avr2560', 'PJ7, hors PCINT', ['J', 7], [[PCICR, 7], [PCMSK0 + 1, 0xff]], 0);

console.log(echecs ? `\nRESULTAT: ECHEC (${echecs})` : '\nRESULTAT: OK');
process.exit(echecs ? 1 : 0);
