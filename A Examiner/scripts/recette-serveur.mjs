// Serveur local de la page de recette (v2026.11.5.477, réponse R.1 de Frank du 22/12/2026).
//
// But : ouvrir « Recette mécatronique.md » DIRECTEMENT (sans sélecteur de fichier) et pouvoir
// afficher la page dans VS Code (Simple Browser), qui ne sait pas écrire un fichier lui-même.
//   npm run recette              → http://127.0.0.1:9420/
//   npm run recette -- --ouvrir  → idem, et ouvre le navigateur par défaut
// Options : --port=N, --fichier=<chemin du .md> (banc de test).
//
// GET  /             la page « Recette mécatronique.html », relue à chaque appel
// GET  /recette.md   le texte du .md
// PUT  /recette.md   corps JSON { modifs } : le .md est RELU sur le disque, chaque saisie replacée
//                    par le noyau de la page (même code, extrait entre #core-debut et #core-fin),
//                    fins de ligne gardées ; réponse { texte, perdues }
// GET  /ping         { recette, dossier } : la page ouverte en file:// cherche le serveur et passe par
//                    lui (CORS accordé à la seule origine « null », celle d'une page file://)
// GET  /<chemin>    fichiers du dépôt (images de la colonne Attendu), sans sortir de la racine
// N'écoute que 127.0.0.1.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const arg = (nom) => process.argv.find((a) => a.startsWith(`--${nom}=`))?.split('=').slice(1).join('=');
const port = Number(arg('port') ?? 9420);
const fichierMd = resolve(arg('fichier') ?? join(root, 'Recette mécatronique.md'));
const pageHtml = join(root, 'Recette mécatronique.html');

// Noyau de la page : relu à chaque écriture, pour suivre une page modifiée sans relancer.
function noyau() {
  const html = readFileSync(pageHtml, 'utf8');
  const m = /\/\/ #core-debut[^\n]*\n([\s\S]*?)\/\/ #core-fin/.exec(html);
  if (!m) throw new Error('marqueurs #core-debut / #core-fin introuvables dans la page');
  const ctx = {};
  vm.runInNewContext(m[1] + '\nthis.k = { appliquer };', ctx);
  return ctx.k;
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.json': 'application/json' };
const envoyer = (res, code, corps, type = 'text/plain; charset=utf-8') => {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(corps);
};

const serveur = createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  const chemin = decodeURIComponent(url.pathname);
  try {
    if (chemin === '/' || chemin === '/index.html') return envoyer(res, 200, readFileSync(pageHtml), TYPES['.html']);
    // Recette R.7 (v2026.11.5.480) : la page ouverte en file:// (origine « null ») lit et écrit par le
    // serveur au lieu de demander une permission d'accès au fichier. Seule l'origine d'une page
    // locale est admise : un site web a une vraie origine et ne peut pas écrire dans la recette.
    // (« file:// » : origine envoyée par Chrome lancé avec --allow-file-access-from-files.)
    if (req.headers.origin === 'null' || req.headers.origin === 'file://') {
      res.setHeader('Access-Control-Allow-Origin', req.headers.origin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, PUT');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Access-Control-Allow-Private-Network', 'true');
      if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    }
    // Sonde : le serveur tourne-t-il, et pour quel dossier ?
    if (chemin === '/ping') return envoyer(res, 200, JSON.stringify({ recette: true, dossier: resolve(root) }), TYPES['.json']);
    if (chemin === '/recette.md' && req.method === 'GET') return envoyer(res, 200, readFileSync(fichierMd), TYPES['.md']);
    if (chemin === '/recette.md' && req.method === 'PUT') {
      let corps = '';
      req.setEncoding('utf8');
      req.on('data', (d) => (corps += d));
      req.on('end', () => {
        try {
          const { modifs } = JSON.parse(corps);
          const brut = readFileSync(fichierMd, 'utf8');
          const crlf = brut.includes('\r\n');
          const { texte, perdues } = noyau().appliquer(brut.replace(/\r\n/g, '\n'), modifs ?? {});
          writeFileSync(fichierMd, crlf ? texte.replace(/\n/g, '\r\n') : texte);
          envoyer(res, 200, JSON.stringify({ texte, perdues }), TYPES['.json']);
        } catch (e) { envoyer(res, 500, String(e?.message ?? e)); }
      });
      return;
    }
    // Fichiers du dépôt (images) : jamais hors de la racine.
    const vise = resolve(root, '.' + chemin);
    if ((vise + sep).startsWith(resolve(root) + sep) && existsSync(vise) && statSync(vise).isFile() && req.method === 'GET')
      return envoyer(res, 200, readFileSync(vise), TYPES[extname(vise).toLowerCase()] ?? 'application/octet-stream');
    envoyer(res, 404, 'introuvable');
  } catch (e) { envoyer(res, 500, String(e?.message ?? e)); }
});

const adresse = `http://127.0.0.1:${port}/`;
serveur.on('error', (e) => {
  // Déjà lancé (autre terminal, tâche VS Code) : la page est déjà servie, rien à faire.
  if (e.code === 'EADDRINUSE') { console.log(`Serveur de recette déjà lancé : ${adresse}`); ouvrirSiDemande(); process.exitCode = 0; return; }
  console.error(e); process.exitCode = 1;
});
serveur.listen(port, '127.0.0.1', () => {
  console.log(`Recette mécatronique : ${adresse}`);
  console.log(`Fichier : ${fichierMd}`);
  console.log('Dans VS Code : Ctrl+Maj+P → « Simple Browser: Show » → coller l\'adresse ci-dessus. Ctrl+C pour arrêter.');
  ouvrirSiDemande();
});

function ouvrirSiDemande() {
  if (!process.argv.includes('--ouvrir')) return;
  const [cmd, args] = process.platform === 'win32' ? ['cmd', ['/c', 'start', '', adresse]]
    : process.platform === 'darwin' ? ['open', [adresse]] : ['xdg-open', [adresse]];
  spawn(cmd, args, { stdio: 'ignore', detached: true }).unref();
}
