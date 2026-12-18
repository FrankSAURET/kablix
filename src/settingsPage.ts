// Page « Paramètres de Kablix » : partie PURE (aucun import de vscode), pour
// que le banc (scripts/verify-parametres.mjs) la teste sous node.
//
// Source unique : `contributes.configuration` du manifeste, rangé en
// catégories (tableau ordonné). La page de VS Code et la nôtre montrent donc
// les mêmes groupes, dans le même ordre. Seul le LIBELLÉ court de chaque
// réglage vit ici (VS Code le fabrique à partir de la clé, nous non).

/** Un réglage tel que la page l'affiche. */
export interface Reglage {
  /** Clé complète (`kablix.lintCode`). */
  cle: string;
  type: 'boolean' | 'string' | 'array' | 'number';
  defaut: unknown;
  /** Description traduite (texte brut ou Markdown). */
  description: string;
  markdown: boolean;
  /** Motif de validation (couleur #rrggbb…). */
  motif?: string;
  enumeration?: string[];
}

export interface Categorie {
  id: string;
  titre: string;
  reglages: Reglage[];
}

type Nls = Record<string, string>;

/** `%cle%` → texte traduit ; tout autre texte passe tel quel. */
function traduire(texte: unknown, nls: Nls, repli: Nls): string {
  const s = typeof texte === 'string' ? texte : '';
  const m = /^%([^%]+)%$/.exec(s);
  if (!m) return s;
  return nls[m[1]] ?? repli[m[1]] ?? s;
}

/**
 * Catégories du manifeste, triées (`order`), réglages triés eux aussi.
 * `nls` = fichier de la langue d'affichage, `repli` = package.nls.json.
 */
export function lireCategories(pkg: any, nls: Nls, repli: Nls): Categorie[] {
  const brut = pkg?.contributes?.configuration;
  const liste: any[] = Array.isArray(brut) ? brut : brut ? [brut] : [];
  const ordre = (o: any) => (typeof o?.order === 'number' ? o.order : 1e9);
  return [...liste]
    .sort((a, b) => ordre(a) - ordre(b))
    .map((c, i) => ({
      id: String(c.id ?? `cat${i}`),
      titre: traduire(c.title, nls, repli),
      reglages: Object.entries<any>(c.properties ?? {})
        .sort(([, a], [, b]) => ordre(a) - ordre(b))
        .map(([cle, p]) => ({
          cle,
          type: p.type,
          defaut: p.default,
          description: traduire(p.markdownDescription ?? p.description, nls, repli),
          markdown: p.markdownDescription !== undefined,
          motif: p.pattern,
          enumeration: p.enum,
        })),
    }));
}

/** Libellés courts (chaîne de base EN, traduite par l10n). */
export const LIBELLES: Record<string, string> = {
  'kablix.restoreLastProjectOnStartup': 'Reopen the last project',
  'kablix.checkUpdatesOnStartup': 'Check simulation library updates',
  'kablix.checkFirmwareUpdatesOnStartup': 'Check MicroPython firmware updates',
  'kablix.checkComponentsOnStartup': 'Check component updates',
  'kablix.simulationWorker': 'Simulation in a background thread',
  'kablix.lintCode': 'Check the code against the diagram',
  'kablix.foldLibraryOnRun': 'Collapse the library during simulation',
  'kablix.analyseurNouvelleFenetre': 'Logic analyzer in a new window',
  'kablix.selectionColor': 'Selection color',
  'kablix.showLoadBinaryButton': '“Load binary” button',
  'kablix.showResetPartsButton': '“Reset all components” button',
  'kablix.showClearDiagramButton': '“Clear the diagram” button',
  'kablix.componentsFolder': 'Custom components folder',
  'kablix.componentRepositories': 'Component repositories',
  'kablix.svgEditorPath': 'SVG editor',
  'kablix.micropythonUf2': 'MicroPython firmware (.uf2)',
  'kablix.picowNetworkBridge': 'Pico W: real HTTP requests',
  'kablix.picowServerOnLan': 'Pico W: web server on the local network',
  'kablix.hidePythonRunButton': 'Hide the “Run Python File” button',
  'kablix.arduinoCliPath': 'arduino-cli path',
  'kablix.toolchainPath': 'Extra tools folder',
  'kablix.syncArduinoIdeBoard': 'Sync the board with Arduino VS Code IDE',
  'kablix.syncIntelliSense': 'Keep code analysis in sync',
};

export function echapper(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Markdown des descriptions : paragraphes, puces, `code`, **gras**. */
export function descriptionHtml(r: Reglage): string {
  const enLigne = (s: string) => {
    let h = echapper(s);
    if (r.markdown) {
      h = h.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    }
    return h;
  };
  if (!r.markdown) return `<p>${enLigne(r.description)}</p>`;
  const sortie: string[] = [];
  let puces: string[] = [];
  const fermer = () => {
    if (puces.length) sortie.push(`<ul>${puces.join('')}</ul>`);
    puces = [];
  };
  for (const ligne of r.description.split('\n')) {
    const puce = /^\s*-\s+(.*)$/.exec(ligne);
    if (puce) puces.push(`<li>${enLigne(puce[1])}</li>`);
    else {
      fermer();
      if (ligne.trim()) sortie.push(`<p>${enLigne(ligne)}</p>`);
    }
  }
  fermer();
  return sortie.join('');
}

/** Contrôle de saisie d'un réglage (sa valeur est posée par le script). */
function controleHtml(r: Reglage, t: (s: string) => string): string {
  const k = echapper(r.cle);
  if (r.type === 'boolean') {
    return `<input type="checkbox" class="case" data-key="${k}" id="${k}" />`;
  }
  if (r.type === 'array') {
    return `<textarea class="zone" data-key="${k}" id="${k}" rows="3" spellcheck="false" title="${echapper(t('One entry per line'))}"></textarea>`;
  }
  if (r.enumeration) {
    const opts = r.enumeration.map((v) => `<option value="${echapper(v)}">${echapper(v)}</option>`).join('');
    return `<select class="champ" data-key="${k}" id="${k}">${opts}</select>`;
  }
  if (r.motif === '^#[0-9a-fA-F]{6}$') {
    // Couleur : nuancier + code hexadécimal, liés.
    return `<input type="color" class="nuancier" data-pair="${k}" aria-label="${echapper(t('Color picker'))}" />` +
      `<input type="text" class="champ court" data-key="${k}" id="${k}" data-pattern="${echapper(r.motif)}" spellcheck="false" />`;
  }
  const attrMotif = r.motif ? ` data-pattern="${echapper(r.motif)}"` : '';
  const num = r.type === 'number' ? ' inputmode="decimal"' : '';
  return `<input type="text" class="champ" data-key="${k}" id="${k}"${attrMotif}${num} spellcheck="false" placeholder="${echapper(t('(empty)'))}" />`;
}

/** Corps de la page : sommaire + une section par catégorie. */
export function corpsHtml(cats: Categorie[], t: (s: string) => string): string {
  const sommaire = cats
    .map((c) => `<a href="#cat-${echapper(c.id)}" data-cat="${echapper(c.id)}">${echapper(c.titre)}</a>`)
    .join('');
  const sections = cats
    .map((c) => {
      const items = c.reglages
        .map((r) => {
          const libelle = LIBELLES[r.cle] ? t(LIBELLES[r.cle]) : r.cle.replace(/^kablix\./, '');
          return `<div class="reglage" data-item="${echapper(r.cle)}">
  <div class="info">
    <label class="libelle" for="${echapper(r.cle)}">${echapper(libelle)}</label>
    <div class="desc">${descriptionHtml(r)}</div>
    <div class="cle">${echapper(r.cle)}</div>
  </div>
  <div class="controle">${controleHtml(r, t)}<button class="defaut" data-reset="${echapper(r.cle)}" title="${echapper(t('Restore the default value'))}" aria-label="${echapper(t('Restore the default value'))}">↺</button><span class="enregistre" aria-hidden="true">✓</span></div>
</div>`;
        })
        .join('\n');
      return `<section class="groupe" id="cat-${echapper(c.id)}"><h3>${echapper(c.titre)}</h3>\n${items}\n</section>`;
    })
    .join('\n');
  return `<nav class="sommaire">${sommaire}</nav><main class="contenu">${sections}</main>`;
}

/** Page complète (CSP, styles, script) ; `t` traduit, `nonce` signe styles et script. */
export function pageComplete(o: { langue: string; cats: Categorie[]; t: (s: string) => string; nonce: string }): string {
  const { langue, cats, t, nonce } = o;
  const csp = [`default-src 'none'`, `style-src 'nonce-${nonce}'`, `script-src 'nonce-${nonce}'`].join('; ');
  return /* html */ `<!DOCTYPE html>
<html lang="${echapper(langue)}">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="Content-Security-Policy" content="${csp}" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${echapper(t('Kablix settings'))}</title>
  <style nonce="${nonce}">${CSS}</style>
</head>
<body>
  <header class="entete">
    <h2>${echapper(t('Kablix settings'))}</h2>
    <div class="actions">
      <button class="bouton principal" id="signaler">${echapper(t('Report a problem'))}</button>
      <button class="bouton" id="natif">${echapper(t('Open in VS Code settings'))}</button>
    </div>
  </header>
  <div class="cadre">${corpsHtml(cats, t)}</div>
  <script nonce="${nonce}">${SCRIPT}</script>
</body>
</html>`;
}

const CSS = /* css */ `
:root { color-scheme: light dark; }
html, body { height: 100%; margin: 0; }
body {
  display: flex; flex-direction: column;
  font-family: var(--vscode-font-family); font-size: 13px;
  color: var(--vscode-foreground); background: var(--vscode-editor-background);
}
.entete {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 16px 32px 12px; border-bottom: 1px solid var(--vscode-panel-border);
}
.entete h2 { font-size: 18px; font-weight: 600; margin: 0; }
.actions { display: flex; gap: 8px; flex-wrap: wrap; }
.bouton {
  padding: 4px 12px; border: 1px solid var(--vscode-button-border, transparent); border-radius: 4px;
  background: var(--vscode-button-secondaryBackground, #3a3d41); color: var(--vscode-button-secondaryForeground, #ccc);
  font: 12px var(--vscode-font-family); cursor: pointer;
}
.bouton:hover { background: var(--vscode-button-secondaryHoverBackground, #45494e); }
.bouton.principal { background: var(--vscode-button-background, #0e639c); color: var(--vscode-button-foreground, #fff); }
.bouton.principal:hover { background: var(--vscode-button-hoverBackground, #1177bb); }
.cadre { flex: 1; display: flex; min-height: 0; }
.sommaire {
  flex: 0 0 200px; padding: 16px 8px 16px 24px; overflow-y: auto;
  border-right: 1px solid var(--vscode-panel-border);
}
.sommaire a {
  display: block; padding: 4px 8px; border-radius: 3px; color: var(--vscode-foreground);
  text-decoration: none; opacity: .8;
}
.sommaire a:hover { background: var(--vscode-list-hoverBackground); opacity: 1; }
.sommaire a.actif { background: var(--vscode-list-activeSelectionBackground); color: var(--vscode-list-activeSelectionForeground); opacity: 1; }
.contenu { flex: 1; overflow-y: auto; padding: 16px 32px 40vh; scroll-behavior: smooth; }
@media (max-width: 640px) { .sommaire { display: none; } .contenu { padding: 16px; } }
.groupe { margin-bottom: 24px; }
.groupe h3 {
  font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: .5px;
  color: var(--vscode-descriptionForeground); margin: 0 0 8px; padding-bottom: 4px;
  border-bottom: 1px solid var(--vscode-panel-border);
}
.reglage { display: flex; align-items: flex-start; gap: 16px; padding: 8px; margin: 0 -8px; border-radius: 4px; }
.reglage:hover { background: var(--vscode-list-hoverBackground); }
.reglage.vise { outline: 1px solid var(--vscode-focusBorder); }
.info { flex: 1; min-width: 0; }
.libelle { display: block; font-weight: 600; margin-bottom: 2px; cursor: pointer; }
.reglage.modifie .libelle::before {
  content: ''; display: inline-block; width: 3px; height: 1em; margin-right: 6px; vertical-align: -2px;
  background: var(--vscode-settings-modifiedItemIndicator, #0c7d9d);
}
.desc { font-size: 12px; color: var(--vscode-descriptionForeground); line-height: 1.45; }
.desc p { margin: 0 0 4px; }
.desc ul { margin: 0 0 4px; padding-left: 18px; }
.desc code { font-family: var(--vscode-editor-font-family, monospace); font-size: 11px; }
.cle { font: 10px var(--vscode-editor-font-family, monospace); color: var(--vscode-descriptionForeground); opacity: .6; }
.controle { flex-shrink: 0; display: flex; align-items: center; gap: 6px; padding-top: 2px; }
.champ, .zone {
  padding: 4px 8px; border: 1px solid var(--vscode-input-border, #3c3c3c); border-radius: 4px;
  background: var(--vscode-input-background); color: var(--vscode-input-foreground);
  font: 13px var(--vscode-font-family); width: 260px; outline: none; box-sizing: border-box;
}
.champ.court { width: 100px; font-family: var(--vscode-editor-font-family, monospace); }
.zone { width: 320px; min-height: 60px; resize: vertical; font: 12px var(--vscode-editor-font-family, monospace); }
.champ:focus, .zone:focus { border-color: var(--vscode-focusBorder); }
.invalide { border-color: var(--vscode-inputValidation-errorBorder, #be1100) !important; }
select.champ { background: var(--vscode-dropdown-background); color: var(--vscode-dropdown-foreground); }
.case { width: 18px; height: 18px; margin: 0; accent-color: var(--vscode-button-background); cursor: pointer; }
.nuancier { width: 32px; height: 26px; padding: 0; border: 1px solid var(--vscode-input-border, #3c3c3c); border-radius: 4px; background: none; cursor: pointer; }
.defaut {
  visibility: hidden; border: none; background: none; color: var(--vscode-descriptionForeground);
  cursor: pointer; font-size: 14px; padding: 0 2px;
}
.reglage.modifie .defaut { visibility: visible; }
.defaut:hover { color: var(--vscode-foreground); }
.enregistre { font-size: 12px; color: var(--vscode-testing-iconPassed, #73c991); opacity: 0; transition: opacity .2s; width: 12px; }
.enregistre.vu { opacity: 1; }
`;

// Script de la page (texte brut, servi sous nonce).
const SCRIPT = /* js */ `
(() => {
  const vscode = acquireVsCodeApi();
  const champs = [...document.querySelectorAll('[data-key]')];
  const parCle = (cle) => document.querySelector('[data-item="' + CSS.escape(cle) + '"]');
  const lire = (el) => {
    if (el.type === 'checkbox') return el.checked;
    if (el.tagName === 'TEXTAREA') return el.value.split(/\\r?\\n/).map((s) => s.trim()).filter(Boolean);
    return el.value.trim();
  };
  const valide = (el) => {
    const motif = el.dataset.pattern;
    const ok = !motif || el.value.trim() === '' || new RegExp(motif).test(el.value.trim());
    el.classList.toggle('invalide', !ok);
    return ok;
  };
  for (const el of champs) {
    el.addEventListener('change', () => {
      if (!valide(el)) return;
      vscode.postMessage({ type: 'ecrire', cle: el.dataset.key, valeur: lire(el) });
    });
    el.addEventListener('input', () => valide(el));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && el.tagName === 'INPUT' && el.type === 'text') el.blur();
    });
  }
  // Nuancier ↔ code hexadécimal.
  for (const n of document.querySelectorAll('[data-pair]')) {
    const texte = document.getElementById(n.dataset.pair);
    n.addEventListener('input', () => { texte.value = n.value; valide(texte); });
    n.addEventListener('change', () => vscode.postMessage({ type: 'ecrire', cle: texte.dataset.key, valeur: n.value }));
  }
  for (const b of document.querySelectorAll('[data-reset]')) {
    b.addEventListener('click', () => vscode.postMessage({ type: 'defaut', cle: b.dataset.reset }));
  }
  document.getElementById('signaler').addEventListener('click', () => vscode.postMessage({ type: 'signaler' }));
  document.getElementById('natif').addEventListener('click', () => vscode.postMessage({ type: 'natif' }));

  // Sommaire : défilement doux + catégorie visible surlignée.
  const contenu = document.querySelector('.contenu');
  const liens = [...document.querySelectorAll('.sommaire a')];
  for (const a of liens) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('cat-' + a.dataset.cat).scrollIntoView({ block: 'start' });
    });
  }
  const suivre = () => {
    const haut = contenu.getBoundingClientRect().top + 8;
    let actif = liens[0];
    for (const a of liens) {
      if (document.getElementById('cat-' + a.dataset.cat).getBoundingClientRect().top <= haut) actif = a;
    }
    for (const a of liens) a.classList.toggle('actif', a === actif);
  };
  contenu.addEventListener('scroll', suivre);
  suivre();

  window.addEventListener('message', (ev) => {
    const m = ev.data;
    if (m.type === 'valeurs') {
      for (const [cle, { valeur, modifie }] of Object.entries(m.valeurs)) {
        const el = document.getElementById(cle);
        const item = parCle(cle);
        if (!el || !item) continue;
        item.classList.toggle('modifie', modifie);
        if (document.activeElement === el) continue; // ne pas écraser une saisie en cours
        if (el.type === 'checkbox') el.checked = !!valeur;
        else if (el.tagName === 'TEXTAREA') el.value = Array.isArray(valeur) ? valeur.join('\\n') : '';
        else el.value = valeur == null ? '' : String(valeur);
        el.classList.remove('invalide');
        const n = item.querySelector('[data-pair]');
        if (n && /^#[0-9a-f]{6}$/i.test(el.value)) n.value = el.value;
      }
    } else if (m.type === 'enregistre') {
      const v = parCle(m.cle)?.querySelector('.enregistre');
      if (v) { v.classList.add('vu'); setTimeout(() => v.classList.remove('vu'), 1200); }
    } else if (m.type === 'montrer') {
      const item = parCle(m.cle);
      if (!item) return;
      item.scrollIntoView({ block: 'center' });
      item.classList.add('vise');
      document.getElementById(m.cle)?.focus();
      setTimeout(() => item.classList.remove('vise'), 2500);
    }
  });
  vscode.postMessage({ type: 'pret' });
})();
`;
