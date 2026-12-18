// Réglages déclarés dans le manifeste, à plat : `contributes.configuration`
// est rangé en catégories (tableau) depuis la page « Paramètres de Kablix ».
export function reglagesDuManifeste(pkg) {
	const c = pkg?.contributes?.configuration;
	const liste = Array.isArray(c) ? c : c ? [c] : [];
	return Object.assign({}, ...liste.map((x) => x.properties ?? {}));
}
