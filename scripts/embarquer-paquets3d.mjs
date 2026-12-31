// Paquets 3D embarqués dans Kablix (recette A10.4e, réponse [A] de Frank, 23/12/2026).
//
// Kablix emporte les paquets `.kompix` des pièces mécaniques et des composants
// à volume : la vue 3D s'en sert quand la bibliothèque de l'utilisateur ne les
// a pas (ou en a une version plus ancienne). Les exemples 3D marchent donc sans
// rien copier.
//
// Source : `components/` et `components/meca/` du dépôt Kompix Editor (frère du
// dépôt Kablix, ou KOMPIX_EDITOR). Destination : `media/paquets3d/`, versionné
// et livré dans le .vsix. À relancer quand un de ces paquets change chez Kompix
// Editor ; `npm run verify:paquets3d` signale une copie en retard.
//
// Usage : node scripts/embarquer-paquets3d.mjs
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Paquets embarqués, nommés par Frank (recette A10.4c et A10.4e). `palier`
 *  n'existe plus chez Kompix Editor (rangé dans son `A Examiner/`). `photodiode`,
 *  `phototransistor` et `rgb-led` : leur aspect 3D se règle sur la feuille ; les quatre Pico aussi
 *  (barrettes de broches, P30.8). */
export const PAQUETS_3D = [
	'aimant', 'chassis-2-roues', 'engrenage', 'fin-de-course', 'hall', 'hcsr04',
	'led', 'led-bar', 'moteur-dc', 'photodiode', 'phototransistor', 'pico', 'pico2', 'pico2w', 'picow',
	'rgb-led', 'roue', 'servo',
];

export const DOSSIER_EMBARQUE = join(ROOT, 'media/paquets3d');

/** Dépôt Kompix Editor sur le poste, `undefined` s'il est absent. */
export function depotKompixEditor() {
	return [process.env.KOMPIX_EDITOR, join(ROOT, '../Kablix/kompix_editor'), join(ROOT, 'kompix_editor')]
		.filter(Boolean).find((d) => existsSync(join(d, 'components/meca')));
}

/** Fichier source d'un paquet : `components/meca/` d'abord, puis `components/`. */
export function sourceDuPaquet(depot, type) {
	return [join(depot, 'components/meca', `${type}.kompix`), join(depot, 'components', `${type}.kompix`)].find((f) => existsSync(f));
}

/** Octets à embarquer : la version ENREGISTRÉE dans git, pas la retouche en
 *  cours sur le disque (Frank essaie des réglages sur ces fichiers). Repli sur le
 *  fichier s'il n'est pas suivi ou si git manque. */
export function octetsDuPaquet(depot, src) {
	const chemin = relative(depot, src).replace(/\\/g, '/');
	const r = spawnSync('git', ['-C', depot, 'show', `HEAD:./${chemin}`], { maxBuffer: 256 * 1024 * 1024 });
	return r.status === 0 && r.stdout.length ? r.stdout : readFileSync(src);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const depot = depotKompixEditor();
	if (!depot) {
		console.error('✗ dépôt de Kompix Editor introuvable (KOMPIX_EDITOR pour l\'indiquer)');
		process.exit(1);
	}
	mkdirSync(DOSSIER_EMBARQUE, { recursive: true });
	let manque = 0;
	for (const type of PAQUETS_3D) {
		const src = sourceDuPaquet(depot, type);
		if (!src) {
			console.error(`✗ ${type}.kompix absent de ${join(depot, 'components')}`);
			manque++;
			continue;
		}
		const dst = join(DOSSIER_EMBARQUE, `${type}.kompix`);
		const octets = octetsDuPaquet(depot, src);
		const neuf = !existsSync(dst) || !readFileSync(dst).equals(octets);
		if (neuf) writeFileSync(dst, octets);
		console.log(`${neuf ? '↻' : '='} ${type}.kompix`);
	}
	process.exit(manque ? 1 : 0);
}
