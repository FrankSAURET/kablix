// Test de régression : visualisation de la sélection dans l'éditeur (v2026.7.103).
// Vrai Editor + vraie feuille media/styles.css en Chrome headless :
//  - fil sélectionné = classe wire--selected (halo accent) + « fourmis en
//    marche » (g.wire-ants, 2 tracés pointillés alternés au même `d` que le fil,
//    resynchronisés par positionWire) ;
//  - coude sélectionné = disque d'accent cerclé (.wire-handle--active) ;
//  - composant sélectionné = pointillé + halo (.part--selected .part__body) ;
//  - désélection / suppression : plus aucune trace (classes ET fourmis).
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'node_modules', '.cache-selection');

const entry = `
import { Editor } from '../../src/webview/diagram/editor.mjs';
import '../../src/webview/composants/led-element.mjs';
import '../../src/webview/composants/pca9685-element.mjs';
import '../../src/webview/composants/resistor-element.mjs';
import '../../src/webview/composants/servo-element.mjs';
import '../../src/webview/composants/buzzer-element.mjs';
import '../../src/webview/composants/membrane-keypad-element.mjs';
import '../../src/webview/composants/7segment-element.mjs';
import '../../src/webview/composants/breadboard.mjs';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const checks = [];
const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });

function pdown(el, opts = {}) {
	el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, ...opts }));
}
function pup() {
	window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, button: 0 }));
}
function clickSelect(el, opts = {}) {
	pdown(el, opts);
	pup();
}

async function run() {
	const canvas = document.getElementById('canvas');
	const palette = document.getElementById('palette');
	const svg = document.getElementById('wires');
	const inspector = document.getElementById('inspector');
	const editor = new Editor(canvas, palette, svg, inspector);
	const led1 = editor.addPart('led', 100, 100);
	const led2 = editor.addPart('led', 300, 100);
	await wait(60);
	editor.addWire({ partId: led1.id, pin: 'A' }, { partId: led2.id, pin: 'C' },
		{ points: [{ x: 200, y: 60 }], color: 'green' });
	editor.redrawWires();
	await wait(30);

	// --- 1. Sélection d'un fil : classe + fourmis + halo -----------------------
	const path = svg.querySelector('path.wire');
	clickSelect(path);
	ok('fil : classe wire--selected posée', path.classList.contains('wire--selected'));
	let ants = svg.querySelector('g.wire-ants');
	const antPaths = ants ? [...ants.children] : [];
	const d0 = path.getAttribute('d') || '';
	ok('fil : fourmis présentes (2 tracés, d identique non vide)',
		ants && antPaths.length === 2 && d0.length > 0 && antPaths.every((p) => p.getAttribute('d') === d0),
		'd=' + d0.slice(0, 30));
	const csDark = ants ? getComputedStyle(antPaths[0]) : null;
	const csLight = ants ? getComputedStyle(antPaths[1]) : null;
	ok('fourmis : pointillés animés (dasharray 5, animation ants-march)',
		csDark && csDark.strokeDasharray.includes('5') && csDark.animationName === 'ants-march',
		csDark ? csDark.strokeDasharray + ' / ' + csDark.animationName : 'absent');
	ok('fourmis : deux teintes alternées (sombre != clair)',
		csDark && csLight && csDark.stroke !== csLight.stroke,
		(csDark && csDark.stroke) + ' vs ' + (csLight && csLight.stroke));
	ok('fil : halo accent (filter drop-shadow)',
		getComputedStyle(path).filter.includes('drop-shadow'));

	// --- 1 bis. Titre de l'inspecteur : équipotentielle accolée ----------------
	// « Fil A → C (Nœud 1) » : le nom de l'équipotentielle n'existait que dans le
	// DOM des fils / l'export SVG, il devient LISIBLE dans l'inspecteur. Le
	// libellé technique « Eqp<n> » a laissé place au terme métier TRADUISIBLE
	// « Nœud <n> », et il est CLIQUABLE (sélectionne toute l'équipotentielle).
	// Le banc tourne en anglais (pas de KABLIX_LANG) : on contrôle donc la chaîne
	// SOURCE « Node <n> », dont « Nœud <n> » est la traduction FR (i18n.mts).
	const wireTitle = inspector.querySelector('.inspector__subtitle')?.textContent || '';
	ok('inspecteur : titre du fil suffixé de son nœud (Node/Nœud <n>)',
		/\\((?:Node|N\\u0153ud) \\d+\\)\\s*$/.test(wireTitle), JSON.stringify(wireTitle));
	ok('inspecteur : titre du fil = broches puis nœud',
		/A.+C.*\\((?:Node|N\\u0153ud) 1\\)/.test(wireTitle), JSON.stringify(wireTitle));
	ok('inspecteur : plus aucun libellé technique « Eqp<n> » affiché',
		!/Eqp\\d/.test(wireTitle), JSON.stringify(wireTitle));
	const eqpLink = inspector.querySelector('.inspector__eqp');
	ok('inspecteur : le nom du nœud est un bouton cliquable',
		!!eqpLink && eqpLink.tagName === 'BUTTON' &&
		/(?:Node|N\\u0153ud) 1/.test(eqpLink.textContent || ''),
		eqpLink ? eqpLink.outerHTML.slice(0, 80) : 'absent');
	ok('inspecteur : le nom du nœud est présenté comme un lien (souligné)',
		!!eqpLink && getComputedStyle(eqpLink).textDecorationLine.includes('underline'));

	// --- 2. Coude inséré au double-clic : fourmis resynchronisées --------------
	const box = path.getBoundingClientRect();
	path.dispatchEvent(new MouseEvent('dblclick', {
		bubbles: true, clientX: box.left + box.width / 2, clientY: box.top + box.height / 2,
	}));
	await wait(20);
	ants = svg.querySelector('g.wire-ants');
	const d1 = path.getAttribute('d') || '';
	ok('coude inséré : d du fil changé + fourmis resynchronisées',
		d1 !== d0 && ants && [...ants.children].every((p) => p.getAttribute('d') === d1));

	// --- 3. Coude sélectionné : disque d'accent cerclé --------------------------
	const handle = document.querySelector('.wire-handle');
	ok('poignées de coude affichées', !!handle);
	if (handle) {
		clickSelect(handle);
		const cs = getComputedStyle(handle);
		ok('coude actif : classe wire-handle--active', handle.classList.contains('wire-handle--active'));
		ok('coude actif : disque (fond accent, rond, anneau)',
			cs.borderRadius === '50%' && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.boxShadow !== 'none',
			cs.borderRadius + ' / ' + cs.backgroundColor);
	}

	// --- 4. Sélection de composants : pointillé + halo --------------------------
	const body1 = editor.elementOf(led1.id).closest('.part__body') ??
		editor.elementOf(led1.id).parentElement;
	clickSelect(body1);
	const cont1 = body1.closest('.part') ?? body1.parentElement;
	ok('composant : classe part--selected posée', cont1.classList.contains('part--selected'));
	// Le cadre est porté par .part__selbox (calée sur le dessin), le corps ne
	// sert que de repli quand la boîte n'a pas pu être mesurée.
	const frame1 = body1.querySelector('.part__selbox') ?? body1;
	const csBody = getComputedStyle(frame1);
	ok('composant : pointillé + halo (outline dashed, box-shadow)',
		csBody.outlineStyle === 'dashed' && csBody.boxShadow !== 'none',
		csBody.outlineStyle + ' / ' + csBody.boxShadow.slice(0, 40));
	ok('composant : la sélection du composant a retiré les fourmis du fil',
		!svg.querySelector('g.wire-ants') && !path.classList.contains('wire--selected'));
	const body2 = editor.elementOf(led2.id).parentElement;
	pdown(body2, { ctrlKey: true });
	ok('Ctrl+clic : 2 composants en surbrillance',
		document.querySelectorAll('.part--selected').length === 2);

	// --- 5. Désélection : plus aucune trace -------------------------------------
	clickSelect(canvas);
	ok('clic sur le fond : plus de part--selected ni de poignées',
		document.querySelectorAll('.part--selected').length === 0 &&
		document.querySelectorAll('.wire-handle').length === 0);

	// --- 6. Lot de câbles (Ctrl+clic) : fourmis posées/retirées -----------------
	pdown(path, { ctrlKey: true });
	ok('Ctrl+clic fil : lot → fourmis + classe',
		!!svg.querySelector('g.wire-ants') && path.classList.contains('wire--selected'));
	pdown(path, { ctrlKey: true });
	ok('re-Ctrl+clic fil : lot vidé → fourmis retirées',
		!svg.querySelector('g.wire-ants') && !path.classList.contains('wire--selected'));

	// --- 6 bis. Clic sur « Nœud n » : toute l'équipotentielle sélectionnée -----
	// Trois fils, DEUX potentiels : led1.A—led2.C et led2.C—led3.A partagent la
	// borne led2.C (donc le même nœud), led3.C—led4.A est un nœud à part. Un clic
	// sur le nom du nœud doit prendre les DEUX premiers et EXCLURE le troisième.
	const led3 = editor.addPart('led', 500, 100);
	const led4 = editor.addPart('led', 700, 100);
	await wait(60);
	editor.addWire({ partId: led2.id, pin: 'C' }, { partId: led3.id, pin: 'A' }, { points: [] });
	editor.addWire({ partId: led3.id, pin: 'C' }, { partId: led4.id, pin: 'A' }, { points: [] });
	editor.redrawWires();
	await wait(30);
	editor.select(null);
	clickSelect(svg.querySelector('path.wire'));
	const link6 = inspector.querySelector('.inspector__eqp');
	ok('nœud : bouton présent sur le fil sélectionné', !!link6);
	link6?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
	const selWires = [...svg.querySelectorAll('path.wire.wire--selected')];
	ok('clic sur le nœud : les 2 fils du MÊME potentiel sont sélectionnés',
		selWires.length === 2, 'sélectionnés=' + selWires.length);
	ok('clic sur le nœud : le fil de l\\'autre potentiel reste NON sélectionné',
		svg.querySelectorAll('path.wire').length === 3 && selWires.length === 2);
	ok('clic sur le nœud : aucun composant embarqué dans la sélection',
		document.querySelectorAll('.part--selected').length === 0);
	// Le lot ainsi constitué est un lot de câbles ordinaire : l'inspecteur
	// affiche son décompte et la suppression groupée s'applique.
	ok('clic sur le nœud : l\\'inspecteur montre le lot de câbles',
		/2/.test(inspector.textContent || '') &&
		!!inspector.querySelector('.inspector__hint'));

		// --- 6 ter. RECOLORIAGE D'UN LOT de fils (v2026.7.138) ---------------------
		// Item « la sélection d'une équipotentielle ne permet pas de recolorier tous
		// les items, juste de les supprimer » : l'inspecteur d'un lot de câbles
		// n'offrait qu'un décompte + suppression. Il porte maintenant le MÊME
		// sélecteur de couleur que l'inspecteur d'un fil unique, appliqué à TOUT le
		// lot d'un coup. Les 2 fils du nœud sont ici sélectionnés.
		const lotIds = editor.diagram.wires.slice(0, 2).map((w) => w.id);
		const lotSwatches = [...inspector.querySelectorAll('.inspector__swatch')];
		ok('lot : sélecteur de couleur présent dans l inspecteur du lot',
			lotSwatches.length > 1, lotSwatches.length + ' pastilles');
		const avantCol = lotIds.map((id) => editor.diagram.wires.find((w) => w.id === id).color);
		// La DERNIÈRE pastille (couleur bien distincte de la 1re) sert de cible.
		const cible = lotSwatches[lotSwatches.length - 1];
		cible?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
		const apresCol = lotIds.map((id) => editor.diagram.wires.find((w) => w.id === id).color);
		ok('lot : le clic recolorie les DEUX fils du lot (même couleur)',
			apresCol[0] === apresCol[1] && apresCol[0] !== undefined,
			'avant=' + avantCol.join(',') + ' après=' + apresCol.join(','));
		ok('lot : la nouvelle couleur est APPLIQUÉE (différente de l ancienne)',
			apresCol[0] !== avantCol[0] || apresCol[1] !== avantCol[1],
			'avant=' + avantCol.join(',') + ' après=' + apresCol.join(','));
		// Le tracé suit : le stroke du path du 1er fil est bien renseigné.
		const path0 = svg.querySelector('path.wire');
		ok('lot : le tracé du fil reflète la couleur (stroke posé)',
			!!path0 && getComputedStyle(path0).stroke !== '',
			path0 ? getComputedStyle(path0).stroke : 'pas de path');

	// Remise en état pour la suite : on repart du seul premier fil.
	editor.select(null);
	for (const w of [...editor.diagram.wires].slice(1)) editor.removeWire(w.id);
	editor.removePart(led3.id);
	editor.removePart(led4.id);
	editor.redrawWires();
	await wait(30);

	// --- 7. Suppression du fil sélectionné : fil ET fourmis hors du DOM ---------
	clickSelect(svg.querySelector('path.wire'));
	window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true }));
	ok('Suppr : fil et fourmis retirés du DOM',
		!svg.querySelector('path.wire') && !svg.querySelector('g.wire-ants'));

	// --- 8. Modes d'affichage des noms (bouton « Noms », v2026.7.108) ----------
	// canvas--show-labels = tous ; canvas--labels-sel = sélection seule ;
	// aucune classe = aucun nom, même sélectionné ; pinout-shown gagne toujours.
	const bodyA = editor.elementOf(led1.id).parentElement;
	clickSelect(bodyA); // led1 sélectionnée, led2 non
	const headOf = (id) => editor.elementOf(id).closest('.part').querySelector('.part__head');
	const shown = (id) => getComputedStyle(headOf(id)).display !== 'none';
	canvas.classList.remove('canvas--show-labels', 'canvas--labels-sel');
	ok('noms : aucune case cochée → aucun nom, même sélectionné',
		!shown(led1.id) && !shown(led2.id));
	canvas.classList.add('canvas--labels-sel');
	ok('noms : « sélection seule » → nom du sélectionné uniquement',
		shown(led1.id) && !shown(led2.id));
	canvas.classList.remove('canvas--labels-sel');
	canvas.classList.add('canvas--show-labels');
	ok('noms : « tous les noms » → tous affichés', shown(led1.id) && shown(led2.id));
	headOf(led2.id).closest('.part').classList.add('part--pinout-shown');
	ok('noms : poster de brochage affiché → bandeau masqué malgré tout',
		shown(led1.id) && !shown(led2.id));
	canvas.classList.remove('canvas--show-labels');

	// --- 9. Catégorie des composants personnalisés (créateur, v2026.7.112) -----
	// category assignée → rangé dans la section standard ; sans → « Custom parts ».
	editor.loadCustomParts([
		{ type: 'custom-cat', label: 'Capteur Zz', kind: 'passive',
			svg: '<svg viewBox="0 0 20 20"><rect width="20" height="20"/></svg>', pins: [], category: 'Sensors' },
		{ type: 'custom-nocat', label: 'Truc Yy', kind: 'passive',
			svg: '<svg viewBox="0 0 20 20"><rect width="20" height="20"/></svg>', pins: [] },
	]);
	await wait(30);
	const sectionOf = (label) => {
		let current = '';
		for (const child of palette.children) {
			if (child.classList.contains('palette__section')) current = child.textContent.trim();
			else if (child.textContent.includes(label)) return current;
		}
		return null;
	};
	const sensorsLabel = sectionOf('Capteur Zz');
	const customLabel = sectionOf('Truc Yy');
	ok('créateur : composant catégorisé rangé dans sa catégorie (Sensors)',
		sensorsLabel !== null && sensorsLabel !== customLabel && /Capteurs|Sensors/.test(sensorsLabel ?? ''),
		sensorsLabel);
	ok('créateur : composant sans catégorie dans « Composants personnalisés »',
		/personnalisés|Custom/.test(customLabel ?? ''), customLabel);

	// --- 10. Bulle de nom de broche pendant le câblage (v2026.7.117) ------------
	const hotspotOf = (id, pin) => editor.rendered.get(id).hotspots.get(pin);
	const enter = (dot) => dot.dispatchEvent(new PointerEvent('pointerenter'));
	// Hors câblage : pas de bulle (le title natif suffit).
	enter(hotspotOf(led2.id, 'A'));
	ok('bulle : absente hors câblage', !document.querySelector('.pin-bubble'));
	// Câblage entamé depuis led1.A → survol de led2.A : bulle instantanée.
	hotspotOf(led1.id, 'A').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
	window.dispatchEvent(new PointerEvent('pointerup'));
	enter(hotspotOf(led2.id, 'A'));
	const bubble = document.querySelector('.pin-bubble');
	ok('bulle : affichée sur la broche visée pendant le câblage', !!bubble, bubble?.textContent);
	ok('bulle : porte le nom de la broche (anode)', /A|anode/i.test(bubble?.textContent ?? ''));
	ok('bulle : halo jaune préservé (pastilles .pin toujours survolables)',
		getComputedStyle(hotspotOf(led2.id, 'A')).pointerEvents !== 'none');
	// Taille et écart à la pastille mesurés à l'ÉCRAN : la bulle se contre-met à
	// l'échelle du zoom (v2026.7.215), sinon elle rétrécissait en vue d'ensemble.
	const bMesure = () => {
		const d = hotspotOf(led2.id, 'A').getBoundingClientRect();
		const b = document.querySelector('.pin-bubble').getBoundingClientRect();
		return { ecart: d.top + d.height / 2 - b.bottom, dx: b.left + b.width / 2 - (d.left + d.width / 2), w: b.width, h: b.height };
	};
	const bZ1 = bMesure();
	const camAvant = editor.getCamera();
	editor.setCamera({ ...camAvant, zoom: 2 });
	const bZ2 = bMesure();
	editor.setCamera(camAvant);
	ok('bulle : posée 9 px au-dessus du centre de la pastille',
		Math.abs(bZ1.ecart - 9) <= 1 && Math.abs(bZ1.dx) <= 1, 'écart=' + bZ1.ecart.toFixed(1) + ' Δcentre=' + bZ1.dx.toFixed(1));
	ok('bulle : zoom ×2 → même écart et même taille À L ÉCRAN',
		Math.abs(bZ2.ecart - 9) <= 1 && Math.abs(bZ2.w - bZ1.w) <= 1 && Math.abs(bZ2.h - bZ1.h) <= 1,
		'écart=' + bZ2.ecart.toFixed(1) + ' ' + bZ2.w.toFixed(0) + 'x' + bZ2.h.toFixed(0) +
		' contre ' + bZ1.w.toFixed(0) + 'x' + bZ1.h.toFixed(0));
	// Fil terminé : la bulle disparaît et le title natif est restauré.
	hotspotOf(led2.id, 'A').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
	ok('bulle : retirée à la fin du câblage', !document.querySelector('.pin-bubble'));
	ok('bulle : title natif restauré', hotspotOf(led2.id, 'A').title.length > 0);

	// --- 10bis. Bulle en DÉPLAÇANT une extrémité de fil (v2026.8.2) -------------
	// Le survol ne peut rien déclencher dans ce geste (la poignée reste sous le
	// curseur) : la broche d'arrivée restait muette alors qu'elle se nomme
	// pendant un câblage neuf. C'est l'accrochage lui-même qui porte la bulle.
	for (const w of [...editor.diagram.wires]) editor.removeWire(w.id);
	await wait(10);
	editor.addWire({ partId: led1.id, pin: 'A' }, { partId: led2.id, pin: 'C' }, { color: 'green' });
	editor.redrawWires();
	const filBulle = editor.diagram.wires[0];
	editor.select({ kind: 'wire', id: filBulle.id });
	await wait(30);
	const bouts = document.querySelectorAll('.wire-endpoint');
	ok('extrémités : les deux poignées du fil sélectionné sont posées', bouts.length === 2, bouts.length);
	const centreDe = (dot) => {
		const r = dot.getBoundingClientRect();
		return { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 };
	};
	const viseA = centreDe(hotspotOf(led2.id, 'A'));
	pdown(bouts[1], centreDe(bouts[1]));
	window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, ...viseA }));
	await wait(20);
	const bDep = document.querySelector('.pin-bubble');
	ok('extrémité déplacée : la broche visée se nomme, comme au câblage', !!bDep, bDep && bDep.textContent);
	ok('extrémité déplacée : la bulle nomme bien l anode visée',
		/A|anode/i.test((bDep && bDep.textContent) || ''), bDep && bDep.textContent);
	window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: viseA.clientX + 400, clientY: viseA.clientY + 300 }));
	await wait(20);
	ok('extrémité déplacée : loin de toute broche, plus de bulle', !document.querySelector('.pin-bubble'));
	window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, ...viseA }));
	await wait(20);
	ok('extrémité déplacée : la bulle revient en repassant sur la broche',
		!!document.querySelector('.pin-bubble'));
	window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, ...viseA }));
	await wait(20);
	ok('extrémité lâchée : la bulle est retirée', !document.querySelector('.pin-bubble'));
	ok('extrémité lâchée : le fil est bien rebranché sur la broche nommée',
		editor.diagram.wires[0].b.pin === 'A', JSON.stringify(editor.diagram.wires[0].b));

// --- 10ter. Fil choisi : on DÉPLACE la connexion, on n'en câble pas une neuve --
	// Les deux pastilles se superposent au pixel près. La broche gagnait le clic
	// (elle s'allumait même en jaune sous la poignée), donc saisir l'extrémité
	// partait câbler un fil neuf. Fil choisi → la broche se tait ; fil relâché →
	// elle reconnecte comme avant.
	{
		for (const w of [...editor.diagram.wires]) editor.removeWire(w.id);
		await wait(10);
		editor.addWire({ partId: led1.id, pin: 'A' }, { partId: led2.id, pin: 'C' }, { color: 'green' });
		editor.redrawWires();
		const filP = editor.diagram.wires[0];
		const brocheA = hotspotOf(led1.id, 'A');
		// Une pastille « muette » ne reçoit plus le clic : c'est la poignée posée
		// dessus (z=8, au-dessus des composants) qui le prend. elementFromPoint
		// est inutilisable ici — la LED tombe hors de la fenêtre du navigateur
		// sans tête — on lit donc le réglage appliqué à la pastille elle-même.
		const clicable = (dot) => getComputedStyle(dot).pointerEvents !== 'none';
		editor.select(null);
		await wait(20);
		ok('fil non choisi : la broche reste la cible du clic (câblage)',
			clicable(brocheA), brocheA.className);
		editor.select({ kind: 'wire', id: filP.id });
		await wait(30);
		ok('fil choisi : la broche ne prend plus le clic, la poignée le prend',
			!clicable(brocheA) && document.querySelectorAll('.wire-endpoint').length === 2,
			getComputedStyle(brocheA).pointerEvents);
		ok('fil choisi : la broche porte la marque qui la rend muette',
			brocheA.classList.contains('pin--wire-end'), brocheA.className);
		ok('fil choisi : les deux extrémités sont marquées, pas une de plus',
			document.querySelectorAll('.pin--wire-end').length === 2,
			document.querySelectorAll('.pin--wire-end').length);
		editor.select(null);
		await wait(20);
		ok('fil relâché : la marque est retirée, la broche reconnecte',
			!brocheA.classList.contains('pin--wire-end') && clicable(brocheA),
			brocheA.className);

		// Halo jaune sous la poignée (item v2026.9.0.44) : quand le fil est choisi,
		// on ne doit voir QUE le point blanc/vert de l'extrémité. Le halo, posé
		// au-dessus de tout, brouillait le repère.
		const canvasEl = document.getElementById('canvas');
		const centreDe = (dot) => {
			const b = dot.getBoundingClientRect();
			return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
		};
		const cA = centreDe(brocheA);
		const survole = async (x, y) => {
			canvasEl.dispatchEvent(new PointerEvent('pointermove',
				{ bubbles: true, clientX: x, clientY: y, buttons: 0 }));
			await wait(30);
		};
		await survole(cA.x + 400, cA.y + 400);
		await survole(cA.x, cA.y);
		ok('fil NON choisi : le halo jaune s’allume bien sur la broche survolée',
			!!document.querySelector('.pin-hoist-dot'));
		editor.select({ kind: 'wire', id: filP.id });
		await wait(30);
		ok('fil choisi : le halo jaune s’éteint sous la poignée d’extrémité',
			!document.querySelector('.pin-hoist-dot'));
		await survole(cA.x + 400, cA.y + 400);
		await survole(cA.x, cA.y);
		ok('fil choisi : re-survolée, l’extrémité n’allume toujours pas de halo',
			!document.querySelector('.pin-hoist-dot'));
		editor.select(null);
		await wait(20);
	}

	// --- 11. Couleur de sélection --kx-select (v2026.7.119) ---------------------
	// On repart d'un schéma propre : le fil de la section 8 a été supprimé et la
	// section 10 (bulle) a pu créer un fil parasite → on efface tout et on en
	// recrée UN seul.
	editor.select(null);
	for (const w of [...editor.diagram.wires]) editor.removeWire(w.id);
	await wait(10);
	editor.addWire({ partId: led1.id, pin: 'A' }, { partId: led2.id, pin: 'C' },
		{ points: [{ x: 200, y: 60 }], color: 'green' });
	editor.redrawWires();
	await wait(20);
	const wpath = svg.querySelector('path.wire');
	// Défaut vif #e973e9 = rgb(233,115,233) : le fil sélectionné en porte le halo.
	clickSelect(wpath);
	await wait(20);
	const rose = 'rgb(233, 115, 233)';
	const wFilter = getComputedStyle(wpath).filter;
	ok('couleur : halo du fil = --kx-select rose par défaut (#e973e9)',
		wFilter.includes(rose) || wFilter.includes('#e973e9') || wFilter.toLowerCase().includes('e973e9'), 'filter=' + wFilter);
	// Variable surchargée sur :root → le halo suit la nouvelle couleur.
	document.documentElement.style.setProperty('--kx-select', '#00ff00');
	await wait(10);
	ok('couleur : réglable (--kx-select #00ff00 → halo vert)',
		getComputedStyle(wpath).filter.includes("rgb(0, 255, 0)"));
	document.documentElement.style.removeProperty('--kx-select');
	editor.select(null);
	await wait(10);

	// --- 12. Boîte de sélection (marquee) : les CÂBLES sont marqués (v2026.7.119) -
	// On travaille en coords CLIENT (écran) : positions réelles des pastilles des
	// extrémités du fil, pour que le marquee (qui reconvertit via canvasPoint,
	// pan/zoom compris) englobe bien le câble.
	const dotOf = (ep) => editor.rendered.get(ep.partId).hotspots.get(ep.pin).getBoundingClientRect();
	const dA = dotOf(editor.diagram.wires[0].a), dB = dotOf(editor.diagram.wires[0].b);
	const aX = dA.left + dA.width / 2, aY = dA.top + dA.height / 2;
	const bX = dB.left + dB.width / 2, bY = dB.top + dB.height / 2;
	const cMin = { x: Math.min(aX, bX) - 40, y: Math.min(aY, bY) - 60 };
	const cMax = { x: Math.max(aX, bX) + 40, y: Math.max(aY, bY) + 60 };
	// Coords monde pour le contrôle direct de wiresInRect (via canvasPoint).
	const aC = editor.hotspotCenter(editor.diagram.wires[0].a);
	const bC = editor.hotspotCenter(editor.diagram.wires[0].b);
	const boxMinX = Math.min(aC.x, bC.x) - 40, boxMaxX = Math.max(aC.x, bC.x) + 40;
	const boxMinY = Math.min(aC.y, bC.y) - 60, boxMaxY = Math.max(aC.y, bC.y) + 60;
	// Marquee englobant les 2 extrémités → le câble est pris.
	pdown(canvas, { clientX: cMin.x, clientY: cMin.y });
	window.dispatchEvent(new PointerEvent('pointermove', { clientX: cMin.x + 10, clientY: cMin.y + 10, bubbles: true }));
	window.dispatchEvent(new PointerEvent('pointermove', { clientX: (cMin.x + cMax.x) / 2, clientY: (cMin.y + cMax.y) / 2, bubbles: true }));
	window.dispatchEvent(new PointerEvent('pointermove', { clientX: cMax.x, clientY: cMax.y, bubbles: true }));
	await wait(10);
	const wSelDuringMarquee = !!svg.querySelector('path.wire.wire--selected');
	pup();
	await wait(20);
	ok('marquee : le câble entièrement encadré est marqué wire--selected',
		wSelDuringMarquee || !!svg.querySelector('path.wire.wire--selected'));
	// Contre-épreuve : boîte qui ne couvre qu'UNE extrémité → fil non pris.
	editor.select(null);
	await wait(10);
	const midCX = (aX + bX) / 2;
	pdown(canvas, { clientX: Math.min(aX, bX) - 40, clientY: cMin.y });
	window.dispatchEvent(new PointerEvent('pointermove', { clientX: Math.min(aX, bX) - 30, clientY: cMin.y + 10, bubbles: true }));
	window.dispatchEvent(new PointerEvent('pointermove', { clientX: midCX, clientY: cMax.y, bubbles: true }));
	await wait(10);
	const partialSel = svg.querySelector('path.wire')?.classList.contains('wire--selected');
	pup();
	await wait(10);
	ok('marquee : fil à cheval sur le bord NON pris (extrémité hors boîte)', !partialSel);

	// --- Inspecteur du PCA9685 : adresse réglée par les pads AD0..AD5 ----------
	// L'adresse n'est plus une liste : six cases (pad haut = 1) et l'adresse
	// 0x40..0x7F calculée s'affiche sous elles ET part dans l'attr address
	// (c'est lui que lit la simulation).
	const pca = editor.addPart('pca9685', 600, 400);
	await wait(60);
	editor.select({ kind: 'part', id: pca.id });
	await wait(30);
	const boxes = [...inspector.querySelectorAll('input.inspector__checkbox')];
	ok('inspecteur PCA : 6 cases à cocher AD0..AD5', boxes.length === 6, boxes.length);
	ok("inspecteur PCA : plus de liste déroulante d'adresse",
		!inspector.querySelector('select'));
	const addrText = () => inspector.querySelector('.inspector__address')?.textContent ?? '';
	ok("inspecteur PCA : adresse 0x7F affichée (pads d'usine tous hauts)",
		addrText().includes('0x7F'), addrText());
	ok('inspecteur PCA : les 6 cases sont cochées au départ', boxes.every((b) => b.checked));
	// Décoche AD0 → 0x7E, et l'attr suit.
	boxes[0].checked = false;
	boxes[0].dispatchEvent(new Event('change', { bubbles: true }));
	await wait(40);
	ok('inspecteur PCA : AD0 décoché → adresse 0x7E affichée', addrText().includes('0x7E'), addrText());
	ok('inspecteur PCA : attr address = 0x7E (lu par la simulation)',
		pca.attrs?.address === '0x7E', pca.attrs?.address);
	// Décoche tout → 0x40 (PCA9685 nu).
	for (const b of [...inspector.querySelectorAll('input.inspector__checkbox')]) {
		if (b.checked) { b.checked = false; b.dispatchEvent(new Event('change', { bubbles: true })); await wait(30); }
	}
	ok('inspecteur PCA : tous les pads bas → 0x40', pca.attrs?.address === '0x40' && addrText().includes('0x40'),
		\`\${pca.attrs?.address} / \${addrText()}\`);

	// --- 13. Pose depuis la palette par DÉPLACEMENT (v2026.7.136) --------------
	// Le glisser-déposer HTML5 est remplacé par un vrai déplacement : au clic
	// maintenu sur un bouton de palette, le composant est créé sous le curseur et
	// suit la souris jusqu'au relâché. Ce qu'on déplace EST le composant, donc il
	// se pose exactement là où on le lâche — c'est le point que l'ancienne
	// mécanique (image de glissement posée par le navigateur) ratait.
	editor.select(null);
	await wait(10);
	const ledBtn = [...palette.querySelectorAll('.palette__item')]
		.find((b) => (b.dataset.search || '').includes('led') || /LED/i.test(b.textContent));
	ok('palette : bouton de composant trouvé pour la pose', !!ledBtn, ledBtn?.textContent);
	if (ledBtn) {
		// Taille RÉELLE d'une LED posée sur la feuille (référence d'échelle).
		const ref = editor.addPart('led', 20, 500);
		await wait(60);
		const refEl = editor.elementOf(ref.id);
		const rw = refEl.offsetWidth, rh = refEl.offsetHeight;
		editor.removePart(ref.id);
		editor.select(null);
		await wait(20);

		const before = editor.diagram.parts.length;
		const cbox = canvas.getBoundingClientRect();
		const bbox = ledBtn.getBoundingClientRect();
		const downX = bbox.left + bbox.width / 2, downY = bbox.top + bbox.height / 2;
		// Appui SUR LE BOUTON : le composant doit apparaître immédiatement.
		ledBtn.dispatchEvent(new PointerEvent('pointerdown', {
			bubbles: true, button: 0, clientX: downX, clientY: downY }));
		await wait(60);
		ok('appui sur la palette : le composant est créé TOUT DE SUITE',
			editor.diagram.parts.length === before + 1,
			editor.diagram.parts.length + ' / attendu ' + (before + 1));

		// Déplacement en DEUX temps : un point intermédiaire (dont on vérifie que le
		// composant l'a réellement suivi, AVANT tout recentrage de fin de geste),
		// puis le point de lâcher. Sans ce contrôle intermédiaire, le recentrage du
		// relâché suffirait à faire passer le test même si rien ne suivait la souris.
		const midX = cbox.left + 250, midY = cbox.top + 180;
		window.dispatchEvent(new PointerEvent('pointermove', {
			bubbles: true, clientX: midX, clientY: midY }));
		await wait(60);
		const stepEl = editor.elementOf(editor.diagram.parts[editor.diagram.parts.length - 1].id);
		const stepBody = stepEl.closest('.part__body') ?? stepEl.parentElement;
		const sr = stepBody.getBoundingClientRect();
		ok('en cours de geste : le composant est DÉJÀ au point intermédiaire (±14 px)',
			Math.abs(sr.left + sr.width / 2 - midX) <= 14 &&
			Math.abs(sr.top + sr.height / 2 - midY) <= 14,
			'centre ' + Math.round(sr.left + sr.width / 2) + ',' + Math.round(sr.top + sr.height / 2) +
			' vs souris ' + Math.round(midX) + ',' + Math.round(midY));

		const dropX = cbox.left + 400, dropY = cbox.top + 300;
		window.dispatchEvent(new PointerEvent('pointermove', {
			bubbles: true, clientX: dropX, clientY: dropY }));
		await wait(60);
		const posed = editor.diagram.parts[editor.diagram.parts.length - 1];
		const midEl = editor.elementOf(posed.id);
		const midBody = midEl.closest('.part__body') ?? midEl.parentElement;
		const mr = midBody.getBoundingClientRect();
		// PENDANT le geste, le composant suit déjà la souris (c'est tout l'intérêt :
		// ce qu'on voit bouger est le composant lui-même, pas une image).
		ok('pendant le geste : le composant SUIT la souris (±14 px)',
			Math.abs(mr.left + mr.width / 2 - dropX) <= 14 &&
			Math.abs(mr.top + mr.height / 2 - dropY) <= 14,
			'centre ' + Math.round(mr.left + mr.width / 2) + ',' + Math.round(mr.top + mr.height / 2) +
			' vs souris ' + Math.round(dropX) + ',' + Math.round(dropY));

		window.dispatchEvent(new PointerEvent('pointerup', {
			bubbles: true, clientX: dropX, clientY: dropY }));
		await wait(300);
		ok('relâché : un seul composant posé', editor.diagram.parts.length === before + 1,
			editor.diagram.parts.length + ' / attendu ' + (before + 1));
		const dropped = editor.diagram.parts[editor.diagram.parts.length - 1];
		const dEl = editor.elementOf(dropped.id);
		const dBody = dEl.closest('.part__body') ?? dEl.parentElement;
		const dr = dBody.getBoundingClientRect();
		const cxx = dr.left + dr.width / 2, cyy = dr.top + dr.height / 2;
		// Tolérance = accrochage grille de 10 px (snapPartToGrid) + demi-pastille.
		ok('relâché : composant posé LÀ OÙ ON LE LÂCHE (±12 px)',
			Math.abs(cxx - dropX) <= 12 && Math.abs(cyy - dropY) <= 12,
			'centre ' + Math.round(cxx) + ',' + Math.round(cyy) +
			' vs lâcher ' + Math.round(dropX) + ',' + Math.round(dropY));
		// Échelle 1 : le composant posé fait la même taille qu'un composant déjà posé.
		ok("relâché : composant à l'échelle 1 (même taille que le même composant déjà posé)",
			Math.abs(dEl.offsetWidth - rw) <= 1 && Math.abs(dEl.offsetHeight - rh) <= 1,
			dEl.offsetWidth + 'x' + dEl.offsetHeight + ' vs ' + rw + 'x' + rh);
	}

	// --- 12. Rectangle de sélection CALÉ SUR LE DESSIN -------------------------
	// Le cadre était porté par .part__body, c'est-à-dire par le viewBox du SVG,
	// que le dessin ne remplit presque jamais : 51 px de vide sous le servo,
	// 14 px sous la LED, 10 px de chaque côté d'une résistance. Il est désormais
	// posé sur la boîte réellement dessinée (getBBox), sans toucher ni la
	// position, ni la taille, ni les broches du composant.
	const rdd = (v) => Math.round(v * 10) / 10;
	const tightBox = (el) => {
		// Boîte du contenu dessiné, en pixels écran (mesure indépendante du code testé).
		const svgs = [...(el.shadowRoot ?? el).querySelectorAll('svg')].filter((s) => !s.parentElement?.closest('svg'));
		const svg = svgs.sort((a, b) => (b.width.baseVal.value * b.height.baseVal.value) - (a.width.baseVal.value * a.height.baseVal.value))[0];
		const g = svg.getBBox();
		const m = svg.getScreenCTM();
		const pt = (px, py) => ({ x: m.a * px + m.c * py + m.e, y: m.b * px + m.d * py + m.f });
		const p1 = pt(g.x, g.y), p2 = pt(g.x + g.width, g.y + g.height);
		return { left: Math.min(p1.x, p2.x), top: Math.min(p1.y, p2.y), right: Math.max(p1.x, p2.x), bottom: Math.max(p1.y, p2.y) };
	};
	const fitRows = [];
	let fx = 100;
	for (const type of ['led', 'resistor', 'servo', 'keypad', 'buzzer']) {
		const p = editor.addPart(type, fx, 1400);
		fx += 340;
		await wait(120);
		editor.select({ kind: 'part', id: p.id });
		await wait(80);
		const r = editor.rendered.get(p.id);
		const bodyEl = r.container.querySelector('.part__body');
		const sel = bodyEl.querySelector('.part__selbox');
		const sb = sel ? sel.getBoundingClientRect() : null;
		const bb = bodyEl.getBoundingClientRect();
		const tb = tightBox(r.el);
		fitRows.push({ type, sel: !!sel,
			gainW: sb ? rdd(bb.width - sb.width) : 0, gainH: sb ? rdd(bb.height - sb.height) : 0,
			dl: sb ? rdd(tb.left - sb.left) : 0, dt: sb ? rdd(tb.top - sb.top) : 0,
			dr: sb ? rdd(sb.right - tb.right) : 0, db: sb ? rdd(sb.bottom - tb.bottom) : 0,
			id: p.id, x: r.part.x, y: r.part.y });
	}
	ok('sélection : boîte mesurée posée sur chaque composant',
		fitRows.every((f) => f.sel), fitRows.map((f) => f.type + ':' + f.sel).join(' '));
	ok('sélection : cadre COLLÉ au dessin (±1 px sur les 4 côtés)',
		fitRows.every((f) => Math.abs(f.dl) <= 1 && Math.abs(f.dt) <= 1 && Math.abs(f.dr) <= 1 && Math.abs(f.db) <= 1),
		fitRows.map((f) => f.type + ' ' + [f.dl, f.dt, f.dr, f.db].join('/')).join(' | '));
	ok('sélection : cadre PLUS SERRÉ que le corps (viewBox)',
		fitRows.every((f) => f.gainW > 0 || f.gainH > 0),
		fitRows.map((f) => f.type + ' -' + f.gainW + 'x-' + f.gainH).join(' '));
	// Le buzzer place une note de musique de 8x8 AVANT son dessin : le cadre ne
	// doit pas se caler dessus (contre-epreuve du choix du plus grand svg).
	const buz = fitRows.find((f) => f.type === 'buzzer');
	ok('sélection : buzzer encadré sur son DESSIN, pas sur sa note de musique (8 px)',
		buz && buz.gainW >= 0 && buz.gainH >= 0 && buz.dl <= 1, JSON.stringify(buz));
	// La geometrie du composant ne bouge pas : c'est le cadre qui change, pas lui.
	const geomOk = fitRows.every((f) => {
		const r = editor.rendered.get(f.id);
		return r.part.x === f.x && r.part.y === f.y;
	});
	ok('sélection : le composant n a PAS bougé (pattes toujours sur la grille)', geomOk);
	// Rotation : le cadre tourne avec le corps et reste colle au dessin.
	const rotId = fitRows.find((f) => f.type === 'servo').id;
	const rr = editor.rendered.get(rotId);
	const rotBody = rr.container.querySelector('.part__body');
	// Re-sélectionner : les composants mesurés ensuite dans la boucle ont pris la
	// sélection, la boîte du servo n'est donc plus affichée (donc mesurée à 0).
	editor.select({ kind: 'part', id: rotId });
	await wait(60);
	const b0el = rotBody.querySelector('.part__selbox');
	const b0 = b0el ? b0el.getBoundingClientRect() : { width: 0, height: 0 };
	rr.part.rotation = 90;
	editor.applyRotation(rr.part, rotBody);
	editor.select(null);
	editor.select({ kind: 'part', id: rotId });
	await wait(80);
	const b90el = rotBody.querySelector('.part__selbox');
	const b90 = b90el ? b90el.getBoundingClientRect() : null;
	ok('sélection : cadre tourné à 90° (dimensions échangées, toujours collé)',
		b90 && Math.abs(b90.width - b0.height) < 1.5 && Math.abs(b90.height - b0.width) < 1.5,
		b90 ? rdd(b0.width) + 'x' + rdd(b0.height) + ' -> ' + rdd(b90.width) + 'x' + rdd(b90.height) : 'aucune boîte');
	editor.select(null);

	// --- 13. Quadrillage masquable (bouton ▦ de la barre de dessin) ------------
	// Bascule d'AFFICHAGE seulement : la feuille garde son fond (la zone de
	// travail reste delimitee) et la grille MAGNETIQUE de pose n'est pas touchee.
	const sheet = canvas.querySelector('.canvas__sheet');
	const gridOf = () => getComputedStyle(sheet).backgroundImage;
	const gridOn0 = gridOf();
	ok('grille : quadrillee par defaut', gridOn0.includes('gradient'), gridOn0.slice(0, 40));
	const off = editor.toggleGrid();
	await wait(30);
	ok('grille : bouton ▦ masque le quadrillage',
		off === false && !gridOf().includes('gradient') && editor.isGridShown() === false, gridOf().slice(0, 40));
	ok('grille masquee : la feuille garde son fond (zone de travail delimitee)',
		getComputedStyle(sheet).backgroundColor !== 'rgba(0, 0, 0, 0)', getComputedStyle(sheet).backgroundColor);
	// La pose reste magnetique : un composant pose hors grille est recale au pas de 10.
	// La bascule ne touche QUE l'affichage : un meme composant pose grille masquee
	// puis grille visible atterrit exactement au meme endroit, avec les memes broches.
	const posOf = (p) => {
		const pins = editor.rendered.get(p.id).el.pinInfo;
		return p.x + '/' + p.y + '/' + pins.map((pn) => pn.x + ',' + pn.y).join(' ');
	};
	const snapOff = editor.addPart('led', 137, 143);
	await wait(160);
	const geomOff = posOf(snapOff);
	editor.toggleGrid(true);
	await wait(30);
	const snapOn = editor.addPart('led', 137, 343);
	await wait(160);
	const geomOn = posOf(snapOn).replace('/343/', '/143/');
	editor.toggleGrid(false);
	await wait(30);
	ok('grille masquee : pose et broches INCHANGEES (affichage seulement)',
		geomOff === geomOn, geomOff + '  vs  ' + geomOn);
	const on = editor.toggleGrid();
	await wait(30);
	ok('grille : second clic la ramene',
		on === true && gridOf().includes('gradient') && editor.isGridShown() === true, gridOf().slice(0, 40));

	// --- 14. Propriétés PARTAGÉES d'une sélection multiple homogène ------------
	// Plusieurs composants du MÊME type sélectionnés : leurs propriétés sont
	// éditables dans l'inspecteur et chaque changement s'applique à TOUS. Types
	// mêlés : ancien comportement (résumé + transformations seulement).
	const ml = [editor.addPart('led', 100, 1900), editor.addPart('led', 240, 1900), editor.addPart('led', 380, 1900)];
	await wait(160);
	editor.select(null); // addPart sélectionne le dernier posé : on repart de zéro
	await wait(30);
	// Ctrl+clic réel sur les 3 corps (le vrai chemin utilisateur).
	for (const p of ml) {
		clickSelect(editor.rendered.get(p.id).container.querySelector('.part__body'), { ctrlKey: true });
		await wait(30);
	}
	ok('multi : 3 LED sélectionnées', editor.selectedParts.size === 3, 'n=' + editor.selectedParts.size);
	const insText = () => inspector.textContent || '';
	// Le banc tourne en anglais (i18n de la webview non chargé) : « 3 × LED — shared properties ».
	ok('multi homogène : titre « 3 × LED — propriétés communes »',
		// Le signe multiplie est bati par son code point : un « × » ecrit dans
		// une chaine serait consomme par le litteral, et le caractere brut ne
		// survit pas au bundle esbuild. Banc en anglais : « shared properties ».
		insText().includes('3 ' + String.fromCharCode(0xd7) + ' LED')
			&& /shared properties|propriétés communes/i.test(insText()),
		JSON.stringify(insText().slice(10, 24)));
	// Ligne PROPRE à la sélection homogène : « Drag a part to move the whole
	// selection. » existait déjà, on exige donc le texte « Changing a property ».
	ok('multi homogène : aide « modifier une propriété l applique à toute la sélection »',
		/Changing a property|Modifier une propriété/i.test(inspector.querySelector('.inspector__help')?.textContent || ''),
		(inspector.querySelector('.inspector__help')?.textContent || 'absente').slice(0, 70));
	// La propriété color de la LED s'affiche en pastilles : elles doivent être là.
	const sw = [...inspector.querySelectorAll('.inspector__swatch')];
	ok('multi homogène : contrôle de propriété affiché (7 pastilles de couleur)',
		sw.length === 7, 'n=' + sw.length);
	// Clic sur « blue » (4e couleur du catalogue : red green blue …) → les 3 LED.
	const before = ml.map((p) => editor.rendered.get(p.id).part.attrs.color).join(',');
	if (sw[2]) sw[2].click(); // absent = fonctionnalite neutralisee : echec propre plus bas
	await wait(80);
	const after = ml.map((p) => editor.rendered.get(p.id).part.attrs.color);
	ok('multi homogène : un clic change la propriété des TROIS composants',
		after.every((c) => c === 'blue'), before + ' -> ' + after.join(','));
	// L'élément rendu suit aussi (attribut DOM), pas seulement le modèle.
	const attrs = ml.map((p) => editor.rendered.get(p.id).el.getAttribute('color'));
	ok('multi homogène : attribut posé sur les 3 éléments rendus (dessin à jour)',
		attrs.every((c) => c === 'blue'), attrs.join(','));
	// Champ à suffixes SI (résistance) : même chose sur une valeur numérique.
	const mr = [editor.addPart('resistor', 100, 2100), editor.addPart('resistor', 240, 2100)];
	await wait(160);
	editor.select(null);
	await wait(30);
	for (const p of mr) {
		clickSelect(editor.rendered.get(p.id).container.querySelector('.part__body'), { ctrlKey: true });
		await wait(30);
	}
	const rin = inspector.querySelector('.inspector__control');
	if (rin) {
		rin.value = '2.2k';
		rin.dispatchEvent(new Event('change', { bubbles: true }));
	}
	await wait(80);
	const rvals = mr.map((p) => editor.rendered.get(p.id).part.attrs.value);
	ok('multi homogène : champ SI (2.2k) appliqué aux DEUX résistances',
		!!rin && rvals.every((v) => Number(v) === 2200), rvals.join(','));
	// Contre-épreuve : types MÊLÉS → pas de propriété partagée, résumé d'origine.
	const mixA = editor.addPart('led', 100, 2300);
	const mixB = editor.addPart('resistor', 240, 2300);
	await wait(160);
	editor.select(null);
	await wait(30);
	for (const p of [mixA, mixB]) {
		clickSelect(editor.rendered.get(p.id).container.querySelector('.part__body'), { ctrlKey: true });
		await wait(30);
	}
	const mixText = insText();
	ok('multi MÊLÉ : résumé d origine, aucune propriété partagée',
		/2/.test(mixText) && !/×/.test(mixText) && inspector.querySelectorAll('.inspector__swatch').length === 0,
		mixText.slice(0, 80));
	// Un seul composant sélectionné : inspecteur individuel inchangé.
	editor.select(null);
	editor.select({ kind: 'part', id: ml[0].id });
	await wait(60);
	ok('sélection simple : inspecteur individuel INCHANGÉ (titre LED, pas de « × »)',
		/LED/.test(insText()) && !/×/.test(insText()) && inspector.querySelectorAll('.inspector__swatch').length === 7,
		insText().slice(0, 60));
	editor.select(null);

	// --- Broche recouverte par le corps d'un voisin (item v2026.7.144) ---------
	// Le corps d'un composant (surtout à gros viewBox / fond plein) capte le clic
	// sur tout son rectangle et masque les broches d'un autre placé dessous. Au
	// SURVOL, le composant de la broche visée est hissé (.part--pin-reachable) et
	// la broche redevient cliquable. On reproduit le défaut avec un servo (fond
	// plein) posé au-dessus d'une broche de LED, puis on vérifie le survol.
	for (const p of [...editor.diagram.parts]) editor.removePart?.(p.id);
	await wait(30);
	const covLed = editor.addPart('led', 400, 400);
	await wait(120);
	editor.select(null);
	const covPin = [...editor.rendered.get(covLed.id).hotspots.values()][0];
	const covServo = editor.addPart('servo', 250, 250);
	await wait(150);
	editor.select(null);
	// Recale le servo pour que son corps (fond plein) recouvre la broche de la LED.
	{
		const sPart = editor.diagram.parts.find((p) => p.id === covServo.id);
		const sb0 = editor.rendered.get(covServo.id).container.querySelector('.part__body').getBoundingClientRect();
		let pr = covPin.getBoundingClientRect();
		const pc = { x: pr.left + pr.width / 2, y: pr.top + pr.height / 2 };
		sPart.x += pc.x - (sb0.left + sb0.width / 2);
		sPart.y += pc.y - (sb0.bottom - 10);
		const c = editor.rendered.get(covServo.id).container;
		c.style.left = sPart.x + 'px';
		c.style.top = sPart.y + 'px';
	}
	await wait(120);
	if (editor.fitView) editor.fitView();
	await wait(150);
	const covCanvas = document.getElementById('canvas');
	const cpr = covPin.getBoundingClientRect();
	const ccx = cpr.left + cpr.width / 2, ccy = cpr.top + cpr.height / 2;
	const cservoBody = editor.rendered.get(covServo.id).container.querySelector('.part__body').getBoundingClientRect();
	const covers = ccx >= cservoBody.left && ccx <= cservoBody.right && ccy >= cservoBody.top && ccy <= cservoBody.bottom;
	ok('broche recouverte : le corps du servo recouvre bien la broche (repro)', covers,
		'pin=' + Math.round(ccx) + ',' + Math.round(ccy));
	const hitBefore = document.elementFromPoint(ccx, ccy);
	ok('broche recouverte : DÉFAUT reproduit (sans survol, le servo vole le clic)',
		hitBefore && hitBefore.tagName === 'KABLIX-SERVO', hitBefore ? (hitBefore.className || hitBefore.tagName) : 'null');
	covCanvas.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: ccx, clientY: ccy, buttons: 0 }));
	await wait(30);
	const covLedCont = editor.rendered.get(covLed.id).container;
	ok('broche recouverte : au survol, son composant est hissé (.part--pin-reachable)',
		covLedCont.classList.contains('part--pin-reachable'), covLedCont.className);
	const hitAfter = document.elementFromPoint(ccx, ccy);
	// La cible du clic est soit la vraie pastille (hissée), soit le halo posé à son
	// aplomb : depuis v2026.8.29 le halo est cliquable et RELAIE le clic vers elle
	// (seule issue quand le hissage ne peut pas jouer, cf. trous de platine).
	ok('broche recouverte : redevient CLIQUABLE au survol (pastille ou halo)',
		hitAfter && hitAfter.classList
			&& (hitAfter.classList.contains('pin') || hitAfter.classList.contains('pin-hoist-dot')),
		hitAfter ? (hitAfter.className || hitAfter.tagName) : 'null');
	// Re-survol pour les contrôles « corps sous les fils » + rond de sélection.
	covCanvas.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: ccx, clientY: ccy, buttons: 0 }));
	await wait(30);
	// Item v2026.7.145 : le corps hissé ne doit JAMAIS masquer les fils. Son z-index
	// effectif reste SOUS celui de la couche des fils (.wires, z=5).
	const zHoisted = Number(getComputedStyle(covLedCont).zIndex) || 0;
	const zWires = Number(getComputedStyle(document.getElementById('wires')).zIndex) || 0;
	ok('broche recouverte : corps hissé SOUS les fils (ne les masque plus)',
		zHoisted < zWires, 'corps=' + zHoisted + ' fils=' + zWires);
	// Le rond de sélection de la broche est dessiné dans la couche AU-DESSUS des fils.
	const hoistLayer = editor.world?.querySelector?.('.pin-hoist-layer') || document.querySelector('.pin-hoist-layer');
	const hoistDot = hoistLayer?.querySelector('.pin-hoist-dot');
	const zLayer = hoistLayer ? Number(getComputedStyle(hoistLayer).zIndex) || 0 : 0;
	ok('broche recouverte : rond de sélection dessiné au-dessus des fils',
		!!hoistDot && zLayer > zWires, 'dot=' + !!hoistDot + ' zLayer=' + zLayer);
	covCanvas.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: ccx + 250, clientY: ccy + 250, buttons: 0 }));
	await wait(30);
	ok('broche recouverte : hissage RETIRÉ quand on s’éloigne',
		!covLedCont.classList.contains('part--pin-reachable'), covLedCont.className);
	ok('broche recouverte : rond de sélection retiré quand on s’éloigne',
		!(hoistLayer?.querySelector('.pin-hoist-dot')), 'reste=' + !!(hoistLayer?.querySelector('.pin-hoist-dot')));

	// --- Trou de platine recouvert : le halo CÂBLE (item v2026.8.29) -----------
	// Un composant enfiché couvre de son dessin les trous voisins et vole leur clic.
	// Le hissage ne peut rien ici : celui d'une platine est bridé (elle passerait
	// devant ce qui est enfiché dessus). C'est le halo, posé à l'aplomb du trou,
	// qui relaie le clic — en câblage comme au repos.
	for (const p of [...editor.diagram.parts]) editor.removePart?.(p.id);
	await wait(30);
	const bb = editor.addPart('breadboard', 100, 100);
	await wait(200);
	const bbPins = [...editor.rendered.get(bb.id).hotspots.keys()];
	const bbCible = bbPins.find((n) => /^[a-e]1[0-9]$/i.test(n)) ?? bbPins[Math.floor(bbPins.length / 2)];
	const plugLed = editor.addPart('led', 600, 600);
	await wait(200);
	editor.select(null);
	editor.centerPartOn(plugLed.id, editor.hotspotCenter({ partId: bb.id, pin: bbCible }));
	await wait(60);
	editor.plugPlacedPart(plugLed);
	await wait(150);
	editor.zoom = 1; editor.panX = 0; editor.panY = 0; editor.applyTransform();
	await wait(60);
	const holeCenter = (pin) => {
		const r = editor.rendered.get(bb.id).hotspots.get(pin).getBoundingClientRect();
		return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
	};
	// Souris fidèle : l'événement part de l'élément réellement sous le curseur.
	const hover = (x, y) => {
		const el = document.elementFromPoint(x, y) ?? document.getElementById('canvas');
		el.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: x, clientY: y, buttons: 0 }));
	};
	const ledBody = editor.rendered.get(plugLed.id).container.querySelector('.part__body').getBoundingClientRect();
	const hidden = bbPins.filter((p) => {
		const c = holeCenter(p);
		return c.x >= ledBody.left && c.x <= ledBody.right && c.y >= ledBody.top && c.y <= ledBody.bottom;
	});
	ok('trou de platine : des trous sont bien recouverts par la LED enfichée (repro)',
		hidden.length > 0, hidden.length + ' trous');
	const hole = hidden[0];
	const hc = holeCenter(hole);
	ok('trou de platine : DÉFAUT reproduit (le dessin de la LED vole le clic)',
		document.elementFromPoint(hc.x, hc.y) !== editor.rendered.get(bb.id).hotspots.get(hole),
		(document.elementFromPoint(hc.x, hc.y) || {}).tagName);
	hover(hc.x, hc.y);
	await wait(40);
	const holeDot = document.querySelector('.pin-hoist-dot');
	ok('trou de platine : le halo vise bien ce trou', editor.pinReachablePin === hole,
		editor.pinReachablePart + '/' + editor.pinReachablePin);
	ok('trou de platine : le halo est cliquable et sous le curseur',
		!!holeDot && getComputedStyle(holeDot).pointerEvents === 'auto'
			&& document.elementFromPoint(hc.x, hc.y) === holeDot,
		holeDot ? getComputedStyle(holeDot).pointerEvents : 'pas de halo');
	pdown(holeDot, { clientX: hc.x, clientY: hc.y });
	await wait(40);
	ok('trou de platine : le clic sur le halo DÉMARRE un fil depuis le trou',
		!!editor.pending && editor.pending.from.partId === bb.id && editor.pending.from.pin === hole,
		editor.pending ? JSON.stringify(editor.pending.from) : 'aucun fil en cours');
	pup();
	await wait(30);
	// Fil EN COURS : le repérage doit continuer (c'est là qu'il servait le moins avant).
	const hole2 = hidden[1] ?? hidden[0];
	const hc2 = holeCenter(hole2);
	hover(hc2.x, hc2.y);
	await wait(40);
	ok('trou de platine : le halo suit encore le curseur PENDANT le câblage',
		editor.pinReachablePin === hole2, editor.pinReachablePart + '/' + editor.pinReachablePin);
	const wiresBefore = editor.diagram.wires.filter((w) => !w.auto).length;
	const holeDot2 = document.querySelector('.pin-hoist-dot');
	if (holeDot2) pdown(holeDot2, { clientX: hc2.x, clientY: hc2.y });
	await wait(60);
	const wiresAfter = editor.diagram.wires.filter((w) => !w.auto);
	const lastWire = wiresAfter[wiresAfter.length - 1];
	ok('trou de platine : le clic sur le halo TERMINE le fil sur le trou',
		wiresAfter.length === wiresBefore + 1 && lastWire
			&& lastWire.b.partId === bb.id && lastWire.b.pin === hole2,
		lastWire ? lastWire.a.pin + ' → ' + lastWire.b.partId + '/' + lastWire.b.pin : 'aucun fil');
	ok('trou de platine : plus de fil en cours après le clic', !editor.pending, '');
	editor.select(null);

	// --- Clic DROIT à travers la pastille jaune (item v2026.8.73) --------------
	// Les trous d'une platine recouvrent le corps des composants enfichés dessus,
	// et leur pastille jaune (survol) comme le halo de hissage avalaient TOUS les
	// boutons : la LED enfichée devenait impossible à attraper. Le clic droit — qui
	// ne câble jamais, il sélectionne et déplace — doit aller au composant
	// réellement DESSINÉ sous le curseur, pastille ou pas.
	await wait(20);
	hover(hc.x, hc.y);
	await wait(40);
	const droitHalo = document.querySelector('.pin-hoist-dot');
	ok('clic droit : le halo jaune est bien posé sur le trou (repro du gêneur)',
		!!droitHalo && document.elementFromPoint(hc.x, hc.y) === droitHalo,
		droitHalo ? 'halo posé' : 'pas de halo');
	const filsAvantDroit = editor.diagram.wires.length;
	if (droitHalo) pdown(droitHalo, { button: 2, clientX: hc.x, clientY: hc.y });
	await wait(40);
	ok('clic droit sur le halo : la LED enfichée est sélectionnée',
		!!editor.selection && editor.selection.kind === 'part' && editor.selection.id === plugLed.id,
		JSON.stringify(editor.selection));
	ok('clic droit sur le halo : la LED porte le cadre de sélection',
		editor.rendered.get(plugLed.id).container.classList.contains('part--selected'),
		editor.rendered.get(plugLed.id).container.className);
	ok('clic droit sur le halo : aucun fil entamé ni ajouté',
		!editor.pending && editor.diagram.wires.length === filsAvantDroit,
		'pending=' + !!editor.pending + ' fils=' + editor.diagram.wires.length + '/' + filsAvantDroit);
	pup();
	await wait(20);

	// Même geste sur la VRAIE pastille du trou (sans passer par le halo).
	editor.select(null);
	await wait(20);
	pdown(editor.rendered.get(bb.id).hotspots.get(hole), { button: 2, clientX: hc.x, clientY: hc.y });
	await wait(40);
	ok('clic droit sur la pastille du trou recouvert : la LED est sélectionnée',
		!!editor.selection && editor.selection.kind === 'part' && editor.selection.id === plugLed.id,
		JSON.stringify(editor.selection));
	pup();
	await wait(20);

	// Contre-épreuve 1 : un trou LIBRE (rien de dessiné dessus) garde la platine.
	editor.select(null);
	await wait(20);
	const trouLibre = bbPins.find((p) => !hidden.includes(p));
	const lc = holeCenter(trouLibre);
	pdown(editor.rendered.get(bb.id).hotspots.get(trouLibre), { button: 2, clientX: lc.x, clientY: lc.y });
	await wait(40);
	ok('clic droit sur un trou libre : la platine reste la cible',
		!!editor.selection && editor.selection.kind === 'part' && editor.selection.id === bb.id,
		JSON.stringify(editor.selection));
	pup();
	await wait(20);

	// Contre-épreuve 2 : le clic GAUCHE câble toujours depuis le trou recouvert.
	editor.select(null);
	await wait(20);
	hover(hc.x, hc.y);
	await wait(40);
	const haloGauche = document.querySelector('.pin-hoist-dot');
	if (haloGauche) pdown(haloGauche, { clientX: hc.x, clientY: hc.y });
	await wait(40);
	ok('clic gauche sur le halo : le câblage depuis le trou marche toujours',
		!!editor.pending && editor.pending.from.partId === bb.id && editor.pending.from.pin === hole,
		editor.pending ? JSON.stringify(editor.pending.from) : 'aucun fil en cours');
	editor.cancelPending();
	pup();
	await wait(20);
	editor.select(null);

	// --- Afficheur 7 seg : 2-points d'horloge (colon) sur le 4 chiffres --------
	// (item v2026.7.145) : la propriété n'existe QUE pour le 4 chiffres ; active,
	// elle masque les 4 DP et affiche 2 points centraux qui s'allument avec un dp.
	for (const p of [...editor.diagram.parts]) editor.removePart?.(p.id);
	await wait(30);
	const seg = editor.addPart('7seg', 200, 200);
	editor.select({ kind: 'part', id: seg.id });
	editor.updatePartAttr(seg.id, 'digits', '4');
	await wait(160);
	editor.renderInspector();
	await wait(30);
	const segLabels = () => [...inspector.querySelectorAll('.inspector__label')].map((l) => l.textContent).join('|');
	ok('7seg 4 chiffres : propriété « Colon » proposée dans l inspecteur',
		/Colon|Deux[- ]?points|horloge/i.test(segLabels()), segLabels());
	// Repasse à 1 chiffre : la propriété colon DISPARAÎT (showIf digits=4).
	editor.updatePartAttr(seg.id, 'digits', '1');
	await wait(160);
	ok('7seg 1 chiffre : propriété « Colon » MASQUÉE (showIf digits=4)',
		!/Colon|Deux[- ]?points|horloge/i.test(segLabels()), segLabels());
	editor.updatePartAttr(seg.id, 'digits', '4');
	await wait(160);
	// Active le mode horloge + allume un dp (values[7] = dp du 1er chiffre).
	editor.updatePartAttr(seg.id, 'colon', 'true');
	const segEl = editor.rendered.get(seg.id).el;
	segEl.values = [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0,
		0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
	await wait(120);
	const root = segEl.renderRoot || segEl.shadowRoot;
	const colonGroup = root.querySelector('#colon-4dig');
	ok('7seg horloge : groupe des 2 points AFFICHÉ', colonGroup && getComputedStyle(colonGroup).display !== 'none',
		colonGroup ? getComputedStyle(colonGroup).display : 'absent');
	const dp1 = root.querySelector('#circle43'); // 1er DP
	ok('7seg horloge : les DP sont MASQUÉS', dp1 && getComputedStyle(dp1).display === 'none',
		dp1 ? getComputedStyle(dp1).display : 'absent');
	const colonTop = root.querySelector('#colon-top');
	const litColor = colonTop ? (colonTop.style.fill || '').toLowerCase() : '';
	ok('7seg horloge : les 2 points ALLUMÉS quand un dp est piloté',
		/red|#f|rgb/.test(litColor) && litColor !== '#444', 'fill=' + litColor);
	// colon OFF → DP de nouveau visibles, colon caché.
	editor.updatePartAttr(seg.id, 'colon', '');
	await wait(120);
	ok('7seg colon OFF : DP de nouveau visibles',
		dp1 && getComputedStyle(dp1).display !== 'none', dp1 ? getComputedStyle(dp1).display : 'absent');

	// --- Déplacement d'un LOT de coudes : Ctrl contraint à un seul axe ----------
	// (item v2026.7.178) Plusieurs coudes sélectionnés et déplacés ensemble : si
	// Ctrl est MAINTENU pendant la glisse, le lot ne bouge que sur un axe (l'axe
	// dominant du geste) ; Ctrl relâché, le geste redevient libre en 2D. On pilote
	// dragHandle par le vrai chemin (pointerdown sur une poignée + pointermove).
	for (const p of [...editor.diagram.parts]) editor.removePart?.(p.id);
	await wait(30);
	const cl1 = editor.addPart('led', 100, 2600);
	const cl2 = editor.addPart('led', 500, 2600);
	await wait(120);
	// Fil à DEUX coudes intermédiaires (indices 0 et 1).
	editor.addWire({ partId: cl1.id, pin: 'A' }, { partId: cl2.id, pin: 'C' },
		{ points: [{ x: 250, y: 2560 }, { x: 350, y: 2560 }], color: 'green' });
	const cw = editor.diagram.wires[editor.diagram.wires.length - 1];
	editor.redrawWires();
	editor.select({ kind: 'wire', id: cw.id });
	await wait(60);
	const cwPoints = () => editor.diagram.wires.find((w) => w.id === cw.id).points.map((q) => ({ x: q.x, y: q.y }));
	const p0 = cwPoints();
	// Ctrl+clic sur les deux poignées de coude → elles entrent dans le lot.
	editor.handles[0].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, ctrlKey: true }));
	editor.handles[1].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, ctrlKey: true }));
	await wait(20);
	ok('coudes : lot de 2 poignées sélectionné (Ctrl+clic)', editor.selectedHandles.size === 2,
		'n=' + editor.selectedHandles.size);
	// Position ÉCRAN de la poignée saisie (world → client), pour un geste réaliste.
	const hRect = () => editor.handles[0].getBoundingClientRect();
	let hr = hRect();
	const grabX = hr.left + hr.width / 2, grabY = hr.top + hr.height / 2;
	// --- 1) Ctrl MAINTENU : glisse diagonale, |Δx| > |Δy| → axe X pur (y figé). --
	editor.handles[0].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: grabX, clientY: grabY }));
	window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: grabX + 120, clientY: grabY + 30, ctrlKey: true }));
	await wait(20);
	const pCtrlX = cwPoints();
	window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, button: 0 }));
	await wait(20);
	// y INCHANGÉ sur les 2 coudes, x DÉPLACÉ pareil (même vecteur, lot solidaire).
	const dyMax = Math.max(...pCtrlX.map((q, i) => Math.abs(q.y - p0[i].y)));
	const dxMin = Math.min(...pCtrlX.map((q, i) => Math.abs(q.x - p0[i].x)));
	ok('coudes + Ctrl (geste horizontal) : Y du lot FIGÉ (≤1 px)', dyMax <= 1, 'dyMax=' + dyMax);
	ok('coudes + Ctrl (geste horizontal) : X du lot bien déplacé', dxMin > 20, 'dxMin=' + dxMin);
	ok('coudes + Ctrl : lot SOLIDAIRE (même vecteur sur les 2)',
		Math.abs((pCtrlX[0].x - p0[0].x) - (pCtrlX[1].x - p0[1].x)) <= 1,
		(pCtrlX[0].x - p0[0].x) + ' vs ' + (pCtrlX[1].x - p0[1].x));
	// --- 2) Ctrl MAINTENU, geste vertical dominant → axe Y pur (x figé). --------
	editor.select(null);
	editor.select({ kind: 'wire', id: cw.id });
	await wait(40);
	const p1 = cwPoints();
	editor.handles[0].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, ctrlKey: true }));
	editor.handles[1].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, ctrlKey: true }));
	await wait(20);
	hr = hRect();
	const gX = hr.left + hr.width / 2, gY = hr.top + hr.height / 2;
	editor.handles[0].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: gX, clientY: gY }));
	window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: gX + 25, clientY: gY + 110, ctrlKey: true }));
	await wait(20);
	const pCtrlY = cwPoints();
	window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, button: 0 }));
	await wait(20);
	const dxMaxV = Math.max(...pCtrlY.map((q, i) => Math.abs(q.x - p1[i].x)));
	const dyMinV = Math.min(...pCtrlY.map((q, i) => Math.abs(q.y - p1[i].y)));
	ok('coudes + Ctrl (geste vertical) : X du lot FIGÉ (≤1 px)', dxMaxV <= 1, 'dxMax=' + dxMaxV);
	ok('coudes + Ctrl (geste vertical) : Y du lot bien déplacé', dyMinV > 20, 'dyMin=' + dyMinV);
	// --- 3) SANS Ctrl : le geste diagonal déplace le lot en 2D (x ET y). --------
	editor.select(null);
	editor.select({ kind: 'wire', id: cw.id });
	await wait(40);
	const p2 = cwPoints();
	editor.handles[0].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, ctrlKey: true }));
	editor.handles[1].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, ctrlKey: true }));
	await wait(20);
	hr = hRect();
	const fX = hr.left + hr.width / 2, fY = hr.top + hr.height / 2;
	editor.handles[0].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: fX, clientY: fY }));
	window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: fX + 90, clientY: fY + 70 }));
	await wait(20);
	const pFree = cwPoints();
	window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, button: 0 }));
	await wait(20);
	const dxFree = Math.min(...pFree.map((q, i) => Math.abs(q.x - p2[i].x)));
	const dyFree = Math.min(...pFree.map((q, i) => Math.abs(q.y - p2[i].y)));
	ok('coudes SANS Ctrl : geste diagonal → déplacement LIBRE en 2D (x ET y)',
		dxFree > 20 && dyFree > 20, 'dx=' + dxFree + ' dy=' + dyFree);

	// --- Cadre ROUGE du composant mis en cause par un défaut (v2026.7.240) -----
	// Les messages de défaut (relais sans diode de roue libre, diode montée à
	// l'envers…) nomment le coupable : « (Mod2) ». Encore faut-il le TROUVER des
	// yeux sur un schéma chargé — d'où un cadre rouge, aux MÊMES dimensions que
	// le rectangle de sélection (c'est la même boîte mesurée .part__selbox), qui
	// doit rester visible PENDANT la simulation (canvas verrouillé).
	for (const p of [...editor.diagram.parts]) editor.removePart?.(p.id);
	for (const w of [...editor.diagram.wires]) editor.removeWire(w.id);
	await wait(30);
	const fLed = editor.addPart('led', 200, 3000);
	const fRes = editor.addPart('resistor', 500, 3000);
	await wait(160);
	const fCont = editor.rendered.get(fLed.id).container;
	const fBox = () => fCont.querySelector('.part__selbox');
	const rectOf = (el) => { const r = el.getBoundingClientRect(); return { w: r.width, h: r.height, l: r.left, t: r.top }; };
	// Référence : dimensions du rectangle de SÉLECTION du même composant.
	editor.select({ kind: 'part', id: fLed.id });
	await wait(80);
	const selRect = fBox() ? rectOf(fBox()) : null;
	// getComputedStyle renvoie un objet VIVANT : on fige les valeurs tout de suite,
	// sinon elles reflèteraient l'état d'après (cadre de défaut posé).
	const snap = (el) => { const c = getComputedStyle(el); return { visibility: c.visibility, outlineStyle: c.outlineStyle, outlineColor: c.outlineColor, outlineWidth: c.outlineWidth, outlineOffset: c.outlineOffset }; };
	const csSel = fBox() ? snap(fBox()) : null;
	editor.select(null);
	await wait(40);
	ok('défaut : composant NON marqué au départ', !fCont.classList.contains('part--faulty'));
	editor.setFaulty(fLed.id, true);
	await wait(40);
	const csFault = fBox() ? snap(fBox()) : null;
	const faultRect = fBox() ? rectOf(fBox()) : null;
	ok('défaut : classe part--faulty posée sur le composant nommé',
		fCont.classList.contains('part--faulty'), fCont.className);
	ok('défaut : cadre VISIBLE sans sélection', csFault && csFault.visibility === 'visible',
		csFault && csFault.visibility);
	ok('défaut : cadre ROUGE en trait plein',
		csFault && csFault.outlineStyle === 'solid' && /rgb\\(2[23]\\d, ?\\d+, ?\\d+\\)/.test(csFault.outlineColor),
		csFault && csFault.outlineStyle + ' ' + csFault.outlineColor);
	ok('défaut : couleur DIFFÉRENTE de la sélection (rose)',
		csSel && csFault && csSel.outlineColor !== csFault.outlineColor,
		(csSel && csSel.outlineColor) + ' vs ' + (csFault && csFault.outlineColor));
	ok('défaut : MÊMES dimensions que le rectangle de sélection (±0,5 px)',
		selRect && faultRect && Math.abs(selRect.w - faultRect.w) <= 0.5 && Math.abs(selRect.h - faultRect.h) <= 0.5 &&
		Math.abs(selRect.l - faultRect.l) <= 0.5 && Math.abs(selRect.t - faultRect.t) <= 0.5,
		JSON.stringify(selRect) + ' vs ' + JSON.stringify(faultRect));
	ok('défaut : même épaisseur et même écart que la sélection',
		csSel && csFault && csSel.outlineWidth === csFault.outlineWidth && csSel.outlineOffset === csFault.outlineOffset,
		csSel && (csSel.outlineWidth + '/' + csSel.outlineOffset) + ' vs ' + (csFault && (csFault.outlineWidth + '/' + csFault.outlineOffset)));

	// --- L'erreur passe PAR-DESSUS TOUT (v2026.8.2) ----------------------------
	// Le cadre rouge et son étiquette vivent DANS .part (z=3) : leur z-index
	// interne ne pouvait pas les sortir de ce contexte d'empilement. Sur un
	// schéma serré, le message finissait derrière les fils (z=5), un voisin
	// survolé (z=4), un poster de brochage (z=50) ou le contrôle de simulation
	// d'un autre composant (z=60). C'est donc le composant fautif qui est hissé.
	const zDe = (el) => Number(getComputedStyle(el).zIndex) || 0;
	const zFaute = zDe(fCont);
	const zVoisin = zDe(editor.rendered.get(fRes.id).container);
	ok('erreur : repère du banc, les fils sont bien au-dessus des composants',
		zDe(svg) > zVoisin && zVoisin > 0, zDe(svg) + ' vs ' + zVoisin);
	ok('erreur : le composant fautif est hissé au-dessus des composants ordinaires',
		zFaute > zVoisin, zFaute + ' vs ' + zVoisin);
	ok('erreur : hissé au-dessus des FILS', zFaute > zDe(svg), zFaute + ' vs ' + zDe(svg));
	ok('erreur : hissé au-dessus du poster de brochage (50) et des contrôles de sim (60)',
		zFaute > 60, zFaute);
	editor.setFaulty(fLed.id, false);
	await wait(20);
	ok('erreur : le composant redescend une fois le défaut corrigé',
		zDe(fCont) === zVoisin, zDe(fCont) + ' vs ' + zVoisin);
	editor.setFaulty(fLed.id, true); // état d'avant, pour la suite du banc
	await wait(20);

	// --- L'étiquette qui EXPLIQUE le défaut (v2026.7.245) ----------------------
	// Le cadre désigne le coupable, l'étiquette dit quoi corriger : jaune sur
	// rouge, posée À CÔTÉ du composant. La barre d'état, elle, ne garde que la
	// dernière phrase et se perd de vue sur un grand schéma.
	const noteDe = (id) => document.querySelector('.part__fault[data-part="' + id + '"]');
	const noteOf = () => noteDe(fLed.id);
	ok('explication : pas d étiquette tant qu aucun texte n est donné', !noteOf());
	editor.setFaulty(fLed.id, true, "Diode à l'envers");
	await wait(60);
	const noteEl = noteOf();
	const nRect = noteEl ? rectOf(noteEl) : null;
	const nCs = noteEl ? getComputedStyle(noteEl) : null;
	ok('explication : étiquette posée sur le composant en défaut',
		!!noteEl && noteEl.textContent === "Diode à l'envers", noteEl && noteEl.textContent);
	// Défaut non destructif (ici une diode à l'envers) : étiquette BLEUE
	// d'information ; jaune sur rouge est réservé au composant grillé.
	ok('explication : texte BLEU sur fond bleu clair (défaut non destructif)',
		nCs && nCs.color === 'rgb(33, 95, 154)' && nCs.backgroundColor === 'rgb(149, 201, 240)',
		nCs && (nCs.color + ' sur ' + nCs.backgroundColor));
	ok('explication : posée À CÔTÉ du cadre, sans le recouvrir',
		nRect && faultRect && nRect.l >= faultRect.l + faultRect.w,
		nRect && (JSON.stringify(nRect) + ' vs ' + JSON.stringify(faultRect)));
	ok('explication : alignée sur le haut du composant (±12 px)',
		nRect && faultRect && Math.abs(nRect.t - faultRect.t) <= 12,
		nRect && (nRect.t + ' vs ' + faultRect.t));
	ok('explication : ne capte pas les clics', nCs && nCs.pointerEvents === 'none', nCs && nCs.pointerEvents);
	ok('explication : au-dessus des fils et des composants (z ≥ 10)',
		nCs && Number(nCs.zIndex) >= 10, nCs && nCs.zIndex);

	// --- Une explication ne passe JAMAIS sous un composant (v2026.8.3) ---------
	// Hisser le composant fautif (z=65) ne suffisait pas : DEUX composants en
	// défaut portent le MÊME z-index, et le second du DOM passait encore devant
	// l'étiquette du premier (relais-pico, retour de Frank). Les étiquettes
	// sortent donc du composant pour une couche à part, posée en dernier.
	const couche = document.querySelector('.fault-layer');
	ok('erreur : couche dédiée aux explications, dans le monde transformé',
		!!couche && couche.parentElement.classList.contains('canvas__world'));
	ok('erreur : l explication n est plus enfermée dans le composant',
		!!noteEl && noteEl.parentElement === couche && !noteEl.closest('.part'));
	// C'est ce qui rend le z-index décisif : couche et composants empilés dans le
	// MÊME contexte (le monde transformé), donc comparables entre eux.
	ok('erreur : couche et composants dans la même pile',
		!!couche && [...document.querySelectorAll('.part')].every((p) => p.parentElement === couche.parentElement));
	const zMaxPart = Math.max(...[...document.querySelectorAll('.part')].map(zDe), 70);
	ok('erreur : couche au-dessus de TOUS les composants (fautifs 65, grillés 70)',
		!!couche && zDe(couche) > zMaxPart, couche && zDe(couche) + ' vs ' + zMaxPart);
	ok('erreur : la couche ne vole aucun clic',
		!!couche && getComputedStyle(couche).pointerEvents === 'none');
	// Épreuve RÉELLE, le cas de Frank : une longue explication s'étale sur un
	// voisin lui aussi en défaut. Le point visé doit renvoyer l'étiquette, pas le
	// voisin. (L'étiquette est décorative : on lui rend la souris le temps du
	// test, sinon elementFromPoint l'ignore. Et le duo est posé DANS LA FENÊTRE :
	// elementFromPoint ne voit rien hors écran, les autres composants du banc
	// sont à y=3000.)
	const oLed = editor.addPart('led', 200, 200);
	const oRes = editor.addPart('resistor', 520, 200);
	await wait(160);
	// Recadrage : le monde est translaté (les composants du banc sont à y=3000),
	// on ramène le duo dans la fenêtre avant tout test de recouvrement réel.
	const placer = (id, x, y) => {
		const rr = editor.rendered.get(id);
		rr.part.x = x; rr.part.y = y;
		rr.container.style.left = x + 'px';
		rr.container.style.top = y + 'px';
	};
	const zz = editor.zoom || 1;
	const ecart = editor.rendered.get(oLed.id).container.getBoundingClientRect();
	const dy = (150 - ecart.top) / zz;
	const dx = (60 - ecart.left) / zz;
	placer(oLed.id, 200 + dx, 200 + dy);
	placer(oRes.id, 520 + dx, 200 + dy);
	await wait(60);
	const RECOUVRE = 'La diode de roue libre manque et le transistor sera perce par la surtension de coupure';
	editor.setFaulty(oRes.id, true, 'Resistance en defaut');
	editor.setFaulty(oLed.id, true, RECOUVRE);
	await wait(80);
	const nOver = noteDe(oLed.id);
	const rCont = editor.rendered.get(oRes.id).container;
	const nR = nOver && nOver.getBoundingClientRect();
	const rR = rCont.getBoundingClientRect();
	const chevauche = !!nR && nR.right > rR.left && nR.left < rR.right && nR.bottom > rR.top && nR.top < rR.bottom;
	ok('repère du banc : l explication de la LED recouvre bien la résistance voisine',
		chevauche && nR.left >= 0 && nR.top >= 0,
		nR && JSON.stringify({ nx: [nR.left, nR.right], ny: [nR.top, nR.bottom], rx: [rR.left, rR.right], ry: [rR.top, rR.bottom] }));
	let dessus = false;
	if (nR && chevauche) {
		// Milieu de la zone commune aux deux boîtes.
		const x = (Math.max(nR.left, rR.left) + Math.min(nR.right, rR.right)) / 2;
		const y = (Math.max(nR.top, rR.top) + Math.min(nR.bottom, rR.bottom)) / 2;
		nOver.style.pointerEvents = 'auto';
		const hit = document.elementFromPoint(x, y);
		nOver.style.pointerEvents = '';
		dessus = hit === nOver || (hit && nOver.contains(hit));
	}
	ok('erreur : DEUX composants en défaut, l explication du premier reste DEVANT le second',
		dessus, 'c est le bug relais-pico');
	editor.removePart(oLed.id);
	editor.removePart(oRes.id);
	await wait(40);

	// --- Lisibilité d'une explication LONGUE (v2026.7.250) ---------------------
	// Écriture plus petite et pavé plus large : une phrase entière tenait sur
	// cinq lignes de trois mots, qu'on relisait deux fois. Repère de Frank :
	// 5 à 10 mots par ligne.
	const LONG = 'La diode de roue libre manque et le transistor qui commande le moteur sera perce par la surtension de coupure des enroulements du moteur';
	const MOTS = LONG.split(' ').length; // 24
	editor.setFaulty(fLed.id, true, LONG);
	await wait(60);
	const longEl = noteOf();
	const lCs = longEl ? getComputedStyle(longEl) : null;
	const lignes = longEl && lCs
		? Math.round((longEl.clientHeight - parseFloat(lCs.paddingTop) - parseFloat(lCs.paddingBottom)) / parseFloat(lCs.lineHeight))
		: 0;
	const motsParLigne = lignes ? MOTS / lignes : 0;
	ok('explication : écriture plus petite qu avant (≤ 10 px)',
		lCs && parseFloat(lCs.fontSize) <= 10, lCs && lCs.fontSize);
	ok('explication longue : 5 à 10 mots par ligne',
		motsParLigne >= 5 && motsParLigne <= 10,
		MOTS + ' mots sur ' + lignes + ' lignes → ' + motsParLigne.toFixed(1) + '/ligne (largeur ' + (longEl && longEl.clientWidth) + ' px)');
	const largeurLongue = longEl ? longEl.clientWidth : 0;
	// Contre-épreuve : un texte COURT ne doit pas être étiré à la largeur maxi.
	editor.setFaulty(fLed.id, true, 'Diode à l’envers');
	await wait(40);
	ok('explication courte : pavé ajusté au texte, pas étiré',
		noteOf() && noteOf().clientWidth < largeurLongue * 0.75,
		(noteOf() && noteOf().clientWidth) + ' vs ' + largeurLongue);

	// --- Bascule ⚠ de la barre de simulation (v2026.7.250) ---------------------
	// Sur un schéma serré, plusieurs défauts simultanés couvrent le câblage
	// qu'on cherche à corriger : le bouton coupe les EXPLICATIONS, le cadre
	// rouge reste (le coupable est toujours désigné).
	ok('bascule : explications affichées au départ', editor.isFaultNotesShown());
	editor.toggleFaultNotes();
	await wait(40);
	ok('bascule : une pression masque l explication',
		noteOf() && getComputedStyle(noteOf()).display === 'none',
		noteOf() && getComputedStyle(noteOf()).display);
	ok('bascule : le cadre rouge du coupable RESTE visible',
		fCont.classList.contains('part--faulty') && fBox() && getComputedStyle(fBox()).visibility === 'visible',
		fBox() && getComputedStyle(fBox()).visibility);
	ok('bascule : état rendu par isFaultNotesShown()', editor.isFaultNotesShown() === false);
	// Un défaut déclaré PENDANT que la bascule est basse reste muet.
	editor.setFaulty(fRes.id, true, 'Résistance grillée');
	await wait(40);
	const rNote = noteDe(fRes.id);
	ok('bascule : un nouveau défaut n affiche pas son explication non plus',
		rNote && getComputedStyle(rNote).display === 'none', rNote && getComputedStyle(rNote).display);
	editor.setFaulty(fRes.id, false);
	editor.toggleFaultNotes();
	await wait(40);
	ok('bascule : seconde pression, l explication revient',
		editor.isFaultNotesShown() && noteOf() && getComputedStyle(noteOf()).display !== 'none',
		noteOf() && getComputedStyle(noteOf()).display);
	ok('bascule : forçage explicite toggleFaultNotes(false/true)',
		editor.toggleFaultNotes(false) === false && editor.toggleFaultNotes(true) === true);
	// Cadre SANS explication : possible aussi (un défaut peut n'avoir que le cadre).
	editor.setFaulty(fLed.id, true);
	await wait(40);
	ok('explication : cadre sans texte → aucune étiquette',
		!noteOf() && fCont.classList.contains('part--faulty'));
	// Le défaut se déclare PENDANT la simulation : schéma verrouillé, et pourtant
	// le cadre doit rester visible (le rectangle de sélection, lui, s'efface).
	editor.setLocked(true);
	await wait(40);
	ok('défaut : cadre TOUJOURS visible schéma verrouillé (simulation en cours)',
		fBox() && getComputedStyle(fBox()).visibility === 'visible',
		fBox() && getComputedStyle(fBox()).visibility);
	// L'explication ne se lit QUE pendant la simulation : c'est justement là que
	// le canvas est verrouillé et que le bandeau de nom disparaît.
	editor.setFaulty(fLed.id, true, "Diode à l'envers");
	await wait(40);
	ok('explication : étiquette lisible schéma verrouillé (simulation en cours)',
		noteOf() && getComputedStyle(noteOf()).visibility === 'visible' &&
		getComputedStyle(noteOf()).display !== 'none',
		noteOf() && getComputedStyle(noteOf()).display);
	editor.select({ kind: 'part', id: fRes.id });
	await wait(60);
	const rBox = editor.rendered.get(fRes.id).container.querySelector('.part__selbox');
	ok('contre-épreuve : le rectangle de SÉLECTION reste masqué pendant la simulation',
		rBox && getComputedStyle(rBox).visibility === 'hidden', rBox && getComputedStyle(rBox).visibility);
	editor.select(null);
	editor.setLocked(false);
	await wait(40);
	// Défaut corrigé : le cadre s'en va.
	editor.setFaulty(fLed.id, false);
	await wait(40);
	ok('défaut corrigé : classe retirée et cadre de nouveau masqué',
		!fCont.classList.contains('part--faulty') && fBox() && getComputedStyle(fBox()).visibility === 'hidden');
	ok('défaut corrigé : l explication s en va avec le cadre', !noteOf());
	// Arrêt de la simulation : clearFaults enlève TOUS les cadres d'un coup.
	editor.setFaulty(fLed.id, true, "Diode à l'envers");
	editor.setFaulty(fRes.id, true);
	await wait(30);
	ok('défaut : plusieurs composants marquables en même temps',
		document.querySelectorAll('.part--faulty').length === 2,
		document.querySelectorAll('.part--faulty').length);
	editor.clearFaults();
	await wait(30);
	ok('arrêt : clearFaults() retire tous les cadres',
		document.querySelectorAll('.part--faulty').length === 0);
	ok('arrêt : clearFaults() retire aussi toutes les explications',
		document.querySelectorAll('.part__fault').length === 0);
	ok('défaut : setFaulty sur un id inconnu ne casse rien',
		(() => { try { editor.setFaulty('zz-inexistant', true); return true; } catch { return false; } })());

	// --- Sélection DÈS L'APPUI, même si le clic devient un glissé (v2026.8.2) ---
	// Avant : seul le « cliquer-relâcher » sans mouvement sélectionnait. Saisir
	// un composant pour le déplacer laissait donc le panneau de propriétés sur le
	// composant PRÉCÉDENT pendant tout le geste, et après.
	editor.select(null);
	await wait(20);
	const selDragA = editor.addPart('led', 500, 400);
	const selDragB = editor.addPart('led', 700, 400);
	await wait(60);
	const bodyDA = editor.rendered.get(selDragA.id).container.querySelector('.part__body');
	const bodyDB = editor.rendered.get(selDragB.id).container.querySelector('.part__body');
	const selA = () => editor.rendered.get(selDragA.id).container.classList.contains('part--selected');
	const selB = () => editor.rendered.get(selDragB.id).container.classList.contains('part--selected');
	pdown(bodyDA, { clientX: 500, clientY: 400 });
	ok('appui : le composant est sélectionné SANS attendre le relâchement', selA());
	pup();
	await wait(20);

	// Le geste qui échouait : appui sur un AUTRE composant puis glissé.
	pdown(bodyDB, { clientX: 700, clientY: 400 });
	window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 760, clientY: 430 }));
	await wait(20);
	ok('glissé : le composant saisi devient le sélectionné', selB());
	ok('glissé : le précédent sélectionné ne l est plus', !selA());
	pup();
	await wait(20);
	ok('après le relâchement, la sélection reste sur le composant déplacé', selB());
	ok('le geste a bien déplacé le composant (c était un vrai glissé)',
		selDragB.x !== 700 || selDragB.y !== 400, 'x=' + selDragB.x + ' y=' + selDragB.y);

	// Sélection multiple : saisir un membre ne doit PAS la réduire à l'appui,
	// sinon le lot ne pourrait plus être déplacé d'un bloc.
	editor.select({ kind: 'part', id: selDragA.id });
	pdown(bodyDB, { clientX: 700, clientY: 400, ctrlKey: true });
	pup();
	await wait(20);
	const nSel = () => document.querySelectorAll('.part--selected').length;
	ok('Ctrl+clic : les deux composants sont sélectionnés', nSel() === 2, nSel());
	pdown(bodyDA, { clientX: 500, clientY: 400 });
	await wait(10);
	ok('lot : saisir un membre ne réduit pas la sélection multiple', nSel() === 2, nSel());
	window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 540, clientY: 400 }));
	await wait(10);
	ok('lot : le glissé conserve la sélection multiple (le lot bouge en bloc)', nSel() === 2, nSel());
	pup();
	await wait(20);
	// Clic SANS glissé sur un membre : là, la sélection se réduit à lui.
	pdown(bodyDA, { clientX: 540, clientY: 400 });
	pup();
	await wait(20);
	ok('lot : un clic sans glissé réduit la sélection à ce seul composant',
		nSel() === 1 && selA(), nSel());

	const out = document.createElement('pre');
	out.id = 'measures';
	out.textContent = JSON.stringify(checks);
	document.body.appendChild(out);
}
run().catch((e) => {
	const out = document.createElement('pre');
	out.id = 'measures';
	out.textContent = JSON.stringify([{ name: 'exception : ' + (e && e.message), ok: false, detail: String(e && e.stack).slice(0, 300) }]);
	document.body.appendChild(out);
});
`;
mkdirSync(CACHE, { recursive: true });
writeFileSync(join(CACHE, 'e.mjs'), entry);
const b = await esbuild({ entryPoints: [join(CACHE, 'e.mjs')], bundle: true, format: 'iife', write: false, loader: { '.svg': 'text', '.webp': 'dataurl' }, absWorkingDir: ROOT });
const css = readFileSync(join(ROOT, 'media', 'styles.css'), 'utf8');
writeFileSync(
	join(CACHE, 'p.html'),
	`<!doctype html><meta charset=utf8><style>${css}</style><body style="margin:0">` +
	`<div class="workshop"><aside id="palette" class="palette"></aside>` +
	`<div id="canvas" class="canvas" style="width:800px;height:600px"><svg id="wires" class="wires"></svg></div>` +
	`<aside id="inspector" class="inspector"></aside></div>` +
	`<script>${b.outputFiles[0].text}</script></body>`
);
const chrome = [process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);
if (!chrome) { console.log('Chrome introuvable — test sauté'); process.exit(0); }
const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--window-size=1400,1000', '--virtual-time-budget=15000', '--dump-dom', `file:///${join(CACHE, 'p.html').replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const m = dom.match(/<pre id="measures"[^>]*>([\s\S]*?)<\/pre>/);
if (!m) { console.log('MESURES INTROUVABLES'); process.exit(1); }
const rows = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
// Contrôle i18n côté Node (le banc Chrome tourne en anglais) : le libellé du
// nœud doit être une chaîne TRADUISIBLE, présente dans le catalogue FR.
const i18n = readFileSync(join(ROOT, 'src', 'webview', 'i18n.mts'), 'utf8');
rows.push({
	name: 'i18n : « Node {0} » traduit en « Nœud {0} »',
	ok: /'Node \{0\}':\s*'Nœud \{0\}'/.test(i18n),
	detail: 'clé absente du catalogue FR',
});
rows.push({
	name: 'i18n : infobulle du nœud traduite',
	ok: /'Select every wire of this node':\s*'[^']+'/.test(i18n),
	detail: 'clé absente du catalogue FR',
});
// Câblage du cadre de défaut côté simulation : c'est le message qui nomme le
// coupable qui doit AUSSI le marquer, et l'arrêt/le lancement qui l'efface.
const sim = readFileSync(join(ROOT, 'src', 'webview', 'sim.mts'), 'utf8');
rows.push({
	name: 'défaut : le message qui nomme le coupable pose le cadre (setFaulty)',
	ok: /const blame = \([\s\S]{0,200}?signalerMessage\(`\$\{msg\} \(\$\{id\}\)`\);[\s\S]{0,120}?editor\.setFaulty\(id, true, note\)/.test(sim),
	detail: 'blame() ne marque pas le composant',
});
// Chaque défaut de relais s'explique : le cadre seul ne dit pas quoi corriger.
for (const [fault, mot] of [
	['reversed-diode', 'Diode reversed'],
	['no-diode', 'A relay coil is an inductor'],
	['weak', 'Coil voltage too low: this relay'],
	['starved', 'The supply cannot deliver the coil current: raise'],
]) {
	rows.push({
		name: `défaut « ${fault} » : une explication accompagne le cadre`,
		ok: new RegExp(`st\\.fault === '${fault}'[\\s\\S]{0,400}?t\\('${mot.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(sim),
		detail: 'blame() appelé sans texte d explication',
	});
}
// Composant qui explose : l'explosion dit QUI est mort, l'étiquette dit pourquoi.
rows.push({
	name: 'grillé : le composant qui explose reçoit lui aussi son explication',
	// La borne du bloc suit le nombre d'entrées : chaque composant qui peut
	// griller en ajoute une (la résistance de puissance, v2026.9.3.70 ; la carte
	// attaquée au-dessus de sa tension d'entrée, v2026.9.4.97 — note longue).
	ok: /const BURN_NOTE = \{[\s\S]{0,3200}?\} as const;/.test(sim) &&
		/function markBurned\([\s\S]{0,400}?editor\.setFaulty\(partId, !!note, note, true\)/.test(sim) &&
		(sim.match(/markBurned\([^;]{0,160}?BURN_NOTE\.(led|cap|pca|resistor|board)\b/g) ?? []).length >= 8,
	detail: 'BURN_NOTE absent, ou points d appel non câblés',
});
rows.push({
	name: 'défaut : cadre du défaut PRÉCÉDENT retiré avant d en poser un autre',
	ok: /relayFaultMarks\.get\(st\.partId\)[\s\S]{0,200}?editor\.setFaulty\(previous, false\)/.test(sim),
	detail: 'ancien cadre laissé en place',
});
rows.push({
	name: 'défaut : lancement et arrêt de simulation effacent les cadres',
	ok: (sim.match(/clearRelayFaults\(\);/g) ?? []).length >= 2 &&
		// Fenêtre large : la fonction remet à zéro l'état de CHAQUE famille de
		// composants qui signale un défaut (relais, moteurs, CI, Hall…) — elle
		// s'allonge d'un composant à l'autre, ce qui n'est pas une régression.
		/function clearRelayFaults\(\): void \{[\s\S]{0,600}?editor\.clearFaults\(\);/.test(sim),
	detail: 'clearRelayFaults absent du lancement ou de l arrêt',
});
const ed = readFileSync(join(ROOT, 'src', 'webview', 'diagram', 'editor.mts'), 'utf8');
rows.push({
	name: 'éditeur : setFaulty / clearFaults exposés',
	ok: /setFaulty\(id: string, faulty: boolean, note = '', destructive = false\): void/.test(ed) && /clearFaults\(\): void/.test(ed),
	detail: 'méthodes absentes de l éditeur',
});
rows.push({
	name: 'éditeur : l explication vit dans sa couche, pas dans le composant tourné',
	ok: /private setFaultNote\(id: string, container: HTMLElement, text: string, destructive = false\): void/.test(ed) &&
		/this\.faultLayer\.appendChild\(note\)/.test(ed) && /part__selbox'\) as HTMLElement \| null\) \?\? body/.test(ed),
	detail: 'setFaultNote absente, ou raccrochée au composant (recouvrable, et elle tournerait avec lui)',
});
rows.push({
	name: 'CSS : cadre de défaut visible même schéma verrouillé',
	ok: /\.canvas--locked \.part--faulty \.part__selbox/.test(css) && /--kx-fault/.test(css),
	detail: 'règle .canvas--locked .part--faulty absente',
});
rows.push({
	name: 'i18n : les explications de défaut sont traduites en français',
	ok: [
		'Diode reversed',
		'A relay coil is an inductor',
		'Coil voltage too low: this relay',
		'The supply cannot deliver the coil current: raise',
		'This LED burned out',
		'This capacitor broke down',
		'This board burned out',
	].every((k) => new RegExp(`^\\s*'${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^\\n]*':`, 'm').test(i18n)),
	detail: 'une explication sortirait en anglais',
});
// --- Bouton ⚠ de la barre de simulation (v2026.7.250) ------------------------
const htmlSrc = readFileSync(join(ROOT, 'src', 'webview-html.ts'), 'utf8');
rows.push({
	name: 'barre de simulation : bouton ⚠ présent, allumé au départ',
	ok: /id="toggle-faults"[^>]*canvas-controls__btn--faults[^>]*\bis-on\b/.test(htmlSrc) &&
		/erreurIconUri = asset\('erreur\.svg'\)/.test(htmlSrc),
	detail: 'bouton absent de .canvas-controls, ou icône erreur.svg non chargée',
});
rows.push({
	name: 'bouton ⚠ : icône extraite de la planche de Frank',
	ok: existsSync(join(ROOT, 'media', 'erreur.svg')) &&
		/id="erreur"/.test(readFileSync(join(ROOT, 'media', 'icones.svg'), 'utf8')),
	detail: 'media/erreur.svg manquant, ou groupe « erreur » non nommé dans icones.svg',
});
rows.push({
	name: 'bouton ⚠ : bascule câblée et préférence retenue d une session à l autre',
	ok: /toggleFaultsBtn\.addEventListener\('click'[\s\S]{0,200}?editor\.toggleFaultNotes\(\)[\s\S]{0,120}?saveUiState\(\)/.test(sim) &&
		/state: \{[^}]*faultsShown[^}]*\}/.test(sim) &&
		/faultsShown = \(state as \{ faultsShown\?: boolean \}\)\.faultsShown!/.test(sim),
	detail: 'clic non câblé, ou préférence non enregistrée / non relue',
});
rows.push({
	name: 'bouton ⚠ : état lisible sans ouvrir de menu (icône grisée quand coupé)',
	ok: /\.canvas-controls__btn--faults \{[\s\S]{0,80}?opacity: 0\.45/.test(css) &&
		/\.canvas-controls__btn--faults\.is-on \{/.test(css),
	detail: 'pas de style allumé/éteint pour le bouton',
});
{
	// Fond tout rouge, symbole jaune, ni contour ni blanc de bouton (P30.1). Le
	// rouge du bouton est celui du dessin : sinon le carré de l'icône se verrait.
	const icone = readFileSync(join(ROOT, 'media', 'erreur.svg'), 'utf8');
	const cadre = /<rect[^>]*>/.exec(icone)?.[0] ?? '';
	const rouge = /fill:(#[0-9a-f]{6})/i.exec(cadre)?.[1] ?? 'absent';
	const base = /\.canvas-controls__btn--faults \{([^}]*background[^}]*)\}/.exec(css)?.[1] ?? '';
	const allume = [...css.matchAll(/([^{}]*)\{([^}]*)\}/g)]
		.filter((m) => m[1].includes('--faults.is-on')).map((m) => m[2]).join(' ');
	rows.push({
		name: 'bouton ⚠ : fond tout rouge, sans contour ni blanc autour',
		ok: base.includes(`background: ${rouge}`) && /border: 0;/.test(base) && /padding: 0;/.test(base) &&
			!/border/.test(allume) && /stroke:none/.test(cadre),
		detail: `rouge du dessin ${rouge} ; bouton « ${base.trim()} » ; allumé « ${allume.trim()} »`,
	});
}
let fail = 0;
for (const r of rows) {
	if (!r.ok) fail++;
	console.log(`${r.ok ? '✅' : '❌'} ${r.name}${r.detail && !r.ok ? ` — ${r.detail}` : ''}`);
}
console.log(fail ? `selection : ${fail} échec(s).` : `selection : ${rows.length} contrôles OK — sélection bien visualisée (fils, coudes, composants).`);
process.exit(fail ? 1 : 0);
