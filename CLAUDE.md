# Kablix — extension VS Code de simulation Arduino/Pico

Éditeur de câblage (webview Lit) + simulation AVR (avr8js : uno/mega) et MicroPython (RP2040). TypeScript strict, modules `.mts`, esbuild.

## Piste mécatronique : todo et recette COMMUNS avec Kompix Editor (Frank, 06/12/2026)
- Branche `mecatronique` : `todo.md` et `Recette mécatronique.md` couvrent Kablix ET Kompix Editor (`C:\- VS Code\Extensions\Kablix\kompix_editor`, dépôt à part). Plus de `todo.md` ni de `Tests.md` côté Kompix Editor (anciens dans son `A Examiner/`).
- todo : parties « Kablix » et « Kompix Editor » dans « À faire » ; journal unique, lots Kompix Editor titrés `# v2026.10.0.N (Kompix Editor) — …`. Recette : partie K = ancienne `Tests.md` (étapes « K3.13 »).
- **Frank répond uniquement dans la recette** (16/12/2026). `todo.md` = le travail de Claude (🔧, ⏳ avec ce qui bloque) + journal, au plus un renvoi « recette K18.2 » ; aucune question ni « à vérifier par Frank ». Recette = uniquement des tableaux `# | Faire | Attendu | Résultat` (question à Frank = ligne « Question : … », sa réponse dans Résultat ; chemins complets depuis la racine du dépôt).
- Chaque session lit d'abord les résultats remplis : `ok`/`nok`/`??`/`NN` → ✅/❌/❓/⬜ ; ❌ → point 🔧 dans le todo ; ❓ → étape réécrite et remise à ⬜ ; ✅ → rien.
- **Priorité** (Frank, 22/12/2026, v2026.11.5.478) : jeton `P1` à `P10` juste après le statut dans la case Résultat (`nok P2 …`), absent = 5. 1 = le plus prioritaire. Les ❌ et ❓ se traitent par priorité croissante (P1 d'abord, à priorité égale l'ordre de la recette). Au remplacement d'un jeton (`nok` → ❌), garder le `Pn` derrière ; à la remise à ⬜ d'une ligne corrigée, le retirer. Tout lot livré ajoute ses lignes de tableau à la recette.
- Frank saisit par la page `Recette mécatronique.html` (v2026.11.5.473) : boutons ok/nok/??, texte libre, sections repliables. Le `.md` reste la source ; la page n'écrit que la case Résultat (symbole ✅/❌/❓/⬜ + texte, `<br>` pour les sauts de ligne, `\|`) et retrouve chaque ligne par **titre de section + numéro** : garder des numéros uniques par section, et une colonne nommée exactement « Résultat ». Ouverture par raccourci du navigateur, sans serveur local (retiré en v2026.11.5.483 à la demande de Frank : ne pas le reproposer). Bouton « ↻ Recharger » rouge quand le `.md` a changé sur le disque : fusion avec les saisies non enregistrées ; même case changée des deux côtés = ligne `X.n` dans la section « ⚠ Conflits à régler » en tête du `.md`, que Frank tranche (Claude reporte ensuite sa réponse dans la case visée et retire la ligne) ; enregistrement au clic ok/nok/?? et à la sortie d'une zone de texte, jamais pendant la frappe. Banc : `npm run verify:recette`.
- **Fichier à ouvrir = lien direct, en couleur** (Frank, 23/12/2026, v2026.11.5.494) : écrire le chemin complet entre accents graves dans la recette, puis lancer `node scripts/recette-liens.mjs` après chaque ajout de lignes (pose les liens, liste les chemins introuvables). La page ouvre les fichiers dans VS Code (`vscode://file/…`), images dans un onglet ; dossier = autre couleur, le clic copie le chemin (v2026.11.5.496). `verify:recette` échoue s'il manque un lien ou s'il est mort.
- **Images collées par Frank** (v2026.11.5.531) : `Ctrl+V` dans une zone écrit `recette-images/<ligne>-<date>-<heure>.png` et `![…](recette-images/…)` dans la case Résultat. En lisant les résultats, **ouvrir ces images** (Read) : elles font partie de sa réponse. `recette-images/` est versionné : l'enregistrer avec la recette. Retirer une image de la case ne supprime pas son fichier.
- **Recette lisible par un humain** (Frank, 23/12/2026, v2026.11.5.496) : options **[A]**, **[B]**, **[C]** et étapes **1.**, **2.**, **3.** toujours une par ligne (`<br>` dans une case), phrases courtes, jamais de pavé. Lancer `node scripts/recette-forme.mjs` après chaque ajout de lignes (rejouable, ne touche ni titres, ni numéros, ni Résultat) ; `verify:recette` échoue sinon.
- Section dont toutes les lignes sont ✅ : entourée de `<!-- #region ✅ K18. Titre : traité -->` (juste avant le titre) et `<!-- #endregion -->` (après le tableau), lignes vides autour, sans imbrication ; une ligne qui repasse à ⬜/❌/❓ → marqueurs retirés. Marqueurs mis à jour à chaque lecture des résultats.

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

## Versions et livraison (détail : /livre)
- Deux numéros : **publique** `ANNÉE.MOIS.incrément` (`version` de package.json = la version **déjà en ligne**, jamais la suivante ; on l'incrémente au moment MÊME de publier, incrément remis à 0 au changement de mois — **état au 21/11/2026 : dernière version en ligne `2026.11.5`, publiée le 21 novembre 2026 ; la précédente `2026.11.4` le 16 novembre, `2026.11.3` le 14 novembre, `2026.11.2` le 9 novembre (la `2026.10.4` n'a jamais existé : renommée en changeant de mois, pas plus que la `2026.9.8`) ; publication suivante `2026.11.6` (ou `2026.12.0` en décembre)**) et **interne dev** `buildNumber` (4e segment, démarre à 1, ne repart jamais à 0, bumpé à CHAQUE lot). Affichage : `src/version.ts` (`versionAffichee()` = 4 segments hors production, `versionPublique()` pour les fichiers utilisateur).
- **Avant TOUT bump de version publique : comparer le mois de la date du jour au mois du numéro.** Mois différent → `ANNÉE.MOISDUJOUR.0` (ex. publication le 03/10/2026 après la 2026.9.7 = `2026.10.0`, jamais `2026.9.8`). Valable aussi pour les composants de bibliothèque. Une version sautée par erreur se renomme partout : package.json, lock, CHANGELOG, CLAUDE.md, README, todo.
- **Toujours travailler et pousser directement sur `main`**, sauf demande explicite de Frank d'une branche (même si la session impose une branche `claude/…` : y pousser aussi, mais `main` est la cible) (Frank, 03/10/2026).
- Calver AUSSI pour les composants de la bibliothèque publique (`kablix_components/_sources.json`) : jamais de semver `1.2.0`. Après bump d'un composant : `node scripts/build-kompix.mjs` puis `node scripts/build-components-index.mjs`.
- Chaque lot : todo.md (✅/⏳/🔧, numéro de version AU-DESSUS de ses items) + **CHANGELOG complété** + bump du `buildNumber` + build + commit + push.
- **CHANGELOG rempli au fil de l'eau** (règle globale, 12/09/2026) : les entrées du lot vont sous le numéro de la PROCHAINE publication, avec `prochaine publication` à la place de la date — section ouverte : `## 2026.11.6 (prochaine publication)`. « On prépare la publication » = ce numéro est gardé et la date du jour remplace la mention. Toujours en **français**, côté utilisateur, en trois parties (Nouveauté / Modification / Correction). **Dans chaque partie, les entrées sont regroupées PAR THÈME** (intertitres en gras : Piles et batteries, Traceur, Analyseur logique…), sans repère de lot, de build ni de date par entrée — jamais empilées lot par lot ; à réorganiser ainsi à chaque ajout et à la préparation de la publication (rappel de Frank, 03/10/2026).
- **Une section datée du CHANGELOG = une version PUBLIÉE.** Ne jamais y ajouter d'entrée, ne jamais la rouvrir. Doute sur ce qui est en ligne → vérifier (historique git, Marketplace) ou demander à Frank.
- `.vsix` : **à chaque fois que je rends la main après une modification de code**, `npm run package` puis `code --install-extension kablix-<version>.<buildNumber>.vsix --force` (règle globale, Frank, 29/10/2026). Lot sans code (roadmap, todo, doc seule) : pas de `.vsix` (Frank, 21/11/2026).
