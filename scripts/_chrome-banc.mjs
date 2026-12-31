// Ouverture de Chrome et rechargement de la page, communs aux bancs pilotés en
// CDP (v2026.11.5.539). Deux défauts mesurés machine chargée :
//
// 1. PORT FIXE. Un Chrome tué garde parfois son port quelques secondes. Le
//    suivant ne sort pas en erreur : il écoute sur [::1] au lieu de 127.0.0.1,
//    et le banc cherche 30 s un port où personne ne répond. Ici Chrome choisit
//    un port libre (port 0) et l'écrit dans DevToolsActivePort.
// 2. PAGE PAS ENCORE CHARGÉE. La cible existe avant le document : ouvrir le
//    fichier a pris jusqu'à 11,7 s. Continuer sans lui, c'est évaluer dans
//    about:blank (« sessionStorage : Access is denied »). Ici on l'attend, et on
//    échoue avec un message clair s'il ne vient pas.
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Rejoue `essai` jusqu'à une valeur vraie. Passé le délai, un DERNIER essai : un
 * appel peut rester bloqué jusqu'à l'échéance et la page être prête juste après.
 */
async function jusqua(essai, delai) {
	for (const fin = Date.now() + delai; Date.now() < fin;) {
		const v = await essai();
		if (v) return v;
		await pause(100);
	}
	return essai();
}

/**
 * Lance Chrome sur `url` (profil neuf `profil`) et rend `{ cdp, ev, recharger, fermer }`
 * une fois le document chargé. Délai large exprès : dans `verify:all`, une page a
 * dépassé 90 s. Il ne coûte rien à un banc vert.
 */
export async function ouvrirPage({ chrome, url, profil, options = [], delai = 240_000 }) {
	const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--no-first-run',
		'--remote-debugging-port=0', `--user-data-dir=${profil}`, ...options, url], { stdio: 'ignore' });
	let sorti = null;
	proc.on('exit', (code) => { sorti = code ?? 'tué'; });
	proc.on('error', (e) => { sorti = e.message; });
	let ws;
	const fermer = () => { try { ws?.close(); } catch { /* déjà fermé */ } proc.kill(); };
	try {
		const cible = await jusqua(async () => {
			if (sorti !== null) throw new Error(`Chrome est sorti avant d’ouvrir la page (${sorti})`);
			try {
				const port = parseInt(readFileSync(join(profil, 'DevToolsActivePort'), 'utf8'), 10); // 1re ligne
				const liste = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
				return liste.find((c) => c.type === 'page' && c.webSocketDebuggerUrl);
			} catch { return undefined; } // port pas encore écrit ou pas encore ouvert
		}, delai);
		if (!cible) throw new Error(`Chrome n’a pas ouvert son port en ${delai / 1000} s`);

		ws = new WebSocket(cible.webSocketDebuggerUrl);
		await new Promise((r, j) => {
			ws.addEventListener('open', r, { once: true });
			ws.addEventListener('error', () => j(new Error('connexion CDP refusée')), { once: true });
		});
		let id = 0;
		const attentes = new Map();
		ws.addEventListener('message', (e) => {
			const m = JSON.parse(e.data);
			if (m.id && attentes.has(m.id)) { attentes.get(m.id)(m); attentes.delete(m.id); }
		});
		const cdp = (method, params = {}) => new Promise((res) => {
			const n = ++id;
			attentes.set(n, res);
			ws.send(JSON.stringify({ id: n, method, params }));
		});
		const ev = async (expr) => {
			const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
			if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 600));
			return r.result?.result?.value;
		};
		const chargee = async (condition, quoi) => {
			if (await jusqua(() => ev(condition), delai)) return;
			throw new Error(`${quoi} en ${delai / 1000} s (${await ev('location.href + " " + document.readyState')})`);
		};
		const protocole = JSON.stringify(new URL(url).protocol);
		const complet = `location.protocol === ${protocole} && document.readyState === 'complete'`;
		await chargee(complet, 'page non chargée');

		/** Recharge et attend le NOUVEAU document : l'ancien répond encore un moment à `ev`. */
		const recharger = async () => {
			await ev('window.__documentAncien = true');
			await cdp('Page.reload');
			await chargee(`!window.__documentAncien && ${complet}`, 'page non rechargée');
		};
		return { cdp, ev, recharger, fermer };
	} catch (e) {
		fermer();
		throw e;
	}
}
