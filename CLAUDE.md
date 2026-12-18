# Kablix — extension VS Code de simulation Arduino/Pico

Éditeur de câblage (webview Lit) + simulation AVR (avr8js : uno/mega) et MicroPython (RP2040). TypeScript strict, modules `.mts`, esbuild.

## Commandes
- Build : `npm run build` · typecheck : `npm run typecheck`
- Tests : `npm run verify:all` (ciblés : `verify:diagram`, `verify:components`, `verify:micropython`…)
- Paquet : `npm run package` → `.vsix` (vsce, --no-dependencies)

## Architecture
- `src/webview/composants/` : forks des éléments @wokwi v1.9.2 (balises `kablix-*`, lit direct, SANS décorateurs — `static properties` + `declare`). Retoucher un composant = modifier SON fork (modèle : `slide-potentiometer-element.mts`). Plus d'overlay, plus de pin-overrides.
- `src/webview/diagram/editor.mts` : éditeur canvas (grille 10 px, autoroutage A*).
- `src/webview/engines/` : `avr.mts` (uno/mega), MicroPython.
- `svg retouche/` : SVG retouchés à la main par Frank (Inkscape) ; `svg retouche/Validé/` = archive des intégrés.

## Source des dessins : deux planches Inkscape (depuis v2026.8.36)
Frank dessine TOUT dans deux planches A3 à la racine :
- **`Composants2D.svg`** : les composants PLATS de la bibliothèque (dessin externe + schéma interne). Lu par `_extract-composants.mjs`.
- **`Composants3D.svg`** : les pièces à mettre EN VOLUME (profils, assemblages, robot araignée). Lu par `_extract-profils.mjs`, `_extract-assemblage.mjs`, `montre.mjs`.

`Composants.svg` = l'ancienne planche unique (avant v2026.8.36), gardée en repli automatique : `planche('2D'|'3D')` dans `scripts/_lire-contours.mjs` prend la nouvelle planche si elle existe, l'ancienne sinon. `--source=` force un autre fichier. Règles (planche 2D) :
- Un composant = un groupe dont l'**id est le nom du composant** (`diode`). Son schéma interne = groupe `<nom>-interne` (`diode-interne`). Groupe interne absent = pas de vue interne.
- **Mêmes pattes** pour le dessin externe et le schéma interne (mêmes noms, même ordre).
- Les **pastilles rouges** portent le **nom de la patte** (texte au-dessus) et leur CENTRE est le point de connexion des fils. `nc` = non connecté.
- **Ne créer QUE les composants que Frank nomme** : les planches contiennent aussi ses dessins en cours (`ic14`, `to92`…), à ignorer.
- **Simulation précisée au cas par cas** par Frank — ne rien inventer.
- Noms de pattes, propriétés et outils de simulation (curseurs, aide…) sont **traduisibles** : la chaîne de base (EN, dans le code) est écrite au fil de l'eau, `l10n/bundle.l10n.fr.json` (FR) se tient **au fil de l'eau** ; les autres langues attendent la publication (voir Traductions).
- Tout nouveau composant : **tests `testkablix`** obligatoires — un test Arduino (`<type>-uno`) ET un test Pico (`<type>-pico`), via `_spec.mjs` + `node testkablix/_generate.mjs` (jamais à la main), plus la ligne dans `testkablix/README.md`.
- **Schéma de test déjà retouché par Frank : garder les emplacements des composants** (`x`/`y` de `_spec.mjs`). Retoucher ou refaire un test ne doit pas redisposer la planche — sauf à la refaire entièrement et différemment. `_generate.mjs` écrase tout : relire la spec avant, et ne régénérer que les fichiers du lot.
- Tout nouveau composant : **fiche d'aide obligatoire** en **FR** (`docs/fr/composants/<type>.md`), avec son illustration `docs/img/composants/<type>.webp` produite par `node scripts/_capture-part.mjs <type>` (jamais une capture d'écran à la main). La version EN (`docs/en/…`) **attend la publication** (voir Traductions) ; `npm run verify:docs` compte les fiches et signalera le manque — c'est normal.

#### Règle FORTE : tout composant neuf naît `"experimental": true`
Dans les textes (pastille, aide, discussion avec Frank), on dit **Béta**, plus « expérimental » (Frank, 03/10/2026). Le drapeau JSON garde son nom `experimental`.
Un composant n'est **validé que par Frank, explicitement, dans la conversation**. Tant qu'il ne l'a pas dit :
- `"experimental": true` dans `kablix_components/_sources.json`, juste après `"type"` — **posé dès la création**, jamais ajouté après coup.
- Ni les tests verts, ni la fiche d'aide, ni le fait que « ça marche » ne valent validation. Livrer un composant sans ce drapeau = erreur.
- Frank valide → **retirer** la ligne, bumper la version du composant, puis `node scripts/build-kompix.mjs` et `node scripts/build-components-index.mjs`.
- Après tout changement du drapeau : les deux scripts ci-dessus (le drapeau descend dans le `.kompix`, `index.json` et le README), et `npm run verify:kompix` le contrôle de bout en bout.

### Boîtiers partagés (TO-92 et suivants)
Un **boîtier** (`to92`…) sert à des dizaines de composants : c'est un DESSIN, pas un composant.
- Le dessin externe du boîtier vit dans `src/webview/composants/externe/<boîtier>.svg`, et l'élément qui l'utilise l'habille : Frank dit **quoi écrire dessus** (attribut `text`, une ligne par saut de ligne), donne le **schéma interne** (`NPN1`, `PNP1`…) et les **paramètres de simulation**.
- L'élément expose donc `pkg` (choix du boîtier — d'autres viendront) et le symbole interne : ajouter un boîtier = une entrée dans `PACKAGES` (`transistor-element.mts` = modèle), pas un nouvel élément.
- Un schéma interne **resservira** à d'autres composants : le garder générique (pattes numérotées 1/2/3 côté prototype, nommées côté référence figée).
- Deux niveaux de composant : la **référence figée** (`pn2222a` — inscription et paramètres fixés) et le **prototype générique** (`npn`/`pnp` — tout est propriété, l'import de son propre SVG reste possible).

## Retouche SVG (détail : /retouche)
- Convention : CENTRE de pastille = croisement de la grille 10 px ; repère = coin haut-gauche du viewBox « tel quel » ; power = rond rouge, gnd = rond noir.
- Pièges Inkscape : `id="board"` perdu, ids dupliqués suffixés (`pin-VSS-1`).
- Vérification géométrie/alignement : rendu Chrome headless (/preview) — ne jamais demander à Frank de coller des logs console.

## Gestes de souris — banc à VRAIE souris obligatoire
Les bancs ordinaires fabriquent leurs événements (`new PointerEvent(...)`), faute d'entrée sous `--dump-dom` : bon pour la logique, **incapable de prouver un geste**. Mesuré : un `preventDefault()` sur `pointerdown` supprime `mousedown`/`click`/**`dblclick`**, et un `pointerdown` porte toujours `detail = 0`. Deux lots (v.71, v.72) ont été livrés verts sur un double-clic mort.
- Tout geste (double-clic, glisser, clic droit, molette) se vérifie dans [verify-souris.mjs](scripts/verify-souris.mjs) : Chrome headless piloté en CDP brut (`Input.dispatchMouseEvent`, port 9411, pas de puppeteer dans le projet).
- Dans le conteneur cloud (Linux), Chromium est à `/opt/pw-browsers/chromium` : `CHROME_PATH=/opt/pw-browsers/chromium npm run verify:souris` (les bancs le cherchent aussi tout seul).
- **Contre-épreuve obligatoire** : `git stash`, relancer le banc — il DOIT échouer sur l'ancien code. Un banc qui passe avant et après ne prouve rien.

## Traductions — français au fil de l'eau, autres langues avant publication (Frank, 25/10/2026)
Règle globale : le **français se fait à chaque lot** (`l10n/bundle.l10n.fr.json`, `package.nls.fr.json`, table FR de `src/webview/i18n.mts`, `docs/fr/`, bloc `fr` des composants de bibliothèque). Les **autres langues** (`docs/en/`, ES, ZH : `i18n-es.mts`, `i18n-zh.mts`, `bundle.l10n.es/zh-cn.json`, `package.nls.es/zh-cn.json`, README localisés, bloc `l10n` des composants dans les autres langues) se font en un seul lot **avant publication**, sur demande de Frank. Chaînes du code et réglages en EN écrits au fil de l'eau (langue de base). Le manque dans une autre langue se note ⏳ dans `todo.md` et ne bloque pas un lot ; `verify:i18n` signalera ES/ZH manquants — c'est normal.

### Fin de la maintenance des langues autres que FR et EN (Frank, 06/12/2026)
- Seuls le **français** et l'**anglais** restent maintenus. ES, ZH et toute autre langue : **plus aucune mise à jour**, même avant publication.
- **On ne supprime rien** : fichiers ES/ZH (`i18n-es.mts`, `i18n-zh.mts`, `bundle.l10n.es/zh-cn.json`, `package.nls.es/zh-cn.json`, README localisés, blocs `l10n` des composants) restent en place, figés dans leur état actuel.
- Les manques ES/ZH ne se notent plus en ⏳ dans `todo.md` ; les alertes ES/ZH de `verify:i18n` sont attendues.
- **Tous les README** (chaque langue) portent un avis, placé entre deux traits horizontaux (`---`) sous la ligne des liens de langues : maintenance arrêtée hors FR et EN ; une langue peut reprendre **sur demande**, via une demande de fonctionnalité GitHub (lien direct vers le formulaire d'issue) ; ces traductions resteront faites par IA.
- Reprise d'une langue sur demande acceptée → elle redevient maintenue (consigne à mettre à jour ici).

## Versions et livraison (détail : /livre)
- Deux numéros : **publique** `ANNÉE.MOIS.incrément` (`version` de package.json = la version **déjà en ligne**, jamais la suivante ; on l'incrémente au moment MÊME de publier, incrément remis à 0 au changement de mois — **état au 18/12/2026 : dernière version en ligne `2026.12.3`, publiée le 18 décembre 2026 ; avant : `2026.12.2` le 13 décembre, `2026.12.1` le 6 décembre, `2026.12.0` le 2 décembre (première par étiquette, Trusted Publishing), `2026.11.5` le 21 novembre, `2026.11.4` le 16 novembre, `2026.11.3` le 14 novembre, `2026.11.2` le 9 novembre (la `2026.10.4` n'a jamais existé : renommée en changeant de mois, pas plus que la `2026.9.8`) ; publication suivante `2026.12.4` (ou `2027.1.0` en janvier)**) et **interne dev** `buildNumber` (4e segment, démarre à 1, ne repart jamais à 0, bumpé à CHAQUE lot). Affichage : `src/version.ts` (`versionAffichee()` = 4 segments hors production, `versionPublique()` pour les fichiers utilisateur).
- **Avant TOUT bump de version publique : comparer le mois de la date du jour au mois du numéro.** Mois différent → `ANNÉE.MOISDUJOUR.0` (ex. publication le 03/10/2026 après la 2026.9.7 = `2026.10.0`, jamais `2026.9.8`). Valable aussi pour les composants de bibliothèque. Une version sautée par erreur se renomme partout : package.json, lock, CHANGELOG, CLAUDE.md, README, todo.
- **Toujours travailler et pousser directement sur `main`**, sauf demande explicite de Frank d'une branche (même si la session impose une branche `claude/…` : y pousser aussi, mais `main` est la cible) (Frank, 03/10/2026).
- Calver AUSSI pour les composants de la bibliothèque publique (`kablix_components/_sources.json`) : jamais de semver `1.2.0`. Après bump d'un composant : `node scripts/build-kompix.mjs` puis `node scripts/build-components-index.mjs`.
- Chaque lot : todo.md (✅/⏳/⬜, numéro de version AU-DESSUS de ses items) + **CHANGELOG complété** + bump du `buildNumber` + build + commit + push.
- **CHANGELOG rempli au fil de l'eau** (règle globale, 12/09/2026) : les entrées du lot vont sous le numéro de la PROCHAINE publication, avec `prochaine publication` à la place de la date — section ouverte : `## 2026.12.4 (prochaine publication)`. « On prépare la publication » = ce numéro est gardé et la date du jour remplace la mention. Toujours en **français**, côté utilisateur, en trois parties (Nouveauté / Modification / Correction). **Dans chaque partie, les entrées sont regroupées PAR THÈME** (intertitres en gras : Piles et batteries, Traceur, Analyseur logique…), sans repère de lot, de build ni de date par entrée — jamais empilées lot par lot ; à réorganiser ainsi à chaque ajout et à la préparation de la publication (rappel de Frank, 03/10/2026).
- **Une section datée du CHANGELOG = une version PUBLIÉE.** Ne jamais y ajouter d'entrée, ne jamais la rouvrir. Doute sur ce qui est en ligne → vérifier (historique git, Marketplace) ou demander à Frank.
- `.vsix` : **à chaque fois que je rends la main après une modification de code**, `npm run package` puis `code --install-extension kablix-<version>.<buildNumber>.vsix --force` (règle globale, Frank, 29/10/2026). Lot sans code (roadmap, todo, doc seule) : pas de `.vsix` (Frank, 21/11/2026).

## Publication — Trusted Publishing, AUCUN PAT (depuis le 02/12/2026)
Les PAT Marketplace et Open VSX sont **supprimés** : plus de publication depuis le poste. La seule voie : une étiquette `v<version>` déclenche [publier.yml](.github/workflows/publier.yml) (GitHub Actions, OIDC), qui publie sur le Marketplace PUIS sur Open VSX.
1. « On prépare la publication » : version calver du jour dans package.json et le lock, CHANGELOG daté, CLAUDE.md (état des versions), todo, typecheck + build, enregistrement + envoi sur `main`.
2. « Publie » : `npm run publier` (vérifie CHANGELOG, enregistrement envoyé, étiquette libre, puis pose et envoie `v<version>`). `npm run publier -- --dry-run` construit le `.vsix` sans rien poser.
3. **J'approuve moi-même** (Frank, 18/12/2026) : `gh run list --limit 1` pour l'id, puis `gh api -X POST repos/FrankSAURET/kablix/actions/runs/<id>/pending_deployments -F "environment_ids[]=28086430474" -f state=approved -f comment="Publication <version>"` (environnement `marketplace`, auto-approbation permise, `gh` connecté en FrankSAURET). Puis je surveille (`gh run watch <id> --exit-status`) et je vérifie en ligne jusqu'à ce que la version soit visible : `curl https://open-vsx.org/api/electropol-fr/kablix/<version>` (200) et `npx @vscode/vsce show electropol-fr.kablix` (~15 min d'affichage). Je ne rends la main qu'à ce moment, avec le lien du travail. Si l'API refuse l'approbation : donner à Frank le lien *Review deployments*. Tout ceci **seulement sur ordre explicite de Frank** (règle globale `versions-publication.md`).
4. Échec avant toute publication → corriger, retirer l'étiquette (`git push origin :v<version>` + `git tag -d`) et la reposer. Open VSX seul en échec → « Re-run jobs » (`--skip-duplicate` saute le Marketplace).
- **`@vscode/vsce` ≥ 4.1.1** obligatoire : la 4.0.0 envoie l'échange OIDC sans `api-version` (400 de la Marketplace). Version figée exacte dans package.json.
