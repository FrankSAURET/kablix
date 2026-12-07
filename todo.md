# À faire — piste mécatronique (Kablix + Kompix Editor)

Todo **unique** des deux projets, qui avancent ensemble (fusion du 06/12/2026). Recette commune : [Recette mécatronique.md](Recette%20mécatronique.md) (parties A et B pour la piste, partie K pour l'éditeur Kompix Editor).

- **Kablix** : branche `mecatronique`, dossier `C:\- VS Code\Extensions\Kablix-mecatronique`, numéros `2026.11.5.N`.
- **Kompix Editor** : dépôt à part `C:\- VS Code\Extensions\Kablix\kompix_editor` (branche `main`), numéros `2026.10.0.N`. Une session Kompix Editor tient CE fichier (pas de `todo.md` chez elle) : sa partie « Kompix Editor » ci-dessous, et son lot dans le journal, titre `# v2026.10.0.N (Kompix Editor) — …`, enregistré et envoyé dans le dépôt Kablix (branche `mecatronique`).
- Les renvois « point N du `todo.md` de Kompix Editor » désignent le point N de la partie « Kompix Editor » ci-dessous (numéros gardés).
- Journal : un seul, les lots des deux projets mêlés, le plus récent en haut. Avant la fusion, chaque projet avait le sien : le journal Kompix Editor (v2026.10.0.2 à .77) suit celui de Kablix.

## Kablix

1. ✅ **Retouches de Frank sur le cube de la vue 3D** (04/12) : fait en v437 (lot Kompix Editor `v2026.10.0.63` recopié, voir la section v437). ⏳ **Essai F5 par Frank** (Kompix Editor ET Kablix) ; écarts restants à FreeCAD : point 374 du `todo.md` de Kompix Editor.
   1. ✅ « rouler dans le sens horaire » doit devenir « tourner dans le sens horaire » et pareil dans l'autre sens.
   2. ✅ Pas de menu avec les vues dans le coin, juste un bouton recadrer (symbole cible).
   3. ✅ Le cube doit être identique au cube de FreeCAD (octogone dans les coins et pan coupé sur les arêtes).
   4. ✅ Les flèches de rotation doivent tourner de 90° (vers la gauche pour antihoraire et vers la droite pour horaire) : pas de 90° gardé, pointes à gauche / à droite. ⏳ Si c'était autre chose : le dire.
   5. ✅ Le cube central doit occuper plus de place.
   6. ✅ Pour résumer, le dessin doit être exactement celui de FreeCAD.
2. ✅ **PRIORITÉ 1 (ordre de Frank, 02/12) : cube de navigation façon FreeCAD, deux lots, AVANT la recette et avant toute suite de D9.** Détail : l'item « Orientation rapide de la vue 3D » du point 2. ⏳ **Recette F5 par Frank** (Kompix Editor ET Kablix) et trois choix faits sans lui, côté Kompix Editor (points 339-340 de son todo) : pas de 90° des flèches courbes, rotation à la souris autour du nouveau haut après un roulis.
   1. ✅ **Kompix Editor** : lot `v2026.10.0.59` livré et relu en v421 (voir la section v421).
   2. ✅ **Kablix** : fait en v421 — recopie de `navcube.ts` en `src/webview/mecanique/navcube.mts` (banc de dérive comme `cinematique.mts`), branchée dans la vue 3D (`src/webview/vue3d.mts` — et non `mecanique/vue3d.mts`), banc `verify:vue3d` + `verify:souris` à vraie souris (contre-épreuve `git stash`), CHANGELOG, fiche [docs/fr/3D-view.md](docs/fr/3D-view.md).
3. ⬜ **Recette mécatronique — PRIORITÉ 2, juste après le point 0** (ordre de Frank, 02/12). Nouvelles remarques de Frank du 02/12 dans [Recette mécatronique.md](Recette%20mécatronique.md), parties A3 à A7 (❌ A4.1 panneau non flottant, A4.5 paquet retiré mais pièce encore là, A4.6 vue restée ouverte au changement de projet, A5.1 aimant qui ne suit pas le palonnier en 3D, A7.2 robot STEP : programme faux, rien en 3D ; ❓ A3.3 Ctrl+Z inactif, A3.4 « champs inconnus », A5.3 « encart du bas », A6.1 zone grise, A7.1 image `.webp` de l'attendu demandée ; question en tête de recette : saisie simple des symboles ✅❌❓). À traiter défaut par défaut après les points ci-dessous. **Défauts relevés par Frank le 29/11 : À TRAITER avant toute suite de D9** (cases remplies dans [Recette mécatronique.md](Recette%20mécatronique.md), parties 0, A1 et début de A2 ; le reste n'est pas encore déroulé). Un lot par défaut, banc à vraie souris pour les gestes (`verify:souris`, contre-épreuve `git stash`). Après correction : remettre la case de la recette à ⬜ avec « corrigé vN, à revérifier » (ne jamais cocher ✅ à la place de Frank).
   1. ✅ **A1.7 — l'aimant ne suit pas le palonnier** : corrigé en v388 (voir la section v388), **validé par Frank le 04/12**. ⏳ A2.3/A2.4 à revérifier par Frank.
   2. ✅ **A2.1 ❌ — `hall-uno`** : traité en v389 (voir la section v389). Au banc, le fichier d'origine marche ; celui enregistré par Frank porte un aimant `A1` qui masque l'aimant de démonstration. Doublons de la palette corrigés. ⏳ **À revérifier par Frank** (A2.1 réécrite : supprimer `A1` d'abord) ; s'il voit encore un défaut : qu'il dise lequel.
   3. ✅ **A1.2 — placement libre de l'aimant** : fait en v390 (aimant au pixel, Alt = sans contrainte ; voir la section v390). ⏳ **À revérifier par Frank** (A1.2 réécrite).
   4. ✅ **A1.4 — ordre d'affichage** : corrigé en v391 (aimant à z=4 et en fin de DOM ; voir la section v391). ⏳ **À revérifier par Frank** (A1.4).
   5. ✅ **A1.12 ❓ — renommer le servo** : Frank a répondu **oui** (recette, 02/12) ; champ « Repère » de l'inspecteur fait en v438 (voir la section v438). ⏳ **À vérifier par Frank** (A1.12 réécrite).
   6. ✅ **A1.6** — validé par Frank (case ✅ dans la recette) une fois A1.7 corrigé.
   7. ✅ **A4.1 ❌ — panneau 3D non flottant** : corrigé en v422 (déplaçable par le titre, redimensionnable par le coin ; voir la section v422). ⏳ **À revérifier par Frank** (A4.1, A4.3).
   8. ✅ **A4.5 ❌ — paquet de la roue retiré, pièce encore dans la vue 3D** : pas un défaut de Kablix, la roue avait été retirée du dossier source de Kompix Editor et non de la bibliothèque ; étape réécrite en v423 (voir la section v423). ⏳ **À refaire par Frank** (A4.5).
   9. ✅ **A4.6 ❌ — vue 3D restée ouverte au changement de projet** : pas un défaut, chaque projet s'ouvre dans son propre onglet avec sa vue ; étape réécrite en v424 (voir la section v424). ⏳ **À refaire par Frank** (A4.6) ; si l'onglet du NOUVEAU projet montre la vue ouverte sans clic, c'est un vrai défaut.
   10. ✅ **A5.1 ❌ — bras servo + aimant : l'aimant ne suit pas le palonnier en 3D** : corrigé en v425 (palonnier qui tourne, aimant reposé sur le bras ; voir la section v425). ⏳ **Frank** : abandonner sa copie modifiée de `bras-servo-aimant.projix` puis `node scripts/_exemples-meca.mjs bras-servo-aimant` (non fait par le lot : fichier modifié avant lui), puis revérifier A5.1.
   11. ✅ **A7.2 ❌ — robot STEP : programme faux, rien en 3D** : programme corrigé en v426 (balayage continu ; rien en 3D = voulu, un STEP n'a pas de liaison ; voir la section v426). ⏳ **À revérifier par Frank** (A7.2 réécrite : régler U3 à 20 mm pour voir « AIMANT »).
   12. ✅ **❓ répondus dans la recette** en v427 (voir la section v427) : A3.3, A3.4, A5.3, A6.1, A7.1, saisie des symboles. ⏳ **Frank** : relire les réponses, refaire A3.4 et juger A7.1.
   13. ✅ (corrigé en v428, voir la section v428) **Défaut latent relevé en v423** : un composant de bibliothèque réenregistré depuis l'atelier (créateur de composants, `saveCustomPartsAsKompix` → `createKompixBufferFromPartData` dans `src/kompixLibrary.ts`) repart sans `model3d.json`, `shape.mjs` ni maillages : seuls manifeste, `schema.svg`, `behavior.mjs` et `help/` sont recopiés. Un paquet méca retouché perdrait donc son volume 3D. Recopier du paquet installé tout fichier que la webview ne régénère pas (comme `help/`), banc à l'appui.
   14. ✅ **Image `.webp` de l'attendu (demande de Frank, A7.1)** : fait en v429 — outil `scripts/_capture-vue3d.mjs`, images A4.1, A5.1 (servo à 90°), A7.1 dans `docs/img/recette/`, liées dans la colonne Attendu de la recette (voir la section v429). ⏳ **Frank** : juger A7.1 avec l'image.
   15. ✅ **Pièce méca qui suit son porteur hors simulation + catégorie Mécanique** (demande de Frank, 04/12) : fait en v436 (voir la section v436). ⏳ **À vérifier par Frank** : A1.13 et A1.14 de la recette.
   16. ✅ **A5.1 (recette du 04/12) — rotation 3D trop instantanée** : corrigé en v439, le palonnier 3D suit la vitesse du servo de la feuille (voir la section v439). ⏳ **À revérifier par Frank** ; la case A5.1 de la recette n'a pas été retouchée (fichier modifié par Frank, non enregistré au moment du lot) : la remettre à ⬜ « corrigé v439 » au prochain lot qui touche la recette.
   17. ✅ **A5.1, suite** — recopie faite en v444 (axe `inverse`, palonnier dans le sens de la feuille, pièce `hall:Capt1` au générateur, image A5.1 refaite ; voir la section v444). ⏳ **Frank** : abandonner sa copie de `bras-servo-aimant.projix`, lancer `node scripts/_exemples-meca.mjs bras-servo-aimant`, revérifier A5.1 (case de la recette non retouchée). Historique : position du servo différente entre la feuille et la 3D ; capteur à effet Hall absent de la 3D (le montage de l'exemple n'a pas de pièce `hall:`). L'exemple `bras-servo-aimant.projix` est modifié chez Frank (non enregistré) : à régénérer par `scripts/_exemples-meca.mjs` une fois sa copie abandonnée. Examiné en v443 (voir la section v443) : repos et sens du palonnier diffèrent ; ⏳ **consigne Kompix Editor déposée** (`nuit/a-lancer/kompix_editor.md` : axe `inverse`, palonnier vers +Y), puis lot Kablix de recopie (point 5 de v443).
   18. ✅ **A5.3 et A7.2 — aucun encart** pendant la simulation (Frank, 04/12) : corrigé en v440, l'encart reste affiché en simulation (« aucun défaut » quand tout va bien ; voir la section v440). ⏳ **À revérifier par Frank** ; cases A5.3/A7.2 de la recette non retouchées (fichier modifié par Frank) : les remettre à ⬜ « corrigé v440 » au prochain lot qui touche la recette.
   19. ✅ **A7.3 et A8.1 — robot STEP** : traité en v445 — pièces colorées (le STEP n'en porte aucune, d'où le « truc gris »), explication du Hall fixe à 17 mm dans la fiche 3D, image A7.1 refaite (voir la section v445). ⏳ **Frank** : abandonner sa copie de `robot-step.projix` puis `node scripts/_exemple-step.mjs` ; dire s'il veut une liaison ajoutée au démonstrateur (l'aimant du STEP est posé sur le châssis, pas sur le palonnier : le faire bouger serait une invention) ; cases A7.1/A7.3/A8.1 de la recette non retouchées (fichier modifié chez lui).
   20. ✅ **A8.2** : démonstrateur HC-SR04 3D fait en v442, `docs/exemples/mecanique/radar-ultrason/` (voir la section v442). ⏳ **À essayer par Frank** ; case A8.2 de la recette à réécrire au prochain lot qui la touche.
   21. ✅ **A4.5** : retirer `roue.kompix` marche, mais le RENOMMER ne la fait pas disparaître de la vue 3D (Frank, 04/12) : examiné en v441, pas un défaut — un paquet est reconnu par le type de son manifeste, pas par le nom du fichier (voir la section v441). ⏳ **Frank** : la case A4.5 de la recette n'a pas été retouchée (fichier modifié chez lui) ; y écrire la réponse au prochain lot qui touche la recette.
4. transformer kompix editor en créateur de projet info meca (typiquement robotique) en 3D. 
   - des composants existants (carte et composants electronique, moteur, servo, roue, engrenage, aimants...)
   - Construction de modèles découpé laser, imprimé en  3D et assemblage
   - import de modeles assemblés (solidworks, freecad ...)
   - une dénomination standard des éléments permet de leur attribuer un rôle de simulation
   - Une fois le systeme monté, il doit être simulable dans kablix
   - ✅ Décisions de Frank (20/11, [roadmap.md](roadmap.md#11-créateur-de-projets-mécatroniques-3d)) : système monté dans le `.projix` ; cinématique seule au départ ; three.js dans Kablix ; nommage `rôle:repère` ; STEP par OpenCascade WASM téléchargé à la demande ; Kompix Editor reste un outil à part (un composant créé s'utilise dans Kablix sans lui ; il doit aussi créer des composants 3D purement électroniques, sans rôle mécanique : le type de composant actuel, mais en 3D). **Tout ce qui touche Kablix se fait sur la branche `mecatronique`** (dossier de travail `C:\- VS Code\Extensions\Kablix-mecatronique`), jamais sur `main`.
   - ✅ **D0** — piste 7 (servo + aimant + Hall : lien de montage, suivi de l'angle simulé, champ binaire), en 2D dans Kablix, branche `mecatronique` (v328). ⏳ **À valider par Frank** (composant Béta) ; suites en ⏳ dans la section v328.
   - ✅ **D1, partie Kablix** — document système `system.json` (+ `system/`) dans le `.projix` : lu, contrôlé contre les repères du schéma, regravé à l'identique (v329). Format : [docs/systeme_specification.md](docs/systeme_specification.md).
   - ✅ **D1, partie Kompix Editor** — `packages/kompix-core/src/system.ts` (lecture tolérante, regravure, `.projix` réécrit sans toucher aux autres entrées), Kompix Editor `v2026.10.0.14` relu et envoyé (v331). Ses ⏳ (commande d'export, `systemFromAssembly`) attendent Frank, dans son `todo.md`.
   - ✅ **D2** — solveur cinématique en arbre `kompix-core/src/kinematics.ts`, Kompix Editor `v2026.10.0.15` relu (97/97 rejoué), écarts au contrat reportés dans [systeme_specification.md](docs/systeme_specification.md) (v332). Animation dans sa visionneuse : ⏳ sur demande de Frank (point 30 de son `todo.md`).
   - ✅ **D5** — convention de nommage `rôle:repère` : contrat (v337), kompix-core `roles.ts` (Kompix Editor `v2026.10.0.16`, relu, 116/116 rejoué), contrôles avec schéma dans `src/systeme.ts` de Kablix (v338). Affichage du rôle dans la vue 3D : avec D6.
   - ✅ **D3** — bibliothèque mécanique de départ (sept paquets 3D Béta), projet **Kompix Editor** : consigne (v339), lot `v2026.10.0.17` relu (126/126 rejoué), écarts reportés dans [systeme_specification.md](docs/systeme_specification.md) (v340). ⏳ Validation des sept composants et de leurs dimensions par Frank.
   - ✅ **D4** — fabrication : export SVG/DXF des pièces extrudées, export STL, import `.scad`, projet **Kompix Editor** : consigne (v341), lot `v2026.10.0.18` relu (136/136 et 37/38 rejoués), reporté dans [systeme_specification.md](docs/systeme_specification.md) (v342). ⏳ Convention de trait laser et recette F5 par Frank (points 40-41 du `todo.md` de Kompix Editor).
   - ✅ **D6** — vue 3D de simulation dans Kablix (three.js), pilotée par servo, moteur DC et le solveur de D2 ; affichage du rôle. Découpé le 23/11 (v343) en cinq lots, tous Kablix, branche `mecatronique` :
     1. ✅ **D6a** — solveur cinématique porté dans la webview : `src/webview/mecanique/cinematique.mts`, copie à l'identique de `kinematics.ts` de kompix-core (imports exceptés, socle `socle.mts`) ; banc `verify:cinematique` (dérive de la copie, 16 tests de kompix-core rejoués, exemple du format lu par `lireSysteme`) (v343).
     2. ✅ **D6b** — volume et axes nommés de chaque pièce : `src/systemeVolumes.ts` (extension : paquets `.kompix`, `shape.mjs` en `node:vm`, maillages de `system/`), `src/webview/mecanique/volumes.mts` (paquet > élément intégré, miroir, `montageCinematique`), banc `verify:volumes` sur le robot deux roues (v344). ⏳ Convention du miroir (plan X = 0 de la pièce) à confirmer par Frank.  
       2b. ✅ **D6b′ — défaut du solveur** — voie de la conduite différentielle = écart des roues (147 mm) et non des points d'axe du châssis (90 mm) : corrigé dans kompix-core (Kompix Editor `v2026.10.0.19`, consigne v345), relu et recopié dans `cinematique.mts`, `verify:volumes` contrôle le virage (v346).
     3. ✅ **D6c** — vue 3D fixe : three.js 0.186.1 dans `dist/vue3d.js` chargé au premier clic ; bouton « 3D » de la barre (projet avec `system.json`), panneau flottant, caméra orbitale, bulle au survol (rôle, repère, défauts), pièces en défaut en rouge ; banc `verify:vue3d` (dérive des copies, scène sous Node, Chrome à vraie souris) (v347). ⏳ Textes ES/ZH avant publication.
     4. ✅ **D6d** — pilotage pendant la simulation : `src/webview/mecanique/pilotage.mts` (rôles `servo`/`moteur`/`roue` → pivots, vitesse intégrée, `rollStep`), branché dans `renderTick` de `sim.mts`, encart des butées et problèmes, retour à la pose à l'arrêt ; banc `verify:vue3d` 50/50 (v348). ⏳ Régime nominal 200 tr/min à confirmer par Frank.
     5. ✅ **D6e** — démonstrateurs et aide : `docs/exemples/mecanique/` (bras servo + aimant, robot deux roues, fabriqués par `scripts/_exemples-meca.mjs`), banc `verify:exemples-meca`, fiche [docs/fr/3D-view.md](docs/fr/3D-view.md), CHANGELOG (v349). ⏳ Où les utilisateurs trouvent les paquets mécaniques (dépôt officiel ?) : décision de Frank.
     - ℹ️ Pourquoi une copie du solveur : Kompix Editor est un dépôt séparé, Kablix n'en dépend pas (même choix que `controlerRoles` pour D5). Corriger dans kompix-core puis recopier ; le banc tombe si la copie dérive.
   - ⬜ **D7** — capteurs dans la scène 3D. Découpé le 24/11 (v350) en trois lots :
     1. ✅ **D7a** — capteur à effet Hall : `src/webview/mecanique/capteurs.mts` (écart des boîtes monde `hall:`/`aimant:`), lu par `vue3d.mts` à chaque image, comparé au seuil `trigger` du capteur dans `sim.mts` ; banc `verify:vue3d` 60/60 (v350). ⏳ Règle de l'écart des boîtes et paquet 3D `hall` absent de la bibliothèque : voir v350.
     2. ✅ **D7b** — HC-SR04 : lancer de rayon depuis la pièce jusqu'au premier obstacle de la scène → distance lue par le moteur ultrason. Deux temps :
        - ✅ **D7b-1, partie Kompix Editor** — consigne (v351), lot Kompix Editor `v2026.10.0.20` exécuté par le lanceur, relu (145/145 rejoué) en v352.
        - ✅ **D7b-2, partie Kablix** — rôle `ultrason` dans `src/systeme.ts`, rayon dans `capteurs.mts` + `vue3d.mts`, distance posée sur le curseur du HC-SR04 dans `sim.mts` ; banc `verify:vue3d` 77/77 (v352). ⏳ Choix faits sans Frank : voir v352.
     3. ⏳ **D7c** — fin de course (contact) : **aucun composant fin de course dans Kablix** ; sa simulation (et s'il faut un nouveau composant ou un bouton-poussoir) est à préciser par Frank. **Oui il faut l'ensemble en 2d et 3d**.
   - ✅ **D8** — import STEP (OpenCascade WASM téléchargé à la demande), arbre d'assemblage et noms → convention D5. Découpé le 24/11 (v353) en trois lots :
     1. ✅ **D8a, partie Kompix Editor** — module pur `kompix-core/src/step.ts` (sortie de `occt-import-js` → `SystemDoc` + STL sous `system/meshes/`, noms passés par `parseRole`), fixture STEP fabriquée par FreeCAD, `occt-import-js` en dépendance de développement seulement. Consigne (v353), lot Kompix Editor `v2026.10.0.21` relu (159/159 rejoué), règles reportées dans [systeme_specification.md](docs/systeme_specification.md) (v354).
     2. ✅ **D8b, partie Kompix Editor** — téléchargement du WASM à la demande (version épinglée, SHA-256, cache), commande « Importer un assemblage STEP… » qui écrit `system.json` + `system/` dans un `.projix`. Consigne (v354), lot Kompix Editor `v2026.10.0.22` relu (159/159 et 52/53 rejoués) en v355.
     3. ✅ **D8c, partie Kablix** — démonstrateur `docs/exemples/mecanique/robot-step/`, pièces `fichier` non recentrées (défaut corrigé), `extra.couleur` lue ; bancs `verify:vue3d` 85/85, `verify:exemples-meca` 34/34 (v355).
   - ⬜ **D9** — composants électroniques en 3D (décision 7 de Frank ; lot C6 du `roadmap.md` de Kompix Editor), projet **Kompix Editor**, un composant par lot :
     1. ✅ **D9a** — anneau de LED (`led-ring.kompix`, Béta) : consigne (v356), lot Kompix Editor `v2026.10.0.23` relu (159/159 et 57/58 rejoués) en v358. ⏳ Validation, cotes et nombre de LED réglable : Frank (points 58-59 du `todo.md` de Kompix Editor).
     2. ✅ **D9b** — matrice NeoPixel 8 × 8 (`neopixel-matrix.kompix`, Béta) + essai des LED d'un dessin à LED en groupes (`g.pixel`) : consigne (v358), lot Kompix Editor `v2026.10.0.24` relu (159/159 et 64/65 rejoués) en v359. ⏳ Validation, cotes, taille réglable et serpentin : Frank (points 62-63 du `todo.md` de Kompix Editor).
     3. ✅ **D9c** — afficheur 7 segments 1, 2 ou 4 chiffres (`7seg.kompix`, Béta, forme calculée `shape.mjs` + modèle nommé `7segment`) : consigne (v359), lot Kompix Editor `v2026.10.0.25` relu (161/161 et 69/70 rejoués) en v360. ⏳ Validation, cotes, N chiffres quelconque, essai des segments : Frank (points 66-68 du `todo.md` de Kompix Editor).
     4. ✅ **D9d** — afficheur LCD texte 16 × 2 / 20 × 4, I²C / parallèle (`lcd.kompix`, Béta, forme calculée + modèle nommé `lcd`) : consigne (v360), lot Kompix Editor `v2026.10.0.26` relu (163/163 et 74/75 rejoués) en v361. ⏳ Validation, cotes, bord des broches parallèles, texte dans le volume : Frank (points 71-72 du `todo.md` de Kompix Editor).
     5. ✅ **D9e** — barre de 10 LED (`led-bar.kompix`, Béta, forme calculée + modèle nommé `led-bar`) : consigne (v361), lot Kompix Editor `v2026.10.0.27` relu (167/167 et 79/80 rejoués) en v362. ⏳ Validation, cotes, repli de couleur, palette `BCYR` : Frank (points 75-76 du `todo.md` de Kompix Editor).
     6. ✅ **D9f** — écran OLED SSD1306 128 × 64, I²C / SPI (`oled-ssd1306.kompix`, Béta, forme calculée + modèle nommé `ssd1306`) : consigne (v362), lot Kompix Editor `v2026.10.0.28` relu (170/170 et 84/85 rejoués) en v363. ⏳ Validation, cotes (module du commerce plus petit), image dans le volume : Frank (points 79-80 du `todo.md` de Kompix Editor).
     7. ✅ **D9g** — écran TFT ILI9341 240 × 320, SPI (`ili9341.kompix`, Béta, volume fixe + modèle nommé `ili9341`) : consigne (v363), lot Kompix Editor `v2026.10.0.29` relu (172/172 et 89/90 rejoués) en v364. ⏳ Validation, cotes, image dans le volume : Frank (points 83-84 du `todo.md` de Kompix Editor).
     8. ✅ **D9h** — LED NeoPixel seule, WS2812 5050 (`neopixel.kompix`, Béta, volume fixe, `sim` `led-chain` à 1 LED) : consigne (v364), lot Kompix Editor `v2026.10.0.30` relu (172/172 et 96/97 rejoués) en v365. ⏳ Validation, cotes, forme marquée `pixel`, module ou LED 5 mm : Frank (points 87-89 du `todo.md` de Kompix Editor).
     9. ✅ **D9i** — capteurs DHT22 et DHT11 (`dht22.kompix`, `dht11.kompix`, Béta, volume fixe, nouveau modèle nommé `dht`) : consigne (v365), lot Kompix Editor `v2026.10.0.31` relu (174/174 et 106/107 rejoués) en v366. ⏳ Validation, cotes, deux paquets, face ajourée : Frank (points 92-93 du `todo.md` de Kompix Editor).
     10. ✅ **D9j** — détecteur de mouvement PIR (`pir.kompix`, Béta, volume fixe, nouveau modèle nommé `pir`) : consigne (v366), lot Kompix Editor `v2026.10.0.32` relu (176/176 et 111/112 rejoués) en v367. ⏳ Validation, cotes, dôme en disques, potentiomètres absents : Frank (points 96-97 du `todo.md` de Kompix Editor).
     11. ✅ **D9k** — capteur de flamme (`flame.kompix`, Béta, volume fixe + propriété `sensitivity`, nouveau modèle nommé générique `ao-do-sensor`) : consigne (v367), lot Kompix Editor `v2026.10.0.33` relu (179/179 et 116/117 rejoués) en v368. ⏳ Validation, cotes, CMS, traitement du `pinScale` : Frank (points 100-102 du `todo.md` de Kompix Editor).
     12. ✅ **D9l** — capteur de gaz MQ (`gas-sensor.kompix`, Béta, volume fixe + `sensitivity`, réemploi du modèle `ao-do-sensor`) : consigne (v368), lot Kompix Editor `v2026.10.0.34` relu (179/179 et 121/122 rejoués) en v369. ⏳ Validation, cotes, hauteur du MQ, potentiomètre absent, LED CMS : Frank (points 106-109 du `todo.md` de Kompix Editor).
     13. ✅ **D9m** — capteur de son (`sound.kompix`, Béta, volume fixe + `sensitivity`, réemploi du modèle `ao-do-sensor`) : consigne (v369), lot Kompix Editor `v2026.10.0.35` relu (179/179 et 126/127 rejoués) en v370. ⏳ Validation, cotes, place du micro, hauteurs, CMS : Frank (points 112-115 du `todo.md` de Kompix Editor).
     14. ✅ **D9n** — capteur de lumière (`photoresistor.kompix`, Béta, volume fixe + `sensitivity`, réemploi du modèle `ao-do-sensor` avec pattes `AO`/`DO`) : consigne (v371), lot Kompix Editor `v2026.10.0.36` relu (179/179 et 131/132 rejoués) en v372. ⏳ Validation, cotes, pose de la photorésistance, hauteurs, CMS : Frank (points 118-121 du `todo.md` de Kompix Editor). Famille `ao-do-sensor` complète.
     15. ✅ **D9o** — capteur de température NTC (`ntc-temp.kompix`, Béta, volume fixe, sans propriété, nouveau modèle nommé `ntc-temp`) : consigne (v373), lot Kompix Editor `v2026.10.0.37` relu (182/182 et 136/137 rejoués) en v374. ⏳ Validation, cotes, pose de la perle, pattes droites, CMS, choix de `ntc-temp` sans Frank : points 124-128 du `todo.md` de Kompix Editor.
     16. ✅ **D9p** — capteur de pouls (`heartbeat.kompix`, Béta, volume fixe, sans propriété, nouveau modèle nommé `heartbeat`) : consigne (v375), lot Kompix Editor `v2026.10.0.38` relu (185/185 et 141/142 rejoués) en v376 ; modèles `ntc-temp` et `heartbeat` reportés dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, pose de la LED, nature de l'élément sud, CMS : points 131-134 du `todo.md` de Kompix Editor.
     17. ✅ **D9q** — capteur d'inclinaison (`tilt.kompix`, Béta, volume fixe, sans propriété, nouveau modèle nommé `tilt` actif haut) : consigne (v377), lot Kompix Editor `v2026.10.0.39` relu (187/187 et 146/147 rejoués) en v378 ; modèle `tilt` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, prisme, petits trous non percés, CMS : points 138-141 du `todo.md` de Kompix Editor.
     18. ✅ **D9r** — relais OMRON G5V (`relais.kompix`, Béta, forme calculée pour l'inscription « &lt;volts>VDC », propriété `voltage`, nouveau modèle nommé `relais` : bobine U²/0,2 W, seuil 0,8, diode de roue libre obligatoire, Com.1/Com.2 réunis) : consigne (v379), lot Kompix Editor `v2026.10.0.40` relu (191/191 et 152/153 rejoués) en v380 ; modèle `relais` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, hauteur 9,6, pattes couchées, inscription absente du volume : points 146-149 du `todo.md` de Kompix Editor.
     19. ✅ **D9s** — pilote PWM 16 canaux PCA9685 (`pca9685.kompix`, Béta, volume fixe, six propriétés `bool` `ad0`…`ad5`, 54 pattes, nouveau modèle nommé `pca9685` : adresse par pads, pistes internes portées par le modèle, fenêtre 4,5-5,5 V) : consigne (v381), lot Kompix Editor `v2026.10.0.41` relu (195/195 et 158/159 rejoués) en v383 ; modèle `pca9685` et type `bool` reportés dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, volume simplifié, désaccord case à cocher / `bool`, pistes en `rails` : points 156-165 du `todo.md` de Kompix Editor. Dernier composant avant la recette (ordre de Frank, 28/11).
     20. ✅ **D9t** — clavier matriciel 3 ou 4 colonnes, membrane ou touches dures (`keypad.kompix`, Béta, forme calculée à quatre dessins, nouveau modèle nommé `keypad`) : consigne (v385), lot Kompix Editor `v2026.10.0.42` relu (200/200 et 163/164 rejoués) en v386 ; modèle `keypad` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, état enfoncé non porté, fiche FR sans `hardkeys`, désaccord case / chaîne de `hardkeys` : points 166-173 du `todo.md` de Kompix Editor.
     21. ✅ **D9u** — LED 5 mm (`led.kompix`, Béta, forme calculée `color`, `flip` = miroir de pose, nouveau modèle nommé `led` aux règles de `ledElectrical`, volume aux cotes réelles d'une LED 5 mm), premier composant nu : consigne (v387), lot Kompix Editor `v2026.10.0.43` relu (204/204 et 169/170 rejoués) en v393 ; modèle `led` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, états allumé/grillé non portés, `flip` en miroir de pose : points 174-179 du `todo.md` de Kompix Editor.
     22. ✅ **D9v** — résistance (`resistor.kompix`, Béta, forme calculée sur `value` continue : trois anneaux, trois boîtiers `film`/`rp1`/`rp2`, pose `h`/`v`, nouveau modèle nommé `resistor`) : consigne (v394), lot Kompix Editor `v2026.10.0.44` relu (208/208 et 176/177 rejoués) en v395 ; modèle `resistor` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, `rp2` raccourci à 22 mm, défaut des anneaux à 995 Ω, échauffement/grillage non portés, suffixes SI et défaut de puissance par boîtier : points 180-187 du `todo.md` de Kompix Editor.
     23. ✅ **D9w** — boutons-poussoirs 12 mm et 6 mm (`button.kompix`, `button-6mm.kompix`, Béta, forme calculée sur `color`, nouveau modèle nommé `pushbutton` : paires `1.l`/`1.r` et `2.l`/`2.r` réunies, contact `1.l`↔`2.l` à l'appui, sans rebond) : consigne (v396), lot Kompix Editor `v2026.10.0.45` relu (211/211 et 187/188 rejoués) en v397 ; modèle `pushbutton` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, état enfoncé non porté, vis `#1b1b1`, libellés FR, aide citant `label`/`key` : points 188-195 du `todo.md` de Kompix Editor.
     24. ✅ **D9x** — potentiomètre rotatif (`pot.kompix`, Béta, forme calculée sur `value` continue, axe à méplat qui suit la position, nouveau modèle nommé `potentiometer` : diviseur VCC→SIG→GND) : consigne (v398), lot Kompix Editor `v2026.10.0.46` relu (216/216 et 192/193 rejoués) en v399 ; modèle `potentiometer` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, pattes au pas de 2,54, axe tournant, repères et défauts incohérents de Kablix, suffixes SI : points 196-204 du `todo.md` de Kompix Editor.
     25. ✅ **D9y** — potentiomètre ajustable (`pot-rot2.kompix`, Béta, forme calculée sur `value` (vis) et `ohms` (code EIA imprimé), réemploi du modèle `potentiometer`) : consigne (v400), lot Kompix Editor `v2026.10.0.47` relu (217/217 et 197/198 rejoués) en v401 ; réemploi reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (Bourns 3362), vis tournante, code EIA absent du volume, repères de Kablix, suffixes SI : points 205-213 du `todo.md` de Kompix Editor.
     26. ✅ **D9z** — potentiomètre à glissière (`slide-pot.kompix`, Béta, forme calculée sur `value` (curseur), modèle `potentiometer` étendu d'un champ `invert` : fraction = 1 − value/100) : consigne (v402), lot Kompix Editor `v2026.10.0.48` relu (218/218 et 202/203 rejoués) en v403 ; option `invert` reportée dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (échelle du dessin), manette mobile, `invert` plutôt qu'un modèle à part, incohérences de Kablix, image d'aide ancienne : points 214-225 du `todo.md` de Kompix Editor.
     27. ✅ **D9aa** — buzzer (`buzzer.kompix`, Béta, nouveau modèle nommé `buzzer` : actif si les deux pattes sont à des niveaux différents, sans polarité, 25 mA, 2000 Hz par défaut) : consigne (v404), lot Kompix Editor `v2026.10.0.49` relu (223/223 et 207/208 rejoués) en v405 ; modèle `buzzer` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (Ø 12 × 9), pas réel 7,6 mm hors des pastilles, note et son non portés, aide et couleurs des pattes contraires à la simulation : points 226-235 du `todo.md` de Kompix Editor.
     28. ✅ **D9ab** — LED RVB (`rgb-led.kompix`, Béta, volume fixe + propriété `common`, nouveau modèle nommé `rgb-led` : physique de `led` par canal, cathode/anode commune, PWM inversé en anode, un canal grillé éteint les trois) : consigne (v406), lot Kompix Editor `v2026.10.0.50` relu (233/233 et 212/213 rejoués) en v407 ; modèle `rgb-led` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, pas des pattes (2,54 du dessin ou ≈ 1,27 réel), halo et repères K/A non portés : points 236-245 du `todo.md` de Kompix Editor.
     29. ✅ **D9ac** — interrupteur à glissière (`slide-switch.kompix`, Béta, volume fixe sans propriété, nouveau modèle nommé `slide-switch` : inverseur SPDT idéal, position 0 → `2`↔`1`, 1 → `2`↔`3`, trois sens de câblage de `slideSwitchBindings`) : consigne déposée le 30/11 (sans enregistrement Kablix), lot Kompix Editor `v2026.10.0.51` relu (241/241 et 217/218 rejoués) en v408 ; modèle `slide-switch` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes SS12D00, état basculé non porté, course du curseur de Kablix (`translate(2px)`), pas de test `slide-switch-uno` : points 247-255 du `todo.md` de Kompix Editor.
     30. ✅ **D9ad** — interrupteurs DIP ×8 (`dip-switch.kompix`, Béta, volume fixe sans propriété, nouveau modèle nommé `dip-switch` : huit contacts `na`↔`nb`, lecture seulement côté masse, fermé = bas) : consigne (v409), lot Kompix Editor `v2026.10.0.52` relu (247/247 et 222/223 rejoués) en v410 ; modèle `dip-switch` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, rangées à 12,7, état basculé et textes non portés : points 256-266 du `todo.md` de Kompix Editor.
     31. ✅ **D9ae** — joystick analogique (`joystick.kompix`, Béta, volume fixe sans propriété, nouveau modèle nommé `joystick` : fraction imposée `(y+1)/2` / `(x+1)/2` sans diviseur, x = 1 à gauche, `SEL` actif bas) : consigne (v411), lot Kompix Editor `v2026.10.0.53` relu (257/257 et 227/228 rejoués) en v412 ; modèle `joystick` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes KY-023, fraction sans alimentation, sens X, manette inclinée non portée : points 267-274 du `todo.md` de Kompix Editor.
     32. ✅ **D9af** — ventilateur (`ventilo.kompix`, Béta, volume fixe + propriétés `voltage`/`current`, nouveau modèle nommé `fan` : R = U/I, plafonds 40 mA / 0,5 A / alim, arrêt `starved`, seuil 30 %, PWM, polarité ; hélice en pièce séparée non pilotée) : consigne (v413), lot Kompix Editor `v2026.10.0.54` relu (266/266 et 232/233 rejoués) en v414 ; modèle `fan` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes 40 mm, hélice non pilotée : points 275-283 du `todo.md` de Kompix Editor. ℹ️ « Aide citant `angle` » et « tests `ventilo-pico` absents » : deux faux constats, corrigés en v415.
     33. ✅ **D9ag** — diode (`diode.kompix`, Béta, volume fixe + propriété `vf`, nouveau modèle nommé `diode` : A→K seulement, 0 Ω, chute `vf` (repli 0,6), niveaux orientés, reconnue par la roue libre) : consigne (v415), lot Kompix Editor `v2026.10.0.55` relu (274/274 et 237/238 rejoués) en v416 ; modèle `diode` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (Ø 2,436 × 6,137 contre DO-41 réel Ø 2,7 × 5,2), vue interne non portée : points 288-296 du `todo.md` de Kompix Editor.
     34. ✅ **D9ah** — photodiode (`photodiode.kompix`, Béta, volume fixe de la LED 5 mm + propriétés `eemax`/`ron`/`rdark` + curseur `control`, nouveau modèle nommé générique `photo-device` : R = clamp(ron·eemax/ee, ron, rdark), non polarisé, pont diviseur obligatoire, replis photodiode et phototransistor) : consigne (v417), lot Kompix Editor `v2026.10.0.56` relu (282/282 et 242/243 rejoués) en v418 ; modèle `photo-device` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes de la LED 5 mm, polarité non contrôlée contre l'aide « cathode vers le plus », curseur porté par `control` : points 297-310 du `todo.md` de Kompix Editor.
     35. ✅ **D9ai** — phototransistor (`phototransistor.kompix`, Béta, volume fixe de la LED 5 mm + propriétés `eemax`/`ron`/`rdark` + curseur `control`, réemploi du modèle `photo-device` sans modification, pattes `c`/`e`) : consigne (v419), lot Kompix Editor `v2026.10.0.57` relu (283/283 et 247/248 rejoués) en v420 ; réemploi reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, polarité non contrôlée contre l'aide, 10 kΩ conseillé contre 1 kΩ au banc : points 312-324 du `todo.md` de Kompix Editor.
     36. ✅ **D9aj** — photorésistance (`ldr.kompix`, Béta, volume fixe + propriétés `l0`/`rl0`/`gamma` + curseur `control` 0-1000 lx, nouveau modèle nommé `ldr` : R = clamp(RL0 · (L0/lux)^γ, 1, 1e7), non polarisée, ancien format `r1lx`, aucun contrôle de montage) : lot Kompix Editor `v2026.10.0.58` (pris par le lanceur sans consigne Kablix enregistrée) relu (289/289 et 262/263 rejoués) en v430 ; modèle `ldr` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes GL5528, modèle neuf plutôt que `photo-device` étendu, incohérences de l'aide de Kablix : points 325-334 du `todo.md` de Kompix Editor.
     37. ✅ **D9ak** — thermistance CTN nue (`ntc.kompix`, Béta, volume fixe + propriétés `r25`/`beta`/`tmin`/`tmax` + curseur de température à bornes tirées de `tmin`/`tmax` (nouveau champ `minParam`), nouveau modèle nommé `ntc` : R = max(1, R25 · e^(B·(1/T − 1/298,15))), sans borne haute, non polarisée, aucun contrôle de montage) : consigne (v431), lot Kompix Editor `v2026.10.0.60` relu (295/295 et 267/268 rejoués) en v432 ; modèle `ntc` et champ `minParam` reportés dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (perle Ø 2,5 × 3,5, MF52), `Infinity` au zéro absolu, dessin de 222 ko non allégé, `minParam` non lu par Kablix : points 343-352 du `todo.md` de Kompix Editor.
     38. ✅ **D9al** — thermistance CTP nue (`ptc.kompix`, Béta, jumelle de la CTN : volume fixe + propriétés `r25`/`tc`/`tmin`/`tmax` + curseur `minParam`/`maxParam`, nouveau modèle nommé `ptc` : R = max(1, R25 · (1 + tc/100 · (T − 25))), `tc` > 0 sinon repli 0,79, 1 Ω sous −101,58 °C) : consigne (v433), lot Kompix Editor `v2026.10.0.61` relu (302/302 et 272/273 rejoués) en v434 ; modèle `ptc` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (goutte de la CTN, KTY réelle en TO-92/SOD-80), loi sous −101,58 °C, aide de Kablix inversée, fusible réarmable non simulé : points 353-361 du `todo.md` de Kompix Editor.
     39. ✅ **D9am** — condensateur (`condo-np.kompix`, Béta, un paquet à trois habillages `ctype` film / tantale / chimique, forme calculée avec la valeur inscrite, nouveau modèle nommé `capacitor` : τ = max(Rth, 1 Ω)·C, pas exact, hystérésis 0,6/0,3·Vcc, claquage verrouillé au-dessus de `vmax`, polarité affichée seulement) : consigne (v435), lot Kompix Editor `v2026.10.0.62` relu (313/313 et 298/299 rejoués) en v446 ; modèle `capacitor` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, un paquet plutôt que trois, chutes de diode absentes de `capacitorThevenin`, lien `vmax`/`ctype` de l'inspecteur non porté : points 362-372 du `todo.md` de Kompix Editor.
     40. ⬜ Suivants (C6) : **reprise possible, la recette (point 2) est écrite (v384)** — ordre de Frank (28/11) : D9s, puis la recette, puis la fin des composants. Le reste de la bibliothèque. Proposition de Kompix Editor (point 124 de son `todo.md`, choix de Frank attendu mais non bloquant, comme pour D9a-n) : modules sur carte (tous faits, jusqu'à `keypad`), puis les composants nus : `led` (fait, D9u), puis résistance (faite, D9v), boutons-poussoirs (faits, D9w), potentiomètre (fait, D9x), ajustable `pot-rot2` (fait, D9y), glissière `slide-pot` (faite, D9z), buzzer (fait, D9aa), LED RVB (faite, D9ab), interrupteur à glissière (fait, D9ac), interrupteurs DIP (faits, D9ad), joystick analogique (fait, D9ae), ventilateur (fait, D9af), diode (faite, D9ag), photodiode (faite, D9ah), phototransistor (fait, D9ai), photorésistance `ldr` (faite, D9aj), puis thermistance nue `ntc` (faite, D9ak), puis thermistance CTP `ptc` (faite, D9al : composants nus à deux pattes simples finis), puis condensateur `condo-np` (**D9am**, proposé par Kompix Editor, point 359 de son `todo.md` : consigne écrite en v435, un paquet à trois habillages film/tantale/chimique comme `<kablix-capacitor>`, modèle neuf `capacitor` ; relu en v446), puis transistor `pn2222a` (**D9an**, proposé par Kompix Editor, point 370 de son `todo.md` : boîtier TO-92 partagé, `npn`/`pnp`/`transistor` en habillages du même paquet ou non, tranché dans la consigne : référence figée `pn2222a` seule, volume TO-92 et inscription en module partagé pour `npn`/`pnp`/`transistor` ensuite ; consigne écrite en v447, à relire quand le lanceur l'aura exécutée). Remplacement des éléments intégrés de Kablix par les paquets : sur demande de Frank seulement.
   - ✅ (fait des deux côtés, voir point 0 et v421) **Orientation rapide de la vue 3D dans Kompix Editor, comme FreeCAD** (demande de Frank, 02/12) : cube de navigation dans un coin de la visionneuse, faces nommées (HAUT, AVANT, DROITE…), arêtes et coins cliquables pour les vues intermédiaires (isométriques), flèches autour du cube pour pivoter de 90° (gauche/droite/haut/bas) et flèches courbes pour tourner dans le plan de l'écran, trièdre X/Y/Z coloré, petit bouton de menu (projection orthographique / perspective, vue d'ensemble). Changement de vue animé. Deux lots : **Kompix Editor** (consigne à écrire) **et vue 3D de Kablix** (`vue3d.mts`, branche `mecatronique` ; confirmé par Frank le 02/12). Même comportement des deux côtés ; geste vérifié au banc à vraie souris (`verify:souris`, contre-épreuve `git stash`).
   - ✅ **Ordre fixé par Frank** (roadmap, question 6, réponse vue le 23/11) : D5, puis D1, D2 (faits), puis D3, D4, D6, D7, D8.
   - ℹ️ **Suite de la piste 7** (avant l'ordre de Frank, la nuit prenait les ⏳ faisables sans lui). Suivi du renommage : fait au collage (v333), le seul cas réel. Geste de fixation par glisser : fait (v334). Emplacements de `aimant-uno`/`aimant-pico` mesurés et corrigés (v335). Servo supprimé → aimants détachés (v336). ⏳ **Champ progressif bloqué** (⏳ 15 de v328) : il ne sert qu'à un capteur analogique ou polarisé qui n'existe pas ; sa simulation est à préciser par Frank. Les autres ⏳ de la piste 7 attendent Frank (validation, dessin, essai F5) ou la publication (traductions).
   - ⏳ **Nuit du 21/11 arrêtée (22/11)** : plus aucun lot faisable sans Frank, raison écrite dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-11-21.bloque`. Pour relancer : fixer l'ordre de D3–D8 (question 6 de [roadmap.md](roadmap.md)) ou préciser le capteur du champ progressif.
   - ⏳ **Nuit du 22/11 arrêtée dès le départ** : rien de neuf depuis le 21/11 (question 6 sans réponse, `main` déjà fusionné). Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-11-22.bloque`.
   - ℹ️ Lots enchaînés la nuit par le lanceur `C:\Users\Frank\.claude\nuit\nuit.mjs` (v324). **Règle de Frank (21/11)** : travail de 19 h à 9 h ; PC utilisé → nouvel essai une heure plus tard ; on enchaîne les lots **tant que le plafond hebdo fixé pour la nuit n'est pas atteint** — un point qui attend Frank se note ⏳ et on prend le lot faisable suivant, on ne s'arrête que si plus rien n'est faisable.
   - ℹ️ Nuit du 20/11 perdue : `claude` global (npm) en 2.1.117, refusé par l'API pour Opus 5.5 ; mis à jour en 2.1.330 le 21/11. Un lot en erreur est désormais relancé une fois avant de bloquer la nuit.
   - ℹ️ **Numéros (22/11)** : `main` fusionné dans `mecatronique` ; les lots de la branche, nés en `2026.11.4.325` à `.333` (doublons de `main` en 325-327), sont renumérotés `2026.11.5.328` à `.336` (les messages des enregistrements gardent l'ancien numéro). **Règle** : le `buildNumber` d'un lot = le plus grand des deux branches (`git show main:package.json`) + 1 ; fusionner `main` dans `mecatronique` après chaque publication.
5. ✅ **Recette de test** (Frank, 24/11 ; ordre du 28/11 : D9s, puis la recette, puis la fin des composants) : [Recette mécatronique.md](Recette%20mécatronique.md) écrite (v384), Kablix ET Kompix Editor, une case Résultat par étape. ⏳ **À dérouler par Frank** ; ses ❌/❓ deviennent les lots suivants.

## Kompix Editor

1. ✅ Pointillés le long de l'axe de rotation d'une liaison pivot (ou pivot glissant, hélicoïdale), « Aligner les axes » ; rond bleu à point blanc dans la liste (v2026.10.0.77).
2. ✅ Sphère gardée pour une rotule, « Superposer » sur la rotule d'un autre objet ; rond rouge dans la liste (v2026.10.0.77).
3. ✅ Pointillés d'une liaison linéaire rectiligne, « Superposer » ; trait vert épais dans la liste (v2026.10.0.77).
4. ✅ Liaisons cachées avec leurs pièces, case dans la liste pour les montrer ou les cacher ; visibles par défaut avec une pièce visible (v2026.10.0.77). Recette § K4.9 à K4.14 à faire par Frank.

### Priorité de nuit (Frank, 07/12/2026) — recette puis assemblage, AVANT les composants importés

Ordre de Frank : « mets devant de fixer ce qui pose problème sur la recette mécatronique. L'urgence, c'est de pouvoir assembler des éléments prédessinés : une bibliothèque de composants assemblables avec des contraintes sur les liaisons ou sur les arêtes. » Plan commun : `C:/Users/Frank/.claude/nuit/plan-assemblage.md`. Consignes : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.10.md` à `.14.md`, puis la série `.50` (composants importés) reprend.

1. ✅ Recette B1.6 : paquet `palier` renommé `roulement` (alias de lecture `palier` → `roulement`) — fait en v2026.10.0.84 (Kompix Editor), ⏳ recopie Kablix.
2. ✅ Recette B1.7 : châssis `chassis-2-roues` avec repères justes, 18 axes sur ses vrais trous et ses arêtes, moteur et roue posés à 0,05 mm près — fait en v2026.10.0.84 (Kompix Editor), ⏳ recopie Kablix.
3. ✅ Bibliothèque de composants assemblables : panneau dans l'éditeur, insertion par glisser ou double-clic, pièce qui référence son paquet avec ses axes nommés — fait en v2026.10.0.85 (Kompix Editor) ; ⏳ recette K à reporter, ⏳ recopie Kablix du champ `kompix`, ⏳ export STL des composants.
4. ⬜ Contraintes sur les arêtes (arête sur arête, parallèle avec décalage en mm, face sur face, arête sur face, trou sur trou) et par liaison (deux axes + type de liaison → pièce placée et liaison créée) — consigne `.12`.
5. ⬜ Cartes Arduino Uno, Mega et Pico en 3D : modèle libre importé, sinon carte sommaire à retoucher par Frank ; axes de fixation, insérables depuis la bibliothèque — consigne `.13`.
6. ⬜ Contraintes gardées dans l'ensemble (solveur simple en arbre) et démonstrateur robot type araignée monté uniquement depuis la bibliothèque (servos, carte, plaque de corps, segments de patte paramétriques), 0 collision visée — consigne `.14`. Frank : « valider une construction de robot du type de l'araignée, en partant des éléments assemblés ».
7. ⏳ Recette B1.9 (hall à refaire) : « on verra plus tard pour les allures » (Frank).
8. ℹ️ Recette A5.3, A7.2, A7.3, A8.1 (Kablix) : déjà traités (v2026.11.5.440 et .445), attendent Frank — régénérer `bras-servo-aimant` et `robot-step` après abandon de ses copies, puis revérifier.

### Servo aligné sur la feuille Kablix — livré en v2026.10.0.70 (recette mécatronique A5.1, Frank 04/12/2026) : à recopier dans Kablix

À recopier À L'IDENTIQUE par la session Kablix (branche `mecatronique`, lot suivant ; le banc de dérive compare `cinematique.mts` à `kinematics.ts`) :

1. ✅ `packages/kompix-core/src/model3d.ts` — type `Axis` : champ facultatif `inverse?: true` (direction retournée, −dir).
2. ✅ `packages/kompix-core/src/assemble.ts` — `axisVector(dir, inverse?)` (signe −1 si `inverse`) ; `coaxial` appelle `axisVector(a.dir, a.inverse)` ; `AxisPatch` gagne `inverse?: boolean` ; `setAxis` pose / retire `inverse` et le retire d'un axe sans `dir`.
3. ✅ `packages/kompix-core/src/kinematics.ts` — `axisDir = (a) => axisVector(a.dir ?? 'z', a.inverse)` (seule ligne de calcul changée, plus son commentaire) : pivot horaire autour de `dir`, glissière vers −dir, roue en sens opposé.
4. ✅ `packages/kompix-core/src/validate.ts` — `validateModel3d` : `inverse` présent et ≠ `true` → erreur `model3d.assemblies.<e>.axes.<a>.inverse`.
5. ✅ `packages/kompix-core/src/montage.ts` — `Articulation` gagne `inverse?: true`, recopié par `articulations()` quand l'axe a une `dir` (le choix de famille par `dir` égal reste inchangé : seule la droite compte).
6. ✅ `components/meca/servo.kompix` version `2026.12.0` (fabriqué par `packages/kompix-core/scripts/build-meca.ts`) : `horn` = `{ x: 0, y: 0, z: 30.7, dir: 'z', inverse: true }` ; sous-pièce `palonnier-bras` au repos vers +Y (contour `versY(bras(3.5, 16, 2))`, bras de y = −3,5 à +18, x = ±3,5, trous Ø 1 à y = 8, 11, 14, dessus z = 30,7) ; `palonnier-moyeu`, corps, pattes, bossage inchangés. Rendu vérifié en capture de la visionneuse (vue de dessus : palonnier vers +Y, « horn −z »).
7. ✅ Éditeur (Kablix n'a pas d'équivalent) : `packages/kompix-editor/src/html.ts` (options `−x`, `−y`, `−z` de la liste « Direction ») et `src/webview/main.ts` (lecture/écriture de `inverse`, affichage `−z` dans la liste des axes et la cible de contrainte).
8. ⏳ Côté Kablix (lot de recopie, pas fait ici) : `src/webview/mecanique/cinematique.mts`, `socle.mts`, `modele3d.mts`, palonnier de `vue3d.mts`, démonstrateurs `bras-servo-aimant` et `radar-ultrason` (pose des pièces fixées au bout du palonnier, désormais vers +Y au repos), bancs ; plus la pièce `hall:` absente du montage d'exemple.

### Priorité de nuit (Frank, 06/12/2026) — modèles importés, APRÈS la priorité du 07/12 ci-dessus

Plan commun : `C:/Users/Frank/.claude/nuit/plan-imports.md`. Consignes déposées dans `C:/Users/Frank/.claude/nuit/a-lancer/` (`kompix_editor.1.md` à `.4.md`, puis `.50.md` répétable). Règle de Frank : « on ne fait que les composants du dossier import à l'exclusion de ceux qui sont dans le dossier 0-Réserve » — suite C6 (`npn`/`pnp`) suspendue. Frank va ajouter dans `components/imports/` des composants dessinés par lui : chaque lot composant relit le dossier.

1. ✅ STEP découpé par solide, couleurs gardées (« oui on garde les couleurs », point 8 du lot v2026.10.0.79) : fait en v2026.10.0.80, découpe par couleur (variante choisie, ⏳ à confirmer par Frank).
2. ✅ GLB compressé (meshopt) pour stocker les maillages : couleurs, noms, normales lissées ; GLB rendu au sélecteur d'import. Fait en v2026.10.0.81 (⏳ lecture GLB côté Kablix : lot de recopie).
3. ✅ STEP d'origine archivé compressé (`.stpZ`) dans le paquet, lien pièce → source, retessellation si possible : fait en v2026.10.0.82 (×5,9 sur 19 STEP, FreeCAD le lit, commande « Refaire le maillage depuis le STEP… »).
4. ✅ Création d'axes / points d'ancrage (face, trou, arête) : fait en v2026.10.0.83 (axe porté par sa pièce, champ `piece`). Recette B1.7 : le châssis est absent de `imports/`, donc aucun composant châssis cette nuit.
5. ⬜ Composants du dossier `imports/` (hors `0-Réserve`), un par lot, volume réel importé à la place du volume dessiné :
   1. ⬜ `roue`
   2. ⬜ `engrenage` (BOSL2)
   3. ⬜ `roulement` (paquet `palier` renommé en v2026.10.0.84 ; reste le volume réel importé)
   4. ⬜ `hcsr04`
   5. ⬜ `hall` (recette B1.9)
   6. ⬜ `led-ring`
   7. ⬜ `neopixel-matrix`
   8. ⬜ `neopixel`
   9. ⬜ `led-strip` (paquet modifié chez Frank : ⏳ probable)
   10. ⬜ `7seg`
   11. ⬜ `lcd`
   12. ⬜ `led-bar`
   13. ⬜ `oled-ssd1306`
   14. ⬜ `ili9341`
   15. ⬜ `dht11`
   16. ⬜ `photoresistor` (LDR nue → `ldr.kompix`)
   17. ⬜ `relais` (SANYOU SRD ≠ OMRON G5V du paquet : ⏳ probable)

### Priorité de nuit (Frank, 04/12/2026) — terminée

Consigne : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.4.md` (import de maillage fait en v2026.10.0.65 ; ordre des couleurs, ligne Simulation, note d'éclaté en v2026.10.0.66 ; cible de contrainte, sauvegarde de secours, deux onglets en v2026.10.0.67 ; billes d'axe en v2026.10.0.68 ; partie C en v2026.10.0.69). Priorité de nuit terminée : à Frank de refaire la recette.

1. ✅ Retours de la recette [Recette mécatronique.md](Recette%20mécatronique.md) (partie K) : tous les ❌ corrigés (v2026.10.0.65 à .67), étapes incomprises réécrites et association `.kompix` dans l'Explorateur Windows (v2026.10.0.69). Reste à Frank : revérifier les ⬜ marqués « Corrigé » ou « réécrite ».
2. ✅ Billes rouges d'axe (demande de Frank) : pointillés X/Y/Z et reflets faits en v2026.10.0.68.

### Suite

Ordre de la feuille de route ([roadmap.md](../Kablix/kompix_editor/roadmap.md), « Ordre proposé »). Kablix n'est pas touché tant que Frank ne l'a pas demandé.

1. ⬜ Frank : valider l'araignée et la patte converties (Béta tant qu'il ne l'a pas dit). Rotation en miroir confirmée (recette § K3.7 ✅).
2. ✅ Les 22 collisions de l'araignée montée sont RÉELLES (analyse v2026.10.0.74, détail en recette § K4.8) : servo du tibia posé au plan médian du fémur (1,5 mm), pattes voisines superposées (jusqu'à 3 mm), supports du corps (0,6 mm). **Abandonné** (Frank, 06/12/2026) : le modèle de l'araignée n'est pas corrigé.
3. ✅ « Habillage » renommé « Décor (sans collision) » (v2026.10.0.74, recette § K6.5).
4. ⬜ Frank : valider le ruban de LED converti (`components/led-strip.kompix`, Béta tant qu'il ne l'a pas dit).
5. ⬜ C6 — Conversion du reste en 3D. Anneau de LED fait (C6a, v2026.10.0.23), matrice NeoPixel faite (C6b, v2026.10.0.24), afficheur 7 segments fait (C6c, v2026.10.0.25), afficheur LCD texte fait (C6d, v2026.10.0.26), barre de 10 LED faite (C6e, v2026.10.0.27), écran OLED SSD1306 fait (C6f, v2026.10.0.28), écran TFT ILI9341 fait (C6g, v2026.10.0.29), LED NeoPixel seule faite (C6h, v2026.10.0.30), capteurs DHT22 et DHT11 faits (C6i, v2026.10.0.31), détecteur de mouvement PIR fait (C6j, v2026.10.0.32), capteur de flamme fait (C6k, v2026.10.0.33), capteur de gaz fait (C6l, v2026.10.0.34), capteur de son fait (C6m, v2026.10.0.35), capteur de lumière fait (C6n, v2026.10.0.36 : famille `ao-do-sensor` complète), capteur de température NTC fait (C6o, v2026.10.0.37), capteur de pouls fait (C6p, v2026.10.0.38), capteur d'inclinaison fait (C6q, v2026.10.0.39), relais OMRON G5V fait (C6r, v2026.10.0.40), pilote PWM PCA9685 fait (C6s, v2026.10.0.41), clavier matriciel fait (C6t, v2026.10.0.42), LED 5 mm faite (C6u, v2026.10.0.43 : premier composant nu), résistance faite (C6v, v2026.10.0.44), boutons-poussoirs 12 mm et 6 mm faits (C6w, v2026.10.0.45), potentiomètre rotatif fait (C6x, v2026.10.0.46), potentiomètre ajustable fait (C6y, v2026.10.0.47), potentiomètre à glissière fait (C6z, v2026.10.0.48), buzzer fait (C6aa, v2026.10.0.49), LED RVB faite (C6ab, v2026.10.0.50), interrupteur à glissière fait (C6ac, v2026.10.0.51), interrupteurs DIP ×8 faits (C6ad, v2026.10.0.52), joystick analogique fait (C6ae, v2026.10.0.53), ventilateur fait (C6af, v2026.10.0.54), diode faite (C6ag, v2026.10.0.55), photodiode faite (C6ah, v2026.10.0.56), phototransistor fait (C6ai, v2026.10.0.57), photorésistance faite (C6aj, v2026.10.0.58), thermistance CTN faite (C6ak, v2026.10.0.60), thermistance CTP faite (C6al, v2026.10.0.61 : composants nus à deux pattes simples finis), condensateur fait (C6am, v2026.10.0.62 : trois habillages film / tantale / chimique), transistor PN2222A fait (C6an, v2026.10.0.71 : boîtier TO-92 partagé, modèle `bjt`) ; reste : le reste des composants — suivant proposé : `npn` / `pnp`. ⏳ **Suspendu** (Frank, 06/12/2026) : la nuit ne fait que les composants de `components/imports/` (priorité de nuit ci-dessus).
6. ⏳ B6 — STEP (OpenCascade WASM) : demandé par Frank (piste 11, D8). Conversion faite au lot D8a (v2026.10.0.21, [docs/step.md](../Kablix/kompix_editor/docs/step.md)) ; téléchargement du WASM à la demande et commande d'import faits au lot D8b (v2026.10.0.22) ; démonstrateur côté Kablix = D8c (point 57).
7. ⏳ Maillages : textures perdues (couleur de base des matériaux seulement) ; .gltf à fichiers séparés refusé (utiliser .glb), et `.gltf` hors du sélecteur d'import (seul le `.glb` y est revenu en v2026.10.0.81) ; collision par la boîte englobante, pas par la forme. Toujours vrai après le passage au GLB.
8. ⏳ Maillages : pas encore de suppression de pièce dans l'éditeur ; un import annulé APRÈS un enregistrement laisse son fichier dans le paquet (inutilisé, sans effet) ; la sauvegarde de secours d'un `.model3d.json` n'emporte pas ses maillages non enregistrés.
9. ⏳ Vue Kablix : les pièces maillées n'y paraissent pas (iso3d ne sait que les plaques) ; à traiter côté Kablix, sur demande de Frank.
10. ⏳ Contraintes durables (solveur qui les retient et les rejoue) : pas prévu, les contraintes restent des gestes ponctuels ; à rouvrir si Frank le demande. Voir aussi le solveur cinématique du montage (v2026.10.0.15, [docs/cinematique.md](../Kablix/kompix_editor/docs/cinematique.md)).
11. ⏳ Vue Kablix : iso3d ne tourne pas les pièces (`rot`) ; à traiter côté Kablix, sur demande de Frank.
12. ⏳ Visionneuse : image plaquée (`img`, photo d'une carte) et profils seuls (`profils.mts`) pas encore affichés.
13. ⏳ Traductions EN/ES/ZH de la visionneuse : avant publication (base anglaise et FR faits).
14. ⏳ Étape 1.2 — Kablix utilise `kompix-core` : sur demande de Frank seulement (voir [docs/inventaire-imports.md](../Kablix/kompix_editor/docs/inventaire-imports.md)).
15. ⏳ Défaut des paquets `ds18b20` / `ds18b20-etanche` (`pinRoles` vers des pattes inexistantes) : à corriger dans Kablix, sur demande de Frank.
16. ⏳ Araignée et patte : propriétés et simulation restent celles de Kablix (C1/C3) ; leur dessin 2D est une capture figée du rendu Kablix.
17. ⏳ Hôte de l'éditeur (historique, enregistrement, relecture) testé hors VS Code (`PoseDocument`) ; le passage par VS Code lui-même se vérifie à la main (F5).
18. ⏳ C1 côté Kablix : son inspecteur et son créateur de composants ne lisent pas encore les propriétés typées (`type`, `choices`, `showIf`) ; à faire dans Kablix, sur demande de Frank.
19. ⏳ C2 côté Kablix : son chargeur de paquets ne lance pas encore `shape.mjs` et ne garde pas l'ancre en place ; à faire dans Kablix, sur demande de Frank.
20. ⏳ Bac à sable du script de forme : `node:vm` arrête un script maladroit (boucle, `eval`, `require`), pas un paquet hostile. À durcir (fil d'exécution séparé) avant d'ouvrir des paquets de tiers.
21. ⏳ C3 côté Kablix : ses moteurs gardent leurs propres décodeurs (`ws2812.mts`, `spi-led-strip.mts`) et leurs branchements écrits en dur (`neopixelBindings`, `spiStripBindings`) ; les remplacer par `kompix-core` (`led-chain`, `resolveSim`) se fait dans Kablix, sur demande de Frank.
22. ⏳ C4 côté Kablix : ses éléments (ruban, anneau, matrice) peignent leurs LED eux-mêmes ; un paquet `.kompix` à LED (`.pixel`, pièce `pixel`) s'allumera dans Kablix quand son chargeur appellera `pixelStyle`, sur demande de Frank.
23. ⏳ C5 côté Kablix : copier `led-strip.kompix` dans `kablix_components/`, lancer les `testkablix` ruban (uno/pico/pico2 × WS2812/APA102/WS2801) avant et après, puis retirer `<kablix-led-strip>` ; dépend des points 18, 19, 21, 22. Sur demande de Frank.
24. ⬜ Frank : dérouler la recette à la main [Recette mécatronique.md](Recette%20mécatronique.md) (partie K) (F5) ; elle regroupe aussi les points 1 à 4. Retours de Frank (04/12/2026) en cours de traitement : import de maillage corrigé (v2026.10.0.65), section 6 à dérouler ; § K3.8, 7.1, 7.7, 7.8 corrigés (v2026.10.0.66), à revérifier ; § K3.13, 3.14, 4.5, 4.6 corrigés (v2026.10.0.67), à revérifier — § K3.13 avec l'extension installée, pas en F5 ; § K1.3, 7.10, 9.1, 9.2 réécrites (fichiers fournis dans `recette/`) et § K1.8 (association Windows) ajoutée (v2026.10.0.69), à dérouler.
25. ⏳ Paquet `.vsix` : README d'extension en anglais avant publication.
26. ✅ `kompix-editor.ico` sert d'icône aux `.kompix` associés dans l'Explorateur Windows, comme `.projix` dans Kablix (v2026.10.0.69, sur accord de l'utilisateur seulement) ; Frank : vérifier § K1.8 de `Recette mécatronique.md` (partie K).
27. ⏳ D1 : commande « exporter le montage vers un .projix » dans l'éditeur, sur demande de Frank (le module `system.ts` est prêt).
28. ⏳ D1 : `systemFromAssembly(model, assembly)` (ensemble `model3d.json` → pièces `kompix` posées) non fait : une pièce d'ensemble est une plaque, pas un composant de bibliothèque ; sens à préciser par Frank.
29. ⬜ Frank : `components/led-strip.kompix` modifié hors lot (10 → 12 LED par défaut) fait échouer le test `led-strip.kompix : v2 valide…` (attend 10) ; garder la modification et corriger le test, ou revenir à 10 ?
30. ⏳ D2 : animer les liaisons du montage dans la visionneuse (curseurs par variable, roulage), sur demande de Frank (le module `kinematics.ts` est prêt).
31. ✅ D2 : écarts au contrat reportés dans la spécification de Kablix par la session Kablix (Kablix v2026.11.5.332).
32. ⏳ D5 : `checkRoles` (contrôles sur tout le montage : doublons, type de `source`) pas encore affiché : il attend l'éditeur du document système (point 27) ; l'inspecteur n'affiche que `parseRole`.
33. ✅ D5 : choix à reporter dans la spécification de Kablix par la session Kablix (`role-ref-different` laisse la pièce active sur le repère de `ref` ; type de `source` contrôlé aussi avec schéma ; `:Act1` = `role-inconnu`), liste dans [docs/nommage.md](../Kablix/kompix_editor/docs/nommage.md). Fait côté Kablix (v2026.11.5.338).
34. ⏳ D5 : chaînes de l'inspecteur (« Role: {0} of {1} »…) en EN/ES/ZH avant publication (base anglaise et FR faits).
35. ⬜ Frank : valider les sept composants Béta de `components/meca/` et leurs dimensions (choisies sans lui, d'après les pièces du commerce : voir [docs/bibliotheque.md](../Kablix/kompix_editor/docs/bibliotheque.md)).
36. ✅ D3 : écarts à reporter dans la spécification de Kablix par la session Kablix (fait côté Kablix, v2026.11.5.340) — axe de l'aimant `pose` (pas `horn`), roues en pivot sur le châssis et non sur le moteur, `sim.model` servo/moteur-dc/aimant, types `servo`/`moteur-dc`/`aimant` identiques aux éléments intégrés de Kablix (collision possible dans son chargeur) ; liste dans [docs/bibliotheque.md](../Kablix/kompix_editor/docs/bibliotheque.md).
37. ⏳ D3 : `roue` et `engrenage` sont des formes calculées : pas de volume dans Kablix avant le point 19.
38. ⏳ D3 : aucune fiche d'aide (`help/fr.md`) dans les paquets méca ; le document système ne porte pas les propriétés d'une pièce (diamètre de roue, nombre de dents) : rayon et dents se recopient à la main dans les liaisons.
39. ⏳ D3 : libellés et descriptions des paquets méca en ES/ZH avant publication (EN et FR faits).
40. ⬜ Frank : valider la convention de trait laser (rouge `#ff0000`, 0,1 mm, sans remplissage ; couleur 1 en DXF) selon sa découpeuse et son logiciel (LightBurn ?).
41. ⏳ D4 : recette F5 à ajouter dans `Recette mécatronique.md` (partie K) (modifié hors lot, pas touché) — export laser d'une pièce et d'une planche (SVG puis DXF, ouverts dans Inkscape/LightBurn à la bonne taille), export STL d'une pièce et de l'ensemble (ouverts dans Bambu Studio), import d'un `.scad` (avec et sans OpenSCAD trouvé).
42. ⏳ D4 : ~~pièces maillées absentes du STL de l'ensemble~~ (fait en v2026.10.0.81) ; ~~le `.scad` source n'est pas gardé dans le paquet~~ (gardé sous `sources/` depuis v2026.10.0.82, sans ses `include`) ; la pièce à exporter se choisit dans une liste, pas par la sélection de la visionneuse.
43. ⏳ D4 : chaînes des commandes de fabrication en ES/ZH avant publication (base anglaise et FR faites).
44. ⏳ D6b′ : la session Kablix recopie `kinematics.ts` dans `src/webview/mecanique/cinematique.mts` (imports exceptés), rejoue `verify:cinematique` et `verify:volumes` (rotation sur place du robot deux roues à recaler sur la voie de 147 mm) et coche D6b′ dans le `todo.md` de Kablix-mecatronique.
45. ⬜ Frank : valider les deux paquets Béta `hcsr04` et `hall` de `components/meca/` et leurs dimensions (HC-SR04 : carte 45 × 20 × 1,6, transducteurs Ø 16 × 12 à entraxe 26 ; Hall : TO-92 aplati 4,5 × 3,5 × 1,6), choisies sans lui.
46. ⬜ Frank : confirmer le nom du rôle `ultrason` et la convention du faisceau (axe nommé `faisceau`, point = départ du rayon, rayon dans le sens POSITIF de `dir`, `hcsr04` sans `faisceau` = capteur inerte).
47. ⏳ D7b : la session Kablix recopie le rôle `ultrason` dans `src/systeme.ts` (table `ROLES`, contrôle `role-type`), écrit le lancer de rayon (`capteurs.mts` : axe `faisceau` → premier obstacle → distance en cm au moteur ultrason de `sim.mts`) et coche D7b dans le `todo.md` de Kablix-mecatronique.
48. ⏳ D7b : `sim.model` `hcsr04` et `hall` nouveaux dans kompix-core (pattes de rôle), à reporter dans la spécification de Kablix par la session Kablix ; le brochage réglable du Hall (`vplus`/`gnd`/`s`) n'est pas suivi par `resolveSim` (pattes par défaut V+, GND, S).
49. ⏳ D7b : libellés et descriptions des paquets `hcsr04` et `hall` en ES/ZH avant publication (EN et FR faits).
50. ⬜ Frank : confirmer les règles de conversion STEP de D8a, prises sans lui ([docs/step.md](../Kablix/kompix_editor/docs/step.md)) — une pièce par nœud porteur, rôle sur un sous-assemblage = sous-arborescence fusionnée, maillage à rôle dans un nœud sans rôle = sa propre pièce (ajout : OCCT aplatit les sous-assemblages), id dérivé du nom, pose nulle en coordonnées globales, `recentrer` = centre de la boîte, couleur dans `extra.couleur`.
51. ✅ D8b : téléchargement à la demande du WASM `occt-import-js` 0.0.23 (version épinglée, SHA-256, cache dans le stockage global) et commande « Importer un assemblage STEP… » qui écrit `system.json` + `system/` dans un `.projix` (v2026.10.0.22).
52. ⏳ `package-lock.json` : lignes `occt-import-js` (devDependency de kompix-core, +10 lignes) à enregistrer avec les modifications de Frank (lock déjà modifié hors lot, non enregistré).
53. ⏳ D8a : la session Kablix reporte les règles de conversion dans `docs/systeme_specification.md` de Kablix et écrit la consigne de D8b (D8c ensuite côté Kablix).
54. ⏳ Frank : confirmer les choix de D8b pris sans lui — jsDelivr puis unpkg, empreintes en dur, cache `globalStorage/occt/0.0.23/` (colle rangée en `.cjs`), accord modal avant le téléchargement, `.projix` cible existant seulement, modale « Remplacer » si un montage existe (même illisible), pose sans `recentrer`, problèmes dans le canal de sortie « Kompix », pas de repli sur unpkg quand l'empreinte de jsDelivr est fausse.
55. ⏳ Frank : essai F5 de « Importer un assemblage STEP… » (palette et clic droit sur un `.step`, premier usage avec téléchargement, refus, hors ligne, projet avec montage existant, puis ouverture du `.projix` dans Kablix) ; recette à ajouter dans `Recette mécatronique.md` (partie K) (modifié hors lot, pas touché).
56. ⏳ D8b : chaînes de la commande d'import STEP en ES/ZH avant publication (base anglaise et FR faites).
57. ⏳ D8b : la session Kablix relit le lot, reporte le téléchargement et la commande dans `docs/systeme_specification.md` de Kablix, puis fait D8c (démonstrateur et banc d'un projet issu d'un STEP dans la vue 3D).
58. ⬜ Frank : valider l'anneau de LED converti (`components/led-ring.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (couronne Ø 68 / Ø 52 × 1,6, LED 5050 sur Ø 60, pastilles 2 × 2,5 au dos, au sud).
59. ⬜ Frank : nombre de LED de l'anneau réglable (12, 16, 24… comme les anneaux du commerce) ? Kablix n'en expose pas : le paquet garde 16 LED fixes. Si oui, l'anneau passe en forme calculée (`shape.mjs`).
60. ⏳ C6a côté Kablix : remplacer `<kablix-led-ring>` par `led-ring.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
61. ⏳ C6a : libellé et description du paquet `led-ring` en ES/ZH avant publication (EN et FR faits).
62. ⬜ Frank : valider la matrice NeoPixel convertie (`components/neopixel-matrix.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (carte 65 × 65 × 1,6, LED 5050 au pas de 8, pastilles 2 × 2,5 au dos, bord sud).
63. ⬜ Frank : taille de la matrice réglable (lignes, colonnes) et câblage en serpentin ? Kablix n'en expose pas : le paquet garde 8 × 8 fixes, ligne par ligne comme `sim.mts`. La fiche d'aide de Kablix parle pourtant de « serpentin selon le câblage » (écart de la fiche, copiée telle quelle).
64. ⏳ C6b côté Kablix : remplacer `<kablix-neopixel-matrix>` par `neopixel-matrix.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
65. ⏳ C6b : libellé et description du paquet `neopixel-matrix` en ES/ZH avant publication (EN et FR faits).
66. ⏳ Frank : valider l'afficheur 7 segments converti (`components/7seg.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (0,56″ : boîtier 12,6 par chiffre × 19 × 7,6, segments en relief de 0,2, broches 0,5 × 0,5 × 6 en deux rangées à ± 7,62 au pas de 2,54).
67. ⏳ Frank : nombre de chiffres quelconque (3, 6, 8…) ? Kablix n'a que 1, 2 et 4 (`VARIANTS`) ; le paquet suit, toute autre valeur → 1 chiffre.
68. ⏳ Frank : essai des segments dans l'éditeur (allumer A…G, DP comme l'essai des LED) ? Pas fait : les segments ne sont pas des `pixel`.
69. ⏳ C6c côté Kablix : remplacer `<kablix-7segment>` par `7seg.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
70. ⏳ C6c : libellé, description, propriétés et choix du paquet `7seg` en ES/ZH avant publication (EN et FR faits).
71. ⏳ Frank : valider l'afficheur LCD texte converti (`components/lcd.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (carte 80 × 36 ou 98 × 60 × 1,6, trous Ø 3,2 à 2,5 des bords, cadre 71 × 24 × 7 ou 97 × 40 × 9,5, vitre 64,5 × 16 ou 76 × 25,2, broches 0,64 × 0,64 × 6 au pas de 2,54, module PCF8574 42 × 19 × 1,6 au dos) ; broches parallèles au bord SUD comme le dessin de Kablix, alors que la consigne les voulait au bord haut (modules du commerce) : à trancher.
72. ⏳ Frank : texte affiché dans le volume 3D du LCD (rien aujourd'hui : la vitre est unie ; le dessin 2D garde la zone de caractères pour l'hôte).
73. ⏳ C6d côté Kablix : remplacer `<kablix-lcd1602>` par `lcd.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (le format n'a pas de propriété dérivée : `cols`/`rows` viennent du modèle nommé `lcd`, pas des `attrs`).
74. ⏳ C6d : libellé, description, propriétés et choix du paquet `lcd` en ES/ZH avant publication (EN et FR faits).
75. ⏳ Frank : valider la barre de 10 LED convertie (`components/led-bar.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (DIP-20 type KYX-B10BGYR : boîtier 10,1 × 25,4 × 7,9, segments 6,8 × 1,8 en relief de 0,2 au pas de 2,54, broches 0,5 × 0,5 × 6 en deux rangées à ± 3,81, anodes à l'ouest) ; repli d'une couleur inconnue sur `GYR` (défaut du catalogue) et couleurs unies prises en CSS (`green` = `#008000`, sombre) : à confirmer.
76. ⏳ Frank : palette `BCYR` présente dans `<kablix-led-bar-graph>` mais absente du catalogue de Kablix ; le paquet suit le catalogue (le modèle nommé `led-bar` la connaît). L'ajouter aux choix ?
77. ⏳ C6e côté Kablix : remplacer `<kablix-led-bar-graph>` par `led-bar.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
78. ⏳ C6e : libellé, description, propriété et choix du paquet `led-bar` en ES/ZH avant publication (EN et FR faits).
79. ⏳ Frank : valider l'écran OLED converti (`components/oled-ssd1306.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin : carte 48,26 × 35,56 × 1,6 = cadre 190 × 140, alors que le contour dessiné ferait 43,9 × 32,4 ; coins arrondis de 3,81 ; dalle 31,202 × 17,461 × 1,5 ; broches 0,64 × 0,64 × 6). Un module 0,96″ du commerce est plus petit (≈ 27 × 27) : à trancher.
80. ⏳ Frank : image de l'écran dans le volume 3D de l'OLED (rien aujourd'hui : dalle noire unie ; le dessin 2D garde le rectangle de l'écran pour l'hôte).
81. ⏳ C6f côté Kablix : remplacer `<kablix-ssd1306>` par `oled-ssd1306.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
82. ⏳ C6f : libellé, description, propriété et choix du paquet `oled-ssd1306` en ES/ZH avant publication (EN et FR faits).
83. ⏳ Frank : valider l'écran TFT converti (`components/ili9341.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin : carte 49,4 × 77,6 × 1,6 au contour de `path9`, 4 trous Ø 3,58 ; dalle 43,3 × 61,9 × 2 ; broches 0,64 × 0,64 × 6). Un module 2,8″ du commerce mesure ≈ 50 × 86 (proche).
84. ⏳ Frank : image de l'écran dans le volume 3D du TFT (rien aujourd'hui : dalle noire unie ; le dessin 2D garde `rect60` pour l'hôte).
85. ⏳ C6g côté Kablix : remplacer `<kablix-ili9341>` par `ili9341.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
86. ⏳ C6g : libellé et description du paquet `ili9341` en ES/ZH avant publication (EN et FR faits).
87. ⏳ Frank : valider la LED NeoPixel seule convertie (`components/neopixel.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (LED 5050 nue à l'échelle propre du dessin, 3,7795 px/mm : boîtier blanc 5 × 5 × 1,6 sous `rect14` ; 4 pattes 0,9 de long, 0,3 d'épaisseur, au ras du dessous, réduites à leur partie hors du boîtier, 0,333 à l'ouest et 0,317 à l'est, au lieu de 0,35, pour ne pas heurter le boîtier ; pas de carte).
88. ⏳ Frank : forme marquée `pixel` dans le dessin de la NeoPixel — les quatre cercles R, V, B, halo (`ellipse23` à `ellipse26`) regroupés en `<g class="pixel">`, et non le halo `ellipse26` seul (son `opacity="0"` serait resté avec `pixelStyle`). À confirmer.
89. ⏳ NeoPixel : sur une plaque d'essai, on emploie plutôt un module (carte à LED 5050) ou une LED traversante de 5 mm (type PL9823) ; ni l'un ni l'autre n'est fait.
90. ⏳ C6h côté Kablix : remplacer `<kablix-neopixel>` par `neopixel.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
91. ⏳ C6h : libellé et description du paquet `neopixel` en ES/ZH avant publication (EN et FR faits).
92. ⏳ Frank : valider les capteurs DHT22 et DHT11 convertis (`components/dht22.kompix`, `components/dht11.kompix`, Béta tant qu'il ne l'a pas dit) et leurs cotes, choisies sans lui (à l'échelle du dessin, couchés face avant vers le haut : DHT22 boîtier blanc 15 × 24,1 × 7,7, DHT11 bleu 12,1 × 14,7 × 5,5 ; broches 0,5 × 0,25 au ras du dessous, du bas du boîtier jusqu'à la pastille, 6,24 ou 5,09 de long) ; choix de deux paquets plutôt qu'un à propriété `model` (deux types au catalogue de Kablix).
93. ⏳ Frank : rendu de la face ajourée des DHT — plaque `grille` de 0,1 posée sur la face avant, à la couleur du fond des ouvertures (`rect35` gris du DHT22, cases de `rect4672` en `#343434` pour le DHT11), sans trous réels. À confirmer ou à remplacer par des ouvertures.
94. ⏳ C6i côté Kablix : remplacer `<kablix-dht22>` / `<kablix-dht11>` par `dht22.kompix` / `dht11.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseurs de simulation : deux plages par paquet, portées par `sim.ranges` du modèle `dht`, le format n'a qu'un `control`).
95. ⏳ C6i : libellés et descriptions des paquets `dht22` et `dht11` en ES/ZH avant publication (EN et FR faits) ; fiche d'aide EN du DHT22 copiée de Kablix avec l'ancien nom de patte `SDA` (à corriger dans Kablix, puis paquet refait).
96. ⏳ Frank : valider le détecteur de mouvement PIR converti (`components/pir.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin : carte bleue 24 × 19,66 × 1,6 au contour de `path31` et non au carré `rect31` comme le proposait la consigne ; socle `rect31` 17,33 × 17,33 × 1 ; dôme en demi-sphère Ø 16,41 approchée par 6 disques `dome-1`…`dome-6` au lieu d'une pièce `dome` unique, le format n'extrudant que des contours plans ; broches 0,64 × 0,64 couchées sous la carte, 7,4 de long). Le module réel HC-SR501 mesure 32 × 24 : le dessin est plus petit.
97. ⏳ Frank : potentiomètres (sensibilité, temporisation) et cavalier du module réel absents du dessin de Kablix, donc du volume du PIR. À dessiner ?
98. ⏳ C6j côté Kablix : remplacer `<kablix-pir-motion-sensor>` par `pir.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (déclenchement au survol de la souris et Ctrl+clic restent dans l'élément de Kablix).
99. ⏳ C6j : libellé et description du paquet `pir` en ES/ZH avant publication (EN et FR faits).
100. ⏳ Frank : valider le capteur de flamme converti (`components/flame.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin EFFECTIF, pas Wokwi × 10/9,6 : carte `#1c2546` 35,98 × 16,27 × 1,6 percée de ses 3 trous ; photodiode `capteur` couchée hors de la carte, à l'ouest, comme sur le dessin, épaisseur = diamètre dessiné 5,26, au niveau du dessus de la carte ; potentiomètre 8,49 × 8,49 × 5 ; broches 0,64 × 0,64 couchées SUR la carte, 7,26 de long, du début des barres grises jusqu'au droit des pastilles).
101. ⏳ Frank : composants CMS du capteur de flamme — comparateur (SOIC-8, 4,26 × 6,16 × 1,5) gardé, résistances et LED CMS (moins de 0,6 de haut) omises. À confirmer.
102. ⏳ Frank : `pinScale` du capteur de flamme traité dans le paquet (positions effectives + groupe `scale(10/9,6)`, cadre et viewBox 208,3333 × 64,0625) plutôt que par un facteur d'échelle dans le format (il n'en a pas). À confirmer.
103. ⏳ C6k côté Kablix : remplacer `<kablix-flame-sensor>` par `flame.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur d'intensité de flamme en simulation : reste dans l'élément de Kablix).
104. ⏳ C6k : libellé, description et libellé de propriété du paquet `flame` en ES/ZH avant publication (EN et FR faits).
105. ⏳ C6k : `sim.model` `ao-do-sensor` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
106. ⏳ Frank : valider le capteur de gaz converti (`components/gas-sensor.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin : carte `#0664af` 28,74 × 15,53 × 1,6 percée de 4 trous ; capteur MQ cylindre Ø 16,29, couleur du boîtier `#dedede` ; embases 1,8 × 1,8 × 2,5 ; tiges 0,64 × 0,64 de 6,15 de long à mi-hauteur des embases).
107. ⏳ Frank : hauteur du capteur MQ du capteur de gaz fixée à 10 mm (le MQ-2 réel fait environ 20 × 15 avec son socle). À confirmer.
108. ⏳ Frank : potentiomètre de sensibilité du module MQ réel absent du dessin de Kablix, donc du volume du capteur de gaz. À dessiner ?
109. ⏳ Frank : LED CMS du capteur de gaz gardées en plaques 2,23 × 1 × 0,8 (`led-alim`, `led-dout` : les deux LED que Kablix allume en simulation), contrairement au capteur de flamme où elles sont omises. À confirmer.
110. ⏳ C6l côté Kablix : remplacer `<kablix-gas-sensor>` par `gas-sensor.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur d'intensité `Gaz` en simulation : reste dans l'élément de Kablix).
111. ⏳ C6l : libellé, description et libellé de propriété du paquet `gas-sensor` en ES/ZH avant publication (EN et FR faits).
112. ⏳ Frank : valider le capteur de son converti (`components/sound.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin : carte `#931917` 28,72 × 12,81 × 1,6 au contour de `path32`, encoche est et trou de fixation Ø 4,28 compris ; micro cylindre Ø 5,74 ; embases 1,66 × 1,66 × 2,5 ; tiges 0,64 × 0,64 de 5,94 de long à mi-hauteur des embases).
113. ⏳ Frank : micro du capteur de son placé au cercle `circle73` (côté est, au-dessus de l'encoche, centre dessiné (132,07 ; 33,21)) et NON à l'anneau `path39` prévu par la consigne : `path39` entoure le trou de la carte, c'est la pastille du trou de fixation (l'image d'aide de Kablix montre le micro à l'est, le trou au milieu). À confirmer.
114. ⏳ Frank : hauteurs du capteur de son fixées sans lui — micro 5 mm, potentiomètre 5 mm (vis en disque de 0,3 dessus), comparateur SOIC 1,5 mm. À confirmer.
115. ⏳ Frank : petits composants CMS du capteur de son gardés en plaques de 0,6 (LED `led-alim`, `led-dout` et six résistances `resistance-1…6`) ; pastilles traversantes et pastille du trou omises (plates). À confirmer.
116. ⏳ C6m côté Kablix : remplacer `<kablix-small-sound-sensor>` par `sound.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur d'intensité `Son` en simulation : reste dans l'élément de Kablix).
117. ⏳ C6m : libellé, description et libellé de propriété du paquet `sound` en ES/ZH avant publication (EN et FR faits).
118. ⏳ Frank : valider le capteur de lumière converti (`components/photoresistor.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin : carte `#1c2546` 35,40 × 16,01 × 1,6 au contour de `path33`, trois trous Ø 1,79 / 1,79 / 3,93 ; embases 1,71 × 1,71 × 2,5 ; tiges 0,64 × 0,64 de 5,67 de long à mi-hauteur des embases).
119. ⏳ Frank : pose et taille de la photorésistance du capteur de lumière — pavé arrondi au rectangle `path36` (1,95 × 4,73), hauteur 4,73 (disque Ø 4,73 vu de chant, face vers l'ouest), base au niveau de la face de la carte comme la photodiode de la flamme, hors de la carte ; pattes `patte-ldr-1/2` 0,39 × 0,39 sur la face de la carte jusqu'au centre des pastilles. La géométrie fixe n'extrude qu'à la verticale : pas de vrai disque couché. À confirmer.
120. ⏳ Frank : hauteurs du capteur de lumière fixées sans lui — potentiomètre 5 mm (vis en disque de 0,3 dessus), comparateur SOIC 1,5 mm. À confirmer.
121. ⏳ Frank : petits composants CMS du capteur de lumière gardés en plaques de 0,6 (six corps `cms-1…6`, LED `led-alim`, `led-do`) ; plages, 8 pattes du comparateur, pastilles et anneaux (`path64` décalé de 0,72 px du trou, `ellipse37`/`ellipse38`) omis, plats. À confirmer.
122. ⏳ C6n côté Kablix : remplacer `<kablix-photoresistor-sensor>` par `photoresistor.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur d'intensité `Lumière` en simulation : reste dans l'élément de Kablix).
123. ⏳ C6n : libellé, description et libellé de propriété du paquet `photoresistor` en ES/ZH avant publication (EN et FR faits).
124. ⏳ Frank : prochain lot de C6 — `ntc-temp` (C6o, v2026.10.0.37), `heartbeat` (C6p, v2026.10.0.38), `tilt` (C6q, v2026.10.0.39) `relais` (C6r, v2026.10.0.40), `pca9685` (C6s, v2026.10.0.41) et `keypad` (C6t, v2026.10.0.42) pris de nuit sans lui, dans l'ordre de la proposition, puis `led` (C6u, v2026.10.0.43), premier des composants nus, `resistor` (C6v, v2026.10.0.44) et les boutons-poussoirs `button` / `button-6mm` (C6w, v2026.10.0.45) et le potentiomètre `pot` (C6x, v2026.10.0.46), puis l'ajustable `pot-rot2` (C6y, v2026.10.0.47), puis la glissière `slide-pot` (C6z, v2026.10.0.48), puis le buzzer `buzzer` (C6aa, v2026.10.0.49), puis la LED RVB `rgb-led` (C6ab, v2026.10.0.50), puis l'interrupteur à glissière `slide-switch` (C6ac, v2026.10.0.51), puis les interrupteurs DIP `dip-switch` (C6ad, v2026.10.0.52), puis le joystick analogique `joystick` (C6ae, v2026.10.0.53), puis le ventilateur `ventilo` (C6af, v2026.10.0.54), puis la diode `diode` (C6ag, v2026.10.0.55), puis la photodiode `photodiode` (C6ah, v2026.10.0.56), puis le phototransistor `phototransistor` (C6ai, v2026.10.0.57), puis la photorésistance `ldr` (C6aj, v2026.10.0.58), puis la thermistance CTN `ntc` (C6ak, v2026.10.0.60), puis la thermistance CTP `ptc` (C6al, v2026.10.0.61), puis le condensateur `condo-np` (C6am, v2026.10.0.62), puis le transistor `pn2222a` (C6an, v2026.10.0.71) ; suivant proposé : `npn` / `pnp`. Rien de commencé. À confirmer ou réordonner.
125. ⏳ Frank : valider le capteur de température NTC converti (`components/ntc-temp.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin : carte 23,92 × 18,99 × 1,6 au contour de `path32`, 12 trous — 4 de Ø 3,135 dont le trou en goutte, 2 de Ø 2,196, 6 de Ø 1,957 ; embases 1,734 × 1,734 × 2,5 ; tiges 0,64 × 0,64 de 6,106 de long).
126. ⏳ Frank : pose et taille de la perle de la thermistance — pavé au rectangle englobant de `path52` (4,03 × 2,79), hauteur 4,03, base au niveau de la face de la carte, hors de la carte côté ouest. À confirmer.
127. ⏳ Frank : pattes de la thermistance en segments DROITS (≈ 9,0 et 8,6 mm, section 0,4) au lieu des courbes du dessin. À confirmer.
128. ⏳ Frank : résistance série CMS en plaques de 0,6 (corps 1,355 × 1,936, bornes 1,267 × 0,950) ; anneaux `circle41…48`, ovales et cadres de sérigraphie omis, plats. À confirmer.
129. ⏳ C6o côté Kablix : remplacer `<kablix-ntc-temperature-sensor>` par `ntc-temp.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur `temperature` en simulation : reste dans l'élément de Kablix).
130. ⏳ C6o : libellé et description du paquet `ntc-temp` en ES/ZH avant publication (EN et FR faits).
131. ⏳ Frank : valider le capteur de pouls converti (`components/heartbeat.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin : carte `#19365e` 18,5 × 14,4 × 1,6 au contour de `path26`, deux trous de fixation ; embases 2,5 de haut ; broches 0,64 × 0,64 coudées vers l'est jusqu'au droit des pastilles).
132. ⏳ Frank : pose de la LED du capteur de pouls — LED couchée sur la carte (pavé au contour de `path51`, bout arrondi au sud, hauteur = diamètre dessiné 4,93, axe au milieu de la collerette), collerette `rect61` posée sur la carte (hauteur = sa largeur 5,53), pattes `patte-led-1/2` 0,4 d'épaisseur droites jusqu'aux pastilles. La géométrie fixe n'extrude qu'à la verticale : pas de vrai cylindre couché. À confirmer.
133. ⏳ Frank : nature et pose de l'élément sud du capteur de pouls (`rect40`, gris clair, hors de la carte au sud, sous le voile `rect64`) — rendu en pavé posé au niveau du dessus de la carte, hauteur = sa plus petite cote (≈ 4,26), pattes `patte-sud-1/2` 0,4 réduites à leur partie hors du rectangle. Capteur optique, bouton, autre ? À trancher.
134. ⏳ Frank : petits composants CMS du capteur de pouls gardés en plaques de 0,6 (deux résistances `resistance-1/2` et leurs bornes) ; pastilles et sérigraphie omises, plates. À confirmer.
135. ⏳ C6p côté Kablix : remplacer `<kablix-heart-beat-sensor>` par `heartbeat.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur `bpm` et courbe à l'horloge réelle en simulation : restent dans l'élément de Kablix).
136. ⏳ C6p : libellé et description du paquet `heartbeat` en ES/ZH avant publication (EN et FR faits).
137. ⏳ C6p : `sim.model` `heartbeat` nouveau dans kompix-core (constantes de `pulseWaveform` de Kablix, horloge réelle), à reporter dans la spécification de Kablix par la session Kablix.
138. ⏳ Frank : valider le capteur d'inclinaison converti (`components/tilt.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin, cadre non entier 105,82864 × 60 : carte `#19365e` 18,67 × 14,58 × 1,6 au contour de `path24`, 4 trous ; embases 1,72 × 1,72 × 2,5 ; tiges 0,64 × 0,64 de 6,15 coudées vers l'est jusqu'au droit des pastilles).
139. ⏳ Frank : corps du capteur d'inclinaison en PRISME diagonal (contour de `path66`, hauteur = petit côté 4,56, base à 2,2 : posé sur les CMS, car il passe au-dessus de la résistance nord) au lieu d'un vrai cylindre couché, que la géométrie fixe ne sait pas faire (extrusion verticale seulement). Pattes `patte-capteur-1/2` en barres de 0,6 sous le corps. À confirmer.
140. ⏳ Frank : petits trous de fixation du capteur d'inclinaison (`g59`, `g63`, 4 disques de Ø 3,0 dessinés) NON percés — la patte nord-est du capteur passe sur l'un d'eux ; les 4 trous de `path24` le sont. À confirmer.
141. ⏳ Frank : CMS du capteur d'inclinaison en plaques de 0,6 (deux résistances et leurs bornes) ; pastilles `g29`, anneaux et sérigraphie omis, plats. À confirmer.
142. ⏳ Aide EN du tilt à refaire côté Kablix avant publication : `docs/en/composants/tilt.md` parle encore d'une propriété `state` qui n'existe plus ; recopiée telle quelle dans le paquet (l'aide FR, corrigée le 27/11, est à jour).
143. ⏳ C6q côté Kablix : remplacer `<kablix-tilt-switch>` par `tilt.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (commande à la souris et déformation en trapèze en simulation : restent dans l'élément de Kablix).
144. ⏳ Frank, idée seulement (rien de fait) : l'état incliné du `tilt` pourrait venir un jour de l'orientation de la pièce dans la scène 3D de Kablix (rôle mécanique). À trancher.
145. ⏳ C6q : libellé et description du paquet `tilt` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `tilt` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
146. ⏳ Frank : valider le relais converti (`components/relais.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin, cadre non entier 80,0002 × 60,0003 : boîtier `#252525` 12,06 × 7,28 au contour arrondi de `rect300-8` ; pattes 0,508 de section).
147. ⏳ Frank : hauteur du boîtier du relais fixée à 9,6 mm sans lui (G5V du commerce : 10 mm environ). À confirmer.
148. ⏳ Frank : pattes du relais en barres plates COUCHÉES au sol (z 0 à 0,508), de la pastille à la face du boîtier, au lieu de broches traversantes verticales, que la géométrie fixe ne sait pas plier. À confirmer.
149. ⏳ Relais : l'inscription (OMRON, G5V-1, « <volts>VDC ») n'existe que dans le 2D, pas dans le volume (aucun texte 3D dans le format).
150. ⏳ Relais : le schéma interne de Kablix (bobine et contact, vue interne) n'est pas porté par le format `.kompix` ; reste dans l'élément de Kablix.
151. ⏳ C6r côté Kablix : remplacer `<kablix-relais>` par `relais.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (forme calculée, état du contact en simulation : restent dans l'élément de Kablix).
152. ⏳ Frank, idée seulement (rien de fait) : le relais pourrait animer la scène 3D de Kablix (contact qui bascule, rôle mécanique piloté par la bobine). À trancher.
153. ⏳ C6r : libellé, description et libellé de propriété du paquet `relais` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `relais` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
154. ⏳ Frank : `relais` choisi comme lot suivant sans lui (point 124).
155. ⏳ `tools/capture-kablix.mjs` relève maintenant le style calculé des textes (`texts` dans la capture) : les captures antérieures n'ont pas ce champ ; à refaire seulement si un composant à textes le demande.
156. ⏳ Frank : valider le pilote PWM PCA9685 converti (`components/pca9685.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin, cadre 300 × 200 : carte `#044b7f` 68,47 × 48,16 × 1,6 au contour de `path114`, 5 trous ; Grove 8,21 × 13,01 × 6,3 ; bornier 9,92 × 10,84 × 10 et vis Ø 2,28 ; puce 9,53 × 4,50 × 1,2 ; embases 2,54 × 7,62 × 2,5 ; broches 0,64 de section, 6 mm au-dessus des embases).
157. ⏳ Frank : volume du PCA9685 simplifié — condensateurs, quartz, petits CMS, pattes de la puce et sérigraphie omis (plats) ; broches Grove et bornier couchées au lieu de coudées. À confirmer.
158. ⏳ PCA9685 : désaccord case à cocher / chaîne — Kablix juge un pad par sa chaîne (non vide = haut : « 0 » est haut), le paquet par un booléen ; `pca9685Sim` suit Kablix pour les chaînes. À trancher par Frank si Kablix passe aux propriétés typées (point 18).
159. ⏳ PCA9685 : pistes internes de la carte (`PCA9685_STRIPS`) portées par le modèle (`rails`), faute de champ du format hors `shield` ; Kablix devra les lire là au remplacement.
160. ⏳ PCA9685 : effet « Boum » (fumée à la surtension) non porté ; reste dans l'élément de Kablix.
161. ⏳ C6s côté Kablix : remplacer `<kablix-pca9685>` par `pca9685.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (adresse par pads, sorties servo et effet de surtension : restent dans l'élément de Kablix).
162. ⏳ Frank, idée seulement (rien de fait) : un servo 3D de la scène de Kablix piloté par un canal du PCA9685 (rôle mécanique). À trancher.
163. ⏳ C6s : libellé, description et libellés de propriétés du paquet `pca9685` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `pca9685` et le champ `bool` nouveaux dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
164. ⏳ Frank : `pca9685` choisi comme lot suivant sans lui (point 124).
165. ⏳ Consigne C6s : comptes annoncés différents du dessin réel — 267 `<use>` (et non 347, tous dans `<defs>`) ; un seul `<text>` (vide, hors cadre), inscriptions en tracés. Le test vérifie les comptes réels.
166. ⏳ Frank : valider le clavier matriciel converti (`components/keypad.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (à l'échelle du dessin : membrane 3 col 53,12 × 80,01 × 2,5, 4 col 67,52 × 80,01 ; support 0,8, touches 0,2, nappe 0,2, connecteur 2,5 ; touches dures 3 col 53,15 × 71,48 × 10,6, 4 col 67,18 × 71,48, carte 1,6, touches 3 mm, broches 6 mm sous la carte).
167. ⏳ Clavier : état enfoncé des touches et interaction (clic qui appuie, raccourcis clavier de `wireKeys`) non portés par le format ; restent dans l'élément de Kablix.
168. ⏳ Clavier : la fiche d'aide FR reprise de Kablix ne dit rien de la propriété `hardkeys` (touches dures) ; à compléter côté Kablix, puis à reprendre.
169. ⏳ C6t côté Kablix : remplacer `<kablix-membrane-keypad>` par `keypad.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (appui des touches en simulation : reste dans l'élément de Kablix).
170. ⏳ Frank, idée seulement (rien de fait) : touches mobiles dans la scène 3D de Kablix (touche qui s'enfonce à l'appui). À trancher.
171. ⏳ C6t : libellé, description et libellés de propriétés du paquet `keypad` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `keypad` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
172. ⏳ Frank : `keypad` choisi comme lot suivant sans lui (point 124).
173. ⏳ Clavier : `hardkeys` est une case à cocher (booléen) dans le paquet, une chaîne dans Kablix (non vide et différente de « false » = touches dures) ; même désaccord case / chaîne que le point 158, à trancher avec lui.
174. ⏳ Frank : valider la LED 5 mm convertie (`components/led.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui : collerette Ø 5,8 × 1 à méplat côté cathode, corps Ø 5 de Z = 1 à 5,8, dôme demi-ellipsoïde 2,5 × 2,8 en 4 tranches (sommet à 8,6), pattes 27 (A) et 25 (C) de section 0,5, corps translucide `#rrggbbb3`. La consigne donnait 5,8 + 2,5 + 1 ≠ 8,6 : partie droite comptée depuis le sol (collerette incluse), dôme de 2,8 pour tenir 8,6.
175. ⏳ LED : états allumé (halo `#g30` visible, couleur de lumière) et grillé (`#3a3a3a`, éclat) non portés par le format ; l'essai des LED de l'éditeur ne sert que `led-chain`. Restent dans l'élément de Kablix.
176. ⏳ LED : `flip` laissé au miroir de pose (`flipH`), pas une propriété (absent du catalogue et des projets ; capture retournée = miroir exact) ; `label` hors dessin, non porté. À confirmer par Frank.
177. ⏳ Frank : `led` choisie sans lui comme premier composant nu (point 124).
178. ⏳ C6u côté Kablix : remplacer `<kablix-led>` par `led.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (éclat, halo et grillage en simulation : restent dans l'élément de Kablix).
179. ⏳ C6u : libellé, description, libellé de propriété et choix du paquet `led` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `led` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
180. ⏳ Frank : valider la résistance convertie (`components/resistor.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui : couche `corps` Ø 2,5 × 6,5, anneaux Ø 2,6 en habillage (4e or), pattes de section 0,6 repliées à 15,24 mm (couchée) ou patte 2 repliée par-dessus le corps à 5,08 mm (debout) ; `rp1` profil aluminium à 3 ailettes par côté 30 × 16 × 9 (`#dca11d`) ; `rp2` céramique 22 × 10 × 9 ; cosses 0,8 à mi-hauteur ; pattes 6 mm sous les pastilles.
181. ⏳ Résistance : défaut des anneaux hérité de Kablix (`breakValue` : 995 Ω → noir-noir-brun, figé par un test de `resistor.test.ts`). À corriger dans Kablix ET dans le paquet si Frank le veut (refaire `shape-logic.mjs` puis le paquet, retoucher le test).
182. ⏳ Résistance : échauffement (teinte) et grillage (dessin grillé) non portés par le format ; états de simulation, restent dans l'élément de Kablix. Le modèle `resistor` les décrit (seuil 50 %, grillage définitif).
183. ⏳ Résistance : `showIf` porté (`orientation` montrée seulement pour la couche) ; suffixes SI de la saisie (4k7, 1M) et défaut de puissance selon le boîtier (`resistorDefaultPower`) non portés par le format, le défaut reste ¼ W. À voir avec Frank (champ de format ?).
184. ⏳ Frank : `resistor` choisie sans lui comme deuxième composant nu (point 124).
185. ⏳ C6v côté Kablix : remplacer `<kablix-resistor>` par `resistor.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
186. ⏳ C6v : libellé, description, libellés de propriété et choix du paquet `resistor` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `resistor` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
187. ⏳ Frank : `rp2` ramené à 22 mm de long au lieu des 48 de la fiche (corps dessiné de 21,3 mm, pastilles à 27,94 mm : un corps de 48 ne tient pas entre elles ; format 5 W du commerce). À confirmer.
188. ⏳ Frank : valider les boutons-poussoirs convertis (`components/button.kompix` et `components/button-6mm.kompix`, Béta tant qu'il ne l'a pas dit) et leurs cotes, choisies sans lui : 12 mm `corps` 12 × 12 × 3,5 et `capuchon` Ø 11,5 × 4 ; 6 mm `corps` 6 × 6 × 3,5 et poussoir `capuchon` Ø 3,5 × 1,5 ; pattes en L section 0,6 sorties du flanc à 0,5 du sol, 3,5 sous le sol ; corps `#464646`, pattes `#999999` (12 mm) et `#b3b3b3` (6 mm).
189. ⏳ Boutons : état enfoncé (`pressed`, cercle `.button-active-circle` visible) non porté par le format ; état de simulation, reste à l'hôte. `label` hors dessin, non porté.
190. ⏳ Boutons : vis du 12 mm en `fill="#1b1b1"` dans le dessin de Kablix, valeur INVALIDE (rendue noire) ; gardée telle quelle dans le paquet. À corriger dans Kablix ET dans le paquet si Frank le veut (refaire la capture puis le paquet).
191. ⏳ Boutons : libellés FR incohérents repris de Kablix, « Bouton » (12 mm) et « Bouton poussoir (6 mm) » ; à harmoniser dans Kablix et dans le paquet si Frank le veut.
192. ⏳ Boutons : les fiches d'aide de Kablix (FR et EN) citent les propriétés `label` et `key`, absentes du catalogue et du paquet ; fiches reprises telles quelles, à corriger côté Kablix.
193. ⏳ Frank : bouton-poussoir choisi sans lui comme troisième composant nu (point 124).
194. ⏳ C6w côté Kablix : remplacer `<kablix-pushbutton>` et `<kablix-pushbutton-6mm>` par `button.kompix` et `button-6mm.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
195. ⏳ C6w : libellés, descriptions et libellé de propriété des paquets `button` et `button-6mm` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `pushbutton` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
196. ⏳ Frank : valider le potentiomètre converti (`components/pot.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui : `corps` Ø 16 × 7, `canon` Ø 7 × 5, `axe` Ø 6 × 15 à méplat (à 1,5 du centre), pattes en L section 0,8 sorties à 1 du sol, 3,5 sous le sol, au pas du dessin (2,54 mm) et non au pas de 5 mm d'un vrai 16 mm.
197. ⏳ Frank : axe du potentiomètre TOURNANT (méplat qui suit la position, calculé par la forme) plutôt que fixe ; aucun rôle mécanique. À confirmer.
198. ⏳ Potentiomètre : repères de pattes affichés par l'éditeur de Kablix (GND « 1 », VCC « 2 », SIG « V ») différents des numéros de `pinInfo` (1, 2, 3), et fiche d'aide FR qui liste VCC/SIG/GND (ordre inverse) ; non portés, à harmoniser côté Kablix si Frank le veut.
199. ⏳ Potentiomètre : défauts du constructeur de l'élément (max 1023, value 0) différents du catalogue (max 100, value 50) ; le paquet suit le catalogue, `min`/`max` restent des attributs fixes. À trancher par Frank.
200. ⏳ Potentiomètre : suffixes SI de la saisie (4k7, 10k) non portés, `ohms` est un nombre (même manque que la résistance, point 183).
201. ⏳ Frank : potentiomètre choisi sans lui comme quatrième composant nu (point 124).
202. ⏳ Suivants proposés, rien de commencé : potentiomètre ajustable `pot-rot2`, potentiomètre à glissière `slide-pot`, puis buzzer, LED RVB. À confirmer ou réordonner.
203. ⏳ C6x côté Kablix : remplacer `<kablix-potentiometer>` par `pot.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (molette et glisser de la position en simulation : restent dans l'élément de Kablix).
204. ⏳ C6x : libellé, description et libellés de propriétés du paquet `pot` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `potentiometer` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
205. ⏳ Frank : valider le potentiomètre ajustable converti (`components/pot-rot2.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (Bourns 3362) : `boitier` 6,8 × 6,8 × 4,5, vis Ø 3 (disque 0,5 + 4 secteurs 0,3 autour d'une fente de 0,5), pattes en L section 0,5 sorties à 1 du sol, 3,5 sous le sol, SIG à l'arrière, GND et VCC à l'avant au pas du dessin.
206. ⏳ Frank : vis de l'ajustable TOURNANTE (empreinte en 4 secteurs qui suit la position, calculée par la forme) plutôt que fixe ; aucun rôle mécanique. À confirmer.
207. ⏳ Ajustable : code EIA (« 103 ») imprimé sur le dessin mais pas sur le volume (le format n'a pas de texte en 3D).
208. ⏳ Ajustable : repères de pattes affichés par l'éditeur de Kablix (GND « 1 », VCC « 2 », SIG « V ») absents du dessin, non portés ; à harmoniser côté Kablix si Frank le veut.
209. ⏳ Ajustable : suffixes SI de la saisie (4k7, 10k) non portés, `ohms` est un nombre (même manque que les points 183 et 200).
210. ⏳ Frank : ajustable choisi sans lui comme cinquième composant nu (point 124).
211. ⏳ Suivants proposés, rien de commencé : potentiomètre à glissière `slide-pot`, puis buzzer, LED RVB. À confirmer ou réordonner.
212. ⏳ C6y côté Kablix : remplacer `<kablix-pot-rot2>` par `pot-rot2.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
213. ⏳ C6y : libellé, description et libellés de propriétés du paquet `pot-rot2` en ES/ZH avant publication (EN et FR faits).
214. ⏳ Frank : valider le potentiomètre à glissière converti (`components/slide-pot.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, prises à l'échelle du dessin (1 unité du viewBox = 0,96 mm), ni mesurées ni choisies par lui : `boitier` 53,338 × 6,994 × 7, `manette` 8,233 × 4,371 × 8, course 28,8 mm (30 unités), pattes droites 0,8 × 0,8 × 3,5 sous les pastilles.
215. ⏳ Frank : manette de la glissière MOBILE (suit la position, calculée par la forme) plutôt que fixe ; aucun rôle mécanique. À confirmer.
216. ⏳ Frank : inversion de la glissière portée par une option `invert` (booléen) du modèle `potentiometer`, plutôt qu'un modèle à part ; `pot` et `pot-rot2` inchangés. À confirmer ; à reporter dans la spécification de Kablix par la session Kablix.
217. ⏳ Glissière : commentaires de `slide-potentiometer-element.mts` contraires à la formule de `potFraction` (le paquet suit la formule : 0 % → SIG sur VCC) ; à corriger côté Kablix si Frank le veut.
218. ⏳ Glissière : défaut `value` de l'élément (0) différent du catalogue (50) ; le paquet suit le catalogue. À trancher par Frank.
219. ⏳ Glissière : repères de pattes affichés par l'éditeur de Kablix (GND « 1 », VCC « 2 », SIG « V ») inverses des numéros de `pinInfo`, non portés ; à harmoniser côté Kablix si Frank le veut.
220. ⏳ Glissière : suffixes SI de la saisie (4k7, 10k) non portés, `ohms` est un nombre (même manque que les points 183, 200 et 209) ; `travelLength`, `min` et `max` restent des constantes.
221. ⏳ Glissière : image de l'aide (`slide-pot.webp`, 612 octets) montre un ancien dessin, curseur à gauche ; reprise telle quelle, à refaire côté Kablix si Frank le veut.
222. ⏳ Frank : glissière choisie sans lui comme sixième composant nu (point 124).
223. ⏳ Suivants proposés, rien de commencé : buzzer, puis LED RVB. À confirmer ou réordonner.
224. ⏳ C6z côté Kablix : remplacer `<kablix-slide-potentiometer>` par `slide-pot.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (glisser de la position en simulation : reste dans l'élément de Kablix).
225. ⏳ C6z : libellé, description et libellés de propriétés du paquet `slide-pot` en ES/ZH avant publication (EN et FR faits).
226. ⏳ Frank : valider le buzzer converti (`components/buzzer.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (buzzer 12 mm du commerce) : `boitier` Ø 12 × 9 noir, `boitier-face` Ø 12 × 0,5 percée d'un trou de son Ø 2, pattes rondes Ø 0,6 de 16 (patte 1) et 13 (patte 2).
227. ⏳ Frank : pas des pattes du buzzer RÉEL (7,6 mm) en volume, alors que le dessin de Kablix les met à 10 px (2,54 mm) ; les pattes du volume ne tombent donc pas sous les pastilles du dessin. À confirmer.
228. ⏳ Buzzer : note de musique animée (`.music-note`, visible pendant qu'il sonne) non portée par le format ; état de simulation, reste dans l'élément de Kablix.
229. ⏳ Buzzer : le son lui-même (oscillateur Web Audio de Kablix) non porté ; seul le modèle `buzzer` (activation, fréquence, courant) l'est.
230. ⏳ Buzzer : la fiche d'aide de Kablix (FR et EN) parle de polarité (patte 1 = +) alors que la simulation n'en a pas (`buzzerOn()` : actif dans les deux sens) ; fiche reprise telle quelle, à harmoniser côté Kablix si Frank le veut.
231. ⏳ Buzzer : couleurs des traits de pattes du dessin (patte 1 noire, patte 2 rouge) contraires à l'aide (patte 1 = +) ; gardées telles que capturées, à corriger côté Kablix si Frank le veut.
232. ⏳ Frank : buzzer choisi sans lui comme septième composant nu (point 124).
233. ⏳ Suivant proposé, rien de commencé : LED RVB. À confirmer ou réordonner.
234. ⏳ C6aa côté Kablix : remplacer `<kablix-buzzer>` par `buzzer.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (son et note de musique en simulation : restent dans l'élément de Kablix).
235. ⏳ C6aa : libellé et description du paquet `buzzer` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `buzzer` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
236. ⏳ Frank : valider la LED RVB convertie (`components/rgb-led.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (comme la LED 5 mm de C6u) : collerette Ø 5,8 × 1 à méplat, corps Ø 5 et dôme translucides jusqu'à 8,6, pattes carrées de 0,5 de 25 (R, G, B) et 28 (COM).
237. ⏳ Frank : pas des pattes de la LED RVB = pas du dessin (2,54 mm, pattes sous les pastilles, x = −3,81 à 3,81) : les pattes extrêmes sortent de la collerette Ø 5,8 ; une vraie LED RVB 5 mm a souvent un pas plus serré (≈ 1,27). Pas réel ou pas du dessin ? À trancher.
238. ⏳ LED RVB : halo (5 cercles, 3 flous) gardé ÉTEINT et non piloté par le paquet ; `rgbLedHalo()` le calcule, l'hôte ne l'applique pas encore. Filtres gardés tels quels pour un hôte futur.
239. ⏳ LED RVB : pas de vue éclatée (« explosion ») portée ; le format n'en a pas.
240. ⏳ LED RVB : repères K/A (broche commune) et R/V/B des pattes affichés par Kablix sur la pose non portés.
241. ⏳ LED RVB : ids des 4 filtres préfixés `rgb-led-ledFilter…` dans le paquet (id `ledFilter` déjà pris par flamme, son et lumière) ; à garder en tête si Kablix les cherche par leur nom d'origine.
242. ⏳ Frank : LED RVB choisie sans lui comme huitième composant nu (point 124).
243. ✅ Interrupteur à glissière `slide-switch` fait (C6ac, v2026.10.0.51) ; suivant proposé : point 253.
244. ⏳ C6ab côté Kablix : remplacer `<kablix-rgb-led>` par `rgb-led.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (halo et repères en simulation : restent dans l'élément de Kablix).
245. ⏳ C6ab : libellés, description, libellé de propriété et choix du paquet `rgb-led` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `rgb-led` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
246. ⏳ `flame.kompix` à reconstruire un jour : la fiche d'aide `docs/fr/composants/flame.md` de Kablix a changé (DOUT/AOUT/sensibilité) ; le paquet garde l'ancienne aide (non reconstruit dans ce lot).
247. ⏳ Frank : valider l'interrupteur à glissière converti (`components/slide-switch.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes SS12D00, choisies sans lui : corps 8,6 × 3,6 × 2,7 aluminium sur deux semelles de 0,8, manette noire 1,5 × 1,5 × 4, pattes plates 0,5 × 0,3 de 4,3 au pas de 2,54.
248. ⏳ Interrupteur à glissière : état basculé non porté. Kablix décale le curseur par CSS (`translate(2px)` sur `#handle`), le SVG capturé est identique aux deux positions ; le paquet montre le curseur au repos (côté patte 1), la manette 3D ne suit pas la position.
249. ⏳ Défaut dans Kablix (non corrigé, lecture seule) : `translate(2px)` du curseur de `<kablix-slide-switch>` = 2 unités du viewBox, soit 0,5 mm, alors que la course réelle d'un SS12D00 est d'environ 2 mm. À corriger côté Kablix, sur demande de Frank.
250. ⏳ Kablix n'a aucun test `slide-switch-uno` (seulement `slide-switch-pico` et `slide-switch-pico2`) : à ajouter côté Kablix, sur demande de Frank.
251. ⏳ Interrupteur à glissière : id du dégradé `a` préfixé `slide-switch-a` dans le paquet ; à garder en tête si Kablix le cherche par son nom d'origine.
252. ⏳ Frank : interrupteur à glissière choisi sans lui comme neuvième composant nu (point 124).
253. ✅ Suivant proposé fait : interrupteurs DIP `dip-switch` (C6ad, v2026.10.0.52). Suite : point 263.
254. ⏳ C6ac côté Kablix : remplacer `<kablix-slide-switch>` par `slide-switch.kompix`, sur demande de Frank seulement.
255. ⏳ C6ac : libellés et description du paquet `slide-switch` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `slide-switch` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
256. ⏳ Frank : valider le paquet `dip-switch` (Béta) et ses cotes (DIP 8 positions traversant : corps 21,844 × 10,16 × 5, leviers 1,5 × 1,5 saillants de 1, pattes plates 0,5 × 0,25).
257. ⏳ Interrupteurs DIP : état basculé non porté (leviers toujours ouverts dans le dessin et le volume ; Kablix pose `y = -7.2` sur un levier fermé, course 1,905 mm).
258. ⏳ Interrupteurs DIP : textes « 1 2 3 4 5 6 7 8 » et « ON » absents du volume (gardés en 2D).
259. ⏳ Interrupteurs DIP : rangées de pastilles de Kablix à 12,7 mm l'une de l'autre (7,62 sur un vrai DIP), gardées ; à revoir avec Frank si le dessin change.
260. ⏳ Interrupteurs DIP : Kablix ne lit pas le montage côté au plus (`dipSwitchBindings` exige la masse en face) ; le modèle ne l'invente pas.
261. ⏳ Interrupteurs DIP : id `switch` préfixé `dip-switch-switch` et `xlink:href` des huit `use` converti en `href` ; à garder en tête si Kablix cherche le levier par son nom d'origine.
262. ⏳ Frank : interrupteurs DIP choisis sans lui comme dixième composant nu (point 124).
263. ✅ Joystick analogique `joystick` fait (C6ae, v2026.10.0.53).
264. ⏳ C6ad côté Kablix : remplacer `<kablix-dip-switch-8>` par `dip-switch.kompix`, sur demande de Frank seulement.
265. ⏳ C6ad : libellés et description du paquet `dip-switch` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `dip-switch` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
266. ⏳ C6ad : la consigne situait `dipSwitchBindings` en `diagram/model.mts` l.3950-3966 ; il est en réalité l.3947-3962 (commentaire l.3947, fonction l.3948). Références du code corrigées.
267. ⏳ Frank : valider le joystick converti (`components/joystick.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes KY-023 (carte 25,5 × 31,7, boîtier 16 × 16 × 11, capuchon Ø 21,2 × 6).
268. ⏳ Frank : joystick choisi sans lui comme onzième composant nu (point 124).
269. ⏳ Joystick : VERT et HORZ sont une fraction imposée de la plage analogique, même sans alimentation (VCC et GND ignorés, comme Kablix) ; à revoir si Frank veut un vrai diviseur.
270. ⏳ Joystick : sens X repris de Kablix (flèche gauche = x = 1, HORZ monte vers la gauche) ; à confirmer.
271. ⏳ Joystick : manette au repos seulement en 2D comme en 3D (inclinaison et appui non dessinés) ; filtre `noise` gardé en 2D, absent du volume ; carte dessinée rouge mais volume noir (KY-023) ; base `ellipse39` plus large que la carte, non modelée ; pattes droites (coudées sur le vrai module), trous des pattes non percés.
272. ✅ Ventilateur `ventilo` fait (C6af, v2026.10.0.54) ; suite : point 285.
273. ⏳ C6ae côté Kablix : remplacer `<kablix-analog-joystick>` par `joystick.kompix`, sur demande de Frank seulement.
274. ⏳ C6ae : libellés et description du paquet `joystick` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `joystick` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
275. ⏳ Frank : valider le ventilateur `ventilo` (Béta) et ses cotes, choisies sans lui (ventilateur 40 mm type : cadre 48,768 × 10, ouverture Ø 46,6, trous Ø 1,65, moteur Ø 16,874, hélice de 1,5 à 9, pales à r 22,5).
276. ⏳ Frank : ventilateur choisi sans lui comme douzième composant nu (point 124).
277. ⏳ Ventilateur : physique de Kablix non portée dans kompix-core, laissée à l'hôte : recherche de la source dans la netlist, chute des diodes en série, commande par transistor (Gain × Ib, `chopped`, `limitPartId`).
278. ⏳ Ventilateur : hélice en pièce séparée mais non pilotée (aucun axe cinématique ni rôle) ; rotation en 3D à brancher avec D6.
279. ⏳ Ventilateur : `current` affiché avec suffixes SI dans Kablix (`suffixes: true`, sans pas) ; le format `.kompix` n'a pas de suffixes SI pour un nombre.
280. ℹ️ Ventilateur (corrigé au lot C6ag) : l'`angle` cité par l'aide de Kablix est la rotation générique de l'éditeur (`editor.mts` l.7121-7128), pas une propriété du catalogue : pas de contradiction. L'aide annonce 7 pales (mesure réelle 7, repli du code 8, `SPOKES_FALLBACK`).
281. ℹ️ Ventilateur (corrigé au lot C6ag) : les tests `ventilo-pico.projix`, `ventilo-pico.py` et `ventilo-pico2.projix` existent dans Kablix, à la racine de `testkablix/` (pas dans un sous-dossier) ; le point qui les disait absents était faux.
282. ⏳ Ventilateur : dégradés renommés `ventilo-…` et `xlink:href` → `href` dans le paquet ; à garder en tête si Kablix cherche un dégradé par son nom d'origine.
283. ⏳ Ventilateur : volume simplifié — pales en secteurs plats (ni vrillées ni inclinées), restant dans l'ouverture alors que le dessin 2D les fait déborder ; pas de bras de maintien du moteur ; fils courts arrêtés au cadre.
284. ⏳ C6af côté Kablix : remplacer `<kablix-ventilo>` par `ventilo.kompix`, sur demande de Frank seulement.
285. ✅ Diode `diode` faite (C6ag, v2026.10.0.55) ; suite : point 296.
286. ⏳ C6af : libellés, description et propriétés du paquet `ventilo` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `fan` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
287. ℹ️ `tools/capture-kablix.mjs` complété : relève l'axe de l'enveloppe `.spin` et le nombre de pales d'une pièce tournante.
288. ⏳ Frank : valider la diode `diode` (Béta) et ses cotes, choisies sans lui à l'échelle de la bibliothèque (corps Ø 2,436 × 6,137, bague Ø 2,536 côté K, pattes 0,508 repliées à ±5,08 jusqu'à −6 ; DO-41 réel : Ø 2,7 × 5,2, fils Ø 0,8).
289. ⏳ Frank : diode choisie sans lui comme treizième composant nu (point 124) ; nom de lot `C6ag` dans la suite de la convention du `roadmap.md`.
290. ⏳ Diode : physique de Kablix non portée par le format, laissée à l'hôte : recherche de chemin dans la netlist (`resistiveGraph`), addition des chutes le long du chemin, niveau des nets pilotés, appel de `flybackFault` sur les nœuds de la bobine ; kompix-core en donne les règles (`diodeEdges`, `diodeEdgeCrossable`, `voltsAfterDiodes`, `diodeNetLevel`, `diodeFlybackFault`).
291. ⏳ Diode : vue interne de Kablix (`diode-interne.svg`, triangle et barre) non portée par le format v2 ; fichier gardé dans `components/source/diode/`.
292. ⏳ Diode : dégradés renommés `diode-…`, `xlink:href` → `href`, `enable-background` retirés dans le paquet ; à garder en tête si Kablix cherche un dégradé par son nom d'origine.
293. ⏳ C6ag côté Kablix : remplacer `<kablix-diode>` par `diode.kompix`, sur demande de Frank seulement.
294. ⏳ C6ag : libellés, description et propriété du paquet `diode` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `diode` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
295. ⏳ Diode : relevé de la consigne vérifié dans Kablix-mecatronique ; écarts de lignes seulement : `oneWayLinks` poussés l.775-786 (relevé 773-779), `diodeForwardV` l.1523, `flybackFault` l.3486 (relevé 3482).
296. ✅ Photodiode `photodiode` faite (C6ah, v2026.10.0.56) ; suite : point 310.
297. ⏳ Frank : valider la photodiode `photodiode` (Béta) et ses cotes, choisies sans lui : celles de la LED 5 mm dupliquées (collerette Ø 5,8 × 1 à méplat côté K, corps Ø 5 jusqu'à 5,8, dôme jusqu'à 8,6, pattes 0,5 de 25 (K) et 27 (A)), teinte gris clair translucide `#e6e6e6b3`.
298. ⏳ Frank : photodiode choisie sans lui comme quatorzième composant nu (point 124) ; nom de lot `C6ah` dans la suite de la convention du `roadmap.md`.
299. ⏳ Photodiode : modèle `photo-device` générique (photodiode et phototransistor), choisi sans Frank plutôt qu'un modèle par composant ; replis du phototransistor (200 Ω / 1e7 Ω / 5, pattes `c`/`e`, 10 kΩ conseillés) relevés dans Kablix mais pas encore servis par un paquet.
300. ⏳ Photodiode : physique de Kablix laissée à l'hôte : recherche des boucles rail haut → composant → masse dans la netlist (`photoDeviceBindings`), entrées ADC, textes de `reportPhotoFault` ; kompix-core en donne les règles (`photoDeviceOhms`, `photoDeviceDividerLevel`, `photoDeviceSeriesOhms`, `photoDeviceFault`).
301. ⏳ Photodiode : curseur d'éclairement porté par `control` (premier paquet de la bibliothèque à le faire), choix fait sans Frank ; écarts au curseur de `<kablix-photodiode>` : pas fixe 0,05 (Kablix : `eemax` / 100), départ au milieu de la course (2,5) au lieu de `ee` = 1, affichage de l'hôte au lieu de 2 décimales. Le moteur de Kablix doit encore relier `controlValue` au modèle `photo-device` pour une pièce de bibliothèque.
302. ⏳ Photodiode : vue interne de Kablix (`photodiode-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/photodiode/`.
303. ⏳ Photodiode : `#ff0000` de `path412` gardé tel quel (attribut `fill` masqué par `style` `fill:#000000`, silhouette noire, pas une pastille) ; à nettoyer dans `externe/photodiode.svg` côté Kablix si Frank le souhaite.
304. ⏳ Photodiode : polarité non contrôlée par Kablix (les deux sens de branchement sont essayés), alors que le commentaire de l'élément (l.38) et l'aide disent « cathode vers le plus » ; le modèle reprend Kablix (non polarisé). À trancher par Frank.
305. ⏳ Photodiode : suffixes SI de `ron` et `rdark` (affichage de Kablix) non portés par le format, comme pour `resistor` et `ventilo`.
306. ⏳ C6ah côté Kablix : remplacer `<kablix-photodiode>` par `photodiode.kompix`, sur demande de Frank seulement.
307. ⏳ C6ah : libellés, description, propriétés et curseur du paquet `photodiode` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `photo-device` nouveau dans kompix-core, à reporter dans la spécification de Kablix par la session Kablix.
308. ℹ️ Photodiode : repère R et catégorie Discretes dans Kablix (`kind` `resistor`, aucune entrée dans `refnames.mts`) ; le paquet n'a pas de champ `category` (aucun paquet n'en a).
309. ℹ️ Photodiode : volume identique à celui de la LED 5 mm, cotes dupliquées dans `convert-photodiode.ts` (aucun code mis en commun, `led.kompix` inchangé au même octet).
310. ✅ Suivant proposé pris : phototransistor `phototransistor` fait (C6ai, v2026.10.0.57) ; suite : point 311.
311. ✅ Phototransistor `phototransistor` fait (C6ai, v2026.10.0.57) ; suite : points 312 à 324.
312. ⏳ Frank : valider le phototransistor `phototransistor` (Béta) et ses cotes, choisies sans lui : celles de la LED 5 mm et de la photodiode dupliquées (méplat côté c, pattes 0,5 de 25 (c) et 27 (e)), teinte gris clair translucide `#e6e6e6b3`.
313. ⏳ Frank : phototransistor choisi sans lui comme quinzième composant nu (point 124) ; nom de lot `C6ai` dans la suite de la convention du `roadmap.md`.
314. ⏳ Phototransistor : polarité non contrôlée par Kablix (les deux sens essayés), alors que l'aide (l.5) le dit polarisé ; le modèle reprend Kablix (non polarisé). À trancher par Frank, avec le point 304.
315. ⏳ Phototransistor : l'aide (l.36) et les textes de défaut de Kablix conseillent 10 kΩ ; le banc de Kablix (README testkablix l.90) et le paquet prennent 1 kΩ (50 % / 83 %). Avec 10 kΩ, l'écart de lecture reste de l'ordre de 9 %. Laissé tel quel, à trancher par Frank.
316. ⏳ Phototransistor : vue interne de Kablix (`phototransistor-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/phototransistor/`.
317. ⏳ Phototransistor : curseur d'éclairement porté par `control` comme la photodiode ; mêmes écarts que le point 301 (pas 0,05 au lieu de `eemax` / 100, départ, affichage de l'hôte).
318. ⏳ Phototransistor : suffixes SI de `ron` et `rdark` non portés par le format (comme point 305).
319. ⏳ C6ai côté Kablix : remplacer `<kablix-phototransistor>` par `phototransistor.kompix`, sur demande de Frank seulement.
320. ⏳ C6ai : libellés, description, propriétés et curseur du paquet `phototransistor` en ES/ZH avant publication (EN et FR faits).
321. ℹ️ Phototransistor : repère R et catégorie Discretes dans Kablix (`kind` `resistor`, aucune entrée dans `refnames.mts`) ; pas de champ `category` dans le paquet.
322. ℹ️ Phototransistor : volume identique à celui de la LED 5 mm et de la photodiode, cotes dupliquées dans `convert-phototransistor.ts` (aucun code mis en commun).
323. ℹ️ Phototransistor : ids d'Inkscape gardés (règle de C6ah), aucun référencé.
324. ✅ Suivant proposé : photorésistance `ldr` — faite en C6aj (v2026.10.0.58), modèle neuf `ldr`.
325. ⏳ Frank : valider la photorésistance `ldr` (Béta) et ses cotes, choisies sans lui — LDR 5 mm type GL5528, disque Ø 5 × 2, serpentin de CdS (5 barreaux, 4 coudes, 0,3), pattes 0,5 au pas de 3,4 écartées à 1,5 sous le sol jusqu'à ±10,16, 6 mm sous le sol.
326. ⏳ Frank : photorésistance — NOUVEAU modèle `ldr` plutôt que `photo-device` étendu (Kablix ne contrôle pas le montage d'une LDR : ni `no-resistor` ni `shorted`). À confirmer.
327. ⏳ Frank : aide de la LDR dans Kablix — curseur annoncé « de l'obscurité au plein soleil » mais borné à 1000 lx ; `lux` rangé au tableau des Propriétés alors que c'est l'état du curseur ; courbe nommée `CourbeLED.svg` (et non LDR), différente en FR et en EN ; 10 kΩ conseillés contre 50 kΩ au banc `rv-pico` ; lien vers `photoresistor.md` mort hors de Kablix ; commentaire de tête de `ldr-element.mts` sur l'ancienne loi « R1lx · E^(-γ) ». Repris tels quels.
328. ⏳ Photorésistance : formules LaTeX de l'aide (`$$…$$`) laissées telles quelles, rendues seulement si l'hôte lit LaTeX ; courbe R(L) embarquée par langue (`help/CourbeLED-fr.svg`, `help/CourbeLED-en.svg`), liens réécrits.
329. ⏳ Photorésistance : vue interne de Kablix (`ldr-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/ldr/`.
330. ⏳ Photorésistance : banc `rv-pico` de Kablix à l'ancien format (`r1lx` 50 000, γ 0,7) : lu par le modèle (`legacy`), la migration du catalogue de Kablix n'est pas recréée dans le format. Suffixes SI de `rl0` non portés (comme point 305).
331. ⏳ Frank : `ldr` choisi comme lot sans lui (point 124).
332. ✅ Suivant proposé fait : thermistance nue `ntc` (C6ak, v2026.10.0.60), avec un modèle neuf `ntc` (ni `ldr` généralisé, ni `ntc-temp`).
333. ⏳ C6aj côté Kablix : remplacer `<kablix-ldr>` par `ldr.kompix`, sur demande de Frank seulement.
334. ⏳ C6aj : libellés, description, propriétés et curseur du paquet `ldr` en ES/ZH avant publication (EN et FR faits).
335. ℹ️ Photorésistance : repère R et catégorie Discretes dans Kablix (`kind` `resistor`, aucune entrée dans `refnames.mts`) ; pas de champ `category` ni de `pinRoles` dans le paquet.
336. ℹ️ Photorésistance : 17 `clipPath` du dessin référencés nulle part, gardés (rendu et nombre d'éléments identiques à Kablix) ; ids de Kablix gardés ; 6 `xlink:href` → `href`.
337. ℹ️ Photorésistance : la consigne annonçait 645,3 Ω pour l'ancien format à 500 lx ; la loi donne 645,195 → 645,2 (test à 645,2).
338. ⏳ Frank : recette F5 du cube de navigation (v2026.10.0.59, redessiné en v2026.10.0.63) — voir point 373.
339. ✅ Pas de 90° des flèches courbes confirmé par Frank (04/12/2026) : antihoraire à gauche, horaire à droite (v2026.10.0.63).
340. ⏳ Frank : comportement après une rotation par flèche courbe — la rotation à la souris tourne autour du nouveau haut de l'écran (pas de saut), jusqu'au prochain clic sur le cube ou à la vue d'ensemble qui remettent Z en haut. Inchangé en v2026.10.0.63. À confirmer.
341. ⏳ Cube de navigation : textes (faces, infobulles des flèches et du bouton Recadrer) en ES/ZH avant publication (EN et FR faits).
342. ⏳ Cube de navigation côté Kablix : recopie de `navcube.ts` dans `src/webview/mecanique/navcube.mts`, faite par la session Kablix.
343. ⏳ Frank : valider la thermistance CTN (`components/ntc.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui (perle Ø 2,5 × 3,5 à 1 mm du sol, pattes 0,4 écartées à 1,5 sous le sol, matière `abs` faute d'époxy dans `MATIERES`).
344. ⏳ Frank : `ntc` choisi comme lot sans lui (point 124) ; modèle NEUF `ntc` plutôt que `ldr` généralisé (lois et curseurs différents). Mise en commun éventuelle `ldr` / `ntc` / `ptc` en un modèle « résistance variable » : proposée dans `roadmap.md`, non faite.
345. ⏳ Frank : loi de la CTN reprise telle quelle — aucune borne haute, `Infinity` au zéro absolu (−273,15 °C) et aussi à −273 et −272 °C par débordement de `exp` ; le curseur peut y aller (`tmin` admis jusqu'à −273). À trancher côté Kablix si gênant.
346. ⏳ Thermistance CTN : aide FR/EN de Kablix reprise telle quelle ; lien vers `ptc.md` mort hors de Kablix tant que la CTP n'a pas de paquet ; l'aide FR dit « Coefficient Beta (K) », `i18n.mts` « Coefficient B (K) » (paquet : celui d'`i18n.mts`).
347. ⏳ Thermistance CTN : vue interne de Kablix (`ntc-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/ntc/`.
348. ⏳ Thermistance CTN : paquet de 25 055 octets — dessin de 222 ko (413 dégradés hérités, vestige d'un maillage Inkscape) gardé sans allègement ; à alléger dans Kablix si Frank le veut. Suffixes SI de `r25` non portés (comme point 330).
349. ⏳ `minParam` : nouveau champ de `control` (borne basse tirée d'une propriété, pendant de `maxParam`) ; l'hôte doit l'appliquer et ramener la borne sous la haute (le modèle `ntc` rend déjà `input.min`/`max` assainis). Kablix et l'éditeur ne le lisent pas encore.
350. ✅ Suivant proposé fait : thermistance CTP `ptc` (C6al, v2026.10.0.61), avec un modèle neuf `ptc` (ni `ntc` généralisé).
351. ⏳ C6ak côté Kablix : remplacer `<kablix-ntc>` par `ntc.kompix`, sur demande de Frank seulement.
352. ⏳ C6ak : libellés, description, propriétés et curseur du paquet `ntc` en ES/ZH avant publication (EN et FR faits).
353. ⏳ Frank : valider la thermistance CTP (`components/ptc.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui : volume de la CTN pièce pour pièce, perle `#b45c32ff` (teinte de `ptc-ntcGradient` à mi-course). Une sonde KTY réelle est plutôt en TO-92 ou SOD-80 : goutte gardée en attendant.
354. ⏳ Frank : `ptc` choisi comme lot sans lui (point 124) ; modèle NEUF `ptc` plutôt que `ntc` généralisé (loi linéaire contre exponentielle). Mise en commun `ldr` / `ntc` / `ptc` toujours proposée dans `roadmap.md`, non faite.
355. ⏳ Frank : loi de la CTP reprise telle quelle — 1 Ω sous 25 − 100/tc (−101,58 °C avec les replis ; atteint au curseur si `tmin` < −101), aucune borne haute, `tc` ≤ 0 retombe sur 0,79 (pas de CTP à coefficient négatif). Voulu ? À trancher côté Kablix si gênant.
356. ⏳ Thermistance CTP : aide FR/EN de Kablix reprise telle quelle, trois écarts notés sans correction — (a) titre « Thermistance PTC » contre le libellé « Thermistance CTP » ; (b) l'aide dit que la lecture AUGMENTE quand la CTP est côté haut du pont, alors qu'elle BAISSE (banc `rv-pico` : 0,5 → 0,41076 de 25 à 80 °C) ; (c) la protection auto-rétablissable (fusible réarmable) est évoquée mais non simulée, ni dans Kablix ni dans le paquet. Lien vers `ntc.md` mort hors de Kablix (pas de lien entre paquets).
357. ⏳ Thermistance CTP : vue interne de Kablix (`ptc-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/ptc/`. Suffixes SI de `r25` non portés.
358. ⏳ Thermistance CTP : paquet de 25 919 octets — dessin de 222 ko (413 dégradés hérités de `ptc-linearGradient235-1`, vestige Inkscape) gardé sans allègement ; à alléger dans Kablix si Frank le veut.
359. ✅ Suivant proposé fait : condensateur `condo-np` (C6am, v2026.10.0.62), trois habillages dans un paquet, modèle neuf `capacitor`.
360. ⏳ C6al côté Kablix : remplacer `<kablix-ptc>` par `ptc.kompix`, sur demande de Frank seulement.
361. ⏳ C6al : libellés, description, propriétés et curseur du paquet `ptc` en ES/ZH avant publication (EN et FR faits).
362. ⏳ Frank : valider le condensateur (`components/condo-np.kompix`, Béta tant qu'il ne l'a pas dit) et ses cotes, choisies sans lui : film pavé arrondi 4,3 × 2,5 × 3,9 `#165696`, tantale goutte 5,7 × 3,5 × 8,7 `#ea9821`, chimique Ø 5 × 11 `#0d0033` avec bande `#d2eeff` côté − et couvercle `#b2b2b2`, pattes droites 0,5 jusqu'à 6 sous le sol.
363. ⏳ Frank : structure choisie sans lui — UN paquet `condo-np` à trois habillages (`ctype`), comme l'élément unique de Kablix ; pas de paquets `condo-p-1` / `condo-p-2` (types cachés `variant: true` de Kablix pour les anciens projets, couverts par `ctype` p / chem). Un hôte qui lit un ancien projet doit traduire `condo-p-1` → `condo-np` + `ctype: 'p'` (10 µF / 16 V), `condo-p-2` → `ctype: 'chem'` (100 µF / 16 V). La nomenclature de Kablix écrit le vrai type d'après `ctype` (`capacitorDefOf`) : non porté.
364. ⏳ Modèle `capacitor` : briques seulement (τ, pas exact, Thévenin/Millman, armature chaude, hystérésis, claquage). Le calcul du réseau (sources, pull-up 65 kΩ, sortie de microcontrôleur 25 Ω, nœuds) reste à l'hôte ; ni Kablix ni l'éditeur ne lisent encore ce modèle.
365. ⏳ Inscription : largeur calculée aux chasses d'Arial (police « sans-serif » de Chrome sous Windows) au lieu de la mesure navigateur de Kablix ; 47 captures sur 48 au centième exact, `1.23µ` chimique 5,95 px contre 5,94 (test toléré à 0,011). Une autre police « sans-serif » (Linux, macOS) donnerait d'autres largeurs dans Kablix, pas dans le paquet.
366. ⏳ Lien `vmax` / `ctype` de l'inspecteur de Kablix (16 V proposé en passant sur un polarisé, 400 V sur le film) non porté : le paquet garde la valeur saisie. Suffixes `m µ n p` à la saisie non portés (le format n'en a pas).
367. ⏳ Condensateur : aide FR/EN de Kablix (`condo-np.md`) reprise telle quelle avec deux écarts notés sans correction — suffixes de saisie et propriété `angle` cités, absents du paquet ; les fiches `condo-p-1` / `condo-p-2` ne sont pas reprises.
368. ⏳ Condensateur : vues internes de Kablix (`condo-np-interne.svg`, `condo-p-interne.svg`) non portées par le format v2 ; fichiers gardés dans `components/source/condo-np/`.
369. ⏳ Frank : `condo-np` choisi comme lot sans lui (point 124), modèle NEUF `capacitor`.
370. ⏳ Suivant proposé, rien de commencé : prototypes `npn` / `pnp` (tout en propriétés, même module TO-92 et même modèle `bjt`), puis `transistor` avec son sélecteur de références, puis le boîtier TO-220. À confirmer ou réordonner.
371. ⏳ C6am côté Kablix : remplacer `<kablix-capacitor>` par `condo-np.kompix`, sur demande de Frank seulement.
372. ⏳ C6am : libellés, choix de `ctype` et propriétés du paquet `condo-np` en ES/ZH avant publication (EN et FR faits).
373. ⏳ Frank : recette F5 du cube façon FreeCAD (v2026.10.0.63) — dessin, taille, survol bleu, opacité 50 % au repos, flèches courbes, bouton cible, en thème clair et sombre (couleurs fixes de FreeCAD, sans suivre le thème).
374. ⏳ Frank : écarts restants à FreeCAD, à trancher — pas des flèches 90° (FreeCAD : 45°, réglable) ; pas de rond « retourner de 180° » (DotBackside) ; trièdre avec lettres X/Y/Z et nos couleurs de poignées ; traits de 1 px (FreeCAD 1,1) ; police Arial du navigateur ; bouton cible au lieu du menu ; libellés en majuscules traduits (FreeCAD : TOP/FRONT…).
375. ⏳ Frank : choix faits sans lui — couleurs fixes de FreeCAD (plus de suivi du thème VS Code) ; bloc de 132 px en haut à droite à 6 px du bord ; `setProjection()` gardé dans l'API sans bouton (plus de bascule orthographique / perspective à la souris).
376. ⏳ Cube façon FreeCAD : nouvelles chaînes « Rotate counterclockwise » / « Rotate clockwise » en ES/ZH avant publication ; « Orthographic », « Perspective », « View menu » retirées.
377. ⏳ Cube façon FreeCAD côté Kablix : recopie de `navcube.ts` (voir point 342), par la session Kablix.
415. ⏳ Frank : validation du transistor `pn2222a` (Béta, v2026.10.0.71) et des cotes du TO-92 choisies sans lui (corps Ø 4,8 × 3,8 de profondeur × 5 de haut, pattes carrées 0,45 au pas de 1,27 écartées jusqu'aux broches à 2,54, longueur 12,7).
416. ⏳ Frank : C6an ne livre que la référence figée `pn2222a` ; `npn`, `pnp` et `transistor` restent sans paquet. Le boîtier TO-92 est mis en commun dans `packages/kompix-core/scripts/lib/to92.ts` (`to92Drawing`, `packageText`, `to92Volume`, `to92PinGaps`) pour les références suivantes.
417. ⏳ Frank : nouveau modèle `bjt` (β, Vbe, Vce(sat), base plafonnée à 0,1 A, Ic max = β · Ib) en fonctions pures ; le graphe du circuit (Thévenin, sources) reste à l'hôte, comme pour `capacitor`.
418. ⏳ Frank : écart Vce(sat) — le paquet prend 0,2 V (valeur de simulation de Kablix), la table des références de Kablix (`transistors.mts` l. 98) dit 0,3 V. À trancher.
419. ⏳ Frank : rien ne grille (vcemax 40 V, icmax 0,6 A, pmax 0,625 W portés en information seulement, comme dans Kablix) ; règle de roue libre et PWM laissées à l'hôte.
420. ⏳ Inscription « PN 2222A » absente du volume (seulement sur le dessin 2D) : à décider (gravure, décalque).
421. ⏳ Aide FR/EN reprise telle quelle avec son image, écarts gardés : rien sur Vce(sat) ni Pmax, `angle` cité alors que le paquet ne l'a pas, « référence figée » alors que le type est `variant` dans Kablix.
422. ⏳ Vue interne (`npn-generique-interne.svg`) gardée dans les sources, non portée dans le paquet.
423. ⏳ Frank : choix du `pn2222a` comme vingtième composant nu fait de nuit, sans lui.
424. ⏳ C6an côté Kablix : remplacer `<kablix-transistor>` (référence `pn2222a`) par `pn2222a.kompix`, sur demande de Frank seulement.
425. ⏳ C6an : libellés et description du paquet `pn2222a` en ES/ZH avant publication (EN et FR faits).

## ne pas faire pour l'instant

---

# v2026.10.0.85 (Kompix Editor) — Bibliothèque de composants assemblables (Frank, 07/12/2026)

1. ✅ **Panneau « Bibliothèque »** dans l'éditeur d'ensemble (`.model3d.json` et `.kompix` à ensemble) : groupes Ma bibliothèque / Mécanique (`components/meca/`) / Électronique (`components/*.kompix`), vignette (`schema.svg`, ≤ 48 Ko, sinon icône), nom traduit, pastille Béta, recherche sans accents. Seuls les composants qui ont un volume sont proposés. Paquets embarqués dans le `.vsix` (`dist/library/`), réglage `kompixEditor.libraryFolders` (EN + FR), dossiers utilisateur lus en premier. Code : `packages/kompix-editor/src/library.ts`, `src/webview/library-panel.ts`.
2. ✅ **Insertion** : glisser du panneau dans la vue (point de chute = face visée ou sol, dessous de la boîte posé là, arrondi au mm ; lâché hors de la vue ou Échap = rien) ou double-clic (origine, décalé en X tant qu'il chevauche). Nom unique (`roue`, `roue-2`), axes nommés portés (`piece`), un pas d'annulation via `PoseDocument`. Cœur : `packages/kompix-core/src/insert.ts` (`insertComponent`, `kompixKey`).
3. ✅ **Format** : champ facultatif `kompix` d'une pièce (`type`, `version`, `props`, `center`, `axes`), pas de recopie du volume, documenté dans `docs/format-v2.md` (section « Composant de bibliothèque »), contrôlé par `validateModel3d`. Paquet introuvable → boîte grise de la taille enregistrée + avertissement qui nomme les types, rien de perdu.
4. ✅ **Inspecteur** d'une pièce insérée : type, version, propriétés du paquet modifiables (volume et axes suivent, seules les valeurs ≠ défaut écrites), épaisseur grisée, bouton « Ouvrir le paquet ».
5. ✅ **Défaut corrigé au passage** : vignettes SVG qui emploient `xlink:` sans le déclarer (HC-SR04) → image cassée ; la déclaration est ajoutée (`iconUri`, test dans `library.test.ts`).
6. ✅ **Tests** : `insert.test.ts` (kompix-core), `library.test.ts`, `document.test.ts` (insertion, annulation, rétablir, enregistrement, relecture, propriétés, paquet absent) ; banc à vraie souris section 19 (glisser vue de dessus, lâcher hors vue, double-clics, noms uniques, décalage, inspecteur, annulation, relecture, paquet introuvable) : « tout est vert ». **Contre-épreuve** : `main.ts` mis de côté → banc en échec (« panneau affiché » + exception), restauré → vert.
7. ✅ **Essai réel** (banc, vrais `Library` + `PoseDocument`) : ensemble vide → châssis 2 roues, deux moteurs TT, deux roues, servo, HC-SR04. Capture : `V:\Temp\claude\2b8d244f2998f3d0\adcc3b9e-6e56-462a-9d0b-ab144031937d\scratchpad\bibliotheque-robot.png` (scratchpad : peut disparaître au redémarrage ; copie régénérée par `npm run bench` dans `packages/kompix-editor/node_modules/.cache-bench/bibliotheque-robot.png`).
8. ✅ Typecheck, `npm test` (720/721, seul échec connu `led-strip.test.ts`), construction, `.vsix` `kompix-editor-2026.10.0.85.vsix` construit (pas installé), CHANGELOG (Nouveauté : Bibliothèque de composants), enregistrement et envoi sur `main` (84448e4).
9. ℹ️ **Rapprochement Kablix** : la forme du champ est celle d'une pièce `kompix` d'un document système de Kablix (`systemFromAssembly`, point 28 ; `buildKinematics` attend ses axes nommés, fournis par `modelAxes`).
10. ⏳ **Lot de recopie Kablix** (Kablix lu seulement, rien modifié) : lire le champ `kompix` d'une pièce de `model3d.json` (volume recalculé depuis le paquet, boîte grise si absent), le faire passer à `systemFromAssembly` / `buildKinematics`.
11. ⏳ **Export STL des composants** : `modelStl` saute les pièces `kompix` (à calculer depuis le paquet, lot suivant).
12. ⏳ **À reporter dans la recette, partie K** : ouvrir un `.model3d.json` → panneau Bibliothèque (Mécanique, Électronique), vignettes, Béta ; taper « hcsr » → HC-SR04 seul ; glisser le châssis dans la vue → posé au sol sous la souris ; double-clic deux fois sur le moteur TT → `moteur-dc` à l'origine puis `moteur-dc-2` décalé ; choisir une roue → partie Composant (type, version), changer le diamètre → la roue grandit, Ctrl+Z la remet ; « Ouvrir le paquet » ouvre `roue.kompix` ; Ctrl+Z après une insertion → la pièce disparaît en un pas ; enregistrer, fermer, rouvrir → identique ; renommer le type dans le fichier → boîte grise + avertissement, rien de perdu ; ajouter un dossier dans `kompixEditor.libraryFolders` → groupe « Ma bibliothèque » en tête.

---

# v2026.10.0.84 (Kompix Editor) — Recette B1.6 et B1.7 : roulement, repères du châssis (Frank, 07/12/2026)

1. ✅ **B1.6 — Roulement** : `components/meca/palier.kompix` devient `components/meca/roulement.kompix` (type `roulement`, version 2026.12.0, Béta, « Ball bearing » / « Roulement »). L'ancien fichier est déplacé dans `A Examiner/components/meca/palier.kompix`. `build-meca.ts`, `meca.test.ts`, banc (section 16) et `docs/bibliotheque.md` à jour.
2. ℹ️ **Alias de lecture** `palier` → `roulement` : `TYPE_ALIASES` et `canonicalType()` dans `packages/kompix-core/src/system.ts` ; `readSource` et le contrôle des rôles (`roles.ts`) passent par lui. Un montage qui nomme encore `palier` s'ouvre et s'enregistre sous `roulement`. Frank : garder l'alias ou le retirer plus tard ?
3. ✅ **B1.7 — Châssis 2 roues** (version 2026.12.0, Béta) : les trous de vis du moteur TT sont parallèles à l'arbre, donc **ajout de quatre équerres de 3 mm** (`equerre-gauche-int/ext`, `equerre-droite-int/ext`), à découper avec la plaque, chacune avec 2 trous Ø 3 (8 trous en tout). Écart à la consigne : la « pièce qui porte le trou » des fixations moteur est l'équerre intérieure, pas la plaque.
4. ✅ **Trous ajoutés sur la plaque** : découpe de servo SG90 (23,2 × 12,6) et ses 2 trous Ø 2,2 ; lumières des équerres raccourcies à 13,2 mm. Passage de fils Ø 12 et trous de roue folle gardés. HC-SR04 sans trous (il se monte sur le palonnier du servo).
5. ✅ **18 axes**, tous au centre du trou et portés par leur pièce (`piece`) : `moteur-gauche`, `moteur-droit`, `roue-folle` (noms et places inchangés), `moteur-{gauche,droit}-fixation-{1,2}`, `roue-gauche`, `roue-droite`, `roue-folle-1/2`, `servo`, `servo-fixation-1/2`, `bord-avant`, `bord-arriere`, `bord-gauche`, `bord-droit`. Tableau complet dans `docs/bibliotheque.md` (section « Châssis 2 roues : pièces et axes »).
6. ✅ **Tests** (`meca.test.ts`) : chaque axe de trou à ≤ 0,05 mm du cercle trouvé par `anchor.ts` sur le maillage réel, les 4 bords trouvés en arête ; assemblage des deux côtés : moteur en Coaxial `fixation-1` puis `fixation-2` (concordance ≤ 0,05 mm), roue en Coaxial sur l'arbre, face intérieure de la roue hors du châssis et des équerres.
7. ✅ **Défaut corrigé — triangulation** (`fabrication.ts`, `bridge()`) : un pont se raccordait à la mauvaise copie d'un sommet doublé (découpe servo + trou servo), la plaque perdait 3213 mm² à l'export STL/SVG. Test de non-régression dans `fabrication.test.ts`, contre-épreuve faite (échoue sans la correction).
8. ✅ **Défaut corrigé — ancrage** (`anchor.ts`, `pickAnchor`) : sur une plaque à coins arrondis, un clic sur un côté droit donnait un faux cercle R 96 passant par les quatre coins. Garde-fou : chaque corde ≤ 60° du cercle ajusté. Test dans `anchor.test.ts`, contre-épreuve faite.
9. ℹ️ Limite : un clic sur un coin arrondi donne une arête (le coin fait partie de la même chaîne que les côtés, raccord tangent), pas le cercle R 8.
10. ✅ Captures avant/après : `V:\Temp\claude\2b8d244f2998f3d0\dd511bd5-5ff2-453e-b9a7-e0f87eb32e2b\scratchpad\chassis-avant.png`, `V:\Temp\claude\2b8d244f2998f3d0\dd511bd5-5ff2-453e-b9a7-e0f87eb32e2b\scratchpad\chassis-apres.png` (scratchpad : peuvent disparaître au redémarrage).
11. ✅ Typecheck, `npm test` (704/705, seul échec connu `led-strip.test.ts`), construction, banc vert, CHANGELOG (Modification : Bibliothèque mécanique ; Correction : Fabrication, Création d'axes), enregistrement et envoi sur `main` (1145ccc). Pas de `.vsix` installé.
12. ⏳ **Lot de recopie Kablix** (Kablix lu seulement, rien modifié) : `scripts/verify-vue3d.mjs` ligne 307 lit le type `palier` → passer à `roulement` ; recopier `components/meca/roulement.kompix` et `components/meca/chassis-2-roues.kompix` (2026.12.0) ; alias `palier` → `roulement` à la lecture si Kablix lit des montages anciens ; corrections de `fabrication.ts` (`bridge`) et `anchor.ts` (garde-fou des cordes) si Kablix en a une copie. Le démonstrateur `robot-deux-roues` lit `moteur-gauche`, `moteur-droit`, `roue-folle` : noms et places inchangés, il reste compatible (à revérifier visuellement avec les équerres).
13. ⏳ **À reporter dans la recette** (B1.6) : ouvrir la bibliothèque mécanique → « Roulement » (« Ball bearing » en anglais), plus de « Palier » ; ouvrir un montage qui nomme encore `palier` → aucune erreur, enregistrer → le fichier dit `roulement`.
14. ⏳ **À reporter dans la recette** (B1.7) : ouvrir `chassis-2-roues` → plaque, quatre équerres, découpe servo visibles ; liste des axes : 18 axes, chacun « Porté par » sa pièce ; survoler un trou de fixation moteur avec « Ajouter un axe » → cercle Ø 3 au même endroit que l'axe existant ; poser un moteur TT en Coaxial `moteur-gauche-fixation-1` puis `-fixation-2` → trous concordants ; roue en Coaxial sur l'arbre → la roue tourne hors du châssis ; clic sur un côté de la plaque → « milieu d'arête » au milieu du côté ; export STL/SVG de la plaque → aucune matière manquante autour de la découpe servo.

---

# v2026.10.0.83 (Kompix Editor) — création d'axes et points d'ancrage (Frank, 06/12/2026)

1. ✅ **Création à la souris** : bouton « Ajouter un axe » dans l'inspecteur (pièce choisie), puis clic dans la vue. Au survol, un repère jaune (point, direction, cercle ou segment) et une bulle (« face », « cercle Ø 8 mm », « milieu d'arête »). Clic sur une face → axe normal au centre de la zone ; près d'un bord de trou ou d'un cercle → axe au centre du cercle ; près d'une arête droite → axe au milieu de l'arête, **Maj** → au bout le plus proche. Échap quitte le mode sans rien créer.
2. ✅ **Méthode de détection** (`packages/kompix-core/src/anchor.ts`, nouveau) : sommets soudés à 1e-4 mm ; arête vive = bord libre ou angle entre faces > 30° ; tolérance de clic = 6 px convertis en mm. Arête vive cliquée → la chaîne est suivie (virages < 45°). **Cercle** si ≥ 5 points et arc ≥ 60° : plan par analyse en composantes principales, puis ajustement de Kåsa (moindres carrés algébriques) ; accepté si l'écart quadratique moyen et l'écart au plan valent au plus max(0,02 mm ; 1 % du rayon). Sinon **arête droite** (alignement à 2° près). **Face** : zone lisse ; plane si normales à 2° près ; **cylindre** si normales ⟂ à l'axe à 5° près (plus petit vecteur propre, méthode de Jacobi) et Kåsa ≤ max(0,02 ; 2 % du rayon), centre posé à mi-longueur.
3. ✅ **Nom, direction, coordonnées** : nom par défaut `axe1`, `axe2`… avec suggestions usuelles (`pose`, `arbre`, `alesage`…) dans la liste du champ ; direction ramenée à x/y/z/−x/−y/−z la plus proche (note si l'écart dépasse 1°) ; coordonnées arrondies au 1/100 mm. Suppression par « Supprimer l'axe ». Tout passe par l'hôte (`axisOp` → `PoseDocument`) : annulable, enregistré, relu, validé.
4. ✅ **Stockage choisi : champ facultatif `piece` de l'axe** (`assemblies.<e>.axes.<nom>.piece`), coordonnées toujours dans le repère de l'assemblage. L'axe suit sa pièce quand elle bouge ou tourne (`setPose` → `carryAxes`) ; pièce supprimée → l'axe reste, liaisons orphelines retirées. Seule la première pièce d'un nom donné porte des axes. `validate.ts` contrôle que `piece` nomme une pièce de l'assemblage. Kablix ignore le champ (format v2 inchangé pour lui) ; documenté dans `docs/format-v2.md`.
5. ✅ **Axes créés utilisables partout** : Plaquer, Coaxial, Aligner, Superposer et liaisons les voient comme les autres. Aligner/Superposer passent désormais par l'hôte (`alignAxisModel`) : la pièce porteuse glisse avec son axe, un seul pas d'annulation.
6. ✅ **Tests** : `anchor.test.ts` 10/10 (face, arête, bout, bord du trou du 608ZZ : centre à 0,05 mm près, Ø 8 et Ø 22 ; paroi de l'alésage en cylindre ; axe porté qui suit ; Coaxial entre deux axes créés) ; `document.test.ts` (+2) ; `npm test` vert sauf `led-strip.test.ts` (connu). Banc à vraie souris (section 18) : survol « circle Ø 8 mm », trou → (20 ; 0 ; 7) porté par la pièce, face, arête, Maj = bout, Échap, suppression — tout vert.
7. ✅ **Contre-épreuve** : `main.ts`/`html.ts`/`protocol.ts` mis de côté (stash étiqueté, appliqué par SHA puis retiré) → 3 échecs du banc (Aligner, Superposer, `#add-axis` absent). Code rétabli.
8. ✅ **Essai réel** sur une copie de `components/imports/essai.model3d.json` (`C:/tmp/kompix-nuit4/essai/essai-axes.model3d.json`, réduite au HC-SR04 et au 608ZZ), script `C:/tmp/kompix-nuit4/essai-reel.ts`, page réelle de l'extension, clics CDP : `pose` sous le HC-SR04 → {x 55,21 ; y −31,86 ; z 3,5 ; dir z inverse ; porté par HC-SR04} (dessous du circuit, les broches descendent à 0) ; `alesage` coaxial au trou du 608ZZ → rayon 3,99999998 (**Ø 8**), écart 5e-8, {x −79 ; y 0 ; z 7 ; dir z}. Relu, `validateModel3d` : 0 erreur. Capture : `C:/tmp/kompix-nuit4/essai-axes.png`. `components/imports/` non touché.
9. ✅ Construction, typecheck, banc, `.vsix` construit (`kompix-editor-2026.10.0.83.vsix`, non installé), CHANGELOG (« Création d'axes »), enregistrement et envoi sur `main`.
10. ⏳ Limites : pas de direction libre (le format n'a que x/y/z ±) ; un axe aligné dans une autre direction est refusé (« tourner la pièce d'abord ») ; changer l'échelle ou l'axe vertical d'un maillage ne déplace pas ses axes ; copies miroir et pièces de même nom (hors la première) sans lien `piece`.
11. ⏳ À reporter dans la recette, partie K : choisir une pièce, « Ajouter un axe », survoler → repère jaune et bulle ; créer un axe par une face, par le bord d'un trou (Ø affiché juste), par une arête (milieu, puis Maj = bout) ; renommer (`pose`, suggestions) ; supprimer ; Ctrl+Z / Ctrl+Y de chaque geste ; enregistrer, rouvrir → axes présents, « Porté par … » affiché ; déplacer la pièce → l'axe suit ; Coaxial entre deux axes créés sur deux pièces → la pièce se place, un seul Ctrl+Z.
12. ℹ️ Recette B1.7 : châssis absent de `components/imports/`, aucun composant châssis cette nuit.

---

# v2026.10.0.82 (Kompix Editor) — STEP d'origine archivé dans le paquet (Frank, 06/12/2026)

1. ✅ **Archive `.stpZ`** (`packages/kompix-core/src/source.ts`, nouveau) : à l'import d'un STEP, le fichier d'origine est rangé en gzip sous `sources/<nom>.stpZ` (`gzipStep` / `gunzipStep` sur `CompressionStream` natif, aucune dépendance neuve, lock non touché ; nom simplifié et unique par `uniqueSourcePath`). Un `.scad` importé est gardé tel quel sous `sources/<nom>.scad` (point 42).
2. ✅ **FreeCAD lit le `.stpZ`** : vérifié dans `C:/Program Files/FreeCAD/Mod/Import/Init.py` (type « STEPZ Zip File Type (*.stpZ *.stpz *.STPZ) », module `stepZ.py`, gzip) et par un essai réel (`freecadcmd`, `C:/tmp/kompix-nuit3/freecad/lire.py`) sur le `.stpZ` de WC1602A : `valide=True solides=1 boite=80.00 x 36.00 x 15.00`.
3. ✅ **Lien pièce → source** : champ facultatif `meshSource: { file, piece? }` de `AssemblyPiece` (`model3d.ts`), posé par `stepToPieces` (`piece` = id de la pièce dans la découpe par couleur, stable d'une lecture à l'autre). `validateModel3d` contrôle : objet avec `file`, sous `sources/` en `.stpZ` ou `.scad`, présent dans l'archive, `piece` chaîne, et `mesh` obligatoire. Décrit dans `docs/format-v2.md`.
4. ✅ **Commande « Refaire le maillage depuis le STEP… »** (`kompixEditor.remeshFromStep`, éditeur Kompix ouvert) : choix du STEP s'il y en a plusieurs, quatre finesses (corde de 0,2 mm à 0,005 mm, angle de 0,5 à 0,08 rad, affiché en degrés ; `tessellationParams` → `linearDeflectionType: 'absolute_value'` d'occt-import-js 0.0.23), `stepRemesh` refait les GLB, UNE annulation (`replaceMeshes`), message des tailles avant/après et des pièces introuvables. La retessellation était possible : faite.
5. ✅ **Paquet, enregistrement, sauvegarde de secours** (`document.ts`) : table `sources` à part (rien envoyé à la webview), `carried()` = maillages ∪ sources pour `bytes()`, `markSaved`, `sideFiles`, `orphanSideFiles` ; `addMeshes` reçoit la source avec ses maillages et l'annule avec eux. Même comportement accepté que le point 8 : un import annulé après enregistrement laisse son fichier source dans le paquet tant qu'il n'est pas réenregistré ; la sauvegarde de secours d'un `.model3d.json` n'emporte pas ses fichiers voisins (inchangé).
6. ✅ **Kablix ne casse pas** (lecture seule de `src/systemeVolumes.ts`) : `volumeDePaquet` ne lit que `manifest.json`, `model3d.json` et les fichiers cités par `p.mesh` ; `sources/…` est ignoré, `meshSource` aussi par `volumeLisible`.
7. ✅ **Mesures** (19 STEP de `components/imports/` hors `0-Réserve`, script `C:/tmp/kompix-nuit3/mesures.mjs`, tableau `C:/tmp/kompix-nuit3/mesures.md`) : **14 654 Ko → 2 498 Ko (×5,9)**, tous relus octet pour octet, gzip en 2 à 148 ms. Exemples : roue 65 mm 5 425,6 → 940,8 Ko ; HC-SR04 2 397,4 → 404,7 ; écran ILI9341 1 672,6 → 269,0 ; WC1602A 316,7 → 57,3 ; roulement 608ZZ 38,4 → 7,9.
8. ✅ **Tests** : `source.test.ts` (7 : aller-retour gzip, vrais STEP de `imports/`, chemins, finesse, lien + validation + paquet, validation de `meshSource`, remaillage plus fin = plus de triangles et absents dits) ; `document.test.ts` (+2 : STEP archivé dans le paquet, `.scad` voisin d'un `.model3d.json`). Suite : kompix-core 371/371, éditeur 315/316 (échec connu `led-strip.kompix`) ; typecheck vert.
9. ⏳ Un `.scad` est gardé seul : ses `include`/`use` ne suivent pas ; pas de remaillage depuis un `.scad` (la commande ne vise que les STEP).
10. ⏳ Chemin `.projix` de Kablix (`system/`) : pas de source archivée ni de lien, inchangé.
11. ⏳ Aucune action dans l'inspecteur : la commande de la palette suffit pour l'instant.
12. ⏳ À reporter dans la recette, partie K : « Importer… » un STEP (`608ZZ_Ball_Bearing.step`) puis enregistrer → le `.kompix` contient `sources/608zz-ball-bearing.stpZ` (ouvrir le paquet comme un zip ; le `.stpZ` s'ouvre dans FreeCAD) ; Ctrl+Z de l'import avant enregistrement → la source part avec les pièces ; commande « Refaire le maillage depuis le STEP… », finesse « Très fin » → message des tailles, alésage plus lisse, Ctrl+Z rend l'ancien maillage ; « Importer… » un `.scad` → `sources/<nom>.scad` dans le paquet ; ouvrir le composant dans Kablix → aucun changement.
13. ✅ CHANGELOG (Import de pièces), buildNumber 2026.10.0.82, `.vsix` construit (pas installé, nuit).

# v2026.10.0.81 (Kompix Editor) — GLB compressé pour les maillages (Frank, 06/12/2026)

1. ✅ **Écriture GLB dans kompix-core** (`packages/kompix-core/src/glb.ts`, nouveau : `writeGlb`, `readGlb`, `glbToMm`, `glbBox`, `trianglesBounds`) : un nœud nommé par pièce, une matière PBR par couleur (rugosité 0,65, métal 0, deux faces ; sans couleur = matière `kompix:sans-couleur`), couleurs passées en linéaire comme le veut glTF. Sommets fusionnés (1e-4 mm), triangles dégénérés retirés, normales lissées sous 30° (pondérées par l'aire), indices réordonnés (`reorderMesh`). Marque `asset.extras.kompix` (mm, Z en haut) ; un GLB d'ailleurs reste à la norme (m, Y en haut).
2. ✅ **Compression meshopt** (`EXT_meshopt_compression`, filtre octaédrique pour les normales) : dépendance `meshoptimizer` 1.1.1 (MIT, de l'auteur de meshopt ; three.js sait déjà la décoder avec `MeshoptDecoder`, aucun WASM de plus à télécharger). **Quantification** (`KHR_mesh_quantization`) : positions en entiers 16 bits seulement si le pas tient au 1/100 mm (pièce ≤ 655 mm), sinon flottants ; normales sur 8 bits. Mesuré : écart max 0,0008 mm (roue 65 mm), 0,0002 mm (roulement), 0,0007 mm (carte LCD). **Draco écarté** : décodeur WASM lourd (300 Ko et plus) à embarquer en plus, compression avec perte sur la topologie, et meshopt fait déjà mieux en taille ici avec un décodeur déjà présent dans three.js. `readGlb` refuse un GLB Draco avec un message.
3. ✅ **Import → `.glb` sous `meshes/`** : STL, 3MF et `.scad` (`sendTriangles` de `extension.ts`, nouveau `stlTriangles` qui lit aussi les couleurs Magics), STEP (`stepToPieces` asynchrone, `step.ts` : option `triangles` qui garde la **couleur de chaque face**, `occtFaceColors` ; chemin `.projix` de Kablix inchangé, toujours en STL). Les anciens `.stl` restent lus tels quels.
4. ✅ **Commande « Convertir les maillages en GLB »** (`kompixEditor.convertMeshesGlb`, éditeur Kompix ouvert) : chaque STL cité passe en GLB, couleurs comprises, réglages de pièce gardés, UNE annulation (`PoseDocument.replaceMeshes`) ; message des tailles avant/après. Défaut corrigé en route : enregistrer, annuler, réenregistrer perdait le fichier rendu par l'annulation (`bytes()` et `markSaved` le reprennent).
5. ✅ **Visionneuse** (`mesh-geometry.ts`) : `GLTFLoader` + `MeshoptDecoder`, positions quantifiées remises en flottants avant la pose (sinon tronquées), normales et indices du fichier gardés (le rond reste rond). Couleurs de sommet si la pièce a plusieurs couleurs ; une seule couleur → `fill` de la pièce, réglable. CSP de la page : `'wasm-unsafe-eval'` (le décodeur est en WASM). Sélection par pièce inchangée.
6. ✅ **GLB rendu au sélecteur d'import** (bouton, Maj-glisser, clic droit) : `glbToPieces` donne une pièce par nœud, noms uniques, couleurs gardées dans la pièce, une seule annulation. Chaînes EN et FR à jour.
7. ✅ **Export STL de l'ensemble** (point 42) : les pièces GLB et STL y entrent, posées comme dans la vue (`modelStl(model, assembly, meshes)`, `meshLocalTriangles` : échelle, Y → Z, centre de boîte ; lecture dans `meshTriangleFiles` de `fabrication-commands.ts`). Seul un maillage illisible (ou `.gltf`) est laissé de côté, et dit.
8. ✅ **Mesures** sur `components/imports/` hors `0-Réserve` (copie en lecture seule, script `C:/tmp/kompix-nuit2/mesures.mjs`, tableau complet `C:/tmp/kompix-nuit2/mesures.md`) : 44 fichiers, **18 091 Ko en STL → 2 327 Ko en GLB (×7,8)**. Exemples : `292-lcd-backpack` 115 384 triangles, 5 634 → 601 Ko en 0,9 s ; roue 65 mm 20 346 triangles, 994 → 128 Ko en 0,16 s ; roulement 608ZZ 94 → 16 Ko ; `engrenage.stl` (ASCII) 555 → 16,5 Ko ; STEP du 7 segments 59 → 19,5 Ko. Conversion STL → GLB : 2 à 870 ms ; STEP → GLB : 0,2 à 6,3 s, le temps est celui d'OpenCascade.
9. ✅ **Capture avant/après** d'une pièce ronde dans la vraie visionneuse (Chrome headless, `C:/tmp/kompix-nuit2/capture.ts`) : `C:/tmp/kompix-nuit2/608zz-avant-stl.png` (96 Ko, facettes visibles dans l'alésage) et `C:/tmp/kompix-nuit2/608zz-apres-glb.png` (16 Ko, alésage lisse).
10. ✅ **Tests** : `glb.test.ts` (6 : écrit puis relu, compression effective, quantification, couleurs, noms, Draco refusé), `step-pieces.test.ts` (GLB, couleurs de face, import GLB, ancien STL validé par `validateModel3d`), `mesh-convert.test.ts` (glb accepté, gltf refusé, `stlTriangles`), `fabrication.test.ts` (ensemble avec pièce maillée), `mesh-geometry.test.ts` (2 GLB), `document.test.ts` (conversion : une annulation, enregistrer → annuler → enregistrer rend le STL). Banc Chrome : nouveau contrôle « GLB compressé décodé dans la page », contre-épreuve faite (sans `'wasm-unsafe-eval'` → rouge). Suite : kompix-core 364/364, éditeur 313/314 (échec connu `led-strip.kompix`) ; typecheck et banc verts.
11. ⏳ **Kablix ne lit pas encore ce GLB** (lecture seule de `src/systemeVolumes.ts` : il transmet bien les `.glb` des paquets, `formatMaillage`). Lot de recopie Kablix : lecture GLB + MeshoptDecoder. Fichiers : `package.json` (dépendance `meshoptimizer` 1.1.1) ; `src/webview/mecanique/scene3d.mts`, `geometrieMaillage` (`setMeshoptDecoder(MeshoptDecoder)`, positions passées en Float32 AVANT `applyMatrix4` sinon les Int16 quantifiés sont tronqués, normales et indices gardés, matière `kompix:sans-couleur` en gris et couleur de pièce s'il n'y a qu'une couleur — modèle : `mesh-geometry.ts` de Kompix Editor) ; `src/webview-html.ts` (CSP `'wasm-unsafe-eval'` de la page mécanique) ; bancs de la scène 3D.
12. ⏳ **Frank : `npm install`** dans Kompix Editor pour inscrire `meshoptimizer` (dépendance neuve de kompix-core) dans `package-lock.json` — le lock, déjà modifié chez toi, n'a pas été touché ; la construction marche (paquet déjà présent dans `node_modules`).
13. ⏳ Bundle de la webview : l'encodeur meshopt y entre aussi (import de kompix-core), environ 24 Ko inutiles ; à séparer si la taille gêne.
14. ⏳ À reporter dans la recette, partie K : « Importer… » `608zz_ball_bearing.stl` → pièce `.glb` sous `meshes/`, alésage lisse ; « Importer… » un `.glb` multi-pièces → une pièce par nœud, noms et couleurs gardés, Ctrl+Z retire tout ; commande « Convertir les maillages en GLB » sur un composant à STL → message de tailles, Ctrl+Z rend les STL, enregistrer puis rouvrir ; « Exporter en STL » de l'ensemble avec une pièce importée → la pièce est dans le STL, à sa place.
15. ✅ CHANGELOG (Fabrication, Import de pièces), buildNumber 2026.10.0.81, `.vsix` construit (pas installé, nuit).

# v2026.11.5.450 — Priorité de nuit changée : recette puis assemblage (Frank, 07/12/2026)

1. ✅ **Plan commun** `C:/Users/Frank/.claude/nuit/plan-assemblage.md` : décisions de Frank du 07/12, existant (gestes de contrainte, liaisons, axes v.83), règles.
2. ✅ **Cinq consignes** dans `C:/Users/Frank/.claude/nuit/a-lancer/`, passées devant `.50` : `kompix_editor.10.md` (recette B1.6 roulement, B1.7 repères du châssis), `.11.md` (bibliothèque de composants assemblables), `.12.md` (contraintes sur les arêtes et par liaison), `.13.md` (cartes Uno, Mega, Pico en 3D), `.14.md` (contraintes gardées, robot type araignée assemblé depuis la bibliothèque). `.12` et `.14` reprennent le lot manquant s'il n'est pas fait.
3. ✅ Todo : section « Priorité de nuit (Frank, 07/12/2026) » en tête de la partie Kompix Editor ; celle du 06/12 passe après.
4. ✅ Recette relue : seules B1.6, B1.7 (Kompix Editor) sont à corriger ; B1.9 attend Frank ; A5.3, A7.2, A7.3, A8.1 déjà traités côté Kablix (v440, v445).
5. ℹ️ Lot sans code : pas de `.vsix`, pas d'entrée au CHANGELOG. `Recette mécatronique.md` non enregistré (modifié par Frank).

# v2026.11.5.449 — Plan de nuit retouché : modèles importés (Frank, 06/12/2026)

1. ✅ **Plan commun** `C:/Users/Frank/.claude/nuit/plan-imports.md` : décisions de Frank (composants de `imports/` seulement, hors `0-Réserve` ; GLB + STEP archivé + création d'axes ; couleurs gardées ; composants dessinés par Frank à venir dans `imports/`), chemins, licences, fichiers à ne pas toucher.
2. ✅ **Cinq consignes** dans `C:/Users/Frank/.claude/nuit/a-lancer/` : `kompix_editor.1.md` (STEP par solide), `.2.md` (GLB meshopt), `.3.md` (STEP archivé `.stpZ`), `.4.md` (création d'axes), `.50.md` (un composant importé par lot, se redépose en `.51`, `.52`… tant qu'il en reste).
3. ✅ Todo : section « Priorité de nuit (Frank, 06/12/2026) — modèles importés » (partie Kompix Editor), liste des 17 composants ; suite C6 suspendue.
4. ℹ️ Lot sans code : pas de `.vsix`, pas d'entrée au CHANGELOG. `components/imports/` et `Recette mécatronique.md` non enregistrés (attente de Frank).

# v2026.10.0.80 (Kompix Editor) — STEP découpé par solide, couleurs gardées (Frank, 06/12/2026)

1. ✅ **Import éditeur (`stepToPieces`) : une pièce par couleur dans un nœud.** Option neuve `decouper: 'noeud' | 'couleur' | 'solide'` de `stepToSystem` (`kompix-core/src/step.ts`, fonction `split`) ; `stepToPieces` passe `couleur` par défaut. Les rôles (`servo:S1`…) gardent leurs règles.
2. ✅ **Noms** : une seule couleur dans le nœud → nom du nœud (comme avant) ; sinon nom commun des solides du groupe, à défaut `<nœud>-<rrggbb>` (`<nœud>-sans-couleur`) ou `<nœud>-<n>` (`solide`) ; uniques dans le nœud (`-2`…), id par la règle commune, `parseRole` inchangé.
3. ✅ **`.projix` inchangé** : défaut `noeud`, tests D8a/D8b verts tels quels (`step.test.ts` 14/14). `docs/step.md` : section « Découpe des solides d'un nœud ».
4. ✅ **Couleurs justes (défaut trouvé en route)** : OpenCascade rend les couleurs en LINÉAIRE (`COLOUR_RGB` 0,627 → 0,353 ; bleu du HC-SR04 0,05/0,33/0,68 → 0,004/0,09/0,42) ; l'import éditeur les mettait telles quelles, donc trop sombres. `linearHexToSrgb` remet la couleur du fichier dans `fill` et le nom. `extra.couleur` du `.projix` laissé linéaire.
5. ✅ **Groupés, une annulation** : toutes les pièces d'un STEP vont dans le même ensemble, `pos` = centre de boîte en coordonnées du fichier (pose relative conservée), `addMeshes` = une entrée d'historique (vérifié sur l'essai : 25 → 26 → Ctrl+Z 25 ; 26 → 39 → Ctrl+Z 26).
6. ✅ **Tests** (`step-pieces.test.ts`) : STEP simulé (nœud à solides de couleurs différentes, solides sans nom, sans couleur, de même couleur, nommés ; découpes `solide` et `noeud`) + 5 vrais fichiers de `components/imports/` en lecture seule (sautés s'ils manquent, dossier hors git). Relevé, découpe `couleur` :
   - `led-ring/1463 16x NeoPixel Ring.step` : 17 solides → **1 pièce** `16x NeoPixel Ring v3` `#a0a0a0` — le fichier Adafruit donne la MÊME couleur aux 16 LED et à la carte.
   - `hcsr04/HC-SR04_couleurs.step` : 167 → **13** (un nœud par sous-ensemble : PCB `#0d55ad`, transducteurs `#ccced4`, quartz, broches, connecteur, boîtiers et pattes de CI, grilles, feutres noirs, sérigraphie ; 7 sans couleur dans le fichier).
   - `lcd/WC1602A.step` : 1 → **1** (sans couleur).
   - `7seg/1.2in 7 Segment Display.step` : 49 → **4** (boîtier `#f6f6f3`, 16 broches `#a0a0a0`, 4 points `#ff968e`, 28 segments `#f7766a`).
   - `0-Réserve/moteur-dc/3777 TT Motor.step` (lecture seule) : 8 → **5** (deux demi-carters jaunes `#fff985` ensemble, axe, pièces gris clair, pièce noire `#161616`, 2 cosses).
   - Suite : kompix-core 353/353 ; éditeur 310/311 (échec connu `led-strip.kompix`, 12 LED chez Frank). Typecheck vert. Banc Chrome non rejoué (visionneuse non modifiée).
7. ✅ **Essai réel** sur une copie de `essai.model3d.json` (`C:/tmp/kompix-nuit1/essai/`) : anneau + HC-SR04 importés, 25 → 39 pièces, `validateModel3d` sans erreur, enregistré puis relu valide. Captures de la vraie visionneuse : `C:/tmp/kompix-nuit1/essai/led-ring.png`, `C:/tmp/kompix-nuit1/essai/hcsr04.png`.
8. ⏳ **Frank — variante choisie** : par (nœud, couleur) plutôt que par solide : nombre de pièces raisonnable (7 segments 4 au lieu de 49, moteur TT 5 au lieu de 8), couleurs justes. Revers : l'anneau reste UNE pièce grise, faute de couleur des LED dans le fichier. `stepToPieces(…, 'solide')` existe (17 pièces pour l'anneau) mais n'est pas proposé dans l'interface : à ajouter (réglage ou bouton « Séparer ») si Frank le veut.
9. ⏳ **Couleurs par face** (`brep_faces`) non lues par la découpe : le boîtier du 7 segments a 2 faces sombres (`#191919`, la façade) qui sortent blanches. ✅ Repris en v2026.10.0.81 : le GLB porte la couleur de chaque face (la façade sort en gris foncé `#595959`, 2 triangles, dans la pièce blanche).
10. ⏳ **Kablix** : `extra.couleur` d'un `.projix` issu d'un STEP est linéaire (trop sombre) ; à corriger côté Kablix (D8) ou dans `stepToSystem`, décision de Frank.
11. ⏳ À reporter dans la recette, partie K : « Importer… » `1463 16x NeoPixel Ring.step` → 1 pièce gris clair ; `HC-SR04_couleurs.step` → 13 pièces, carte bleue, transducteurs gris clair ; `3777 TT Motor.step` → 5 pièces, carter jaune vif ; Ctrl+Z retire tout l'import d'un coup.
12. ✅ CHANGELOG (Import de pièces), buildNumber 2026.10.0.80, `.vsix` construit (pas installé, nuit).

# v2026.10.0.79 (Kompix Editor) — Un seul bouton « Importer… », plus de questions, réglages dans les propriétés (Frank, 06/12/2026)

1. ✅ **Plus aucune question à l'import** (bouton, Maj-glisser, clic droit, commande OpenSCAD) : mm, Z en haut, pièce pleine, ensemble affiché sinon le premier (`IMPORT_DEFAULTS`, `importAssembly` dans `kompix-core/src/mesh.ts`). Aucun champ nouveau au format : `meshScale`, `meshUp`, `habillage` existaient déjà et passent par `validateModel3d`.
2. ✅ **Réglages dans les propriétés** : liste « Unité » (mm/cm/m/in/autre) liée à l'échelle dans l'inspecteur (`html.ts`, `webview/main.ts`) ; échelle, axe vertical et Décor déjà annulables (Ctrl+Z), enregistrés, relus.
3. ✅ **Bouton « Importer… »** (ex « Importer un maillage… ») : STL, 3MF, STEP/STP, SCAD. `.scad` : même chemin que la commande OpenSCAD (`renderScad` dans `fabrication-commands.ts`, message + bouton si OpenSCAD absent) ; `.scad` lâché depuis le système : écrit dans un dossier temporaire puis rendu. Clic droit de l'Explorateur : `.scad` ajouté.
4. ✅ **STEP = assemblage** : `stepToPieces` (`kompix-core/src/step-pieces.ts`, nouveau) réutilise `stepToSystem` (`recentrer`) : une pièce maillée par pièce du STEP, nom, couleur (`fill`), place (`pos` = centre de boîte), chemins uniques ; ajoutées par `PoseDocument.addMeshes` en une seule entrée d'historique. `stlBox` lit STL binaire et ASCII.
5. ✅ Chaînes : base EN, FR à jour (`bundle.l10n.fr.json`), clés obsolètes des questions retirées.
6. ✅ Tests : `step-pieces.test.ts` (STEP simulé multi-pièces, `robot-mini.step` réel, chemins pris, problèmes, STL ASCII, valeurs par défaut) ; `document.test.ts` (`addMeshes` une annulation + relecture, propriétés changées puis relues). Suite : tout vert sauf `led-strip.test.ts` (attend 10 LED, `led-strip.kompix` modifié chez Frank en a 12). Typecheck et banc Chrome verts.
7. ✅ Essai réel sur une copie de `essai.model3d.json` (scratchpad) : `Servo-sg90.step` et `WC1602A.step` → 1 pièce chacun (un seul solide dans le fichier), `engrenage.scad` → 21,99 × 21,99 × 5 mm par OpenSCAD ; 19 → 22 pièces, document valide, axe Y + Décor relus après enregistrement.
8. ✅ Tranché par Frank (« on garde les couleurs ») et fait en v2026.10.0.80 (STEP découpé par couleur). Constat d'origine : des solides SANS nom sous un même nœud étaient réunis en une pièce (`3777 TT Motor.step` : 8 solides → 1 pièce, couleur du premier ; `16x NeoPixel Ring` : 17 → 1).
9. ✅ glTF (`.glb`) non remis dans le sélecteur : retiré exprès en v2026.10.0.74 (test `glTF retiré de l'import`). Remis en v2026.10.0.81 (GLB : une pièce par nœud, noms et couleurs gardés) ; le `.gltf` reste refusé.
10. ✅ Recette : K6.13 à K6.17 ajoutés (fichier non enregistré, modifié chez Frank).

# v2026.11.5.448 — Todo et recette communs avec Kompix Editor (Frank, 06/12/2026)

1. ✅ **Todo unique** : la liste « à faire » de Kompix Editor devient la partie « Kompix Editor » de ce fichier (numéros de points gardés, renvois « point N du `todo.md` de Kompix Editor » toujours valables) ; son journal (v2026.10.0.2 à .77) suit celui de Kablix, titres marqués `(Kompix Editor)`.
2. ✅ **Recette unique** : `kompix_editor\Tests.md` devient la partie K de [Recette mécatronique.md](Recette%20mécatronique.md) (sections K0 à K10, renvois « § 3.7 » → « § K3.7 », y compris dans le todo). Les modifications de Frank en cours dans la recette sont gardées et enregistrées avec ce lot.
3. ✅ **A Examiner** : `Todo temp.md` (en-tête vide) → `A Examiner/Todo temp.md`.
4. ✅ CLAUDE.md : règle du todo et de la recette communs. Lanceur de nuit : Kompix Editor reçoit `--add-dir` sur ce dossier (`dossiersEnPlus` de `config.json`) pour tenir le todo commun.
5. ℹ️ Lot sans code : pas de `.vsix`, pas d'entrée au CHANGELOG.

# v2026.10.0.78 (Kompix Editor) — Todo et recette déplacés vers Kablix-mecatronique (Frank, 06/12/2026)

1. ✅ `todo.md` et `Tests.md` → `A Examiner/` ; nouveau `todo.md` de quelques lignes qui renvoie au todo commun.
2. ✅ README et commentaires (`build-recette.ts`, `recette.test.ts`) : renvois à la partie K de la recette commune.
3. ℹ️ Commentaires seulement : pas de `.vsix`.

# v2026.11.5.447 — D9an : consigne Kompix Editor (transistor PN2222A)

1. ✅ **Recette** : rien de faisable sans Frank (tous les points du 3 attendent sa revérification) ; lot suivant de la liste pris : D9an.
2. ✅ **Consigne** `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : lot C6an, `components/pn2222a.kompix`, Béta, **référence figée seule** (sans propriété, pattes `E`/`B`/`C` à (10/20/30 ; 40), inscription `PN`/`2222A`), **volume TO-92 et `packageText` en module partagé** pour les lots `npn`/`pnp`/`transistor` suivants (règle « boîtiers partagés » du CLAUDE.md). **Modèle neuf `bjt`** en fonctions pures (passant B/E selon la polarité, Ib = min(0,1 ; (V − 0,7 − chute)/Rb), 0,1 A sans résistance, 0 sans chemin, Ic max = β·Ib, chute Vce(sat) repli 0,2 / 0,9 darlington) ; graphe laissé à l'hôte. Valeurs de référence calculées par la loi de Kablix (0,1505 et 0,01505 du banc `pn2222a-uno`, 0,0915 de `npn-uno`, 3,5 base directe…), sept contre-épreuves.
3. ℹ️ Relevé (sous-agent, contrôlé par sondage) : `to92.svg` 3 983 o, ids non préfixés → préfixe `to92-` demandé ; **rien ne grille** dans Kablix par Pmax/Ic/Vce (informatifs), seule la règle de roue libre (`BURN_NOTE.driver`) détruit un transistor : laissée à l'hôte ; repère `T` et non `Q`.
4. ⏳ **Écart de Kablix relevé, non corrigé** : le type `pn2222a` du catalogue n'a ni `vcesat` ni `pmax`, il simule donc Vce(sat) = 0,2 V ; la table des références (`transistors.mts` l.98) dit 0,3 V et 625 mW, appliqués seulement au composant `transistor` réglé sur PN2222A. La consigne fait suivre le type (0,2). Décision de Frank : aligner le catalogue sur la table ?
5. ⏳ **Aide de Kablix** (`docs/fr/composants/pn2222a.md`) reprise telle quelle : muette sur Vce(sat) et Pmax ; `npn.md`/`pnp.md` omettent `vcesat`, `pmax` et le TO-220. Correction : décision de Frank.
6. ⏳ **Frank** : structure choisie sans lui (référence figée d'abord, prototypes génériques ensuite, plutôt qu'un paquet unique à habillages comme le condensateur).
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG. Suivant : relire le lot Kompix Editor `v2026.10.0.71` quand le lanceur l'aura exécuté.

---

# v2026.11.5.446 — D9am relu (condensateur en 3D)

1. ✅ **Recette** : rien de faisable sans Frank (tous les points du 3 attendent sa revérification) ; lot suivant de la liste pris : relecture de D9am.
2. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.62` (enregistrement `24e662f`, 03/12 à 14:30) : `convert-condo-np.ts`, `components/source/condo-np/` (trois dessins préfixés, deux internes gardés, `pins.json` par habillage, `shape-logic.mjs`), capture de 48 cas, modèle neuf `capacitor` de `sim.ts` (`capacitorSim`, `capacitorTau`, `capacitorStep`, `capacitorHot`, `capacitorLogic`, `capacitorBroken`, `capacitorThevenin`), `sim-capacitor.test.ts` (7), `condo-np.test.ts` (6), paquet 23 311 o. Contrôlé dans Kablix : pattes = `pinInfo` de `capacitor-element.mts` (`1` (10 ; y), `2` (20 ; y), y = `pinY` 40 / 60 / 60 de `SKINS`) ; propriétés, bornes, libellés et défauts (`1e-7` F, 400 V, `np`) = `CAPACITOR_PROPS` et entrée `condo-np` de `catalog.mts` ; replis = `capacitorFarads` (1e-7) et `vmax` de `capacitorNodes` (400) ; armature chaude, plancher `RC_FLOOR_OHMS` = 1, τ nul si C ≤ 0 = `capacitorNodes` ; pas exact et hystérésis 0,6/0,3 = `stepCapacitors` de `sim.mts` ; claquage `v > vmax` strict ; `experimental: true`, version `2026.12.0`, `kind` `capacitor`.
3. ✅ **Rejoué** sur la tête de Kompix Editor (`v2026.10.0.70`) : kompix-core 313/313, éditeur 298/299 (échec connu `led-strip.kompix`, point 29 de Kompix Editor). Paquet inchangé (md5 `3d6bbffb…`, celui du lot).
4. ✅ **Spécification** : modèle `capacitor` reporté dans [systeme_specification.md](docs/systeme_specification.md).
5. ⏳ **Écart relevé à la relecture** : `capacitorThevenin` (Millman) ne porte pas les chutes de diode que `theveninNode` de Kablix retranche le long du chemin, ni son « rail tenu seulement s'il est SUR le nœud » (un rail à 0 Ω passé à la brique impose sa tension, à l'hôte de ne passer que les sources ramenées au nœud). Sans effet tant que le calcul du réseau reste à l'hôte (consigne v435) ; à reprendre si un hôte s'en sert seul. Non signalé à Kompix Editor (point noté ici).
6. ⏳ Choix faits sans Frank (points 362-372 du `todo.md` de Kompix Editor) : un seul paquet à trois habillages, pas de paquet `condo-p-1`/`condo-p-2` ; cotes des trois volumes ; largeur de l'inscription aux chasses d'Arial (une autre police « sans-serif » sous Linux/macOS donne d'autres largeurs dans Kablix) ; lien `vmax`/`ctype` de l'inspecteur (16 V proposé sur un polarisé) et suffixes `m µ n p` non portés ; vues internes non portées.
7. ⏳ **Aide de Kablix** (`docs/fr/composants/condo-np.md`) reprise telle quelle : suffixes de saisie et propriété `angle` cités, absents du paquet ; table « non polarisé / polarisé / chimique » contre « Plastique / Tantale / Chimique » (point 5 de v435). Correction : décision de Frank.
8. ℹ️ Suivant : D9an, transistor `pn2222a` (proposé par Kompix Editor), consigne Kompix Editor à écrire. Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.445 — Recette A7.3 et A8.1 : robot STEP tout gris, Hall toujours détecté

1. ✅ **Constat** (lecture seule du `robot-step.projix` de Frank) : `system.json` identique au dépôt, aucune `extra.couleur` — le STEP de FreeCAD (`robot-mini.step`) ne porte aucune couleur, toutes les pièces sortaient en gris par défaut (`0xb0b0b0` de `scene3d.mts`) : c'est le « truc gris ». L'attendu A7.1 « couleurs d'origine » était faux. « Rien ne bouge » : voulu, aucune liaison ; l'aimant du STEP est posé sur le châssis (boîte 57-63 × 37-43 mm), pas sur le palonnier du servo (10-33 × 20-32 mm), donc pas de pivot naturel à ajouter.
2. ✅ **A7.3 expliqué** : vue ouverte, l'écart aimant/capteur vaut 17 mm (63 → 80 mm en X) quel que soit l'angle du servo — seuil 10 mm : jamais détecté, 20 mm : toujours. Vue fermée, la feuille reprend la main (aimant porté par le palonnier). Écrit dans la fiche [docs/fr/3D-view.md](docs/fr/3D-view.md), partie STEP.
3. ✅ **`scripts/_exemple-step.mjs`** : couleurs posées après l'import (`extra.couleur` : châssis orange, servo bleu, aimant rouge, capteur noir, entretoise jaune), conversion de Kompix Editor inchangée ; sortie déplaçable par `EXEMPLES_MECA` (comme `_exemples-meca.mjs`).
4. ✅ **`scripts/_capture-vue3d.mjs`** : image A7.1 faite depuis le générateur (champ `script`), et non plus la version enregistrée ; A7.1 et A4.1 refaites (A4.1 : nouveau cube de navigation).
5. ✅ **Banc** `verify-exemples-meca` : une couleur par pièce du robot STEP, toutes différentes ; 58/58 sur une copie régénérée hors dépôt (`EXEMPLES_MECA=…/nuit/scratch-445/ex`). Contre-épreuve : même copie avec l'ancien `robot-step.projix` → 2 échecs sur les couleurs.
6. ⏳ **Frank** : `robot-step.projix` est modifié chez lui, donc non régénéré dans le dépôt : abandonner sa copie puis `node scripts/_exemple-step.mjs`. Recette (fichier modifié chez lui) non retouchée : A7.1 « couleurs posées après l'import », A7.3/A8.1 renvoyer à la fiche 3D. Ajouter une liaison au démonstrateur : sur sa demande seulement.
7. ℹ️ Code de scripts seulement (rien dans l'extension) : `.vsix` construit (règle de livraison), non installé (mode nuit).

---

# v2026.11.5.444 — A5.1 suite : recopie de l'axe inversé, palonnier 3D dans le sens de la feuille, Hall du bras en 3D

1. ✅ **Recopie de kompix-core** (champ `inverse?: true` des axes, paquet `servo` 2026.12.0) : `cinematique.mts` (`axisDir` → `axisVector(dir, inverse)`, copie à l'identique de `kinematics.ts`), `socle.mts`, `modele3d.mts`, `montage3d.mts` (articulations), `iso3d.mts`, `capteurs.mts` (faisceau inversé). Palonnier de `vue3d.mts` : axe signé selon `horn.inverse`. Résultat : 0° vers +Y, 90° vers +X, 180° vers −Y, comme `rotate(angle)` sur la feuille.
2. ✅ **Démonstrateurs** (`scripts/_exemples-meca.mjs`) : `bras-servo-aimant` — aimant à (0, 13, 30,7) sur le bras, nouvelle pièce `hall:Capt1` à (24, 0, 30,7) en face de 90° ; `radar-ultrason` — mur déplacé à Y = −250 mm pour le nouveau sens, `.projix` régénéré.
3. ✅ **Bancs** : `verify:cinematique` 12/12 (19 tests de kompix-core rejoués), `verify:vue3d` 115/115 (montages et sens du palonnier adaptés), `verify-exemples-meca` 56/56 sur une copie régénérée hors dépôt (`EXEMPLES_MECA=…/nuit/scratch-444`) : écart Hall < 10 mm à 90°, > 10 mm à 0° et 180°, `horn.inverse` contrôlé.
4. ✅ **Doc** : spec (ligne `servo`, axe `inverse` dans la ligne `pivot`), fiche `docs/fr/3D-view.md` (sens du palonnier, Hall du bras), image `docs/img/recette/A5.1.webp` refaite depuis le démonstrateur régénéré (servo à 90°, aimant face au capteur). CHANGELOG : partie Correction, Capteurs et mécanique.
5. ⏳ **Frank** : `bras-servo-aimant.projix` est modifié chez lui, donc pas régénéré dans le dépôt ; `verify-exemples-meca` sur le dépôt échoue sur le bras (2 pièces au lieu de 3) et sur « programme à côté » tant que sa copie reste. Abandonner sa copie puis `node scripts/_exemples-meca.mjs bras-servo-aimant`.
6. ⏳ Fiche EN de la vue 3D : avant publication. Compilation Arduino des exemples non rejouée (arduino-cli absent).

---

# v2026.11.5.443 — A5.1 suite : servo de la 3D ≠ servo de la feuille (examen, consigne Kompix Editor)

1. ✅ **Constat mesuré** (captures `_capture-vue3d.mjs` du démonstrateur refait dans le scratchpad, servo à 0/90/180°) : la feuille montre le palonnier au repos vers le haut (+Y) et tourne en sens horaire vu de dessus (`rotate(angle)` SVG : 90° → +X, 180° → −Y) ; la 3D le montre au repos vers −X (bras du paquet `servo` de x = −18 à +3,5) et tourne en sens trigonométrique (axe `horn` selon +Z, main droite : 90° → −Y, 180° → +X). Corps et place de l'axe concordent. Les deux vues ne montrent jamais la même position.
2. ✅ **Cause côté paquet et format** : `AxisDir` (`'x' | 'y' | 'z'`) ne permet pas d'inverser un axe, et la pilote donne l'angle tel quel au pivot (bornes 0-180 des liaisons). Corriger dans Kablix seul aurait forcé des bornes −180-0 ou une copie du solveur divergente : la correction va dans kompix-core puis se recopie (même voie que D6b′).
3. ✅ **Consigne déposée** pour le lanceur : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` — champ facultatif `inverse: true` sur `Axis` (solveur, contraintes, regravure, tests), paquet `servo` avec `horn` inversé et palonnier dessiné au repos vers +Y.
4. ✅ **Hall absent de la 3D** : le paquet `hall.kompix` existe déjà dans `components/meca/` de Kompix Editor ; c'est le montage d'exemple qui n'a pas de pièce `hall:`. À ajouter au lot de recopie (placé en face de la position 90°, donc après le changement de sens).
5. ✅ **Lot Kablix suivant (recopie)** — fait en v444. Prévu : `cinematique.mts`, `socle.mts`, `modele3d.mts` (champ `inverse`), palonnier de `vue3d.mts` (sens), démonstrateurs `bras-servo-aimant` (aimant à (0, 13, 30,7), pièce `hall:Capt1` en face de +X) et `radar-ultrason` (obstacles replacés pour le nouveau sens), bancs `verify:cinematique`/`verify:vue3d`/`verify:exemples-meca`, spec ligne `servo`, fiche 3D, images de la recette (`--recette`), CHANGELOG. `bras-servo-aimant.projix` modifié chez Frank : changer le générateur, ne régénérer qu'après abandon de sa copie.
6. ℹ️ Lot sans code Kablix : ni CHANGELOG ni `.vsix`.

---

# v2026.11.5.442 — A8.2 : démonstrateur radar à ultrason en 3D

1. ✅ **Choix du lot** (nuit du 04/12) : A5.1 suite (point 3.17) et A7.3/A8.1 (point 3.19) touchent des fichiers modifiés chez Frank (`bras-servo-aimant.projix`, `robot-step.projix`, recette) ; A8.2 est faisable sans eux.
2. ✅ **Démonstrateur `docs/exemples/mecanique/radar-ultrason/`** (`.projix` + `.ino`), fabriqué par `node scripts/_exemples-meca.mjs radar-ultrason` : servo `Act1` (broche 9), HC-SR04 `Capt1` (TRIG 2, ECHO 3) posé debout sur le palonnier (`ultrason:Capt1`, rot Y = 90°, pivot sur l'axe `horn`), boîte et mur en STL dans `system/`, colorés par `extra.couleur`. Le programme balaie 0-180° par pas de 15° et affiche angle + distance.
3. ✅ **Attendu** : 10,6 cm à 0° (boîte), 23,6 cm à 90° (mur), rien à 180° (400 cm, borne haute).
4. ✅ **Banc** `verify:exemples-meca` : radar lu et contrôlé, commande `Palonnier<Act1`, rayon `faisceau` du paquet `hcsr04` mis dans le monde par la pose résolue et lancé contre les boîtes des STL (mêmes trois distances) — 54/54 sur une copie régénérée. Sur les fichiers du dépôt, 3 échecs « programme à côté du projet » : les `.projix` de bras, robot deux roues et robot STEP modifiés chez Frank (chemin du programme réécrit), pas le lot.
5. ✅ Fiche FR [3D-view.md](docs/fr/3D-view.md) (quatre projets) et CHANGELOG.
6. ⏳ **Frank** : essai F5 (paquet `hcsr04` de Kompix Editor dans la bibliothèque, ouvrir `radar-ultrason.projix`, vue 3D, simulation : le curseur « distance » de `Capt1` doit bouger seul) ; compilation de `radar-ultrason.ino` non rejouée (arduino-cli absent du poste). Case A8.2 de la recette à réécrire au prochain lot qui la touche (fichier modifié chez lui). `docs/en/3D-view.md` : avant publication.

---

# v2026.11.5.441 — A4.5 : paquet renommé encore affiché en 3D (examen)

1. ✅ **Constat de Frank** (recette du 04/12, A4.5) : renommer `roue.kompix` ne fait pas disparaître la roue de la vue 3D.
2. ✅ **Cause** : voulu. `scanLibraryNow` (`src/kompixLibrary.ts`) lit tout fichier d'extension `.kompix` du dossier et le range sous le `type` de son manifeste (`sources.set(manifest.type, path)`) ; `paquetDe(type)` le retrouve par ce type. Un `roue.kompix` renommé `autre.kompix` reste le composant `roue`, comme dans la palette. Seul un changement d'extension ou une sortie du dossier le retire (le surveillant `*.kompix` relance alors le scan).
3. ✅ Doc FR [3D-view.md](docs/fr/3D-view.md) : paragraphe « reconnu par son type ». Pas de code, pas de CHANGELOG (aucun changement visible), pas de `.vsix`.
4. ⏳ Réponse à écrire dans la case A4.5 de la recette (fichier modifié chez Frank, non retouché). `docs/en/3D-view.md` : avant publication.

---

# v2026.11.5.440 — A5.3 / A7.2 : encart de la vue 3D toujours visible en simulation

1. ✅ **Constat de Frank** (recette du 04/12, A5.3 et A7.2) : « pas d'encart du tout ». Cause : `appliquer` (`vue3d.mts`) masquait `.vue3d__etat` dès qu'il n'y avait ni butée, ni problème, ni pièce sans commande ; un montage sain n'avait donc jamais d'encart.
2. ✅ **Correctif** : en simulation, l'encart reste affiché ; sans défaut il dit « Simulation en cours : aucun défaut » (libellé `sansDefaut` de `TextesVue`, chaîne EN `Simulation running: no issue`, FR dans `i18n.mts`), cadre vert (`.vue3d__etat--sain`, `styles.css`). À l'arrêt, masqué comme avant. `lignesEtat()` ne renvoie toujours que les défauts.
3. ✅ **Banc** `verify:vue3d` 115/115 : étage E (servo + aimant + Hall, montage sain) — encart visible, texte « sans défaut », classe verte, aucune ligne de défaut ; masqué à l'arrêt. Contre-épreuve (ancien `vue3d.mts`) : rouge.
4. ✅ `npm run verify:all` : 180/186. `verify:analyseur-sans-declenchement` rouge sous la charge, vert rejoué seul. Rouges connus, hors du lot : `proprietes`, `linter`, `exemples-meca` (exemples modifiés chez Frank), `i18n` et `help-bars` (ES/ZH/EN avant publication).
5. ✅ Doc FR [3D-view.md](docs/fr/3D-view.md) (encart) ; CHANGELOG (Nouveauté, vue 3D qui suit la simulation).
6. ⏳ ES/ZH de la chaîne neuve et `docs/en/3D-view.md` : avant publication. Recette A5.3/A7.2 non retouchée (fichier modifié par Frank) : voir l'item 3.18.

---

# v2026.11.5.439 — A5.1 : le palonnier 3D tourne à la vitesse du servo

1. ✅ **Constat de Frank** (recette du 04/12, A5.1) : « la rotation est trop instantanée. Respecter la durée de la vue habituelle ». Cause : `piloterVue3d` (`sim.mts`) lisait la CONSIGNE `angle` du servo ; la feuille dessine `shown`, qui la rattrape à la vitesse `speed` (un tour en 2 s par défaut).
2. ✅ **Correctif** : `angleServoDessine(el)` dans `mecanique/capteurs.mts` (angle dessiné, sinon la consigne) ; `piloterVue3d` s'en sert. Le Hall 3D, calculé sur la scène, suit donc le même mouvement que la feuille.
3. ✅ **Banc** `verify:vue3d` 113/113 : contrôles Node de la fonction, et dans Chrome un VRAI `kablix-servo` (vitesse 2) — angle lu en chemin 200 ms après une consigne de 180°, puis 180° atteint. Contre-épreuve (fonction ramenée à la consigne brute) : 2 échecs. Tous les tests : voir le point 5.
4. ✅ Doc FR [3D-view.md](docs/fr/3D-view.md) (rubrique Servo) ; CHANGELOG (Correction, Capteurs et mécanique).
5. ✅ `npm run verify:all` : 179/186 verts. `verify:vue3d` rouge sous la charge (servo à 180°/s trop rapide pour un délai de 200 ms quand 8 bancs tournent) : contrôle refait avec un servo lent (18°/s) puis rapide pour finir, 113/113 seul. `verify:sonde-fil` vert rejoué seul (instable sous charge). Rouges ANTÉRIEURS au lot (identiques avec l'ancien `sim.mts`) : `verify:proprietes` (accordéon de l'inspecteur du robot), `verify:linter` (ruban Pico, 1 contrôle) ; `verify:exemples-meca` (« programme à côté du projet » ×3 : exemples modifiés chez Frank, non enregistrés) ; `verify:i18n` et `verify:help-bars` (ES/ZH/EN avant publication, normal). ⏳ Examiner `verify:proprietes` et `verify:linter` dans un lot à part.
6. ⏳ `docs/en/3D-view.md` : avant publication. Recette A5.1 non retouchée (fichier modifié par Frank) : voir l'item 3.16.

---

# v2026.11.5.438 — A1.12 : renommer un composant (champ « Repère » de l'inspecteur)

1. ✅ **Décision de Frank** : « oui » dans la recette (02/12), resté sans suite jusqu'ici.
2. ✅ **Éditeur** (`editor.mts`) : `renamePart(from, to)` — repère validé (lettre puis lettres, chiffres, `-`, `_`, 24 caractères), doublon refusé, refus en simulation ; fils, `mount` des aimants (`remapMounts`), états indexés par repère (`internalShown`, `pinoutShown`, `selectedParts`, `highlightedBoards`, `simPosed`), cadre de défaut ; composant redessiné (`renderPart` fige le repère dans ses fermetures), un seul instantané d'historique. Champ `appendRefControl` sous le sous-titre de l'inspecteur : Entrée / sortie = valider, Échap = annuler, refus = champ remis + clignotement rouge + raison en bulle.
3. ✅ **Document système** : rappel `onPartRenamed` → message `partRenamed` (`sim.mts`) → `renommerRepere()` sur le brut (`panel.ts`), regravé au prochain enregistrement. `renommerRepere` suit aussi le repère d'un nom de rôle `rôle:repère` (pièce sans `ref`). Ctrl+Z / Ctrl+Y d'un renommage préviennent aussi l'extension (`renamesBetween` : appariement par rang, même type et même place).
4. ✅ **Bancs** : `verify:montage-copie` 36/36 (16 contrôles ajoutés : champ, doublon, repère mal formé, fil, aimants, élément dessiné, sélection, rappel, Ctrl+Z/Y) ; contre-épreuve `git stash` de `editor.mts` → rouge. `verify:systeme` 57/57 (nom de rôle suivi). Voisins verts : `verify:aimant` 49, `verify:aimant-glisse` 34, `verify:selection` 207, `verify:diagram`, `verify:souris` 75, `verify:hygiene` 8 ; typecheck OK. `verify:i18n` : ES/ZH des 5 chaînes neuves manquants (normal) et « Magnet » d'avant.
5. ✅ Doc FR : [USAGE.md](docs/fr/USAGE.md) (geste « Renommer »), [aimant.md](docs/fr/composants/aimant.md) ; CHANGELOG (Nouveauté, Éditeur) ; recette A1.12 réécrite, case ⬜.
6. ⏳ Traductions ES/ZH des 5 chaînes, `docs/en/USAGE.md` : avant publication.
7. ℹ️ La vue 3D ouverte ne se recharge pas d'elle-même après un renommage : la rouvrir (bouton 3D) montre le nouveau repère.

---

# v2026.11.5.437 — Cube de navigation identique à celui de FreeCAD

1. ✅ **Kompix Editor** (le cube y vit, Kablix en garde la copie à l'identique) : consigne écrite, Claude lancé dans son dossier ; lot `v2026.10.0.63` (`9ba2601`) relu. Géométrie reprise de `NaviCube.cpp` de FreeCAD 1.0 : chanfrein 0,12, faces octogonales, arêtes en pan coupé, coins hexagonaux, couleurs E2E8EF / survol AAE2FF, bloc de 132 px (`CubeSize`), à 50 % d'opacité hors survol. Menu retiré, bouton cible `fit` à sa place, flèches courbes au pas de 90° aux pointes horizontales, « Rotate » au lieu de « Roll ». 309/309 tests, banc à vraie souris vert, contre-épreuve faite là-bas. Capture : `kompix_editor/docs/img/navcube-freecad.png`.
2. ✅ **Kablix** : `src/webview/mecanique/navcube.mts` recopié à l'identique ; libellés de `vue3d-page.mts` (plus de `menu`/`orthographic`/`perspective`, `Rotate counterclockwise`/`Rotate clockwise`) ; français de `i18n.mts` (« Tourner dans le sens antihoraire / horaire », entrées du menu retirées) ; commentaires de `vue3d.mts` ; fiche [docs/fr/3D-view.md](docs/fr/3D-view.md).
3. ✅ **Banc `verify:vue3d`, étage H** (VRAIE souris) : bloc de 132 px, plus de menu, bouton cible, titres « Rotate », flèche courbe horaire (visée inchangée, image tournée de 90° dans le sens horaire, mesurée sur les zones du cube), clic sur la cible = cadrage d'ouverture ; orthographique par l'API seulement (plus de bouton). 108 contrôles verts.
4. ✅ **Contre-épreuve** : ancien `navcube.mts` remis → étage A rouge (copie différente, tests de Kompix Editor qui ne compilent plus) ; étage H seul (comparaison sautée) → 6 échecs (132 px, menu, « Roll », cible) ; nouveau remis → vert.
5. ⏳ **Frank** : plus de bascule orthographique / perspective à la souris (conséquence du menu retiré ; l'API la garde). La remettre ailleurs ? Le cube ne suit plus le thème clair/sombre (couleurs FreeCAD fixes).
6. ⏳ Traductions ES/ZH des deux libellés neufs, et `docs/en/3D-view.md` : avant publication.
7. ℹ️ `verify:all` : 179/186. `picow-led`, `ascenseur`, `simspeed` verts rejoués seuls (charge). Rouges hors du lot : `i18n` (ES/ZH et « Magnet » d'avant), `help-bars` (vue 3D absente de l'aide EN, avant publication), `linter` (ruban 30/60 LED sur Pico), `exemples-meca` (`.ino` des exemples et aimant du bras : fichiers modifiés par Frank avant le lot, voir point 2.10).

---

# v2026.11.5.436 — Pièce méca qui suit son porteur, catégorie Mécanique

1. ✅ **Constat de Frank (A1.7, validée)** : hors simulation, tourner le servo laissait l'aimant sur place. Le lien `mount` n'était lu que par `MontageSim` ; le glisser n'entraînait que la grappe d'enfichage, rotation et miroir que la sélection.
2. ✅ **`mountFollowers()`** (`montage.mts`) : pièces fixées sur un lot de porteurs, de proche en proche, porteur avant porté. Glisser (`startDrag`, `selectedPartOrigins`) : les suiveurs rejoignent le lot sans changer la nature du geste (`isGroup` calculé avant, l'enfichage et la fixation d'aimant restent ceux d'un composant seul).
3. ✅ **Rotation et miroir** (`rotateSelection`, `flipSelection`) : `snapMounts()` relève le centre de chaque suiveur dans le repère écran du porteur (`hornRestMatrix`, à défaut le `<svg>` du dessin), `followMounts()` le replace après le geste ; rotation de la pièce = rotation du repère (signe inversé sous miroir impair), miroir sur le même axe. Un aimant sélectionné avec son servo le suit au lieu de tourner pour son compte.
4. ✅ **Catégorie `Mechanical`** (« Mécanique », entre Systèmes et Piles / Batteries) : `partCategory` y range le `kind` `magnet`. FR dans `i18n.mts`, `docs/fr/USAGE.md`, fiche `aimant.md`. ⏳ ES/ZH de « Mechanical » avant publication.
5. ✅ **Bancs** : nouveau `verify:aimant-suit` (vraie souris CDP, port 9451) 31/31 — glisser, + ×2, ⇆, ↺ sur servo retourné, ⇅, aimant libre immobile. Contre-épreuve `git stash` : 15 échecs. `verify:aimant` 49 (suiveurs + catégorie), `aimant-glisse` 34, `aimant-tests` 20, `montage-copie` 20, `servo` 18, `pca`, `gbf`, `ic`, `araignee` 114, `lib-palette` 47, `hygiene` 8 ; typecheck OK. `verify:i18n` : 6 échecs déjà présents avant le lot (ES/ZH en attente).
6. ✅ Recette : A1.1 « catégorie Mécanique », A1.13 (suivi hors simulation) et A1.14 (catégorie) ajoutées en ⬜.

---

# v2026.11.5.435 — D9am : consigne Kompix Editor (condensateur)

1. ✅ **Recette** : rien de faisable sans Frank (tous les points du 1 attendent sa revérification) ; lot suivant de la liste pris : D9am.
2. ✅ **Consigne** `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : lot C6am, `components/condo-np.kompix`, Béta, **un paquet à trois habillages** par `ctype` (film `np` 30 × 50 pattes à y 40, tantale `p` et chimique `chem` 30 × 70 pattes à y 60), sur le modèle de `resistor.kompix` (plusieurs dessins, forme calculée) ; repli sur le seul `np` si le format ne suit pas. **Modèle neuf `capacitor`** en fonctions pures (replis 1e-7 F / 400 V, τ = max(Rth, 1 Ω)·C, exponentielle exacte, nœud flottant gardé, hystérésis 0,6/0,3·Vcc, claquage strictement au-dessus de `vmax`) ; Thévenin du graphe laissé à l'hôte. Valeurs de référence calculées par la loi de Kablix (τ 0,100025 / 0,33025 / 1,0025 du banc `condo-uno`, charge 3,1606 à 1 τ, 4,9663 à 5 τ, décharge 1,8394…), six contre-épreuves.
3. ℹ️ Relevé des dessins : `condo-np.svg` 6 839 o (20 ids non préfixés), `condo-p-1.svg` 4 111 o (un `text` « + »), `condo-p-2.svg` 9 774 o ; les trois portent les **mêmes ids** `ntc-linearGradient594-5` / `ntc-stop589…594` (vestige de la CTN) : la consigne fait préfixer chaque dessin. Inscription de la valeur (`formatFarads`) liée à `value` : traitement à calquer sur les anneaux de la résistance, sinon figée.
4. ⏳ **Frank** : un seul paquet `condo-np` à trois habillages (fidèle à la palette de Kablix) plutôt que trois paquets ; `condo-p-1`/`condo-p-2` (types des anciens projets) sans paquet. Choix fait sans lui.
5. ⏳ **Aide de Kablix** (`docs/fr/composants/condo-np.md`) : table des propriétés « non polarisé / polarisé / chimique » contre « Plastique / Tantale / Chimique » de l'interface. Non corrigée ; la consigne la fait reprendre telle quelle et signaler.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG. Suivant : relire le lot Kompix Editor `v2026.10.0.62` quand le lanceur l'aura exécuté.

---

# v2026.11.5.434 — D9al relu (thermistance CTP en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.61` (enregistrement `7a52761`, 03/12 à 14:04) : `convert-ptc.ts`, `components/source/ptc/` (dessin, interne gardé, `pins.json`), `ptc-capture.json`, modèle neuf `ptc` de `sim.ts` (`PTC_DEFAULTS`, `ptcOhms`, `ptcSliderRange`, `ptcSim`, `ptcDividerLevel`, `resettableFuse: false`), `sim-ptc.test.ts` (7), `ptc.test.ts` (5), paquet 25 919 o. Contrôlé dans Kablix : pattes du manifeste = `pinInfo` de `ptc-element.mts` (`1` (10 ; 70), `2` (30 ; 70)) ; curseur `minParam` `tmin` / `maxParam` `tmax`, défauts −55/125 = `T_MIN`/`T_MAX` ; bornes et défauts des quatre propriétés = catalogue (`r25` 1-1e7 / 2000, `tc` 0,01-10 / 0,79, `tmin` −273-999 / −55, `tmax` −272-1000 / 125) ; loi et replis 2000 / 0,79 / 25 °C = dernière branche de `variableResistorOhms` (`num()` : `tc` ≤ 0 → 0,79) ; `kind` `resistor`, `experimental: true`, version `2026.12.0` (calver du mois).
2. ✅ **Rejoué** : kompix-core 302/302, éditeur 272/273 (échec connu `led-strip.kompix`, point 29 de Kompix Editor). Paquet inchangé par le rejeu (md5 `35e6883a…`, celui du lot).
3. ✅ **Spécification** : modèle `ptc` reporté dans [systeme_specification.md](docs/systeme_specification.md).
4. ⏳ Choix faits sans Frank (points 353-361 du `todo.md` de Kompix Editor) : volume de la CTN pièce pour pièce (perle `#b45c32ff`) alors qu'une KTY réelle est en TO-92 ou SOD-80 ; modèle neuf plutôt qu'un modèle commun `ldr`/`ntc`/`ptc` ; loi reprise telle quelle (1 Ω sous −101,58 °C, question 4 de v433 toujours ouverte) ; dessin de 222 ko non allégé ; vue interne non portée.
5. ⏳ **Aide de Kablix** (`docs/fr/composants/ptc.md`) toujours fausse sur le sens de variation et titrée « PTC » (point 5 de v433) ; reprise telle quelle dans le paquet. Correction : décision de Frank.
6. ℹ️ Suivant : D9am, condensateur non polarisé `condo-np` (`<kablix-capacitor>`, proposé par Kompix Editor), consigne Kompix Editor à écrire. Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.433 — D9al : consigne Kompix Editor (thermistance CTP nue)

1. ✅ **Recette** : rien de faisable sans Frank (tous les points du 1 attendent sa revérification) ; lot suivant de la liste pris : D9al.
2. ✅ **Consigne** `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : lot C6al, `components/ptc.kompix`, Béta, **modèle neuf `ptc`** (loi linéaire de Kablix, branche par défaut de `variableResistorOhms`, `model.mts` l.1067-1069), quatre propriétés `r25`/`tc`/`tmin`/`tmax`, curseur par `minParam`/`maxParam` (rien de neuf au format), pattes `1` (10 ; 70) / `2` (30 ; 70), cadre 40 × 80, volume de la CTN réemployé, valeurs de référence calculées par la loi de Kablix (2000 Ω à 25 °C, 1605 à 0 °C, 2395 à 50 °C, 2869 à 80 °C, 736 à −55 °C, 1 Ω à −102 °C, pont `rv-pico` 0,5 / ≈ 0,41076), cinq contre-épreuves.
3. ℹ️ Relevé du dessin `externe/ptc.svg` : **258 236 o**, 415 `path`, 418 `linearGradient` dont 413 héritent de `#ptc-linearGradient235-1` (jumeau du dessin de la CTN), aucun orphelin, texte « PTC » transformé sur lui-même, 880 ids tous préfixés `ptc-`. Source `svg retouche/PTC.edit.svg` citée par `ptc-element.mts` : absente du dépôt.
4. ⏳ **Frank** : relevés en lisant la loi — `tc` négatif ou nul tombe au repli 0,79 (pas de CTP « inversée ») ; la loi s'annule à −101,58 °C avec les défauts, d'où 1 Ω en dessous (le curseur peut y descendre, `tmin` borné à −273). Voulu ? La consigne fait reproduire Kablix tel quel.
5. ⏳ **Aide de Kablix** (`docs/fr/composants/ptc.md`) : elle dit que la tension lue **augmente** quand la CTP chauffe côté haut du pont ; c'est l'inverse (banc `rv-pico` : 0,5 → 0,41076, « chauffer la CTP la fait descendre »). Titre « Thermistance PTC » contre « Thermistance CTP » de l'interface. Non corrigée (à décider par Frank) ; la consigne la fait reprendre telle quelle et signaler.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG. Suivant : relire le lot Kompix Editor `v2026.10.0.61` quand le lanceur l'aura exécuté.

---

# v2026.11.5.432 — D9ak relu (thermistance CTN en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.60` (enregistrement `61f05e9`, 03/12 à 13:45) : `convert-ntc.ts`, `components/source/ntc/` (dessin, interne gardé, `pins.json`), `ntc-capture.json`, modèle neuf `ntc` de `sim.ts` (`ntcOhms`, `ntcSliderRange`, `ntcSim`, `ntcDividerLevel`), `minParam` dans `KompixControl`, `sim-ntc.test.ts` (6), `ntc.test.ts` (5), paquet 25 055 o. Contrôlé dans Kablix : pattes du manifeste = `pinInfo` de `ntc-element.mts` (`1` (10 ; 70), `2` (30 ; 70)) ; bornes du curseur = `rangeMin`/`rangeMax` (−55/125, min ramené à max − 1) ; bornes des quatre propriétés = catalogue (`catalog.mts` l.950-959 : `r25` 1-1e7, `beta` 100-10 000, `tmin` −273-999, `tmax` −272-1000) ; loi et replis 10 000 / 3950 / 25 °C = `variableResistorOhms` (`model.mts` l.1062-1066) ; CTN absente de `PHOTO_DEVICE_TYPES` : aucun contrôle de montage.
2. ✅ **Rejoué** : kompix-core 295/295, éditeur 267/268 (échec connu `led-strip.kompix`, point 29 de Kompix Editor). Paquet inchangé par le rejeu (md5 `e43b235f…`, celui du lot).
3. ✅ **Spécification** : modèle `ntc` et champ `minParam` du bloc `control` reportés dans [systeme_specification.md](docs/systeme_specification.md).
4. ⏳ Choix faits sans Frank (points 343-352 du `todo.md` de Kompix Editor) : cotes (perle ovoïde Ø 2,5 × 3,5, pattes 0,4, matière `abs` faute d'époxy) ; modèle neuf plutôt qu'un modèle « résistance variable » commun `ldr`/`ntc`/`ptc` (proposé dans le `roadmap.md` de Kompix Editor) ; `Infinity` au zéro absolu reproduit (question du point 4 de v431, toujours ouverte) ; dessin de 222 ko gardé sans allègement ; aide FR « Coefficient Beta » contre `i18n.mts` « Coefficient B » ; vue interne non portée.
5. ⏳ **`minParam`** : nouveau champ du format (borne basse du curseur tirée d'une propriété) ; ni Kablix ni l'éditeur ne le lisent encore. À brancher le jour où Kablix lira les paquets à la place de ses éléments (sur demande de Frank).
6. ℹ️ Suivant : D9al, thermistance CTP `ptc` (loi linéaire `R25 · (1 + tc/100 · (T − 25))`, `model.mts` l.1067-1069), consigne Kompix Editor à écrire. Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.431 — D9ak : consigne Kompix Editor (thermistance CTN nue)

1. ✅ **Recette** : rien de faisable sans Frank (tous les points du 1 attendent sa revérification) ; lot suivant de la liste pris : D9ak.
2. ✅ **Consigne** `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : lot C6ak, `components/ntc.kompix`, Béta, **modèle neuf `ntc`** (pas `ldr` généralisé : loi exponentielle B, sans borne haute ; un modèle par loi de Kablix, comme `ldr`), quatre propriétés `r25`/`beta`/`tmin`/`tmax`, curseur à bornes tirées de `tmin`/`tmax` (assainies min < max), pattes `1` (10 ; 70) / `2` (30 ; 70), cadre 40 × 80, valeurs de référence calculées par la loi de Kablix (10 000 Ω à 25 °C, 33 620,6 à 0 °C, 3 588,18 à 50 °C, 1 270,32 à 80 °C, pont `rv-pico` 0,5 / ≈ 0,8873), cinq contre-épreuves.
3. ℹ️ Relevé du dessin `externe/ntc.svg` : **255 285 o**, 416 `path`, 419 `linearGradient` dont 413 héritent du même (`#ntc-linearGradient235-1`, vestige du maillage Inkscape), un texte « NTC », 883 ids tous préfixés `ntc-`. Consigne : ne pas l'alléger, dire la taille du paquet.
4. ⏳ **Frank** : relevé en lisant la loi (`model.mts` l.1063-1067) — à −273,15 °C la CTN vaut `Infinity` (et le curseur peut descendre à −273 °C, `tmin` borné à −273 : `exp` déborde aussi). La température n'est pas bornée dans la loi, seul le curseur l'est. Voulu ? La consigne fait reproduire Kablix tel quel.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG. Suivant : relire le lot Kompix Editor `v2026.10.0.60` quand le lanceur l'aura exécuté.

---

# v2026.11.5.430 — D9aj relu (photorésistance en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.58` (enregistrement `dfa1d91`, 02/12 à 01:17) : `convert-ldr.ts`, `components/source/ldr/` (dessin, interne gardé, `pins.json`), `ldr-capture.json`, modèle neuf `ldr` de `sim.ts`, `sim-ldr.test.ts` (6), `ldr.test.ts` (5), paquet 14 225 o. Contrôlé dans Kablix : pattes du manifeste = `pinInfo` de `ldr-element.mts` (`1` (10 ; 30), `2` (90 ; 30)) ; bornes des trois propriétés = catalogue (`catalog.mts` l.920-922 : `l0` 0,01-100 000, `rl0` 1-1e7, `gamma` 0,1-2) ; loi, replis et ancien format `r1lx` = `variableResistorOhms` (`model.mts` l.1037-1046) ; curseur 0-1000 lx pas 1 = `LUX_MIN`/`LUX_MAX` ; LDR absente de `PHOTO_DEVICE_TYPES` (l.1016), d'où aucun contrôle de montage : le modèle à part est justifié. `photodiode.kompix` et `phototransistor.kompix` inchangés (md5 `3e92b7e8…`, `e865ec2b…`, ceux de v420).
2. ✅ **Rejoué** : kompix-core 289/289, éditeur 262/263 (échec connu `led-strip.kompix`, point 29 de Kompix Editor ; 10 tests de plus que le lot, venus du cube `v2026.10.0.59`). Paquet inchangé par le rejeu (md5 `09917677…`, celui du lot).
3. ✅ **Spécification** : modèle `ldr` reporté dans [systeme_specification.md](docs/systeme_specification.md).
4. ⏳ Choix faits sans Frank (points 325-334 du `todo.md` de Kompix Editor) : cotes GL5528 ; modèle neuf plutôt que `photo-device` étendu ; aide de Kablix reprise telle quelle malgré ses incohérences (« plein soleil » borné à 1000 lx, `lux` au tableau des propriétés, courbe nommée `CourbeLED.svg`, 10 kΩ conseillés contre 50 kΩ au banc, lien mort hors de Kablix, commentaire de tête de `ldr-element.mts` sur l'ancienne loi) ; vue interne non portée.
5. ℹ️ Pas de consigne Kablix enregistrée pour C6aj : le lanceur a enchaîné le lot Kompix Editor directement sur la proposition du lot C6ai.
6. ℹ️ Suivant : D9ak, thermistance nue `ntc`, consigne Kompix Editor à écrire. Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.429 — Recette : images de l'attendu en 3D (point 1.14)

1. ✅ `scripts/_capture-vue3d.mjs` : rend la VRAIE vue 3D (`vue3d.mts`, styles, libellés FR de `i18n.mts`, cube de navigation) dans Chrome sans fenêtre, WebGL logiciel, et capture le panneau en WebP par CDP `Page.captureScreenshot` (encodeur de Chrome). Options `--taille`, `--servo=S1:90`, `--moteur=M1:1`, `--duree` (image simulée par pas de 20 ms). Paquets cherchés dans `components/meca/` de Kompix Editor (`KOMPIX_EDITOR`).
2. ✅ `--recette` : `docs/img/recette/A4.1.webp` (robot deux roues), `A5.1.webp` (bras, servo à 90°), `A7.1.webp` (robot STEP). Sources de référence, jamais la copie de travail de Frank : démonstrateurs refaits dans le cache par `_exemples-meca.mjs` (`EXEMPLES_MECA`), STEP pris dans `git show HEAD:`.
3. ✅ Liens ajoutés dans la colonne Attendu de la recette (A4.1, A5.1, A7.1) ; `docs/img/recette/**` exclu du paquet (`.vscodeignore`).
4. ✅ Vérifié à l'œil : images complètes, servo à 0° et à 90° différents (palonnier et aimant tournent). Piège relevé : en mode sans fenêtre, la zone d'affichage est plus petite que `--window-size` → bande blanche en bas ; corrigé par `Emulation.setDeviceMetricsOverride`.
5. ℹ️ A6 (robot qui roule) et A8 (même scène que A7.1) : pas d'image à part, une image fixe n'apprend rien de plus. Lot outil + doc : pas de CHANGELOG (rien ne change pour l'utilisateur de l'extension), paquet construit pour contrôler l'exclusion, non installé (mode nuit).

---

# v2026.11.5.428 — Paquet réenregistré : le volume 3D n'est plus perdu (point 1.13)

1. ✅ `createKompixBufferFromPartData` (`src/kompixLibrary.ts`) : `helpFilesOf` remplacé par `installedFilesOf`, qui relit le paquet installé et rend son manifeste brut + TOUS ses fichiers sauf ceux que la webview régénère (`manifest.json`, `schema.svg`, `behavior.mjs`) et `thumbnail.webp` (ancien dessin). `model3d.json`, `shape.mjs`, maillages, `help/` suivent donc tels quels.
2. ✅ Manifeste : les champs que CustomPartData ignore (`model3d`, `shape`, `experimental`, `reference`…) sont repris ; un champ géré par le créateur (présent dans l'objet construit, même `undefined`) garde sa valeur (version, auteur `User`…).
3. ✅ Banc `verify:kompixhelp` 48/48 : quatrième paquet fabriqué `meca-3d` (volume 3D, maillage, miniature, champs inconnus) réenregistré et relu. Contre-épreuve sur l'ancien code : 5 échecs. `verify:kompix` 44/44, `verify:creator` vert, typecheck et construction OK.
4. ℹ️ Choix fait sans Frank : l'ancienne miniature n'est PAS recopiée (elle montrerait l'ancien dessin ; la vignette se refait depuis le dessin externe). Un champ retiré à la main dans le créateur mais inconnu de lui (ex. `experimental`) revient donc depuis l'ancien paquet : voulu, le drapeau Béta ne se retire que par Frank.
5. ℹ️ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.427 — Recette : réponses aux ❓

1. ✅ A3.3 (Ctrl+Z inactif) : pas un défaut. L'annulation est portée par VS Code (`projix-editor.ts`, `undo: postUndo`) et vit avec l'onglet ; l'étape fait rouvrir le projet, donc historique vide.
2. ✅ A3.4 (champs inconnus) : expliqué (rubriques de `system.json` que Kablix ne lit pas, recopiées telles quelles), avec une façon simple de comparer avant/après ; case remise à ⬜.
3. ✅ A5.3 (encart du bas) : `.vue3d__etat`, cadre en bas à gauche, butées / problèmes / pièces sans commande, visible seulement en simulation.
4. ✅ A6.1 (zone grise) : la grille du sol (`GridHelper`, 4 fois la taille du montage), repère du déplacement du robot.
5. ✅ A7.1 (tout gris) : conforme. `robot-mini.step` ne contient aucun `COLOUR_RGB`, d'où le gris, comme FreeCAD ; pièces décrites ; case remise à ⬜. L'image `.webp` demandée devient le point 1.14.
6. ✅ Symboles ✅❌❓⬜ : raccourcis du projet `.vscode/recette.code-snippets` (préfixes `ok`/`ko`/`qq`/`aa`, Ctrl+Espace en Markdown) et panneau Windows+. ; réponse en tête de la recette.
7. ℹ️ Lot sans code : ni CHANGELOG (rien ne change pour l'utilisateur), ni `.vsix`, ni bancs.

---

# v2026.11.5.426 — Recette A7.2 : robot STEP, programme faux

1. ✅ Cause : dans `robot-mini.step`, l'aimant A1 est à 17 mm du Hall U3 (boîtes : aimant x 57-63, Hall x 80-84,5), au-delà du seuil par défaut de 10 mm, et rien ne bouge en 3D (pièces `fichier` sans axe nommé, aucune liaison possible). Le capteur lisait donc toujours « rien » et l'ancien programme (`servo.write(aimant ? 0 : 180)`) n'écrivait 180° qu'une fois : « le servo tourne un coup ».
2. ✅ `robot-step.ino` et son modèle dans `scripts/_exemple-step.mjs` : balayage continu 0 → 180 → 0 par pas de 10° toutes les 100 ms, angle et état du capteur au moniteur série, LED 13 = aimant vu. Le `.projix` (modifié par Frank avant le lot) n'est pas touché : il pointe déjà sur ce `.ino`, aucune régénération nécessaire.
3. ✅ Bancs : `verify:vue3d` 104 (nouveau contrôle : écart aimant/capteur = 17 mm) ; `verify-exemples-meca` : `.ino` = modèle du générateur, balayage aller-retour présent ; sur une copie des `.projix` engagés : 37/39, les 2 échecs du bras sont ceux de v425 (`.projix` non régénéré). Compilation sautée : arduino-cli absent du poste.
4. ✅ Recette A7.2 réécrite (régler la distance de déclenchement de U3 à 20 mm → « AIMANT ») et remise à ⬜ « corrigé v426, à revérifier » ; fiche [docs/fr/3D-view.md](docs/fr/3D-view.md) ; CHANGELOG.
5. ℹ️ Pour un Hall qui commute de lui-même dans ce montage, il faudrait une liaison : impossible avec des pièces `fichier` (aucun axe nommé). Piste éventuelle pour Frank : un STEP où le servo est remplacé par le paquet `servo` de la bibliothèque.

---

# v2026.11.5.425 — Recette A5.1 : l'aimant ne suit pas le palonnier en 3D

1. ✅ Deux causes. (a) Le palonnier (`palonnier-moyeu`, `palonnier-bras`) fait partie du volume du paquet `servo` : il restait figé pendant que la pièce portée tournait. (b) Dans le démonstrateur, l'aimant était posé à x = +20 mm, alors que le bras du palonnier va de x = −18 à +3,5 : il flottait au-dessus du corps, de l'autre côté de l'axe.
2. ✅ `pilotage.mts` : `anglesPalonniers` — rotation du palonnier de chaque pièce `servo:` (valeur retenue du pivot qu'elle mène moins son `zero`, bornes comprises ; sans pivot, l'angle simulé, dessin = 0°) ; champ `palonniers` de chaque image, 0 à l'arrêt.
3. ✅ `scene3d.mts` : chaque maillage garde le nom de sa sous-pièce (`userData.sous`). `vue3d.mts` : sous-pièces `palonnier*` des pièces `servo:` tournées autour de l'axe `horn` du modèle (repère du composant), accesseur de banc `palonnier(id)`.
4. ✅ `scripts/_exemples-meca.mjs` : aimant posé en (−13, 0, 30,7), au bout du bras ; filtre par nom (`node scripts/_exemples-meca.mjs bras-servo-aimant`) ; variable `EXEMPLES_MECA` pour écrire ailleurs (lue aussi par `verify-exemples-meca.mjs`). ⏳ `.projix` du bras NON régénéré : modifié par Frank avant le lot (voir point 1.10 en tête).
5. ✅ Bancs : `verify:vue3d` 103 (palonnier repéré, quart de tour à 90°, retour à l'arrêt ; contre-épreuve rotation neutralisée : 1 échec) ; `verify-exemples-meca` sur une copie régénérée : 37/37 (aimant posé sur le bras, palonnier à 90°, retour à 0 ; contre-épreuve sur l'ancien `.projix` : 2 échecs). Typecheck, construction, `.vsix` (non installé : mode nuit) faits. `verify:all` : 181/185, mêmes échecs hors lot qu'en v422 (`verify:exemples-meca` sur les `.projix` modifiés par Frank, `verify:i18n`, `verify:help-bars`, `verify:linter`).
6. ✅ Fiche [docs/fr/3D-view.md](docs/fr/3D-view.md), [systeme_specification.md](docs/systeme_specification.md) (convention `palonnier*` autour de `horn`, cotes du bras), CHANGELOG, recette A5.1 remise à ⬜ « corrigé v425, à revérifier ».
7. ℹ️ Convention à connaître de Kompix Editor : un servo dessiné là-bas doit nommer `palonnier…` les sous-pièces qui tournent.

---

# v2026.11.5.424 — Recette A4.6 : vue 3D restée ouverte au changement de projet (diagnostic)

1. ✅ Code relu : « Ouvrir un projet » (`openProjixViaDialog`) et le double-clic passent par `vscode.openWith` sur l'éditeur dédié des `.projix` : un NOUVEL onglet, donc une nouvelle page, panneau `#vue3d` masqué d'origine (`webview-html.ts`). Seul un onglet vierge jamais modifié est remplacé (il n'a pas de vue 3D). Dans un même onglet, `loadProject` → `vue3dPage.projet()` → `fermer()` ferme bien la vue.
2. ✅ Coût d'une vue restée ouverte dans un onglet caché : nul en calcul, `vue3d.mts` ne rend qu'à la demande (contrôles, redimensionnement, image de simulation), sans boucle d'animation.
3. ✅ Recette A4.6 réécrite : ouvrir le bras depuis le robot, attendu « nouvel onglet sans vue, celle du robot reste ouverte », défaut à signaler s'il y a un panneau ouvert sans clic dans le nouvel onglet. Case remise à ⬜ « étape réécrite v424, à refaire ».
4. ℹ️ Lot sans code : ni `.vsix`, ni entrée au CHANGELOG, ni tests à relancer.

---

# v2026.11.5.423 — Recette A4.5 : roue retirée mais toujours en 3D (diagnostic)

1. ✅ Code relu : à chaque ouverture, la vue redemande ses données (`vue3dDemande`) ; l'extension relit les paquets sur le disque (`paquetDe` → `readFileSync` du chemin connu) ; un paquet absent donne `paquet-absent` puis une boîte rouge (`modeleIntegre` ne couvre que `araignee`/`patte`). Cas déjà contrôlé par `verify:vue3d` (« paquet inconnu : défaut sur x »).
2. ✅ Relevé sur le disque : `kompix_editor\components\meca\roue.kompix` daté du 02/12 18:50:39 (dossier : 18:50:49) — c'est là que la roue a été retirée puis remise. Le dossier de la bibliothèque de Kablix (`%APPDATA%\Code\User\globalStorage\electropol-fr.kablix\kablix_components`) est daté du 29/11 16:12 : aucune entrée retirée ni ajoutée depuis, la roue y était toujours. Copie identique de la roue (cmp). Restes d'une première copie au mauvais endroit (24/11) dans `globalStorage\electropol-fr.kablix\` même, sans effet (Kablix ne lit que `kablix_components`).
3. ✅ Recette A4.5 réécrite : commande de palette, chemin exact du dossier, ne retirer que `roue.kompix` (déplacé, pas supprimé), attendu sur les deux roues. Case remise à ⬜ « étape réécrite v423, à refaire ».
4. ⬜ Défaut latent relevé en relisant l'enregistrement : composant réenregistré depuis l'atelier = paquet sans volume 3D (point 1.13 en tête).
5. ℹ️ Lot sans code : ni `.vsix`, ni entrée au CHANGELOG (rien ne change pour l'utilisateur), ni tests à relancer.

---

# v2026.11.5.422 — Recette A4.1 : panneau de la vue 3D flottant

1. ✅ Constat : le panneau `#vue3d` était posé en absolu en haut à droite, sans aucun code de déplacement ni de redimensionnement (la fiche d'aide promettait l'inverse). Frank : « Panneau non flottant ».
2. ✅ `src/webview/panneau-flottant.mts` (module seul, monté par le banc) : tirer l'en-tête déplace, tirer la poignée `.vue3d__poignee` (coin bas droit) redimensionne, minimum 280 × 200, jamais hors du canvas ; passage de `right` à `left/top` au premier geste ; un appui sur ✕ ne déplace rien ; fenêtre rétrécie → panneau ramené dans le cadre. Branché par `vue3d-page.mts`. Position et taille gardées tant que la page vit.
3. ✅ CSS : en-tête en curseur de déplacement, poignée dessinée en coin, `box-sizing: border-box` sur `.vue3d` (sinon la poignée dérivait de la bordure, 2 px), scène sans pointeur pendant un geste. Chaîne « Resize » → FR « Redimensionner ».
4. ✅ `verify:souris` §14 à VRAIE souris : ancrage d'ouverture, déplacement (−200, +150), redimensionnement (−120, −80), butées haut gauche / bas droit, taille minimale, ✕ sans déplacement. 75 contrôles verts. Contre-épreuve (module vidé) : 5 échecs, puis vert.
5. ✅ Fiche [docs/fr/3D-view.md](docs/fr/3D-view.md) précisée ; CHANGELOG : entrée de la vue 3D complétée (fonction pas encore publiée, donc pas de Correction) ; recette A4.1 remise à ⬜ « corrigé v422, à revérifier ».
6. ℹ️ Tests : typecheck, construction, `verify:vue3d` (100), `verify:souris` (75) verts. `verify:all` : 181/185 ; échecs hors lot : `verify:exemples-meca` (3 `.projix` modifiés par Frank avant le lot, comme en v421), `verify:i18n` et `verify:help-bars` (ES/ZH et aide EN attendus avant publication), `verify:linter` « ruban : 30 LED pilotées, 60 dessinées (Pico) » (rejoué seul : même échec ; aucun fichier du linter ni du ruban touché par ce lot — ⏳ à examiner dans un lot à part).

---

# v2026.11.5.421 — Cube de navigation dans la vue 3D

1. ✅ Relecture du lot `v2026.10.0.59` de Kompix Editor (`a958184`) : `navcube.ts` n'importe que three, calcul pur séparé de l'affichage, pôles et roulis expliqués (champ interne `_quat` d'OrbitControls à revoir à chaque montée de three, la même 0.186.1 des deux côtés), 10 tests Node + 157 contrôles de banc, contre-épreuve faite. Rien à reprendre.
2. ✅ `src/webview/mecanique/navcube.mts` : copie à l'identique de `navcube.ts` (aucune ligne retouchée : mêmes imports). Typecheck vert sans changement.
3. ✅ `src/webview/vue3d.mts` : caméra active `actif` (perspective, ou orthographique créée par le cube) relue par le rendu, le survol (lancer de rayon) et `etat()` ; `taille()` règle l'aspect des deux caméras ; `vueEnsemble` (entrée « Recadrer » du menu) remet le cadrage d'ouverture, Z en haut, zoom 1 en orthographique. Second contexte WebGL refusé → la vue reste sans cube (avertissement en console). `fermer` libère le cube. `VueOuverte` gagne `cube()` et `etat().projection` (bancs).
4. ✅ Libellés : `TextesVue.cube` rempli par `vue3d-page.mts` via `t()` ; 16 chaînes FR dans `i18n.mts` (reprises de Kompix Editor). ⏳ ES/ZH avant publication.
5. ✅ `verify:vue3d` : étage A compare `navcube.mts` à l'original et rejoue `test/navcube.test.ts` de Kompix Editor contre la copie (three externe, celui de Kablix) ; étage H dans Chrome à VRAIE souris (CDP) : cube en haut à droite, clic sur HAUT → visée −Z, glisser de 10 px sans saut, flèche droite = 90°, menu orthographique / Recadrer / perspective (taille conservée), survol en orthographique, glisser sur le cube sans effet. 100 contrôles verts.
6. ✅ Contre-épreuve : `git stash push -m navcube-kablix-contre-epreuve -- src/webview/vue3d.mts` → banc rouge (cube absent) ; `git stash apply <sha>`, entrée supprimée par son nom → vert. `verify:souris` non touché : il ne couvre pas la vue 3D, dont le banc est déjà à vraie souris.
7. ✅ Fiche [docs/fr/3D-view.md](docs/fr/3D-view.md) : section « Cube de navigation » (gestes). CHANGELOG : entrée sous **Projets**, avec la vue 3D.
8. ✅ `verify:hygiene` : un `catch { return …; }` tenu sur une ligne passait pour un catch vide (`navcube.mts:259`) ; le banc lit maintenant la fin de la ligne du `catch`. Toujours 225 blocs relus, vert.
9. ℹ️ Tests : typecheck, construction, `verify:vue3d` (100), `verify:cinematique` (12), `verify:docs` (38), `verify:hygiene` verts ; `verify:i18n` : manques ES/ZH attendus. `verify:exemples-meca` : 3 échecs « programme à côté du projet » sur les trois exemples, dont les `.projix` étaient déjà modifiés par Frank avant le lot (non touchés, non enregistrés).
10. ℹ️ `main` est en `2026.12.0` (publiée le 02/12) : fusionner `main` dans `mecatronique` (règle du 22/11) reste à faire ; la section ouverte du CHANGELOG de la branche porte encore `2026.11.6`.

---

# v2026.11.5.420 — D9ai relu (phototransistor en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.57` (enregistrement `dd1895c`, exécuté par le lanceur le 01/12 à 20:44) : `convert-phototransistor.ts`, `components/source/phototransistor/` (dessin, interne gardé, `pins.json`), `phototransistor-capture.json`, `sim-photo-device.test.ts` (+1 test : replis 200 / 1e7 / 5, loi, rôles permutables, pont 1 kΩ), `phototransistor.test.ts` (5), paquet 11 938 o. Contrôlé dans Kablix : `pins.json` = `pinInfo` (`c` (10 ; 40), `e` (20 ; 40)) ; bornes des trois propriétés = catalogue (`catalog.mts` l.941-948 : `eemax` 0,01-1000, `ron` 1-1e6, `rdark` 1000-1e8) ; modèle `photo-device` réemployé sans modification de `sim.ts` ; `photodiode.kompix` inchangé (md5 `3e92b7e8…` avant et après). Conforme à la consigne v419 ; trois contre-épreuves faites.
2. ✅ **Rejoué** : kompix-core 283/283, éditeur 247/248 (échec connu `led-strip.kompix`, point 29 de Kompix Editor). Paquet inchangé par le rejeu (md5 `e865ec2b…`, celui du lot).
3. ✅ **Spécification** : réemploi de `photo-device` par `phototransistor` reporté dans [systeme_specification.md](docs/systeme_specification.md).
4. ⏳ Choix faits sans Frank (points 312-324 du `todo.md` de Kompix Editor) : cotes de la LED 5 mm dupliquées, teinte `#e6e6e6b3` ; polarité non contrôlée alors que l'aide le dit polarisé ; 10 kΩ conseillé par l'aide et les textes de défaut contre 1 kΩ au banc (voir v419, point 4) ; curseur en `control`.
5. ℹ️ Suivant : D9 point 35, photorésistance `ldr` (proposition non bloquante du lot C6ai : loi R = RL0 · (L0/lux)^γ, modèle neuf ou `photo-device` étendu), consigne Kompix Editor à écrire (D9aj).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.419 — D9ai : consigne Kompix Editor (phototransistor en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle ; points 1.1-1.5 attendent Frank, 1.6 sans objet ; retour à D9.
2. ✅ **Constat** (relevé dans Kablix) : `phototransistor-element.mts` (76 l., élément maison, cadre 30 × 50, `ee` 1, `eemax` 5, curseur pas `eemax`/100) ; pattes `c` (10 ; 40) et `e` (20 ; 40) ; catalogue `kind: 'resistor'`, `pinRoles` 1 → `c`, 2 → `e`, `ron` 200, `rdark` 1e7, bornes `ron` ≤ 1e6 et `rdark` ≤ 1e8 (différentes de la photodiode) ; même loi `variableResistorOhms` et même contrôle `photoDeviceBindings` que la photodiode, graphe symétrique ; dessin `externe/phototransistor.svg` 4 760 o, aucun `xlink:href` ni `#ff0000`, 16 ids Inkscape ; schéma interne présent ; tests `phototransistor-uno`, `-pico`, `-pico2` présents. Le modèle `photo-device` de kompix-core porte déjà les replis du phototransistor (200 / 1e7 / 5, rôles `c`/`e`).
3. ✅ **Consigne D9ai déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/phototransistor.kompix` (Béta, version `2026.12.0`), réemploi de `photo-device` sans modèle neuf, `photodiode.kompix` inchangé (md5), volume de la LED 5 mm, trois contre-épreuves (borne `ron` de la photodiode, repli `ron` 20 000, pattes inversées), pont 1 kΩ (50 % / 83 %) ; `v2026.10.0.57`. Rien à modifier dans Kablix.
4. ⏳ **Incohérences de Kablix relevées, à trancher par Frank** : l'aide dit le phototransistor « polarisé » (collecteur vers le plus) mais Kablix ne contrôle pas le sens ; l'aide (l.36) et les textes de défaut (`sim.mts` l.≈4432-4440) conseillent 10 kΩ, alors que le test et le commentaire du catalogue prennent 1 kΩ (avec 10 kΩ au repos, point milieu ≈ 9 %).
5. ⏳ Choix faits sans Frank, à confirmer : le phototransistor comme suivant ; réemploi de `photo-device` ; volume repris de la LED 5 mm.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.418 — D9ah relu (photodiode en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.56` (enregistrement `52b45a2`, exécuté par le lanceur le 01/12 à 20:30) : `convert-photodiode.ts`, `components/source/photodiode/` (dessin, interne gardé, `pins.json`), `photodiode-capture.json`, modèle `photo-device` de `sim.ts` (`PHOTO_DEVICE_TYPES`, `PHOTO_DEVICE_DEFAULTS`, `photoDeviceParam`, `photoDeviceOhms`, `photoDeviceSim`, `photoDeviceDividerLevel`, `photoDeviceSeriesOhms`, `photoDeviceFault`), `sim-photo-device.test.ts` (8), `photodiode.test.ts` (5), paquet 10 399 o. Contrôlé dans Kablix : `pins.json` = `pinInfo` (`K` (10 ; 40), `A` (20 ; 40)) ; loi et replis = `variableResistorOhms` (`model.mts` l.1048-1061 : `num()` fini > 0, photodiode 20 kΩ / 1e8, phototransistor 200 / 1e7, `eemax` 5, ee non > 0 → `rdark`) ; repos = `nominalOhms` l.1076-1083 (`ee` fini sinon 1) ; boucle = `photoDeviceBindings` l.4181-4208 (graphe sans le composant, deux sens, plus petit total) ; défauts = `checkPhotoDevices` (`sim.mts` l.4386-4400) ; 100 kΩ / 10 kΩ = textes de `reportPhotoFault` ; curseur 0 → `eemax`, pas `eemax` / 100 (`photodiode-element.mts` l.54-68). Banc : 100 kΩ → 50 % au repos, 83 % à 5 mW/cm², recalculé. Ajout de `photo-device` à la liste de `led-chain.test.ts`, légitime. Conforme à la consigne v417 ; trois contre-épreuves faites.
2. ✅ **Rejoué** : kompix-core 282/282, éditeur 242/243 (échec connu `led-strip.kompix`, point 29 de Kompix Editor). Paquet inchangé par le rejeu (md5 `3e92b7e8…`, celui du lot).
3. ✅ **Spécification** : modèle `photo-device` reporté dans [systeme_specification.md](docs/systeme_specification.md) (point 307 du `todo.md` de Kompix Editor).
4. ℹ️ `photoDeviceSim` lit `ee ?? NaN` : `null` donne le repli 1, là où `Number(null)` vaudrait 0 ; sans effet dans Kablix (attributs en chaînes).
5. ⏳ Choix faits sans Frank (points 297-310 du `todo.md` de Kompix Editor) : cotes de la LED 5 mm dupliquées ; modèle générique ; curseur en `control` (pas fixe 0,05, départ à mi-course au lieu de `ee` = 1) ; polarité non contrôlée par Kablix alors que l'aide et le commentaire de l'élément (l.38) disent « cathode vers le plus » — à trancher par Frank ; `#ff0000` masqué de `path412` à nettoyer dans `externe/photodiode.svg` s'il le souhaite.
6. ℹ️ Suivant : D9 point 35, phototransistor `phototransistor` (proposition non bloquante du lot C6ah), consigne Kompix Editor à écrire (D9ai).
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.417 — D9ah : consigne Kompix Editor (photodiode en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle ; points 1.1-1.5 attendent Frank, 1.6 sans objet ; retour à D9.
2. ✅ **Constat** (relevé dans Kablix) : `photodiode-element.mts` (78 l., élément maison, balise `kablix-photodiode`, cadre 30 × 50, `ee` 1, `eemax` 5, curseur de simulation) ; pattes `K` (10 ; 40) et `A` (20 ; 40), mêmes places que la LED et le phototransistor ; catalogue `kind: 'resistor'`, `pinRoles` 1 → `K`, 2 → `A`, `ron` 20 000, `rdark` 1e8 ; loi `variableResistorOhms` (`model.mts` l.1022-1062) : R = ron·eemax/ee bornée par `ron`/`rdark`, replis `> 0` ; contrôle « pont diviseur requis » `photoDeviceBindings` (l.4160-4200) qui essaie les deux sens (polarité non contrôlée malgré le commentaire « cathode vers le plus ») ; dessin `externe/photodiode.svg` 5 202 o, aucun `xlink:href` ni dégradé, un élément `#ff0000` à identifier ; schéma interne présent ; tests `photodiode-uno`, `photodiode-pico`, `photodiode-pico2` présents ; kompix-core n'a encore aucun modèle de résistance variable nue.
3. ✅ **Consigne D9ah déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/photodiode.kompix` (Béta, version `2026.12.0`), modèle générique recommandé (réemploi par le phototransistor, même loi, replis 200 / 1e7 / 5), volume de la LED 5 mm de C6u, trois contre-épreuves (borne `ron`, repli `rdark`, pattes inversées), contrôle du pont 100 kΩ (50 % / 83 %) ; `v2026.10.0.56`. Rien à modifier dans Kablix.
4. ⏳ Choix faits sans Frank, à confirmer : la photodiode comme suivant ; modèle générique plutôt que propre ; volume repris de la LED 5 mm.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.416 — D9ag relu (diode en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.55` (enregistrement `b85a431`, exécuté par le lanceur le 01/12 à 20:07) : `convert-diode.ts`, `components/source/diode/` (dessin, interne gardé, `pins.json`), `diode-capture.json`, modèle `diode` de `sim.ts` (`diodeForwardV`, `diodeSim`, `diodeEdges`, `diodeEdgeCrossable`, `voltsAfterDiodes`, `diodeNetLevel`, `diodeFlybackFault`), `sim-diode.test.ts` (8), `diode.test.ts` (5), paquet 5 599 o, clé `@id` de `tools/capture-kablix.mjs`. Contrôlé dans Kablix : `pins.json` = `pinInfo` de `diode-element.mts` (l.25-27, `K` puis `A`) ; arêtes = `model.mts` l.1250-1257 (A → K 0 Ω `forward: true`, K → A `forward: false`, même `drop`) ; traversée = l.978-979 ; `diodeForwardV` = l.1523-1526 (fini et ≥ 0, sinon 0,6) ; `diodeNetLevel` = `linkedLevel` l.836-856 réduit aux diodes (0 depuis la cathode d'abord, puis 1 depuis l'anode, `seen`) ; `diodeFlybackFault` = `flybackFault` l.3486-3497 recopiée. Ajout de `diode` à la liste de `led-chain.test.ts`, légitime. Conforme à la consigne v415 ; contre-épreuves faites (sens, niveaux, repli, pattes).
2. ✅ **Rejoué** : kompix-core 274/274, éditeur 237/238 (échec connu `led-strip.kompix`, point 29 de Kompix Editor). Paquet inchangé par le rejeu (md5 `49e0d78f…`, celui du lot).
3. ✅ **Spécification** : modèle `diode` reporté dans [systeme_specification.md](docs/systeme_specification.md) (point 294 du `todo.md` de Kompix Editor).
4. ℹ️ `diodeNetLevel` ne voit que les diodes ; dans Kablix, `oneWayLinks` porte aussi transistors saturés et contacts de relais. Sans effet sur le paquet : l'assemblage des liaisons reste à l'hôte.
5. ⏳ Choix faits sans Frank (points 288-296 du `todo.md` de Kompix Editor) : cotes à l'échelle du dessin (corps Ø 2,436 × 6,137, DO-41 réel Ø 2,7 × 5,2) ; pattes repliées à ±5,08 ; vue interne non portée ; dégradés renommés `diode-…`.
6. ℹ️ Suivant : D9 point 34, photodiode `photodiode` (proposition non bloquante du lot C6ag), consigne Kompix Editor à écrire (D9ah).
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.415 — D9ag : consigne Kompix Editor (diode en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle depuis v392 ; point 1 sans lot faisable sans Frank (1.5 et 1.6 l'attendent) ; retour à D9.
2. ✅ **Constat** (relevé dans Kablix) : `diode-element.mts` (47 l., élément maison, balise `kablix-diode`, cadre 60 × 20, propriété `vf` 0,6) ; pattes `K` (10 ; 10) et `A` (50 ; 10), au bout du fil, aucune pastille dessinée ; dessin `externe/diode.svg` 3 414 o, 1 `xlink:href`, 2 dégradés aux ids Inkscape, bague côté `K` ; schéma interne `interne/diode-interne.svg` (le format v2 n'en porte pas) ; physique `model.mts` : arête orientée A→K 0 Ω avec chute `vf` (l.1250-1257), niveaux par `oneWayLinks`/`linkedLevel` (l.773-779, l.829-856), `diodeForwardV` repli 0,6 (l.1522-1526), reconnue par `flybackFault` (l.3482-3497) ; tests `diode-uno`, `diode-pico`, `diode-pico2` présents.
3. ✅ **Consigne D9ag déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/diode.kompix` (Béta, version `2026.12.0`), nouveau modèle `diode` (réemploi de `led` seulement s'il est identique), aucun `xlink`, ids préfixés, DO-41 couchée comme la résistance, trois contre-épreuves (sens inversé, repli 0,6 supprimé, pattes inversées) ; `v2026.10.0.55`. Rien à modifier dans Kablix.
4. ✅ **Deux faux constats de v413/v414 corrigés** : `testkablix/ventilo-pico.projix`, `ventilo-pico.py` et `ventilo-pico2.projix` existent (les tests Pico sont à la racine de `testkablix/`, cherchés à tort dans un sous-dossier) ; l'`angle` cité par l'aide du ventilateur (et de dix autres fiches) est la rotation générique de l'éditeur (`editor.mts` l.7121-7128), pas une propriété manquante. La consigne demande à Kompix Editor de corriger ses points en ℹ️.
5. ⏳ Choix faits sans Frank, à confirmer : la diode comme suivant ; échelle et cotes du volume (DO-41 réel : corps Ø 2,7 × 5,2 mm) ; vue interne non portée par le format.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.414 — D9af relu (ventilateur en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.54` (enregistrement `a31b2b8`, exécuté par le lanceur le 01/12 à 09:38) : `convert-ventilo.ts`, `components/source/ventilo/` (dessin, `pins.json`), `ventilo-capture.json`, modèle `fan` de `sim.ts` (`fanSim`, `fanLoadOhms`, `fanSupply`, `fanCircuit`, `fanSpeed`, `fanDuty`, `fanBoardVolts`, `fanTurnsPerS`), `sim-fan.test.ts` (9), `ventilo.test.ts` (5), paquet 23 028 o. Contrôlé dans Kablix : `fanSpeed` recopiée ligne à ligne de `model.mts` l.2747-2766 (R = U/I, `starved` si courant > plafond, seuil 0,3, plafond 1) ; `fanSupply` = `netSupply` l.2715-2738 (alim `maxcurrent` > 0 sinon 1 A, broche 0,04 A, rail 0,5 A, l.2608-2609) ; `fanLoadOhms` = `dcLoadOhms` l.3117-3121 (plancher 0,1 Ω, repli 5 V / 0,85 A) ; 50 tr/s = `FAN_NOMINAL_TURNS_PER_S` (`sim.mts` l.487). Ajout de `fan` à la liste de `led-chain.test.ts`, légitime. Conforme à la consigne v413 ; trois contre-épreuves faites.
2. ✅ **Rejoué** : kompix-core 266/266, éditeur 232/233 (échec connu `led-strip.kompix`, point 29 de Kompix Editor). Paquet inchangé par le rejeu (md5 `7865511d…`, celui du lot).
3. ✅ **Spécification** : modèle `fan` reporté dans [systeme_specification.md](docs/systeme_specification.md) (point 286 du `todo.md` de Kompix Editor).
4. ℹ️ Le modèle `moteur-dc` de C3 ne porte que des rôles : `fan` est un modèle à part, comme demandé si le moteur n'était pas identique.
5. ⏳ Choix faits sans Frank (points 275-283 du `todo.md` de Kompix Editor) : cotes d'un ventilateur 40 mm (cadre 48,768 × 10) ; hélice séparée mais sans axe ni rôle ; pales plates restant dans l'ouverture ; `current` sans suffixes SI dans le paquet.
6. ⏳ **Côté Kablix, sur demande de Frank** (déjà noté en v413) : aide FR citant une propriété `angle` absente ; tests `ventilo-pico`/`ventilo-pico2` annoncés mais absents.
7. ℹ️ Suivant : D9 point 33, diode `diode` (proposition non bloquante du lot C6af), consigne Kompix Editor à écrire (D9ag).
8. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.413 — D9af : consigne Kompix Editor (ventilateur en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle depuis v392 ; point 1 sans lot faisable sans Frank (1.5 et 1.6 l'attendent) ; retour à D9.
2. ✅ **Constat** (relevé dans Kablix) : `ventilo-element.mts` (123 l., élément maison, balise `kablix-ventilo`, cadre 230 × 220, propriétés `voltage` 5 / `current` 0,85, état `speed` en tours/s) ; pattes `+` (10 ; 180) et `-` (10 ; 190) ; dessin `externe/ventilo.svg` 29 437 o, 8 `xlink:href`, 17 dégradés aux ids Inkscape, attributs `gorn` ; hélice `#ventilo-helices` emballée dans un groupe `.spin` autour de l'axe mesuré ; physique `fanCircuit`/`dcLoadCircuit`/`netSupply`/`fanSpeed`/`dcLoadOhms` (`model.mts`) et `sim.mts` l.3050-3076 : R = U/I, broche de carte 40 mA, rail USB 0,5 A, alim `maxcurrent`, courant insuffisant → arrêt, seuil 30 %, plafond 1, PWM, 50 tr/s nominal, câblé à l'envers → arrêté.
3. ✅ **Consigne D9af déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/ventilo.kompix` (Béta, version `2026.12.0`), nouveau modèle de charge continue (réemploi du moteur de C3 seulement s'il est identique), aucun `xlink`, ids préfixés, hélice en pièce séparée, trois contre-épreuves (`starved` supprimé, seuil 30 % supprimé, pattes inversées) ; `v2026.10.0.54`. Rien à modifier dans Kablix.
4. ⏳ Choix faits sans Frank, à confirmer : le ventilateur comme suivant ; cotes du volume (carcasse à l'échelle du dessin, épaisseur 10) ; hélice séparée mais non pilotée par la vue 3D.
5. ⏳ **Côté Kablix, sur demande de Frank** : la ligne 104 de `testkablix/README.md` annonce `ventilo-pico` et `ventilo-pico2`, absents (seul `ventilo-uno` existe) ; l'aide FR cite une propriété `angle` absente du catalogue du ventilateur.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.412 — D9ae relu (joystick analogique en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.53` (enregistrement `22f2ca5`, exécuté par le lanceur le 01/12 à 09:13) : `convert-joystick.ts`, `components/source/joystick/` (dessin, `pins.json`), modèle `joystick` de `sim.ts` (`joystickSim`, `joystickPosition`, `joystickBinding`, `joystickInputs`, `joystickSelHighAt`), `sim-joystick.test.ts` (10), `joystick.test.ts` (5), paquet 15 630 o. Contrôlé dans Kablix : `pins.json` = `pinInfo` de `analog-joystick-element.mts` (l.57-63) ; lecture = `joystickBindings` (`model.mts` l.3974-3990 : VERT/HORZ par `mcuAnalogOnNet`, SEL par `mcuDigitalOnNet`, ignoré si rien de relié) ; axes = `setAnalog` de `sim.mts` l.3975-3976, sans regard sur VCC/GND ; SEL haut au repos, `minHoldPress` à `MIN_PRESS_MS` = 150 (l.3525) ; flèche gauche → `xValue = 1` (l.253-255) ; cercle unité et arrondi au centième (l.163-169). Ajout de `joystick` à la liste de `led-chain.test.ts`, légitime. Conforme à la consigne v411 ; trois contre-épreuves faites.
2. ✅ **Rejoué** : kompix-core 257/257, éditeur 227/228 (échec connu `led-strip.kompix`, point 29 de Kompix Editor). Paquet inchangé par le rejeu (md5 `e3df41d7…`, celui du lot).
3. ✅ **Spécification** : modèle `joystick` reporté dans [systeme_specification.md](docs/systeme_specification.md) (point 274 du `todo.md` de Kompix Editor).
4. ℹ️ `joystickPosition` ajoute `+ 0` pour ne jamais rendre −0 ; Kablix peut stocker −0 (`Math.round(-0,004 × 100)`). Sans effet sur la tension posée ((−0 + 1) / 2 = 0,5).
5. ⏳ Choix faits sans Frank (points 267-273 du `todo.md` de Kompix Editor) : cotes KY-023 (carte 25,5 × 31,7, boîtier 16 × 16 × 11, capuchon Ø 21,2 × 6) ; fraction imposée même sans alimentation ; sens X de Kablix ; manette inclinée et appui non portés ; carte noire en 3D, rouge en 2D ; pattes droites.
6. ℹ️ Suivant : D9 point 32, ventilateur `ventilo` (proposition non bloquante du lot C6ae), consigne Kompix Editor à écrire (D9af).
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.411 — D9ae : consigne Kompix Editor (joystick analogique en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle depuis v392 ; point 1 sans lot faisable sans Frank (1.5 et 1.6 l'attendent) ; retour à D9.
2. ✅ **Constat** (relevé dans Kablix) : `analog-joystick-element.mts` (347 l., balise `kablix-analog-joystick`, cadre 120 × 134,5677, état `xValue`/`yValue`/`pressed`) ; pattes `VCC`, `VERT`, `HORZ`, `SEL`, `GND` en y 130 de x 40 à 80 ; dessin `externe/joystick.svg` 7 938 o avec un `pattern` et cinq `use` en `xlink:href`, filtre `noise` (`feTurbulence`), deux dégradés à ids courts ; simulation `joystickBindings` (`model.mts` l.3973) et `sim.mts` l.3971-3994 : axes = fraction `(y+1)/2` et `(x+1)/2` posée par `setAnalog`, **indépendante du câblage de `VCC`/`GND`** (pas un diviseur) ; flèche gauche → x = 1 ; `SEL` haut au repos, bas à l'appui avec `minHoldPress` ; tests `joystick-uno`, `-pico`, `-pico2` présents.
3. ✅ **Consigne D9ae déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/joystick.kompix` (Béta, version `2026.12.0`), nouveau modèle `joystick` (ne pas réemployer `potentiometer`), aucun `xlink`, ids préfixés, trois contre-épreuves (`VERT` lu sur x, axe fait diviseur, `SEL` actif haut) ; `v2026.10.0.53`. Rien à modifier dans Kablix.
4. ⏳ Choix faits sans Frank, à confirmer : le joystick comme suivant ; cotes du volume (carte 25,5 × 31,7 à l'échelle du dessin, module réel ≈ 26 × 34) ; manette inclinée et appui non portés.
5. ⏳ **Côté Kablix, sur demande de Frank** : un joystick non alimenté répond quand même (fraction imposée) ; sens de X contre-intuitif (gauche = `HORZ` haut).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.410 — D9ad relu (interrupteurs DIP en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.52` (enregistrement `29cc02c`, exécuté par le lanceur le 01/12 à 08:55) : `convert-dip-switch.ts`, `components/source/dip-switch/` (dessin, `pins.json`), modèle `dip-switch` de `sim.ts` (`dipSwitchSim`, `dipSwitchPair`, `dipSwitchContacts`, `dipSwitchReadSide`, `dipSwitchRead`), `sim-dip-switch.test.ts` (6), `dip-switch.test.ts` (5), paquet 7 727 o. Contrôlé dans Kablix : `pins.json` = `pinInfo` de `dip-switch-8-element.mts` (l.33-49, `1a`…`8a` y 60, `8b`…`1b` y 10) ; contacts = `manualContacts` (`model.mts` l.3612-3614) et `dipOn` (`sim.mts` l.1864) ; `dipSwitchReadSide` = `dipSwitchBindings` (`model.mts` l.3948-3962 : côté `a` examiné d'abord, l'autre à la masse) ; `dipSwitchRead` = `setInput(pin, !values[ch-1])` (`sim.mts` l.3959-3969). Ajout de `dip-switch` à la liste de `led-chain.test.ts`, légitime. Conforme à la consigne v409 ; trois contre-épreuves faites.
2. ✅ **Rejoué** : kompix-core 247/247, éditeur 222/223 (échec connu `led-strip.kompix`, point 29 de Kompix Editor). Paquet inchangé par le rejeu (md5 `cb6e41e9…`, celui du lot).
3. ✅ **Spécification** : modèle `dip-switch` reporté dans [systeme_specification.md](docs/systeme_specification.md) (point 265 du `todo.md` de Kompix Editor).
4. ℹ️ Nuance de `docs/format-v2.md` de Kompix Editor : « deux broches → non lu » n'est vrai que sans masse en face ; Kablix (et `dipSwitchReadSide`, identique) lit le côté `a` si une broche y est et la masse en face, même avec une broche aussi côté `b`. Le code est juste, seule la phrase est imprécise ; sans effet.
5. ⏳ Choix faits sans Frank (points 256-262 du `todo.md` de Kompix Editor) : cotes DIP 8 (21,844 × 10,16 × 5) ; rangées à 12,7 au lieu de 7,62 ; leviers toujours ouverts (état basculé non porté) ; textes « 1-8 » et « ON » absents du volume ; id `dip-switch-switch`.
6. ℹ️ Suivant : D9 point 31, joystick analogique `joystick` (proposition non bloquante), consigne Kompix Editor à écrire.
7. ℹ️ Section ouverte du CHANGELOG `2026.11.6 (prochaine publication)` : nous sommes en décembre, la publication suivante prendra `2026.12.0` ; renommage au moment de publier.
8. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.409 — D9ad : consigne Kompix Editor (interrupteurs DIP en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle depuis v392 ; point 1 sans lot faisable sans Frank (1.5 et 1.6 l'attendent) ; retour à D9.
2. ✅ **Constat** (lignes clés relevées dans Kablix) : `dip-switch-8-element.mts` (balise `kablix-dip-switch-8`, cadre 90 × 70, propriété `values` à huit 0, levier basculé `y = -7.2`) ; seize pattes `1a`…`8a` (y 60) puis `8b`…`1b` (y 10) au pas de 10 ; dessin `externe/dip-switch.svg` 7 463 o, huit `use xlink:href="#switch"`, commentaires résiduels de Lit, groupe `g66` vide, textes « 1-8 » et « ON » ; simulation `manualContacts` (`na`↔`nb`) et `dipSwitchBindings` (broche MCU d'un côté, masse de l'autre, fermé = bas ; aucun montage au plus) ; tests `dip-switch-uno`, `-pico`, `-pico2` présents.
3. ✅ **Consigne D9ad déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/dip-switch.kompix` (Béta, version `2026.12.0`), nouveau modèle `dip-switch`, aucun `xlink` dans le paquet, trois contre-épreuves (paires croisées, ordre des pattes `b`, fermé lu haut) ; `v2026.10.0.52`. Rien à modifier dans Kablix.
4. ⏳ Choix faits sans Frank, à confirmer : le DIP comme suivant ; cotes du volume ; rangées de pattes à 12,7 mm (dessin de Kablix) au lieu des 7,62 d'un vrai boîtier DIP ; état basculé et textes non portés.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.408 — D9ac relu (interrupteur à glissière en 3D)

1. ℹ️ **Consigne D9ac** déposée le 30/11 à 20:48 dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` par une session de nuit qui ne l'a pas enregistrée dans Kablix (aucun lot v408 à ce moment) ; exécutée par le lanceur le 01/12 à 08:36. Ce lot reprend le numéro libre.
2. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.51` (enregistrement `ab8c44d`) : modèle `slide-switch` de `sim.ts` (`slideSwitchSim`, `slideSwitchContact`, `slideSwitchLevels`, `slideSwitchRead`), `sim-slide-switch.test.ts` (8), `slide-switch.test.ts` (5), paquet 5 215 o. Contrôlé dans Kablix : pattes = `pinInfo` de `slide-switch-element.mts` (`1` 10 ; 40, `2` 20 ; 40, `3` 30 ; 40) ; contact = `manualContacts` (`model.mts` l.3609-3611) et `slideSide` (`sim.mts` l.1863) ; `slideSwitchLevels` = `slideSwitchBindings` ligne à ligne (`model.mts` l.3912-3950 : commun sur un rail → broche sur le commun non lue ; côté en l'air = `r1 ?? !r3`) ; lecture par position = `sim.mts` l.3950. Modification de `led-chain.test.ts` : ajout de `slide-switch` à la liste des modèles, légitime. Conforme à la consigne ; trois contre-épreuves faites.
3. ✅ **Rejoué** : kompix-core 241/241, éditeur 217/218 (échec connu `led-strip.kompix`, point 29 de Kompix Editor).
4. ✅ **Spécification** : modèle `slide-switch` reporté dans [systeme_specification.md](docs/systeme_specification.md).
5. ⏳ Écarts acceptés, à confirmer par Frank : corps 2,7 sur semelles 0,8 (3,5 au total, comme demandé) ; manette 3D haute de 4 ; semelle centrale du dessin non modelée ; dégradé renommé `slide-switch-a`.
6. ⏳ **Côté Kablix, sur demande de Frank** : course du curseur `translate(2px)` (0,5 mm au lieu de ≈ 2 mm) ; aucun test `slide-switch-uno`.
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.407 — D9ab relu (LED RVB en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.50` (enregistrement `b6eff24`, exécuté par le lanceur le 30/11 à 20:44) : `convert-rgb-led.ts`, `components/source/rgb-led/` (dessin, `pins.json`), modèle `rgb-led` de `sim.ts` (`rgbLedSim`, `rgbLedLit`, `rgbLedChannelRaw`, `rgbLedLevels`, `rgbLedHalo`), `sim-rgb-led.test.ts` (10), `rgb-led.test.ts` (5). Contrôlé dans Kablix : `pins.json` = `pinInfo` de `rgb-led-element.mts` (R 10 ; 50, COM 20 ; 60, G 30 ; 50, B 40 ; 50) ; `rgbLedLit` = `rgbLedState` (`model.mts` l.3734-3751, `comOk` et logique inversée en anode) ; `rgbLedChannelRaw` = `chan()` et `rgbLedLevels` = `level()` du cas `rgb-led` (`sim.mts` l.2704-2738 : canaux suivants laissés bruts après grillage puis tous forcés à 0, courant cumulé avant grillage, comme Kablix) ; Vf 1,8 / 2,1 / 3,0 = `LED_FORWARD_V` (l.887) ; seuils 35 mA / 10 mA / 0,2 mA = `ledElectrical` (l.1895). Conforme à la consigne v406 ; trois contre-épreuves faites (`common` ignoré, pattes R/G inversées, grillage limité au canal).
2. ✅ **Rejoué** : kompix-core 233/233, kompix-editor 212/213 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). Paquet inchangé par le rejeu (md5 `86fca37d…`, celui du lot).
3. ✅ **Spécification** : modèle `rgb-led` ajouté à [systeme_specification.md](docs/systeme_specification.md) (point 245 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 236-245 du `todo.md` de Kompix Editor) : cotes de la LED 5 mm de D9u ; pattes au pas du dessin (2,54), donc les extrêmes sortent de la collerette Ø 5,8 — pas réel ≈ 1,27 à trancher ; halo éteint, non piloté (`rgbLedHalo` prêt pour l'hôte) ; repères K/A et R/V/B de l'éditeur non portés ; ids des filtres préfixés `rgb-led-`.
5. ℹ️ `flame.kompix` reconstruit change désormais (aide FR de Kablix modifiée depuis D9k) : remis tel quel par le lot, point 246 de son `todo.md`.
6. ℹ️ Suivant : D9 point 29, interrupteur à glissière `slide-switch` (proposition non bloquante), consigne Kompix Editor à écrire.
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.406 — D9ab : consigne Kompix Editor (LED RVB en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle depuis v392 (dernier enregistrement de la recette : v392) ; retour à D9.
2. ✅ **Constat** (lignes clés relevées dans Kablix) : `rgb-led-element.mts` (balise `kablix-rgb-led`, cadre 49,873417 × 70, propriétés `ledRed`/`ledGreen`/`ledBlue`/`burned`, halo remuté dans `updated()`) ; pattes `R` (10 ; 50), `COM` (20 ; 60), `G` (30 ; 50), `B` (40 ; 50) ; dessin `externe/rgb-led.svg` 7 402 o, quatre filtres de flou, cinq cercles de halo éteints au repos, viewBox haut de 69,999999 (70 dans l'élément) ; catalogue : propriété `common` cathode/anode, aucune entrée de rôles ; simulation `rgbLedState` + `rgbSeriesOhms` + `ledElectrical` par canal, PWM inversé en anode, grillage commun (`sim.mts` l.2704-2738).
3. ✅ **Consigne D9ab déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/rgb-led.kompix` (Béta), nouveau modèle `rgb-led` (physique de `led` par canal, `led.kompix` au même octet), dessin à filtres gardé tel quel et éteint, volume d'une LED RVB 5 mm diffusante à 4 pattes (`COM` la plus longue), trois contre-épreuves (`common` ignoré, pattes `R`/`G` inversées, grillage limité au canal fautif) ; `v2026.10.0.50`. Rien à modifier dans Kablix.
4. ⏳ Choix faits sans Frank, à confirmer : la LED RVB comme huitième composant nu ; cotes du volume (corps de la LED 5 mm de D9u, blanc laiteux) ; halo et explosion non portés ; repères `K`/`A` et R/V/B de l'éditeur hors paquet.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.405 — D9aa relu (buzzer en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.49` (enregistrement `a7cd8b5`, exécuté par le lanceur le 30/11 à 20:27) : `convert-buzzer.ts`, `components/source/buzzer/` (dessin, `pins.json`), modèle `buzzer` de `sim.ts` (`buzzerSim`, `buzzerActive`, `buzzerHz`), `sim-buzzer.test.ts` (5), `buzzer.test.ts` (5), capture sans la note de musique (`svg:not(.music-note)`). Contrôlé dans Kablix : `pins.json` = `pinInfo` de `buzzer-element.mts` (`1` 20 ; 50, `2` 30 ; 50) ; `buzzerActive` = `buzzerOn` (`model.mts` l.3754-3764) ; seuil PWM 0,04 (`sim.mts` l.4672) ; bornes 20/20 000 exclues et `DEFAULT_HZ` 2000 (l.887, l.908) ; 25 mA (`consommation.mts` l.46). Conforme à la consigne v404 ; trois contre-épreuves faites (modèle polarisé, pattes inversées, `xlink` laissé).
2. ✅ **Rejoué** : kompix-core 223/223, kompix-editor 207/208 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). Paquet inchangé par le rejeu (md5 `2aa70105…` avant et après).
3. ✅ **Spécification** : modèle `buzzer` ajouté à [systeme_specification.md](docs/systeme_specification.md) (point 235 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 226-235 du `todo.md` de Kompix Editor) : cotes d'un buzzer 12 mm (Ø 12 × 9, face percée Ø 2, pattes 16 et 13) ; pattes au pas réel de 7,6 mm, donc pas sous les pastilles du dessin (2,54) ; note de musique et son restent dans l'élément ; incohérences de Kablix toujours en attente (⏳ 4 de v404, plus les couleurs des traits de pattes : 1 noire, 2 rouge, contraires à l'aide « 1 = + »).
5. ℹ️ Suivant : D9 point 28, LED RVB (proposition non bloquante), consigne Kompix Editor à écrire.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.404 — D9aa : consigne Kompix Editor (buzzer en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle depuis v392 ; retour à D9.
2. ✅ **Constat** (relevé par un sous-agent en lecture seule, lignes clés contrôlées) : `buzzer-element.mts` (balise `kablix-buzzer`, cadre 50 × 60 px 1:1, seule propriété `hasSignal`) ; pattes `1` (20 ; 50) et `2` (30 ; 50) ; dessin `externe/buzzer.svg` 1 363 o avec deux dégradés liés par `xlink:href` ; note de musique animée hors du dessin et hors cadre ; catalogue sans `attrs` ni `props` ; simulation `buzzerOn` (`model.mts` l.3753) actif si niveaux différents dans un sens ou dans l'autre, son Web Audio carré `1e6/(2·highUs)` ou 2000 Hz, 25 mA forfaitaires (`consommation.mts` l.46). Pas de schéma interne.
3. ✅ **Consigne D9aa déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/buzzer.kompix` (Béta), nouveau modèle `buzzer` (quatre combinaisons testées), `xlink:href` converti, note exclue du dessin, volume aux cotes d'un buzzer piézo 12 mm (TMB12A05), trois contre-épreuves (modèle polarisé, pattes inversées, `xlink` laissé) ; `v2026.10.0.49`. Rien à modifier dans Kablix.
4. ⏳ **Incohérence relevée dans Kablix, non corrigée** (décision de Frank) : l'aide `docs/fr/composants/buzzer.md` parle de broche 1 = +, 2 = −, alors que la simulation n'a pas de polarité ; aucun test `buzzer-uno` dans `testkablix/` (seulement `buzzer-pico`).
5. ⏳ Choix faits sans Frank, à confirmer : le buzzer comme septième composant nu, cotes du volume (Ø 12 × 9,5, pas réel 7,6 mm ou celui du dessin).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.403 — D9z relu (potentiomètre à glissière en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.48` (enregistrement `0915635`, exécuté par le lanceur le 30/11 à 20:12) : `convert-slide-pot.ts`, `components/source/slide-pot/` (dessin, `pins.json`, `shape-logic.mjs`), champ `invert` du modèle `potentiometer` dans `sim.ts`, test ajouté à `sim-potentiometer.test.ts`, `slide-pot.test.ts` (5). Contrôlé dans Kablix : `pins.json` = `pinInfo` de `slide-potentiometer-element.mts` (VCC 10 ; 8,77, SIG 10 ; 18,77, GND 200 ; 8,77) ; `tipOffset` = `currentCenter()` − `TIP_CENTER0` (l.137-145, constantes 27,78 / 15 / 30) ; inversion = `potFraction` (`model.mts` l.327) et `sim.mts` l.1885. Sans `invert`, résolution de `pot`/`pot-rot2` identique. Conforme à la consigne v402 ; trois contre-épreuves faites (inversion ôtée, `value` ignorée, VCC/GND inversées).
2. ✅ **Rejoué** : kompix-core 218/218, kompix-editor 202/203 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). Paquet inchangé par le rejeu (git propre sur `slide-pot.kompix`).
3. ✅ **Spécification** : champ `invert` du modèle `potentiometer` (glissière `slide-pot`) ajouté à [systeme_specification.md](docs/systeme_specification.md) (point 216 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 214-225 du `todo.md` de Kompix Editor) : cotes à l'échelle du dessin (1 unité = 0,96 mm, course 28,8 mm) ; manette mobile ; inversion par option `invert` plutôt qu'un modèle à part ; défaut `value` 50 du catalogue (0 dans l'élément) ; image d'aide `slide-pot.webp` ancienne (curseur à gauche), reprise telle quelle ; incohérences de Kablix toujours en attente (⏳ 4 de v402).
5. ℹ️ Suivant : D9 point 27, buzzer (proposition non bloquante), consigne Kompix Editor à écrire.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.402 — D9z : consigne Kompix Editor (potentiomètre à glissière en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle depuis v392 (seulement des « corrigé, à revérifier ») ; retour à D9.
2. ✅ **Constat** (relevé par un sous-agent en lecture seule, lignes clés contrôlées) : `slide-potentiometer-element.mts` (balise `kablix-slide-potentiometer`, cadre 209,99 × 27,54 px, viewBox `0 0 55.559932 7.2858823` porté par l'élément, dessin `externe/slide-pot.svg` 13 563 o sans balise `<svg>`, avec dégradés) ; curseur `#tip` translaté de −15 à +15 unités selon `value` ; pattes `VCC` (10 ; 8,77), `SIG` (10 ; 18,77), `GND` (200 ; 8,77), numéros 1, 2, 3 ; catalogue `slide-pot` (mêmes `POT_PROPS` et attrs que `pot`) ; simulation : même diviseur que `pot`, fraction **inversée** (`1 − value/max`, `model.mts` l.327, `sim.mts` l.1885 et l.3935). Pas de vue interne propre (symbole procédural).
3. ✅ **Consigne D9z déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/slide-pot.kompix` (Béta), forme calculée sur `value` (valeurs témoin 0/50/100), modèle `potentiometer` avec inversion (option du bloc `sim` si le format en porte, sinon option `invert` ajoutée au modèle sans toucher `pot`/`pot-rot2`), volume aux cotes du dessin (manette qui suit `value` si possible), trois contre-épreuves (inversion retirée, `value` ignorée, VCC/GND inversées) ; `v2026.10.0.48`. Rien à modifier dans Kablix.
4. ⏳ **Incohérences relevées dans Kablix, non corrigées** (décision de Frank) : commentaires de `model.mts` l.319-320 et `sim.mts` l.1882-1883 / l.3926-3927 (« curseur poussé vers la masse = lecture forte ») contraires à la formule, qui donne une lecture faible côté GND (cohérente avec le dessin) ; défaut `value` 0 et `step` 2 du constructeur contre 50 au catalogue ; commentaire « centre de chaque patte » alors que x = 10 et x = 200 sont des bords ; `filter: url(#outline)` du CSS vers un filtre absent ; `min` ignoré par `potFraction`/`pushPotFractions`/`potBindings` (sans effet, min = 0) ; repères affichés GND « 1 », VCC « 2 » inverses des numéros.
5. ⏳ Choix faits sans Frank, à confirmer : la glissière comme sixième composant nu, cotes du volume (1 unité du dessin = 1 mm).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.401 — D9y relu (potentiomètre ajustable en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.47` (enregistrement `1d51df5`, exécuté par le lanceur le 29/11 à 21:22) : `convert-pot-rot2.ts`, `components/source/pot-rot2/` (dessin, `pins.json`, `shape-logic.mjs`), test ajouté à `sim-potentiometer.test.ts`, `pot-rot2.test.ts` (5). Contrôlé dans Kablix : `pins.json` = `pinInfo` de `pot-rot2-element.mts` (SIG 30,10 ; GND 20,50 ; VCC 40,50, dans cet ordre) ; `eiaCode` et `printCode` repris à l'identique (l.48-67) ; angle = (endDegree − startDegree) × p + startDegree, −135°/+135°, p borné (l.143-144). Modèle `potentiometer` réemployé sans changement de `SIM_MODELS`. Conforme à la consigne v400 ; trois contre-épreuves faites (code EIA faussé, `value` ignorée, GND/VCC inversées).
2. ✅ **Rejoué** : kompix-core 217/217, kompix-editor 197/198 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). Paquet inchangé par le rejeu (git propre sur `pot-rot2.kompix`).
3. ✅ **Spécification** : réemploi du modèle `potentiometer` par `pot-rot2` ajouté à [systeme_specification.md](docs/systeme_specification.md).
4. ℹ️ Écart mineur, sans effet : position illisible → 50 % dans le paquet (défaut du catalogue), alors que l'élément de Kablix calculerait un angle NaN ; le paquet est plus sûr, rien à changer.
5. ⏳ Choix faits sans Frank (points 205-213 du `todo.md` de Kompix Editor) : cotes Bourns 3362 ; vis tournante ; code EIA imprimé sur le dessin seulement (pas de texte en 3D) ; repères « 1 », « V », « 2 » de l'éditeur de Kablix absents du dessin (⏳ 4 de v400) ; suffixes SI non portés ; ajustable comme cinquième composant nu.
6. ℹ️ Suivant : D9 point 26, potentiomètre à glissière `slide-pot` (D9z), consigne Kompix Editor à écrire.
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.400 — D9y : consigne Kompix Editor (potentiomètre ajustable en 3D)

1. ✅ **Recette** : aucune case ❌/❓ nouvelle depuis v392 (seulement des « corrigé, à revérifier ») ; retour à D9.
2. ✅ **Constat** (relevé par un sous-agent en lecture seule, lignes contrôlées) : `pot-rot2-element.mts` (balise `kablix-pot-rot2`, dessin `externe/pot-rot2.svg` 60 × 60, 9 312 o, sans dégradé ni filtre), rotor de cinq pièces tourné de −135° à +135° autour de (63,4966 ; 10,4824) en repère local ; code EIA à trois chiffres imprimé depuis `ohms` (`eiaCode`, plancher 10 Ω) ; pattes `SIG` (30,10), `GND` (20,50), `VCC` (40,50), numéros 2, 1, 3 ; catalogue `pot-rot2` (même `POT_PROPS` et attrs que `pot`) ; simulation : même `kind` `potentiometer`, même diviseur et même sens que `pot` (seul `slide-pot` est inversé).
3. ✅ **Consigne D9y déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/pot-rot2.kompix` (Béta), forme calculée sur `value` et `ohms` (valeurs témoin : 3 positions, 7 codes EIA), **réemploi du modèle `potentiometer`** (aucun nouveau modèle), volume d'un ajustable 6 mm aux cotes réelles (vis qui suit `value` si le format le permet), trois contre-épreuves (code EIA faussé, `value` ignorée, pattes inversées) ; `v2026.10.0.47`. Rien à modifier dans Kablix.
4. ⏳ **Incohérences relevées dans Kablix, non corrigées** (décision de Frank) : le commentaire de l'élément et l'aide disent les repères « 1 », « V », « 2 » portés par le dessin, mais le SVG n'en dessine aucun (l'éditeur les ajoute) ; texte par défaut du SVG « 104 » différent du défaut de 10 kΩ (« 103 »), jamais affiché tel quel ; `value`, `step`, `startDegree`, `endDegree` déclarées sans type (chaînes lues depuis l'attribut).
5. ⏳ Choix faits sans Frank, à confirmer : l'ajustable comme cinquième composant nu, `pot-rot2` seul dans ce lot (`slide-pot` ensuite), cotes du volume (Bourns 3362).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.399 — D9x relu (potentiomètre rotatif en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.46` (enregistrement `23f9818`, exécuté par le lanceur le 29/11 à 21:06) : `convert-pot.ts`, `components/source/pot/` (dessin, `pins.json`, `shape-logic.mjs`), modèle `potentiometer` dans `sim.ts` (`potentiometerSim` : rôles VCC/SIG/GND, `ohms`, `fraction`, `upperOhms`, `lowerOhms`), `sim-potentiometer.test.ts` (5), `pot.test.ts` (5). Contrôlé dans Kablix : `pins.json` = pattes de l'élément (GND 40,80, SIG 50,80, VCC 60,80) ; replis et arêtes = `model.mts` l.1294-1311 (`total = max(1, ohms || 10000)`, VCC→SIG = total × (1 − f), SIG→GND = total × f) ; fraction = `potFraction` (illisible → ½, bornée). Conforme à la consigne v398 ; trois contre-épreuves faites (VCC/GND inversés, `value` ignorée, pattes inversées).
2. ✅ **Rejoué** : kompix-core 216/216, kompix-editor 192/193 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). Paquet inchangé par le rejeu (git propre sur `pot.kompix`).
3. ✅ **Spécification** : modèle `potentiometer` ajouté à [systeme_specification.md](docs/systeme_specification.md) (point 204 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 196-203 du `todo.md` de Kompix Editor) : cotes ; pattes 3D au pas du dessin (2,54) et non au pas de 5 mm d'un vrai 16 mm ; axe tournant ; incohérences de Kablix (repères, défauts du constructeur, ordre des pattes de l'aide FR : ⏳ 3 de v398, toujours en attente de Frank) ; suffixes SI non portés ; potentiomètre comme quatrième composant nu.
5. ℹ️ Suivant : D9 point 25, potentiomètre ajustable `pot-rot2` (D9y), consigne Kompix Editor à écrire.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.398 — D9x : consigne Kompix Editor (potentiomètre rotatif en 3D)

1. ✅ **Constat** (relevé par un sous-agent en lecture seule) : `potentiometer-element.mts` (balise `kablix-potentiometer`, dessin `externe/pot.svg` 94,25 × 90), aiguille `#rotating` tournée de −135° à +135° selon `value/max` ; pattes `GND` (40,80), `SIG` (50,80), `VCC` (60,80) ; catalogue `pot` (`ohms` 10 000, `value` 50 %, `max` 100) ; simulation : diviseur résistif dans la netlist (`model.mts` l.1294-1311) et niveau ADC `value/max` (`sim.mts` l.3923-3941). Rien pour un potentiomètre dans Kompix Editor. Deux autres potentiomètres (`pot-rot2` ajustable, `slide-pot` glissière) : éléments, dessins et pattes différents, laissés aux lots suivants.
2. ✅ **Consigne D9x déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/pot.kompix` (Béta), forme calculée sur `value` (valeurs témoin 0/25/50/100), **nouveau modèle nommé `potentiometer`** (diviseur, `ohms` strictement positif, fraction bornée), volume d'un potentiomètre 16 mm aux cotes réelles (axe qui suit `value` si le format le permet), trois contre-épreuves (VCC/GND inversés, `value` ignorée, pattes inversées) ; `v2026.10.0.46`. Rien à modifier dans Kablix.
3. ⏳ **Incohérences relevées dans Kablix, non corrigées** (décision de Frank) : défauts du constructeur (`max` 1023, `value` 0) différents du catalogue (100, 50, ceux qui s'appliquent) ; repères de pattes affichés (GND « 1 », VCC « 2 », SIG « V ») différents des numéros de `pinInfo` (1, 2, 3 pour GND, SIG, VCC) ; aide FR listant les pattes dans l'ordre inverse ; `xlink:href` du dégradé de `pot.svg` sans `xmlns:xlink` déclaré.
4. ⏳ Choix faits sans Frank, à confirmer : le potentiomètre comme quatrième composant nu, `pot` seul dans ce lot, cotes du volume.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.397 — D9w relu (boutons-poussoirs en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.45` (enregistrement `87021be`, exécuté par le lanceur le 29/11 à 20:48) : `convert-button.ts` (les deux tailles), `components/source/button/` et `button-6mm/` (dessin au repos, `pins.json`, `shape-logic.mjs` commun), modèle `pushbutton` dans `sim.ts` (`pushbuttonSim` : paires, contact `1.l`↔`2.l`, liaison GND puis VCC, 150 ms, sans rebond, aucun champ), `sim-pushbutton.test.ts` (3), `button.test.ts` (11). Contrôlé dans Kablix : `pinInfo` des deux éléments = `pins.json` ; `MIN_PRESS_MS` = 150 (`sim.mts` l.3525) ; contact `1.l`↔`2.l` (`sim.mts` l.3607). Conforme à la consigne v396 ; trois contre-épreuves faites (contact faux, couleur ignorée, pattes inversées).
2. ✅ **Rejoué** : kompix-core 211/211, kompix-editor 187/188 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). Paquets inchangés par le rejeu (git propre sur `button*.kompix`).
3. ✅ **Spécification** : modèle `pushbutton` ajouté à [systeme_specification.md](docs/systeme_specification.md) (point 195 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 188-194 du `todo.md` de Kompix Editor) : cotes ; état enfoncé et `label` non portés ; vis `fill="#1b1b1"` invalide gardée ; libellés FR incohérents et aide citant `label`/`key` repris de Kablix (⏳ 3 de v396, toujours en attente de Frank) ; bouton comme troisième composant nu.
5. ℹ️ Suivant : D9 point 24, potentiomètre (D9x), consigne Kompix Editor à écrire.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.396 — D9w : consigne Kompix Editor (boutons-poussoirs en 3D)

1. ✅ **Constat** (relevé par un sous-agent en lecture seule) : deux éléments, `kablix-pushbutton` (12 mm, 90 × 60, `externe/button.svg`) et `kablix-pushbutton-6mm` (50 × 40, `externe/button-6mm.svg`) ; `color` = nom CSS libre posé sur les dégradés ; état enfoncé = cercle `.button-active-circle` affiché ; pattes `1.l`, `2.l`, `1.r`, `2.r` ; netlist `1.l`↔`1.r`, `2.l`↔`2.r`, contact `1.l`↔`2.l` à l'appui (`manualContacts`), sens actif bas/haut lu par `buttonBindings` ; aucun rebond simulé. Rien pour un bouton dans Kompix Editor.
2. ✅ **Consigne D9w déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : deux paquets Béta (`button`, `button-6mm`) par un seul script, **nouveau modèle nommé `pushbutton`**, dessins au repos pour les six couleurs du catalogue, volumes aux cotes réelles (corps 12 × 12 et 6 × 6), trois contre-épreuves (contact faux, `color` ignorée, pattes inversées) ; `v2026.10.0.45`. Rien à modifier dans Kablix.
3. ⏳ **Incohérences relevées dans Kablix, non corrigées** (décision de Frank) : libellés FR « Bouton » (12 mm) contre « Bouton poussoir (6 mm) » ; vis du dessin 12 mm au `fill="#1b1b1"` invalide (rendu noir) ; l'aide FR cite `label` et `key`, absents du catalogue ; défaut `color` de l'élément (`red`) différent du catalogue (`green`, celui qui s'applique).
4. ⏳ Choix faits sans Frank, à confirmer : le bouton comme troisième composant nu, deux paquets dans un même lot, cotes des volumes.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.395 — D9v relu (résistance en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.44` (enregistrement `0244dc9`, exécuté par le lanceur le 29/11 à 20:31) : `convert-resistor.ts`, `components/source/resistor/` (quatre dessins, `pins.json` à quatre jeux, `shape-logic.mjs` reprenant `breakValue`/`bandColorsFor`/`resistorCode`/`powerCode` de Kablix), modèle `resistor` dans `sim.ts` (`resistorSim` : replis 220 Ω / 0 si illisible / ¼ W = `nominalOhms` et `resistorPowerRating`, `heatStart` 0,5 = `HEAT_START`, bornes `1`/`2`, grillage définitif, puissance moyennée en PWM), option `positive` ajoutée aux champs de `validateSim`, `sim-resistor.test.ts` (4 : 0, négatif, « abc », propriété et champ inconnus refusés), `resistor.test.ts` (7 : 21 captures au caractère près, valeurs témoin, 995 Ω figé « défaut hérité »). Conforme à la consigne v394 ; trois contre-épreuves faites (seuil d'échauffement, anneaux figés, pattes inversées).
2. ✅ **Rejoué** : kompix-core 208/208, kompix-editor 176/177 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `resistor.kompix` md5 `48c885ee…` = celui du journal ; `led`, `relais`, `keypad` inchangés.
3. ✅ **Spécification** : modèle `resistor` et champs `number` strictement positifs ajoutés à [systeme_specification.md](docs/systeme_specification.md) (point 186 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 180-187 du `todo.md` de Kompix Editor) : cotes ; `rp2` ramené à 22 mm au lieu de 48 (un corps de 48 ne tient pas entre les pastilles à 27,94 mm) ; suffixes SI (4k7) et défaut de puissance selon le boîtier non portés par le format (défaut ¼ W partout, même en `rp1`/`rp2`) ; échauffement et grillage non portés ; résistance comme deuxième composant nu. Le défaut des anneaux à 995 Ω (⏳ 4 de v394) reste en attente de Frank, dans Kablix comme dans le paquet.
5. ℹ️ Suivant : D9 point 23, bouton-poussoir (D9w), consigne Kompix Editor à écrire.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.394 — D9v : consigne Kompix Editor (résistance en 3D)

1. ✅ **Recette** : les défauts relevés par Frank le 29/11 (parties 0, A1, début de A2) sont tous traités (v388-v392) ; il reste ses vérifications. Retour à D9 (point 22).
2. ✅ **Constat** (relevé par un sous-agent en lecture seule) : `resistor-element.mts` (balise `kablix-resistor`), trois anneaux calculés par `breakValue`/`bandColorsFor` (4e bande or fixe), quatre dessins (`film` couché 80 × 20, `film` debout 40 × 70 écrasé en 40 × 35, `rp1` 220 × 100, `rp2` 130 × 60, inscriptions `resistorCode`/`powerCode`), pattes `1`/`2` ; catalogue `resistor` (`value` 220 par défaut, `rtype`, `power`, `orientation` avec `showIf`) ; simulation `nominalOhms`, `resistorHeat`, `resistorPowers`, grillage définitif. Rien pour une résistance fixe dans Kompix Editor.
3. ✅ **Consigne D9v déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/resistor.kompix` (Béta), forme calculée sur la valeur (valeurs témoin au lieu de toutes les combinaisons), **nouveau modèle nommé `resistor`** (ohms, puissance nominale, échauffement dès la moitié, moyenne de puissance en PWM, grillage définitif), volumes aux cotes réelles (film Ø 2,5 × 6,5, `rp1`/`rp2` 10 W), trois contre-épreuves (seuil d'échauffement, `value` ignorée, pattes inversées) ; `v2026.10.0.44`. Rien à modifier dans Kablix.
4. ⏳ **Défaut relevé dans Kablix, non corrigé** : `breakValue` (`resistor-element.mts` l.210-240, hérité de @wokwi) donne de faux anneaux quand l'arrondi monte à 100 — 995 Ω s'affiche noir-noir-brun (0 Ω) au lieu de brun-noir-rouge (1 kΩ). Même règle reproduite dans le paquet (fidélité) et figée par un test. **Décision de Frank** : corriger dans Kablix et le paquet ?
5. ⏳ Choix faits sans Frank, à confirmer : la résistance comme deuxième composant nu ; cotes des volumes ; défaut de 220 Ω (catalogue) plutôt que 1 000 Ω (élément).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.393 — D9u relu (LED 5 mm en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.43` (enregistrement `bcb3f65`, exécuté par le lanceur le 29/11 à 19:27) : `convert-led.ts`, `components/source/led/` (`pins.json` = `pinInfo` de `led-element.mts` : A (20,40), C (10,40)), modèle `led` dans `sim.ts` (`ledSim` : `LED_FORWARD_V` identique à `model.mts`, repli 2,0 V ; 35 mA / 10 mA / 0,2 mA = `ledElectrical` ; halo = `lightColors` de l'élément ; PWM, grillage définitif), `flip` laissé au miroir de pose (même échange de pattes que l'élément), `sim-led.test.ts` (4), `led.test.ts` (6). Conforme à la consigne v387 ; trois contre-épreuves faites (Vf du bleu, `color` ignorée, pattes inversées).
2. ✅ **Rejoué** : kompix-core 204/204, kompix-editor 169/170 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `led.kompix` md5 `b5025001…` = celui du journal.
3. ✅ **Spécification** : modèle `led` ajouté à [systeme_specification.md](docs/systeme_specification.md) (point 179 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 174-178 du `todo.md` de Kompix Editor) : cotes (dôme de 2,8 pour tenir la hauteur 8,6, la consigne était incohérente), états allumé et grillé non portés par le format, `flip` en miroir de pose et non en propriété, `led` comme premier composant nu. Petit écart relevé : l'attribut `lightColor` de l'élément (halo imposé) n'est pas repris par le modèle ; sans effet tant que le catalogue ne l'expose pas.
5. ℹ️ Suivant : D9 point 22, résistance (premier de la liste proposée par Kompix Editor).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.392 — A1.12 : le renommage d'un composant n'existe pas, étape réécrite

1. ✅ **Constat** : `renderPartInspector` (`editor.mts`) affiche le repère en sous-titre, en lecture seule ; aucun geste ni commande ne renomme un composant. Seuls la copie (suivie depuis v333) et la suppression (v336) changent un repère porté par un aimant. La limite de l'étape A1.12 ne peut donc pas se produire depuis l'éditeur.
2. ✅ **Recette** : A1.12 réécrite en question pour Frank (case remise à ⬜).
3. ⏳ **Décision de Frank** : ajouter un champ « Repère » éditable dans l'inspecteur ? Si oui : renommer la pièce (fils, `mount` des aimants, `renommerRepere()` du document système, déjà prêt).
4. ℹ️ Lot sans code : pas de `.vsix`, pas d'entrée au CHANGELOG (rien ne change pour l'utilisateur).

---

# v2026.11.5.391 — A1.4 : l'aimant fixé reste dessiné au-dessus de son servo

1. ✅ **Cause** : tous les composants sont à z=3, l'ordre du DOM tranche ; un servo posé APRÈS l'aimant (ou chargé après lui dans le `.projix`) passait devant.
2. ✅ **Correction** : `renderPart` (`editor.mts`) pose la classe `part--carried` sur toute pièce portée (`isMountableType`), à z=4 dans `media/styles.css` (toujours sous les fils, z=5) ; tout autre composant s'insère AVANT le premier aimant du monde, pour gagner aussi l'égalité avec un servo hissé par le survol de ses broches (`part--pin-reachable`, z=4). Aucun nœud existant déplacé.
3. ✅ **Banc** `verify:aimant-glisse` 34/34 (4 contrôles ajoutés : aimant créé avant le servo, lâché à vraie souris sur son palonnier, `elementFromPoint` au centre de l'aimant, avec et sans hissage du servo ; servo ajouté au rechargement rangé avant l'aimant). Contre-épreuve sur l'ancien `editor.mts`/`styles.css` : 3 échecs. Voisins verts : `verify:souris` 68, `verify:aimant` 45, `verify:aimant-tests` 20, `verify:montage-copie` 20, `verify:selection` 207, `verify:diagram`, `verify:platine` 69, `verify:align` 65, `verify:feuille` 28, `verify:hygiene` 8, `verify:servo` 18 ; typecheck OK.
4. ✅ Recette : case A1.4 remise à ⬜ « corrigé v391, à revérifier ».
5. ℹ️ Conséquence voulue : un aimant LIBRE passe aussi au-dessus des composants voisins (pièce posée sur la paillasse), jamais au-dessus des fils.

---

# v2026.11.5.390 — A1.2 : aimant au pixel, Alt pour glisser sans contrainte

1. ✅ **Pas fin pour les pièces portées** : `isMountableType()` + `MOUNTABLE_STEP` (1 px) dans `montage.mts` ; dans `startDrag` (`editor.mts`), un aimant glissé SEUL s'accroche au pixel au lieu des 10 px. Dans un lot, c'est le meneur qui commande, comme avant (grille de 10 px).
2. ✅ **Alt = aucune contrainte**, pour tout composant : `ev.altKey` relu à chaque `pointermove` (on peut appuyer ou relâcher Alt en cours de geste) ; la position suit le curseur au sous-pixel (zoom compris). L'enfichage sur platine n'est pas touché. Au chargement, seuls les composants tournés sont recollés à la grille (inchangé) : une position libre d'un composant droit se garde.
3. ✅ **Banc** `verify:aimant-glisse` 30/30 (6 contrôles ajoutés, vrai glisser CDP, Alt par `modifiers`) : aimant de 13 × 7 px → avance de 13 × 7 ; zoom 2 + Alt → 6,5 × 3,5 ; sans Alt → pixel entier ; servo sans Alt → multiple de 10, avec Alt → 13 × 7 exacts. Contre-épreuve sur l'ancien `editor.mts`/`montage.mts` : 4 échecs. Voisins verts : `verify:souris` 68, `verify:aimant` 45, `verify:selection` 207, `verify:align` 65, `verify:feuille` 28, `verify:montage-copie` 20, `verify:diagram`, `verify:hygiene` 8, `verify:autopan` ; typecheck OK.
4. ✅ Fiche FR `docs/fr/composants/aimant.md` (pixel près, Alt) ; recette A1.2 réécrite et remise à ⬜ « corrigé v390, à revérifier ».
5. ⏳ **À vérifier en F5 par Frank** : sous Windows, relâcher Alt seul peut donner le focus au menu de VS Code ; invérifiable en Chrome headless (la recette le demande). Sous Linux, certains gestionnaires de fenêtres réservent Alt + glisser au déplacement de fenêtre. Si gênant : autre touche à choisir par Frank.
6. ⏳ Fiche EN de l'aimant : avant publication.

---

# v2026.11.5.389 — A2.1 : hall-uno, aimant de démonstration et doublons de la palette

1. ✅ **Reproduit dans la vraie page** (`scripts/_diag-hall-sim.mjs` : vrais HTML, CSS et `sim.mts` en Chrome headless, vrai `.hex` compilé par arduino-cli, aimant de démonstration tiré à VRAIE souris en CDP). Fichier d'origine (`f7a9cea~1`) : tout est conforme — cote « 20 mm » puis « 0 mm », capteur commuté, « AIMANT » sur la série, LED 13 allumée — y compris avec les paquets de bibliothèque de Frank injectés.
2. ✅ **Ce qui différait chez Frank** : le `hall-uno.projix` qu'il a enregistré le 29/11 porte un aimant `A1` (« Fixé sur » vide) posé à gauche du capteur. Un aimant sur la feuille masque l'aimant de démonstration (règle voulue : « c'est la scène qui commande »), et cet aimant, à plus de 10 mm de la face, figé pendant la simulation, ne fait jamais commuter le capteur. Fichier de Frank non modifié : la recette lui demande de supprimer `A1`.
3. ✅ **Défaut réel trouvé** : les paquets méca copiés à l'étape 0.3 (`hall`, `aimant`, `servo`, `hcsr04`…) portent le type d'un élément intégré ; ils apparaissaient EN DOUBLE dans la palette (« ★ Capteur à effet Hall », « ★ Aimant néodyme 10 × 3 »), alors que `partDef` prend toujours l'intégré. Correction : `registerCustomPart` (`catalog.mts`) ne les inscrit plus au registre des composants personnalisés.
4. ✅ **Banc** `verify:libpalette` : 4 contrôles « doublon » ajoutés (47/47). Contre-épreuve sur l'ancien `catalog.mts` : 2 échecs. Voisins verts : `verify:kompix` 44, `verify:projixparts` 41, `verify:components`, `verify:creator`, `verify:kompixhelp` 40, `verify:aimant` 45, `verify:aimant-tests` 20, `verify:diagram` ; typecheck OK.
5. ✅ Recette : A2.1 réécrite (supprimer `A1`, l'aimant n'apparaît qu'en simulation, à droite du boîtier) et remise à ⬜ « corrigé v389, à revérifier ».
6. ⏳ **Pour Frank** : (a) un aimant LIBRE sur la feuille masque l'aimant de démonstration et ne bouge pas en simulation ; faut-il garder l'aimant de démonstration tant qu'aucun aimant n'est fixé sur un servo ? (b) les paquets de type intégré partent encore dans le `.projix` (`customParts`, 2 ko pour `hall`) : sans effet, mais ils grossissent le fichier ; les filtrer côté extension si Frank le veut.

---

# v2026.11.5.388 — A1.7 : l'aimant suit enfin le palonnier

1. ✅ **Reproduit dans la vraie page** (`scripts/_diag-aimant-sim.mjs` : vrais HTML, CSS et `sim.mts` en Chrome headless, projet `aimant-uno` de Frank, vrai programme `.hex`) : aimant immobile, `MontageSim.mounts` vide.
2. ✅ **Cause** : `startRun()` → `stopRun()` → `editor.resetVisuals()` RECRÉE tous les composants ; `montage.start` les mesure dans la même passe, avant que Lit les ait dessinés (`renderRoot` vide) → `hornMatrix()`/`centerClient()` nuls, aucun lien retenu. Le banc `verify:aimant-tests` passait car il lançait la MontageSim sur des éléments déjà dessinés, sans `resetVisuals`.
3. ✅ **Correction** : `montage-sim.mts` garde les liens non mesurables en attente (`pending`) et les relève au premier `update()` où les matrices existent ; relevé dans le repère du palonnier AU REPOS (`ServoElement.hornRestMatrix()`, matrice du `<svg>`), donc juste même si le servo a déjà tourné.
4. ✅ **Banc** `verify:aimant-tests` refait comme sim.mts (`resetVisuals` avant `start`, premier relevé à 90°) : 20/20. Contre-épreuve sur l'ancien code : 2 échecs (« à 90°, le Hall voit l'aimant »). Voisins verts : `verify:aimant` 45, `verify:aimant-glisse` 24, `verify:montage-copie` 20, `verify:servo` 18, `verify:pca`, `verify:hygiene` 8 ; typecheck OK.
5. ✅ Recette : case A1.7 remise à ⬜ « corrigé v388, à revérifier ».

---

# v2026.11.5.387 — D9u : consigne Kompix Editor (LED 5 mm en 3D)

1. ✅ **Constat** (relevé par un sous-agent en lecture seule) : `led-element.mts` (balise `kablix-led`, dessin `externe/led.svg` 30 × 50, miroir `scale(-1 1)` si `flip`), pattes en dur `A` (20,40) et `C` (10,40), échangées par `flip` ; corps `#path25` au nom CSS de `color`, halo `#g30` si allumée, `#3a3a3a` si grillée ; catalogue `led` (7 couleurs, `flip` hors `props`) ; simulation `ledElectrical` (Vf par couleur, grillée au-delà de 35 mA, pleine à 10 mA, éteinte sous 0,2 mA, PWM). Rien pour `led` simple dans Kompix Editor (seuls `led-chain` et `led-bar`).
2. ✅ **Consigne D9u déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/led.kompix` (Béta), forme calculée (`color`, et `flip` selon la façon dont Kablix le pose), **nouveau modèle nommé `led`** (Vf, seuils 35/10/0,2 mA, couleur de lumière, PWM, grillage définitif), volume d'une LED 5 mm à ses cotes réelles (corps Ø 5, collerette Ø 5,8 à méplat, pattes 27 et 25), trois contre-épreuves (Vf du bleu, `color` ignorée, pattes non échangées) ; `v2026.10.0.43`. Rien à modifier dans Kablix.
3. ⏳ **Choix faits sans Frank, à confirmer** : la LED prise comme premier composant nu ; volume aux cotes réelles (et non à l'échelle du dessin, comme les modules) ; états allumé et grillé, étiquette `label` non portés comme propriétés.
4. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.386 — D9t relu (clavier matriciel en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.42` (enregistrement `a32ab4d`, exécuté par le lanceur le 28/11 à 19:29) : `convert-keypad.ts`, `components/source/keypad/` (`pins.json` = `pinInfo` de `membrane-keypad-element.mts` : R1..R4 puis C1..Cn, x0 80 ou 110, pas 10, y 320), modèle `keypad` dans `sim.ts` (`keypadSim` : '3' → 3 colonnes, toute autre valeur → 4, comme l'élément ; étiquettes = `keys` indexé `ligne × 4 + colonne` ; contact idéal, tirage haut, sans rebond, 150 ms = `MIN_PRESS_MS` de `sim.mts`), `hardkeys` hors du modèle, `sim-keypad.test.ts` (5), `keypad.test.ts` (5). Conforme à la consigne v385 ; trois contre-épreuves faites (étiquettes `r*n+c`, patte décalée, `hardkeys` ignoré).
2. ✅ **Rejoué** : kompix-core 200/200, kompix-editor 163/164 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `keypad.kompix` md5 `4e9ae861…` = celui du journal ; `7seg`, `pca9685` inchangés.
3. ✅ **Spécification** : modèle `keypad` ajouté à [systeme_specification.md](docs/systeme_specification.md) (point 171 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 166-173 du `todo.md` de Kompix Editor) : cotes à l'échelle du dessin, état enfoncé et interaction non portés par le format, fiche d'aide FR sans `hardkeys` (à compléter côté Kablix si Frank le veut, déjà noté v385), désaccord case à cocher du paquet / chaîne de Kablix pour `hardkeys`, idée de touches mobiles dans la scène 3D.
5. ℹ️ Suivant : D9 point 21, premier composant nu (choix sans Frank, comme les précédents).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.385 — D9t : consigne Kompix Editor (clavier matriciel en 3D)

1. ✅ **Constat** (relevé par un sous-agent en lecture seule) : `membrane-keypad-element.mts` (Lit, fork @wokwi, `static styles`), quatre dessins `externe/keypad-{3col,4col}{,-touche}.svg` (220 ou 285 × 330, 7 à 70 ko, aucun `<use>`) choisis par `columns` et `hardkeys` ; pattes en dur à y = 320 (`R1`…`R4`, `C1`…`Cn`, x0 = 80 ou 110, pas 10), identiques membrane / touches dures ; simulation `keypadBindings` + `applyKeypads` (AVR et Pico) : tirage haut, contact idéal dans les deux sens, pas de rebond, appui bref prolongé à 150 ms. Rien pour `keypad` dans Kompix Editor.
2. ✅ **Consigne D9t déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/keypad.kompix` (Béta), forme calculée `shape.mjs` à quatre variantes (motif `7seg`/`lcd`), propriétés `columns` (enum) et `hardkeys` (bool), **nouveau modèle nommé `keypad`** (lignes, colonnes, étiquettes, règles des moteurs), volume calculé (membrane + capuchons + nappe, ou carte + pavés), trois contre-épreuves (étiquettes 3 col décalées, x0 4 col faux, `hardkeys` ignoré) ; `v2026.10.0.42`. Rien à modifier dans Kablix.
3. ⏳ **Choix faits sans Frank, à confirmer** : `keypad` pris en suivant de la proposition ; cotes à l'échelle du dessin ; interaction et état enfoncé non portés par le format ; `hardkeys` hors du modèle de simulation (dessin seul). Constat côté Kablix : la fiche `docs/fr/composants/keypad.md` ne parle pas des touches dures, et la fiche EN garde un libellé `Colonnes` ; à reprendre si Frank le veut.
4. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.384 — recette de test de la piste mécatronique

1. ✅ **[Recette mécatronique.md](Recette%20mécatronique.md)** à la racine : préparation (paquet, F5 de Kompix Editor, paquets `meca` copiés dans la bibliothèque, tests automatiques facultatifs), partie A Kablix (aimant 2D, Hall + aimant, `system.json` à l'ouverture, vue 3D, trois démonstrateurs, capteurs 3D), partie B Kompix Editor (bibliothèque méca, vingt composants électroniques 3D, fabrication laser/STL/OpenSCAD, import STEP, chaîne STEP → Kablix ; la visionneuse renvoie à son `Tests.md` sans le recopier), partie C points en attente. Une case Résultat (✅/❌/❓) par étape. Relevés faits par deux sous-agents en lecture seule.
2. ✅ `.vscodeignore` : `Recette*.md` hors du `.vsix` (suivi interne).
3. ⏳ Pas de démonstrateur HC-SR04 en 3D (étape A8.2) ni de fichier `.scad` d'essai dans Kompix Editor (B3.6, renvoyé à `C:\- VS Code\3D paramétrique`) : à ajouter si Frank le demande. Les `.ino` des exemples n'ont jamais été compilés (A5.4).
4. ℹ️ Suivant : reprise des composants restants (D9, point 20 : `keypad` proposé).
5. ℹ️ Lot sans code : pas de `.vsix`, pas d'entrée au CHANGELOG (recette interne, rien ne change pour l'utilisateur).

---

# v2026.11.5.383 — D9s relu (pilote PWM PCA9685 en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.41` (enregistrement `b2b163e`, exécuté par le lanceur le 27/11 à 23:45) : `convert-pca9685.ts`, `components/source/pca9685/` (`pins.json` = les 54 pattes de `pca9685Pins()`, même ordre, mêmes x/y : P1..P8 en haut x 240 → 60, P9..P16 en bas x 60 → 240), modèle `pca9685` dans `sim.ts` (`pca9685Sim` : même calcul que `pca9685Address`, chaîne non vide = haut, absent ou `null` = bas ; `rails` = `PCA9685_STRIPS` de `model.mts` à l'identique), type de champ `bool`, rôles aplatis dans `validateSim` (`pwm` en tableau), infobulle de l'éditeur « I²C 0x7F · 16 PWM », `sim-pca9685.test.ts` (4), `pca9685.test.ts` (6). Conforme à la consigne v381 ; trois contre-épreuves faites (bit AD5 faux, rangée du bas mal ordonnée, `GND.2` hors du rail de masse).
2. ℹ️ **Constat v381 corrigé** par le lot : 267 `<use>` (et non 347, tous dans `<defs>`) et un seul `<text>` vide hors cadre, les inscriptions étant des tracés (point 165 du `todo.md` de Kompix Editor). Le test vérifie les comptes réels.
3. ✅ **Rejoué** : kompix-core 195/195, kompix-editor 158/159 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `pca9685.kompix` md5 `2c3433e9…` = celui du journal ; `relais`, `tilt` inchangés.
4. ✅ **Spécification** : modèle `pca9685`, type de champ `bool` et rôle à plusieurs pattes ajoutés à [systeme_specification.md](docs/systeme_specification.md) (point 163 du `todo.md` de Kompix Editor).
5. ⏳ Choix faits sans Frank (points 156-164 du `todo.md` de Kompix Editor) : cotes à l'échelle du dessin, volume simplifié (CMS, quartz, pattes de la puce omis ; broches Grove et bornier couchées), désaccord case à cocher de Kablix / `bool` de kompix-core, pistes internes dans `rails`, effet « Boum » non porté, idée d'un servo 3D piloté par un canal.
6. ℹ️ Suivant (ordre de Frank, 28/11) : la **recette de test** (point 2), avant le reste des composants.
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.382 — ordre changé : D9s, recette, puis fin des composants

1. ✅ **Ordre de Frank (28/11)** : relire D9s (lot Kompix Editor `v2026.10.0.41` déjà exécuté), puis écrire la recette de test (point 2), puis seulement reprendre les composants restants (D9, point 20). La recette n'attend plus la fin de tout le point 1.
2. ℹ️ Nuit du 27/11 : 17 lots de 22:19 à 23:45 (D9n relu à D9s), arrêt au plafond de la nuit 4 (50 %). Aucun problème de réveil relevé (`C:\Users\Frank\.claude\nuit\etat\reveil-problemes.txt` absent). Lanceur : trace des réveils, maintien d'éveil et reprise après limite de 5 h ajoutés le 27/11 (voir son `LISEZMOI.md`).
3. ℹ️ Lot sans code : pas de `.vsix`, pas d'entrée au CHANGELOG.

---

# v2026.11.5.381 — D9s : consigne Kompix Editor (pilote PWM PCA9685 en 3D)

1. ✅ **Constat** : le PCA9685 (`pca9685-element.mts`, élément maison sans Lit, type `pca9685`, `kind` `i2c-pwm`) est une carte Grove de Seeed 300 × 200 px au dessin **Fritzing** (`externe/pca9685.svg`, 8 379 lignes, 347 `<use>`, 349 dégradés, 19 `<text>`, viewBox en unités Fritzing `-33528 -43298.9 79375.005 52916.663` imbriqué dans un cadre `0 0 300 200`). **54 pattes** (`pca9685Pins()` : Grove GND/VCC/SDA/SCL à l'ouest, bornier GND.2/V+ à l'est, 16 connecteurs servo PWMn/Pn.5V/Pn.GND en deux rangées), 54 terminaux `pca-connectorNNterminal`. Adresse I²C par six cases `ad0`…`ad5` (`'1'`/`''`, `pca9685Address` = 0x40 à 0x7F, défaut 0x7F). Pistes internes `PCA9685_STRIPS` (masse commune, rail V+) dans `buildNets`. Alimentation servo 4,5-5,5 V sur le bornier (`pca9685PowerState`), carte grillée au-delà (« Boum »). Périphérique `Pca9685Device` (General Call, SWRST 0x06, registres `0x06 + 4n`, 50 Hz supposés par `sim.mts`). Aucun modèle PCA9685 dans kompix-core ; le format ne porte des pistes que dans `shield`.
2. ✅ **Consigne D9s déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/pca9685.kompix` (Béta), volume fixe à 10 px = 2,54 (carte, Grove, bornier, 16 embases et 54 broches, puce, CMS en plaques), six propriétés `bool`, **nouveau modèle nommé `pca9685`** (adresse par pads selon la règle de Kablix, constantes du périphérique et de l'alimentation, pistes internes `rails` portées par le modèle) ; trois contre-épreuves (bit AD5 faux, rangée du bas mal ordonnée, `GND.2` hors du rail de masse) ; `v2026.10.0.41`. Rien à modifier dans Kablix.
3. ⏳ **Choix faits sans Frank, à confirmer** : `pca9685` pris en suivant de la proposition ; cotes à l'échelle du dessin ; pistes internes dans le modèle faute de champ du format hors `shield` ; désaccord à trancher entre la case à cocher de Kablix (toute valeur non vide = haut) et le type `bool` de kompix-core (`'0'` = bas) ; effet « Boum » non porté. Idée pour Frank : un servo de la scène 3D piloté par un canal du PCA9685.
4. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.380 — D9r relu (relais en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.40` (enregistrement `3856482`, exécuté par le lanceur le 27/11 à 23:17) : `convert-relais.ts`, `components/source/relais/` (`pins.json` = B1 (30 ; 10), NF (10 ; 20), Com.1 (70 ; 20), NO (10 ; 40), Com.2 (70 ; 40), B2 (30 ; 50), identique au `pinInfo`), `shape-logic.mjs` (seule la ligne « <volts>VDC » suit `voltage`, repli 5 comme `render()`), modèle `relais` dans `sim.ts` (`relaisSim`, `RELAIS_VOLTAGES`, champ `voltage` obligatoire à choix), `sim-relais.test.ts` (4), `relais.test.ts` (6). Conforme à la consigne v379 ; trois contre-épreuves faites (rôle `com2` faux, NF/NO échangées, inscription figée). `tools/capture-kablix.mjs` relève désormais le style calculé des `<text>`.
2. ℹ️ **Constat v379 corrigé** : NF et NO touchent bien le boîtier. Les traits vont de la pastille jusque DANS le boîtier (NF/NO : x 10 → 20, boîtier dès x 16,22), transformations composées ; le convertisseur le vérifie par calcul et lève une erreur sinon. Mon « écart de 5 px » ne tenait pas compte des transformations. Aucune prolongation : les barres du volume s'arrêtent sur la face du boîtier.
3. ✅ **Rejoué** : kompix-core 191/191, kompix-editor 152/153 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `relais.kompix` md5 `e39ac736…` = celui du journal ; `tilt`, `heartbeat`, `led-bar` inchangés.
4. ✅ **Spécification** : modèle `relais` ajouté à la liste des modèles nommés de [systeme_specification.md](docs/systeme_specification.md) (point 153 du `todo.md` de Kompix Editor).
5. ⏳ Choix faits sans Frank (points 146-155 du `todo.md` de Kompix Editor) : cotes à l'échelle du dessin, hauteur 9,6, pattes plates couchées, inscription et vue interne absentes du volume, idée d'animer le contact dans la scène 3D. Suivant proposé : `pca9685`.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.379 — D9r : consigne Kompix Editor (relais en 3D)

1. ✅ **Constat** : le relais (`relais-element.mts`, composant maison, type `relais`, `kind` `relay`) a une propriété `voltage` (choix 3 à 24 V, défaut 5) **inscrite sur le boîtier** par trois `<text>` ajoutés au dessin (`OMRON`, `G5V-1`, `<volts>VDC`), dont le style vient de la CSS de l'élément (Consolas, centré, `#d6d6d6`). Dessin `externe/relais.svg` en mm Inkscape (groupe `matrix(3.7795…)`), viewBox non entier 80,0002 × 60,0003 ; six pattes en traits de 2 px colorés par dégradés (B1/B2 au nord et au sud, NF/NO à l'ouest, Com.1/Com.2 à l'est) ; NF et NO ne touchent pas le boîtier (écart de 5 px). Simulation dans `model.mts` (`relayStates`) : bobine U²/0,2 W, collage à 0,8 × nominale, diode de roue libre obligatoire ; `buildNets` réunit `Com.1`/`Com.2` par leur nom. Aucun modèle relais dans kompix-core.
2. ✅ **Consigne D9r déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/relais.kompix` (Béta), **forme calculée** (`shape.mjs` réécrit l'inscription selon `voltage`, motif de la barre de LED), **nouveau modèle nommé `relais`** (champ `voltage` à choix, constantes de `model.mts`, rôles `b1`/`b2`/`com`/`com2`/`nf`/`no`), boîtier de 9,6 de haut à l'échelle du dessin, pattes couchées prolongées jusqu'au boîtier ; trois contre-épreuves (rôle `com2` faux, NF/NO échangées, inscription figée) ; `v2026.10.0.40`. Rien à modifier dans Kablix.
3. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.378 — D9q relu (capteur d'inclinaison en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.39` (enregistrement `878cc7f`, exécuté par le lanceur le 27/11 à 23:00) : `convert-tilt.ts`, `components/source/tilt/` (`pins.json` = GND, VCC, OUT à l'est, x = 100, y = 20 à 40, identique au `pinInfo` de `tilt-switch-element.mts`), capture, modèle `tilt` dans `sim.ts` (`tiltSim`, actif haut, aucun champ), `sim-tilt.test.ts` (2), `tilt.test.ts` (5). Conforme à la consigne v377 : `pir` non réutilisé et inchangé, champs `sticky`/`state` refusés ; trois contre-épreuves faites (rôle `out` → `DO`, broches à l'ouest, ordre VCC/GND/OUT).
2. ✅ **Rejoué** : kompix-core 187/187, kompix-editor 146/147 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `tilt.kompix` md5 `2ebccf87…` = celui du journal ; `heartbeat`, `ntc-temp`, `pir` inchangés.
3. ✅ **Spécification** : modèle `tilt` ajouté à la liste des modèles nommés de [systeme_specification.md](docs/systeme_specification.md) (point 145 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 138-141 du `todo.md` de Kompix Editor) : cotes à l'échelle du dessin, corps en prisme diagonal posé à 2,2 sur les CMS, petits trous `g59`/`g63` non percés, CMS en plaques. Suivant proposé : `relais`.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG. Pas de consigne suivante déposée (un lot par passage).

---

# v2026.11.5.377 — D9q : consigne Kompix Editor (capteur d'inclinaison en 3D) + fiche FR du tilt corrigée

1. ✅ **Constat** : le capteur d'inclinaison (`tilt-switch-element.mts`, type `tilt`, `kind` `digital-source`, sans `attrs` ni `props`) a un dessin retouché `externe/tilt.svg` au cadre **non entier** 105,82864 × 60, pattes **à l'est** dans l'ordre GND, VCC, OUT (x = 100, y = 20 à 40, avec `number`), sans `pinScale` ; carte `path24` `#19365e` à quatre trous ; corps du capteur à bille `path66` (`#4a91ce`) en rectangle arrondi tourné d'environ −40° ; quatre trous de fixation dessinés non percés (`g59`/`g63`) ; deux résistances CMS ; broches décalées de 0 à −0,06 px ; restes (`g38` à cercles de rayon 0, groupes `g66`…`g68` vides). Simulation : `setInput(pin, el.tilted)`, OUT = 1 incliné, commande au clic maintenu / Ctrl+clic.
2. ✅ **Consigne D9q déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/tilt.kompix` (Béta), volume fixe à 10 px = 2,54, **nouveau modèle nommé `tilt`** (sortie numérique active haute, pattes GND/VCC/OUT ; `pir` non réutilisé : autre déclenchement, autre ordre), corps en prisme du contour de `path66` ; contre-épreuves (rôle sur patte inexistante, ordre ou côté des broches faux) ; `v2026.10.0.39`. Rien à modifier dans Kablix.
3. ✅ **Fiche FR du tilt corrigée** (`docs/fr/composants/tilt.md`) : elle décrivait encore une propriété `state` et un réglage dans l'inspecteur, disparus ; elle décrit maintenant la commande à la souris (clic maintenu, Ctrl+clic verrou), ordre des broches de `pinInfo`. Entrée au CHANGELOG (Correction, Aide).
4. ⏳ **Fiche EN du tilt** (`docs/en/composants/tilt.md`) encore périmée : avant publication. La bulle d'aide du composant est écrite en dur en français dans `tilt-switch-element.mts` (pas de `l10n`) : à reprendre, défaut de traduction relevé.
5. ⏳ **Choix faits sans Frank, à confirmer** : `tilt` pris en suivant de la proposition ; cotes à l'échelle du dessin ; corps en prisme diagonal au lieu d'un cylindre couché ; trous de fixation percés ou non laissés au lot ; CMS en plaques. Idée pour Frank : tirer l'état incliné de l'orientation de la pièce dans la scène 3D.
6. ℹ️ Lot doc seule côté Kablix : pas de `.vsix`, pas de tests Kablix rejoués.

---

# v2026.11.5.376 — D9p relu (capteur de pouls en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.38` (enregistrement `d7fe143`, exécuté par le lanceur le 27/11 à 22:46) : `convert-heartbeat.ts`, `components/source/heartbeat/` (`pins.json` = GND, VCC, OUT à l'est, x = 100, y = 20 à 40), capture, modèle `heartbeat` dans `sim.ts` (`heartbeatSim`, `heartbeatLevel`), `sim-heartbeat.test.ts` (3), `heartbeat.test.ts` (5). Conforme à la consigne v375 : constantes identiques à `pulseWaveform` et au cas `pulse` d'`evalAnalogWave` (`analog-waves.mts`), curseur 0 à 200 / 72 de `heart-beat-sensor-element.mts`, horloge réelle, aucun champ (`sim.bpm` refusé) ; trois contre-épreuves faites (rôle `out` → `AO`, broches à l'ouest, ordre VCC/GND/OUT).
2. ✅ **Rejoué** : kompix-core 185/185, kompix-editor 141/142 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `heartbeat.kompix` md5 `1d5f4071…` = celui du journal ; `ntc-temp` inchangé (`fd552001…`).
3. ✅ **Spécification** : modèles `ntc-temp` (oublié en v374) et `heartbeat` ajoutés à la liste des modèles nommés de [systeme_specification.md](docs/systeme_specification.md) (point 137 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 131-134 du `todo.md` de Kompix Editor) : cotes à l'échelle du dessin, LED couchée en pavé (pas de vrai cylindre couché : la géométrie fixe n'extrude qu'à la verticale), élément sud en pavé hors carte (nature à trancher : capteur optique, bouton ?), CMS en plaques. Suivant proposé : `tilt`.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG. Pas de consigne suivante déposée (un lot par passage).

---

# v2026.11.5.375 — D9p : consigne Kompix Editor (capteur de pouls en 3D)

1. ✅ **Constat** : le capteur de pouls (`heart-beat-sensor-element.mts`, type `heartbeat`, `kind` `analog-source`, `props: []`, curseur `bpm` 0 à 200) a un dessin retouché `externe/heartbeat.svg` au cadre entier 110 × 85, pattes **à l'est** dans l'ordre GND, VCC, OUT (x = 100, y = 20 à 40, avec `number`), sans `pinScale` ; tout le dessin décalé de −9,96 px (`g67`), sous-groupes à l'échelle 1,0218 ; carte `path26` `#19365e` à deux trous ; LED couchée vue en D (`path51`) ; élément hors carte côté sud (`g45`) sous un voile blanc à 63 % (`rect64`) ; deux résistances CMS ; broches décalées de −0,04 à +0,08 px ; groupe `g26` vide.
2. ✅ **Consigne D9p déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/heartbeat.kompix` (Béta), volume fixe à 10 px = 2,54, **nouveau modèle nommé `heartbeat`** dans kompix-core (pattes fixes GND/VCC/OUT, constantes de la courbe PPG de `analog-waves.mts` : base 0,6, amplitude 0,15, gaussiennes 0,16/0,42 de largeur 0,1, dicrote × 0,35, ligne plate 0,08 à 0 bpm, horloge réelle) ; `bpm` reste le curseur de Kablix, pas une propriété ; contre-épreuves (rôle sur patte inexistante, ordre ou côté des broches faux) ; `v2026.10.0.38`. Rien à modifier dans Kablix.
3. ⏳ **Choix faits sans Frank, à confirmer** : `heartbeat` pris en suivant de la proposition (point 124 du `todo.md` de Kompix Editor) ; cotes à l'échelle du dessin ; LED en cylindre couché ; élément sud en pavé hors carte, nommé sans lui prêter de fonction ; CMS en plaques.
4. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.374 — D9o relu (capteur de température NTC en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.37` (enregistrement `84077d1`, exécuté par le lanceur le 27/11 à 22:32) : `convert-ntc-temp.ts`, `components/source/ntc-temp/` (`pins.json` = GND, VCC, OUT à l'est, x = 140, y = 30 à 50), capture, modèle `ntc-temp` dans `sim.ts`, `sim-ntc-temp.test.ts` (3), `ntc-temp.test.ts` (5). Conforme à la consigne v373 : constantes identiques à `ntc-temperature-sensor-element.mts` (R0 10 kΩ, T0 298,15 K, B 3950 K, Rsérie 10 kΩ, −55 à +125 °C), aucun champ, `temperature` laissée au curseur de Kablix ; trois contre-épreuves faites (rôle `out` → `AO`, broches à l'ouest, ordre VCC/GND/OUT).
2. ✅ **Rejoué** : kompix-core 182/182, kompix-editor 136/137 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `ntc-temp.kompix` md5 `fd552001…` = celui du journal ; `pir`, `photoresistor`, `sound` inchangés.
3. ⏳ Choix faits sans Frank (points 124-128 du `todo.md` de Kompix Editor) : cotes à l'échelle du dessin, perle en pavé hors carte côté ouest, pattes droites au lieu des courbes, CMS en plaques, `ntc-temp` pris en premier. Suivant proposé : `heartbeat`.
4. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG. Pas de consigne suivante déposée (un lot par passage).

---

# v2026.11.5.373 — D9o : consigne Kompix Editor (capteur de température NTC en 3D)

1. ✅ **Constat** : le capteur NTC (`ntc-temperature-sensor-element.mts`, type `ntc-temp`, `kind` `analog-source`, `props: []`) a un dessin retouché `externe/ntc-temp.svg` au cadre **non entier** 145,24001 × 77,485306, pattes **à l'est** dans l'ordre GND, VCC, OUT (x = 140, y = 30 à 50, avec `number`), sans `pinScale` ; carte `path32` `#0f3661` percée ; perle de thermistance `path52` **hors de la carte, côté ouest**, reliée par deux pattes courbes `path50`/`path51` ; résistance CMS `path40`/`path41` ; troisième broche décalée de 0,11 px (`g60`) ; restes de retouche (`circle53`/`circle54` de rayon 0, groupes `g56`…`g58` vides).
2. ✅ **Consigne D9o déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/ntc-temp.kompix` (Béta), volume fixe à 10 px = 2,54, **nouveau modèle nommé `ntc-temp`** dans kompix-core (pattes fixes GND/VCC/OUT, constantes de Kablix R0 = 10 kΩ à 25 °C, B = 3950 K, Rsérie = 10 kΩ, −55 à +125 °C) ; `temperature` reste le curseur de Kablix, pas une propriété ; contre-épreuves (rôle sur patte inexistante, ordre ou côté des broches faux) ; `v2026.10.0.37`. Rien à modifier dans Kablix.
3. ⏳ **Choix faits sans Frank, à confirmer** : `ntc-temp` pris en premier de la proposition (point 124 du `todo.md` de Kompix Editor) ; cotes à l'échelle du dessin ; thermistance en pavé vertical comme la photorésistance de D9n ; pattes droites au lieu des courbes du dessin ; résistance CMS en plaque.
4. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.372 — D9n relu (capteur de lumière en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.36` (enregistrement `62fd914`, exécuté par le lanceur le 27/11 à 19:11) : `convert-photoresistor.ts`, `components/source/photoresistor/` (`pins.json` = `pinInfo` brut VCC, GND, DO, AO à l'est, x = 180), capture, `photoresistor.test.ts` (5). Conforme à la consigne v371 : pas de `pinScale`, cadre non entier gardé, modèle `ao-do-sensor` repris sans modification avec `aout: 'AO'`, `dout: 'DO'`, deux contre-épreuves faites (sim sans noms de pattes, ordre du son).
2. ✅ **Rejoué** : kompix-core 179/179, kompix-editor 131/132 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `photoresistor.kompix` md5 `0fd4c9e5…` = celui du journal ; `flame`, `gas-sensor`, `sound` inchangés depuis `2cb09fd`.
3. ℹ️ Écarts relevés par le lot, sans conséquence : anneau `path64` décalé de 0,72 px du trou de fixation, anneaux `ellipse37`/`ellipse38` décalés d'environ 0,5 px des petits trous (dessin de Frank, non touché) ; le volume suit les trous de `path33`.
4. ⏳ Choix faits sans Frank (points 118-124 du `todo.md` de Kompix Editor) : cotes, photorésistance en pavé vertical (la géométrie fixe n'extrude qu'à la verticale), hauteurs, CMS en plaques, lot suivant de C6.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG. Pas de consigne suivante déposée (un lot par passage).

---

# v2026.11.5.371 — D9n : consigne Kompix Editor (capteur de lumière en 3D)

1. ✅ **Constat** : le capteur de lumière (`photoresistor-sensor-element.mts`, type `photoresistor`) a un dessin retouché `externe/photoresistor.svg` au cadre **non entier** 185,38074 × 66,60199, pattes **à l'est** dans l'ordre VCC, GND, DO, AO (x = 180, y = 20 à 50), noms courts `AO`/`DO`, sans `pinScale` ni `number` ; carte bleu nuit `path33` à trois trous (anneau `path64` décalé de 0,72 px du trou de fixation) ; photorésistance `path36` **hors de la carte, côté ouest**, reliée par deux pattes ; potentiomètre `rect62`, comparateur `rect61` ; tout le dessin à `opacity:0.85` ; groupes `g74`…`g77` vides.
2. ✅ **Consigne D9n déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/photoresistor.kompix` (Béta), volume fixe à 10 px = 2,54 (carte trouée, photorésistance posée comme la photodiode de la flamme, potentiomètre, comparateur, 4 broches côté est), modèle `ao-do-sensor` repris sans modification avec `aout: 'AO'`, `dout: 'DO'` ; contre-épreuves (noms de pattes retirés du `sim`, ordre ou côté des broches faux) ; `v2026.10.0.36`. Rien à modifier dans Kablix.
3. ⏳ **Choix faits sans Frank, à confirmer** : cotes à l'échelle du dessin ; photorésistance en disque Ø ≈ 4,7 × 2 mm ; hauteurs du potentiomètre (≈ 5 mm) et du comparateur (≈ 1,5 mm) ; petits composants CMS en plaques ou omis.
4. ℹ️ Dernier capteur de la famille `ao-do-sensor`. Suivant de C6 à proposer à Frank. Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.370 — D9m relu ; fiches d'aide des capteurs à double sortie ; gras de la feuille de route

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.35` (enregistrement `2cb09fd`, exécuté par le lanceur le 26/11 à 19:26) : `convert-sound.ts`, `components/source/sound/` (`pins.json` = `pinInfo` brut AOUT, GND, VCC, DOUT à l'ouest, x = 10), capture, `sound.test.ts` (5). Conforme à la consigne : pas de `pinScale`, décalage `translate(-10,-10)` du groupe `g78` appliqué et contrôlé par contre-épreuve, modèle `ao-do-sensor` repris sans modification (`flame.kompix` et `gas-sensor.kompix` refaits identiques octet pour octet), deux contre-épreuves faites. Rejoué : kompix-core 179/179, kompix-editor 126/127 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ✅ **Écart à la consigne vérifié et approuvé** : micro posé au cercle gris `circle73` (côté est, centre (142,07 ; 43,21) dans le dessin) et non à l'anneau `path39`. Dans `externe/sound.svg`, `path39` a le même centre que le trou de la carte `path32` (≈ 68,8 ; 44,7) : c'est la pastille du trou de fixation. La consigne v369 se trompait.
3. ✅ **Fiches d'aide FR** des quatre capteurs `ao-do-sensor` (`flame`, `gas-sensor`, `sound`, `photoresistor`) : propriétés Wokwi périmées (`state`, `value`) remplacées par `sensitivity` (seuil, défaut 50) ; sens réel des sorties (AOUT baisse quand l'intensité monte, DOUT/DO actif bas), comme dans `sim.mts` (`aoDoSensorBindings`) et `analog-digital-sensor.mts` ; réglage par le curseur du composant en simulation. Signalé par le point 15 du lot C6m, commencé par la session de nuit (coupée à 19:35, limite des 5 h) et terminé ici. ⏳ Fiches EN : avant publication.
4. ✅ **[roadmap.md](roadmap.md)** : gras abîmé par une édition visuelle (paragraphe « Total », « Pièges », questions 1 à 6) remis comme avant ; la réponse de Frank à la question 6 (« On fait D5 puis D1, D2 puis le reste… ») est gardée.
5. ℹ️ **Nuit du 26/11** : six lots enchaînés de 19:00 à 19:33 (D9j à D9m), puis arrêt sur la limite des 5 h (93 % à 19:33, retour à minuit). Le lanceur ne reprend pas après une limite : rien n'a tourné de minuit à 9 h.
6. ℹ️ Pas de consigne D9n déposée (suivant naturel : capteur de lumière `photoresistor`, pattes `AO`/`DO`). Lot sans code : pas de `.vsix`.

---

# v2026.11.5.369 — D9l relu ; D9m : consigne Kompix Editor (capteur de son en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.34` (enregistrements `1640915`, `83918ec`, `4b8d445`, exécutés par le lanceur) : `convert-gas-sensor.ts`, `components/source/gas-sensor/` (`pins.json` = `pinInfo` brut AOUT, DOUT, GND, VCC à x = 140), capture, `gas-sensor.test.ts` (5). Conforme à la consigne : pas de `pinScale`, modèle `ao-do-sensor` repris sans modification (`flame.kompix` refait identique octet pour octet), SVG nettoyé a minima par le script (`xmlns:xlink`, nœuds `false`, commentaire), géométrie contrôlée par chaînes exactes du dessin, deux contre-épreuves faites, paquet refait deux fois aux mêmes octets. Rejoué : kompix-core 179/179, kompix-editor 121/122 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ℹ️ Choix justifiés par le lot : capteur MQ couleur du boîtier `#dedede` (la grille n'occupe que le centre) ; LED CMS gardées en plaques (ce sont les deux LED que Kablix allume) ; tige partant de la face de l'embase pour éviter une collision. Points 106-111 du `todo.md` de Kompix Editor.
3. ✅ **Constat pour la suite** : le capteur de son (`small-sound-sensor-element.mts`, type `sound`) a un dessin retouché `externe/sound.svg` 150 × 70 **entièrement décalé** (groupe `g78` en `translate(-10,-10)`), pattes **à l'ouest** dans l'ordre AOUT, GND, VCC, DOUT (x = 10, y = 20 à 50), sans `pinScale` ; carte rouge `path32` avec encoche à l'est et trou sous le micro ; micro en anneau `path39` ; potentiomètre bleu `rect39` **dessiné** (absent du gaz) ; broches en `<use>` de `header-pin`.
4. ✅ **Consigne D9m déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/sound.kompix` (Béta), volume fixe à 10 px = 2,54 (carte au contour exact, micro cylindrique, potentiomètre, 4 broches côté ouest), réemploi du modèle `ao-do-sensor` sans le modifier, contre-épreuves (décalage du groupe oublié, ordre des broches du gaz) ; `v2026.10.0.35`. Rien à modifier dans Kablix.
5. ⏳ **Choix faits sans Frank, à confirmer** : cotes à l'échelle du dessin ; hauteurs du micro et du potentiomètre ≈ 5 mm ; petits composants CMS en plaques ou omis.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (le capteur de gaz en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.368 — D9k relu ; D9l : consigne Kompix Editor (capteur de gaz en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.33` (enregistrement `971763b`, exécuté par le lanceur) : `convert-flame.ts`, `components/source/flame/` (`pins.json` aux positions brutes, SVG, capture), modèle `ao-do-sensor` de `sim.ts` (`ResolvedAoDoSensor`, `aoDoSensorSim`, champs `sensitivity`/`aout`/`dout`), nouveau type de champ `number`, `sim-ao-do-sensor.test.ts` (3), `flame.test.ts` (5). Conforme à la consigne : 4 pattes dans l'ordre de `pinInfo`, `pinScale` appliqué par le script (positions effectives 207,29 ; 15,21 à 45,21, contrôlées par le test), dessin sous un groupe `scale(10/9,6)`, DOUT actif bas, deux contre-épreuves faites, paquets existants refaits à l'identique. Rejoué : kompix-core 179/179, kompix-editor 116/117 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ✅ **Point 105 de Kompix Editor** (modèle `ao-do-sensor` à reporter côté Kablix) : paragraphe « Composants électroniques en 3D (D9) » ajouté à [systeme_specification.md](docs/systeme_specification.md) (modèles nommés du bloc `sim`, `ao-do-sensor`, type de champ `number`).
3. ✅ **Constat pour la suite** : le capteur de gaz (`gas-sensor-element.mts`) a un dessin retouché `externe/gas-sensor.svg` 150 × 70, **sans `pinScale`**, pattes dans l'ordre AOUT, DOUT, GND, VCC (x = 140, y = 20 à 50, inverse du capteur de flamme) ; carte `path31` bleue 113,14 × 61,15 px à 4 trous, cylindre MQ r 32,06 px, pas de potentiomètre dessiné ; SVG Inkscape avec deux nœuds texte `false` et un `xlink:href` sans espace de noms (toléré par `unsafeSVG`).
4. ✅ **Consigne D9l déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/gas-sensor.kompix` (Béta), volume fixe à 10 px = 2,54 (carte trouée, cylindre MQ, 4 broches couchées), réemploi du modèle `ao-do-sensor` sans le modifier, contre-épreuves (échelle de la flamme appliquée à tort, ordre des broches inversé) ; `v2026.10.0.34`. Rien à modifier dans Kablix.
5. ⏳ **Choix faits sans Frank, à confirmer** : cotes à l'échelle du dessin (carte ≈ 28,7 × 15,5 mm, cylindre ≈ 16,3 mm de diamètre, hauteur ≈ 10 mm) ; pas de potentiomètre (absent du dessin) ; LED CMS en plaques minces ou omises.
6. ℹ️ Lot sans code Kablix (doc de spécification seulement) : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (le capteur de flamme en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.367 — D9j relu ; D9k : consigne Kompix Editor (capteur de flamme en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.32` (enregistrement `58f5240`, exécuté par le lanceur) : `convert-pir.ts`, `components/source/pir/` (`pins.json`, SVG, capture), modèle `pir` de `sim.ts` (`ResolvedPir`, `pirSim`), `sim-pir.test.ts` (2), `pir.test.ts` (5). Conforme à la consigne : 3 pattes identiques à `pinInfo` (VCC 40,100 ; OUT 50,100 ; GND 60,100), volume fixe, sortie numérique active haute, deux contre-épreuves faites. Rejoué : kompix-core 176/176, kompix-editor 111/112 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ℹ️ Écarts justifiés par le lot : carte au contour du circuit bleu `path31` (24 × 19,66) et non au carré `rect31`, devenu le socle de la lentille ; dôme en 6 disques empilés (le format n'extrude que des contours plans). Points 96-97 du `todo.md` de Kompix Editor.
3. ✅ **Constat pour la suite** : le capteur de flamme (`flame-sensor-element.mts`) est le **seul** composant du catalogue encore au pas Wokwi (`pinScale: WOKWI_PIN_SCALE` = 10/9,6) ; positions effectives après agrandissement et calage (`pinPos`/`snapPinTo` de `editor.mts`) : cadre 208,33 × 64,06, pattes x = 207,29, y = 15,21 / 25,21 / 35,21 / 45,21 (VCC, GND, DOUT, AOUT). Propriété `sensitivity` (0-100, défaut 50) ; AOUT = 1 − intensité/100 ; DOUT actif bas (`setInput(DOUT, !detected)`). Gaz, son et lumière partagent ce `kind` `ao-do-sensor`.
4. ✅ **Consigne D9k déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/flame.kompix` (Béta), volume fixe à 10 px = 2,54 sur le dessin effectif (carte, photodiode, potentiomètre, 4 broches), propriété `sensitivity`, nouveau modèle nommé générique `ao-do-sensor` (seuil, AOUT descendant, DOUT actif bas, rôles), traitement du `pinScale` imposé et contrôlé par contre-épreuve ; `v2026.10.0.33`. Rien à modifier dans Kablix.
5. ⏳ **Choix faits sans Frank, à confirmer** : cotes à l'échelle du dessin (52,9 × 16,3 mm) ; composants CMS du dessin en plaques minces ou omis ; un seul modèle `ao-do-sensor` pour les quatre capteurs de la famille.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (le PIR en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.366 — D9i relu ; D9j : consigne Kompix Editor (détecteur de mouvement PIR en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.31` (enregistrement `e8218f0`, exécuté par le lanceur) : `convert-dht.ts`, `components/source/dht22/` et `dht11/` (`pins.json`, SVG, captures), modèle `dht` de `sim.ts` (`ResolvedDht`, `DHT_VARIANTS`, `dhtSim`, champ `variant` à liste `choices`), `sim-dht.test.ts` (2), `dht.test.ts` (10). Conforme à la consigne : 4 pattes identiques à `pinInfo` (VCC, DATA, NC, GND en x = 20 à 50 ; y = 120 et 90), deux paquets à volume fixe, plages recopiées de `MODELS`, `NC` sans rôle, deux contre-épreuves faites. Rejoué : kompix-core 174/174, kompix-editor 106/107 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ℹ️ Nouveauté générale du lot : les champs d'un modèle nommé admettent une liste `choices` (valeur en clair hors liste refusée par `validateSim`). Le DHT11 se capture par `dht22?model=dht11` (même élément Kablix).
3. ✅ **Constat pour la suite** : le PIR de Kablix (`pir-motion-sensor-element.mts`) a un dessin 100 × 103,45 et 3 pattes (VCC 40,100 ; OUT 50,100 ; GND 60,100) ; aucune propriété ni `attrs` au catalogue (`kind: 'digital-source'`, `digitalPin: 'OUT'`) ; sortie active haute = simulation ET (survol OU verrouillage), lue en direct par `sim.mts`.
4. ✅ **Consigne D9j déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/pir.kompix` (Béta), volume fixe à 10 px = 2,54 (carte, dôme, 3 broches), nouveau modèle nommé `pir` (`output: 'digital'`, `activeHigh: true`, rôles `out`/`vcc`/`gnd`), deux contre-épreuves ; `v2026.10.0.32`. Rien à modifier dans Kablix.
5. ⏳ **Choix faits sans Frank, à confirmer** : cotes à l'échelle du dessin (carte ≈ 17,3 mm, le HC-SR501 réel fait 32 × 24) ; potentiomètres et cavalier du module réel non représentés.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (les DHT en 3D sont au CHANGELOG de Kompix Editor).

---

# v2026.11.5.365 — D9h relu ; D9i : consigne Kompix Editor (capteurs DHT22 et DHT11 en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.30` (enregistrement `cbb194f`, exécuté par le lanceur) : `convert-neopixel.ts`, `components/source/neopixel/` (`pins.json`, SVG, capture), `neopixel.test.ts` (7 tests), `docs/bibliotheque.md`. Conforme à la consigne : 4 pattes identiques à `pinInfo` de `neopixel-element.mts` (VDD 10,10 ; DOUT 10,20 ; VSS 30,20 ; DIN 30,10), volume fixe, `led-chain` WS2812 à 1 LED (rôle `data` sur `DIN`), `sim.ts` non touché, deux contre-épreuves faites. Rejoué : kompix-core 172/172, kompix-editor 96/97 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ℹ️ Écarts justifiés par le lot : les quatre cercles R, V, B et halo regroupés en `g.pixel` (le halo seul serait resté à `opacity="0"`) ; volume à l'échelle propre du dessin (3,7795 px/mm) et non à 10 px = 2,54 ; pattes 3D réduites à leur partie hors du boîtier (le dessin les fait chevaucher). Points 87-91 du `todo.md` de Kompix Editor.
3. ✅ **Constat pour la suite** : un seul élément Kablix (`dht22-element.mts`, table `MODELS`) habille deux types de catalogue, `dht22` (cadre 70 × 124,99, broches y = 120, 0-100 %, −40-80 °C, pas 0,1) et `dht11` (cadre 70 × 100, broches y = 90, 20-90 %, 0-50 °C, pas 1) ; 4 pattes VCC, DATA, NC, GND en x = 20 à 50 ; aucune propriété au catalogue ; moteur `engines/dht22.mts`.
4. ✅ **Consigne D9i déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `dht22.kompix` et `dht11.kompix` (Béta), un seul script `convert-dht.ts`, volume fixe à 10 px = 2,54 (boîtier, face ajourée simplifiée, 4 broches), nouveau modèle nommé `dht` (champ `variant`, plages recopiées de `MODELS`), deux contre-épreuves ; `v2026.10.0.31`. Rien à modifier dans Kablix.
5. ✅ **Correction d'aide** relevée au passage : `docs/fr/composants/dht22.md` nommait encore la patte de données `SDA` (ancien nom de Wokwi) ; renommée `DATA` comme sur le composant et dans la fiche du DHT11. CHANGELOG (Correction, Aide).
6. ⏳ Même correction dans `docs/en/composants/dht22.md` : avant publication, avec les autres langues.
7. ⏳ **Choix faits sans Frank, à confirmer** : deux paquets séparés (comme au catalogue) plutôt qu'un paquet à propriété `model` ; cotes à l'échelle du dessin, profondeur du composant réel.
8. ℹ️ Lot sans code Kablix (consigne + une fiche d'aide) : pas de `.vsix`, pas de tests Kablix rejoués.

---

# v2026.11.5.364 — D9g relu ; D9h : consigne Kompix Editor (LED NeoPixel seule en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.29` (enregistrement `04169fa`, exécuté par le lanceur) : `convert-ili9341.ts`, `components/source/ili9341/` (`pins.json`, SVG, capture), modèle `ili9341` de `sim.ts` (`ResolvedIli9341`, `ili9341Sim`, aucun champ), `sim-ili9341.test.ts`, `ili9341.test.ts`. Conforme à la consigne : 9 pattes identiques à `pinInfo` de `ili9341-element.mts` (y = 300, x = 60 à 140), `dc` → `D/C`, volume fixe, deux contre-épreuves faites. Rejoué : kompix-core 172/172, kompix-editor 89/90 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ✅ **Constat pour la suite** : le NeoPixel seul de Kablix (`neopixel-element.mts`) a un dessin 40 × 30 (boîtier 5050 à 3,7795 px/mm) et 4 pattes sur la grille (VDD 10,10 ; DOUT 10,20 ; VSS 30,20 ; DIN 30,10) ; aucune propriété au catalogue ; couleur posée par l'hôte en `r/g/b`, aucun `.pixel` dans le dessin.
3. ✅ **Consigne D9h déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/neopixel.kompix` (Béta), volume fixe sur le motif de l'anneau, une forme du dessin marquée `pixel` (halo `ellipse26` de préférence), volume = LED 5050 `pixel-0` + 4 `patte-<nom>`, `sim` `led-chain` WS2812 à 1 LED, deux contre-épreuves ; `v2026.10.0.30`. Rien à modifier dans Kablix.
4. ⏳ **Choix faits sans Frank, à confirmer** : LED CMS nue (ni module ni LED traversante 5 mm) ; forme marquée `pixel`.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (le TFT en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.363 — D9f relu ; D9g : consigne Kompix Editor (écran TFT ILI9341 en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.28` (enregistrement `18c0e25`, exécuté par le lanceur) : `convert-oled-ssd1306.ts`, `components/source/oled-ssd1306/` (`pins.json`, `shape-logic.mjs`, `shape.mjs`, SVG), modèle `ssd1306` de `sim.ts` (`ResolvedSsd1306`, `ssd1306Roles`), `sim-ssd1306.test.ts`, `oled-ssd1306.test.ts`. Conforme à la consigne : 8 pattes des deux variantes identiques à `pinInfo` de `ssd1306-element.mts` (y = 20, x = 59 à 129), adresse `0x3c` en I²C seulement, toute valeur autre que `spi` → I²C, deux contre-épreuves faites. Rejoué : kompix-core 170/170, kompix-editor 84/85 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ℹ️ Écart signalé par le lot : à l'échelle du dessin la carte fait 48,3 × 35,6, alors qu'un module 0,96″ du commerce fait ≈ 27 × 27 ; laissé à Frank (point 79 du `todo.md` de Kompix Editor).
3. ✅ **Constat pour la suite** : le TFT de Kablix (`ili9341-element.mts`) a un dessin 200 × 310 et 9 pattes fixes à y = 300, x = 60 à 140 (VCC, GND, CS, RST, D/C, MOSI, SCK, LED, MISO), aucune propriété au catalogue (`flipHorizontal`/`flipVertical` non exposés) ; écran = canvas 240 × 320 sur `rect60` ; SPI seulement (`spi-tft`, `Ili9341Device`).
4. ✅ **Consigne D9g déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/ili9341.kompix` (Béta), paquet à volume fixe (pas de propriété), dessin retouché tel quel, pattes contrôlées contre une capture, volume à l'échelle du dessin (carte ≈ 49,4 × 77,6 × 1,6, dalle `ecran`, 9 broches, `broche-dc` pour `D/C`), modèle nommé `ili9341` sans champ dans `sim.ts`, deux contre-épreuves ; `v2026.10.0.29`. Rien à modifier dans Kablix.
5. ⏳ **Choix faits sans Frank, à confirmer** : cotes à l'échelle du dessin (proches d'un module 2,8″ du commerce, ≈ 50 × 86) ; pas d'image dans le volume 3D ; retournements non exposés, comme au catalogue.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (l'OLED en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.362 — D9e relu ; D9f : consigne Kompix Editor (écran OLED SSD1306 en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.27` (enregistrement `5851cac`, exécuté par le lanceur) : `convert-led-bar.ts`, `components/source/led-bar/` (`pins.json`, `shape-logic.mjs`, `shape.mjs`, SVG), modèle `led-bar` de `sim.ts` (`ledBarSim`, `ledBarColors`, palettes `GYR`/`BCYR`), `sim-led-bar.test.ts`, `led-bar.test.ts`. Conforme à la consigne : 20 pattes identiques à `pinInfo` de `led-bar-graph-element.mts` (A1…A10 x = 10, C1…C10 x = 40, numéros 20 à 11), palettes recopiées de l'élément, deux contre-épreuves faites. Rejoué : kompix-core 167/167, kompix-editor 79/80 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ℹ️ Choix du lot : forme calculée alors que dessin et pattes sont fixes (le format ne colore pas une pièce du volume d'après une propriété sans script) ; justifié dans le `todo.md` de Kompix Editor.
3. ✅ **Constat pour la suite** : l'OLED de Kablix (`ssd1306-element.mts`) a un dessin 190 × 140 fixe et 8 pattes à y = 20, x = 59 à 129 (hors grille de 10, repris tel quel) ; `pins` (`i2c`/`spi`) ne change que leurs NOMS ; écran = canvas 128 × 64 calé sur le plus grand `rect` non texturé du dessin ; adresse `0x3c` en I²C seulement. `capture-kablix.mjs` : passer `ssd1306`, pas `oled-ssd1306`.
4. ✅ **Consigne D9f déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/oled-ssd1306.kompix` (Béta), forme calculée selon `pins`, dessin retouché tel quel, pattes contrôlées contre deux captures, volume à l'échelle du dessin (10 px = 2,54 mm : carte 48,3 × 35,6 × 1,6, dalle `ecran`, 8 broches), modèle nommé `ssd1306` dans `sim.ts`, deux contre-épreuves ; `v2026.10.0.28`. Rien à modifier dans Kablix.
5. ⏳ **Choix faits sans Frank, à confirmer** : cotes prises à l'échelle du dessin ; pas d'image dans le volume 3D (dalle unie).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (la barre de LED en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.361 — D9d relu ; D9e : consigne Kompix Editor (barre de 10 LED en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.26` (enregistrement `15f5d55`, exécuté par le lanceur) : `convert-lcd.ts`, `components/source/lcd/` (`pins.json`, `shape-logic.mjs`, quatre SVG), modèle `lcd` de `sim.ts`, `sim-lcd.test.ts`, `lcd.test.ts`. Conforme à la consigne : pattes des quatre variantes identiques à `VARIANTS` de `lcd1602-element.mts` (I²C x = 20, y = 50 à 80 ; parallèle x = 40 à 190, y = 140 ou 190), adresse `0x27` en I²C seulement, deux contre-épreuves faites. Rejoué : kompix-core 163/163, kompix-editor 74/75 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ℹ️ Écart signalé par le lot : broches parallèles au bord SUD (comme le dessin de Kablix) et non au bord haut (modules du commerce) ; laissé à Frank (point 71 du `todo.md` de Kompix Editor).
3. ✅ **Constat pour la suite** : la barre de LED de Kablix (`led-bar-graph-element.mts`) a un dessin et 20 pattes fixes (A1…A10 à x = 10, C1…C10 à x = 40, numéros 20 à 11) ; seule `color` change la couleur des segments (`GYR` par défaut au catalogue ; `BCYR` dans l'élément mais pas au catalogue). `capture-kablix.mjs` : passer `led-bar-graph`, pas `led-bar`.
4. ✅ **Consigne D9e déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/led-bar.kompix` (Béta), dessin retouché tel quel, pattes contrôlées contre une capture, volume DIP-20 du commerce (boîtier 25,4 × 10,1 × 7,9, 10 segments nommés aux couleurs de la palette, broches au pas de 2,54), modèle nommé `led-bar` dans `sim.ts`, deux contre-épreuves ; `v2026.10.0.27`. Rien à modifier dans Kablix.
5. ⏳ **Choix faits sans Frank, à confirmer** : cotes d'une barre DIP-20 du commerce ; palette `BCYR` laissée hors du paquet comme hors du catalogue.
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (le LCD en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.360 — D9c relu ; D9d : consigne Kompix Editor (afficheur LCD texte en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.25` (enregistrement `3a21b6e`, exécuté par le lanceur) : `convert-7seg.ts`, `components/source/7seg/` (`pins.json`, `shape-logic.mjs`), modèle `7segment` de `sim.ts`, `sim-7segment.test.ts`, `7seg.test.ts`. Conforme à la consigne : pattes des trois variantes identiques à `VARIANTS` de `7segment-element.mts` (contrôlées une à une), rôles COM.1/COM.2 ou DIG1…DIGn, repli sur 1 chiffre comme Kablix, deux contre-épreuves faites. Rejoué : kompix-core 161/161, kompix-editor 69/70 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ✅ **Constat pour la suite** : le LCD de Kablix (`lcd1602-element.mts`) a 4 variantes, `pins` (`i2c`/`full`) × `lcdSize` (`16x2`/`20x4`), 4 ou 16 pattes ; défaut `full` dans l'élément mais `i2c` au catalogue (les captures doivent poser `pins=i2c`) ; `lcdSize` réécrit `cols`/`rows` dans `editor.mts` ; texte simulé en I²C seulement.
3. ✅ **Consigne D9d déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/lcd.kompix` (Béta), forme calculée selon `pins`/`lcdSize`, dessins retouchés tels quels (zone de caractères gardée), pattes contrôlées contre quatre captures, volume de module du commerce (carte, cadre, vitre, broches au pas de 2,54, adaptateur PCF8574 en I²C), modèle nommé `lcd` dans `sim.ts`, deux contre-épreuves ; `v2026.10.0.26`. Rien à modifier dans Kablix.
4. ⏳ **Choix faits sans Frank, à confirmer** : cotes des modules 16 × 2 et 20 × 4 ; pas de texte dans le volume 3D ; adresse I²C `0x27` fixe comme le catalogue.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (le 7 segments en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.359 — D9b relu ; D9c : consigne Kompix Editor (afficheur 7 segments en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.24` (enregistrement `ea89e06`, exécuté par le lanceur) : `convert-neopixel-matrix.ts`, `led-chain.ts` (`groupPixelStyle`, `paintPixel`), `updateLeds` de `main.ts`, `neopixel-matrix.test.ts`, source et capture. Conforme à la consigne : pattes = `pinInfo` (GND/VCC/DIN/DOUT, y = 190, x = 90 à 120), LED 0 au nord-ouest puis ligne par ligne (ordre de `sim.mts`), rendu des groupes copié de `setPixel`, LED simples inchangées, deux contre-épreuves faites. Rejoué : kompix-core 159/159, kompix-editor 64/65 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ✅ **Constat pour la suite** : l'afficheur 7 segments de Kablix change de dessin ET de pattes selon `digits` (1, 2 ou 4 : trois SVG retouchés, 10 ou 12 pattes) ; il demande donc une forme calculée (`shape.mjs`, comme le ruban), pas un paquet à volume fixe. Sa simulation n'est pas une chaîne de LED : modèle nommé repris de Kablix, sur le motif de D3. `capture-kablix.mjs` importe `<type>-element.mts` : passer `7segment`, pas `7seg`.
3. ✅ **Consigne D9c déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/7seg.kompix` (Béta), forme calculée selon `digits`/`colon`/`color`, dessins retouchés de Kablix tels quels, pattes contrôlées contre trois captures, volume d'afficheur 0,56″ (segments en pièces nommées, broches au pas de 2,54), modèle nommé `7segment` dans `sim.ts`, deux contre-épreuves ; `v2026.10.0.25`. Rien à modifier dans Kablix.
4. ⏳ **Choix faits sans Frank, à confirmer** : 1, 2 ou 4 chiffres seulement comme dans Kablix (N quelconque non fait) ; cotes d'un afficheur 0,56″ du commerce ; pas d'« essai des segments » dans l'éditeur.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (la matrice en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.358 — D9a relu ; D9b : consigne Kompix Editor (matrice NeoPixel en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.23` (enregistrement `17309ff`, exécuté par le lanceur) : `convert-led-ring.ts`, `led-ring.test.ts`, source et capture. Conforme à la consigne : pattes identiques à `pinInfo` de `led-ring-element.mts` (GND/VCC/DIN/DOUT, y = 160, x = 60 à 90), sens horaire cohérent entre dessin (rotate SVG) et volume (LED 0 au nord, LED 4 à l'est), pastilles sur la couronne, contre-épreuve faite. Rejoué : kompix-core 159/159, kompix-editor 57/58 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ✅ **Constat pour la suite** : la matrice NeoPixel de Kablix dessine ses LED en `<g class="pixel">` (4 cercles à `opacity="0"`), pas en `rect` ; l'« Essai des LED » de Kompix Editor, qui pose `fill`/`filter` sur `.pixel`, n'allumerait rien. Ordre des LED dans `sim.mts` : ligne par ligne, pas en serpentin.
3. ✅ **Consigne D9b déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/neopixel-matrix.kompix` (Béta), 64 LED fixes WS2812 ligne par ligne, dessin retouché de Kablix tel quel, pattes contrôlées contre une capture, volume carte 65 × 65 × 1,6 et LED 5050 au pas de 8 mm, essai des LED en groupe corrigé dans l'hôte, deux contre-épreuves ; `v2026.10.0.24`. Rien à modifier dans Kablix.
4. ⏳ **Choix faits sans Frank, à confirmer** : 8 × 8 fixe comme dans Kablix (taille réglable et serpentin non faits) ; cotes d'une matrice rigide du commerce.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (l'anneau en 3D est au CHANGELOG de Kompix Editor).

---

# v2026.11.5.357 — recette de test ajoutée à la liste

1. ✅ Point 2 de la liste « à faire » : recette `.md` pour tout tester, à écrire quand le point 1 sera terminé.
2. ℹ️ Lot sans code : pas de `.vsix`, pas d'entrée au CHANGELOG.

---

# v2026.11.5.356 — D9a : consigne Kompix Editor (anneau de LED converti en `.kompix` 3D)

1. ✅ **Constat** : D1 à D8 faits ; D7c (fin de course) et le champ progressif bloqués par Frank. Lot faisable suivant de la piste 11 : la décision 7 de Frank (Kompix Editor crée aussi des composants 3D purement électroniques), qui correspond au lot C6 du `roadmap.md` de Kompix Editor (rang 7, « tout se convertit, dans l'ordre », décision A.1).
2. ✅ **D9 ouvert** dans la liste « à faire » : composants électroniques en 3D, un composant par lot, en commençant par l'anneau de LED (le plus proche du ruban converti en C5).
3. ✅ **Consigne D9a déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `components/led-ring.kompix` (Béta) produit par `convert-led-ring.ts`, dessin = SVG retouché de Kablix tel quel, pattes contrôlées au px près contre une capture Kablix, volume (couronne 68/52 × 1,6 mm, 16 pièces `pixel` 5050), `sim` `led-chain` WS2812 16 LED, tests + contre-épreuve, CHANGELOG ; `v2026.10.0.23`. Rien à modifier dans Kablix.
4. ⏳ **Choix faits sans Frank, à confirmer** : 16 LED fixes comme dans Kablix (nombre réglable 12/16/24 non fait) ; cotes de la couronne et des LED d'après un anneau du commerce.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.355 — D8b relu ; D8c : montage importé d'un STEP dans la vue 3D

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.22` (enregistrement `aff8b60`, exécuté par le lanceur) : `occt.ts` (téléchargement vérifié en mémoire avant écriture, cache revérifié, repli unpkg sur réseau/HTTP seulement), `step-import.ts` pur, `step-commands.ts` (dialogues, canal « Kompix »). Conforme à la consigne. Rejoué : kompix-core 159/159, kompix-editor 52/53 (échec connu `led-strip.kompix`, point 29 de son `todo.md`).
2. ✅ **Défaut trouvé et corrigé** : [scene3d.mts](src/webview/mecanique/scene3d.mts) ramenait chaque maillage de pièce `fichier` au centre de sa boîte ; un STEP importé (pose nulle, coordonnées globales) s'empilait donc à l'origine. `geometrieMaillage` prend `recentrer` (vrai pour les pièces `mesh` d'un paquet, faux pour les pièces `fichier`). Effet de bord : le sol de `robot-deux-roues` (pavé Z −2…0) descend de 1 mm, dessus à Z = 0 comme voulu.
3. ✅ **Couleur** : `extra.couleur` (`#rrggbb`) lue par `lireSysteme` ([systeme.ts](src/systeme.ts), champ `couleur`), passée par `vue3D`, appliquée aux pièces `fichier` sans couleurs de sommets. L'écriture du document travaille sur le brut : `extra` reste intact.
4. ✅ **Démonstrateur** `docs/exemples/mecanique/robot-step/` (`.projix`, `.ino`, `robot-mini.step` d'origine) fabriqué par [scripts/_exemple-step.mjs](scripts/_exemple-step.mjs) avec le VRAI `stepToSystem` et `occt-import-js` du dépôt Kompix Editor (même appel que la commande d'import) : 5 pièces (`chassis`, `servo:S1`, `aimant:A1`, `hall:U3`, `entretoise`), schéma Uno + servo S1 + aimant A1 + Hall U3. Exclu du `.vsix` (`docs/exemples/**`).
5. ✅ **Bancs** : `verify:vue3d` 77 → 85 (étage G : pièces à la boîte de leur STL, séparées, rôles, Hall lu entre deux pièces importées, couleur lue/ignorée/appliquée) ; contre-épreuve recentrage rétabli → 3 échecs. `verify:exemples-meca` 34/34 (robot-step ajouté). `verify:systeme`, `verify:volumes`, `verify:cinematique`, `verify:docs` verts. `verify:all` : 181/185 ; échecs connus `verify:linter` (ruban Pico, déjà en v344) et `verify:i18n` (ES/ZH, attendus), `verify:help-bars` (bouton 3D absent de l'aide EN, attend la publication), `verify:analyseur-sans-declenchement` instable (`sessionStorage` refusé), vert au rejeu seul.
6. ✅ **Docs** : [systeme_specification.md](docs/systeme_specification.md) (pièce `fichier` non recentrée, couleur, sections « Commande d'import (D8b) » et « Montage importé dans la vue 3D (D8c) », D8 fait), [docs/fr/3D-view.md](docs/fr/3D-view.md) (section STEP, troisième exemple) ; CHANGELOG (Projets).
7. ⏳ **Choix faits sans Frank, à confirmer** : pièce `fichier` dans les coordonnées de son fichier (non recentrée) ; couleur des sommets prioritaire sur `extra.couleur`.
8. ⏳ `docs/en/3D-view.md` : section STEP et troisième exemple avant publication.
9. ⏳ Essai F5 par Frank : importer `robot-mini.step` dans un projet par Kompix Editor, l'ouvrir dans Kablix, vue 3D.
10. ℹ️ D1 à D8 faits ; D7c (fin de course) et le champ progressif restent bloqués par Frank. Les autres ⏳ attendent Frank ou la publication.
11. ℹ️ Mode nuit : `.vsix` construit, non installé.

---

# v2026.11.5.354 — D8a : relecture Kompix Editor v21 ; D8b : consigne Kompix Editor (WASM à la demande, commande d'import)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.21` (enregistrement `9847748`) : `step.ts` pur, conforme à la consigne ; règle ajoutée par la nuit et retenue : un maillage à rôle dans un nœud sans rôle fait sa propre pièce (OpenCascade aplatit les sous-assemblages de solides). Constats sur le fichier réel : millimètres, coordonnées globales. `npm test -w kompix-core` rejoué : 159/159.
2. ✅ **Report** dans [systeme_specification.md](docs/systeme_specification.md) : section « Import d'un assemblage STEP (lot D8a) » (pièces, nom/id/repère, pose, liaisons, couleur, problèmes) et D8 dans « Ce qui reste à faire ».
3. ✅ **Consigne D8b déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `occt.ts` (deux fichiers `occt-import-js` 0.0.23 depuis jsDelivr, SHA-256 en dur vérifiées contre un vrai téléchargement, cache `globalStorage/occt/0.0.23/`, accord modal au premier usage), `step-import.ts` + commande `kompixEditor.importStep` (palette et clic droit sur `.step`/`.stp`, `.projix` existant seulement, remplacement d'un montage confirmé), tests sans réseau + contre-épreuve, CHANGELOG ; `v2026.10.0.22`.
4. ⏳ **Choix faits sans Frank, à confirmer** : source jsDelivr (repli unpkg) ; chargement dans l'hôte de l'extension ; `.projix` existant seulement (pas de création de projet) ; conversion sans `recentrer`.
5. ⏳ **`extra.couleur`** des pièces importées : la vue 3D de Kablix ne la lit pas (couleur par défaut). À traiter avec D8c.
6. ⏳ Points 50 (règles de conversion de D8a) et 52 (`package-lock.json`) du `todo.md` de Kompix Editor : Frank.
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.353 — D8 découpé ; D8a : consigne Kompix Editor (conversion STEP → document système)

1. ✅ **D7c sauté** : fin de course bloqué par Frank (aucun composant, simulation à préciser). Lot suivant de l'ordre de Frank : D8.
2. ✅ **D8 découpé** en trois lots (D8a conversion pure, D8b téléchargement + commande d'import, tous deux Kompix Editor ; D8c démonstrateur Kablix), liste « à faire » en tête. Le point 6 du `todo.md` de Kompix Editor (B6, « sur demande de Frank ») est levé par la décision 5 et l'ordre de la roadmap.
3. ✅ **Consigne D8a déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md` : `stepToSystem` (une pièce par feuille maillée, sous-assemblage à rôle fusionné en une pièce, ids dérivés du nom, STL binaire, pose nulle en coordonnées globales, aucune liaison), fixture `robot-mini.step` fabriquée par FreeCADCmd (installé), tests réels sous Node avec `occt-import-js` 0.0.23 en dépendance de développement, contre-épreuve exigée ; `v2026.10.0.21`.
4. ⏳ **Choix faits sans Frank, à confirmer** : règles de conversion ci-dessus (fusion d'un sous-assemblage à rôle, pose nulle, pas de liaison déduite) ; `occt-import-js` (LGPL-2.1, environ 7 Mo) plutôt qu'une compilation maison d'OpenCascade.
5. ⏳ `package-lock.json` de Kompix Editor déjà modifié par Frank : la ligne `occt-import-js` n'y sera pas enregistrée par la nuit (consigne).
6. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.352 — D7b : relecture Kompix Editor v20 ; télémètre HC-SR04 dans la scène 3D

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.20` (enregistrement `54a5769`) : rôle `ultrason` (propre, `hcsr04`) dans `roles.ts`, paquets Béta `hcsr04` (axe `faisceau` (0, 0, 13,6) selon Z, sommet des transducteurs) et `hall` (TO-92 sans pattes en volume), modèles `sim.model` `hcsr04`/`hall`. Conforme à la consigne ; `npm test -w kompix-core` rejoué : 145/145.
2. ✅ **Rôle recopié** dans [src/systeme.ts](src/systeme.ts) (`NomRole`, `ROLES`) : le type Kablix du HC-SR04 est déjà `hcsr04`, le contrôle `role-type` marche sans autre changement.
3. ✅ **Module pur [capteurs.mts](src/webview/mecanique/capteurs.mts)** : `piecesCapteurs` trie aussi les `ultrason:` (un capteur par repère, Hall et télémètre partagent le compte), `rayonLocal` (point de l'axe, sens +`dir`, Z par défaut), `lireCapteurs` reçoit un lanceur (mm → cm, null = pas de faisceau, non lu), `distanceUltrason` (bornage à la plage, borne haute sans obstacle, arrondi au mm).
4. ✅ **Vue [vue3d.mts](src/webview/vue3d.mts)** : axe `faisceau` lu dans le modèle NON reflété, porté par la matrice monde du groupe (miroir compris) ; `Raycaster` sur les maillages du montage, ceux du capteur écartés.
5. ✅ **Simulation [sim.mts](src/webview/sim.mts)** : `lireUltrasonVue3d` pose la distance sur le curseur du HC-SR04 et émet `input` (même chemin que le réglage à la main, donc moteur dans la page ou sur son fil). Vue fermée : la dernière distance reste.
6. ✅ **Banc `verify:vue3d`** 60 → 77 : étage F sous Node (tri, conversion, lanceur absent, rayon local, bornage, rôle reconnu) et dans Chrome (télémètre couché, roulement 608 à 113,6 mm → 8,9 cm ; sans obstacle → Infinity). Contre-épreuve : conversion faussée (÷ 100) → 2 échecs.
7. ✅ **Docs** : [systeme_specification.md](docs/systeme_specification.md) (tableau des rôles, règle du rayon), [docs/fr/3D-view.md](docs/fr/3D-view.md) ; CHANGELOG (Projets).
8. ⏳ **Choix faits sans Frank, à confirmer** : rayon unique (pas de cône de 15°) ; sans obstacle, borne haute de la plage (un vrai HC-SR04 renvoie un écho très long) ; distance posée sur le curseur (il bouge seul pendant la simulation) ; vue fermée, la distance n'est pas remise.
9. ℹ️ L'exclusion des maillages du capteur n'est pas prouvée par le banc : le rayon part de la face des transducteurs, que three.js ne touche pas par l'arrière. Gardée par sûreté (axe placé à l'intérieur du volume).
10. ⏳ **Pas de banc de bout en bout** (programme `pulseIn` → distance de la scène) : essai F5 par Frank. Pas de démonstrateur HC-SR04 dans `docs/exemples/mecanique/` (à faire si Frank le veut).
11. ⏳ Version EN de la fiche d'aide avant publication.
12. ⏳ Points 45-46 du `todo.md` de Kompix Editor (validation des paquets `hcsr04`/`hall`, nom du rôle et sens du faisceau) : Frank.
13. ✅ **Tests** `verify:all` : 181/185 verts. `verify:analyseur-sans-declenchement` tombé sous la charge, vert rejoué seul. Rouges connus : `verify:i18n` (ES/ZH), `verify:help-bars` (doc EN), `verify:linter` (⏳ 6 de v343).
14. ✅ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.351 — D7b-1 : consigne Kompix Editor (rôle `ultrason`, paquets `hcsr04` et `hall`)

1. ✅ **Consigne déposée** dans `C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md`, exécutée par le lanceur dans le dossier de Kompix Editor : rôle `ultrason` (sorte propre, type `hcsr04`) dans `roles.ts` et ses tests (contre-épreuve exigée) ; paquets 3D Béta `hcsr04` (carte 45 × 20 mm, transducteurs Ø 16 mm, axe nommé `faisceau`) et `hall` (TO-92) fabriqués par `build-meca.ts` ; `bibliotheque.md`, CHANGELOG, `v2026.10.0.20`.
2. ⏳ **Choix faits sans Frank, à confirmer** : nom du rôle `ultrason` ; sens du rayon = sens positif de la direction de l'axe `faisceau` (le format n'a pas d'axe signé) ; dimensions des deux paquets.
3. ℹ️ Le paquet `hall` comble le manque relevé en v350 (⏳ 8) : une pièce `hall:` ne sera plus une boîte rouge une fois le paquet disponible.
4. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests rejoués, pas d'entrée au CHANGELOG (rien ne change pour l'utilisateur de Kablix).

---

# v2026.11.5.350 — D7 découpé ; D7a : capteur à effet Hall dans la scène 3D

1. ✅ **D7 découpé** en trois lots (D7a Hall, D7b HC-SR04, D7c fin de course), liste « à faire » en tête.
2. ✅ **Module pur [capteurs.mts](src/webview/mecanique/capteurs.mts)** : `piecesCapteurs` (un capteur `hall:` par repère, le premier ; aimants `aimant:` ; pièces inertes écartées), `ecartBoites` (plus courte distance entre deux boîtes alignées, 0 au contact), `lireCapteurs` (écart à l'aimant le plus proche, `Infinity` sans aimant).
3. ✅ **Vue [vue3d.mts](src/webview/vue3d.mts)** : `simuler` rend les lectures (`Box3.setFromObject` de chaque pièce posée) ; [vue3d-page.mts](src/webview/vue3d-page.mts) les transmet (null vue fermée).
4. ✅ **Simulation [sim.mts](src/webview/sim.mts)** : `lireHallVue3d` — un capteur dont le repère a une pièce `hall:` passe en `external` et prend `field = écart ≤ trigger` ; vue fermée → retour à la feuille (`external = hasAimant`, `field` remis) ; ensemble vidé au lancement et à l'arrêt. Ordre de `renderTick` : `montage.update()` (2D) puis la scène, qui l'emporte.
5. ✅ **Banc `verify:vue3d`** 50 → 60 : étage E sous Node (écarts alignés, diagonale 3-4-5, chevauchement, tri des pièces, aimant le plus proche, sans aimant, sans Hall) et dans Chrome (montage servo + aimant + Hall à 32 mm en Y : 0° → hors de portée, 90° → écart 0). Contre-épreuve : écart faussé de 1000 mm → 5 échecs.
6. ✅ **Docs** : [systeme_specification.md](docs/systeme_specification.md) (règle de lecture), [docs/fr/3D-view.md](docs/fr/3D-view.md) (section Pendant la simulation) ; CHANGELOG (Projets).
7. ⏳ **Règle choisie sans Frank** : écart entre boîtes englobantes alignées sur le monde (une pièce tournée grossit sa boîte), seuil = `trigger` du capteur du schéma. À confirmer.
8. ⏳ **Pas de paquet 3D `hall`** dans la bibliothèque mécanique de Kompix Editor : une pièce `hall:` s'affiche en boîte rouge de 20 mm (`paquet-absent`), d'où l'absence de capteur dans le démonstrateur bras-servo-aimant. À ajouter avec D3 (validation des paquets par Frank) ou dans la consigne de D7b.
9. ⏳ **Pas de banc de bout en bout** dans l'atelier complet (simulation réelle → vue → sortie du capteur) : `lireHallVue3d` n'est vérifié que par le typecheck ; essai F5 par Frank.
10. ⏳ Version EN de la fiche d'aide avant publication.
11. ✅ **Tests** `verify:all` : 181/185 verts. `verify:analyseur-sans-declenchement` tombé sous la charge, vert rejoué seul. Rouges connus : `verify:i18n` (ES/ZH), `verify:help-bars` (doc EN), `verify:linter` (⏳ 6 de v343).
12. ✅ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.349 — D6e : démonstrateurs et aide de la vue 3D

1. ✅ **Projets d'exemple** dans [docs/exemples/mecanique/](docs/exemples/mecanique/) (hors `.vsix`, comme le reste de `docs/exemples/`), fabriqués par [scripts/_exemples-meca.mjs](scripts/_exemples-meca.mjs) (date fixe dans le zip : octets stables) : **bras-servo-aimant** (schéma du test `aimant-uno`, pièces `servo:Act1` + `aimant:A1` sur pivot `Palonnier` 0–180°) ; **robot-deux-roues** (deux branches PN2222A + diode de roue libre, broches 9 et 10, robot de `bibliotheque.md` avec `moteur:Act1/Act2`, `roue:Act1/Act2`, sol STL 2 × 2 m dans `system/`). Programme `.ino` à côté de chaque projet.
2. ✅ **Banc [verify-exemples-meca.mjs](scripts/verify-exemples-meca.mjs)** (`verify:exemples-meca`, dans `verify:all`) 24/24 : lecture par le vrai `unpackProject`, document et contrôle contre le schéma sans problème ; avec les paquets de Kompix Editor : volumes, arbre cinématique, commandes (`Palonnier<Act1` ; `Pg<Act1`, `Pd<Act2`), aimant à 90°, ligne droite de 680,7 mm, virage. Contre-épreuve : `roue:M1` au lieu de `roue:Act1` → 4 échecs.
3. ✅ **Fiche d'aide FR** [docs/fr/3D-view.md](docs/fr/3D-view.md) (ouverture, gestes, rôles, pilotage, encart, pièces rouges, projets d'exemple), liée depuis [USAGE.md](docs/fr/USAGE.md). ⏳ Version EN avant publication.
4. ✅ CHANGELOG (Projets).
5. ⏳ **Paquets mécaniques hors de portée des utilisateurs** : ils ne sont que dans `components/meca/` de Kompix Editor ; sans eux, les démonstrateurs montrent des boîtes rouges. Les publier sur le dépôt officiel (`kablix_components`, Béta) ou autrement : décision de Frank.
6. ⏳ **Compilation des deux `.ino` non vérifiée** (arduino-cli absent du poste, étage C du banc sauté) ; essai F5 par Frank (ouvrir le projet, vue 3D, simulation) — c'est aussi le banc de bout en bout qui manquait (⏳ 8 de v348).
7. ✅ **Tests** `verify:all` : 182/185 verts. Rouges connus : `verify:i18n` (ES/ZH), `verify:help-bars` (doc EN), `verify:linter` (⏳ 6 de v343).
8. ✅ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.348 — D6d : vue 3D pilotée par la simulation

1. ✅ **Module pur [pilotage.mts](src/webview/mecanique/pilotage.mts)** : `commandesDuMontage` (pièce `servo:R`/`moteur:R` → pivots dont elle est le parent ; `roue:R` → pivot qui la porte ; pivot mené par engrenage jamais commandé ; première commande gardée ; pièce en défaut de rôle inerte) ; classe `Pilotage` : `pas(etat, dt)` (servo = angle absolu, moteur = vitesse × 200 tr/min intégrée depuis le `zero`, rotation des pivots depuis l'image précédente → `rollStep` → `rollBase`, puis `solve`), `remettre()` (pose du document).
2. ✅ **Vue [vue3d.mts](src/webview/vue3d.mts)** : `simuler(etat, dt)` et `arreter()` reposent chaque groupe (miroir compris), les cadres rouges suivent leur pièce ; encart `.vue3d__etat` au bas de la vue (butées, problèmes du solveur, commandes sans composant simulé). `pose()` et `lignesEtat()` pour les bancs.
3. ✅ **Page et simulation** : [vue3d-page.mts](src/webview/vue3d-page.mts) (`ouverte`, `simuler`, `arreter`) ; [sim.mts](src/webview/sim.mts) `piloterVue3d()` dans `renderTick` (angle de l'élément servo, PCA9685 compris ; vitesse de `motorFrame`, 0 si grillé ; temps simulé si le moteur le donne, borné à 0,25 s) et `arreter()` à la fin de la simulation.
4. ✅ **Textes FR** : « En butée », « Non piloté par la simulation » ([i18n.mts](src/webview/i18n.mts)). ⏳ ES/ZH avant publication.
5. ✅ **Banc `verify:vue3d`** 32 → 50 : étage D sous Node (robot : commandes, 1200° en 1 s, ligne droite de 680,7 mm, hauteur gardée, roue qui suit, retour à la pose, virage sur 147 mm, moteur absent signalé, temps nul ; servo + aimant : rotation autour du palonnier, butée à 120°, pièce inerte) et dans Chrome (le châssis roule, encart affiché, retour à la pose, encart masqué). Contre-épreuve : commandes neutralisées → 10 échecs.
6. ✅ **[systeme_specification.md](docs/systeme_specification.md)** : règles du pilotage ; CHANGELOG (Projets).
7. ⏳ **Régime nominal** du moteur à courant continu pris à 200 tr/min (motoréducteur TT 5 V), sans Frank : à confirmer. Le moteur n'a pas de sens de rotation dans la simulation (toujours positif).
8. ⏳ **Pas de banc de bout en bout** dans l'atelier complet (simulation réelle → vue) : `piloterVue3d` n'est vérifié que par le typecheck ; essai F5 par Frank, ou démonstrateur de D6e.
9. ✅ **Tests** `verify:all` : 180/184 verts. Rouges connus : `verify:i18n` (ES/ZH), `verify:help-bars` (doc EN), `verify:linter` (⏳ 6 de v343). `verify:analyseur-bouton` tombé sous la charge, vert rejoué seul. Une seconde passe lancée par erreur a échoué en masse (code 0xC0000142, lancement de processus impossible, machine saturée) : sans rapport avec le lot.
10. ✅ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.347 — D6c : vue 3D fixe du montage

1. ✅ **Paquet à part** : three.js 0.186.1 (même version que Kompix Editor, `@types/three` en dev) ; entrée [src/webview/vue3d.mts](src/webview/vue3d.mts) → `dist/vue3d.js` (iife, ~1,6 Mo en dev), configuration `vue3dConfig` dans [esbuild.js](esbuild.js). Rien de three.js dans `webview.js`.
2. ✅ **Copies de kompix-core** : [modele3d.mts](src/webview/mecanique/modele3d.mts) (`model3d.ts`) et [montage3d.mts](src/webview/mecanique/montage3d.mts) (`montage.ts`), imports exceptés ; `pieceOutline` (`mesh.ts`) ajouté à [socle.mts](src/webview/mecanique/socle.mts).
3. ✅ **Données pures** : [vue3d-donnees.mts](src/webview/mecanique/vue3d-donnees.mts), `vue3D()` (source de volume, pose du solveur, rôle, défauts répartis par ID, repère, chemin, liaison) et `bulleDePiece()`.
4. ✅ **Scène** : [scene3d.mts](src/webview/mecanique/scene3d.mts), `construireScene()` (volumes extrudés repris de `scene.ts` de Kompix Editor, maillages STL/glTF, miroir, boîte rouge si pas de volume, rouge + cadre `defaut:<id>` sur les pièces en défaut).
5. ✅ **Extension** : [panel.ts](src/panel.ts) envoie `hasSystem` avec `loadProject` ; sur `vue3dDemande` (schéma courant joint), relit `system.json`, le contrôle, joint les volumes → `vue3d`. JSZip passé en import différé dans [systemeVolumes.ts](src/systemeVolumes.ts) (reste hors de `extension.js`).
6. ✅ **Page** : bouton `#view-3d` et panneau `#vue3d` dans [webview-html.ts](src/webview-html.ts), branchement dans [vue3d-page.mts](src/webview/vue3d-page.mts) (chargement unique à nonce, fermeture au changement de projet, réponse tardive ignorée), CSS `.vue3d*` dans [styles.css](media/styles.css).
7. ✅ **Textes** : FR dans [i18n.mts](src/webview/i18n.mts) (34 clés : bulle, défauts du document, des rôles, des volumes et du solveur) et `bundle.l10n.fr.json` (titre du bouton). ⏳ ES/ZH avant publication.
8. ✅ **Banc [verify-vue3d.mjs](scripts/verify-vue3d.mjs)** (`verify:vue3d`, dans `verify:all`) 32/32 : copies identiques à kompix-core ; robot deux roues enrichi (repère absent, rôle, paquet inconnu) : 7 pièces, roues à ±73,5 mm, défauts sur mg/sol/x seulement, bulles ; Chrome headless (WebGL SwiftShader, port libre) à la vraie souris : survol → bulle de mg avec son défaut, glisser → orbite à recul constant, molette → rapproche, fermer vide la scène. Contre-épreuve : sur l'enregistrement précédent, `vue3d.mts` et `vue3d-donnees.mts` n'existent pas, le banc tombe.
9. ✅ **Paquet** : `!dist/vue3d.js` ajouté à `.vscodeignore` (sinon le `.vsix` perdait la vue, piège de l'analyseur) ; `verify:paquet` vert, 6 bundles embarqués.
10. ✅ **Aide** : bouton **3D** décrit dans [docs/fr/USAGE.md](docs/fr/USAGE.md) (section L'interface), entrée `view-3d` dans la table de `verify:help-bars`. ⏳ Phrase EN de `docs/en/USAGE.md` avant publication : `verify:help-bars` rouge sur ce seul contrôle d'ici là.
11. ✅ **`verify:all`** : 179/184 verts. Rejoués seuls et verts : `analyseur-trames`, `servo` (charge). Rouges connus : `verify:i18n` (ES/ZH, normal avant publication), `verify:linter` (⏳ 6 de v343), `verify:help-bars` (EN, voir 10).
12. ✅ `.vsix` construit, non installé (mode nuit).
13. ⏳ **Reste** : pilotage par la simulation (D6d) ; pas de vue Chrome du bouton dans l'atelier complet (le panneau est testé seul) ; vérification à l'œil par Frank.

---

# v2026.11.5.346 — D6b′ : solveur corrigé, recopié

1. ✅ **Lot Kompix Editor `v2026.10.0.19` relu** : `KinWheel` porte la pièce roue ; `wheelContact` = origine de la roue (pose relative au châssis dans le document) projetée sur l'axe du pivot ; `rollStep` prend ce point ; `checkWheels` refuse aussi une voie nulle (`roues-incompatibles`). Nouveau test côté kompix-core (voie ≠ écart des points d'axe).
2. ✅ **Recopie** dans [src/webview/mecanique/cinematique.mts](src/webview/mecanique/cinematique.mts) (imports exceptés, en-tête passé à v2026.10.0.19) par un petit script de recopie. `verify:cinematique` 12/12, 17/17 tests de kompix-core rejoués contre la copie.
3. ✅ **`verify:volumes`** 33/33 : nouveau contrôle du virage du robot deux roues, roues opposées de 90° → lacet 2 × 32,5 × π/2 / 147 rad = 39,796°. Contre-épreuve : ancien solveur remis → rouge (65°, voie 90 mm).
4. ✅ **[systeme_specification.md](docs/systeme_specification.md)** : défaut noté corrigé, définition du point de contact, `roues-incompatibles` complété (voie nulle).
5. ℹ️ Rien de visible pour l'utilisateur (pas encore de panneau 3D) : CHANGELOG inchangé.
6. ✅ **`verify:all`** : 178/183 verts. Rejoués seuls et verts : `analyseur-export`, `analyseur-bouton`, `analyseur-voies-partagees` (charge). `verify:i18n` (ES/ZH, normal avant publication) et `verify:linter` (⏳ 6 de v343) : rouges connus. `verify:sonde-fil` (⏳ 9 de v344) vert cette fois. Un premier passage lancé en même temps que `npm run package` a vu 127 bancs ne pas démarrer (code 0xC0000142, 0,0 s) : ne pas lancer les deux ensemble.
7. ✅ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.345 — D6b′ : consigne Kompix Editor déposée

1. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : `KinWheel` reçoit l'identifiant de la pièce roue ; dans `rollStep`, point de contact = origine de la roue projetée sur l'axe du pivot (voie réelle 147 mm au lieu de 90 mm) ; nouveau test voie ≠ écart des points d'axe, avec contre-épreuve ; livraison `v2026.10.0.19`.
2. ✅ (v346) Au retour : relire le lot, recopier `kinematics.ts` dans `src/webview/mecanique/cinematique.mts` (imports exceptés), recaler le test de rotation sur place de `verify:volumes` sur 147 mm, rejouer `verify:cinematique` et `verify:volumes`.
3. ℹ️ Kablix : aucun code touché, CHANGELOG inchangé, pas de `.vsix`.

---

# v2026.11.5.344 — D6b : volume et axes de chaque pièce

1. ✅ **Côté extension, [src/systemeVolumes.ts](src/systemeVolumes.ts)** : `volumeDePaquet` déplie un `.kompix` (`model3d.json` ou fichier du champ `model3d`, sinon `shape.mjs` lancé en `node:vm` avec les valeurs par défaut des propriétés, copie de `shape-runner.ts` de Kompix Editor) ; maillages des pièces `mesh` joints en base64 ; ne lève jamais (`erreur`). `volumesDuSysteme` : un paquet par type du document, maillages `.stl`/`.glb`/`.gltf` des pièces `fichier` sous `system/`. `KompixLibrary.paquetDe(type)` rend les octets du paquet installé, même masqué par un élément intégré.
2. ✅ **Côté webview, [src/webview/mecanique/volumes.mts](src/webview/mecanique/volumes.mts)** (pur) : `volumeDePiece` (paquet > élément intégré à volume `araignee`/`patte` > rien ; `fichier` → maillage), `axesDePiece` (copie de `modelAxes`, miroir appliqué), `problemesVolumes` (`paquet-absent`, `paquet-sans-volume`, `fichier-absent`), `montageCinematique` → `buildKinematics`.
3. ✅ **Banc `npm run verify:volumes`** (ajouté à `verify:all`), 32/32 : A. robot deux roues de `docs/bibliotheque.md` avec les vrais paquets de `components/meca/` (roue et engrenage par `shape.mjs`, arbre sans problème, roulage droit de 32,5 × π/2 mm, rotation sur place autour du milieu de l'essieu, roue tournée de 45°, sol absent signalé) ; B. paquets fabriqués (priorité paquet > intégré, araignée intégrée, miroir, boucle sans fin arrêtée au délai, `import` refusé, paquet à plat, paquet illisible, pivot sur axe absent). Contre-épreuves : miroir retiré → rouge ; élément intégré passé devant le paquet → rouge.
4. ✅ **[systeme_specification.md](docs/systeme_specification.md)** : section « Volume et axes d'une pièce dans Kablix (lot D6b) », « Ce qui reste à faire » à jour.
5. ⏳ **Miroir** : le format ne disait pas l'axe ; pris = reflet par le plan X = 0 de la pièce (point de l'axe retourné en X, direction gardée). À confirmer par Frank.
6. ⏳ **Défaut du solveur relevé** (kompix-core, `rollStep`) : voie = écart des axes du châssis (90 mm) au lieu des roues (147 mm) → virage 1,6 fois trop rapide. Item D6b′ en tête, à faire dans Kompix Editor puis recopier.
7. ℹ️ Rien de visible pour l'utilisateur (pas encore de panneau, D6c) : pas d'entrée au CHANGELOG.
8. ✅ **`verify:all`** : 180/183 verts. `verify:i18n` : ES/ZH manquants (aimant, montage 3D), normal avant publication ; `verify:linter` : rouge connu (⏳ 6 de v343).
9. ⏳ **`verify:sonde-fil` rouge, hors lot**, aussi rejoué seul : « la pince s'y accroche — accroche= » et « pince violette (voie 4) — voie= ». Le lot ne touche pas le bundle de la webview (`volumes.mts` n'est importé par aucune entrée) ; à examiner dans un lot à part.

---

# v2026.11.5.343 — D6 découpé ; D6a : solveur cinématique dans Kablix

1. ✅ **D6 découpé** en cinq lots (D6a à D6e), liste « à faire » en tête.
2. ✅ **Solveur porté** : `src/webview/mecanique/cinematique.mts` = copie de `kinematics.ts` de kompix-core v2026.10.0.18 (seules les lignes d'import changent, marquées `// Kablix :`) ; `socle.mts` porte les vecteurs, `rotXYZ`, `axisVector` et relie les types du document à ceux de `src/systeme.ts`. Typecheck propre.
3. ✅ **Banc `npm run verify:cinematique`** (ajouté à `verify:all`) : A. copie identique à kompix-core (dépôt cherché par `KOMPIX_EDITOR` ou à côté, étage sauté avec avis s'il manque) ; B. `test/kinematics.test.ts` de kompix-core rejoué contre la copie, 16/16 ; C. exemple du format lu par `lireSysteme` → servo à 0/90/200° (borne), axe absent refusé. 12/12. Contre-épreuve : un signe changé dans la copie → A rouge, B 8/16, C rouge.
4. ℹ️ Rien de visible pour l'utilisateur : pas d'entrée au CHANGELOG (elle viendra avec la vue 3D, D6c-D6e).
5. ✅ **`verify:all`** : 176/182 verts en parallèle. Rejoués seuls et verts : `debugavr-pas`, `analyseur-sans-declenchement`, `dictionnaires`, `analyseur-i2c-pose` (charge). `verify:i18n` : ES/ZH manquants de l'aimant et du montage 3D, normal avant publication.
6. ⏳ **`verify:linter` rouge, hors lot** : « ruban : 30 LED pilotées, 60 dessinées (Pico) (obtenu []) », rouge aussi seul ; le lot ne touche ni au linter ni aux rubans. À examiner dans un lot à part.

---

# v2026.11.5.342 — D4 : lot Kompix Editor relu

1. ✅ **Lot Kompix Editor `v2026.10.0.18` relu** : kompix-core `fabrication.ts` (SVG/DXF en mm, planche, STL binaire pièce et ensemble, trianguleur propre sans three.js), éditeur `scad.ts` et trois commandes, `docs/fabrication.md` ; `kompix-core` 136/136 et `kompix-editor` 37/38 rejoués ici (échec connu `led-strip.kompix`, fichier modifié hors lot). Contre-épreuves faites là-bas (parois inversées, trous oubliés, variable ignorée → rouges). STL de l'ensemble : la copie en `miroir` garde des triangles directs (volume de l'araignée = Σ aire × épaisseur, contrôlé par les tests).
2. ✅ **[systeme_specification.md](docs/systeme_specification.md)** : « Ce qui reste à faire » à jour (D4 fait, sans effet sur le document système, pièces maillées exclues des exports ; suivant D6).
3. ⏳ Convention de trait laser (rouge `#ff0000`, 0,1 mm) et recette F5 : à Frank (points 40-41 du `todo.md` de Kompix Editor).
4. ℹ️ Doc seule : CHANGELOG inchangé (rien ne change pour l'utilisateur de Kablix), pas de `.vsix`.

---

# v2026.11.5.341 — D4 : consigne Kompix Editor déposée

1. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : kompix-core `fabrication.ts` pur (`pieceSvg` en mm, `pieceDxf` ASCII R12, `pieceStl`/`modelStl` binaire fermé, planche de découpe facultative), `scad.ts` (`findOpenscad` : variable `KOMPIX_OPENSCAD`, PATH, `C:/Program Files/OpenSCAD (Nightly)/openscad.exe` trouvé sur ce poste ; `scadToStl`), trois commandes de l'éditeur (export laser, export STL, import `.scad` par le chemin d'import `.stl` existant), tests avec contre-épreuve (maillage fermé, volume = aire × épaisseur, `chassis-2-roues`), `docs/fabrication.md` ; livraison `v2026.10.0.18`. Repli prévu : exports d'abord, import `.scad` et commandes au lot suivant.
2. ⏳ Convention de trait laser proposée sans Frank (rouge `#ff0000`, 0,1 mm, sans remplissage) : à valider par lui.
3. ✅ Point 36 du `todo.md` de Kompix Editor (écarts D3 reportés ici en v340) : la consigne demande de le cocher.
4. ℹ️ Kablix : aucun code touché, CHANGELOG inchangé (rien ne change pour l'utilisateur), pas de `.vsix`.

---

# v2026.11.5.340 — D3 : lot Kompix Editor relu, écarts reportés

1. ✅ **Lot Kompix Editor `v2026.10.0.17` relu** : sept paquets `components/meca/` Béta, fabriqués par `build-meca.ts`, `sim.model` `servo`/`moteur-dc`/`aimant`, `modelAxes()` ; `kompix-core` 126/126 rejoué ici ; contre-épreuves faites là-bas (drapeau retiré → 7 rouges, axe `horn` retiré → 1 rouge).
2. ✅ **[systeme_specification.md](docs/systeme_specification.md)** : exemple du format corrigé (axe de l'aimant `pose`, pas `horn`) ; nouvelle section « Bibliothèque mécanique de départ (lot D3) » : tableau des sept types (axes, propriétés, simulation), roues en pivot sur le châssis et moteurs encastrés (exigence du solveur), propriétés non portées par le document (rayon et dents recopiés à la main), formes calculées à lancer par la vue 3D, types partagés avec Kablix ; « Ce qui reste à faire » à jour.
3. ✅ **Collision de types vérifiée dans Kablix** : `partDef()` de [catalog.mts](src/webview/diagram/catalog.mts) cherche d'abord dans le catalogue intégré : un `.kompix` `servo`/`moteur-dc`/`aimant` est masqué sans avertissement. Bon pour le schéma (même simulation) ; D6 devra lire le volume du paquet en gardant l'élément intégré (noté dans la spécification).
4. ⏳ À trancher plus tard (D6 ou éditeur du document) : propriétés d'une pièce dans `system.json` (diamètre de roue, nombre de dents), aujourd'hui recopiées à la main dans les liaisons.
5. ⏳ Point 36 du `todo.md` de Kompix Editor (écarts à reporter) : fait ici, à cocher par une session Kompix Editor.
6. ℹ️ Le banc `verify:systeme` garde `axe: 'horn'` pour l'aimant : Kablix ne contrôle pas les axes (c'est le solveur de kompix-core), sans effet.
7. ℹ️ Doc seule : CHANGELOG inchangé (rien ne change pour l'utilisateur), pas de `.vsix`.

---

# v2026.11.5.339 — D3 : consigne Kompix Editor déposée

1. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : sept paquets `.kompix` 3D Béta (`servo` SG90 avec axe `horn`, `moteur-dc` TT avec axe `arbre`, `roue` Ø 65 avec `moyeu`, `engrenage` module 1 à `dents` paramétré par `shape.mjs`, `aimant` Ø 10 × 3, `palier` 608, `chassis-2-roues` extrudé pour la découpe laser avec axes `moteur-gauche`/`moteur-droit` alignés) ; simulation reprise du modèle Kablix existant, rien d'inventé ; fabrication par script ; tests avec contre-épreuve (axes, drapeau, rapport 20/40 = 2, montage deux roues par `buildKinematics`) ; `docs/bibliotheque.md` ; livraison `v2026.10.0.17`. Repli prévu : pièces mécaniques d'abord, servo et moteur au lot suivant.
2. ⏳ Dimensions et noms d'axes choisis sans Frank (valeurs courantes du commerce) : à valider par lui avec les sept composants Béta.
3. ℹ️ Kablix : aucun code touché, CHANGELOG inchangé (rien ne change pour l'utilisateur), pas de `.vsix`.

---

# v2026.11.5.338 — D5 : contrôles des rôles avec le schéma (Kablix)

1. ✅ **Lot Kompix Editor `v2026.10.0.16` relu** : `roles.ts` conforme au contrat, `kompix-core` 116/116 rejoué ici, contre-épreuves faites là-bas, inspecteur 3D qui affiche le rôle. Ses trois choix (`role-ref-different` garde la pièce active sur `ref` ; type de `source` contrôlé aussi avec schéma ; `:Act1` = `role-inconnu`) repris tels quels et reportés dans [systeme_specification.md](docs/systeme_specification.md) (point 33 de son `todo.md` : à cocher par une session Kompix Editor).
2. ✅ **[systeme.ts](src/systeme.ts)** : `ROLES`, `lireRole`, `repereEffectif`, `controlerRoles(systeme, types?)` (mêmes règles que kompix-core, plus `role-type` par le schéma et `role-repere-absent`) ; `controlerSysteme` prend les types du schéma (`typesDuSchema`), calcule `ref-absente`/`ref-doublon` sur le repère EFFECTIF (pas de `ref-doublon` en plus d'un `role-doublon`) et ajoute les problèmes de rôles. Schéma illisible : contrôles par le schéma sautés.
3. ✅ **[panel.ts](src/panel.ts)** : avertissement d'ouverture complété (six morceaux, cible = id de la pièce) ; FR dans `l10n/bundle.l10n.fr.json`.
4. ✅ **Banc `verify:systeme`** 41 → 56 contrôles (section D : syntaxe, repère effectif, montage sain, chaque code, schéma illisible, pièce inerte ; section C : message à l'ouverture). Contre-épreuve : problèmes de rôles retirés de `controlerSysteme` → 9 échecs. Typecheck, construction, `hygiene` verts.
5. ✅ CHANGELOG (Projets) et spécification mis à jour.
6. ⏳ Six chaînes nouvelles en ES/ZH : avant publication (`verify:i18n` le signale, normal).
7. ⏳ Aucun projet réel ne porte encore de `system.json` : avertissement non vu dans la vraie webview (F5 de Frank), comme tout D1.

---

# v2026.11.5.337 — D5 : contrat de la convention de nommage, consigne Kompix Editor

1. ✅ **Ordre de Frank lu** dans [roadmap.md](roadmap.md) (question 6, modifiée par lui, non enregistrée — pas touchée) : « D5 puis D1, D2 puis D3, D4, D6, D7 et D8 ». D1 et D2 faits : D5 est le suivant.
2. ✅ **Contrat** dans [systeme_specification.md](docs/systeme_specification.md), section « Convention de nommage (lot D5) » : syntaxe `rôle:repère` (coupure au premier `:`, rôle insensible à la casse, `sol` seul), six rôles de l'esquisse validée (`servo`, `moteur`, `aimant`, `hall`, `roue`, `sol`) et leurs types acceptés (`servo`, `moteur-dc`, `aimant`, `hall`), rôles propres (repère = `ref` effectif, `ref` l'emporte) ou entraînés (`roue:M2`, plusieurs pièces permises), codes `role-inconnu`, `role-sans-repere`, `role-ref-different`, `role-doublon`, `role-type`, `role-repere-absent`. Pièce en défaut = inerte, jamais bloquant.
3. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : module pur `roles.ts` (`ROLES`, `parseRole`, `effectiveRef`, `checkRoles` avec schéma facultatif), tests avec contre-épreuve, rôle dans l'inspecteur seulement si un champ « nom » de pièce existe (sinon ⏳), `docs/nommage.md` ; livraison `v2026.10.0.16`.
4. ⏳ Choix faits sans Frank, à confirmer par lui : `roue` accepte un `servo` comme entraîneur (en plus de `moteur-dc`) ; suffixes de CAO (`(1)`, `.001`) non reconnus avant D8 ; rôles des capteurs de D7 (HC-SR04, fin de course) reportés à D7.
5. ✅ (v338) Lot suivant : relire le lot Kompix Editor (enregistrement, `npm test`, contre-épreuve, écarts), puis contrôles avec schéma dans [systeme.ts](src/systeme.ts) (`role-type`, `role-repere-absent`, `ref-absente` sur le repère effectif) + banc `verify:systeme`.
6. ℹ️ Kablix : aucun code touché, CHANGELOG inchangé (rien ne change pour l'utilisateur), pas de `.vsix`.

---

# v2026.11.5.336 — servo supprimé : ses aimants se détachent

1. ✅ **Défaut** : supprimer un servo laissait ses aimants fixés sur un repère disparu ; erreur au lancement de la simulation, cadre rouge (⏳ 5 de v333).
2. ✅ **Correction** : `detachMounts()` ([montage.mts](src/webview/diagram/montage.mts), pur) vide `mount` des aimants du porteur supprimé, branché dans `removePart` ([editor.mts](src/webview/diagram/editor.mts)) avant l'instantané d'historique : un seul Ctrl+Z ramène le servo et refixe les aimants. Attribut de l'élément et inspecteur suivis. Même règle qu'un aimant lâché hors palonnier (v334).
3. ✅ **Banc `verify:montage-copie`** étendu (12 → 20 contrôles) : Suppr du servo, aimants des autres servos intacts, plus aucun problème de montage, Ctrl+Z. Contre-épreuve : boucle neutralisée → 3 échecs. `aimant`, `aimant-glisse`, `aimant-tests`, `suppression`, `selection`, `hygiene` verts ; typecheck propre.
4. ✅ Fiche [aimant.md](docs/fr/composants/aimant.md) (FR) et CHANGELOG mis à jour. Aucune chaîne d'interface nouvelle.
5. ⏳ **Champ progressif** (⏳ 15 de v328) : bloqué. Le Hall du catalogue est tout-ou-rien (sortie à drain ouvert) ; décroissance et pôles N/S ne changent rien sans un capteur analogique ou polarisé, à définir par Frank (règle « simulation précisée au cas par cas »).
6. ⏳ Fiche EN : avant publication.

---

# v2026.11.5.335 — emplacements des tests aimant mesurés dans le vrai éditeur

1. ✅ **Défaut trouvé** : dans `aimant-uno` et `aimant-pico`, l'aimant était posé 25 mm à DROITE de l'axe, alors que le palonnier simple pointe vers le HAUT à 0° (axe mesuré en (695, 150) côté Uno) : aimant hors du palonnier, et à 90° il passait par-dessus le boîtier du Hall. Le Hall commutait quand même à 90° (par hasard).
2. ✅ **Spec corrigée** ([_spec.mjs](testkablix/_spec.mjs)) : aimant sur le bras, à 60 mm de l'axe ; Hall à droite de la position 90°, face à 5 mm bord à bord (seuil 10). Uno : aimant (685, 80), Hall (740, 135) ; Pico : (1005, 40), (1060, 95). Servo, carte, PCA9685, résistance et alimentation inchangés. `_generate.mjs aimant-uno aimant-pico` seulement.
3. ✅ **Banc `npm run verify:aimant-tests`** ([verify-aimant-tests.mjs](scripts/verify-aimant-tests.mjs), 20 contrôles, ajouté à `verify:all:serie`) : ouvre les VRAIS `.projix` dans le vrai éditeur, lance la vraie `MontageSim`, tourne le servo 0/90/180° ; aimant sur le palonnier (`hornUnder`), aucun problème de montage, Hall vu à 90° seulement, barreau hors du boîtier à 90°. Écarts mesurés : 86 / 4 / 86 mm. Contre-épreuve : anciens fichiers → 4 échecs ; aimant décalé de 40 (`DECALE=1`) → 4 échecs. `aimant`, `hygiene`, `components` verts.
4. ℹ️ `testkablix/` n'est pas livré : CHANGELOG inchangé, pas de `.vsix` (aucun code de l'extension touché).
5. ⏳ Frank peut retoucher ces emplacements ; le banc dira s'ils restent cohérents.

---

# v2026.11.5.334 — fixer l'aimant en le glissant sur le palonnier

1. ✅ **Geste** ([editor.mts](src/webview/diagram/editor.mts), `startDrag`) : aimant glissé seul → palonniers de la feuille mesurés à l'appui (`mountZones`, boîte de `#horn-rot` via `hornClientRect()` du servo, en coordonnées du monde) ; pendant le geste, cadre vert `.mount-target` sur le palonnier visé ; au lâcher, `poserAimant()` écrit `mount`, l'attribut de l'élément et rafraîchit l'inspecteur (une seule fois). Glissé dans un lot multiple : rien ne change.
2. ✅ **Règles pures** `hornUnder()` / `mountAfterDrop()` ([montage.mts](src/webview/diagram/montage.mts)) : sur un palonnier (tolérance 5 mm) → fixé ; sur le corps de SON servo hors palonnier → inchangé ; ailleurs → détaché ; repère absent ou non porteur → inchangé (l'erreur reste dite au lancement).
3. ✅ **Banc à vraie souris `npm run verify:aimant-glisse`** (24 contrôles, CDP port 9412, ajouté à `verify:all:serie`) : règles pures, cadre pendant le geste, Act1 → corps d'Act1 → Act2 → vide, repère absent, servo tourné de 90°. Contre-épreuve : appel à `poserAimant` neutralisé → 6 échecs. `aimant`, `montage-copie`, `souris`, `selection`, `copie-selection`, `hygiene`, `docs` verts ; typecheck propre.
4. ✅ Fiche [aimant.md](docs/fr/composants/aimant.md) (FR) et CHANGELOG mis à jour. Aucune chaîne d'interface nouvelle.
5. ⏳ **Non éprouvé dans la vraie webview** (F5 de Frank), comme le reste de l'aimant.
6. ⏳ Fiche EN (`docs/en/composants/aimant.md`) : avant publication.

---

# v2026.11.5.333 — l'aimant copié suit son servo copié

1. ✅ **Constat** : l'éditeur ne renomme jamais un repère existant (pas de champ « repère » dans l'inspecteur). Deux seuls cas de repère réattribué : le **collage** (copie neuve → `Act2`…) et l'**ouverture** (doublon ou repère vide renuméroté). À l'ouverture, rien à suivre : un repère vide n'est référencé par personne, et un doublon laisse l'original sous son nom.
2. ✅ **Défaut corrigé au collage** : servo + aimant copiés (Ctrl+C/V, Ctrl+D) donnaient un aimant copié fixé sur le servo d'ORIGINE. `remapMounts()` ([montage.mts](src/webview/diagram/montage.mts), pur) applique la table ancien → neuf repère aux `mount` des aimants collés, attributs remplacés (le presse-papier reste intact pour les collages suivants). Branché dans `insertPayload` ([editor.mts](src/webview/diagram/editor.mts)) AVANT le dessin : l'élément naît avec le bon « Fixé sur ». Aimant copié seul : garde le servo de l'original.
3. ✅ **Banc `npm run verify:montage-copie`** (12 contrôles, vrai éditeur en Chrome headless, ajouté à `verify:all:serie`). Contre-épreuve : appel neutralisé → 4 échecs. `aimant`, `copie-selection`, `clipboard`, `selection`, `suppression`, `hygiene` verts ; typecheck propre.
4. ℹ️ ⏳ 6 de v329 (`renommerRepere()` du document système) : reste sans objet tant que l'éditeur ne renomme rien ; à brancher si Frank ajoute un renommage de repère.
5. ✅ **Servo supprimé** (fait en v336 : aimants détachés) : l'aimant garde son `mount` orphelin, signalé au lancement de la simulation (comportement de v328, inchangé).

---

# v2026.11.5.332 — D2 relu, écarts reportés dans la spécification

1. ✅ **D2 relu** : enregistrement `50cd08c` (`v2026.10.0.15`) envoyé sur `main` de `kompix_editor` ; `kinematics.ts` (533 lignes), 16 tests, contre-épreuve faite par la session (6 et 9 rouges) ; `kompix-core` rejoué ici : 97/97.
2. ✅ **Spécification** [systeme_specification.md](docs/systeme_specification.md) : pivot `q − zero` main droite + saturation aux bornes, engrenage `θB − zeroB = k·(θA − zeroA)` (`rapport` signé, `interne` sans effet avec lui, bornes après couplage, `variable-menee`), liste des codes du solveur (`parametre-invalide`, `roue-sans-pivot` ajoutés), axe sans direction = Z, `base` sur toute pièce, coïncidence de `a.axe` non contrôlée.
3. ℹ️ Le point 31 du `todo.md` de Kompix Editor (report des écarts) est donc fait : à cocher par sa prochaine session (pas touché d'ici).
4. ℹ️ Kablix : aucun code touché, CHANGELOG inchangé, pas de `.vsix`.

---

# v2026.11.5.331 — D1 (Kompix Editor) relu, D2 : contrat et consigne

1. ✅ **D1, partie Kompix Editor** relue : enregistrement `56119a5` (`v2026.10.0.14`) envoyé sur `main` de `kompix_editor`, `system.ts` + 10 tests (`kompix-core` 81/81), contre-épreuve faite. L'échec `led-strip.kompix` du paquet éditeur vient d'un fichier modifié hors lot : question posée à Frank dans le `todo.md` de Kompix Editor (point 29).
2. ✅ **Contrat du solveur** dans [systeme_specification.md](docs/systeme_specification.md) (hors paquet), section « Paramètres et sens des liaisons » : `a` enfant / `b` parent, poses du document = variables à `zero`, `params` par type (`min`/`max`/`zero` ; `dentsA`/`dentsB`/`rapport`/`interne` ; `rayon`), engrenage et roue-sol en couplages hors arbre, cas refusés (boucle fermée, axe absent, couplage en cycle…).
3. ✅ **Consigne D2** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : module pur `kinematics.ts` (`buildKinematics`, `solve`, `rollStep`), tests `node --test` avec contre-épreuve, `docs/cinematique.md`, rien dans l'interface ; livraison `v2026.10.0.15`.
4. ℹ️ Kablix : aucun code touché, CHANGELOG inchangé (rien ne change pour l'utilisateur), pas de `.vsix`.

---

# v2026.11.5.330 — D1 (Kompix Editor) : consigne déposée

1. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : module pur `kompix-core/src/system.ts` (types, `readSystem` tolérant, `writeSystem`, `readProjixSystem`/`writeProjixSystem` qui ne touchent que `system.json` et `system/`), tests `node --test` avec contre-épreuve, rien dans l'interface ; règles de livraison de Kompix Editor (`buildNumber` 2026.10.0.14, CHANGELOG, 4 fichiers déjà modifiés à laisser, envoi sur `main` de son dépôt).
2. ℹ️ Kablix : aucun code touché, CHANGELOG inchangé (rien ne change pour l'utilisateur), pas de `.vsix`.

---

# v2026.11.5.329 — D1 (Kablix) : document système dans le `.projix`

1. ✅ **Format** `kablix-system` v1 ([systeme_specification.md](docs/systeme_specification.md), hors paquet) : pièces (`id`, `nom`, `ref` = repère du schéma, `source` kompix ou fichier sous `system/`, `pose` pos/rot en mm et degrés X→Y→Z, `miroir`), liaisons (`encastrement`, `pivot`, `glissiere`, `engrenage`, `roue-sol` ; bouts pièce + axe nommé ; `params` libres pour D2). Conventions de `model3d.json` v2 de Kompix Editor.
2. ✅ **Module pur** [systeme.ts](src/systeme.ts) : `lireSysteme()` tolérant (pièce/liaison abîmée écartée et signalée, chemins `..` ou absolus refusés), `controlerSysteme()` (repère absent, en double, fichier manquant), `reperesDuSchema()`, `renommerRepere()` (sur le brut).
3. ✅ **Archive** ([projix.ts](src/projix.ts)) : `system.json` + `system/…` gravés et relus ; `system.json` illisible → projet ouvert quand même.
4. ✅ **Panneau** ([panel.ts](src/panel.ts)) : document gardé BRUT à l'ouverture (`systemeDuProjet`) et regravé tel quel (champs inconnus compris), oublié sur « nouveau projet », transmis à la reprise après fermeture non enregistrée ; avertissement d'une ligne à l'ouverture si problème (7 chaînes, FR faites).
5. ✅ **Banc `npm run verify:systeme`** (33 contrôles, ajouté à `verify:all:serie`). Contre-épreuve : regravure neutralisée → 3 échecs. `projixparts`, `analyseur-projix`, `reouverture`, `hygiene`, `dictionnaires`, `savename`, `vierge` verts ; typecheck propre.
6. ⏳ **Renommage de repère** : `renommerRepere()` prêt, pas branché (le schéma ne signale pas les renommages à l'hôte) — à faire avec le geste de fixation de l'aimant (⏳ 11 de v328).
7. ⏳ **Traductions** ES/ZH des 7 chaînes d'avertissement : avant publication (`verify:i18n` les signale, normal).
8. ℹ️ Aucun document système n'est encore produit : Kompix Editor l'écrira (partie Kompix Editor de D1).

---

# v2026.11.5.328 — D0 : aimant fixé sur servo, lu par le Hall

1. ✅ **Composant `aimant`** (`<kablix-aimant>`, [aimant-element.mts](src/webview/composants/aimant-element.mts)) : barreau 20×10 N rouge / S bleu, sans broche, catégorie Divers, repère `A1` (FR) / `MAG1` (EN). Propriété `mount` (« Fixé sur ») = repère du servo porteur ; anneau dessiné quand il est fixé.
2. ✅ **Lien de montage** ([montage.mts](src/webview/diagram/montage.mts), logique pure) : `mountLinks()` rend les liens valides et les problèmes (`missing` : repère absent ou soi-même ; `not-carrier` : composant qui ne porte rien — seul `servo` pour l'instant).
3. ✅ **Suivi de l'angle simulé** ([montage-sim.mts](src/webview/montage-sim.mts), branché dans `sim.mts`) : au lancement, centre de l'aimant exprimé dans le repère du palonnier `#horn-rot` (matrice écran, `hornMatrix()` du servo) ; chaque frame, reprojeté puis `editor.setSimPose()` (translate + rotate CSS du conteneur, schéma intact, poses rendues à l'arrêt). Rotation, miroir, zoom et défilement pris en compte sans recalcul géométrique.
4. ✅ **Champ binaire** : écart bord à bord (centres − 5 − 5 mm, 1 px = 1 mm) ≤ `trigger` du Hall → commute. Hall : propriétés `external` (aimants sur la feuille → plus d'aimant glissant) et `field` (aimant à portée, cercle vert pointillé), `faceClient()`.
5. ✅ **Erreurs dites au lancement** : repère absent / non porteur → message dans la zone de simulation + cadre rouge sur l'aimant, retiré à l'arrêt.
6. ✅ **Banc `npm run verify:aimant`** ([verify-aimant.mjs](scripts/verify-aimant.mjs), ajouté à `verify:all:serie`) : vrais éléments en Chrome headless, vraie `MontageSim`, éditeur minimal ; 45 contrôles (catalogue, liens, champ, modes du Hall, bout en bout droit et tourné 90° + miroir + zoom 1,7, repère absent). Contre-épreuve faite : pose neutralisée → 10 échecs.
7. ✅ **Tests `aimant-uno` / `aimant-pico`** (spec + `_generate.mjs` sur ces deux seuls tests, ligne README) : servo qui balaie 0/90/180°, Hall posé en face de 90°. Côté Pico, servo via PCA9685 (comme `powerbank-pico`, `servo-pico` ayant été retiré).
8. ✅ **Fiche d'aide FR** [docs/fr/composants/aimant.md](docs/fr/composants/aimant.md) (Béta) + illustration `docs/img/composants/aimant.webp` par `_capture-part.mjs`. Traductions FR de l'interface (`i18n.mts`).
9. ⏳ **Validation de Frank** : composant Béta tant qu'il ne l'a pas dit. Pas de pastille « Béta » pour les composants intégrés (le drapeau `experimental` n'existe que pour la bibliothèque `.kompix`) : Béta écrit dans la fiche et dans les tests.
10. ⏳ **Dessin provisoire** de l'aimant : à remplacer par celui de Frank (groupe `aimant` dans `Composants2D.svg`).
11. ✅ **Geste de fixation** (fait en v334 ; renommage suivi au collage en v333) : pour l'instant un champ texte dans l'inspecteur ; à faire : fixer par glisser sur le palonnier, et suivre le renommage du servo (renommer `Act1` ne met pas `mount` à jour).
12. ✅ **Emplacements dans `aimant-uno` / `aimant-pico`** (fait en v335 : mesurés dans le vrai éditeur, aimant remis sur le palonnier) : calculés (axe du palonnier ≈ coin du servo + 75/70 px) : à vérifier dans le vrai éditeur, Frank peut les retoucher.
13. ⏳ **Non éprouvé dans la vraie webview** (banc à éditeur minimal) : essai F5 de Frank à faire.
14. ⏳ **Traductions** EN (fiche `docs/en/composants/aimant.md`), ES, ZH (3 chaînes + libellé « Magnet ») : avant publication ; `verify:i18n` et `verify:docs` les signalent, c'est normal.
15. ⏳ **Champ progressif** (décroissance avec la distance, pôles N/S, capteurs analogiques) : lot suivant de la piste 7.

---

# v2026.11.5.327 — publication par Trusted Publishing (OIDC), CI GitHub

1. ✅ **Essai sur clone neuf** : `npm ci` (10 avertissements patch-package sur `patches/rp2350js/`, sans effet : appliqués par `_vendor-rp2350js.mjs`) puis `vsce package` = mêmes 623 fichiers et mêmes bundles que `kablix-2026.11.5.vsix` ; écarts de taille = fins de ligne seulement. `typecheck` et `verify:paquet` verts sur le clone.
2. ✅ **[publier.yml](.github/workflows/publier.yml)** : `--skip-duplicate` des deux côtés (relance sans risque), actions figées par SHA (checkout v6.1.0, setup-node v6.5.0, upload-artifact v7.0.1), `persist-credentials: false`, plus de cache npm, `typecheck` + `verify:paquet` avant publication, version obligatoire dans la tête du CHANGELOG, lancement à la main seulement depuis une étiquette, `concurrency`, `.vsix` joint en artefact du travail.
3. ✅ **`ovsx` 1.3.0** en devDependency figée (dépôt public : pas besoin du `--registrationCode` de la 1.4.0).
4. ✅ Côté web (Frank, 21/11) : environnement `marketplace` (relecteur, étiquettes `v*`), politiques Marketplace et Open VSX saisies.
4b. ⬜ Première publication par étiquette à la prochaine VRAIE publication (2026.11.6) : `git tag` + `git push origin vX`, approbation dans Actions, plus de `npm run publier`.
5. ⬜ Après la première publication CI : CLAUDE.md, `/livre`, commentaires de `scripts/publier.mjs`, sort des PAT ; puis les trois autres extensions (consigne par dossier).
6. ✅ `PASSATION-trusted-publishing.md` supprimé à la demande de Frank (21/11).

---

# v2026.11.5.326 — bilan ESP32-C3 / S3, piste 12 de la roadmap

1. ✅ **Sonde de l'émulateur Espressif** (esp-emulator 1.2.0, WASM, sous Node, lancée par Frank) : MicroPython 1.25 démarre sur C3 et S3, sorties vues, entrées imposées lues, 0,22× (C3) et 0,14× (S3) temps réel en calcul pur.
2. ✅ **[roadmap.md](roadmap.md#12-cartes-esp32-c3--s3), piste 12** : bilan, risques (cœur fermé, API jeune, poids), lots 0 à 6 (MicroPython C3+S3 ≈ L, tout ≈ XL), chiffrage d'un simulateur maison en Rust (C3 seul ≈ 2 à 4 M jetons, ESP32 classique ≈ 4 à 8 M et plus) ; recommandation : construire sur esp-emulator.
3. ⏳ Lots 1 à 6 en attente d'une décision de Frank.

---

# v2026.11.5.325 — préparation de la publication 2026.11.5

1. ✅ **Numéro** : même mois (novembre) → `2026.11.5`. `package.json` et `package-lock.json` en `2026.11.5`, `buildNumber` 325, CLAUDE.md à jour.
2. ✅ **CHANGELOG daté du 21 novembre 2026** (formules et SVG de l'aide, LDR, trace du clic sur l'icône, atelier fermé pendant sa mise en place).
3. ✅ **Traductions** : rien à ajouter — fiches LDR, courbes et libellés EN/ES/ZH déjà faits en v321-v322. `verify:i18n` 18/18, `verify:docs` 38/38.
4. ✅ **Publiée par Frank** le 21/11/2026 ; `## 2026.11.6 (prochaine publication)` ouvert dans le CHANGELOG, CLAUDE.md à jour.

---

# v2026.11.4.324 — décisions de la piste 11, lanceur de nuit

1. ✅ **Décisions de Frank** reportées dans la liste « à faire » (lots D0, D1, D2) ; roadmap complétée par Frank enregistrée telle quelle.
2. ✅ **Branche `mecatronique`** créée depuis `main`, dossier de travail séparé `C:\- VS Code\Extensions\Kablix-mecatronique` (git worktree) : le travail de nuit ne change jamais la branche du dossier de Frank.
3. ✅ **Lanceur de nuit** `C:\Users\Frank\.claude\nuit\` (hors dépôt) : `nuit.mjs`, `config.json`, `inactivite.ps1`, `installer.ps1`, `test-reveil.ps1`, `LISEZMOI.md`. Tâche « Claude nuit » chaque heure de 20 h à 8 h avec réveil du PC ; plafond hebdomadaire par nuit 10/20/35/50/60/80/100 % (nuit 1 = mardi soir après la remise à zéro de 11 h) ; PC utilisé dans les 10 dernières minutes → nouvel essai une heure après ; un lot par appel `claude -p` (Opus, sous-agents Sonnet/Haiku pour le mécanique) ; consignes vers un autre projet déposées dans `a-lancer/` et exécutées dans leur dossier ; veille prolongée à la fin.
4. ✅ **Lecture du quota** par le point d'accès de `/usage` avec le jeton de connexion (accord de Frank ; bloquée par le contrôle de sécurité dans une session Claude, lue par le lanceur hors Claude). Essai de Frank le 20/11 : hebdo 17 %, remise mardi 24/11 10 h 59, nuit et plafond justes.
5. ✅ **Réveil depuis la veille prolongée** validé par Frank le 20/11 (`test-reveil.ps1` réduit à 1 min, réveil à 13 h 44 ; tâche d'essai retirée ensuite).

---

# v2026.11.4.323 — cadrage du créateur de projets mécatroniques 3D

1. ✅ **Piste 11 dans [roadmap.md](roadmap.md)** : appui existant (Kompix Editor B1–B4, C1–C4 ; servo, moteur DC, Hall, HC-SR04 dans Kablix ; piste 7 comme premier lien mécanique), sept manques, neuf lots D0–D8 chiffrés (total XL, 2 à 4 M jetons), pièges (cinématique seule, boucles fermées, poids d'OpenCascade WASM, three.js dans Kablix, règle « rien dans Kablix » de Kompix Editor, deux dépôts), sept décisions attendues de Frank avec recommandation.
2. ℹ️ Aucun code touché, ni dans Kablix ni dans `kompix_editor/`. CHANGELOG inchangé (rien ne change pour l'utilisateur).
3. ℹ️ `testkablix/.vscode/arduino.yaml` modifié avant la session (croquis 78xx → 7seg) : laissé tel quel, hors enregistrement.

---

# v2026.11.4.322 — dessins SVG de l'aide aux couleurs du thème

1. ✅ **SVG intégré à la page** au lieu d'un `<img>` (qui ne voit pas les variables du thème) : option `inlineSvg` de `renderMarkdown`, fournie par [partHelp.ts](src/partHelp.ts) (`lireSvg`) et [guide.ts](src/guide.ts) ; fiche embarquée (.kompix) restée en `<img>`. `prepareInlineSvg` ([markdown.ts](src/markdown.ts)) : prologue, `namedview`, métadonnées, scripts et `on*` retirés, `viewBox` posé s'il manque, ids préfixés (`svgN-`) avec `url(#…)` et `href`.
2. ✅ **`SVG_THEME_CSS`** : noir et gris foncés (fill/stroke, pointes de flèche) → `--vscode-foreground`, blanc → fond de l'éditeur, rouge `#A51D2D` éclairci en sombre et contraste élevé ; `white-space: pre` sur les textes → la légende « Obscurité … Éclairage élevé » retrouve ses espaces. Dessin FR de Frank non modifié. Vérifié en capture Chrome, sombre (FR) et clair (ZH).
3. ✅ **Courbes traduites** `docs/en|es|zh/images/CourbeLED.svg` (copies du dessin FR, libellés et séparateurs décimaux traduits) ; fiches EN/ES/ZH repointées dessus. Règle le ⏳ 7 de v321.
4. ✅ `verify:docs` +3 (SVG intégré propre, repli `<img>`, styles dans les deux webviews) ; `verify:guide-nav`, `verify:kompixhelp` verts.

---

# v2026.11.4.321 — LDR : modèle à éclairement de référence, formules dans l'aide

1. ✅ **Cohérence de la fiche FR** : l'équation écrite `(L0/L)^-γ` faisait CROÎTRE R avec la lumière ; les chiffres de la fiche (100 kΩ à 10 lx, 4373 Ω à 500 lx) suivent `(L0/L)^γ`. Exposant corrigé (deux endroits), plus cellule parasite `, ` du tableau, « photo résistance », texte alternatif de la courbe, double espace.
2. ✅ **Modèle** ([model.mts](src/webview/diagram/model.mts) `variableResistorOhms`) : `R = RL0 · (L0/lux)^γ`, propriétés `l0` (10 lx), `rl0` (100 kΩ), `gamma` (0,8) ; `r1lx` disparaît de l'inspecteur ([catalog.mts](src/webview/diagram/catalog.mts)).
3. ✅ **Anciens projets** : `migratePartAttrs` convertit `r1lx` → `rl0` avec `l0 = 1` (γ 0,7 si absent) — même courbe, et l'inspecteur montre les vraies valeurs. Repli identique dans `variableResistorOhms` pour un schéma lu sans conversion.
4. ✅ **Formules dans l'aide** : le lecteur maison ([markdown.ts](src/markdown.ts)) ignorait `$…$` / `$$…$$` ; nouveau [math.ts](src/math.ts) (fractions, indices, exposants, grec, `\times`, `\left( \right)`, `\large`/`\Large`), styles `MATH_CSS` dans les deux webviews d'aide (classes, pas de `style=` : CSP). Deux espaces en fin de ligne = `<br />` (paragraphes et citations).
5. ✅ **Traductions** (demandées par Frank pour ce lot) : fiches `docs/en|es|zh/composants/ldr.md`, libellés L0/RL0 dans `i18n.mts` (FR), `i18n-es.mts`, `i18n-zh.mts`.
6. ✅ Bancs : `verify:divider` (+4 contrôles LDR : 4373 Ω, décroissance, ancien projet, conversion), `verify:docs` (+6 : formule en bloc, en ligne dans un tableau, rien de brut, « 5 $ » intact, retour forcé, styles). `verify:i18n`, `verify:kompixhelp`, `verify:guide-nav`, `verify:proprietes`, `verify:diagram` verts.
7. ✅ (réglé en v322) **Courbe `docs/fr/images/CourbeLED.svg`** : les fiches EN/ES/ZH pointent vers la version française (libellés FR) ; copies traduites non créées (écriture refusée). Dans Chrome, la légende « Obscurité … Éclairage élevé » perd ses espaces (`xml:space` ignoré) : les trois mots se tassent à gauche. Texte gris foncé `#3D3D3D` peu lisible en thème sombre. À voir avec Frank.
8. ℹ️ Tests `testkablix` LDR gardent `r1lx` dans `_spec.mjs` : ils passent par la conversion (non régénérés, emplacements préservés).

---

# v2026.11.4.320 — icône Kablix renvoyée à l'Explorateur après mise à jour (rapport 08c2ca50)

1. ℹ️ **Rapport** : 2026.11.2 → mise à jour 2026.11.4 en cours de session (14:41) → au redémarrage, l'icône ramène toujours à l'Explorateur ; désinstaller/réinstaller répare. Kablix n'appelle jamais l'Explorateur et une seule erreur dans les journaux : le renvoi se fait côté VS Code, avant que la vue Kablix devienne visible. Cause non trouvée.
2. ℹ️ **Pas reproduit** dans un VS Code jetable (`V:\Temp Perso\Repro`, 1.146.0) : 2026.11.2 de la place de marché, mise à jour automatique en cours de session, redémarrage, clic réel (CDP) ; clic pendant la grâce (activation `onView` comme l'élève) ; vues et conteneurs de `package.json` identiques entre 2026.11.2 et 2026.11.4.
3. ✅ **Trace toujours active du clic sur l'icône** (`trace()` dans `suivi.ts`, canal « Kablix — suivi », hors délai de 24 h) : activation (version, âge de la fenêtre, volet visible, grâce), chaque visible/masqué du volet, clic ignoré (grâce, doublon), atelier révélé ou ouvert, disposition posée ou en échec. Vérifié en vrai : le fichier tombe dans `exthost/electropol-fr.kablix/`, joint par « Signaler un problème ».
4. ✅ **« Webview is disposed »** ([projix-editor.ts](src/projix-editor.ts)) : onglet fermé pendant la disposition → étapes restantes sautées au lieu de lire `panel.viewColumn`.
5. ✅ **`reveal()` sûr** ([panel.ts](src/panel.ts)) : rend faux sur un onglet disparu ; l'icône retombe alors sur l'ouverture d'un atelier. `active()` était déjà propre (`onDispose` efface la référence).
6. ✅ Banc `verify:reveal` (31) : motifs mis à jour + 2 contrôles (repli sur l'ouverture, `reveal()` booléen).
7. ⏳ **Attendre le prochain rapport** de l'élève sur ce défaut (sans réinstaller avant d'envoyer) : la trace dira si le volet Kablix devient visible ou non. Seules la session en cours et la précédente partent dans le rapport.
8. ℹ️ **Rapport 8f891187** (19/11, même poste, même compte) : envoyé depuis la 2026.11.4 publique (build 318), donc **sans** la trace du clic. Journaux du 19/11 : une seule ligne Kablix, activation `onCustomEditor:kablix.projix` (projet ouvert depuis l'Explorateur), aucune erreur, aucun canal « Kablix — suivi ». Rien de neuf sur la cause : la trace ne servira qu'une fois la 2026.11.5 publiée et installée sur ce poste.

---

# v2026.11.4.319 — 2026.11.4 en ligne

1. ✅ CHANGELOG ouvert sur `## 2026.11.5 (prochaine publication)`, CLAUDE.md à jour.

---

# v2026.11.4.318 — préparation de la publication 2026.11.4

1. ✅ **Numéro** : même mois (novembre) → `2026.11.4`. `package.json` et `package-lock.json` en `2026.11.4`, `buildNumber` 318, CLAUDE.md à jour.
2. ✅ **CHANGELOG daté du 16 novembre 2026** (Codespaces, projet réenregistré sans composant installé, rp2040js 1.4.2).
3. ✅ **Guide Codespaces EN/ES/ZH** (`docs/en|es|zh/Codespaces.md`, ⏳ de v316). Aucune autre chaîne nouvelle depuis la 2026.11.3.
4. ✅ **Publiée par Frank** le 16/11/2026 ; `## 2026.11.5 (prochaine publication)` ouvert (v319).

---

# v2026.11.3.317 — projet élève « chauffage » sans fils (rapport 054e0897)

1. ✅ **Cause du fichier sans fils** : le `.projix` reçu (16/11, 2026.11.3) contient `M1, Alim1, U1, T1, Capt1` et `wires: []` ; la version du 09/11 (`Bugs/Chauffage.projix`) avait en plus R1, APRÈS Capt1, et 8 fils. Signature exacte du défaut du build 303 (= publique 2026.11.2) : `loadDiagram` poussait la pièce PUIS la rendait ; `lm35a` inconnu du poste → exception au rendu de Capt1 → ni R1 ni fil chargés, et l'enregistrement suivant a figé ce schéma tronqué. Dégât antérieur au 16/11, corrigé en 308 ; l'enregistrement du 16/11 n'a fait que recopier le fichier abîmé. Rejoué dans le vrai éditeur (`scripts/_diag-chauffage-fils.mjs`) : le 09/11 s'ouvre complet en 2026.11.3 (6 pièces, 8/8 fils). Fils perdus pour ce fichier : rendre à l'élève la version du 09/11.
2. ✅ **Ce qui amorçait la chaîne : `customParts: []` au réenregistrement** — `customPartsForProjix` ne gravait QUE la bibliothèque du poste. Projet ouvert sur un poste sans LM35 : l'atelier l'affiche grâce à la copie gravée, l'enregistrement l'efface. Le panneau garde désormais les composants gravés du projet ouvert (`embarquesDuProjet`) et les regrave pour les types posés absents de la bibliothèque ; la version installée prime toujours.
3. ✅ **Banc** `verify:projixparts` (41) : réenregistrement sans le composant installé → copie gravée conservée ; plus posé → pas regravé ; installé → version installée ; aucun script. Contre-épreuve : l'ancien code échoue (« gravés : aucun »).

---

# v2026.11.3.316 — GitHub Codespaces

1. ✅ **Modèle** [devcontainer.json](docs/exemples/codespaces/.devcontainer/devcontainer.json) : image Ubuntu, `electropol-fr.kablix`, arduino-cli dans `/usr/local/bin` (déjà dans le PATH, trouvé par `whichSync`) + cœur `arduino:avr`. Hors `.vsix` (`docs/exemples/**`).
2. ✅ **Guide FR** [Codespaces.md](docs/fr/Codespaces.md) : mise en place, limites (USB, serveur Pico W local, vscode.dev), coût.
3. ✅ Guide EN/ES/ZH : fait en v318.
4. ⏳ Modèle non essayé dans un vrai codespace (pas de Docker ici) : à valider par Frank.
5. ℹ️ **Chiffrage vscode.dev** (pas commencé) : socle web ≈ 7 j — point d'entrée `browser` (2 j), `node:fs/path/crypto` → `workspace.fs`/`Uri`/Web Crypto (2 j), USB Pico, Inkscape, IDE Arduino, `netserver` et zip désactivés (1 j), `.kompix` par `fetch` (0,5 j), bancs (1,5 j). MicroPython complet, Arduino par `.hex` importé. Compilation Arduino : serveur arduino-cli +4 j + hébergement, ou avr-gcc WASM +3-4 semaines.

---

# v2026.11.3.315 — 2026.11.3 en ligne, rp2040js 1.4.2

1. ✅ **2026.11.3 publiée** (confirmé par Frank, 14/11/2026) : CHANGELOG ouvert sur `## 2026.11.4 (prochaine publication)`, CLAUDE.md à jour.
2. ✅ **rp2040js 1.4.1 → 1.4.2** (sortie le 14/11/2026) — seul `cortex-m0-core.js` change : drapeaux C/V de ADCS et SBCS (retenue passée en argument au lieu d'être ajoutée à l'opérande, faux quand l'opérande valait 0xFFFFFFFF), C conservé sur décalage par 0 (ASRS, LSLS, LSRS, RORS registre) et LSLS registre au-delà de 32. Nos retouches gardées : les 10 changements d'amont reportés ligne à ligne sur le cœur corrigé (script validé : 1.4.1 vierge + report = 1.4.2 au bit près), le générateur relancé sur le vierge pour la référence du banc (`_decode-reference.json`) ; fusion et sortie du générateur ne diffèrent que par la lecture d'opcode directe en flash. Nouveau `patches/rp2040js+1.4.2.patch`, réappliqué au bit près après réinstallation propre. Ancien correctif déplacé dans `A Examiner/patches/rp2040js+1.4.1.patch` (à trancher par Frank). Procédure de montée notée en tête de `_gen-decode-rp2040.mjs`.
3. ✅ Bancs : `verify:decode` (6, équivalence exhaustive), `micropython`, `firmware`, `realtime`, `simspeed`, `veille-pico`, `pico-freq`, `pico-console`, `neopixel`, `spi`, `i2c` verts. `verify:all` : 176 bancs, 170 verts au premier passage.
4. ✅ **5 bancs rouges depuis v312** (`savename`, `layout`, `bom`, `arduinocli`, `intellisense`) — sans lien avec rp2040js : ils cherchaient `registerCommand('kablix.x'` dans `extension.ts`, où les commandes passent désormais par `commande('kablix.x', …)` (suivi d'un jour). Motif élargi aux deux formes ; les 5 verts. `analyseur-sans-declenchement` : `SecurityError` sur `sessionStorage` sous la charge, vert rejoué seul.

---

# v2026.11.3.314 — préparation de la publication 2026.11.3

1. ✅ **Numéro** : même mois (novembre) → `2026.11.3`. `package.json` et `package-lock.json` en `2026.11.3`, `buildNumber` 314, CLAUDE.md à jour.
2. ✅ **CHANGELOG daté du 14 novembre 2026** (ligne vide en trop retirée).
3. ✅ **Extension ES/ZH** (`bundle.l10n.es.json`, `bundle.l10n.zh-cn.json`) : 28 chaînes — fenêtre « Signaler un problème » (v312), environnement Arduino (v310, v311), outil d'envoi Pico arrêté (v305), composants inconnus et gestionnaire (v308), serveur Pico W local (v306).
4. ✅ **Manifeste ES/ZH** : `kablix.cmd.reportProblem`, `kablix.config.picowServerOnLan`.
5. ✅ **Interface ES/ZH** (`i18n-es.mts`, `i18n-zh.mts`) : « Project loaded (… unknown component(s) ignored …) » (v308), avertissement du ruban APA102 (2 chaînes). `verify:i18n` : 0 échec.
6. ✅ **Docs EN/ES/ZH** : section « Signaler un problème » dans `USAGE.md` (sommaire renuméroté) ; fiches `picow`/`pico2w` : page locale par défaut, réglage `kablix.picowServerOnLan`, pare-feu. `verify:docs` 29/29.
7. ℹ️ Traces 292-294 : déjà retirées du code (aucune occurrence de `trace-focus`, `TRACE_DOM_SCRIPT`, `traceDom`).
8. ✅ **Publiée par Frank** le 14/11/2026 ; `## 2026.11.4 (prochaine publication)` ouvert (v315).

---

# v2026.11.2.313 — Signaler un problème : envoi branché

1. ✅ **Script déployé par Frank**, URL `/exec` dans `URL_RAPPORT` (la `/dev` d'abord collée est réservée au propriétaire connecté : page de connexion Google pour tout autre).
2. ✅ **Script durci** ([Code.gs](outils/signaler-probleme/Code.gs)) — l'URL est publique (dans le `.vsix`) : pièce jointe refusée si ce n'est pas un zip contenant `rapport.txt`, ou s'il contient un exécutable ou une archive (`.exe`, `.bat`, `.js`, `.ps1`, `.zip`…). Version du sujet réduite aux chiffres et points. Le destinataire reste le seul propriétaire du script : personne ne peut écrire à un tiers par lui.
3. ✅ Essai réel au POST : GET → « Kablix : prêt » ; zip bidon → `pas un rapport Kablix` ; mini-rapport → `ok`.
4. ✅ Essai complet par Frank depuis VS Code (fenêtre, envoi, mail et pièce jointe) : tout fonctionne.

---

# v2026.11.2.312 — Signaler un problème

1. ✅ **Commande « Kablix : Signaler un problème »** (`kablix.reportProblem`, [signaler.ts](src/signaler.ts)) — fenêtre : description, case « joindre le projet et le programme » (cochée, noms affichés), avertissement de ce qui part, boutons « Envoyer » et « Enregistrer une copie… » (zip identique sur le disque). Joint : journaux VS Code de la session courante et de la précédente non vide (`.log`, 1 Mo par fichier en gardant la fin, 12 Mo au total), `.projix` enregistré (anonymisé dedans : schéma, manifeste, code, noms de fichiers), programme lié avec ses modifications non enregistrées.
2. ✅ **Envoi : mail avec pièce jointe via Google Apps Script** — `mailto:` ne joint rien, un SMTP dans le `.vsix` exposerait ses identifiants, Web3Forms gratuit refuse les pièces jointes. Le script ([outils/signaler-probleme/Code.gs](outils/signaler-probleme/Code.gs)) reçoit le zip et l'envoie par `MailApp` au compte qui l'a déployé : aucune adresse dans l'extension ; 18 Mo et 30 rapports/heure au plus. `URL_RAPPORT` vide tant que le script n'est pas déployé : la fenêtre propose alors « Enregistrer le rapport… ». Même repli si l'envoi échoue.
3. ✅ **Anonymisation** ([anonymiser.ts](src/anonymiser.ts), [rapport.ts](src/rapport.ts), modules sans `vscode`) — identifiants du poste (compte, `USERNAME`, dossier personnel, machine, `LOGONSERVER`, domaine, `machineId`/`sessionId`, nom et mail git, dossiers du projet et du programme), formes brute et `%20` ; identifiant collé en CamelCase ou chiffres avalé en entier (`FrankSAURET`, `x4466`), mot en minuscules épargné. Motifs : dossier sous `Users`/`home`, sous-dossiers de Documents/Bureau/Téléchargements…, OneDrive d'organisation, comptes des forges (`github.com/<compte>`), « Logged in as », organisation Microsoft (tenant), mails, MAC, IPv4 (boucle locale gardée, versions épargnées), IPv6. Marqueurs neutres (`<utilisateur>`, `<machine>`, `<dossier>`…) — jamais « élève » ni « prof » (consigne de Frank, mémorisée). Noms de fichiers du zip sans `<>`.
4. ✅ **Suivi d'un jour** ([suivi.ts](src/suivi.ts)) — après un envoi réussi, 24 h de journal « Kablix — suivi » (LogOutputChannel, écrit par VS Code dans les journaux de session, donc joint au rapport suivant) : chaque commande Kablix, durée, erreur. Toutes les commandes de `extension.ts` passent par `commande()`. Hors délai, rien n'est créé.
5. ✅ **Banc `verify:signaler`** (21 contrôles) — faux dossier de journaux à 5 sessions (dont 2 vides), faux `.projix`, relecture du zip : aucun identifiant, aucun faux positif (versions, heures, `std::vector`), temps linéaire sur 1 Mo (une première regex des mails était quadratique : banc figé, corrigé). Essai sur les vrais journaux du poste : 88 fichiers, 1,7 Mo → zip 0,17 Mo en 263 ms ; deux défauts trouvés et corrigés (compte GitHub collé, tenant Microsoft), puis 0 résidu.
6. ✅ Doc FR : section « Signaler un problème » dans `docs/fr/USAGE.md`. FR : 20 chaînes (`bundle.l10n.fr.json`), titre de commande (`package.nls.fr.json`). CHANGELOG.
7. ℹ️ Non essayé : la fenêtre dans VS Code et l'envoi réel (URL absente). Contre-épreuve sans objet (fonction neuve).
8. ⏳ ES/ZH : chaînes de la fenêtre, `kablix.cmd.reportProblem` ; `docs/en/USAGE.md`.

---

# v2026.11.2.311 — environnement Arduino : extension sœur fraîchement installée

1. ✅ **Question de Frank** : sans extension sœur, le bouton « Installer l'environnement Arduino » l'installe d'abord, puis lance `arduino.setupEnvironment`. Risque vu : juste après `installExtension`, la commande peut ne pas être encore enregistrée (« commande introuvable »). `proposerEnvironnement` attend désormais qu'elle apparaisse (`getCommands`, 30 s au plus) ; sinon message « rechargez la fenêtre, puis compilez à nouveau ». FR traduit. `verify:arduinolibs` : 35 contrôles. ℹ️ Non essayé sur un VS Code sans l'extension sœur.
2. ✅ **Extension sœur Arduino VsCode IDE** (session Claude lancée dans son dossier, historique rangé là-bas) : `Arduino_BuiltIn` posé au parcours d'installation initial (et proposé si seul ce lot manque), bouton « Installer la bibliothèque » après `X.h: No such file or directory`, banc 45 contrôles. Enregistrement `b8a1f99` sur son `main`, build `2026.10.0.42`. ⏳ Son `.vsix` n'a pas pu s'installer (extension active, fichier verrouillé) : à installer à la main.
3. ✅ **Règle globale** « Travail sur un AUTRE projet » ajoutée dans `~/.claude/rules/workflow.md`.

---

# v2026.11.2.310 — bibliothèques de base Arduino et environnement absent

1. ✅ **Pourquoi Servo.h manque après l'installation initiale** : Servo, Stepper, LiquidCrystal, Ethernet, SD, Keyboard, Mouse, TFT, Firmata ne sont PAS dans le cœur `arduino:avr`. Arduino IDE 2 les pose au premier lancement via la méta-bibliothèque `Arduino_BuiltIn` (elle les tire en dépendances). arduino-cli ne le fait jamais, et le parcours d'installation de l'extension sœur (`setupEnvironment` : CLI, index, cœur, index des bibliothèques) ne le faisait pas non plus. Constaté sur le poste de Frank : `lib deps Arduino_BuiltIn` → Servo, Stepper, LiquidCrystal… absents.
2. ✅ **Kablix : en-tête de base → tout le lot** — `fourniParLaBase(enTete)` ([arduinoLibs.ts](src/arduinoLibs.ts)) : le bouton « Installer la bibliothèque » pose `Arduino_BuiltIn` (les 9 bibliothèques) au lieu de la seule Servo. `installerBibliotheque` met l'index à jour et réessaie une fois si `lib install` échoue (poste neuf). Vérifié en réel dans un carnet temporaire (`ARDUINO_DIRECTORIES_USER`) : les 9 dossiers posés.
3. ✅ **Kablix : arduino-cli absent → « Installer l'environnement Arduino »** — erreur typée `CliIntrouvable` ([compiler.ts](src/compiler.ts)) ; `proposerEnvironnement` ([panel.ts](src/panel.ts)) installe l'extension sœur si besoin, lance `arduino.setupEnvironment`, puis recompile si le CLI est trouvé.
4. ✅ Banc `verify:arduinolibs` : 34 contrôles (lot de base, câblage, traduction). `verify:compiler`, `verify:arduinocli` verts. FR : 4 chaînes dans `bundle.l10n.fr.json`. ⏳ ES/ZH avant publication.

---

# v2026.11.2.309 — composant installé déclaré absent à l'ouverture

1. ✅ **Cause** (build 308, `Chauffage.projix`) : projet gravé avec `customParts: []`, LM35 installé sur le poste. `openProjectFromBytes` n'envoyait avec `loadProject` que les composants GRAVÉS (remplacés par leur version installée) ; la liste de la bibliothèque (`customParts`) n'arrive qu'après. `loadDiagram` voyait donc un type inconnu, l'écartait avec ses fils et affichait le message « composant absent » — alors qu'il était installé.
2. ✅ **Correction** (`panel.ts`) : `installesDabord(embarques, diagram)` ajoute aussi les composants installés POSÉS dans le schéma et non gravés (sans leur script de comportement). Même chose à la restauration d'un schéma après fermeture (`installesDabord([], state.diagram)`).
3. ✅ **Banc** `verify:projixparts` (37 contrôles) : projet sans gravure + composant installé posé → envoyé avec le schéma ; un installé non posé ne part pas ; pas de script. Contre-épreuve : échoue sur l'ancien code (« envoyés : aucun »).

---

# v2026.11.2.308 — bugs élèves du build 303 (dossier Bugs)

1. ✅ **Journaux anonymisés** (`Bugs/logsM`, `Bugs/logsD`) — 485 fichiers lus, 76 modifiés : identifiants Windows des deux élèves → `ELEVE-D` / `eleve-m`, nom du professeur dans les chemins → `Prof` / `PROF` / `prof`, `Users\Frank` → `Users\PROF` ; second contrôle par `grep` : aucun résidu. Gardés : l'adresse publique d'un auteur d'extension, l'identifiant d'extension `sin-2026`. ℹ️ `Bugs/` reste hors git (ajout de Frank au `.gitignore`, enregistré avec ce lot).
2. ✅ **Bilan de la télémétrie** — `Bugs/Bilan-telemetrie-2026-11-10.md` (hors git) : mise à jour 2026.11.1 → 2026.11.2 arrivée sur les deux postes le 10/11 à 15:11, sessions, cause des trois défauts, conduite à tenir.
3. ✅ **`Chauffage.projix` sans fils : vérifié, cause trouvée** — son `lm35a` est un composant de bibliothèque inconnu du poste élève, et le fichier porte `customParts: []`. 303 : `partDef` lève dans `renderPart`, chargement avorté après 4 pièces, aucun fil, `loadingProject` bloqué. 307 : pièce et 3 fils écartés EN SILENCE (v305), d'où « ça marche ». 308 : `loadDiagram` rend les types inconnus ; statut « Projet chargé (n composant(s) inconnu(s) ignoré(s) : …) » et message `unknownParts` → avertissement VS Code avec bouton « Ouvrir le gestionnaire de composants ».
4. ✅ **Origine du `customParts: []` : course au rescan de la bibliothèque** — `scanLibrary()` vidait la liste puis la remplissait fichier par fichier, deux scans pouvaient s'entrelacer (watcher + installation), `whenReady` ne couvrait que le premier scan et `buildProjixBytes` n'attendait rien : un projet enregistré pendant un rescan partait sans ses composants. Désormais : liste remplacée d'un bloc en fin de scan, scans enchaînés (`scanEnCours`), `whenReady` attend aussi le scan en cours, `buildProjixBytes` l'attend avant d'embarquer. ℹ️ Cause la plus probable (même code en 2026.11.1, qui a enregistré Chauffage), démontrée par banc, pas reproduite sur le poste d'origine.
5. ✅ **Élève D : « pyserial manquant » alors que pip le montre** — deux Python sur le poste : `C:\Python38` dans le PATH (sans pyserial), `C:\Program Files\Python310` choisi dans VS Code (pyserial 3.5, vu par `pip list` dans le terminal). Kablix lançait `python` nu depuis l'hôte d'extension, donc le 3.8. `pythonExe()` (`picoUploader.ts`) prend l'interpréteur actif de l'extension Python (`environments.getActiveEnvironmentPath` puis `resolveEnvironment`), repli sur `python`/`python3` ; le chemin retenu s'écrit dans « Kablix — Pico upload ». `pico-upload.py` : le message nomme l'interpréteur et la commande exacte `"<exe>" -m pip install pyserial` (sortie 2), testé avec un Python sans pyserial. ℹ️ D'ici 2026.11.3, sur ce poste : `C:\Python38\python.exe -m pip install pyserial`.
6. ℹ️ **Élève M : projix masqué par l'explorateur** — non capturé : ses traces datent toutes d'après 15:11, donc de 2026.11.2. Le symptôme est celui d'avant le correctif v296 (projix ouvert dans la colonne du code, code réaffiché au clic sur l'onglet) ; la « fermeture puis réouverture » qui l'a réglé est le redémarrage de 15:11 qui installait 2026.11.2. ⏳ À rouvrir seulement s'il revient : en 2026.11.2 le canal « Kablix — trace focus » existe encore, il a disparu ensuite (v305).
7. ✅ **Bancs** — `verify:kompix` (44) : un rescan ne vide plus la liste et `whenReady` attend le scan en cours ; contre-épreuve sur le code v307 : 0 composant pendant le scan, `whenReady` rendu avant la fin. `verify:refnames` (39) : composant inconnu écarté avec ses deux fils, type rendu par `loadDiagram` (l'ancien ne rendait rien : contrôle en échec par construction). `verify:picoupload` 20, `verify:projixparts` 34. `verify:all` : 175 bancs, 173 verts ; `verify:i18n` en échec sur ES/ZH seulement (attendu) ; `verify:7seg-mux` à 49 % du temps réel pour 50 % exigés sous la charge des bancs en parallèle, rejoué seul : 27/27.
8. ⏳ ES/ZH : « Project loaded ({0} unknown component(s) ignored: {1}) » (`i18n-es.mts`, `i18n-zh.mts`) ; « Open the component manager » et l'avertissement des composants inconnus (`bundle.l10n.es.json`, `bundle.l10n.zh-cn.json`).
9. ✅ **`Bugs/` exclu du paquet** — le `.gitignore` ne compte pas pour vsce : le premier `.vsix` 308 emportait le bilan, `Chauffage.projix`, `Chauffage.py` et `Bugs/.vscode/settings.json` (les journaux, en `*.log`, étaient déjà exclus). `Bugs/**` ajouté au `.vscodeignore`, paquet reconstruit avant installation : 615 fichiers, aucun de `Bugs/`. ℹ️ Aucun paquet antérieur (2026.11.2 publiée comprise) ne contenait `Bugs/`.

---

# v2026.11.2.307 — bancs : port CDP en double

1. ✅ **`verify:analyseur-i2c-pose` sur le port 9439** — il partageait le 9427 avec `verify:debugvars-e2e`, joué en parallèle dans `verify:all` : si l'un traînait, l'autre parlait à la mauvaise page. Les autres doublons (9413, 9417) ne concernent que des scripts `_diag-*`, hors série.
2. ℹ️ Lot 306 : `verify:all` coupé par la mise en veille du PC (trois bancs figés, arrêtés à la main) ; tous les bancs rejoués un par un, verts, sauf `verify:i18n` (ES/ZH, attendu).

---

# v2026.11.2.306 — restes de l'audit, tranchés par Frank

1. ✅ **Serveur du Pico W simulé : local par défaut** — `PicoNetServer.listen(port, lan)` écoute sur `127.0.0.1` ; le réglage `kablix.picowServerOnLan` (faux par défaut) rouvre `0.0.0.0`. `ifconfig()[0]` et l'annonce donnent l'adresse où la page répond vraiment. ℹ️ Pas de fausse `192.168.4.1` : elle ne répondrait à rien. Fiches `picow`/`pico2w` FR à jour.
2. ✅ **`numAttr` accepte 0 là où il a un sens** — paramètre `zeroOk` ; vrai pour `rdson`, `vcesat`, `vgsth`. Partout ailleurs 0 retombe encore sur le défaut (diviseurs). `verify:transistor` : Rds(on) = 0, vide, Vgs(th) = 0.
3. ✅ **Envoi Pico : verrou pris dès l'entrée** — `exclusive(fn)` pose `busy` avant toute attente (`upload`, `stop`, `flashFirmware`) ; un second envoi dit « An upload is already running. ». `refresh(force)` pour la détection sous verrou.
4. ✅ **`buildI2cDevices()` dans le `try` de `startRun`** — un périphérique de bus mal décrit n'emporte plus le lancement ; `verify:rfid` accordé.
5. ✅ **Étiquettes de texte** — `onTextPointerDown` et `onTextLinkPointerDown` : `pointercancel` et `blur` lâchent le geste (sans clic : ni saisie ouverte, ni lot réduit) ; plus d'entrée d'historique vide sur un clic sec du connecteur.
6. ✅ **Linter : ruban APA102 plus long que piloté** — règle `strip-length` : un seul ruban APA102 câblé, une seule boucle `for` à borne résolue autour de `0xE0`, borne < LED dessinées → avertissement sur le ruban (la LED suivante reçoit la trame de fin et s'allume en blanc). Dans le doute, silence. `verify:linter` A8 (11 contrôles).
7. ✅ **Tests à vraie souris de `pointercancel`** — `verify:souris` : appui au doigt puis `touchCancel` (CDP) sur la palette et sur une étiquette ; contre-épreuve faite pour les deux (échec sans l'écoute). 68 contrôles.
8. ✅ **`src/trace-focus.ts` déplacé** dans `A Examiner/src/` (demande de Frank).
9. ℹ️ **`.kompix` du dossier de travail classé `local`** : laissé tel quel (choix de conception, confirmé).
10. ⏳ **Reste de l'audit, non tranché** : annulation qui déclare le projet propre (`settling`/`restoring`) ; SVG interne des composants perso en `innerHTML`.
11. ⏳ ES/ZH : chaînes du linter `strip-length` (2), message du serveur local, « An upload is already running. », `kablix.config.picowServerOnLan` ; `docs/en` (et ES/ZH) des fiches `picow`/`pico2w`.

---

# v2026.11.2.305 — audit complet : corrections

1. ✅ **Trace temporaire retirée** (demande de Frank, 11/11) : script de la webview, appels dans `extension.ts`, `panel.ts`, `projix-editor.ts`, `sim.mts`. ℹ️ `src/trace-focus.ts` reste sur disque, orphelin : pas de suppression sans ordre.
2. ✅ **Analyseur : capture gardée au recâblage** — `bindInputs(nouvelleMesure)` ne vide `logicCapture` et n'envoie `analyseurDepart` qu'au lancement (`startRun` → `rebind(true)`), plus à chaque `onChange`.
3. ✅ **Arrêt de simulation protégé** — `retirerEntrees()` (try/catch par retrait) : un retrait d'écouteur qui lève ne laisse plus le moteur vivant.
4. ✅ **Chargements protégés** — `loadProject` et `importWokwi` : `loadingProject` remis à faux en `finally` ; `importWokwi` coupe la simulation en cours.
5. ✅ **Historique groupé** — `editor.batch(fn)` : suppression d'un lot (Suppr), propriété posée sur plusieurs composants, choix d'un transistor, réglages de l'oscilloscope = UNE entrée d'annulation et UN `onChange`. Oscilloscope : seuls les attributs qui changent sont écrits.
6. ✅ **Historique > 100 entrées** — `savedHistoryIndex` suit le `shift()` : le projet ne se déclare plus « enregistré » à tort.
7. ✅ **Dupliquer** — ne recolle plus un vieux presse-papier quand la sélection n'est pas copiable ; `paste`/`duplicateSelection` refusés en simulation.
8. ✅ **Pose depuis la palette** — `pointercancel` écouté : la palette ne reste plus bloquée après un geste annulé.
9. ✅ **Type de composant inconnu au chargement** — pièce et fils écartés, le reste du schéma s'ouvre (avant : exception, schéma à moitié chargé).
10. ✅ **GBF** — `formaterFreq` : « 100 Hz » ne devient plus « 1 Hz » (zéros retirés seulement après la virgule) ; attribut absent = valeur par défaut, pas 0 ; `pointercancel`.
11. ✅ **Pico, mise au point** — la liste d'adresses I²C (`_KX_I2C_ADDRS`) est posée aussi dans le script instrumenté : `scan()` ne fige plus après un point d'arrêt.
12. ✅ **Fil de simulation** — une exception du moteur dans le Worker l'arrête et déclenche le repli sur le fil principal (`onFailure`) ; `receive` ignoré après fermeture.
13. ✅ **Ruban APA102** — une LED blanche à pleine luminosité n'est plus prise pour la trame de fin. ℹ️ Revers : un ruban dessiné plus long que piloté montre une LED blanche en trop.
14. ✅ **Analyseur, I²C** — `repriseAvant` recale sur le dernier START/STOP avant la fenêtre : le décodage ne disparaît plus en zoomant au milieu d'une trame.
15. ✅ **Envoi Pico** — `runTool` : délai de garde de 30 s, message clair. Chaîne FR ajoutée.
16. ✅ **Créateur de composant** — les pattes choisies par rôle survivent au redessin (même modèle).
17. ✅ **`.kompix` du dossier de travail** — pas d'import en mode restreint (`isTrusted`), `manifest.type` validé (il devient un nom de fichier).
18. ✅ **Mineurs** : infobulle du traceur (valeur échappée) ; bouton-poussoir perso (écouteurs posés une fois, `pointercancel`) ; oscilloscope (`pointercancel`, « -0 ») ; formules `-2^2 = -4` ; `codeFileRef` (séparateur exigé) ; envoi Pico enregistre le document envoyé, pas l'éditeur actif ; dossier temporaire de compilation supprimé ; CSV (nomenclature, journal) : formules neutralisées, `\r` cité ; LCD I²C : écritures CGRAM hors écran.
19. ⏳ **Non corrigé, à trancher par Frank** : annulation qui déclare le projet propre (`settling`/`restoring`, constat seulement probable, correction risquée pour le « refaire ») ; SVG interne des composants perso en `innerHTML` (la CSP bloque déjà l'exécution) ; serveur réseau sur `0.0.0.0` (voulu ?) ; `numAttr` refuse 0 (12 appelants, divisions) ; `busy` de l'envoi Pico posé tard ; `.kompix` du dossier classé `local` sans question (choix de conception).
20. ⏳ ES/ZH : « The upload tool did not answer in time and was stopped. »

---

# v2026.11.2.304 — 2026.11.2 en ligne

1. ✅ Publication confirmée par Frank le 9 novembre 2026. CHANGELOG : `## 2026.11.3 (prochaine publication)` ouverte. CLAUDE.md : état des versions à jour.
2. ℹ️ Traces 292-294 gardées (réponse de Frank, 09/11).

---

# v2026.11.2.303 — préparation de la publication 2026.11.2

1. ✅ **Numéro** : même mois (novembre) → `2026.11.2`. `package.json` et `package-lock.json` en `2026.11.2`, `buildNumber` 303, CLAUDE.md à jour.
2. ✅ **CHANGELOG daté du 9 novembre 2026**, deux entrées ajoutées (fiches LM35A / L78SxxCV traduites, réglages d'inspecteur traduits).
3. ✅ **Interface ES/ZH** : étiquette de résistance grillée (v302), résumé de sélection en simulation (v290) dans `i18n-es.mts` / `i18n-zh.mts`.
4. ✅ **USAGE EN/ES/ZH** : `Passive` → `Discretes` (lignes 578 et 692, ancien nom accepté), `Ctrl+A` permis en simulation, copie avec les courbes (v290, v297).
5. ✅ **Fiche oscillo EN/ES/ZH** : `triggerpos`, curseurs T/V, flèche du bas, section « curseurs de mesure », suite 1-2-5 (v287, v288). Le dessin écrit « Curseurs » dans toutes les langues : les fiches citent ce mot tel quel.
6. ✅ **LM35A** : fiche `help/lm35a/en|es|zh.md` ; bloc `l10n` FR/ES/ZH ajouté (aucun jusque-là, même en français) ; composant 2026.11.2 → 2026.11.3.
7. ✅ **L78SxxCV** : fiche `help/l78sxxcv/en|es|zh.md` (⏳ de v.230-236) ; bloc `l10n` FR/ES/ZH ajouté ; mention « Béta » retirée de la fiche FR (validé en v238) ; composant 2026.11.0 → 2026.11.1. Paquets + index reconstruits, `verify:kompix` 43/43.
8. ✅ **Défaut trouvé** : `verify:i18n` ne relisait que les composants natifs. Il construit maintenant aussi ceux de la bibliothèque (`registerCustomPart`) ; paramètres couverts par `l10n.fr.params` acceptés. Six libellés restaient en anglais même en français : « Output voltage (V) », « Heatsink (°C/W, 0 = none) » (L78SxxCV), « Reader mode (jumper) », « Move the tag in or out of the antenna loop », « Tag away », « Tag in the loop » (Grove RFID) ; plus `5 V`, `UART`, `Wiegand` (identiques partout). Traduits FR/ES/ZH. Contre-épreuve : le banc échouait avant l'ajout.
9. ⏳ Traces 292-294 (`trace(`, `trace-focus.ts`, `TRACE_DOM_SCRIPT`, `__kablixApi`, `traceDom`) toujours dans le code : à Frank de dire si elles partent avant la mise en ligne.
10. ✅ **Reste à Frank** : publier (`npm run publier`). Après la mise en ligne : ouvrir `## 2026.11.3 (prochaine publication)` dans le CHANGELOG.

---

# v2026.11.1.302 — étiquette « résistance grillée » restée en anglais

1. ✅ Retour de Frank : l'étiquette d'une résistance grillée s'affichait en anglais. Traduction FR absente de [i18n.mts](src/webview/i18n.mts).
2. ✅ Cause : la table `BURN_NOTE` de [sim.mts](src/webview/sim.mts) passe par `t(why)` (variable), invisible à `verify:i18n`. [verify-i18n.mjs](scripts/verify-i18n.mjs) lit maintenant les valeurs de cette table (428 appels). Contre-épreuve : échoue sans la traduction.
3. ⏳ ES/ZH de cette chaîne : avant publication.

---

# v2026.11.1.301 — Pico : entrée PULL_UP lue à 0, interrupteur à glissière commun → broche

1. ✅ Retour de Frank (TestChauffage, pico2w) : `Pin(26, IN, PULL_UP)` lisait 0 alors que le voltmètre affichait 3,3 V. Deux causes.
2. ✅ [model.mts](src/webview/diagram/model.mts) `slideSwitchBindings` : ne gérait que « commun à la masse, broche sur un côté ». Gère maintenant broche sur le commun (côtés masse/plus/en l'air ; côté en l'air = inverse du rail opposé) et commun au plus. Nouveau champ `levels` (niveau lu par position), utilisé par [sim.mts](src/webview/sim.mts).
3. ✅ [pico.mts](src/webview/engines/pico.mts) : rp2040js ne reporte pas le rappel interne dans `inputValue`. Broche jamais posée par `setInput` (ensemble `pilotees`) → un écouteur pose 1 en PULL_UP, 0 en PULL_DOWN.
4. ✅ Tests : `verify:diagram` (3 montages commun → broche), `verify:pin-readback` (PULL_UP = 1, PULL_DOWN = 0 ; contre-épreuve : échoue sur l'ancien code).
5. ⏳ Limite : un rappel EXTERNE contraire au rappel interne (10 kΩ vers la masse + PULL_UP) n'est pas résolu électriquement ; la broche lit le rappel interne. À reprendre si besoin via le solveur (tension du nœud).
6. ℹ️ Moteur AVR non touché (avr8js gère déjà le rappel interne dans PIN).

---

# v2026.11.1.300 — noms des pattes sous le dessin : tous les boîtiers TO-92 / TO-220

1. ✅ Natifs : [_capture-part.mjs](scripts/_capture-part.mjs) — option `pinNames` (nom de chaque `pinInfo` sous le bout des pattes, noir à halo blanc, marge latérale 24 px, +14 px car getBBox ignore l'épaisseur du trait). Posée sur transistor, pn2222a, npn, pnp, hall ; images recapturées.
2. ✅ Bibliothèque : [build-kompix.mjs](scripts/build-kompix.mjs) — `illustrationAvecNoms()` pour tout libellé « (TO-… ) » : seule l'illustration `help/<type>.webp` porte les noms, la vignette du gestionnaire reste nue. Attributs inkscape/sodipodi retirés (sinon l'image ne charge pas).
3. ✅ lm35a 2026.11.2, ds18b20 2026.11.0, l78sxxcv 2026.11.0 ; paquets + index reconstruits.
4. ✅ Fiche LM35A : en-tête revenu à `lm35a.webp` (généré) ; l'ancien `lm35a-broches.svg` fait main déplacé dans `A Examiner/kablix_components/help/lm35a/`.
5. ✅ Coquille corrigée par Frank dans `help/lm35a/fr.md` enregistrée.
6. ✅ `verify:kompix` 43/43, `verify:docs` 29 OK.
7. ℹ️ Le dessin DS18B20 de la planche porte « DSB1820 » au lieu de « DS18B20 » : à Frank de trancher.

---

# v2026.11.1.299 — sélecteur de transistor : liste des modèles invisible chez un élève

1. ✅ Cause : `.inspector__reflist` est un enfant flex de `.panel__scroll` (colonne, hauteur bornée). Avec `overflow-y: auto`, sa `min-height: auto` vaut 0 → panneau trop court (écran bas, mise à l'échelle Windows, zoom) = liste écrasée à 0 px au lieu du défilement du panneau. Langue hors de cause.
2. ✅ [styles.css](media/styles.css) : `flex-shrink: 0` sur `.inspector__reflist` (le `max-height: 13rem` reste).
3. ✅ `verify:ascenseur` : OK.

---

# v2026.11.1.298 — fiche LM35A : noms des pattes sous le dessin

1. ✅ Retouches de Frank intégrées telles quelles : texte de `fr.md`, `montage-positif.svg`, `montage-negatif.svg`, nouveau `montage-negatif-alim-unipolaire.svg` (2 × 1N4148 + 18 kΩ, Vout = VAN1 − VAN2).
2. ✅ En-tête de fiche : nouveau `lm35a-broches.svg` = dessin du paquet (`schema.svg`) + Vs / Vout / GND sous chaque patte, aux x du manifeste, fond blanc. Remplace `lm35a.webp` dans `fr.md` (le `.webp` reste ajouté d'office par `build-kompix`). Produit par un script ponctuel (scratchpad `broches.py`) : à refaire si le dessin du LM35A change sur la planche.
3. ✅ Composant `lm35a` : 2026.11.0 → 2026.11.1, paquet + index reconstruits.
4. ℹ️ Coquille dans le texte de Frank, non corrigée : « ne démarre pas en dessous **4 V** » (manque « de »).

---

# v2026.11.1.297 — catégorie « Passive » renommée « Discretes »

1. ✅ « Passive » faux en anglais (transistor, LED, diode = semi-conducteurs, pas des passifs). Clé renommée `Discretes` (choix de Frank, jargon des catalogues) dans [catalog.mts](src/webview/diagram/catalog.mts) (`partCategory`, `CATEGORY_ORDER`) et les tables i18n. FR inchangé (« Discrets ») ; ES « Pasivos » → « Discretos », ZH « 无源器件 » → « 分立器件 » (clé renommée, donc touchées d'office).
2. ✅ Compatibilité : `normalizeCategory()` lit encore `Passive` — composants perso et `.kompix` enregistrés avant, état de pliage mémorisé de la palette ([editor.mts](src/webview/diagram/editor.mts)).
3. ✅ `docs/fr/USAGE.md` : valeur `Discretes` dans la table du manifeste, ancien nom accepté.
4. ⏳ `docs/en/USAGE.md` (lignes 578 et 692), `docs/es/USAGE.md`, `docs/zh/USAGE.md` : remplacer `Passive` / « Passive » avant publication.

---

# v2026.11.1.296 — deux défauts de disposition vus dans la trace du .projix gris

1. ✅ `.projix` ouvert depuis la colonne du code alors que la disposition est déjà posée dans la session (`applyDefaultLayout` ne fait plus rien) : [projix-editor.ts](src/projix-editor.ts) appelle `sortTabsIntoColumns` avant `lockSimulatorGroup`, l'atelier repart côté Kablix et le verrou avec lui. Avant : verrou sur la zone du code, programme ouvert par-dessus l'atelier.
2. ✅ `revealPendingCodeFile` ([panel.ts](src/panel.ts)) : même garde que `revealCodeOnActivate` (v291), rien n'est montré si Kablix est resté dans la colonne du code (une seule zone, tri abandonné).
3. ✅ Filet de 20 s de `post()` : nouvel `armReadyTimer` ; la file n'est vidée qu'après 20 s pleines À L'ÉCRAN (visible au départ et au terme du délai), sinon réarmé ; arrêt si la session est close. Avant : un onglet restauré caché (page chargée seulement à l'affichage, 27 s plus tard le 06/11) était déclaré prêt trop tôt, et la suite partait vers une page qui n'écoutait pas. `SimulatorHost` gagne `visible`.
4. ✅ `verify-layout` : 3 contrôles de plus (80).
5. ⏳ Les traces 292-294 restent (voir v294).

---

# v2026.11.1.295 — fiche d'aide LM35A enrichie

1. ✅ La fiche existait déjà (`kablix_components/help/lm35a/fr.md`, embarquée dans le `.kompix`, présente dans la copie installée) ; enrichie : schémas `montage-positif.svg` et `montage-negatif.svg` (figures 1 et 2 de la datasheet TI, fond blanc pour le thème sombre), programmes complets Arduino (A0) et Pico (GP27), avertissement entrée ADC et tensions négatives. Mention Béta retirée (composant validé en .238).
2. ✅ Composant `lm35a` : 2026.10.2 → 2026.11.0, `build-kompix lm35a` + index.
3. ⏳ Fiche EN/ES/ZH du LM35A : avant publication.
4. ✅ Catégorie « Passive » : traitée en v297 (Frank a choisi « Discretes »).

---

# v2026.11.1.294 — repères de chargement de la page (.projix gris)

1. ✅ Trace 293 lue : projet vide → la page envoie ses photos ; projet AVEC l'araignée (Etalonnage, test1, test2 après rechargement) → AUCUN message, pas même l'événement `load`. La page ne s'exécute pas, ou se fige avant.
2. ✅ Banc sans affichage (`scratchpad/banc-gris.mjs` : vrai HTML + `dist/webview.js` dans Chrome, faux hôte qui envoie `loadProject`) : Etalonnage et test1 se chargent sans figer. Le défaut tient à ce que VS Code ajoute (état mémorisé, réglages, autres messages), pas au seul schéma.
3. ✅ Repères ajoutés : côté page « début du script », DOMContentLoaded, load, battement chaque seconde (20 fois, avec l'écart), messages reçus, longues tâches > 150 ms ; côté hôte, les 40 premiers messages dans chaque sens et le vidage de la file d'attente.
4. ℹ️ 06/11 : plus reproductible. VS Code a redémarré (la fenêtre fautive tournait depuis le 04/11) ; Etalonnage, test1 et test2 s'ouvrent normalement. Cause probable : affichage des webviews dégradé dans la vieille fenêtre. Si le gris revient : lire les repères de la page dans le canal « Kablix — trace focus ».
5. ⏳ Traces 292-294 GARDÉES quelques jours (décision de Frank, 06/11), puis à retirer : `trace(`, `trace-focus.ts`, `TRACE_DOM_SCRIPT`, `__kablixApi`, cas `traceDom`, compteurs `traceRecus`/`traceEnvoyes`.
6. ✅ (v296) `revealPendingCodeFile` : ne pas montrer le code quand Kablix est dans la colonne du code (voir aussi `lockSimulatorGroup`).
7. ✅ (v296) Filet de 20 s de `post()` : un onglet `.projix` restauré mais caché ne charge sa page qu'une fois affiché ; le filet déclare la page prête trop tôt. Attendre « ready » tant que le panneau n'a jamais été visible.

---

# v2026.11.1.293 — trace de la page (.projix gris)

1. ✅ Trace 292 lue (`output_logging_20261105T113400`) : quand c'est gris, l'onglet est actif ET visible pour VS Code, rien ne le recouvre. Gris de la capture mesuré : `rgb(128,128,128)` uniforme, opaque — absent des styles de Kablix.
2. ✅ « Recharger les webviews » laisse le gris : ce n'est pas un calque perdu, la page Kablix elle-même affiche ce gris.
3. ℹ️ Repéré au passage (+163,66 s) : .projix rouvert dans la colonne du code → `revealPendingCodeFile` y montre le code par-dessus, puis le remet devant 60 ms après ; `lockSimulatorGroup` verrouille alors la colonne du code. Garde de la 291 à étendre à ce chemin.
4. ✅ Outils de développement de la webview inutilisables (« active-frame » = panneau Claude). Script autonome `TRACE_DOM_SCRIPT` dans [webview-html.ts](src/webview-html.ts), avant `webview.js` : erreurs de la page, élément sous 3 points, zoom, palette, nombre de composants, à 1,5 s, 5 s, et à chaque changement de visibilité ou de focus → message `traceDom` → canal « Kablix — trace focus ». L'API VS Code est prise une fois par ce script, `sim.mts` la reprend par `window.__kablixApi`.
5. ⬜ Frank reproduit ; corriger d'après la trace.
6. ⬜ Retirer les traces 292 et 293 (`trace(`, `trace-focus.ts`, `TRACE_DOM_SCRIPT`, `__kablixApi`, cas `traceDom`).

---

# v2026.11.1.292 — trace temporaire du focus (.projix gris)

1. ✅ Retour de Frank sur la 291 : « la fenêtre s'est affichée puis est redevenue grise ». Le garde de la 291 ne couvre que `revealCodeOnActivate` ; la cause n'est pas tranchée.
2. ✅ [trace-focus.ts](src/trace-focus.ts) : canal de sortie « Kablix — trace focus ». Heure, état de l'onglet .projix, étapes de la disposition, `revealSource`, photo des groupes à chaque changement d'onglet ou de groupe. Branchée dans [extension.ts](src/extension.ts), [projix-editor.ts](src/projix-editor.ts), [panel.ts](src/panel.ts).
3. ⬜ Frank reproduit, copie le canal ; corriger d'après la trace.
4. ⬜ Retirer la trace (tout appel `trace(`, le fichier, l'appel dans `activate`).

---

# v2026.11.1.291 — .projix gris quand son programme est dans le même panneau

1. ✅ Retour de Frank (`Etalonnage pattes.projix`, programme `extrema.py`) : clic sur l'onglet du .projix → il prend le focus et le perd aussitôt, panneau gris ; `extrema.py` impossible à fermer ; glissé dans un autre panneau, tout marche.
2. ✅ Cause : `revealCodeOnActivate` ramène le programme dans `codeColumn`, qui était la colonne du .projix lui-même. Le programme recouvrait le simulateur ; fermé, le .projix redevenait actif et le rouvrait.
3. ✅ Correction : rien n'est ramené quand `panel.viewColumn === codeColumn` ([panel.ts](src/panel.ts)). Contrôle ajouté à [verify-layout.mjs](scripts/verify-layout.mjs) (77 verts).
4. ⏳ Essai par Frank sur son projet.

---

# v2026.11.1.290 — copie en image : patte, fils, curseurs, sélection en simulation

1. ✅ Retour de Frank (`testkablix/Patte-pico-sans 16servo.projix`) : rectangle autour de tout ce qui se voit → copie sans la patte ni les fils ; curseurs de l'oscillo absents même avec Ctrl+A ; aucune sélection possible en simulation, donc pas de copie avec les courbes.
2. ✅ Cause 1 : `partsInRect` exigeait d'englober `.part__body` ; la feuille SVG de la patte dépasse largement la patte dessinée. Il mesure maintenant le dessin (`drawExtent`, le cadre de sélection, rotation comprise). Fils : copiés quand leurs deux bouts sont sélectionnés, ils reviennent avec la patte ([editor.mts](src/webview/diagram/editor.mts)).
3. ✅ Cause 2 : curseurs T/V et coche marqués `data-no-export`. Nouvel attribut `data-export-shown` : exporté s'il est affiché, retiré s'il est masqué (`stripEditorMarkup`). Traits de prise transparents toujours retirés (noirs dans Inkscape) ([oscillo-element.mts](src/webview/composants/oscillo-element.mts)).
4. ✅ Simulation : rectangle (clic gauche sur le fond) et Ctrl+A permis. `markSimSelection()` : pas de sélection unique, classe `canvas--sim-select` qui rend le cadre visible ([styles.css](media/styles.css)) ; inspecteur réduit à un résumé sans bouton. Suppr et déplacements restent bloqués.
5. ✅ Banc [verify-copie-selection.mjs](scripts/verify-copie-selection.mjs) (`verify:copie-selection`, dans `verify:all:serie`) sur le vrai projet : 18 contrôles. Contre-épreuve sur l'ancien code : 11 échecs. `verify:souris` : rectangle en simulation à vraie souris (62 contrôles), contre-épreuve 2 échecs. `verify:oscillo` adapté.
6. ✅ FR : chaîne de l'inspecteur dans `i18n.mts`, [USAGE.md](docs/fr/USAGE.md) (raccourcis, copie avec les courbes), CHANGELOG.
7. ⏳ ES/ZH de la chaîne de l'inspecteur, EN de USAGE : avant publication.
8. ℹ️ Le `clip-path` de l'écran reste retiré à l'export (plantage Inkscape), sans effet visible : la courbe est déjà bornée par calcul (`y()` de `redraw` ramène chaque point dans l'écran) et les curseurs à ±5 div. Seule la demi-épaisseur du trait (0,6 px) peut mordre le bord. Contrôle « écrêtage » de `verify:oscillo` (100 V à 1 V/div).
9. ✅ Essai F5 par Frank.

---

# v2026.11.1.289 — oscillo : courbe qui clignote sous 1 ms/div

1. ✅ Retour de Frank : `testkablix/Patte-pico-sans 16servo.projix` (sonde sur coxa.PWM, servo 50 Hz, 1 ms/div, déclenchement automatique) — la courbe clignote sous 1 ms/div, défaut antérieur au lot 288.
2. ✅ Cause : la mi-hauteur automatique se prenait sur la seule largeur d'écran (10 ms). Une image sur deux, aucune impulsion dedans → niveau 0 V → aucun front trouvé → retour au défilement. Correction : `envelope()` sur au moins 1 s ([oscillo-element.mts](src/webview/composants/oscillo-element.mts)).
3. ✅ `redraw()` : relevés après la fenêtre déclenchée ignorés (ils s'entassaient en barre dans la dernière colonne), palier tenu jusqu'au bord droit ; palier d'avant la fenêtre posé en colonne 0 ; colonnes qui ne font que prolonger le palier sautées (tracé identique d'une image à l'autre).
4. ✅ [verify-oscillo.mjs](scripts/verify-oscillo.mjs) : servo 50 Hz image par image comme sim.mts — trace immobile sur 50 images, une seule impulsion (2 sauts), départ au bord gauche. Contre-épreuve sur l'ancien code : 3 échecs (21 tracés différents). 107 contrôles verts.
5. ⏳ Essai F5 par Frank sur le projet servo.

---

# v2026.11.1.288 — oscillo : nouveau dessin, curseurs de mesure T et V

1. ✅ Demande de Frank : oscillo retouché dans [Composants2D.svg](Composants2D.svg) (écran, boutons), cases « Curseurs » T et V ; cochées, deux lignes pointillées de part et d'autre du centre à un carreau d'écart, flèche double et écart en temps / tension ; le tout recalé sur le nouvel écran et suivant les déplacements.
2. ✅ Réextraction : `node scripts/_extract-composants.mjs oscillo` → [oscillo.svg](src/webview/composants/externe/oscillo.svg) 230×300, prises +@50,280 GND@70,280.
3. ✅ [oscillo-element.mts](src/webview/composants/oscillo-element.mts) recalé au rendu Chrome : grille 20 px pile (cadre 14,75/14,25, 199,5 px ; zéro 114,75/114,25), 200 colonnes, aiguilles `path2143`/`path2157`, pivot local commun (655,09 ; 251,08), zones des boutons r = 15, bouton de sens déplacé.
4. ✅ Curseurs : attributs `cursort`/`cursorv` (« 1 » = cochée) et `cursortpos`/`cursorvpos` (carreaux depuis le centre, défaut `-0.5,0.5`). Coche dessinée par-dessus la case, zone de clic case + lettre, lignes glissables (simulation seulement, bornées à l'écran), T orange `#e66100`, V violet `#9c27b0`. Flèche T en haut de l'écran, flèche V au bord droit ; étiquette `ΔT = …` / `ΔV = …` sur fond clair. Les lignes gardent leur place au changement de calibre, l'écart lu suit. Ids de la planche lus tels quels (`oscille-cac-T`, `oscillo-cac-v`).
5. ✅ [catalog.mts](src/webview/diagram/catalog.mts) : 4 attributs par défaut ; [sim.mts](src/webview/sim.mts) : enregistrés via `scope-scale`.
6. ✅ Banc `verify:oscillo` : géométrie recalée + 16 contrôles curseurs (105 au total, verts). `verify:diagram`, `components`, `multimetre`, `gbf`, `docs`, `export`, `proprietes`, `layout` verts. Schémas de test inchangés (pas de chevauchement avec la nouvelle taille).
7. ✅ FR : [oscillo.md](docs/fr/composants/oscillo.md) (section curseurs, propriétés ; au passage, la suite 1-2-5 du s/Div corrigée), illustration recapturée, CHANGELOG.
8. ℹ️ Cartouche : le dessin écrit « Hor » en 1re ligne, le code garde l'ordre Vert / Hor / Dec (celui des tests).
9. ⏳ EN/ES/ZH de la fiche d'aide : avant publication.
10. ⏳ Essai F5 par Frank.

---

# v2026.11.1.287 — oscillo : flèche de position horizontale du déclenchement

1. ✅ Demande de Frank : flèche au bord bas de l'écran, même triangle que le curseur de tension, pointe en haut, déborde sur les arrondis mais jamais hors de l'écran. [oscillo-element.mts](src/webview/composants/oscillo-element.mts) : attribut `triggerpos` (fraction de largeur, 0 = bord gauche = comportement d'avant), glissé à la souris en simulation seulement, `windowStart` recule l'écran de `triggerpos × largeur` et exige que la fin de l'écran (après la flèche) soit arrivée.
2. ✅ [catalog.mts](src/webview/diagram/catalog.mts) : `triggerpos: '0'` ; [sim.mts](src/webview/sim.mts) : enregistré dans le schéma via `scope-scale`.
3. ✅ Banc `verify:oscillo` : 9 contrôles de plus (88 au total, verts) — flèche hors export, inerte en édition, 5 % / 15 % décalent la trace du créneau comme attendu, butées aux deux bords, renvoi à l'hôte. Contre-épreuve sur l'ancien élément : échec.
4. ✅ FR : [oscillo.md](docs/fr/composants/oscillo.md), CHANGELOG.
5. ⏳ EN/ES/ZH de la fiche d'aide : avant publication.
6. ⏳ Essai F5 par Frank.

---

# v2026.11.1.286 — 2026.11.1 en ligne

1. ✅ Publication confirmée par Frank le 4 novembre 2026. CHANGELOG : `## 2026.11.2 (prochaine publication)` ouverte. CLAUDE.md : état des versions à jour.

---

# v2026.11.1.285 — préparation de la publication 2026.11.1

1. ✅ **Numéro** : même mois (novembre) → `2026.11.1`. `package.json` et `package-lock.json` en `2026.11.1`, `buildNumber` 285, CLAUDE.md à jour.
2. ✅ **CHANGELOG daté du 4 novembre 2026**, contenu inchangé (déjà rangé par thème).
3. ✅ **Lot de traduction ES/ZH** : 12 chaînes de l'extension (`bundle.l10n.es/zh-cn.json` : bouton « Installer la bibliothèque » et ses messages, échec de lecture des infos de débogage). Aucune doc ni README touché depuis la 2026.11.0 : rien à reporter en EN/ES/ZH.
4. ✅ **Reste à Frank** : publier (`npm run publier`). Après la mise en ligne : ouvrir `## 2026.11.2 (prochaine publication)` dans le CHANGELOG.

---

# v2026.11.0.284 — points d'arrêt Arduino morts sur un poste saturé

1. ✅ Signalé par Frank (03/11, autre poste, jamais chez lui) : aucun point d'arrêt ne s'arrête. Cause : `avr-objdump` échoue sur un poste saturé, `extractAvrDebug` rend un programme sans infos de débogage, `AvrEngine.setBreakpoints` vide alors la liste sans rien dire. Et le cache disque de compilation RANGEAIT ce programme : défaut permanent tant que le croquis ne change pas, propre à la machine.
2. ✅ [compiler.ts](src/compiler.ts) : `debugNote` (`absent` / `failed`) dans le programme AVR ; second essai d'`avr-objdump` après 500 ms ; résultat `failed` jamais mis en cache ; `CACHE_FORMAT` 3 (écarte les entrées déjà empoisonnées).
3. ✅ [panel.ts](src/panel.ts) : avertissement si la lecture a échoué (au lieu de « avr-objdump introuvable », faux) ; pas de mémo `lastCompiled`, le ▶ suivant recompile ; « pas d'infos de débogage dans ce programme » pour un `.hex` direct.
4. ✅ Banc [verify-debug-objdump.mjs](scripts/verify-debug-objdump.mjs) (`verify:debug-objdump`, dans `verify:all:serie`) : faux `avr-objdump.cmd` qui échoue, puis vrai outil dans le même cache. 11 contrôles ; contre-épreuve `--ancien` : 7 échecs (« les infos de débogage reviennent » compris, le défaut de Frank). `verify:compiler` : motif du parallélisme assoupli.
5. ✅ FR : 2 chaînes dans `bundle.l10n.fr.json`, CHANGELOG.
6. ✅ ES/ZH : faits à la préparation de la 2026.11.1.

---

# v2026.11.0.283 — bibliothèque Arduino manquante : bouton « Installer la bibliothèque »

1. ✅ Signalé par Frank : « Servo.h introuvable » sur certains postes d'élèves, même après réinstallation de la carte. Cause : Servo n'est pas dans le cœur `arduino:avr` ; Arduino IDE 2 l'installe au premier lancement, par utilisateur. Un poste où l'IDE n'a jamais tourné sous ce compte (ou un profil réinitialisé) ne l'a pas.
2. ✅ [arduinoLibs.ts](src/arduinoLibs.ts) : en-tête manquant relevé dans la sortie de gcc, recherche dans l'index Arduino (`lib search`, index mis à jour s'il est vide), classement (nom exact ou correspondance connue DHT/GFX/U8g2…, AVR seulement, officielle Arduino d'abord), installation par `lib install` avec le même arduino-cli que la compilation.
3. ✅ [panel.ts](src/panel.ts) : sur l'erreur de compilation d'un `.ino`, bouton « Installer la bibliothèque ». Candidat évident installé directement, sinon liste à choisir ; puis nouvelle compilation.
4. ✅ Banc `verify:arduinolibs` (22 contrôles, vraie recherche dans l'index comprise : Servo, Adafruit NeoPixel, LiquidCrystal I2C, DHT sensor library).
5. ✅ FR : 10 chaînes dans `bundle.l10n.fr.json`, CHANGELOG.
6. ✅ ES/ZH : faits à la préparation de la 2026.11.1.

---

# v2026.11.0.282 — 2026.11.0 en ligne

1. ✅ Publication confirmée par Frank le 2 novembre 2026. CHANGELOG : `## 2026.11.1 (prochaine publication)` ouverte. CLAUDE.md : état des versions à jour.

---

# v2026.11.0.281 — préparation de la publication 2026.11.0

1. ✅ **Numéro** : publication le 2 novembre, mois changé → `2026.11.0` (la `2026.10.4` prévue n'existe pas). `package.json` et `package-lock.json` en `2026.11.0`, `buildNumber` 281, CLAUDE.md à jour.
2. ✅ **CHANGELOG daté du 2 novembre 2026**, contenu inchangé (déjà rangé par thème).
3. ✅ **Lot de traduction ES/ZH** : 25 chaînes de l'extension (`bundle.l10n.es/zh-cn.json` : envoi et arrêt sur la Pico, fichiers web, console Pico, même firmware sur la carte réelle ; clé « Update the Pico firmware » renommée « … (simulation) »), 6 clés du manifeste (`package.nls.es/zh-cn.json` : 2 commandes Arrêter, firmware simulation/carte réelle, réglage `hidePythonRunButton`, description de `checkFirmwareUpdatesOnStartup`), note « Wire the servos » (`i18n-es.mts`, `i18n-zh.mts`). `verify:i18n` vert (17/17).
4. ✅ **Docs EN/ES/ZH** ([USAGE](docs/en/USAGE.md)) : menu hamburger (firmware simulation / carte réelle), bouton REPL, paragraphe « même firmware sur la carte réelle », console Pico = terminal de la carte, entrée du moniteur série. `verify:docs` vert.
5. ✅ **README EN/ES/ZH** : retouches de Frank reportées (« vérification automatique du code par rapport au montage », ligne « actionneurs animés »).
6. ✅ **Reste à Frank** : publier (`npm run publier`). Après la mise en ligne : ouvrir `## 2026.11.1 (prochaine publication)` dans le CHANGELOG.

---

# v2026.10.3.280 — même firmware sur la carte réelle

1. ✅ Demande de Frank : menu « Mettre à jour le firmware du Pico » renommé « … (en simulation) » ; nouvelle entrée juste dessous « Mettre le même firmware sur la carte réelle » (commande `kablix.flashPicoFirmware`).
2. ✅ [firmware.ts](src/firmware.ts) : `firmwareForRealBoard` = même résolution que la simulation (`resolveMicropythonFirmware`), variante d'après la carte du dessin (`SimulatorPanel.board`), demandée si dessin Arduino ou aucun atelier ; variante relue dans le nom du fichier (repli de la simulation).
3. ✅ [picoUploader.ts](src/picoUploader.ts) : `flashFirmware` — fenêtre modale dans tous les cas : lecteur BOOTSEL nommé (`INFO_UF2.TXT`), ou port série nommé puis `machine.bootloader()` et attente du lecteur (15 s), ou « Aucune carte » + Réessayer. Puce du lecteur (`Board-ID`) comparée à celle du firmware. Console et MicroPico libérés avant, MicroPico reconnecté 3 s après.
4. ✅ [pico-upload.py](scripts/pico-upload.py) : option `--bootloader`.
5. ✅ FR : menu, palette, messages, [USAGE.md](docs/fr/USAGE.md), CHANGELOG.
6. ⏳ EN/ES/ZH (clé de menu renommée, ES/ZH retombent sur l'anglais) : avant publication.
7. ✅ Essai sur vraie carte par Frank (port série → BOOTSEL → copie ; carte déjà en BOOTSEL ; carte absente ; Pico 2 avec firmware Pico).

---

# v2026.10.3.279 — bannière Pico lisible en thème clair
1. ✅ Retour de Frank : le cyan de la bannière est invisible en thème clair. `.ansi-36` prend la couleur des liens du thème (`--vscode-textLink-foreground`) au lieu de `--vscode-terminal-ansiCyan` ([styles.css](media/styles.css)).
2. ⏳ Essai F5 par Frank (thèmes clair et sombre).

---

# v2026.10.3.278 — console Pico : bannière en couleur, `>>>` à chaque lancement, plus de ligne d'envoi
1. ✅ Demande de Frank : compléter l'analogie avec la vraie carte — bannière du REPL en couleur (sans la ligne `help()`), saut de ligne et `>>>` à chaque lancement ; supprimer la ligne « Envoyer au microcontrôleur » pour les Pico.
2. ✅ [serialbuffer.mts](src/webview/serialbuffer.mts) : couleurs ANSI SGR (30-37, 90-97, 0/39) rendues en `<span class="ansi-NN">` (`runs` = début de chaque couleur). Sans couleur, DOM inchangé (un nœud texte) ; avec couleur, l'ajout du delta va dans le dernier nœud, réécriture seulement au changement de couleur, backspace ou troncature. Classes `.ansi-NN` dans [styles.css](media/styles.css), palette du terminal VS Code.
3. ✅ [pico.mts](src/webview/engines/pico.mts) : bannière lue au premier passage en raw REPL (Ctrl-B avant Ctrl-A tant qu'elle est inconnue), réémise en cyan + `>>> ` + saut de ligne à l'entrée en `stdout` (pas pendant un rejeu silencieux). REPL interactif : `emitRepl` colore la bannière et masque « Type "help()"… » (début de ligne retenu tant qu'il peut l'être). Bouton REPL : Ctrl-B au lieu de CR LF, la bannière s'affiche.
4. ✅ Défaut de la v277 trouvé par le banc : le « > » du raw REPL arrivait dans le même paquet que la fin du programme, `swallowRawPrompt` coupait alors au premier « > » du paquet suivant — celui de `>>>` — et avalait la bannière. `onCdcData` traite désormais caractère par caractère.
5. ✅ [sim.mts](src/webview/sim.mts) : toute Pico passe la console en terminal (`setReplMode(isPicoBoard(board), isRepl)`), ligne d'envoi masquée pour les Pico, même à l'arrêt (`setReplMode`, `updateSerialTitle`).
6. ✅ Bancs : [verify-serial.mjs](scripts/verify-serial.mjs) +4 contrôles couleur ; [verify-pico-console.mjs](scripts/verify-pico-console.mjs) +2 (bannière colorée puis `>>>` avant la sortie ; bannière de fin sans `help()`), 7/7 rp2040 et rp2350.
7. ✅ Doc FR ([USAGE.md](docs/fr/USAGE.md)), CHANGELOG.
8. ⏳ Doc EN/ES/ZH : avant publication.
9. ⏳ Essai F5 par Frank (couleur dans les thèmes clair/sombre).

---

# v2026.10.3.277 — console Pico simulée = terminal de la vraie carte (option A)
1. ✅ Demande de Frank : la console simulée se comportait autrement que la carte réelle (moniteur ligne à ligne pendant le programme, vrai REPL seulement sans script). Option A retenue parmi trois (B : séparer USB/UART0 ; C : vrai `main.py` + redémarrage).
2. ✅ [sim.mts](src/webview/sim.mts) : `setReplMode(isRepl || isPython, isRepl)` — tout lancement MicroPython passe la console en terminal brut (frappes octet par octet, écho par le firmware, Ctrl-C). Le focus n'est pris que par le bouton REPL, un programme laisse le clavier en place.
3. ✅ [pico.mts](src/webview/engines/pico.mts) : `inputHeld` + `pendingInput` — frappes retenues tant que le moteur tient le CDC (démarrage avec script, injection raw REPL, bascule instrumentée, rejeu silencieux, pause du débogueur où `__kx` avalerait tout), rendues par `flushPendingInput()` (entrée en `stdout`, fin de rejeu, fin du programme, reprise). En `stdout`, `\x05 \x06 \x07 \x10 \x1b` tapés au clavier sont écartés (canal du débogueur et du pont réseau).
4. ✅ Invite « > » du raw REPL avalée à la fin du programme (`swallowRawPrompt`), elle s'affichait avant la bannière.
5. ✅ Banc [verify-pico-console.mjs](scripts/verify-pico-console.mjs) (`verify:pico-console`, ajouté à `verify:all:serie`) : vrai firmware 1.29.0, « abc⏎ » tapé au démarrage lu par `input()`, Ctrl-C → KeyboardInterrupt + `>>>` sans « > », `print(6*7)` → 42. 5/5 sur rp2040 et rp2350. **Contre-épreuve** (`git stash` du moteur) : rouge, `input()` n'a jamais reçu la frappe.
6. ✅ Doc FR ([USAGE.md](docs/fr/USAGE.md)) : console Pico, entrée du moniteur (l'ancienne phrase « USB-CDC **et** UART0 » était fausse : le code n'alimente que le CDC quand il existe), bouton REPL.
7. ⏳ `docs/en`, `docs/es`, `docs/zh` USAGE : mêmes trois passages (avant publication).
8. ⏳ Essai F5 par Frank : taper dans la console pendant un programme, Ctrl-C, `input()`. Le geste clavier réel dans la webview n'est pas couvert par un banc CDP.

---

# v2026.10.3.276 — bouton ■ : le terminal Pico rend le port et se ferme
1. ✅ Demande de Frank : quitter le programme réel (■) doit rendre la connexion et fermer le REPL. Avant : Ctrl-C relayé, mais relais et terminal restaient, port tenu.
2. ✅ [picoConsole.ts](src/picoConsole.ts) `stopAndClose()` : Ctrl-C ×3 puis fin de stdin — le relais (`monitor` de pico-upload.py) vide la réponse de la carte et ferme le port lui-même ; 3 s sans sortie → kill. Puis terminal fermé.
3. ✅ [picoUploader.ts](src/picoUploader.ts) : `microPicoHeld` retient que MicroPico tenait le port avant l'envoi (cumulé sur les envois successifs) ; le bouton ■ le reconnecte. Échec d'envoi : reconnexion aussi si le drapeau était posé. Message d'après-envoi et sa version FR mis à jour.
4. ✅ Banc verify-picoupload 20/20 (le contrôle « Ctrl-C relayé » joue déjà Ctrl-C + fin de stdin). typecheck et construction OK.
5. ⏳ Message modifié en ES/ZH (avant publication).
6. ⏳ Essai sur vraie carte, MicroPico connecté avant l'envoi.

---

# v2026.10.3.275 — robot araignée : coxa enfin violette, cases à cocher colorées
1. ✅ Cause, mesurée en Chrome headless (vrai éditeur + styles.css) : [editor.mts](src/webview/diagram/editor.mts) `appendPropControl` balayait `host.querySelectorAll('input')` — `host` est TOUTE la section repliable. Chaque champ recevait donc `tint--coxa` ET `tint--patella`, et la règle patella (déclarée après) gagnait : tout vert.
2. ✅ Teinte posée seulement sur les éléments qui suivent le libellé de la propriété. Résultat relevé : violet/vert alternés sur les 8 canaux et les 8 angles à 0°.
3. ✅ Cases « Inverser » : classe de teinte aussi ; [styles.css](media/styles.css) : case dessinée (`appearance: none`), carré plein violet/vert, coche blanche en SVG data: quand cochée.
4. ⏳ Coup d'œil de Frank dans VS Code (thème clair et sombre).

---

# v2026.10.3.274 — terminal « Pico » : les print de la vraie carte s'affichent
1. ✅ Cause : depuis la v.273, après l'envoi, personne ne lit le port série (MicroPico reste déconnecté). MicroPython n'écrit sur l'USB que si l'hôte tient le port : les `print` partaient dans le vide.
2. ✅ [pico-upload.py](scripts/pico-upload.py) `--monitor` : après l'envoi, redémarrage LOGICIEL (Ctrl-B, attente `>>>`, Ctrl-D) au lieu de `machine.reset` — l'USB ne tombe pas, aucun `print` du démarrage perdu. Ligne `DONE:` puis relais brut carte → stdout, stdin → carte. Carte débranchée/réinitialisée : réouverture du port (`STATUS: waiting/open` sur stderr). Fin de stdin = fin du relais. Sans `--monitor`, comportement inchangé (machine.reset).
3. ✅ [picoConsole.ts](src/picoConsole.ts) : terminal `Pico (COMx)` (Pseudoterminal), réutilisé d'un envoi à l'autre, montré sans prendre le focus ; saisie relayée (REPL utilisable). Fermer le terminal tue le relais et libère le port.
4. ✅ [picoUploader.ts](src/picoUploader.ts) : envoi par `spawn` (`python -u`), promesse résolue sur `DONE:`, processus passé au terminal. Nouvel envoi : relais précédent arrêté d'abord. Bouton ■ : si le relais tourne, Ctrl-C ×3 passe par lui (carte au `>>>` sous les yeux).
5. ✅ [verify-picoupload.mjs](scripts/verify-picoupload.mjs) : faux Pico avec bannière Ctrl-B et redémarrage logiciel ; 3 contrôles (pas de machine.reset, sortie de main.py après DONE, Ctrl-C relayé). 20/20. FR ajouté (6 chaînes).
6. ⏳ Chaînes ES/ZH (avant publication).
7. ⏳ Essai sur vraie carte (accents, débranchement à chaud, MicroPico connecté avant l'envoi).

---

# v2026.10.3.273 — MicroPico : plus de reconnexion après envoi, notification qui se ferme
1. ✅ Essai sur vraie carte de la v.272 : envoi OK, mais (a) la reconnexion de MicroPico arrêtait le programme envoyé, (b) la notification « Envoi en cours » ne se fermait plus (`await micropico.connect` dans la progression).
2. ✅ Cause (a), lue dans MicroPico 4.6.1 : à la connexion (`boardOnOpen`), il ouvre son terminal et prend le REPL. [picoUploader.ts](src/picoUploader.ts) : `withMicroPicoReleased` remplacée par `releaseMicroPico()` (rend « était connecté ») + `reconnectMicroPico()` lancée sans attente (erreur au journal). Après un envoi réussi : pas de reconnexion, message dédié (« reconnecter depuis sa barre d'état », FR ajouté). Après un échec d'envoi ou un arrêt : reconnexion sans attente.
3. ℹ️ Reconnexion à la main possible : après le `closeSerialPort`, son `boardOnExit` appelle `setupAutoConnect`, qui remet `intentionalDisconnect` à faux. Le bouton `toggleConnect` de sa barre d'état fonctionne donc.
4. ⏳ Message dédié en ES/ZH (avant publication).
5. ⏳ Nouvel essai sur vraie carte.

---

# v2026.10.3.272 — envoi compatible MicroPico (port COM occupé)
1. ✅ [picoUploader.ts](src/picoUploader.ts) `withMicroPicoReleased` autour de l'envoi et de l'arrêt : si `paulober.pico-w-go` est actif, `micropico.disconnect` puis 300 ms, et `micropico.connect` dans le `finally` seulement s'il était connecté. Détection lue dans son code (4.6.1) : son `disconnect` revient tout de suite si le port est fermé, attend 1,5 s sinon → durée ≥ 1 s = était connecté. Son drapeau `intentionalDisconnect` suspend l'autoconnexion jusqu'au `connect`.
2. ℹ️ Pas de proposition `"micropico.autoConnect": false` : inutile avec la déconnexion temporaire.
3. ⏳ Essai sur vraie carte avec MicroPico connecté.

---

# v2026.10.3.271 — boutons Pico réservés aux projets MicroPython, bouton ■ Arrêter
1. ✅ [micropythonProject.ts](src/micropythonProject.ts) : un `.py` est MicroPython ssi un `.micropico` au contenu `{"info": "This file is just used to identify a project folder."}` est dans son dossier ou un parent (sans dépasser le dossier de travail). Contexte `kablix.micropythonFiles` (liste d'URI des éditeurs visibles, `resource in …` dans les `when`), recalculé sur changement d'onglets et sur création/modification/suppression d'un `.micropico`. Activation `workspaceContains:**/.micropico`.
2. ✅ Boutons Envoyer (existants) et ■ Arrêter (`kablix.stopPico` / `kablix.stopPicoOffline`, icônes `media/stop.svg` / `stop-inactive.svg`, carré #001784 / #010101 comme la flèche) conditionnés au contexte. Arrêt : `pico-upload.py --stop` (3 Ctrl-C, attente du `>>>`), sans redémarrage.
3. ✅ Triangle « Exécuter le fichier Python » masqué : seul levier possible, `setContext('shellExecutionSupported', false)` tant que l'onglet actif est MicroPython. Effet de bord lu dans le code de VS Code : tâches `tasks.json` ignorées pendant ce temps. Réglage `kablix.hidePythonRunButton` (vrai par défaut).
4. ✅ [verify-picoupload.mjs](scripts/verify-picoupload.mjs) : 2 contrôles d'arrêt (carte qui répond, port muet). 17/17.
5. ⏳ Traductions ES/ZH des 2 commandes, du réglage et des 2 messages (avant publication).
6. ⏳ Essai sur vraie carte : aucune Pico branchée pendant le lot.

---

# v2026.10.3.270 — poignée « ⋯ » dans la barre horizontale
1. ✅ `.vsplit` sortie de l'en-tête : premier enfant de la section ([webview-html.ts](src/webview-html.ts)), en absolu `top: -4px; height: 4px` = la barre du gap elle-même, « ⋯ » centré qui déborde sans l'agrandir, préhension ±4 px (`::after`). Survol/glissement : fond plein sash/focusBorder. Les `::before` de section de la v.269 sont retirés.
2. ✅ Banc [verify-souris.mjs](scripts/verify-souris.mjs) §13 : maquette à la nouvelle structure, contrôles « barre de 4 px collée au-dessus de la section » et « toute la largeur ». 60/60. Contre-épreuve avec l'ancien CSS : 1 échec (barre de 10 px dans l'en-tête).
3. ✅ Capture de contrôle (console en glissement, traceur au repos).

---

# v2026.10.3.269 — barre horizontale colorée au survol, icône du moniteur série
1. ✅ **Poignée « ⋯ »** (console, traceur) : au survol (300 ms) et pendant le glissement (`is-dragging` posée par [poignee-hauteur.mts](src/webview/poignee-hauteur.mts)), barre de 4 px pleine dans le gap au-dessus de la section (`.serial::before` / `.plotter::before`, `:has(.vsplit:hover)`), même couleur sash/focusBorder. `.plotter` perd sa marge haute de 0,4 rem pour que la barre tombe dans le gap.
2. ✅ **Icône `serialMonitor.svg`** devant « Moniteur série », hors de `#serial-title` (réécrit par `textContent` dans sim.mts).
3. ✅ Capture de contrôle (barre colorée, icônes), `typecheck`, `verify:souris`.

---

# v2026.10.3.268 — barres de redimensionnement colorées au survol, comme VS Code
1. ✅ `.splitter` au survol (après 300 ms, comme `workbench.sash.hoverDelay`) et pendant le glissement (classe `is-dragging` posée par `setupSplitter`, [sim.mts](src/webview/sim.mts)) : fond plein `--vscode-sash-hoverBorder`, repli `--vscode-focusBorder` (le thème Modern ne définit souvent que ce dernier). Pas sur une gouttière repliée.
2. ✅ Poignée « ⋯ » de la console/du traceur : seuls les points prennent cette couleur (toute la place libre de l'en-tête ferait un pavé).
3. ✅ Capture de contrôle (gouttière en glissement), `typecheck`, `verify:souris`.
4. ℹ️ Couleur exacte non vue dans le vrai VS Code (thèmes Dark Modern / Dark+).

---

# v2026.10.3.267 — gouttières latérales à 4 px
1. ✅ `.splitter` 8 px → 4 px (Frank : deux fois 4 px entre le canvas et les panneaux, une seule suffit). Le glyphe « ⋮ » déborde (`overflow: visible`) au lieu d'être rogné ; vérifié en capture.

---

# v2026.10.3.266 — marges réduites, poignées « ⋮ » latérales
1. ✅ **Marges** ([styles.css](media/styles.css), `.stage`) : 1 rem / 0,5 rem → 4 px partout autour des zones, et 4 px entre l'atelier et la console (0,3 rem avant). Les gouttières `.splitter` gardent 8 px (elles portent les points).
2. ✅ **Poignées « ⋮ »** : `.splitter::after` = U+22EE centré, même couleur et même survol que le « ⋯ » de la console. Masquées quand le panneau est replié (`.splitter--folded`, plus redimensionnable).
3. ✅ Rendu vérifié en capture (maquette avec le vrai CSS, Chrome headless). `verify:souris` 60/60.
4. ℹ️ Pas vu dans le vrai VS Code.

---

# v2026.10.3.265 — système de fichiers en simulation (puce flash SPI émulée), Pico 2 : ADR aligné et soft reset
1. ✅ **Cause** : ni rp2040js ni rp2350js n'émulent la puce flash derrière le contrôleur QSPI. `flash_range_erase`/`flash_range_program` du bootrom envoyaient leurs octets dans le vide : `rp2.Flash()` perdait ses écritures, `VfsLfs2.mkfs` → ENOSPC, MicroPython démarrait sans FS (`open(..., 'w')` → ENODEV, `statvfs` à zéro).
2. ✅ **[flash-spi.mts](src/webview/engines/flash-spi.mts)** : puce W25Q (`PuceFlashSpi`) — 01/02/03/04/05/06/0B/15/20/31/35/4B/52/60/90/9F/AB/C7/D8, programmation NOR (`&=`, rebouclage dans la page), effacements au relâchement de CS, WEL qui retombe. Même tableau que la fenêtre XIP : relu aussitôt, survit au soft reset. JEDEC EF4015 (RP2040) / EF4016 (RP2350).
3. ✅ **RP2040** : SSI habillé (DR0, RXFLR, TXFLR, SR, SSIENR) + IO_QSPI (0x40018000) en banc de registres : CS par SS_CTRL.OUTOVER ; SD1_CTRL.INOVER à 0, sinon `flash_was_aborted()` faisait tout abandonner.
4. ✅ **RP2350** : QMI en mode direct (CSR/TX/RX, ASSERT_CS0N, DWIDTH octet faible d'abord, NOPUSH) ; mots TX en attente jusqu'à l'affirmation de CS (le bootrom remplit avant). IO_QSPI à 0x40030000 : CTRL à 0, STATUS à 0xFFFFFFFF (sinon « BOOTSEL enfoncé », démarrage figé). Analyse au désassemblage du bootrom A2.
5. ✅ **Correctif rp2350js 09** ([09-adr-pc-aligne.patch](patches/rp2350js/09-adr-pc-aligne.patch)) : `ADDW/SUBW` avec Rn=PC (ADR) prenaient PC brut au lieu de Align(PC,4). Une table de `switch` (`addw ip, pc, #8` à une adresse ≡ 2 mod 4) lisait sa cible à cheval sur deux entrées : `open(..., 'w')` sautait à 0x62fb1002. Défaut latent, masqué tant qu'il n'y avait pas de FS.
6. ✅ **Correctif rp2350js 10** ([10-psm-proc1.patch](patches/rp2350js/10-psm-proc1.patch)) : masque PSM à 17 bits (largeur RP2040) → PROC1 (bit 24) jamais relu, `multicore_reset_core1()` bouclait : soft reset / Ctrl-D figeaient le Pico 2. Masque à 25 bits, et relâcher PROC1 redémarre le cœur 1 depuis le bootrom.
7. ✅ Banc [verify-pico-fichiers.mjs](scripts/verify-pico-fichiers.mjs) (`verify:pico-fichiers`, dans `verify:all`) : statvfs, fichier écrit/listé/relu, bloc brut écrit/relu/effacé, Ctrl-D puis fichier relu. Vert sur Pico 1.28 et Pico 2 1.28 (test-assets), Pico W 1.29 et Pico 2 W 1.29 (`--uf2=`).
8. ℹ️ La flash reste celle de la session : relancer la simulation recharge le firmware et repart d'une flash vierge (comme un « flash nuke » + reprogrammation).

---

# v2026.10.3.264 — rp2040js 1.4.1, poignée « ⋯ » dans l'en-tête, coxa violet / patella vert francs
1. ✅ **rp2040js 1.4.0 → 1.4.1** (18/10/2026). Seul `rp2040.js` change en amont : bornes des zones mémoire (flash, SRAM, DPRAM) passées de `address <` à `address + 3 <` (32 bits) / `address + 1 <` (16 bits) — un accès sur les derniers octets d'une zone levait une `RangeError` du `DataView` ; et `writeUint16` sur un demi-mot à cheval sur deux mots (`offset === 3`) écrit maintenant deux octets au lieu de corrompre le mot. Rien d'autre (cœur, PIO, UART identiques).
   ℹ️ **Pico 2 non concernée** (vérifié à la lecture de [rp2350.ts](vendor/rp2350js/src/rp2350.ts)) : SRAM et flash en tableaux typés (`sram32[i]`, jamais d'exception), mot non aligné refusé en entrée, zones multiples de 4 ; les demi-mots non alignés sont découpés en octets par le cœur M33. Le `vendor/rp2350js/src/rp2040.ts` garde l'ancien test, mais Kablix ne l'exécute pas (Pico 1 = rp2040js de npm).
2. ✅ **Correctif local** : `patches/rp2040js+1.4.0.patch` renommé (git mv) en `+1.4.1.patch`, appliqué sans conflit. Nos deux raccourcis « SRAM d'abord » (`readUint32`/`writeUint32`) alignés sur la nouvelle borne `address + 3 <`, commentés ; sinon ils court-circuitaient la correction d'amont. En-tête de [rp-chip.mts](src/webview/engines/rp-chip.mts) commenté.
3. ✅ **Référence de décodage** : générateur rejoué sur le cœur d'origine 1.4.1 — seule la version change dans `_decode-reference.json` (cascade identique). `verify:decode` vert.
4. ✅ Bancs Pico verts : `verify:micropython`, `verify:pico2`, `verify:pico-freq`, `verify:picoweb`. `verify:all` : 170 bancs, seuls i18n (ES/ZH attendus) et linter en échec ; linter = course sur un fichier temporaire d'un autre banc, vert rejoué seul.
5. ✅ **Couleurs des servos** : le fond pâle de la v.259 (#f1e8f9) se lisait gris. Couleurs franches du connecteur (coxa #9141ac, patella #26a269), texte blanc gras ; vérifié en capture.
6. ✅ **Poignée « ⋯ »** : caractère U+22EF au lieu de trois points espacés de 10 px, et placée DANS l'en-tête (console et traceur), entre le titre et les boutons, sur toute la place libre. Plus de ligne à elle.
7. ✅ Banc [verify-souris.mjs](scripts/verify-souris.mjs) §13 : structure réelle de l'en-tête + 2 contrôles (même ligne que « Effacer », espace libre occupé). 60/60. Contre-épreuve sans le CSS neuf : 3 échecs.
8. ℹ️ Côté traceur, les points sont centrés dans l'espace libre, donc décalés à gauche (beaucoup de boutons). Pas vu dans le vrai VS Code.

---

# v2026.10.3.263 — poignée à 3 points, REPL ouvre la console
1. ✅ Poignée à 3 points (`.vsplit`) entre le canvas et la console, et entre la console et le traceur : tirer vers le haut agrandit, vers le bas réduit (min 60 px). Logique dans [poignee-hauteur.mts](src/webview/poignee-hauteur.mts). Ancienne poignée native `resize: vertical` retirée.
2. ✅ Vides réduits : espace de la scène 1 rem → 0,3 rem, marge basse 1 rem → 0,5 rem, espace zone d'envoi 0,4 → 0,25 rem.
3. ✅ Lancer le REPL ouvre la console si elle était fermée (sans mémoriser le choix) ; ouverture AVANT `setReplMode`, dont le focus échoue sur une section masquée.
4. ✅ Banc [verify-souris.mjs](scripts/verify-souris.mjs) §13 à vraie souris (3 contrôles). Il a attrapé un vrai défaut (hauteur gonflée des marges intérieures). Contre-épreuve : le module n'existe pas sur l'ancien code, le banc y échoue à l'import.
5. ✅ [verify-picoweb.mjs](scripts/verify-picoweb.mjs) : contournement latin-1 retiré (le moteur décode l'UTF-8 depuis v.262) ; 17/17.
6. ℹ️ Rendu visuel de la poignée (trois points, couleur) non vu dans le vrai éditeur. Pas de nouvelle chaîne à traduire (« Drag to resize » existe déjà).

---

# v2026.10.3.262 — accents dans la console Pico
1. ✅ **Cause** ([pico.mts](src/webview/engines/pico.mts), `onCdcData` → `output`) : le CDC livre des octets, convertis un par un en caractères (latin-1) ; le moniteur recevait « Ã© » au lieu de « é ». Sans rapport avec le firmware. Les octets sont maintenant décodés en UTF-8 (décodeur incrémental) au point de sortie vers le moniteur ; le protocole du REPL, lui, lit toujours les octets bruts.
2. ✅ Banc [verify-micropython.mjs](scripts/verify-micropython.mjs) : le script affiche `é à ç € 日`, contrôle sur Pico 1 et Pico 2. Contre-épreuve : échoue sur l'ancien code.
3. ℹ️ L'entrée au clavier (`writeSerial`) encodait déjà en UTF-8 : inchangée. Pas vérifié dans le vrai moniteur de la webview.

---

# v2026.10.3.261 — vérification du firmware par défaut, couleurs des servos, traduction FR au fil de l'eau
1. ✅ `kablix.checkFirmwareUpdatesOnStartup` coché par défaut ; description EN + FR réécrite (elle cherche la dernière version en ligne et la propose si plus récente).
2. ✅ Champs des servos de pattes : coxa = fond violet très clair + texte gras violet foncé ; patella = fond vert très clair + texte gras vert foncé.
3. ✅ Traduction FR de tout le lot (i18n.mts, bundle.l10n.fr.json, package.nls.fr.json).
4. ✅ Règle changée (globale + CLAUDE.md projet + mémoire) : FR au fil de l'eau, autres langues avant publication.
5. ⏳ ES / ZH : `package.nls.es/zh-cn.json` (description firmware) et nouvelle note « Wire the servos » — avant publication (`verify:i18n` : 4 échecs attendus).
6. ℹ️ Couleurs non vérifiées visuellement.

---

# v2026.10.3.260 — détection du firmware en ligne réparée
1. ✅ **Cause** ([firmware.ts](src/firmware.ts), `fileNamePattern`) : `\d` dans un gabarit de chaîne devient `d` ; le motif ne trouvait aucun fichier (0 sur les 4 vraies pages), `fetchLatestFirmwareName` rendait `undefined` et la vérification concluait toujours « à jour ». Corrigé avec `String.raw`, et `v\d+(?:\.\d+)+` écarte les préversions.
2. ✅ **Choix du plus récent par la date du nom** (`firmwareDate`), plus par l'ordre de la page ; la mise à jour n'est proposée que si le site est STRICTEMENT plus récent (un firmware plus neuf choisi à la main n'est pas « obsolète »).
3. ✅ **Premier téléchargement** (`downloadFlow`) : prend la dernière version en ligne ; la version figée (1.29.0) sert de repli hors-ligne.
4. ✅ **Banc `verify:firmware`** : 3 contrôles (fausse page avec préversion en tête : 1.28 → proposée, 1.29 → rien, cache plus récent → rien). Contre-épreuve faite : échoue sur l'ancien code.
5. ℹ️ **Non essayé dans VS Code** avec le réseau réel : motif vérifié sur les vraies pages micropython.org (script), pas la notification.

---

# v2026.10.3.259 — champs de saisie colorés par servo
1. ✅ **Fond teinté** : nouvelle option `tint` d'une propriété ([catalog.mts](src/webview/diagram/catalog.mts)), appliquée par l'inspecteur ([editor.mts](src/webview/diagram/editor.mts)) en mélange à 45 % avec le fond du thème. `tintServos` colore tout attribut contenant `coxa` (violet `#9b59b6`) ou `patella` (vert `#2ecc71`), sur la patte et le robot araignée. Cases à cocher non teintées.
2. ℹ️ **Non vérifié à l'œil dans VS Code** : lisibilité du texte sur les thèmes clair et sombre à confirmer par Frank.

---

# v2026.10.3.258 — firmware MicroPython 1.29.0
1. ✅ **Firmware épinglé monté de 1.28.0 (06/04/2026) à 1.29.0 (24/08/2026)** ([firmware.ts](src/firmware.ts)) : les 4 cartes. La mise à jour ne cherche pas la dernière version en ligne, elle installe la version écrite en dur : il fallait la changer à chaque sortie.
2. ✅ **Bancs** ([_firmware.mjs](scripts/_firmware.mjs)) : prennent le firmware le plus récent de `test-assets/` (avant : le premier par ordre alphabétique, donc l'ancien). `verify:micropython` (Pico 1 et 2, v1.29.0 vu au démarrage), `verify:firmware`, `verify:picoweb`, `verify:picoupload` verts.
3. ℹ️ **Pico W / Pico 2 W** : mêmes versions, mais pas de fichier local pour les éprouver (téléchargés à la demande).
4. ℹ️ `test-assets/` garde les 1.28.0 (non versionné, rien supprimé).

---

# v2026.10.3.257 — hauteur réglable console / traceur, coxa violet / patella vert
1. ✅ **Hauteur réglable** ([styles.css](media/styles.css)) : `resize: vertical` sur la console (`.serial__out`, mini 60 px) et le traceur (`.plotter__wrap`, mini 80 px). Poignée native en bas à droite. Le traceur se redessine via son `ResizeObserver`.
2. ✅ **Robot araignée** ([catalog.mts](src/webview/diagram/catalog.mts)) : le paragraphe de la section « Wire the servos » précise coxa (violet) = balayage au sol, patella (vert) = lever/baisser.
3. ℹ️ **Non essayé dans VS Code** : poignée de redimensionnement non vérifiée à la souris (pas de banc de geste). La hauteur n'est pas mémorisée entre deux ouvertures.
4. ⏳ Traduction : nouvelle phrase de la note « Wire the servos » (`verify:i18n` signale 1 échec de plus, attendu) ; avant publication.

---

# v2026.10.3.256 — Pico : fichiers web envoyés et simulés
1. ✅ **Collecte** ([picoWeb.ts](src/picoWeb.ts)) : `www/` et `static/` en entier + fichiers nommés dans le code (`"page.html"`, `"/css/app.css"`…), arborescence conservée, bruit (`.DS_Store`…) et sorties du dossier écartés.
2. ✅ **Envoi sur la carte** ([picoUploader.ts](src/picoUploader.ts), `planUpload`) : ces fichiers rejoignent le plan (`isWeb`), libellé « web file » dans la fenêtre de décochage. `pico-upload.py` créait déjà les sous-dossiers et gérait le binaire.
3. ✅ **Simulation** ([compiler.ts](src/compiler.ts), `pythonWebPreamble`) : disque FAT en RAM monté sur `/`, fichiers écrits avant le script. La flash émulée ne retient rien (relecture à 0xFF, `mkfs` → ENOSPC, sinon `open` → ENODEV) : d'où la RAM.
4. ✅ **Limite 24 Ko en simulation** : à 44 Ko le préambule échoue (MemoryError, tas du RP2040). Les fichiers au-delà sont écartés et nommés dans le journal. Pas de limite à l'envoi réel.
5. ✅ **Banc `npm run verify:picoweb`** : plan (11 contrôles) + simulation avec le vrai firmware (lecture des fichiers, `os.listdir`, page de 22 Ko, dépassement signalé). Contre-épreuve : avant le disque RAM, `open()` donnait ENODEV. `verify:picoupload` et `verify:micropython` toujours verts.
6. ℹ️ **Non essayé sur une vraie carte** ni avec un vrai serveur HTTP de bout en bout.
7. ⏳ Traduction : chaîne « web file » (bundle FR) avant publication.

---

# v2026.10.3.255 — Publication en une commande
1. ✅ **`npm run publier`** : [publier.mjs](scripts/publier.mjs) construit un `.vsix` (`--no-dependencies`) puis l'envoie au Marketplace et à Open VSX. Garde-fou CHANGELOG, `OVSX_PAT` exigé, `--dry-run`. `"private": true` ajouté.
2. ℹ️ Sans effet pour l'utilisateur : pas d'entrée CHANGELOG.

# v2026.10.3.254 — préparation de la publication 2026.10.3
1. ✅ **CHANGELOG daté du 16 octobre 2026** (texte retouché par Frank conservé tel quel).
2. ✅ **Version** : `package.json` et `package-lock.json` en `2026.10.3`, `buildNumber` 254.
3. ✅ **Lot de traduction** : 33 chaînes de l'interface (`i18n.mts`, `i18n-es.mts`, `i18n-zh.mts` : ruban de LED, connecteur des textes, alertes du régulateur et d'alimentation) et 2 chaînes de l'extension (`bundle.l10n.fr/es/zh-cn.json`). `verify:i18n` vert.
4. ✅ **Fiche `led-strip`** en EN / ES / ZH.
5. ⏳ **Reste à Frank** : empaqueter (`npm run package`) et publier. Après publication : état du CLAUDE.md (« dernière version en ligne `2026.10.3` »), ouvrir `## 2026.10.4 (prochaine publication)`.

---

# v2026.10.2.253 — .ino : nom du fichier = nom du dossier
1. ✅ **Erreur bloquante au choix d'un `.ino`** ([panel.ts](src/panel.ts), `pickCodeFile`) : si le nom du fichier diffère du dossier, boîte modale avec explication, fichier non associé. Comparaison sensible à la casse (comme arduino-cli).
2. ℹ️ **Seul le choix par boîte de dialogue est contrôlé** : un `.ino` associé autrement (compilation directe, rechargement d'un projet) ne l'est pas. Non essayé dans VS Code.
3. ✅ **Fichiers de test de Frank envoyés tels quels** (`testkablix/` : `.projix`, `led-strip-pico.py`, `Patte-pico-sans 16servo`, suppression des `_tmp.py`, `.vscode`).
4. ⏳ Traduction FR de la chaîne d'erreur : avant publication.

---

# v2026.10.2.252 — ruban de LED : re-rendu au changement, libellés, tests SPI
1. ✅ **Re-rendu au changement de `leds` / `protocol`** ([editor.mts](src/webview/diagram/editor.mts), `rebuildsStrip`) : avant, seul `setAttribute` était appelé, donc pastilles et cadre de sélection restaient à l'ancienne place (la connectique « tombait à côté »). Désormais `rerenderPart` + `fitSelectionBox` après le rendu, et le recalage `stripShift` se fait AVANT le re-rendu.
2. ✅ **Libellés** ([catalog.mts](src/webview/diagram/catalog.mts)) : « One wire — », « SPI — » retirés ; reste WS2811, WS2812(B) / SK6812, APA102, WS2801.
3. ✅ **Tests testkablix SPI** : `led-strip-apa102-uno / pico / pico2` et `led-strip-ws2801-uno / pico / pico2` (spec + README ; attente `spi-strip` ajoutée à `_verify.mjs`). Générés par nom, rien d'autre réécrit.
4. ✅ **Spec resynchronisée** sur les `.projix` de Frank : `led-strip-uno` 125 LED, `led-strip-pico` 200 LED.
5. ℹ️ **Non vérifié à la souris** : comme au lot .251, pas de banc de geste pour le recalage. À confirmer par Frank.
6. ℹ️ `patte-pico` : le banc `_verify` signale « board=picow » (fichier de Frank, non touché).
7. ⏳ Traduction : libellés devenus des noms de puces (plus rien à traduire) ; « Color order », « RGB / BRG / GRB » restent à faire avant publication.

---

# v2026.10.2.251 — ruban de LED : LED rouge fantôme, spirale centrée
1. ✅ **LED rouge qui clignote** ([ws2812.mts](src/webview/engines/ws2812.mts)) : cause = `flush()` pendant la lecture d'une trame en cours. Début de trame noir → `maxHigh` = T0H, donc le bit en attente (un « 0 ») dépassait 0,6×maxHigh et était rangé « 1 » (MSB du rouge). Correction : seuil plancher de 0,5 µs. Banc `verify:npchain` : contrôle « lecture en cours de trame » (contre-épreuve faite : échoue sur l'ancien code).
2. ✅ **Spirale centrée sur la connectique** ([led-strip-element.mts](src/webview/composants/led-strip-element.mts)) : broches centrées sur l'axe de la spirale (grille de 10 px), même hauteur. Le fil ne s'allonge plus.
3. ✅ **Connectique toujours immobile sur le schéma** : `stripShift` + recalage de `part.x` dans `updatePartAttr` ([editor.mts](src/webview/diagram/editor.mts)) quand `leds` ou `protocol` change (pièce non tournée ni retournée). Banc `verify:ledstrip` : centrage contrôlé.
4. ℹ️ **Non vérifié à la souris** : le recalage de position dans l'éditeur n'est couvert par aucun banc de geste. À confirmer par Frank : 10 → 200 LED dans led-strip-pico, la connectique ne doit pas bouger. Pièce tournée / retournée : pas de recalage.
5. ℹ️ **Fichiers existants** : les `.projix` led-strip déjà posés ont leur connectique à l'ancienne place (x = 20 dans la feuille) ; elle bouge une fois au premier changement de LED.

---

# v2026.10.2.250 — ruban de LED : 4 protocoles, SPI simulé, connectique fixe
1. ✅ **Connectique immobile** ([led-strip-element.mts](src/webview/composants/led-strip-element.mts)) : broches fixes en haut à gauche, la spirale grandit en dessous. Banc : mêmes pastilles pour 1 et 300 LED.
2. ✅ **4 protocoles séparés** : WS2811, WS2812(B) / SK6812, APA102, WS2801 (catalogue).
3. ✅ **Un fil** : pause de 300 µs ; WS2811 ordre RGB, WS2812(B)/SK6812 ordre GRB ([ws2812.mts](src/webview/engines/ws2812.mts)).
4. ✅ **SPI APA102 / WS2801 simulés** ([spi-led-strip.mts](src/webview/engines/spi-led-strip.mts)) : esclave du bus SPI matériel (AVR et Pico, worker compris), lu via le canal NeoPixel sous le nom `spi:<id>`. WS2801 : verrou après pause d'horloge > 500 µs ; propriété `colorOrder` (RVB / BRV / VRB, RVB par défaut).
5. ✅ Bancs `verify:ledstrip` et `verify:npchain` étendus. Fiche FR `led-strip.md` et illustration refaites.
6. ℹ️ **Limites** : SPI logiciel (bit-bang) non décodé ; rubans SPI non chaînés ; pas de CS.
7. ℹ️ **Fils existants** : la connectique a changé de place, les fils des `.projix` led-strip se reroutent.
8. ⏳ **Tests testkablix** APA102 / WS2801 (uno + pico) : à créer via `_spec.mjs` + `_generate.mjs`.
9. ⏳ Traduction : « One wire — WS2811 », « One wire — WS2812(B) / SK6812 (NeoPixel) », « Color order », « RGB / BRG / GRB » ; fiche EN : avant publication.

---

# v2026.10.2.249 — ruban de LED extensible en spirale
1. ✅ **`kablix-led-strip`** ([led-strip-element.mts](src/webview/composants/led-strip-element.mts)) : composant intégré, dessin procédural. Propriétés `leds` (10 par défaut, ≥ 1, aucun maximum) et `protocol` : un fil WS2811 / WS2812 / WS2812B (NeoPixel), SPI APA102 (DotStar), SPI WS2801. Spirale d'Archimède (pas de LED 12 px, écart des tours 16 px), LED 0 = entrée à l'extérieur, queue de fils vers une connectique sous la spirale. Broches sur la grille de 10 px : un fil GND / 5V / DIN (3), SPI GND / 5V / DI / CI (4).
2. ✅ **Catalogue** (`led-strip`, kind `neopixel`, « Displays & LEDs ») ; `neopixelCount` lit `leds` ; `neopixelBindings` ignore un ruban SPI. Rendu des LED = celui de l'anneau (blanc éteint, halo allumé).
3. ✅ **Bancs** : `verify:ledstrip` (nouveau : nombre, broches, grille, spirale sans chevauchement, allumage), `verify:npchain` (+3 contrôles). **Tests** `led-strip-uno / pico / pico2` (spec + README testkablix, jumeau Pico 2 généré). **Fiche d'aide FR** `led-strip.md` + `led-strip.webp` (`_capture-part.mjs`).
4. ℹ️ **Composant intégré, pas `.kompix`** : un paquet de bibliothèque a un SVG fixe, donc ni nombre de LED variable ni spirale. Du coup pas de drapeau `experimental` (il n'existe que pour la bibliothèque). À dire si Frank veut quand même une pastille Béta sur un composant intégré.
5. ℹ️ **SPI non simulé** (APA102, WS2801) : aucune règle donnée, rien inventé. À préciser par Frank si la simulation est voulue.
6. ⏳ Traduction : « LED strip », « LED count », « Protocol » et les trois libellés de protocole (EN) ; fiche `docs/en/composants/led-strip.md` (et ES, ZH) : avant publication.

---

# v2026.10.2.248 — patte seule : descendue de 70 px
1. ✅ **`LEG_DROP` = 70** ([patte-element.mts](src/webview/composants/patte-element.mts)) : la patte est baissée de 70 px sous l'axe des broches. La feuille s'allonge d'autant ; connecteur, échelle et position horizontale inchangés.
2. ✅ Banc `verify:araignee` : contrôle « descendue de 70 px (±8) » ; `patte.webp` recapturée.

---

# v2026.10.2.247 — remplacement de l'onglet untitled : plus de ● fantôme
1. ✅ **Cause probable** ([panel.ts](src/panel.ts) `reopenAsFile`) : après « enregistrer » d'un nouveau projet associé à un code, l'onglet untitled était fermé par `panel.dispose()`. VS Code n'en sait rien : son document « Nouveau projet.projix » reste modifié dans le gestionnaire de copies de travail, d'où la boîte « enregistrer ? » à la fermeture de la fenêtre. Correction : l'onglet est d'abord réversé par `workbench.action.revertAndCloseActiveEditor`, puis `dispose()` en repli.
2. ℹ️ **Non vérifié en vrai** : aucun banc ne pilote le gestionnaire de copies de travail de VS Code. À confirmer par Frank : mêmes étapes (test.py → nouveau projet → association → enregistrement par défaut → Enregistrer tout → croix de la fenêtre). Si la boîte revient, item à rouvrir.

---

# v2026.10.2.246 — patte seule : taille d'origine rétablie
1. ✅ **Échelle** ([patte-element.mts](src/webview/composants/patte-element.mts)) : retour au calcul d'origine (tout le débattement tient dans la zone). Le lot .243 avait réduit la patte pour garder toutes les poses autour de l'ancre de repos. Position inchangée : bord gauche à 30 px des pastilles, centrée sur Coxa/Patella.
2. ✅ **`LEFT_PAD` = 10** : la pose 90/0 mordait de 3,6 px à gauche ; le connecteur et la feuille sont décalés de 10 px (échelle intacte).
3. ✅ **Banc** `verify:araignee` : seuils « deux poses » remis à 5 px, « mécanique après le connecteur » à 49 ; le message de débordement donne la boîte.
4. ✅ Illustration `patte.webp` recapturée.

---

# v2026.10.2.245 — nouveau projet : un texte libre compte comme du travail
1. ✅ **`schemaVierge`** ([projix-editor.ts](src/projix-editor.ts)) ignorait `texts` : un nouveau projet ne contenant qu'un texte libre était jugé vierge, donc fermé sans ● ni question. Corrigé ; banc `verify:vierge` 8 contrôles (cas texte seul).
2. ℹ️ **« Il veut enregistrer un projet qui n'est pas ouvert » : cause NON trouvée.** Un nouveau projet vide est bien reconnu vierge (la feuille démarre sans pièce, `sim.mts`), et le faux ● de restauration est déjà coupé depuis le lot .43. Je n'ai pas de reproduction. Item laissé dans « À faire » : il faut les étapes exactes (nouveau projet → ? → quitter VS Code) et le nom du projet réclamé.

---

# v2026.10.2.244 — envoi sur Pico : redémarrage à la suite
1. ✅ **`reboot(ser)`** ([pico-upload.py](scripts/pico-upload.py)) : après le dernier fichier, `machine.reset()` envoyé en raw REPL, sans attendre de réponse (l'USB tombe). Pas de redémarrage si une erreur a interrompu le transfert ; `exit_raw_repl` n'est plus appelé après un reboot. Résumé : `DONE: n sent, m already up to date, board rebooted`.
2. ✅ **Message** ([picoUploader.ts](src/picoUploader.ts)) : « {0} file(s) sent. The board rebooted and runs main.py. ».
3. ✅ **Banc** `verify:picoupload` : faux module `machine`, 15 contrôles (reboot reçu, pas de reboot sur port muet).
4. ⏳ Traduction : la chaîne EN a changé, les entrées `l10n` FR / ES / ZH de l'ancienne phrase sont à remplacer : avant publication.

---

# v2026.10.2.243 — patte seule : calage sur le connecteur
1. ✅ **Écart** pastilles → bord gauche de la patte : 40 → 30 px (`PIN_GAP`, [patte-element.mts](src/webview/composants/patte-element.mts)). La hauteur de la feuille ne bouge pas (`PIN_GAP_FEUILLE`) : les broches restent où elles sont dans les schémas câblés.
2. ✅ **Centrage vertical** de la patte affichée (repos 90/90) sur le milieu du connecteur (broches Coxa / Patella). Repère = faces réellement dessinées (recalage après le calcul des sommets, qui différait de ~6 px).
3. ✅ **Échelle** : réduite si besoin pour que les 25 poses tiennent, la patte restant ancrée par sa pose de repos. La patte peut donc être un peu plus petite qu'avant.
4. ✅ **Banc** `verify:araignee` : 114 contrôles (écart 30 ± 3, centrage ± 8, seuil « deux poses » 5 → 2 px car dépendant de l'échelle). Fiche d'aide : `patte.webp` recapturée.

---

# v2026.10.2.242 — connecteur : côté automatique, extrémité libre
1. ✅ **Côté automatique** : plus de propriété « Côté » ni de champ `side` ; `textLinkAnchor` prend à chaque tracé le milieu du côté (repère tourné compris) le plus proche de l'extrémité. Les anciens fichiers avec `side` sont lus sans erreur (champ ignoré).
2. ✅ **Extrémité sans grille** : glissé au pixel.
3. ✅ **Banc** `verify:texte` : 106 contrôles (côté bas pris tout seul).

---

# v2026.10.2.241 — textes libres : connecteur
1. ✅ **`TextNote.link`** `{side, x, y, end}` : trait du milieu d'un côté (repère de l'étiquette, tourne avec elle) jusqu'à un point du monde ; couche SVG `.text-link-layer` (z 45, au-dessus des étiquettes), couleur = fond sans transparence (`textNoteSolid`), extrémité point ou flèche. Poignée glissable (grille) sur l'extrémité. `setTextLink`, `redrawTextLinks` (`editor.mts`).
2. ✅ **Inspecteur** : Connecteur (aucun / posé), Côté (▲▶▼◀), Extrémité (● point / ➤ flèche). Défaut : côté droit, flèche, 60 px.
3. ✅ Fichier (`sanitizeTextLink`), rechargement, export SVG. **Banc** `verify:texte` : 105 contrôles.
4. ℹ️ L'extrémité reste en place quand l'étiquette bouge (elle pointe une cible fixe).
5. ⏳ Traduction : libellés EN neufs « Connector », « No connector », « Side », « Top/Right/Bottom/Left », « End », « Dot », « Arrow » : avant publication.

---

# v2026.10.2.240 — textes libres : rotation
1. ✅ **`TextNote.rotation`** (degrés, 0 = absent) : `rotateTexts` (`editor.mts`) ; `rotateSelection` (touches + / −, boutons ↺ ↻) tourne aussi les textes sélectionnés ; boutons ↺ ↻ dans l'inspecteur du texte. CSS `rotate()` autour du centre ; champ gravé dans le fichier (`sanitizeTextStyle`), repris au rechargement et à l'export SVG (`<g transform="rotate(…)">`, encombrement recalculé).
2. ✅ **Banc** `verify:texte` : 96 contrôles (90°, retour à 0, fichier, export, rechargement).
3. ℹ️ La sélection au rectangle d'un texte tourné utilise sa boîte non tournée.
4. ⏳ Traduction : aucune chaîne neuve (libellés « Orientation », « Rotate… » existants).

---

# v2026.10.2.239 — 78xx : avertissement d'entrée trop basse
1. ✅ **Avertissement** quand l'entrée du régulateur est sous tension réglée + `dropout` (2 V pour le L78SxxCV) : cadre rouge + message « Input too low », état `low` dans `updateRegulatorThermal` (`sim.mts`) ; `RegulatorThermal` gagne `low`, `vset`, `dropout` (`model.mts`). Priorité : coupure > trop chaud > entrée basse. Pas d'avertissement sans rail à l'entrée.
2. ✅ **Banc** `verify:regulateur` : 6 V → avertissement ; 7 V (limite) et 12 V → rien.
3. ⏳ Traduction : 2 chaînes EN neuves de `sim.mts` (« Input too low… », explication) : avant publication.

---

# v2026.10.2.238 — LM35A et L78SxxCV validés (fin du Béta)
1. ✅ Frank valide `lm35a` et `l78sxxcv` : ligne `"experimental": true` retirée de `_sources.json`, versions des deux composants `2026.10.1` → `2026.10.2`. `build-kompix`, `build-components-index` relancés ; `verify:kompix` 43/43.

---

# v2026.10.2.237 — LM35A pleine gamme sans carte
1. ✅ **Sortie coincée à 0 V sous 0 °C** dans `lm35a-uno` (Capt2). `negativeRailFrom` ([model.mts](src/webview/diagram/model.mts)) ne voyait un rail négatif que si le + d'une alim touchait la masse d'UNE CARTE ; ici aucune carte. Nouveau paramètre `gndPin` (masse du capteur, passée par `sim.mts`) : potentiel de chaque net d'alim (− = base de la pile, + = base + sortie) ; un − plus bas que la masse du capteur et atteint par résistance depuis Vout est le rail (volts = potentiel du rail − celui de la masse).
2. ✅ **Banc** `verify:regulateur` : montage de la fiche technique sans carte (rail −5 V à 100 kΩ, voltmètre −0,55 / 0 / 1,5 V, ancien appel sans `gndPin` inchangé, GND sur le − du bas = pas de rail).
3. ℹ️ **Câblage actuel de `lm35a-uno` (fichier de Frank, non touché)** : `Capt2.GND` est sur `Alim1.GND` (le −5 V). Le capteur flotte alors à −5 V et le voltmètre (masse au milieu) lit −5,55 → −3,5 V : c'est juste pour CE câblage. Pour −0,55 → +1,5 V : `Capt2.GND` sur le point milieu (`Alim1.V+`), et la résistance R1 entre Vout et `Alim1.GND` (déjà en place).

---

# v2026.10.2.236 — trois bancs rouges remis au vert
1. ✅ **`verify:multimetre`** : vrai défaut, pas le banc. Avec `DISPLAY_RIGHT` 222, « -49,9 mA » débordait de 5,5 px à GAUCHE de l'écran (le 11/10 le décalage de 2 px à droite avait mangé la marge de gauche du pire cas). `VALUE_SIZE` 11,5 → 11 ([multimetre-element.mts](src/webview/composants/multimetre-element.mts)) : le pire cas tient (0,5 px de jeu à gauche), la marge de 2 px à droite demandée par Frank est gardée.
2. ✅ **`verify:analyseur-sans-declenchement` et `verify:analyseur-regle`** : le « sessionStorage refusé » venait du banc, pas du Chrome. La cible CDP « page » existe avant le chargement du fichier (`about:blank`, sans stockage) ; le banc y lisait `sessionStorage` trop tôt. Attente du protocole `file:` avant le premier accès. (`verify:analyseur-fenetre` y échappait par hasard de timing.)
3. ✅ **`verify:analyseur-regle`** : une fois le stockage réglé, un 2e écart apparaissait : la vue de 600 µs donnait un pas de 100 µs, donc des graduations en ms (règle voulue : unité tirée de 10 × le pas). Vue ramenée à 500 µs (pas 50 µs, graduations en µs, témoin des bits toujours ≥ 6 cases). Libellés renommés « 500 µs à 12 s ».
4. ℹ️ Les 5 autres bancs analyseur qui lisent `sessionStorage` au même endroit passent : à protéger de la même façon seulement s'ils rougissent.

---

# v2026.10.2.235 — étiquettes sur alim, batterie USB et GBF
1. ✅ **Propriété `etiquette`** (`METER_TAG_PROP`, déjà utilisée par multimètre, oscilloscope, sonde) ajoutée à `alim`, `powerbank` et `gbf` dans `catalog.mts`. Le mécanisme est générique (`applyPartTag` du bandeau) : rien à toucher dans l'éditeur. `powerbank` ajouté par cohérence avec « alims » : à retirer si non voulu.
2. ⏳ Traduction du libellé « Label » : déjà existant (multimètre), rien de neuf.

---

# v2026.10.2.234 — LM35A sans liaison à la carte : sortie enfin posée
1. ✅ **Voltmètre bloqué à −5 V sur `lm35a-uno`** (capteur de test sur alims ±5 V, non relié à l'Uno). Cause : `sim.mts` ne posait le curseur d'un capteur à tension propre que pour une liaison ADC ; sans broche de carte, `sensorVoltsMap` restait vide, la sortie n'avait pas de source et la résistance la tirait à −Vs. Correctif : les capteurs `minSupply` non liés reçoivent une liaison à broche vide (`mcuPin: ''`) ; le curseur pose la source, l'ADC n'est pas touché.
2. ℹ️ Pas de banc : `sim.mts` n'est pas chargeable hors webview. `verify:regulateur` reste vert (modèle déjà juste : −4,75 V). À voir en F5 : curseur du Capt2 de `lm35a-uno`.

---

# v2026.10.2.233 — alim / régulateur lu par l'ADC ; tests 78xx renommés
1. ✅ **ADC alimenté par une source** : `psuAdcLevels` (`model.mts`) lit le nœud comme un voltmètre (pont diviseur, diode, coupure thermique compris) ; `updateSupplyAdc` (`sim.mts`, 5 fois par seconde) pose la fraction de VCC sur l'entrée. Avant, la sortie d'un 78xx sur A0 / GP27 lisait toujours 0.
2. ✅ **Banc** `verify:regulateur` : Uno 5 V sur A0 = 1,00 ; Pico pont 20 k / 10 k = 0,505 de 3,3 V ; régulateur sans entrée.
3. ✅ **Tests renommés** `l78sxxcv-uno/pico/pico2` → `78xx-uno/pico/pico2` (fichiers, `codeFile` des `.projix`, `_spec.mjs`, README, `arduino.yaml`). Schémas retouchés par Frank conservés.

---

# v2026.10.2.232 — inscription 78xx ; alims en série ; échecs testkablix à 0
1. ✅ **Inscription du L78SxxCV** : le boîtier affiche `78xx`, xx = tension sur deux chiffres (5 → `7805`, 12 → `7812`, 8,5 → `7885`). Bloc manifeste `regulator.marking {group, template}` ; `regulatorVoltCode` (`catalog.mts`) ; `setupMarking` (`custom-part.mts`) garde la 1re ligne du groupe `txt-L78S` et la réécrit à chaque changement de `voltage`.
2. ✅ **Alims en série (montage symétrique ±5 V)** : `stackedPsus` / `psuBaseVolts` (`model.mts`). Le − d'une alim posée sur le + d'une autre n'est plus une masse (cause du faux « courant limite » de `lm35a-uno`). Rail haut = sortie + base ; `partSupplyVolts` prend le point milieu pour masse ; la source du capteur suit sa masse flottante.
3. ✅ **Banc** `verify:regulateur` : cas empilé (pas de court-circuit, A1 ne débite rien, LM35A sous 10 V, voltmètre −4,75 V) + `regulatorVoltCode`.
4. ✅ **testkablix** : `oscillo-uno` / `oscillo-pico` alignés sur les réglages de Frank (`sdiv 0.005`, `voltsdiv 5` pour la Pico) ; `variateur-pnp-uno` : fil parasite `O1/GND → GND.4` retiré du `.projix` (le fil `GND.1` reste) et spec corrigée. `_verify.mjs --quick` : 0 échec (7631 contrôles).
5. ℹ️ **Bancs rouges d'environnement** : `verify:multimetre` (rendu « mesure DANS l'écran, ampèremètre » après le réglage `DISPLAY_RIGHT` 224 → 222 du 11/10 : le banc attend l'ancienne position) ; `verify:analyseur-regle` et `verify:analyseur-sans-declenchement` (le Chrome d'essai refuse `sessionStorage` : « Access is denied », sans lien avec le code).
6. ⏳ Traductions : fiche FR `l78sxxcv` à compléter sur l'inscription ; `docs/en`, `l10n` : avant publication.

---

# v2026.10.2.231 — régulateur : repos et échauffement ; LM35A : rail négatif ; échecs testkablix réglés
1. ✅ **Courant de repos** : `quiescentMilliamps` (bloc `regulator`, 5 mA pour le L78SxxCV). Compté dans `regulatorPoint` (chute d'une résistance d'entrée) et dans `psuLoadAmps` (reporté sur la source, cascades comprises).
2. ✅ **Échauffement** : bloc `thermal {rthJA 50, rthJC 3, tjMax 125, shutdown 150}`, propriété `heatsink` (°C/W, 0 = aucun) ; `regulatorThermal` (`model.mts`) donne P = (Vin − Vout) × I + Vin × Iq et Tj = 25 + P × Rth (Rth = min(rthJA, rthJC + radiateur)). `psuOutVolts` met la sortie à 0 V à la coupure. `updateRegulatorThermal` (`sim.mts`, 5 Hz) : alerte « trop chaud » au-dessus de 125 °C, cadre rouge + message à la coupure.
3. ✅ **Rail négatif du LM35A** : `negativePsuRails` (alim dont le + est sur la masse d'une carte / d'un GBF et le − ailleurs) ; ce − n'est plus ni masse ni rail haut (`resistiveGraph`) et devient une source à −V (`circuitSources`). `negativeRailFrom` cherche ce rail depuis Vout à travers les résistances. Le curseur (`sim.mts`) garde la tension signée (`sensorVoltsMap` → `meterReadings`/`circuitSources`, nouveau paramètre `sensorVolts`, source de 1 Ω) : un multimètre lit le négatif, l'entrée analogique de la carte lit 0 V, et sans rail −Vs la sortie reste coincée à 0 V.
4. ✅ **Composants** `l78sxxcv` et `lm35a` en version `2026.10.1` ; descriptions, `.kompix`, index reconstruits ; `verify:kompix` 43/43. Fiches FR mises à jour.
5. ✅ **Banc** `verify:regulateur` : repos, échauffement (alerte, coupure, radiateur), rail négatif LM35A ; les cas existants ont un petit radiateur pour isoler la tension de la thermique, et les attentes tiennent compte des 5 mA de repos.
6. ✅ **Échecs testkablix 61 → 3** (décisions de Frank dans `ECHECS-A-DECIDER.md`) : `_spec.mjs` aligné sur ses `.projix` (capacités, autonomie, ds18b20, sondes logiques, uart, mesure, moteur-dc, gbf, jumeaux Pico 2) ; `joystick-uno.projix` régénéré (choix B).
7. ℹ️ **Restent 3 échecs, à trancher par Frank** : `oscillo-uno` / `oscillo-pico` (`M1.sdiv` mesuré à la main 0,003751 / 0,006675 contre 0,5 en spec ; `oscillo-pico2` réglé par son jumeau) et `variateur-pnp-uno` (son `.projix` garde le fil `O1/GND → U1/GND.4`, broche inconnue sur Uno).
8. ℹ️ **Bancs rouges non liés** : `verify:multimetre` (« mesure DANS l'écran, ampèremètre » après le réglage `DISPLAY_RIGHT` du 11/10), `verify:analyseur-regle` et `verify:analyseur-sans-declenchement` (erreur `sessionStorage` du Chrome d'essai).
9. ⏳ Traductions : 8 chaînes EN de `sim.mts` (`verify:i18n` rouge sur ces clés, dont 4 du lot .230), libellé « Heatsink (°C/W, 0 = none) », `l10n` ES / ZH, fiches EN / ES / ZH : avant publication.

---

# v2026.10.2.230 — régulateur : chute à l'entrée, courant reporté ; LM35A : 4 V contrôlés
1. ✅ **Chute à l'entrée du régulateur** : `railVoltsAtNet` (`model.mts`) remonte du net `IN` jusqu'à un rail (source `psu`, régulateur amont, broche d'alimentation de carte) en traversant fils, résistances et diodes — seuil de chaque diode et `R × I` retirés. `psuOutVolts` fait deux passes (courant trouvé par la première). Diode à l'envers = 0 V.
2. ✅ **Courant du régulateur reporté sur sa source** : `psuLoadAmps` ajoute le courant débité par chaque régulateur dont l'entrée rejoint le V+ de la source (cascades comprises, garde anti-boucle `regulateursEnCours`). Une pile se vide plus vite, une alim peut dépasser son courant max.
3. ✅ **LM35A : 4 V contrôlés** : bloc manifeste générique `minSupply {vcc, gnd, volts}` (`catalog.mts` `CustomMinSupply`, `kompixLibrary.ts`, `build-kompix.mjs`, `_sources.json`). `partSupplyVolts` (`model.mts`) lit la tension de Vs diodes/résistances déduites ; `updateSupplyChecks` (`sim.mts`, 5 fois par seconde) met la sortie à 0 V et encadre le composant en rouge sous le minimum ou sans câblage.
4. ✅ **Banc** `verify:regulateur` : 34 contrôles (diode, diode inversée, résistance, report du courant, cascade, surcharge, LM35A 5 V / 3,3 V / non câblé / diode / régulateur).
5. ✅ **Fiches FR** `l78sxxcv` et `lm35a` mises à jour ; paquets `.kompix` et index reconstruits, `verify:kompix` 43/43.
6. ✅ **`testkablix/ECHECS-A-DECIDER.md`** : liste des 61 échecs de `_verify.mjs --quick` (écarts `.projix` / spec, préexistants) et ce que Frank doit trancher, groupe par groupe. Rien corrigé en attendant ses décisions.
7. ℹ️ Reste non simulé : rail négatif du LM35A (limite du solveur), courant de repos et échauffement du régulateur.
8. ⏳ Traductions : 4 chaînes EN neuves de `sim.mts` (`verify:i18n` rouge sur ces seules clés), `l10n` ES / ZH, fiches EN / ES / ZH : avant publication.

---

# v2026.10.2.229 — composant L78SxxCV (Béta)
1. ✅ **Dessin** : groupe `L78SxxCV` de `Composants2D.svg` (TO-220, pattes IN / GND / OUT), déjà en place.
2. ✅ **Bibliothèque** : entrée `l78sxxcv` dans `_sources.json` — `"experimental": true`, `kind: psu`, catégorie Integrated circuits, `pinRoles {"V+":"OUT","GND":"GND"}`, nouveau bloc `regulator {in, dropout: 2, voltages}`, version `2026.10.0`. `.kompix`, index, README reconstruits ; `verify:kompix` 43/43.
3. ✅ **Moteur** : bloc `regulator` transporté (`catalog.mts` `CustomRegulator`, `kompixLibrary.ts`, `build-kompix.mjs`). Inspecteur : tension de sortie en liste fermée (5 ; 6 ; 8 ; 8,5 ; 9 ; 12 ; 15 ; 18 ; 24 V) et courant max (`maxcurrent`, 2 A par défaut).
4. ✅ **Modèle** : `psuOutVolts` (`model.mts`) remplace les 4 lectures `psuVolts ?? attrs.voltage`. Sortie = min(tension réglée, entrée − 2 V), 0 V sans entrée ; entrée lue sur une autre source `psu` (cascade) ou un rail de carte ; au-delà de `maxcurrent`, U × Imax / I (courant limité sur charge résistive).
5. ✅ **Banc** `verify:regulateur` (16 contrôles : catalogue, marge, entrée en l'air, cascade, effondrement, LED en aval) + cas `regulateur` dans `testkablix/_verify.mjs`.
6. ✅ **Fiche d'aide FR** `help/l78sxxcv/fr.md`. **Tests** `78xx-uno`, `78xx-pico`, `78xx-pico2` + ligne `testkablix/README.md`.
7. ℹ️ **Limites** : le courant tiré par le régulateur n'est pas compté sur sa source d'entrée ; pas de courant de repos ni d'échauffement ; la tension d'entrée n'est pas lue à travers un composant intermédiaire (résistance, diode) ; pas de signalement visuel de la marge insuffisante (la sortie baisse, c'est tout).
8. ⏳ Traductions (`l10n` ES / ZH, fiche d'aide EN / ES / ZH) : avant publication.

---

# v2026.10.2.228 — composant LM35A (Béta)
1. ✅ **Dessin** : groupe `LM35A` ajouté à `Composants2D.svg` (copie du boîtier de `DSB1820-CI`, inscription « LM35A », pattes Vs / Vout / GND). À déplacer sur la planche si Frank le souhaite : posé à 40 mm à droite du DS18B20.
2. ✅ **Bibliothèque** : entrée `lm35a` dans `kablix_components/_sources.json` — `"experimental": true`, catégorie Sensors, `analog-source`, curseur −55 à +150 °C, `expr` = `x * 0.01` (10 mV/°C), version `2026.10.0`. `lm35a.kompix`, index, README, vignette reconstruits ; `verify:kompix` 43/43.
3. ✅ **Fiche d'aide FR** `kablix_components/help/lm35a/fr.md` : 4 V minimum (VSYS sur Pico, pas 3V3), Vs/GND = températures positives, Vs/−Vs + R = −Vs / 50 µA = négatives, limites de la simulation. L'illustration `help/lm35a.webp` est ajoutée par `build-kompix` (pas de `_capture-part`, réservé aux composants natifs).
4. ✅ **Tests** : `lm35a-uno`, `lm35a-pico`, `lm35a-pico2` (via `_spec.mjs` + `_generate.mjs`, ces trois seulement) + ligne dans `testkablix/README.md`.
5. ℹ️ **Simulation** : sortie coupée à 0 V (pas de rail négatif dans le solveur) — le montage Vs / −Vs n'est pas reproduit ; l'alimentation à 4 V n'est pas contrôlée. Dit dans la fiche.
6. ⏳ Traductions (`l10n` EN-base déjà en place ; ES / ZH, fiche d'aide EN / ES / ZH) : avant publication.

---

# v2026.10.2.227 — brochage ☢ du Grove Shield Pico
1. ✅ **Poster `grove-pico`** : `Grove-Pico-Pi-Interne` extrait de `Composants2D.svg` en `src/webview/composants/interne/grove-pico-pinout.svg` (240×272 px, s = 1), copié par `esbuild.js` dans `dist/pinout/`. Pose `align` dans `pinout.mts`, calée sur I2C0.GND (60, 20) et D20.GND (180, 200) : écart ±0,5 px en x (le dessin de Frank fait 1 px de moins entre les deux).
2. ✅ `editor.mts` : taille nominale du shield (`GROVE_W` × `GROVE_H`) pour le calcul de pose.
3. ✅ Les 2 pastilles de repère supprimées de `Composants2D.svg`.
4. ✅ Banc `verify:pinout` : bloc grove-pico (pose + repères à moins de 1 px).

---

# v2026.10.2.226 — publication 2026.10.2 préparée (11 octobre 2026)
1. ✅ **Version 2026.10.2** : `package.json`, `package-lock.json`, CLAUDE.md (état), CHANGELOG daté du 11 octobre 2026 (déjà rangé par thèmes). ⏳ **Reste à Frank : empaquetage (`npm run package`) et publication** (`electropol-fr`). La `2026.10.1` étant déjà en ligne (5 octobre), la prochaine est bien la `2026.10.2`.
2. ✅ **Lot de traduction** : tous les ⏳ des lots .212 à .225 soldés. Interface FR / ES / ZH (`i18n*.mts`, `bundle.l10n.*.json`, `package.nls.*.json` : analyseur, points de journalisation, case « nouvelle fenêtre ») ; aide EN / ES / ZH (`USAGE.md` : points d'arrêt, fiche `sonde-logique.md`). `verify:i18n` vert.
3. ✅ Fiche FR `sonde-logique.md` : paragraphe « Arrêter la capture » en double retiré, section « nouvelle fenêtre » remise avant le pied de page.
4. ✅ **Trois bancs périmés remis d'équerre** (rouges sur `main` avant ce lot, code juste) : `verify:selection` (étiquette de défaut désormais bleue hors destruction, signatures `setFaulty`/`setFaultNote`, `BURN_NOTE` plus long), `verify:rfid` (`flashStatus` devenu `signalerMessage`), `verify:intellisense` (`python.languageServer` écrit à l'échelle de l'espace de travail ; le faux `vscode` refuse maintenant l'échelle dossier comme le vrai).

---

# v2026.10.1.225
1. ✅ **Multimètre : le « V » / « A » touchait le bord droit de l'écran** (Frank, 11/10). [multimetre-element.mts](src/webview/composants/multimetre-element.mts) : `DISPLAY_RIGHT` passe de 224 à 222 (−2 px du dessin, avant la division par le `scale` du texte). Pas de banc : réglage de position, à voir à l'œil.

---

# v2026.10.1.224
1. ✅ **`machine` et `time` soulignés dans un .py Pico** (Frank, VS Code isolé de démo `V:\DemoKablix`). Cause mesurée dans un VS Code vide avec Pylance + MicroPico : `cfg.update('python.languageServer', …, WorkspaceFolder)` LÈVE « does not support the folder resource scope » ; le `catch` global de `syncIntelliSense` avalait l'erreur et `typeCheckingMode` + `reportMissingModuleSource: none` (qui supprime le trait jaune des modules en `.pyi` seul) n'étaient jamais écrits. [intellisense.ts](src/intellisense.ts) : `languageServer` écrit à l'échelle `Workspace`, chaque réglage dans son propre `try`.
2. ℹ️ Pas de banc : l'API `vscode` n'existe pas hors VS Code. Vérifié par une extension jetable lancée dans un dossier vide (`typeshedPaths`, `extraPaths`, `typeCheckingMode`, `diagnosticSeverityOverrides` : OK ; `languageServer` : refusé au niveau dossier).
3. ℹ️ `V:\DemoKablix\.vscode\settings.json` : `reportMissingModuleSource` ajouté à la main (accord de Frank).

---

# v2026.10.1.223
1. ✅ **LED + résistance sur un GBF : rien ne s'allumait** (Frank, 11/10). Cause : `ledOn` ne connaît que des niveaux LOGIQUES (broche de carte, rail, alim) ; la sortie `Vs` du GBF, tension variable, n'en a pas. [model.mts](src/webview/diagram/model.mts) : `ledGbfFeed` (chemin LED → `Vs` + masse, 50 Ω de sortie, montage inversé) et `ledGbfBrightness` (courant moyen > 5 Hz, instantané en dessous, surintensité > 35 mA) ; [sim.mts](src/webview/sim.mts) : branche GBF dans le cas `led`. Réglage d'usine (5 Vpp, 0 V) : crête 2,5 V, LED rouge faible mais allumée.
2. ✅ [verify-gbf.mjs](scripts/verify-gbf.mjs) : 9 contrôles ; contre-épreuve sur l'ancien code : `ledGbfFeed is not a function`.

---

# v2026.10.1.222
1. ✅ **Objets masqués dans les Variables MicroPython** (Frank, « 16 servo + alim-pico2 » : Pin, i2c, pwm affichés — intérêt ?). Seul intérêt réel : l'état d'une broche (0/1), déjà réduit à `nom.value`. I2C/PWM : repr de configuration figé ; objet de bibliothèque (Grove16PWM) : adresse mémoire. [pydebug.ts](src/shared/pydebug.ts) : `__kx_simple` (nombres, textes, booléens, None, conteneurs) ; tout autre objet sans `.value()` est masqué. Les classes (`Pin`, `I2C`) l'étaient déjà.
2. ✅ [verify-debug-py.mjs](scripts/verify-debug-py.mjs) : lignes 13-17 en fin de boucle (`led`, `bus`, `pwm`), 2 contrôles (`led.value` = 0 ; ni `bus` ni `pwm` ni classe). Firmware réel, tout vert ; contre-épreuve sur l'ancien pydebug : `bus, pwm` affichés → échec.

---

# v2026.10.1.221
1. ✅ **Code du projet au premier plan** (Frank : clic sur un .projix → son code s'ouvre, ou passe devant s'il est déjà ouvert ; « ça ne marche pas à tous les coups »). Cause : seul `resolveCustomEditor` montrait le code (`revealPendingCodeFile`) ; un .projix déjà ouvert ne fait que réactiver son onglet. [projix-editor.ts](src/projix-editor.ts) : `onDidChangeViewState`, passage à actif après la première ouverture (drapeau `ouvert` dans le `finally` de la disposition) → [panel.ts](src/panel.ts) `revealCodeOnActivate(devientVisible)` : `revealSource(uri, true)`, rouvre si fermé, ni binaire ni fichier supprimé, garde `revealingCode` contre la boucle du focus rendu. Onglet déjà visible qui reprend seulement le focus (clic dans le simulateur) : un fichier du même dossier (.h, module .py) devant côté code n'est pas recouvert.
2. ✅ [verify-layout.mjs](scripts/verify-layout.mjs) section 15 bis : 5 contrôles de source, 76 au total, contre-épreuve 5 échecs. Pas de banc dans un vrai VS Code : à essayer en F5.
3. ⏳ Limite : un .projix DÉJÀ actif recliqué dans l'explorateur ne déclenche aucun événement côté extension — le code ne bouge pas dans ce cas précis.

**À vérifier par Frank**
- Deux projets ouverts : passer de l'un à l'autre (onglet ou explorateur) → le code de chacun passe devant. Code fermé → rouvert. Un .h du projet ouvert devant, clic dans Kablix → le .h reste.

---

# v2026.10.1.220
1. ✅ **Panneau I²C côté SDA** (Frank : « pas super clair ») : la liste SCL écrit les GPIO (`remplirSclI2c`) — broches SCL seulement (`roleBroche` : GP impair, A5, 21), une entrée par broche (deux pinces sur GP9 = une ligne, voie réglée ou devinée gardée), jamais la voie SDA ; repli sur les noms de voie si aucune broche reconnue. Broche voisine prioritaire sur le nom dans `partenaireI2c` (score jumelle 2 + nom 1).
2. ✅ **Panneau côté SCL** : `panneauDecodage(…, horlogeSeule)` — bus figé (infobulle « réglages sur la voie SDA ») + « Remove », plus de liste SCL, de valeurs ni de case bit.
3. ✅ Case « Bits » → « Bit » (Frank : invariable). Chaîne de base EN changée.
4. ✅ [verify-analyseur-i2c-pose.mjs](scripts/verify-analyseur-i2c-pose.mjs) : 12 contrôles (GP9/GP11 listés, GP10 et SDA exclus, panneau SCL réduit, « Bit ») ; contre-épreuve 5 échecs. verify-analyseur-bits suit « Bit ». analyseur, -rendu, -bits, -marqueurs, -voies-partagees, dictionnaires : verts.
5. ⏳ Traductions des chaînes nouvelles (« Bit », infobulle du bus figé) : avant publication. verify:i18n : 6 échecs déjà présents (traductions en attente).

---

# v2026.10.1.219
1. ✅ **Décodage I²C muet** (« 16 servo + alim-pico2 » : « ni décodage ni bits sur SDA »). Les 3 décodages du projet étaient faux : d1 SDA = SCL = voie 2, d2 tout sur la voie 7 (SCL), d3 SDA sur la voie 0 (GP9 = SCL). Cause : le « P » prenait TOUJOURS sa voie pour SDA, SCL vide ; le panneau proposait la voie de données comme horloge. [analyseur.mts](src/webview/analyseur.mts) : `roleI2c` (nom SDA/SCL, sinon broche : GP pair/impair, A4/A5, 20/21), `partenaireI2c` (nom explicite > broche jumelle), `nouveauI2c` à la pose et au passage à l'I²C dans le panneau ; « P » d'une voie SCL déjà décodée rouvre CE décodage ; `remplirVoies` exclut la voie de données des rôles.
2. ✅ Banc [verify-analyseur-i2c-pose.mjs](scripts/verify-analyseur-i2c-pose.mjs) : vraie page, vraie souris (CDP), échange LigneI2c réel ; pose depuis SCL puis depuis SDA, second « P », liste SCL. 8 contrôles, contre-épreuve `--ancien` en échec. Ajouté à `verify:all:serie`. analyseur, -rendu, -bits, -marqueurs, -i2c, -bulle, -restaure, -voies-partagees : verts.
3. ⏳ Les décodages déjà enregistrés dans un .projix ne sont pas réparés : à reposer à la main.

**À vérifier par Frank**
- « 16 servo + alim-pico2 » : retirer les 3 décodages, cliquer « P » sur SDA (ou SCL) → I²C ; trame et bits visibles sous SDA.

---

# v2026.10.1.218
1. ✅ **I²C visible dans l'analyseur** (« 16 servo + alim-pico2 » : 3 sondes, rien, « en attente du front de déclenchement »). Cause : ni rp2040js ni avr8js ne pilotent SDA/SCL, les échanges sont résolus au niveau protocole. Nouveau [i2c-fronts.mts](src/webview/engines/i2c-fronts.mts) (`LigneI2c` : START/START répété, octet + ACK/NACK, STOP, morceaux chaînés dans le temps comme uart-fronts). [pico.mts](src/webview/engines/pico.mts) : fronts versés par les gestionnaires I²C avant `complete*`, seulement si la broche est en fonction F3 ; période = sclHigh+sclLow. [avr.mts](src/webview/engines/avr.mts) : idem sur les événements TWI (A4/A5 Uno, 20/21 Mega, `sclFrequency`). Broches synthétisées exclues du relevé GPIO.
2. ✅ Banc [verify-analyseur-i2c.mjs](scripts/verify-analyseur-i2c.mjs) (Uno registres TWI + PCA9685, NACK, lecture, 100 kHz ; Pico 1 et 2 en vrai MicroPython avec la lib grove_16_channels_pwm, décodage START/0x7F/STOP). Ajouté à `verify:all:serie`. Contre-épreuve : 14 échecs sur l'ancien code.
3. ✅ **Sondes reliées par un fil grises à l'arrêt** : `stopRun` → `editor.resetVisuals()` recrée chaque composant et efface `relie`. [sim.mts](src/webview/sim.mts) rappelle `colorerSondesReliees()` juste après.
4. ✅ **La sonde prend la couleur du fil** (cordon sur sa pointe, sinon fil déjà relié à la patte sous la pointe), à la première attribution de voie seulement (la voie ne change plus ensuite, règle inchangée). Correspondance écrite à la main dans [voies-couleurs.mts](src/webview/voies-couleurs.mts) `voiesProchesDuFil` (jaune → ambre, orange → orange, bleu → bleu puis turquoise…), distance de teinte pour une couleur libre `#rrggbb`, rien pour noir/blanc/gris → première voie libre. Jamais deux sondes de même teinte. [editor.mts](src/webview/diagram/editor.mts) `voieDuFil`.
5. ✅ Banc [verify-sonde-fil.mjs](scripts/verify-sonde-fil.mjs) : sections 8 (couleurs de fil, pose sur patte câblée) et 9 (resetVisuals efface `relie` + contrôle de source de `stopRun`) ; 29 contrôles, contre-épreuve 9 échecs. souris, sonde-dessus, crochet, align, analyseur, wirecolor, diagram : verts.

**À vérifier par Frank**
- « 16 servo + alim-pico2 » : SDA/SCL s'affichent et se décodent ; à l'arrêt, SD1/SD2 gardent leur couleur.
- Nouvelle sonde reliée par un cordon jaune → ambre ; posée sur une patte où arrive un fil bleu → bleue.

---

# v2026.10.1.217
1. ✅ **Points d'arrêt complets, Arduino et Pico** (demande de Frank, 07/10/2026) : condition, nombre d'accès (`hitCondition`) et message de journal (`logMessage`) de VS Code. [panel.ts](src/panel.ts) transmet les trois champs ; règles communes dans [breakpoints.mts](src/webview/engines/breakpoints.mts) (nombre seul = `==`, comme debugpy ; compteur compté sur condition vraie, conservé quand la liste change).
2. ✅ **Arduino** : la condition était IGNORÉE (arrêt à chaque passage). Évaluateur C [cexpr.mts](src/webview/engines/cexpr.mts) sur les variables lisibles (globales, `notes[i]`, `p1.x`, opérateurs C, `HIGH`/`LOW`, court-circuit `&&`/`||`/`?:`) — [avr.mts](src/webview/engines/avr.mts) `arretVoulu()`. Locales : non lisibles, donc erreur explicite.
3. ✅ **Pico** : préambule [pydebug.ts](src/shared/pydebug.ts) — condition évaluée avec les globales ET les locales de la ligne, compteur, message `\x1bKL{json}` filtré du moniteur. Que des points de journalisation : pas de rejeu silencieux (le programme relancé s'affiche tout de suite).
4. ✅ **Sortie « Kablix — Logpoints »** (OutputChannel, pas de session de débogage VS Code donc pas de console de débogage) : `fichier:ligne  message`, erreur de condition écrite une fois. Relais par le worker (`debugLog`).
5. ✅ Bancs : [verify-points-arret.mjs](scripts/verify-points-arret.mjs) (règles, évaluateur C, préambule exécuté par MicroPython Unix — 10 contrôles de bout en bout, contre-épreuve rouge 7/10) ; [verify-debug-avr.mjs](scripts/verify-debug-avr.mjs) « Règles VS Code » (10 contrôles sur un vrai croquis compilé, contre-épreuve rouge 9/10). ⚠ Cloud : avr-gcc Ubuntu (7.3) produit un DWARF illisible par son objdump sans `-gdwarf-2` (enveloppe locale pour le banc, rien de changé dans Kablix) ; firmware Pico absent (micropython.org refusé) → PicoEngine pas rejoué de bout en bout.
6. ✅ Aide : [USAGE.md](docs/fr/USAGE.md) § Déboguer (expression, nombre d'accès, message de journal).
7. ⏳ Chaînes EN `Kablix — Logpoints`, `Breakpoint error: {0}` et `docs/en/USAGE.md` : traduction à la publication.

**À vérifier par Frank**
- Uno : point d'arrêt conditionnel `compteur > 10` dans `loop()` ; puis nombre d'accès `5` ; puis message `c={compteur}` (onglet Sortie « Kablix — Logpoints », la simulation ne s'arrête pas).
- Pico : mêmes essais en Python, avec une variable locale de fonction dans la condition ; un point de journalisation posé PENDANT l'exécution relance le programme sans le masquer.

---

# v2026.10.1.216
1. ✅ **Flèches « différente »** remplies du bleu du bouton « Noms » actif (`--vscode-button-background`, texte `--vscode-button-foreground`), au lieu de la couleur d'activité.
2. ✅ **⇤ ⇥ ⇼ ⤓** en 1,35 em et en gras. ⚠ Rendu non vu dans VS Code (thème de Frank) : à confirmer.

---

# v2026.10.1.215
1. ✅ **Flèches « différente »** : couleur = pastille de la barre d'activité (`--vscode-activityBarBadge-background`, repli `activityBar-activeBorder`). Le bleu lien du .214 était trop proche du texte courant.
2. ✅ **⇤ ⇥** (`#debut`, `#fin`) aux deux bouts : début / fin de la capture au bord de la vue, zoom inchangé, suivi coupé.
3. ✅ **⇼ (toute la capture) et ⤓ (suivre)** à la place des textes, **séparateur** après ⇥ ; listes `#horloge` (8,5 em) et `#profondeur` (11,5 em) à largeur fixe.
4. ✅ **DHT, option C** : la trame s'ouvre sur la PRESENCE (le départ de 18 ms n'ouvre une trame que si le capteur ne répond pas) ; `Annotation.calageMs` + `calagesDeTrame` : ⏮ ⏭ cadrent PRESENCE → fin des 40 bits (+10 %). Le déclenchement « début de trame » s'arrête aussi sur la PRESENCE. Bancs : verify-analyseur, -trames.
5. ⬜ **Couleur du texte des onglets (Kablix et analyseur)** : aucun changement de ma part ne la touche (relu : titres de panneau, CSS, `colorCustomizations` absents). Piste : décoration git de VS Code sur le .projix modifié (tab orange/vert) — à confirmer avec Frank.
6. ⏳ Chaînes EN nouvelles (⇤ ⇥, aria-labels) : traduction à la publication.

---

# v2026.10.1.214
1. ✅ **Bouton de capture unique** `#capture-bouton` entre ◀ et ▶, sans texte : ■ en cours, ↻ arrêtée ou pleine (remplace ↻ Restart et ⏹ Stop). Relancer en plein run = ■ puis ↻.
2. ✅ **Flèches de trame** : ⏮ ⏭ du milieu = TOUTES les trames (`debutsDeTrame`) ; ⏮ ⏭ de couleur (`--vscode-textLink-foreground`) aux extrémités = trame DIFFÉRENTE (`changementsDeTrame`). Trames toutes identiques : pas de saut, bandeau `#avertissement` en gras (couleurs d'alerte du thème, 5 s) « All frames are identical. ». Le seuil de rafale du .213 est retiré (plus utile). Bancs : verify-analyseur, -trames (31), -profondeur (37).
3. ✅ **Case « Ouvrir l'analyseur dans une nouvelle fenêtre »** (propriété `fenetre` de la sonde) : réglage GLOBAL `kablix.analyseurNouvelleFenetre`, partagé par toutes les sondes, jamais écrit dans le projet ; ouverture via `workbench.action.moveEditorToNewWindow`. ⚠ Taille et position : l'API des extensions ne les lit ni ne les fixe — c'est VS Code qui les choisit. ⚠ Non rejoué dans VS Code (conteneur cloud) : à essayer.
4. ⏳ Chaînes EN nouvelles (flèches, bouton, bandeau, case, réglage) : traduction à la publication ; `verify:i18n` rouge sur ces seules clés.
5. 💬 DHT : disproportion 18 ms de départ / bit de 50-70 µs — pistes à discuter avec Frank, rien de fait.

---

# v2026.10.1.213
1. ✅ **⏮ ⏭ sur les trames identiques espacées** : `changementsDeTrame` ne saute une trame identique à la précédente que dans une rafale (< 50 ms entre deux débuts, `RAFALE_TRAMES_MS`) — [analyseur-decodage.mts](src/webview/analyseur-decodage.mts). Cause : un DHT (ou DS18B20, I²C relu…) répond la même valeur à chaque lecture ; toutes les trames suivantes passaient pour des répétitions et ⏭ ne bougeait plus. Banc : six protocoles × trois trames à 500 ms ([verify-analyseur.mjs](scripts/verify-analyseur.mjs)), contre-épreuve rouge sur l'ancien décodeur, DMX en rafale toujours replié. ⚠ Le firmware Pico n'est pas dans le conteneur cloud : le DHT sur Pico n'a pas été rejoué de bout en bout, seulement des trames fabriquées (via le moteur DHT22).
2. ✅ **Bouton ⏹ Arrêter la capture** ([analyseur-panel.ts](src/analyseur-panel.ts), [analyseur.mts](src/webview/analyseur.mts), `AnalyseurCapture.arreter()`) : la simulation continue, la mesure est figée, ↻ repart. Banc [verify-analyseur-profondeur.mjs](scripts/verify-analyseur-profondeur.mjs) (vrai clic, 39 contrôles), contre-épreuve rouge. ⏳ Chaînes EN `Stop capture`, `Capture stopped: {0} kept. …`, info-bulle : traduction FR en attente de la publication.

**À vérifier par Frank**
- DHT11 et DHT22 sur Pico, valeurs fixes : ⏭ passe d'une lecture à la suivante.
- DS18B20 (1-Wire), Pico et Uno : un saut par RESET.
- I²C : un saut par transaction (le START répété n'ouvre pas de trame).
- SPI avec CS, puis sans CS (une trame par salve d'horloge).
- UART : un saut par groupe de caractères séparés d'un silence.
- DMX (DmxSimple) : toujours trois sauts rouge / cyan / rouge, pas 490.
- ⏹ : la courbe se fige, la simulation tourne ; ↻ repart ; un déclenchement posé après l'arrêt se cherche dans la mesure.

---

# v2026.10.1.212 — 2026.10.1 PUBLIÉE (5 octobre 2026)
1. ✅ Publiée par Frank. CLAUDE.md : dernière version en ligne `2026.10.1`, prochaine `2026.10.2` (CHANGELOG : ouvrir `## 2026.10.2 (prochaine publication)` au prochain lot).

---

# v2026.10.1.211 — publication 2026.10.1 préparée (5 octobre 2026)
1. ✅ **Version 2026.10.1** : `package.json`, `package-lock.json`, CLAUDE.md (état), CHANGELOG daté du 5 octobre 2026 et rangé par thèmes.
2. ✅ **README FR / EN / ES / ZH** : trois fonctions ajoutées (résistance qui rougit, relecture du code face au schéma, succès).
3. ✅ **Lot de traduction** : badges (« Niveau logique » + sa phrase, « Aucun badge pour l'instant », corrections de Frank : n°4, 7, 9, 10 « Deux fois ») en FR / ES / ZH — clés EN alignées dans [succes.mts](src/webview/succes.mts) ; `verify:i18n` 17/17.
4. ✅ **Guides** : [docs/fr](docs/fr/USAGE.md) et [docs/en](docs/en/USAGE.md) corrigés (ligne « Niveau logique » manquante, « Deux fois ») ; ES et ZH (relecture du code, succès, fiche résistance) traduits.
5. ✅ [roadmap.md](roadmap.md) : pistes 1 à 6 (faites) retirées.

---

# v2026.10.0.210
1. ✅ **Point 1 de la feuille de route (consommation en temps réel) : déjà fait** en v2026.9.7.179 (`consommation.mts`, courbes « Board current » / « Charge used », veille AVR et Pico). Le tableau de [roadmap.md](roadmap.md) disait encore « À faire » pour les n°1 et n°2 : corrigé en « Fait (v2026.9.7.179) ».
2. ✅ **Bouton de vitesse de simulation (lapin, aigle…) sur fond blanc** : `.canvas-controls__speed` (fond `#fff`, bordure `#b8b8b8`, texte `#1f1f1f`) — [styles.css](media/styles.css).
3. ✅ **Badges, traductions FR relues par Frank** : n°4 Sans attendre, n°7 Le bon calibre, n°9 Premier nuage de fumée, n°10 renommé « Deux fois » — [i18n.mts](src/webview/i18n.mts), CHANGELOG. ⬜ « Logic level » (n°2) n'a pas encore de traduction FR.

---

# v2026.10.0.209
1. ✅ **Zone des messages tout en haut du panneau Variables** (avant l'en-tête, sous le bouton de repli) — [webview-html.ts](src/webview-html.ts), [styles.css](media/styles.css).
2. ✅ **Messages non destructeurs** : fond `#95C9F0`, texte `#215F9A` (panneau, étiquettes du schéma, flèche de broche). Destructeurs inchangés (jaune sur rouge).
3. ✅ **Boutons de Kablix sur fond blanc** quel que soit le thème : `.toolbar button`, `.toolbar__file`, `.canvas-controls__btn` (fond `#fff`, texte `#1f1f1f`, bordure `#b8b8b8`). Inchangés : boutons à icône nue de la barre (transparents), boutons `primary` / gomme (bleus), listes déroulantes. ⚠ Rendu vu sur une page de test avec thème sombre, pas dans VS Code.

---

# v2026.10.0.208
1. ✅ **Tous les messages de défaut dans la zone du bas du panneau Variables** (plus dans la barre d'état) : `signalerMessage(texte, destructif)` ([sim.mts](src/webview/sim.mts)) pour les `say` / `blame` (Hall, collecteur ouvert, photo, relais, moteur), ampèremètre, diode de roue libre, puce, batterie faible, lecteur UART, erreur de câblage au lancement, araignée, linter, boucle bloquante. Restent en barre d'état : les raisons d'ARRÊT (alimentation refusée, batterie vide, carte qui ne démarre pas) — la simulation s'arrête, le panneau se referme.
2. ✅ **Couleurs** : destructeurs (`Motor overvoltage: it burned out`, puce surtendue, et les étiquettes de `markBurned`) en jaune sur rouge ; le reste aux couleurs du thème (`--vscode-editorWidget-*`). Étiquettes du schéma : même règle (`setFaulty(…, destructive)`, classe `part__fault--destructif`) ; elles RESTENT sur le schéma.
3. ✅ **Coins arrondis** : 8 px sur les messages du panneau et sur les étiquettes du schéma.
4. ✅ Banc verify-fleche-broche : 24 contrôles (couleurs mesurées dans Chrome). ⚠ Un message de la zone reste jusqu'à l'arrêt/au relancement même si le défaut est corrigé en route.

---

# v2026.10.0.207
1. ✅ **Flèche vers la broche en cause** ([editor.mts](src/webview/diagram/editor.mts) `setFaultyPin`, `placePinArrow`, `pinGeometry`) : posée côté extérieur de la pièce (axe dominant), pointe vers la broche, dans la couche des défauts ; retirée avec le défaut / `clearFaults`.
2. ✅ **Étiquette d'erreur contre la broche** : `placeFaultNote` la range au bout de la flèche quand une broche est en cause (`faultPinAnchor`), sinon à droite de la pièce comme avant.
3. ✅ **Erreurs du code hors de la barre d'état** : constats du linter et boucle bloquante vont dans `#debug-errors`, partie basse du panneau Variables (colonne flex, jaune sur rouge, panneau déplié si replié) — [sim.mts](src/webview/sim.mts) `signalerErreurCode`, [styles.css](media/styles.css), [webview-html.ts](src/webview-html.ts). Effacées à chaque lancement et à l'arrêt ; la console les garde.
4. ✅ Banc [verify-fleche-broche.mjs](scripts/verify-fleche-broche.mjs) (Chrome, 18 contrôles, dans `verify:all:serie`) ; rendu vu en capture. ⚠ Seules les erreurs du linter / boucle bloquante sont déplacées : les autres messages (câblage, composants grillés) restent dans la barre d'état. ⏳ Aucune chaîne nouvelle.

---

# v2026.10.0.206
1. ✅ **Banc [verify-niveau-logique.mjs](scripts/verify-niveau-logique.mjs)** (9 contrôles, dans `verify:all:serie`) : `pontsNiveauLogique` reconnaît un PIR 5 V + pont 1k/2k sur un Pico, et rien pour : sortie en direct, pont trop faible ou trop fort, capteur non alimenté ou en 3,3 V, Uno.

---

# v2026.10.0.205
1. ✅ **Récap des badges** : le panneau ne montre que les badges obtenus ([sim.mts](src/webview/sim.mts) `renderSuccesPanel`, mot « No badge yet » si aucun).
2. ✅ **Annonce** : disparaît après 5 s ou au premier clic dans Kablix (hors le clic qui l'a provoquée : comparaison `e.timeStamp`).
3. ✅ **Plus de bouton 🏅** : entrée « 🏅 Succès » dans le menu hamburger ([webview-html.ts](src/webview-html.ts)) ; aide FR mise à jour.
4. ✅ **« Broche 14 (A0) »** : `nomCode` de [linter.mts](src/webview/linter.mts) (54 sur Mega).
5. ✅ **Broche en cause signalée** : `setFaultyPin` ([editor.mts](src/webview/diagram/editor.mts)), pastille rouge pulsante `.pin--faulty` ; constats du linter et boucle bloquante.
6. ✅ **Badge « Niveau logique »** : `pontsNiveauLogique` ([model.mts](src/webview/diagram/model.mts)) lit la tension en amont sur la netlist (alimentation du capteur : rail carte ou alim de labo), le Thévenin donne l'aval ; badge si le pont existe, aval entre 2 V et 3,6 V, carte intacte après 2 s. Catalogue : 16 badges.
7. Bancs : `verify:succes` (91), `verify:linter` (78) ; contre-épreuve faite (échec sur l'ancien code). ⏳ Traductions : « No badge yet », « Logic level » + phrase, ligne « Niveau logique » du tableau (EN/ES/ZH). ⚠️ Pulsation de la broche et annonce non vues à l'œil.

---

# v2026.10.0.204
1. ✅ **Pavé jaune parasite au démarrage** : `.succes-toast { display: flex }` écrasait l'attribut `hidden` → pavé vide visible. Règle `.succes-toast[hidden]` ajoutée ([styles.css](media/styles.css)).
2. ✅ **Étiquette de défaut sur la broche fautive** : [editor.mts](src/webview/diagram/editor.mts) `setFaultNote` posait l'étiquette sur une mesure de `.part__selbox` périmée au lancement ; `placeFaultNote` la replace à 0, 150 et 500 ms. ⚠ Cause supposée, non reproduite en Chrome headless : à confirmer par Frank en F5.

---

# v2026.10.0.203
1. ✅ **Bancs rouges soldés** (« Règle tout ce qui est rouge ») : `verify:all` entièrement vert dans le conteneur avec Chrome.
    1. **Traductions des lots .198 à .201** (demandées par Frank, donc faites avant publication) : relecture du code, pièges, 15 badges (titres et phrases), panneau, annonce, `Achievements` — FR / ES / ZH (`i18n*.mts`, bundles l10n, `package.nls.*` `kablix.config.lintCode`) ; aide EN : relecture du code, pièges, Succès, bouton 🏅, fiche résistance (échauffement).
    2. **Banc périmé** `verify-simspeed` : suivait l'ancien code du menu de vitesse (`vitesseChoisie()`, `appliquerVitesse`).
    3. **Banc** `verify-analyseur-onewire-glisse` : accepte aussi la forme courte (`court`) d'un octet, que la vue écrit quand le texte long ne tient pas (dépend de la police).
    4. **Banc** `verify-creator-ui` : `ProgramFiles` absent hors Windows.
    5. **Correction** [compiler.ts](src/compiler.ts) `firstErrorLine` : le nom de fichier d'une erreur gcc est extrait aussi bien d'un chemin Windows (`\`) que Linux (`/`), quelle que soit la machine.
2. ⏳ Reste à traduire en EN/ES/ZH : rien de ces lots.

---

# v2026.10.0.202
1. ✅ **Bancs à Chrome jouables dans le conteneur cloud** (demande de Frank) : 112 bancs cherchaient Chrome aux seuls chemins Windows ; ils lisent maintenant `CHROME_PATH`, puis `/opt/pw-browsers/chromium`, avant les chemins Windows. Sans effet sur le PC de Frank. `CHROME_PATH=/opt/pw-browsers/chromium npm run verify:all` : 14 bancs de plus se jouent (souris, analyseur, panneaux…) ; restent rouges ici : `compiler`, `creator-ui` (registre Windows), `simspeed`, `analyseur-onewire-glisse` (1 contrôle), plus `i18n` et `help-bars` (traductions ⏳, attendu).
2. ✅ [CLAUDE.md](CLAUDE.md) : la consigne « bancs à vraie souris » mentionne le conteneur.

---

# v2026.10.0.201
1. ✅ **Succès / badges** (feuille de route n°6, choix de Frank : tout sauf « Niveau logique », stockage global, panneau + annonce) : [succes.mts](src/webview/succes.mts) (module pur : 15 badges, `SuiviSucces`, état conservé) ; [sim.mts](src/webview/sim.mts) (`succesLancement` / `succesTick` / `succesArret`, fronts comptés à chaque image, annonce, panneau 🏅) ; [panel.ts](src/panel.ts) (`globalState` `kablix.succes`, message `succesSave`) ; analyseur → hôte → page pour « Bus maîtrisé » ([analyseur.mts](src/webview/analyseur.mts), [analyseur-panel.ts](src/analyseur-panel.ts)) ; [editor.mts](src/webview/diagram/editor.mts) `proprete()` ; interface ([webview-html.ts](src/webview-html.ts), [styles.css](media/styles.css)). `piegesExecution` renvoie aussi les broches en interruption.
2. ✅ Banc [verify-succes.mjs](scripts/verify-succes.mjs) (76 contrôles, ajouté à `verify:all:serie`) : chaque badge sur son fait et seulement sur lui, « rien pour rien » (une minute devant l'écran : aucun badge), état relu filtré, câblage. Contre-épreuve faite : sans le code, le banc échoue.
3. ✅ Fiche d'aide FR : « Succès (badges) » dans [USAGE.md](docs/fr/USAGE.md).
4. ⏳ **Traductions** : bullet « 🏅 succès » de la barre de simulation (`verify:help-bars` rouge côté EN en attendant, attendu), titres et phrases des 15 badges ([succes.mts](src/webview/succes.mts)), `Achievements` / `Badge earned` / `Proof of mastery` / `Effort and process`, USAGE EN/ES/ZH. `verify:i18n` rouge en attendant (attendu).
5. ⬜ **« Niveau logique »** (capteur 5 V lu par un Pico à travers un pont diviseur) : non fait, il faut connaître la tension en amont du pont. À reprendre avec Frank.
6. ⚠️ Rendu du panneau et de l'annonce non vu à l'œil ; les gestes (clic sur 🏅) ne sont pas prouvés par un banc à vraie souris (Chrome absent du conteneur).

---

# v2026.10.0.200
1. ✅ **Dégradation thermique** (feuille de route n°5) : `resistorHeat` / `HEAT_START` ([model.mts](src/webview/diagram/model.mts)) = (P/Pmax − 0,5) / 0,5 borné à [0, 1] ; `resistorPowers` renvoie `heat` ; [resistor-element.mts](src/webview/composants/resistor-element.mts) : propriété `heat`, corps teinté (`sepia` + `saturate` + `hue-rotate`) et halo croissant, rien une fois grillée ; [sim.mts](src/webview/sim.mts) alimente `heat` à chaque frame et refroidit à l'arrêt / au lancement (`refroidirResistances`). Résistances seulement (choix 4a).
2. ✅ Banc [verify-chaleur.mjs](scripts/verify-chaleur.mjs) (17 contrôles, ajouté à `verify:all:serie`). Contre-épreuve faite : sur l'ancien code il échoue.
3. ✅ Fiche d'aide FR [resistor.md](docs/fr/composants/resistor.md) : paragraphe « Avant d'exploser, elle chauffe ».
4. ⏳ **Traductions** : fiche `resistor.md` EN/ES/ZH.
5. ⚠️ Rendu (teinte, halo) non vérifié à l'œil : à confirmer par Frank sur une ¼ W à 0,2 W.

---

# v2026.10.0.199
1. ✅ **Pièges à code** (feuille de route n°4) : [linter.mts](src/webview/linter.mts) `piegesExecution` (boucle d'attente vide sur une broche, Arduino et MicroPython) ; [sim.mts](src/webview/sim.mts) `armerPieges` : la broche en l'air (`read-unwired`) oscille (`setInput` / `setAnalog` aléatoires, 120 ms) ; la boucle bloquante est signalée après 3 s simulées sans mouvement (broche attendue au niveau bloquant, aucune broche pilotée qui bouge, pas de sortie série, pas de veille). Cadre rouge + console + barre d'état, jamais bloquant ; même réglage `kablix.lintCode`.
2. ✅ Banc [verify-linter.mjs](scripts/verify-linter.mjs) : 73 contrôles (A7 : motifs C++ / Python, doute = rien, câblage). Contre-épreuve faite : `git stash` du code, le banc échoue.
3. ✅ Fiche d'aide FR : « Pièges à l'exécution » dans [USAGE.md](docs/fr/USAGE.md).
4. ⏳ **Traductions** : chaînes « stuck waiting » (`sim.mts`), USAGE EN/ES/ZH.

---

# v2026.10.0.198
1. ✅ **Linter électronique** (feuille de route n°3) : [linter.mts](src/webview/linter.mts) relit le code (Arduino et MicroPython) face au schéma au clic sur ▶. Cinq contrôles : `analogWrite` sans PWM, broche lue sans `pinMode`, broche lue ou pilotée sans rien de branché, composant câblé sur une broche jamais utilisée. Cadre rouge + étiquette ([sim.mts](src/webview/sim.mts) `runLinter`), lignes dans la console, jamais bloquant ; réglage `kablix.lintCode`. L'hôte envoie le texte du code avant le lancement ([panel.ts](src/panel.ts)).
2. ✅ Banc [verify-linter.mjs](scripts/verify-linter.mjs) : 52 contrôles, dont zéro faux positif sur les 87 projets de testkablix (seule trouvaille réelle : GP13 câblé et inutilisé dans `mesure-pico`). Contre-épreuve faite (broche PWM faussée, câblage retiré : le banc échoue).
3. ✅ Fiche d'aide FR : « Relecture du code face au schéma » dans [USAGE.md](docs/fr/USAGE.md).
4. ⏳ **Traductions** : chaînes du linter (`linter.mts`, « Code check »), réglage `kablix.lintCode` (nls fr/es/zh), USAGE EN/ES/ZH.
5. ✅ Suite : n°4 livré en .199.

---

# v2026.10.0.197
1. ✅ **2026.10.0 publiée** (Frank, 03/10/2026). CLAUDE.md : état à jour ; CHANGELOG ouvert sous `## 2026.10.1 (prochaine publication)`.

---

# v2026.10.0.196
1. ✅ **Publication renommée 2026.9.8 → 2026.10.0** (changement de mois, règle calver) : [package.json](package.json) `version` 2026.10.0, `buildNumber` 196 (lock suit) ; titre du CHANGELOG ; commentaires « Lot de traduction » des trois [i18n](src/webview/i18n.mts) ; état du CLAUDE.md. Les sections ci-dessous gardent leur numéro d'époque (historique).
2. ⏳ **Reste à Frank** : empaqueter et publier. Après publication : état du CLAUDE.md (« dernière version en ligne `2026.10.0` »), ouvrir `## 2026.10.1 (prochaine publication)`.

---

# v2026.9.8.195
1. ✅ **CHANGELOG réorganisé par thèmes** (« tu n'as pas tenu compte de la règle du changelog ») : la section 2026.9.8 est rangée en thèmes gras dans Nouveauté / Modification / Correction (Piles, Consommation, Traceur, Simulation, Composants ; Transistors, Gestionnaire, Chargement ; Piles et consommation, Affichage et analyseur, Traductions, Pico 2). Entrées des lots .190 à .194 ajoutées (battery life, pile seule, pile explosée recâblable, Béta, Pico 2 en RAM). Règle inscrite dans [CLAUDE.md](CLAUDE.md) et dans la mémoire du projet.
2. ✅ **Publication 2026.9.8 préparée** : [package.json](package.json) `version` 2026.9.8, `buildNumber` 195 (lock suit) ; CHANGELOG daté du 3 octobre 2026 ; état du CLAUDE.md.
3. ✅ **Lot de traduction** : tous les ⏳ de .190 à .194 soldés.
    1. [i18n.mts](src/webview/i18n.mts) (FR) + [i18n-es.mts](src/webview/i18n-es.mts) + [i18n-zh.mts](src/webview/i18n-zh.mts) : 15 chaînes du traceur, de la consommation, des piles, de la simulation sans code et du refus d'alimentation ; `Capacity (mAh)` ; trois explications de composant grillé jamais traduites (`This board was destroyed…` Pico 5 V, pile en court-circuit, carte sur pile 9 V) ; es/zh : `Batteries`, `Vgs(th) max (V)`, `Max power (W)`.
    2. `l10n/bundle.l10n.{fr,es,zh-cn}.json` : mise en garde des piles (titre, phrase, 9 règles), `Custom…`, vitesse libre ; es/zh : `Beta` (remplace `Experimental`, retirée) et la règle des piles.
    3. Aide EN/ES/ZH : USAGE (consommation de la carte, piles, plages d'entrée, court-circuit, vitesse et fenêtre libres, « Béta »), `powerbank.md`, `transistor.md` (trois MOSFET niveau logique).
    4. Bibliothèque : pile-4aa, pile-9v, pile-cr2032 et batterie-lipo en **2026.10.0** (bloc `l10n` fr/es/zh dans `_sources.json`, fiches en/es/zh). Fiches FR de la 4 × AA et de la 9 V corrigées : sur VSYS/VBUS d'une Pico la carte **grille** (elles disaient « Refusé »). Paquets et index reconstruits ; images d'origine remises (le Chromium du conteneur les redessinait autrement).
4. ✅ **README** (FR/EN/ES/ZH) : fonction « Piles, batteries et autonomie », catégorie Piles / Batteries, Divers passé à 2 composants.
5. ✅ Vérifs : `verify:i18n` 17/17, `verify:docs`, `verify:kompix` 43/43 verts ; typecheck, construction et `verify:all` : voir le message de livraison.
6. ⏳ **Fiche transistor** (FR/EN/ES/ZH) : la propriété « Puissance max » et le Vgs(th) max (lot .194) n'y sont pas décrits. À ajouter si tu veux.
7. ⏳ **Reste à Frank** : empaqueter et publier. Publication faite un autre jour : remplacer la date du CHANGELOG. Après publication : état du CLAUDE.md (« dernière version en ligne `2026.9.8` »), ouvrir `## 2026.9.9 (prochaine publication)`.

---

# v2026.9.8.194
1. ✅ **Pile explosée : recâblage**. Pas reproduit (les broches d'une pile grillée restent atteignables : test de survol Chrome, Power bank et pile de bibliothèque). Cause probable : le marquage « grillé » (cadre rouge, explosion, hissage z=70) restait collé à la pile, sans jamais s'effacer hors d'un nouveau lancement. [sim.mts](src/webview/sim.mts) `pilesExplosees` / `effacerPilesExplosees()` : effacé dès que fils ou pièces changent, et au lancement. Banc verify-batterie (+4 ; sans le correctif : échec). ⬜ À essayer chez toi ; si ça bloque encore, envoie le schéma.
2. ✅ **Béta à la place d'expérimental** : pastille du gestionnaire (`Beta` / FR `Béta`), aide FR, banc verify-kompix ; clé `Experimental` de es/zh devenue `Beta` : ⏳ avec les traductions. Mémoire du projet mise à jour. Le drapeau `"experimental"` du JSON ne change pas.
3. ✅ **Transistors : Vgs(th) max et Pmax** dans la liste et la ligne du modèle posé ([transistors.mts](src/webview/diagram/transistors.mts) `pmax`, `puissanceTexte`) ; propriété « Max power (W) » ([catalog.mts](src/webview/diagram/catalog.mts)). Pmax = fiches usuelles à 25 °C (TO-92 625 mW, BC54x 500 mW, BC639/640 800 mW, BD911/912 90 W, BS170 830 mW, IRF530 88 W, IRL540N 140 W, IRLZ34N 68 W, IRL1004 200 W). Vgs(th) « valeur max » : BS170 2,1 → 3 V, IRF530 3,5 → 4 V (les trois logiques restent à 2 V). verify-transistor : 190 OK, accepte `CHROME_PATH`, 4 échecs sur l'ancien code. ⬜ Vérifie les valeurs Pmax à ta convenance.
4. ⏳ Traductions avant publication : `Beta` (es/zh), `Vgs(th) max (V)`, `Max power (W)` (déjà en FR dans i18n.mts).

---

# v2026.9.8.193
1. ✅ **« Battery life » qui oscillait de 79 à 84 j** (`consommation-pico`, 2 s éveillée / 2 s en veille). Cause : la fenêtre de lissage fixe de 5 s était plus courte que la période du programme. [consommation.mts](src/webview/consommation.mts) `LisseurCourant` : la fenêtre grandit avec le temps simulé (5 s → 10 min). Banc [verify-batterie.mjs](scripts/verify-batterie.mjs) : écart < 1 % après 8 min ; l'ancien code donne 9,2 à 13,1 mA (échoue).
2. ✅ **Pile 9 V posée seule : « consomme comme une Uno »**. Cause probable (pas reproduit dans ton fichier) : sans carte sur le schéma, la simulation à vide (lot .192) tournait sur un Uno par défaut et traçait « Board current » / « Charge used ». [sim.mts](src/webview/sim.mts) `majConsommation` : plus de courbes de carte sans carte posée. Le modèle, lui, ne voyait déjà aucune alimentation (vérifié : `alimentationDeLaCarte` = null, `psuLoadAmps` = 0 pile non câblée). ⬜ Si ça persiste avec une carte posée, envoie le schéma.
3. ✅ **Mise en garde des piles** : deux points à la fin (« Règle à suivre impérativement quand on utilise des piles et des batteries : » / EN avec « : » aussi). Clé EN changée : les autres langues (es/zh) ⏳ avec le lot de traductions.
4. ✅ **MOSFET IRL540N, IRLZ34N, IRL1004** (TO-220, GDS, Vgs(th) 2 V) dans [transistors.mts](src/webview/diagram/transistors.mts) ; fiche FR ; banc verify-transistor (+1, 186 OK).
5. ✅ **Vgs(th) et sortie de Pico** : déjà pris en compte par le modèle (grille tenue par une broche : le rail logique de la carte, 3,3 V sur Pico, est comparé à Vgs(th)). Avec 2 V, les trois nouveaux s'ouvrent sous 3,3 V ; l'IRF530 (3,5 V) reste bloqué.

---

# v2026.9.8.192
1. ✅ **Simulation sans code** (« si pas de carte ou pas de code : pas de simulation »). Cause : sans fichier choisi ni éditeur actif, [panel.ts](src/panel.ts) `compileActiveFile` s'arrêtait sur « no active file to compile ». Maintenant l'hôte envoie `runBlank`, et [sim.mts](src/webview/sim.mts) `lancerSansProgramme()` lance le montage sur un programme vide ([vide.mts](src/webview/programs/vide.mts) : `rjmp .-2` sur AVR, `b .` en RAM sur Pico). Un fichier de projet INTROUVABLE garde son message d'erreur. Sans carte posée sur le schéma, le lancement ne bloquait déjà plus rien (seul le code manquait). [rp-chip.mts](src/webview/engines/rp-chip.mts) : `chargerRam` du RP2350 démarre directement sur la table de vecteurs (le bootrom simulé butait sur `BXNS` : toute image RAM plantait le Pico 2, même le programme de démo).
2. ✅ **Mise en garde des piles** : titre « Règle à suivre impérativement quand on utilise des piles et des batteries » (FR : entrée ajoutée à `bundle.l10n.fr.json` sur ta demande explicite, les autres langues attendent), en gras et en couleur, sur sa ligne.
3. ✅ **Analyseur logique : bulle de survol revenue**. Cause : seule l'annotation TRONQUÉE (« 0xF… ») avait sa zone de bulle ; le repli court (« 0xF0 ») et le cas « rien d'écrit » n'en avaient pas. [analyseur-vue.mts](src/webview/analyseur-vue.mts) : toute annotation écrite autrement qu'en entier a sa bulle (annotations et résumés).
4. ✅ **verify-batterie « APRÈS stopRun »** : regex sur `\n` seul, aveugle aux fins de ligne CRLF de ta machine Windows. Passées en `\r?\n` ; vérifié en convertissant `sim.mts` en CRLF.
5. ✅ Bancs : [verify-sans-programme.mjs](scripts/verify-sans-programme.mjs) (+10, programmes vides sur Uno / Pico / Pico 2 et chemin hôte → page) et [verify-analyseur-bulle.mjs](scripts/verify-analyseur-bulle.mjs) (+6) ; contre-épreuve : le second échoue 3 contrôles sur l'ancien code, le premier ne compile même plus. ⬜ Bulle à revoir à l'œil (bulle native du navigateur, pas de banc à vraie souris) ; ▶ sans fichier à essayer chez toi.
6. ⏳ Traductions avant publication : `Running without a program…`, `In real life a short-circuited cell or battery heats up in seconds: fire, explosion, severe burns.` (phrase raccourcie), `Rules to follow without exception when using cells and batteries` (es/zh ; fr déjà fait) ; `Kablix: no active file to compile.` n'est plus utilisée.

---

# v2026.9.8.191
1. ✅ **« Battery life » : sauts périodiques** (Frank, courbe de `consommation-pico` : bond vers 84 j puis retombée vers 10 j, plateau, en boucle). Cause : pendant une attente du programme, le moteur saute le temps simulé puis fait une sieste (≤ 40 ms réels, [pico.mts](src/webview/engines/pico.mts)) ; `simulatedMs` ne bouge pas et chaque image donne `dt = 0`. `LisseurCourant.pas()` ([consommation.mts](src/webview/consommation.mts)) traitait `dt ≤ 0` comme une initialisation : la moyenne prenait le dernier courant mesuré, le lissage de 5 s était écrasé à chaque image. Maintenant : seule la première tranche initialise, une tranche vide ne touche plus la moyenne.
2. ✅ Banc [verify-batterie.mjs](scripts/verify-batterie.mjs) : +2 contrôles du lisseur ; sans le correctif : les 2 échouent. ℹ️ 2 échecs déjà présents avant ce lot (« APRÈS stopRun », regex sur `\n` : probable souci de fins de ligne CRLF), non touchés.
3. ⬜ À revoir à l'œil sur `consommation-pico` : courbe lisse, sans bond.

---

# v2026.9.8.190
1. ✅ **Pile ou batterie en court-circuit** (« doit exploser avec un message de danger et provoque l'ouverture systématique d'une page modale, fermeture après un temps de lecture imposé »).
    1. [model.mts](src/webview/diagram/model.mts) `psuCourtCircuit()` : chemin de moins de 0,5 Ω du V+ à une masse, sans diode (même critère que le « fil direct = 99 A » de `psuLoadAmps`). [sim.mts](src/webview/sim.mts) `majBatteries()` : à chaque image, pour toute pile / batterie non vide (Power bank compris) → `stopRun()`, PUIS `markBurned` (explosion + cadre rouge + explication sur le montage, rien dans la barre d'état), PUIS la mise en garde.
    2. Explosion : [powerbank-element.mts](src/webview/composants/powerbank-element.mts) et [custom-part.mts](src/webview/composants/custom-part.mts) (piles de bibliothèque) acceptent `burned` et montrent le « Boum » (120 / 90 px).
    3. Mise en garde : modale `#battery-warning` ([webview-html.ts](src/webview-html.ts), [styles.css](media/styles.css)), `ouvrirMiseEnGardePiles()` : s'ouvre à CHAQUE court-circuit, recouvre le montage, clavier bloqué, bouton inactif 15 s (`MISE_EN_GARDE_LECTURE_S`) avec décompte, puis « J'ai lu ». Les 9 points de Frank y sont, formulés brièvement.
2. ✅ Bancs : [verify-batterie.mjs](scripts/verify-batterie.mjs) (+16 : 5 cas du modèle, ordre arrêt → marquage, délai de lecture, les 9 points ; sans le correctif : 8 échecs) et [verify-boum.mjs](scripts/verify-boum.mjs) (+3 : Power bank 120 px, pile de bibliothèque, disparition ; sans le correctif : 2 échecs ; accepte `CHROME_PATH`). Aide FR ([USAGE.md](docs/fr/USAGE.md)).
3. ⬜ Pas de banc à vraie souris de la modale (décompte, fermeture) : à essayer chez toi (fil direct entre + et − d'une pile). Délai de 15 s à ajuster à ta convenance.
4. ⏳ Traductions avant publication (l10n es/fr/zh) : `Danger: battery short circuit`, `In real life a short-circuited cell…`, les 9 règles, `{0} was short-circuited: its + is wired straight to its −.`, `Please read ({0} s)`, `I have read this`, `This battery was destroyed: …` ; doc EN/ES/ZH (USAGE). **Sans elles, la mise en garde s'affiche en anglais chez toi.**

---

# v2026.9.8.189
1. ✅ **Piles et batteries « expérimental »** : déjà retiré en .184 (`_sources.json`, `.kompix` en 2026.9.9, `index.json`, README : plus aucun drapeau). Ce que tu vois vient de TES copies installées (le gestionnaire lit le drapeau dans le fichier installé) : mets à jour les quatre piles dans le gestionnaire (⬆ nouvelle version 2026.9.9), ou supprime-les puis réinstalle.
2. ✅ **Pico détruite par une pile 9 V : explosion et message sur le montage** (« doit montrer l'explosion, message comme les autres, pas dans la barre d'état »). Cause : [sim.mts](src/webview/sim.mts) `majBatteries()` posait `markBurned` PUIS appelait `stopRun()`, qui remet les composants à neuf (`resetVisuals`) et vide les cadres de défaut — l'explosion et l'explication disparaissaient aussitôt, il ne restait que la barre d'état. Le marquage est maintenant posé APRÈS l'arrêt, sur la carte redessinée ; plus de message dans la barre d'état. Banc [verify-batterie.mjs](scripts/verify-batterie.mjs) : +2 contrôles (ordre `stopRun` → `markBurned`, pas de `setStatus`) ; sans le correctif : échec. ⬜ À voir à l'œil chez toi (pas de banc de rendu).

---

# v2026.9.8.188
1. ✅ **Fenêtre du traceur saisie en h min s** : option « Custom… » de la liste, champ qui accepte `1h30`, `45 min`, `2 h 15 min 10 s`, `1:30:00`, `90` (secondes) ; illisible → dernière durée valable. Nouveau [duree.mts](src/webview/duree.mts) (`analyserDuree`, `formaterDuree`, `pasDeTemps`). La purge des points suit la fenêtre (plus de plafond à 65 s).
2. ✅ **Vitesse libre** : entrée « ✎ Custom… » du sélecteur de vitesse + champ en % (1 à 10 000 ; le moteur plafonne déjà à ×100 et à ce que la machine permet), `vitesseChoisie()` dans [sim.mts](src/webview/sim.mts), bandeau de simulation à jour.
3. ✅ **Graduations en temps simulé** : le traceur prend l'horloge du moteur (`setClock`, `simulatedMs()`) — accéléré, l'axe dit la durée du montage ; graduations rondes en h/min/s depuis le départ du run ; le CSV porte aussi le temps simulé. Moteur sans `simulatedMs` : temps réel comme avant.
4. ✅ Banc [verify-plotter.mjs](scripts/verify-plotter.mjs) : +20 contrôles (analyse des durées, horloge simulée, fenêtre saisie, graduation), lancé avec `CHROME_PATH=/opt/pw-browsers/chromium-1194/chrome-linux/chrome` ; contre-épreuve : échoue sans le nouveau traceur. Pas de banc à vraie souris sur le sélecteur de vitesse (à essayer chez toi). Aide FR ([USAGE.md](docs/fr/USAGE.md)).
5. ⏳ Traductions avant publication : `Custom…`, `Time window, for example 1h30 or 45 min or 90 s`, `Simulation speed in % (1 to 10000)` (l10n es/fr/zh) ; docs EN/ES/ZH (USAGE).

---

# v2026.9.8.187
1. ✅ **Courbes de batterie linéarisées** (« linéariser les courbes de charge, life, charge used et voltage ») : cause = ces sondes étaient tracées en ESCALIER (mode `step` du traceur, fait pour des valeurs qui tiennent). [plotter.mts](src/webview/plotter.mts) : `probe(..., mode)` accepte `'line'` ; [sim.mts](src/webview/sim.mts) pose `'line'` sur `Charge used`, `{0}: charge`, `{0}: voltage`, `{0}: battery life` (Power bank, piles, araignée). `Board current` reste en escalier (courant qui change par paliers).
2. ✅ Banc [verify-plotter.mjs](scripts/verify-plotter.mjs) : +1 contrôle (mode ligne, 3 points sans marche), comptes de puces et de lignes CSV réaccordés. Contre-épreuve sans le correctif de `plotter.mts` : 3 échecs (dont le nouveau). Banc lancé avec `CHROME_PATH=/opt/pw-browsers/chromium-1194/chrome-linux/chrome`. `verify:batterie` vert.

---

# v2026.9.8.186
1. ✅ **Reliquats de test vidés à chaque livraison** (« plein de composants installés, tous en 1.2.3 »). Nouveau [vider-reliquats.mjs](scripts/vider-reliquats.mjs) (`npm run vider-reliquats`, `--simule`, `--dossier=`) : retire de la bibliothèque installée (emplacements standard VS Code / Insiders / VSCodium, ou `$KABLIX_COMPONENTS`) les entrées d'index en version `1.2.3` ou nommées `test-*` et leur `.kompix` ; les composants du dépôt officiel ne sont jamais touchés ; dossier absent = rien à faire. Appelé par [livre.md](.claude/commands/livre.md) après la construction. Essayé sur un dossier factice (simulation, retrait, officiel `ds18b20` en 1.2.3 conservé).
2. ℹ️ La cause n'est PAS trouvée : `verify-kompix.mjs` écrit dans `node_modules/.cache-verify-kompix`, pas dans ta bibliothèque. D'où viennent les 1.2.3 de ton poste (et pourquoi ils reviennent après suppression) reste à établir : lance `node scripts/vider-reliquats.mjs --simule` chez toi pour voir ce qu'il trouve.

---

# v2026.9.8.185
1. ✅ **Lien « View online » en haut du CHANGELOG** : [CHANGELOG.md](CHANGELOG.md) renvoie à la version rendue sur GitHub (`blob/main/CHANGELOG.md`), en français et en anglais. Aucune chaîne traduite à ajouter.

---

# v2026.9.9.184
1. ✅ **Alerte charge basse** (« alerte si la charge passe en dessous de 15 % ») : `Set` `alerteesChargeBasse` dans [sim.mts](src/webview/sim.mts), message une seule fois au franc franchissement du seuil (Power bank et batterie implicite de l'araignée), ré-armée si la charge remonte, remise à plat à chaque lancement.
2. ✅ **Symétrie horizontale : écritures lisibles** (« les écritures doivent rester lisibles ») : le miroir CSS posé sur `.part__body` (`scale(-1,1)`/`scale(1,-1)`) retournait aussi les `<text>`/`<tspan>` gravés dans le SVG — contre-miroir local par texte dans `unmirrorTexts()` ([editor.mts](src/webview/diagram/editor.mts)), appliqué à chaque retournement, générique à tout composant. Banc [verify-flip.mjs](scripts/verify-flip.mjs) étendu (déterminant de la matrice d'un `<text>`, contre-épreuve concluante).
3. ✅ **Durée de vie en j/h/min** (« affichage avec j h min si >24h, h min si >60min ») : `fmtValeur()` dans [plotter.mts](src/webview/plotter.mts), appliqué à la légende et à l'info-bulle de la courbe « battery life » (l'axe gradué garde un nombre simple, plus lisible en graduation régulière). Banc [verify-plotter.mjs](scripts/verify-plotter.mjs) étendu (3 sondes de durée, contre-épreuve concluante).
4. ✅ **Pile 9 V sur VSYS/VBUS : destruction de la carte** (« devrait la détruire ») : nouvel ensemble `ENTREES_NON_PROTEGEES` ([consommation.mts](src/webview/consommation.mts)) — VSYS/VBUS n'ont pas de régulateur protecteur, contrairement à VIN/5V. `refusAlimentation()` ne refuse plus le démarrage pour une sur-tension sur ces broches : la carte démarre et `majBatteries()` la détruit (`markBurned`, `burnedBoards`, message « board destroyed », arrêt de la simulation). `alimentationDeLaCarte()` ([model.mts](src/webview/diagram/model.mts)) expose désormais `boardPartId`. Scénario [scenario-piles.md](testkablix/scenario-piles.md) et note de `_spec.mjs` corrigés (pile-9v-pico ne « refuse » plus, elle grille). Banc [verify-batterie.mjs](scripts/verify-batterie.mjs) étendu, contre-épreuve concluante.
5. ✅ **Catégorie « Piles / Batteries » au téléchargement** : vérifié de bout en bout (`_sources.json` → `.kompix` → `index.json` → `kompixLibrary.ts` → palette) — déjà correct depuis la v182, rien à corriger.
6. ✅ **Piles et batteries validées** : retrait de `"experimental": true` pour `pile-4aa`, `pile-9v`, `pile-cr2032`, `batterie-lipo` dans [_sources.json](kablix_components/_sources.json), version montée à 2026.9.9. `build-kompix.mjs` + `build-components-index.mjs` relancés, `verify:kompix` à 43/43 (« 0 composant(s) à l'essai »).
7. ⏳ Traductions ES/ZH des piles/batteries (demandées par Frank) : reportées avant publication, règle globale « jamais au fil de l'eau ».

---

# v2026.9.8.183
1. ✅ **Robot araignée alimenté par une batterie implicite** (« rien à câbler, batterie implicite » — le robot reste `pinless`, aucun fil possible) : nouvelle fonction `majBatterieAraignee()` dans [sim.mts](src/webview/sim.mts), appelée à côté de `majBatteries()`. Mêmes défauts que le Power bank de bibliothèque (5000 mAh, 5 V, rendement boost 85 %, constantes `ARAIGNEE_*`), jauge/tension/autonomie sondées au traceur comme une vraie PSU — jamais reliée à `alimentationDeLaCarte()`, jamais de coupure du reste du schéma. Courant forfaitaire 0,5 A (Pico W éveillée + PCA9685 + 8 servos dont la moitié en mouvement en moyenne) : consommation détaillée par composant reste à faire (point 6 ci-dessous).
2. ℹ️ Consommation des servos/PCA9685 par composant (pas seulement l'araignée) : rien dans `consommation.mts` aujourd'hui, hors périmètre de ce lot — voir point 6 « tous les composants participent-ils ».

---

# v2026.9.7.182
1. ✅ **Catégorie « Piles / Batteries »** (« pourquoi les batteries ont l'option exporter et ne sont pas dans la bibliothèque distante ? » → recherche : elles y sont déjà, avec le badge « expérimental » — normal tant que non validées ; le bouton ⇩ est l'export LOCAL d'un composant fait maison, mécanisme séparé, sans rapport avec `_sources.json`). Nouvelle catégorie de palette `Batteries` pour `powerbank`, `pile-4aa`, `pile-9v`, `pile-cr2032`, `batterie-lipo` (`category` dans [_sources.json](kablix_components/_sources.json), `partCategory()`/`CATEGORY_ORDER` dans [catalog.mts](src/webview/diagram/catalog.mts)) ; libellé FR « Piles / Batteries » et correction « Système » → « Systèmes » ([i18n.mts](src/webview/i18n.mts)). `build-kompix.mjs` + `build-components-index.mjs` relancés.
2. ✅ **Batterie externe (Power bank)** : défauts 5000 mAh, 5 V, 2,1 A max (10,5 W) ; perte du convertisseur boost prise en compte (rendement 85 %, confirmé par Frank) — capacité déclarée en mAh côté cellule Li-ion 3,7 V, capacité utile en Ah à 5 V réduite d'autant (`RENDEMENT_BOOST_POWERBANK`, [sim.mts](src/webview/sim.mts) `majBatteries()`). Les piles de bibliothèque (tension qui baisse avec la charge) ne sont pas concernées, seule la sortie régulée fixe de la powerbank passe par un boost.
3. ✅ Correctif banc [verify-batterie.mjs](scripts/verify-batterie.mjs) : les regex sur `sim.mts` cassaient sur les fins de ligne CRLF du fichier réel sur disque (défaut préexistant, confirmé par contre-épreuve `--ancien=HEAD` en échec AVANT ce lot) — `\n}\n` → `\r?\n}\r?\n`.
4. ⏳ Traductions (ES/ZH) : libellé « Piles / Batteries », « Systèmes ».

---

# v2026.9.7.181
1. ✅ Scénario de test des piles (« fais moi un scenario et des fichiers de tests pour arduino et pico ») : [scenario-piles.md](testkablix/scenario-piles.md) — préparation, refus de démarrer, extinction en route, autonomie Uno / Pico avec et sans veille, non-régression Power bank, valeurs attendues.
2. ✅ Tests `autonomie-uno` (pile 9 V 2 mAh sur VIN, LED D8, power-down + chien de garde 4 s) et `autonomie-pico` (LiPo 1 mAh sur VSYS, LED GP15, `lightsleep(4000)`), constante `VEILLE` pour comparer : [_spec.mjs](testkablix/_spec.mjs), ligne dans le [README](testkablix/README.md). Générés seuls.

---

# v2026.9.7.180
1. ✅ **Piles de bibliothèque** (dessins de Frank dans `Composants2D.svg`, groupes `4AA`, `9V`, `CR2032`, `LIPO` ; pattes `+` / `-`) — clôt le point 5 de la 179. Nés `"experimental": true` dans [_sources.json](kablix_components/_sources.json) : `pile-4aa` (6,4 → 4,4 V, 2500 mAh), `pile-9v` (9,5 → 6,0 V, 500 mAh), `pile-cr2032` (3,0 → 2,0 V, 220 mAh), `batterie-lipo` (4,2 → 3,0 V, 1000 mAh). Kind `psu`, `pinRoles {"V+":"+","GND":"-"}`, paramètre `capacity` (mAh), nouveau bloc `battery {full, empty}` porté par le .kompix ([build-kompix.mjs](scripts/build-kompix.mjs), [kompixLibrary.ts](src/kompixLibrary.ts), [catalog.mts](src/webview/diagram/catalog.mts), [_lire-kompix.mjs](scripts/_lire-kompix.mjs)). Fiches FR dans `kablix_components/help/<type>/fr.md`.
2. ✅ [model.mts](src/webview/diagram/model.mts) : pôles d'une alim lus par `rolePin` (`psuPlus` / `psuMoins`) partout — plus de « V+ » / « GND » écrits en dur. `pinElectricalRole` : fil tiré depuis `+` rouge, depuis `-` noir.
3. ✅ **Refus d'alimentation** (« fais refuser les deux cas ») : [consommation.mts](src/webview/consommation.mts) `tensionBatterie()` (droite pleine → vide) et `PLAGES_ENTREE` (VIN 6,2-20 V, 5V 4,5-5,5 V, VSYS/VBUS 1,8-5,5 V). [sim.mts](src/webview/sim.mts) `refusAlimentation()` au lancement, AVANT le moteur : « The board does not start: … » ; `majBatteries()` : tension de la pile au traceur (« Bat1: voltage »), sortie vers le modèle (`el.volts`), extinction si la pile passe sous le seuil en route. Le Power bank (5 V) sur VIN est donc refusé aussi.
4. ✅ Tests `pile-4aa-uno/pico`, `pile-9v-uno/pico`, `pile-cr2032-uno/pico`, `batterie-lipo-uno/pico` (attente `batterie` + `demarre` dans [_verify.mjs](testkablix/_verify.mjs)) ; refus : CR2032 et LiPo sur Uno, 4 × AA et 9 V sur Pico. Banc [verify-batterie.mjs](scripts/verify-batterie.mjs) étendu (33 contrôles, contre-épreuve `--ancien=HEAD` : 5 échecs).
5. ✅ Consommations des cartes confirmées par Frank (pour l'instant).
6. ✅ Docs FR : USAGE (piles, plages des entrées, refus), fiche Power bank (VIN refusé).
7. ✅ Correction `verify:simspeed` (cassé par la 179) : [sim-worker.mts](src/webview/engines/sim-worker.mts) relève `sleepMs` APRÈS l'estampille `wallMs`, collée au temps simulé.
8. ⏳ Traductions : chaînes « The board does not start… », « … dropped to … V … », « {0}: voltage » (l10n es/fr/zh) ; libellés, descriptions et `params` des 4 piles (bloc `l10n` de `_sources.json`) ; fiches d'aide EN/ES/ZH des piles ; docs EN/ES/ZH (USAGE, powerbank).
9. ⬜ Validation des 4 piles par Frank (retirer `"experimental"`, bumper, reconstruire les paquets). Essai F5 : pas de compilateur ni de firmware MicroPython dans le conteneur.

---

# v2026.9.7.179
1. ✅ **Feuille de route n° 1 : consommation en temps réel** (« Traite les points 1 et 2 du roadmap.md » ; choix de Frank : carte réelle, traceur, vraies instructions de veille).
    1. Veille AVR : [avr.mts](src/webview/engines/avr.mts) exécute SLEEP (avr8js ne le fait pas : `LowPower.powerDown(SLEEP_8S)` durait 0 s). SE posé : cœur arrêté, le temps avance d'événement d'horloge en événement d'horloge SANS servir les interruptions, jusqu'à celle qui réveille le mode (profond : INTn, PCINTn, WDT, TWI, + Timer 2 en power-save ; idle/ADC : toutes). Chien de garde `AVRWatchdog` branché (vecteur 0x18 sur Mega). Temps en veille profonde compté (`sleepMs`).
    2. Veille Pico : [rp-chip.mts](src/webview/engines/rp-chip.mts) `sommeilProfond()` = bit SLEEPDEEP de SCR (posé par `machine.lightsleep()` autour de son WFI) — retenu au passage sur RP2040 (rp2040js l'ignore et journalisait « Unimplemented peripheral write »), lu dans rp2350js. [pico.mts](src/webview/engines/pico.mts) compte les sauts d'alarme faits sous ce bit.
    3. `SimEngine.sleepMs()` ([types.mts](src/webview/engines/types.mts)), transmis par le worker (`PinSnapshot.sleepMs`).
    4. [consommation.mts](src/webview/consommation.mts) : `COURANT_CARTE` (carte réelle, éveillée / veille profonde : Uno 46/31 mA, Nano 19/7, Mega 72/47, Pico 21/1,3, Pico W 23/1,4, Pico 2 22/1,3, Pico 2 W 24/1,4 — ORDRES DE GRANDEUR à confirmer par Frank), `CompteurConsommation` (moyenne pondérée par le temps en veille, intégration en temps simulé), `decharger`, `autonomieH`.
    5. [sim.mts](src/webview/sim.mts) : courant fourni par la carte à ses LED (simples et RGB, au prorata du rapport cyclique), `majConsommation()` à chaque image → traceur « Board current » (mA) et « Charge used » (mAh). [plotter.mts](src/webview/plotter.mts) : séries SILENCIEUSES, qui n'ouvrent pas le panneau à chaque lancement.
2. ✅ **Feuille de route n° 2 : batterie** — Power bank (le nouveau composant « Pile » attend son dessin, point 5).
    1. [catalog.mts](src/webview/diagram/catalog.mts) : propriété `capacity` (mAh, 10 000 par défaut, 1 à 50 000).
    2. [model.mts](src/webview/diagram/model.mts) `alimentationDeLaCarte()` : la source dont V+ rejoint VIN, 5V, VSYS ou VBUS de la carte ET dont la masse rejoint la sienne.
    3. [sim.mts](src/webview/sim.mts) `majBatteries()` : décharge = charges directes (`psuLoadAmps`) + carte entière quand elle l'alimente ; traceur « Bat1: charge » (%) et « Bat1: battery life » (h) ; vide → sortie à 0 V (`el.volts`), et si elle alimentait la carte : `stopRun()` + « Bat1 is empty: the board switched off after … of program. »
    4. [powerbank-element.mts](src/webview/composants/powerbank-element.mts) : jauge LED1..4 = une LED par quart entamé ; pleine à chaque lancement.
3. ✅ Tests `consommation-uno` (power-down + chien de garde 2 s) et `consommation-pico` (`lightsleep(2000)`), batterie d'1 mAh sur 5V / VSYS : [_spec.mjs](testkablix/_spec.mjs), attente nouvelle `batterie` dans [_verify.mjs](testkablix/_verify.mjs), ligne dans [README](testkablix/README.md). Générés seuls (`_generate.mjs consommation-uno consommation-pico`).
4. ✅ Bancs : [verify-veille-avr.mjs](scripts/verify-veille-avr.mjs) (programme AVR assemblé par llvm-mc : power-down réveillé par le seul chien de garde toutes les 16 ms, idle par le Timer 0 chaque 1,024 ms, SLEEP sans SE sans effet ; 6 contrôles, contre-épreuve 3 échecs), [verify-veille-pico.mjs](scripts/verify-veille-pico.mjs) (Thumb, RP2040 et RP2350, 6 contrôles, contre-épreuve 6 échecs), [verify-consommation.mjs](scripts/verify-consommation.mjs) (calcul + vraie AvrEngine : 31,00 mA en power-down, 46,00 éveillée ; contre-épreuve 1 échec), [verify-batterie.mjs](scripts/verify-batterie.mjs) (qui alimente la carte, décharge, jauge du vrai élément en Chromium, câblage de sim.mts ; 19 contrôles, contre-épreuve 8 échecs). Tous dans `verify:all` ; contre-épreuves par `--ancien=<réf>`.
5. ✅ (v.180) **Nouveau composant « Pile / batterie »** (AA ×4, LiPo 3,7 V, CR2032, 9 V ; tension qui baisse avec la charge) : aucun dessin dans `Composants2D.svg` — à dessiner par Frank (groupe `pile` et son interne ; un dessin par modèle ?), la simulation (capacité, décharge, alimentation de la carte) est prête à le recevoir.
6. ⏳ Non comptés dans la consommation : moteurs, servos et modules branchés sur les rails de la CARTE (seulement les LED), et la surtension d'une batterie sur 5V / VSYS. Veille idle/ADC comptée comme éveillée (une Uno en idle consomme presque autant).
7. ⏳ Traductions avant publication : `Board current`, `Charge used`, `{0}: charge`, `{0}: battery life`, `{0} is empty: the board switched off after {1} of program.`, `Capacity (mAh)` ; aide EN/ES/ZH (USAGE « Consommation de la carte », fiche powerbank).
8. ℹ️ À tester chez Frank en F5 (compilation et firmware absents du conteneur) : `consommation-uno`, `consommation-pico` — courbes au traceur, jauge, arrêt à vide (1 mAh ≈ 1 min 35 s de programme sur Uno à 38,5 mA de moyenne, ≈ 5 min 20 s sur Pico à 11 mA).

---

# v2026.9.7.178
1. ✅ **Choix de langue du README centré, entre deux barres** (« l'option pour changer de langue (les 3 pays) doit apparaitre centrée avec une barre au-dessus et en dessous »). [README.md](README.md), [README.en.md](README.en.md), [README.es.md](README.es.md), [README.zh-CN.md](README.zh-CN.md) : `---`, bloc `<div align="center">` (liens Markdown gardés : vsce les réécrit pour le Marketplace), `---`.
2. ✅ Points 1 et 2 de [roadmap.md](roadmap.md) : lot 179.

---

# v2026.9.7.177
1. ✅ **2026.9.7 en ligne** (« j'ai déjà publié la 2026.9.7. Avant ta modification ») : publiée le 29 septembre 2026, SANS le lot 176.
    1. [CHANGELOG.md](CHANGELOG.md) : l'entrée du lot 176 (atelier et analyseur plus légers) quitte la section datée `2026.9.7` pour `## 2026.9.8 (prochaine publication)`.
    2. [CLAUDE.md](CLAUDE.md) : état au 29/09 — dernière version en ligne `2026.9.7`, prochaine `2026.9.8`.
    3. `version` reste 2026.9.7 (la version en ligne), `buildNumber` 177.

---

# v2026.9.7.176
1. ✅ **Coût d'une langue réduit** (« fais les deux gains »).
    1. [esbuild.js](esbuild.js) : `charset: 'utf8'` pour webview.js, analyseur.js et les dictionnaires — le chinois n'est plus écrit en `\uXXXX`.
    2. Dictionnaires hors des bundles de page : greffon `dictionnairesExternes` (i18n.mts lu avec `DICTS = globalThis.KABLIX_DICTS`, dictionnaire FR vidé, imports ES/ZH retirés) + un fichier par langue `dist/i18n-fr.js`, `-es`, `-zh` (IIFE qui remplit `KABLIX_DICTS`). Sources inchangées : les bancs qui bundlent i18n.mts gardent tout.
    3. [src/dictionnaire.ts](src/dictionnaire.ts) `scriptDictionnaire()` : balise du dictionnaire de la langue de VS Code (zh-cn, zh-tw → zh ; anglais ou langue inconnue : aucune), posée avant le script par [webview-html.ts](src/webview-html.ts) et [analyseur-panel.ts](src/analyseur-panel.ts). Attribut `data-dictionnaire` entre `nonce` et `src` : les bancs qui remplacent `<script nonce src>` par leur bundle ne la prennent pas pour la page.
    4. [.vscodeignore](.vscodeignore) : `!dist/i18n-*.js` — sans lui, interface en anglais pour tous une fois installée. [verify-paquet.mjs](scripts/verify-paquet.mjs) lit aussi les `outfile` calculés (motif `*`) et contrôle un dictionnaire construit par langue.
    5. Mesuré en construction de production : webview.js 4 248 → 4 107 Ko (gzip 859 → 809 Ko), analyseur.js 213 → 72 Ko (gzip 72 → 25 Ko) ; la page ne charge plus qu'un dictionnaire de 38 à 42 Ko.
    6. Banc nouveau [verify-dictionnaires.mjs](scripts/verify-dictionnaires.mjs) (`npm run verify:dictionnaires`, port 9438, dans `verify:all`) : fichiers de dist/ (aucun dictionnaire dans les pages, chaque langue dans son fichier, chinois en UTF-8), balise selon 7 langues de VS Code, VRAIE page de l'analyseur avec les vrais fichiers en fr, es, zh-cn, en (texte peint, un seul dictionnaire chargé). 18 contrôles ; contre-épreuve (sources d'avant, reconstruites) : 5 échecs.
    7. `verify:all` : 153 bancs, les 14 rouges le sont par le conteneur (Chrome cherché sous Windows, chemin Windows de `verify:compiler`) ; les 13 bancs à Chrome rejoués avec le Chromium du conteneur : verts, plus panneaux, réouverture, debugvars-e2e, bom, selection, heure-build.
2. ℹ️ CHANGELOG : entrée d'abord posée sous `2026.9.7`, déplacée sous `2026.9.8` au lot 177 (la 2026.9.7 était déjà publiée sans ce lot).

---

# v2026.9.7.175
1. ✅ **Publication 2026.9.7 préparée** (« V 2026.9.7 et 2026.9.6 non publiées. Retouche le changelog (merge les 2) […] le numéro de publication sera bien 2026.9.7. Prépare cette publication »).
    1. [CHANGELOG.md](CHANGELOG.md) : `## 2026.9.6 (27 septembre 2026)` et `## 2026.9.7 (prochaine publication)` fusionnés en `## 2026.9.7 (29 septembre 2026)`. Entrées de la 2026.9.7 rangées dans leur thème (espagnol/chinois en tête des nouveautés, analyseur avec l'analyseur, Pico 2 avec le Pico). Espace en fin de ligne retiré.
    2. [package.json](package.json) : `version` 2026.9.7, `buildNumber` 175 ; [package-lock.json](package-lock.json) suit.
    3. Traductions soldées : ⏳ du lot 173 — aide EN, ES, ZH de la sonde logique (déclenchement implicite, « sans déclenchement ni décodage »).
    4. [CLAUDE.md](CLAUDE.md) : état au 29/09 (2026.9.6 jamais publiée, 2026.9.7 préparée) ; prochaine section du CHANGELOG = `2026.9.8 (prochaine publication)`.
    5. Typecheck, construction, `verify:docs`, `verify:i18n`, `verify:kompix`, `verify:heure-build`, `verify:help-bars` verts.
2. ℹ️ `.vsix` non construit : pas demandé.
3. ⏳ **Reste à Frank** : empaqueter et publier. Publication faite un autre jour : remplacer la date du CHANGELOG. Après publication : état du CLAUDE.md (« dernière version en ligne `2026.9.7` »), ouvrir `## 2026.9.8 (prochaine publication)`.
4. ℹ️ `.claude/import-pc/` à GARDER : c'est la source du hook des sessions cloud (lot 174). Exclu du paquet par `.vscodeignore` (`.claude/**`).

---

# v2026.9.6.174
1. ✅ **Configuration Claude du PC rendue aux sessions cloud** (« importer la totalité de ma configuration claude de mon PC […] générale ainsi que […] de ce projet »). Copie poussée par Frank sous `.claude/import-pc/` (28f9ed8).
    1. [.claude/hooks/config-pc.mjs](.claude/hooks/config-pc.mjs), branché en `SessionStart` dans [.claude/settings.json](.claude/settings.json) : en session cloud SEULEMENT (`CLAUDE_CODE_REMOTE=true`), injecte le CLAUDE.md global et l'index de la mémoire, copie `/reprend`, `/caveman`, `/tl` dans `~/.claude/commands/` et la mémoire dans `~/.claude/projects/<chemin encodé>/memory/`, lance `npm install` si `node_modules` manque. Sur le PC : sortie immédiate, rien n'est touché. En Node (tourne sous Windows comme sous Linux).
    2. Vérifié : 21 456 octets injectés, 3 commandes et 45 fiches de mémoire en place ; hors cloud, 0 octet et rien d'écrit.
    3. `.claude/import-pc/skills/` (skills Anthropic synchronisées, déjà fournies en cloud, plus un `.trash`) déplacé dans `A Examiner/.claude/import-pc/skills/` : à trancher.
2. ℹ️ Non repris : `settings.json` global (permissions, modèle, mode rapide, thème : la session cloud les gère elle-même ; chemins `C:\…`, `O:\…`, `\tmp`) et son hook `session-reminder.md` (dossier `hooks\` absent de l'import). `memory-h--OneDrive-…` = ancienne copie de la mémoire (avant le déplacement H: → C: du 21/08), laissée en place, non chargée.

---

# v2026.9.6.173
1. ✅ **Sans déclenchement, le décodage pose la vue sur la première trame** (« Pendant la capture, avec ds18b20-pico2 […] la courbe se décale tout le temps et pareil avec la version uno », puis « Traite le cas sans déclenchement » — option « Déclencher sur la trame »).
    1. Cause : ds18b20-pico2 n'enregistre pas de déclenchement, ds18b20-uno n'a pas de sonde du tout. Sans déclenchement, la vue suit la fin de la capture, calée sur le DERNIER front reçu : un DS18B20 interrogé en boucle fait sauter la fenêtre à chaque salve. ds18b20-pico, qui enregistre « Début de trame », tenait en place.
    2. [analyseur-capture.mts](src/webview/analyseur-capture.mts) : déclenchement `choisi` (bouton T, projet) et `implicite` = début de trame de la voie de données du premier décodage complet, calculé dans `reglerDecodages`. En vigueur : le choisi, sinon l'implicite. Un décodage posé, retiré ou changé de voie réarme (`armer()`, commun avec `reglerDeclenchement`). `reglageDeclenchement` ne rend que le choisi : rien d'enregistré, bouton T inchangé.
    3. Banc nouveau [verify-analyseur-sans-declenchement.mjs](scripts/verify-analyseur-sans-declenchement.mjs) (`npm run verify:analyseur-sans-declenchement`, port 9437, dans `verify:all`) : vraie page, trafic DallasTemperature (conversion sondée) versé à 60 salves/s. A : décodage 1-Wire sans T → vue posée sur le premier RESET, fenêtre et image du tracé identiques de 200 ms à 3 s, aucun déclenchement enregistré. B (témoin) : sans décodage, la vue suit toujours la fin. 9 contrôles, `--ancien` : 3 échecs (fenêtre en suivi, 28 images différentes). Chromium du conteneur trouvé par le banc (`CHROME_PATH` ou `/opt/pw-browsers/chromium`).
    4. Aide FR [sonde-logique.md](docs/fr/composants/sonde-logique.md) : paragraphe « Sans déclenchement, un décodage en tient lieu » ; « sans déclenchement ni décodage » pour le suivi de la fin.
2. ℹ️ Défaut « courbe qui se décale AVEC un déclenchement » : non reproduit (banc à la vraie page, 1-Wire Pico et Uno, trame / front descendant, profondeurs 5 k et 60 k, rechargement en plein run) ; Frank ne le reproduit plus non plus. Abandonné à sa demande.
3. ✅ Typecheck et construction propres. Les 24 bancs de l'analyseur verts, joués avec le Chromium du conteneur (`onewire-e2e` sauté : firmware absent).
4. ⏳ Traductions avant publication : aide EN, ES, ZH de la sonde logique (paragraphe du déclenchement implicite). Aucune chaîne d'interface nouvelle.

---

# v2026.9.6.172
1. ✅ **Espagnol et chinois simplifié** (« traduit tout en espagnole et chinois, rajoute l'option au readme »).
    1. Interface : [i18n-es.mts](src/webview/i18n-es.mts) et [i18n-zh.mts](src/webview/i18n-zh.mts) (662 clés, mêmes que le FR), branchés dans `DICTS` ([i18n.mts](src/webview/i18n.mts)) ; `l10n/bundle.l10n.es.json` et `bundle.l10n.zh-cn.json` (271 clés) ; `package.nls.es.json` et `package.nls.zh-cn.json` (47 clés). Virgule décimale et CSV en `;` aussi en espagnol ([quantity.mts](src/webview/quantity.mts), [plotter.mts](src/webview/plotter.mts)).
    2. README : [README.es.md](README.es.md) et [README.zh-CN.md](README.zh-CN.md) ; ligne des langues en tête de README.md et README.en.md.
    3. Bibliothèque : blocs `l10n` `es` et `zh` pour les 9 composants de `_sources.json`, fiches `help/<type>/es.md` et `zh.md` ; versions bumpées, `.kompix` et index reconstruits.
    4. Aide : `docs/es/` et `docs/zh/` complets — 81 fiches, USAGE (sommaire régénéré depuis les titres traduits), retouche SVG, et les deux guides contributeurs (Creating-components, Drawing-systems). [partHelp.ts](src/partHelp.ts) et [guide.ts](src/guide.ts) : langue de l'aide = langue de VS Code, repli EN puis FR.
    5. [markdown.ts](src/markdown.ts) : ancres des titres en lettres de toutes les écritures. L'ancienne règle « ASCII seul » donnait une ancre vide à chaque titre chinois : tout le sommaire tombait sur le premier.
    6. Bancs : [verify-i18n.mjs](scripts/verify-i18n.mjs) contrôle es/zh (clés, marqueurs `{n}`, bundle, manifeste) ; [verify-docs.mjs](scripts/verify-docs.mjs) couvre les quatre langues (rendu, ancres, parité avec le FR, vsix) ; [verify-kompix-help.mjs](scripts/verify-kompix-help.mjs) attend `en,es,fr,zh` pour `spot`.
2. ✅ ⏳ du lot 171 soldé : aide EN de la sonde logique (règle et bits 1-Wire).
3. ✅ Typecheck, construction, `verify:i18n`, `verify:docs`, `verify:kompix` et aide des composants verts.
4. ℹ️ Dorénavant, une traduction avant publication couvre quatre langues : EN, ES, ZH en plus du FR de base.

---

# v2026.9.6.171
1. ✅ **Bits 1-Wire jusqu'au creux suivant** (« pourquoi pour le ds18b20, tu matérialise le bit avec une durée de 60µs et pas jusqu'au front suivant »).
    1. [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) : la case d'un bit va de son creux à celui qui ouvre le bit suivant, s'il s'ouvre dans les 120 µs (`OW.slotMax`, plus long slot de la norme) ; sinon (fin de salve, conversion) le slot de 60 µs comme avant. L'octet finit avec la case de son dernier bit.
    2. [verify-analyseur-bits.mjs](scripts/verify-analyseur-bits.mjs) : contrôle réaccordé (cases de 70 µs, la dernière de 60 µs) + octet borné par son dernier bit + fin de salve après 300 µs de silence (60 µs gardées).
2. ✅ **Barre de temps qui suit le zoom** (« L'affichage dans la barre de temps doit s'adapter au zoom et non rester sur des secondes »).
    1. Cause : chaque graduation prenait l'unité de SON instant (`formatTemps`, trois décimales) : à 12 s de capture et 20 µs par graduation, toutes s'écrivaient « 12,346 s ». Le réticule aussi.
    2. [analyseur-vue.mts](src/webview/analyseur-vue.mts) : `libellesRegle()` — unité et décimales tirées du PAS (choisie sur 10 × le pas : 0,5 ms → « 16,5 ms »). Instant trop long dans cette unité (≥ 100 000) : la première graduation donne l'instant entier à la précision du pas (« 12,34568 s »), les suivantes leur écart (« +20 µs »). `formatTemps(ms, lang, resolution)` : le réticule écrit l'instant à la précision d'un pixel.
    3. [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : +6 contrôles (20 µs à 12 s, étiquettes distinctes, 0,5 ms, µs signés près du déclenchement, secondes, réticule).
3. ✅ **Banc** nouveau [verify-analyseur-regle.mjs](scripts/verify-analyseur-regle.mjs) (`npm run verify:analyseur-regle`, port 9436, dans `verify:all`) : vraie page, DS18B20 lu à 12 s, trois vues (600 µs à 12 s, 5 ms, 20 s) — graduations distinctes, dans l'unité du zoom, instant entier puis écarts ; réticule à la VRAIE souris (≥ 6 décimales de seconde) ; cases de bits sans trou (0,0 px). 15 contrôles, `--ancien` : 7 échecs (« 12.002 s » répété 13 fois, trous de 18,1 px, « 500 µs » et « 0 ms » dans des vues en ms et en s). `--image=<dossier>` : photo de la vue à 12 s.
4. ✅ Aide FR [sonde-logique.md](docs/fr/composants/sonde-logique.md) (règle, case d'un bit 1-Wire). CHANGELOG sous 2026.9.7.
5. ✅ Typecheck et construction propres. Tous les bancs de l'analyseur verts (joués avec le Chromium du conteneur).
6. ⏳ Traductions avant publication : aide EN (sonde-logique : règle et bits 1-Wire). Aucune chaîne d'interface nouvelle.

---

# v2026.9.6.170
1. ✅ **Pico 2 : créneaux 1-Wire du maître étirés** (⏳ du lot 165, « Reprend ça »).
    1. Cause : le saut d'attente active du RP2350 ([rp-chip.mts](src/webview/engines/rp-chip.mts), `Rp2350Chip`). Une boucle qui ne fait que relire TIMER0 voit le temps avancer par bonds d'un seizième de ce qu'elle a déjà attendu ; toute lecture de broche ou écriture de périphérique casse la série… sauf les écritures GPIO du SIO, hors de la table des périphériques. Un maître 1-Wire qui ÉCRIT un octet ne lit jamais la broche : ses huit créneaux (bas 10 µs, relâché 50 µs…) passaient pour une seule attente de 560 µs, et le bond (≈ 35 µs) tombait en plein creux. Rien à voir avec le décodeur ni avec rp2350js.
    2. Correction : `compterLecturesHeure()` guette aussi `sio.writeUint32` ; une écriture d'un registre GPIO du SIO (0x010 à 0x04C : sortie et direction, valeur/SET/CLR/XOR) remet la série à zéro. Le saut reste en service ailleurs, et après 50 µs d'attente dans un créneau (dépassement mesuré : 1,1 µs sur un « 0 » de 60 µs).
    3. Banc nouveau [verify-pico2-onewire.mjs](scripts/verify-pico2-onewire.mjs) (`npm run verify:pico2-onewire`, dans `verify:all`) SANS firmware : 140 octets de Thumb (source assembleur en commentaire) qui font ce que fait `onewire_bus_writebit` de MicroPython, joués par la vraie `Rp2350Chip` dans la boucle de pico.mts. 20 ms : 281 créneaux, « 1 » de 9,91 à 9,96 µs, « 0 » de 61,11 µs, bits du motif `0x55CC33BE` tous justes, 388 sauts. `--ancien` : 4 échecs (22 créneaux, « 1 » de 19 à 26 µs, « 0 » jusqu'à 2 ms, bit 3 faux).
    4. [verify-analyseur-onewire-e2e.mjs](scripts/verify-analyseur-onewire-e2e.mjs) joué sur les DEUX cartes (`CARTES_PICO`), contrôles préfixés par la carte.
2. ✅ CHANGELOG : entrée sous `## 2026.9.7 (prochaine publication)`. La section 2026.9.6 est datée ; je n'ai pas pu vérifier sur la Marketplace si elle est en ligne. Si elle ne l'est pas encore, l'entrée remonte dans la 2026.9.6.
3. ✅ Typecheck et construction propres.
4. ⏳ **À jouer chez Frank** (firmware MicroPython absent du conteneur, micropython.org refusé par le réseau) : `npm run verify:analyseur-onewire-e2e` (Pico 2 : la capture du DS18B20 doit se décoder comme sur Pico 1), puis `verify:pico2`, `verify:ds18b20-e2e`, `verify:dht-e2e`, `verify:realtime`, `verify:simspeed` : le saut d'attente est désormais coupé par toute écriture de broche, ce qui peut ralentir un programme qui fait clignoter une broche en attente active.

---

# v2026.9.6.169
1. ✅ **Publication 2026.9.6 préparée** (« Prépare une publication »), sur le modèle de la 2026.9.5 (24c8275).
    1. [package.json](package.json) : `version` 2026.9.6, `buildNumber` 169 ; [package-lock.json](package-lock.json) suit.
    2. [CHANGELOG.md](CHANGELOG.md) : `## 2026.9.6 (27 septembre 2026)` à la place de « prochaine publication ». Deux « .** . » en trop retirés (variables Arduino, projet rouvert).
    3. Traductions soldées au lot 168.
2. ℹ️ `.vsix` : demande annulée par Frank (« annule la demande de vsix ») — le paquet du lot 167, construit dans le conteneur, a été effacé ; rien n'est enregistré.
3. ⏳ **Reste à Frank** : empaqueter et publier. Après publication, mettre à jour l'état du [CLAUDE.md](CLAUDE.md) (« dernière version en ligne `2026.9.6`, publiée le … ; prochaine publication `2026.9.7` ») et ouvrir `## 2026.9.7 (prochaine publication)` dans le CHANGELOG. Publication faite un autre jour : remplacer la date du CHANGELOG.
4. ℹ️ Toujours ouverts, hors publication : Pico 2 (RP2350) qui étire les créneaux d'écriture 1-Wire (lot 165, corrigé au lot 170) ; `verify:compiler` à rendre indépendant du chemin Windows de son journal de test.

---

# v2026.9.5.168
1. ✅ **Lot de traduction avant publication** (« oui d'abord la traduction puis préparation ») : tous les ⏳ de traduction depuis la 2026.9.5 soldés.
    1. [i18n.mts](src/webview/i18n.mts) : 16 chaînes FR de l'analyseur (capture pleine, `Frame start` → « Début de trame », `Values`, `Bits`, `Invert` → « Inverser », les cinq bulles de la marge, M1/M2, F1/F2 et leurs rappels). Retirées, plus appelées : `start {0} ignored`, `Capture full at {0} ms. Set the trigger again…`, `Idle high`.
    2. [bundle.l10n.fr.json](l10n/bundle.l10n.fr.json) : 23 chaînes (Relancer la capture, Profondeur, infobulle d'Échantillonnage, ⏮ ⏭, menu ☰ et ses entrées « Exporter CSV » / « Copie SVG » / « Exporter SVG » — tes libellés —, messages de copie et de largeur, notifications de composants, « Rouvrir l'analyseur logique »). Retirées : les deux anciennes infobulles (`Save every edge…`, `Sampling rate…` courte).
    3. [package.nls.fr.json](package.nls.fr.json) : `kablix.config.checkComponentsOnStartup`.
    4. Aide EN : [sonde-logique.md](docs/en/composants/sonde-logique.md) retraduite en entier depuis la FR (tensions, pinces sur un même signal, ⏮ ⏭, M1/M2, F1/F2, bulles, profondeur et relance, exports, Début de trame, couleurs, Valeurs, Bits, DMX, 1-Wire et DS18B20, DHT sur deux lignes ; plus « experimental »). [USAGE.md](docs/en/USAGE.md) : bouton de réouverture de l'analyseur, gestionnaire (mises à jour dans « New »), signal au démarrage.
    5. Composants : `spot` 2026.9.2 (libellé FR du paramètre `address` avec « effets », fiche EN section Channels), `dmx-grove` 2026.9.4 (fiche EN, paragraphe analyseur ; le paquet emporte aussi la fiche FR à jour). Paquets reconstruits, images d'origine gardées (le Chromium Linux du conteneur les redessinait autrement : remises depuis les anciens paquets), index régénéré.
2. ✅ Banc [verify-analyseur-marqueurs.mjs](scripts/verify-analyseur-marqueurs.mjs) : page en français, les bulles y sont désormais traduites → 8 attentes passées en FR. Contre-épreuve sans les traductions : 8 échecs.
3. ✅ Typecheck et construction propres. `verify:i18n`, `verify:help-bars` (70), `verify:docs`, `verify:kompix` (43/43) verts. `verify:all` : 150 bancs, les rouges d'ici rejoués avec le Chromium du conteneur (lien temporaire au chemin Windows attendu, supprimé) : tous verts sauf `verify:compiler`, propre au conteneur (journal de compilation Windows `V:\Temp\…` lu sous Linux, compilateur non touché).

---

# v2026.9.5.167
1. ✅ **Aide FR : l'analyseur n'est plus dit expérimental** (« l'aide FR le dit encore à deux endroits : USAGE.md:103 et l'encadré de sonde-logique.md:9 ») — fait par Frank dans « V167 temporaire » (ec6e698), enregistré tel quel.
2. ✅ **Commandes 1-Wire en rose** (« Met une couleur différente pour les commandes du 1-wire et applique pour le ds18B20 »).
    1. [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) : nouvelle nature `commande`. Commande par sa PLACE dans la transaction : commande ROM après le `RESET`, commande de fonction ensuite (après les 8 octets d'un `MATCH ROM`). Un octet inconnu à cette place reste une commande, sans nom. Adresse et données restent `donnee` (bleu).
    2. [analyseur-vue.mts](src/webview/analyseur-vue.mts) : teinte `#d37bc1` (clair) / `#9e3699` (sombre), écart ≥ 16 (OKLab ×100) avec les six autres.
    3. Aide FR [sonde-logique.md](docs/fr/composants/sonde-logique.md) (couleurs, paragraphe 1-Wire). CHANGELOG.
    4. Bancs : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) +3 contrôles de nature (`MATCH ROM` + adresse + `READ SCRATCHPAD`, `SKIP ROM` + `CONVERT T`, octet inconnu). [verify-analyseur-onewire-e2e.mjs](scripts/verify-analyseur-onewire-e2e.mjs) +2 (toute commande nommée de la vraie capture en `commande`, aucun octet brut). [verify-analyseur-onewire-glisse.mjs](scripts/verify-analyseur-onewire-glisse.mjs) +2 à la vraie page (fond rose sous `0x55 MATCH ROM`, bleu sous l'adresse ; `--image=<dossier>` photographie les deux thèmes). `--ancien` (sources du lot 166) : 1 échec (fond `#5a9ee6` sous `MATCH ROM`).
3. ✅ **F1/F2 référencés au déclenchement** (« Les curseurs F1 et F2 doivent être référencés par rapport au trigger de la voie de déclenchement. La si je déplace la courbe puis appuie sur le bouton ⏭, la fenêtre reste en place dans l'écran la ou elle est et n'est plus référencée par rapport au déclenchement »).
    1. Cause : ⏮ ⏭ décalaient F du saut de la VUE. Juste quand la vue partait du déclenchement, faux dès que la courbe avait été promenée.
    2. [analyseur.mts](src/webview/analyseur.mts) : `ancreF` = le déclenchement, puis le début de la trame où ⏮ ⏭ ont mené. Un saut pose F à la même distance du début de la nouvelle trame que de son ancre ; un déclenchement déplacé fait de même. Bulle de F1/F2 réécrite.
    3. Aide FR [sonde-logique.md](docs/fr/composants/sonde-logique.md), CHANGELOG (entrée F1/F2 non publiée, corrigée).
    4. Banc [verify-analyseur-fenetre.mjs](scripts/verify-analyseur-fenetre.mjs) section 4 réécrite (VRAIE souris) : ⏭ (trame 30 ms), ⏮ (2 ms), puis courbe tirée de 160 px et ⏭ — à chaque fois F1/F2 à +2 et +6 ms du début de la trame, rectangle idem. 50 contrôles, `--ancien` (sources du lot 166) : 6 échecs (F à +2,9 / +1,2 ms).
    5. ℹ️ Avec un déclenchement sur front (et non `Frame start`), l'ancre du premier saut est le front lui-même : F garde son écart au front, puis au début des trames.
4. ✅ Typecheck et construction propres. Bancs de l'analyseur joués ici avec le Chromium du conteneur (les bancs ne cherchent que Chrome sous Windows) : fenetre 50, onewire-glisse 18, trames 24, verify-analyseur verts. onewire-e2e sauté (firmware MicroPython absent du conteneur).
5. ⏳ Traductions avant publication : [analyseur.mts](src/webview/analyseur.mts) — `Window marker {0}: drag it onto the curves. F1 and F2 frame a span set relative to the trigger: ⏮ ⏭ carry it to the same place in the frame they reach, so the same spot can be checked frame after frame.` Aide EN.

---

# v2026.9.5.166
1. ✅ **Décodage 1-Wire stable quand on fait glisser la courbe** (« dsb1820 : Le 0xBe n'apparait pas. Si j'attrape la courbe et que je la fait défiler vers la gauche il apparait puis si je continue à bouger la courbe vers la gauche elle saute et affiche autre chose, la F1, F2 ne sont plus synchroniser et l'affichage. Ca se produit quelle que soit le facteur de zoom quand le premier ictet aprés match rom commence à disparaitre à gauche. »).
    1. Cause : la vue ne décode que la fenêtre visible, plus 10 % de marge. Le 1-Wire ne se comprend qu'à partir de son `RESET` : une tranche qui commence dans l'adresse du `MATCH ROM` compte ses octets de travers (`0xBE` n'est plus la commande de fonction, donc plus nommé), et une tranche qui commence au milieu d'un octet décale tous les bits suivants — octets faux (`0x2A 0x14 0x92` au lieu de `0x28 0x24 0x61`), « 5 bits » en erreur. À droite, la marge coupait aussi le dernier octet. F1/F2 n'ont jamais bougé : ce sont les octets sous eux qui sautaient.
    2. [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) : `repriseAvant()` rend le début du dernier `RESET` (creux ≥ 400 µs) avant un instant, `null` s'il n'y en a pas dans la tranche, `undefined` pour un protocole qui ne se recale pas ainsi. Un instant pris dans un `RESET` en cours compte ce `RESET`. `avanceNecessaireMs()` : 1 ms après la vue pour le 1-Wire (un octet dure jusqu'à 0,96 ms).
    3. [analyseur.mts](src/webview/analyseur.mts) : `annotationsEntre()` décode réglage par réglage. `repriseDe()` cherche le `RESET` de plus en plus loin (20 ms, ×4) ; sans `RESET`, lecture depuis le début de la capture. `trancheCapture()` ne découpe plus que les voies du décodage (`voiesDu()`) : un 1-Wire qui remonte loin n'entraîne pas le DMX voisin et ses milliers de fronts.
    4. Rejoué sur la VRAIE capture de ds18b20-pico (1449 fronts, 35 °C) : vue de 6 ms puis de 1,5 ms glissée par pas de 50 µs sur 9 ms, 0 écart avec le décodage complet. L'ancienne lecture, même rejeu par pas de 250 µs : 22 positions fausses sur 29.
2. ✅ **Aide FR** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : le 1-Wire lit toujours depuis le `RESET`, même sorti de la vue. CHANGELOG.
3. ✅ **Banc** nouveau [verify-analyseur-onewire-glisse.mjs](scripts/verify-analyseur-onewire-glisse.mjs) (`npm run verify:analyseur-onewire-glisse`, port 9435, dans `verify:all`) : VRAIE souris en CDP, transaction `MATCH ROM` + `READ SCRATCHPAD` synthétique aux durées du capteur simulé (CRC-8 juste), référence = décodage de toute la capture. Vue de 3 ms reprise par l'état de l'onglet ; F1/F2 posés à la souris sur les bords de `0xBE` ; courbe tenue et tirée vers la gauche par pas de 37 px sur 12 ms (117 pas). À chaque pas : aucun « n bits », chaque octet écrit est celui de la capture à son pixel, chaque octet entier à l'écran est écrit, F1/F2 suivent au pixel, `0xBE READ SCRATCHPAD` reste entre eux. 16 contrôles, `--ancien` : 4 échecs (`0xBE` écrit 0 fois sur 24 pas, `0x1F 0xEB 0xB9…` à la place de l'adresse, « 7 bits », « 6 bits »).
    1. Typecheck et construction propres. Tous les bancs de l'analyseur verts. `verify:all` : 148/150 ; `verify:i18n` et `verify:help-bars` rouges attendus (traductions en attente de publication).
4. ✅ **Retouches de Frank enregistrées** (« J'ai changé changelog, et les 2 readme. ») : `CHANGELOG.md` (ligne F1/F2), `README.md` et `README.en.md` (l'analyseur logique n'y est plus marqué expérimental).
    1. ℹ️ L'aide FR le dit encore expérimental : [USAGE.md](docs/fr/USAGE.md) ligne 103 et [sonde-logique.md](docs/fr/composants/sonde-logique.md) ligne 9 (encadré « **Expérimental.** »). Laissé tel quel, en attente de Frank.
    2. ℹ️ Hors enregistrement, non nommés : `Todo temp.md` et `testkablix/ds18b20-pico.projix`.

---

# v2026.9.5.165
1. ✅ **Fichiers de Frank enregistrés et envoyés** (« Tu commit et push tout ce que j'ai modifié ») : 9581c41 — `Todo temp.md`, dmx-uno-lib (croquis, projix, exports CSV et SVG de l'analyseur), `ds18b20-pico.projix`, `capture ds18b20.png`. Parti avec : [_diag-analyseur-gel.mjs](scripts/_diag-analyseur-gel.mjs), mon outil de diagnostic du lot 160 resté hors dépôt.
2. ✅ **Capture 1-Wire du DS18B20 lisible** (« Je suis incapable de lire cette capture (image capture ds18b20.png). Réglé à 35°C et affichage correcte dans le moniteur série. Fichier de test ds18b20-pico »).
    1. Cause : seuil bit 0 / bit 1 du décodeur à 30 µs, pile la durée du 0 tiré par le capteur (30,0 µs). Toute la réponse du DS18B20 se lisait en 1 : scratchpad faux, CRC en erreur. [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) : `seuilBit` 15 µs (un 1 dure 1 à 15 µs, un 0 au moins 15 µs).
    2. Commandes de fonction jamais nommées : `OW_ROM` / `OW_ROM_ADRESSE` / `OW_FONCTIONS` séparés, nommage en deux temps (`attendu` : commande ROM puis commande de fonction, `adresseRestante` saute les 8 octets d'un `MATCH ROM`). `0xCC SKIP ROM`, `0x44 CONVERT T`, `0xBE READ SCRATCHPAD`.
    3. Recherche du bit suivant en avant, sans `slice` (coût quadratique sur une longue capture).
    4. Aide FR [sonde-logique.md](docs/fr/composants/sonde-logique.md) : phrase sur le seuil de 15 µs.
    5. Bancs : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) réaccordé (`0xCC SKIP ROM | 0xBE READ SCRATCHPAD`, `0x44 CONVERT T`) + 3 contrôles de nommage. Nouveau [verify-analyseur-onewire-e2e.mjs](scripts/verify-analyseur-onewire-e2e.mjs) (`npm run verify:analyseur-onewire-e2e`, dans `verify:all`) : VRAI firmware Pico, `ds18b20-pico.py` à 35 °C, pince sur GP14 → scratchpad `0x30 0x02` (35,0 °C), CRC-8 juste, `MATCH ROM` famille `0x28`, commandes nommées. `--ancien` : 4 échecs.
3. ✅ **La courbe ne clignote plus pendant la capture** (« Pendant la capture, la courbe clignote (ou se déplace rapidemment à gauche et à droite) »).
    1. Cause : l'onglet de l'analyseur s'ouvre AU LANCEMENT (ou se recharge quand on le déplace) : il naît en plein run et reçoit `restaure` avec le journal, déclenchement déjà dedans. `restaurer()` suivait alors la fin (`suivi = true`) : la fenêtre sautait à chaque salve de fronts (une par image, trafic 1-Wire incessant) jusqu'à la capture pleine (~14 s). Rejoué dans la vraie page avec les salves enregistrées de ds18b20-pico : fenêtre qui avance à chaque image, puis figée sur le déclenchement une fois pleine.
    2. [analyseur.mts](src/webview/analyseur.mts) : en plein run, déclenchement trouvé → `allerAuDeclenchement()`, comme en direct ; sinon suivi de la fin comme avant. Même chose dans `reprendreFenetre()` quand le passage regardé est perdu. Rejeu : 42 rendus, fenêtre fixe à 31,3 ms.
    3. Banc [verify-analyseur-recharge.mjs](scripts/verify-analyseur-recharge.mjs) volet C, étape 4 : rechargée à 300 ms déclenchement tombé, suite jusqu'à 500 ms → repère rouge du déclenchement à l'écran (116 px), barre de temps identique entre 400 et 500 ms. 42 contrôles, `--ancien=src/webview/analyseur.mts` : 2 échecs (repère 0 px, barre qui change).
    4. Typecheck et construction propres. `verify:all` : 147/149 ; `verify:i18n` et `verify:help-bars` rouges attendus (traductions en attente de publication).
4. ⏳ **Pico 2 (RP2350) : l'émulateur étire les créneaux d'écriture du maître 1-Wire** — hors décodeur, la capture Pico 1 est juste. À reprendre côté moteur si Frank le demande.

---

# v2026.9.5.164
1. ✅ **Pas à pas Arduino : plus de lignes sautées** (« bug de décodage. J'ai modifié dmx-uno-lib.ino. Quand je lance le déebogage il passe toute les ligne (en pas à pas mais saute systématiquement les lignes de 12 à 18) et pourtant le code est exécuté »).
    1. Cause : le main() du cœur Arduino n'a aucune ligne dans la table DWARF. `lineForPc` lui prêtait la dernière ligne du croquis qui le précède en mémoire (ligne 45 de dmx-uno-lib.ino) : le pas s'arrêtait là, dans main(), puis refusait toute ligne de loop() — pile plus profonde que main(), jugée « dans un appel ». Même chose depuis le `{` d'ouverture de loop(), dont le prologue creuse la pile. Tout le corps de loop() filait d'un coup.
    2. [compiler.ts](src/compiler.ts) : `parseDwarfVariables` relève l'étendue (`DW_AT_low_pc` / `DW_AT_high_pc`) des fonctions du fichier de l'élève → `AvrDebugInfo.functions`. Les copies hors ligne des fonctions d'en-tête rangées dans l'unité du croquis (`Serial.begin(9600)` de HardwareSerial.h) sont écartées : sans ligne de l'élève, elles ne sont pas « dans le croquis ». `CACHE_FORMAT` 1 → 2 (les compilations en cache n'ont pas ces bornes).
    3. [avr.mts](src/webview/engines/avr.mts) : nouveau pas quand les bornes existent. Arrêt seulement sur un DÉBUT de ligne exact, jamais sur l'entrée d'une fonction (prologue). Un CALL / RCALL / ICALL / EICALL depuis le croquis, ou une interruption (pile qui descend sans appel), est franchi d'un bloc jusqu'au retour ; un RET / RETI autorise l'arrêt sur la même ligne (récursion, retour dans loop() au tour suivant). Pause hors du croquis (dans delay(), dans le cœur) : `ligneAppelante()` remonte la pile jusqu'à la première adresse de retour dans le croquis précédée d'un appel — la ligne montrée est celle qui a appelé delay().
    4. Sans bornes (croquis compilé en -Os avec LTO à cause d'une bibliothèque chronométrée comme SoftwareSerial : loop() est fondue dans main()), l'ancien pas s'applique, inchangé.
    5. Plafond de durée de frame testé APRÈS les arrêts, une fois sur 8192 instructions.
2. ✅ **Banc** nouveau [verify-debug-avr-pas.mjs](scripts/verify-debug-avr-pas.mjs) (`npm run verify:debugavr-pas`, dans `verify:all`) : VRAI croquis compilé par arduino-cli (cœur Arduino lié ; sauté si arduino-cli manque). Point d'arrêt ligne 4 puis 19 pas : `5 6 9 10 … 16 9 10 … 16 9`, deux tours complets de loop(), `etape` juste à chaque arrêt ; pause pendant `delay(300)` → ligne 13, pas suivant → 14 ; croquis SoftwareSerial en -Os : repli, le pas avance. 14 contrôles, `--ancien` : 8 échecs (`5 6 16 perdu`, le défaut de Frank). Vérifié aussi sur une copie de dmx-uno-lib.ino : 12 → 45 puis 12 → 18 au tour suivant, aucune ligne sautée.
    1. Typecheck et construction propres. `verify:debugavr` vert. `verify:all` : 146/148 verts, seuls `verify:i18n` et `verify:help-bars` rouges (traductions en attente de publication).
3. ℹ️ [_repro-dmx-pas.mjs](scripts/_repro-dmx-pas.mjs) : outil de diagnostic du pas à pas sur un croquis (copie, jamais l'original) — `node scripts/_repro-dmx-pas.mjs <ligne d'arrêt> <nombre de pas> [croquis.ino]`.

---

# v2026.9.5.163
1. ✅ **Marqueurs de fenêtre F1 et F2** (« Rajoute 2 marqueurs F1 et F2 (pour fenêtre). Par défaut ils apparaissent en dessous de M1 et M2, ils ont aussi leur flèche de rappel. Il sont positionnés par rapport au déclenchement et ne bouge pas quand on passe d'un frame start à l'autre. (…) Ils sont matérialisés par un rectangle coloré (mais vide) entre eux qui recouvre toutes les trames. Les bords du rectangle sont semi-transparent. »).
    1. [analyseur-vue.mts](src/webview/analyseur-vue.mts) : nouvelle bande `BANDE_F` (20 px) sous celle de M ; la barre de temps passe de 42 à 62 px (`REGLE_H`). Groupes `GROUPES` M (indices 0-1) et F (2-3) : même garage (`xGare`, F1 sous M1, F2 sous M2), même drapeau, chacun son bouton de rappel (`rappelA()` rend le groupe). F en violet `#8250df` / `#a371f7` (sombre), une seule teinte.
    2. `cadreFenetre()` : cadre VIDE entre F1 et F2, de la première piste à la dernière, bords de 3 px à 45 % d'opacité, un seul chemin tracé d'un coup (coins sans double couche). Un seul F posé : son bord seul. Un bord hors de vue : cadre ouvert, coupé à la main au bord des courbes (le contexte SVG des exports ne sait pas découper). Peint avant M : les traits de M1/M2 passent devant. Pas de trait pointillé ni d'écart pour F — la fenêtre encadre, elle ne mesure pas. L'export SVG garde le cadre.
    3. [analyseur.mts](src/webview/analyseur.mts) : `marqueurs` à 4 cases. `sauterTrame` (⏮ ⏭) décale F du saut de la vue → même place à l'écran. `suivreDeclenchementF()` (à chaque rendu) : le déclenchement tombé ailleurs (relance, nouveau run, autre réglage) décale F d'autant ; un déclenchement effacé ne compte pas, F attend le suivant. Clic du rappel F : F1/F2 au garage, M intacts. Bulles : F garé, rappel F.
    4. Bancs réaccordés à la barre de 62 px : bits, voies-partagees, dht-vue, export, recharge, rendu, trames, zoom, [_diag-analyseur-gestes.mjs](scripts/_diag-analyseur-gestes.mjs).
2. ✅ **Aide FR** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : paragraphe F1/F2. CHANGELOG (et le « - - » en trop du rappel M corrigé).
3. ✅ **Banc** nouveau [verify-analyseur-fenetre.mjs](scripts/verify-analyseur-fenetre.mjs) (`npm run verify:analyseur-fenetre`, port 9434, dans `verify:all`) : VRAIE souris en CDP — F1/F2 garés sous M1/M2, violets, rappel pâle, bulle ; F1 posé = un bord vertical 63,5 → h − 5,5, sans pointillé, vue immobile ; F2 collé au front à 5 px ; rectangle unique de F1 à F2, toutes pistes, opacité entre 0,2 et 0,8, vide (seuls les drapeaux sont remplis), pas d'écart ; déclenchement déplacé de 10 à 20 ms par le VRAI menu T → F à la même place de l'écran, M1 témoin emporté ; ⏭ puis ⏮ au VRAI clic → idem ; rappel F au clic → F au garage, M1 reste posé. 46 contrôles, `--ancien` : 36 échecs.
    1. Typecheck et construction propres. Tous les bancs de l'analyseur verts. `verify:all` : 145/147 ; `verify:i18n` et `verify:help-bars` rouges attendus (traductions, cf. 4).
4. ⏳ Traductions avant publication : [i18n.mts](src/webview/i18n.mts) — `Window marker {0}: drag it onto the curves. F1 and F2 frame a span that stays put on screen when ⏮ ⏭ jump to another frame, and follows the trigger: the same spot can be checked frame after frame.` et `Bring F1 and F2 back to their starting place`. Aide EN.
5. ℹ️ Les marqueurs (M comme F) ne sont pas gardés dans le .projix : comme avant.

---

# v2026.9.5.162
1. ✅ **Capture pleine : la durée gardée, pas l'heure** (« je mets sur 1GHz et 60k ech il s'arrête à 8,3 secondes. je fais relancer la capture, il s'arrête pareil mais annonce 22,3s je relance 44,4, 99,7 bref c'est variable »).
    1. Cause : le message affichait `tFin`, l'heure de la SIMULATION au dernier front gardé. Après une relance à 14 s, une capture de 8,3 s se disait pleine à 22,3 s. La capture, elle, tenait bien la même durée à chaque fois.
    2. [analyseur-capture.mts](src/webview/analyseur-capture.mts) `tDebutComplet` : la plus tardive des pertes (relance, rabotage), sinon 0. Durée gardée = `tFin − tDebutComplet`.
    3. [analyseur.mts](src/webview/analyseur.mts) : message `Capture full: {0} kept ({1} edges per channel). Click Restart capture to capture anew.` (`6 s kept (60 k edges per channel)`) ; `duree()` (deux chiffres, ms / s / min / h) et `nomProfondeur()` communs à la liste et au message.
2. ✅ **Échantillonnage expliqué** (« du coup à quoi sert échantillonnage ») : infobulle de la liste dans [analyseur-panel.ts](src/analyseur-panel.ts) — il fusionne les fronts plus proches qu'un échantillon, comme un vrai instrument, et ne change PAS la durée de la capture (la capture garde des fronts exacts, la profondeur dit combien). Paragraphe dans l'aide FR [sonde-logique.md](docs/fr/composants/sonde-logique.md).
3. ✅ **Profondeurs 5 k et 15 k** (« Rajoute 5k et 15k pour la profondeur de capture ») : `PROFONDEURS` = 5 k, 15 k, 60 k (défaut), 250 k, 1 M ; options de la liste, 60 k `selected` pour qu'une page neuve ne montre pas 5 k avant la restauration. Réserve d'avant le déclenchement : 500 et 1 500 fronts. Aide FR et CHANGELOG.
4. ✅ **Bancs** :
    1. [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : cinq profondeurs ; capture 5 k déclenchée (réserve 500, pleine au 5 000e front, 5 s gardées) ; relance d'une capture pleine (même durée, heure différente) ; durée gardée depuis la réserve. `--ancien=analyseur-capture` : 4 échecs.
    2. [verify-analyseur-profondeur.mjs](scripts/verify-analyseur-profondeur.mjs) : message `6 s kept`, relance à 6 500 ms au VRAI clic → même message (l'ancien code disait `6100.0` puis `12500.0 ms`, le cas de Frank) ; cinq choix avec leurs durées ; 6 bis : trois VRAIES flèches vers le haut → 5 k, run déclenché, pleine à `500 ms kept`. 30 contrôles, `--ancien` : 10 échecs.
    3. [verify-analyseur-recharge.mjs](scripts/verify-analyseur-recharge.mjs) A5 : `600 ms kept`.
    4. Typecheck et construction propres. `verify:all` : 144/146 ; `verify:i18n` et `verify:help-bars` rouges attendus (traductions, cf. 5). `verify:realtime` de nouveau vert (cf. v161, 4.5 : le renderer orphelin arrêté était bien la cause).
5. ⏳ Traductions avant publication : [i18n.mts](src/webview/i18n.mts) — `Capture full: {0} kept ({1} edges per channel). Click Restart capture to capture anew.` (remplace `Capture full at {0} ms…` de v161) ; `l10n/bundle.l10n.fr.json` — nouvelle infobulle de `Sampling` (l'ancienne clé ne sert plus). Aide EN.

---

# v2026.9.5.161
1. ✅ **Profondeur de capture réglable** (« Qu'est ce qui définit que la capture est pleine. Je viens de lancer en illimit et à 1MHz et je m'arrête les 2 fois à 8,3 s » → « Option B »).
    1. Cause du 8,3 s : plafond fixe de 60 000 fronts par voie côté page ; déclenchement survenu, 6 000 gardés avant et 54 000 après, puis la capture s'arrête. En DMX, la voie la plus active les remplit en 8,3 s.
    2. [analyseur-capture.mts](src/webview/analyseur-capture.mts) : `PROFONDEURS` = 60 k (défaut), 250 k, 1 M ; `reglerProfondeur()` (valeur absurde → défaut ; capture pleine → nouvelle acquisition ; sinon rabotage immédiat de chaque voie) ; réserve d'avant = profondeur / 10 ; `debit` (fronts/ms de la voie la plus active, mesuré depuis la perte ou le début).
    3. [analyseur-panel.ts](src/analyseur-panel.ts) : liste `Depth` après l'échantillonnage. [analyseur.mts](src/webview/analyseur.mts) `majProfondeurs` : chaque choix affiche sa durée estimée (`60 k (≈ 6 s)`, ms / s / min / h, deux chiffres) ; changement appliqué tout de suite pendant un run, gardé pour le suivant à l'arrêt ; profondeur reprise au rechargement de l'onglet.
    4. Hôte : [analyseur-journal.ts](src/analyseur-journal.ts) `reglerProfondeur` — la mémoire du journal suit la profondeur (tête = 7/6 de la profondeur, file bornée) ; [panel.ts](src/panel.ts) `profondeurAnalyseur` ; [projix.ts](src/projix.ts) `profondeur` écrit dans le .projix seulement hors défaut.
2. ✅ **Bouton ↻ Relancer la capture** (« Ajoute un bouton relancer la capture dans la barre de menu en haut de l'analyseur logique »).
    1. En tête de la barre, actif seulement pendant la simulation. `capture.relancer()` : mesure effacée, niveaux gardés, déclenchement réarmé — un TRIG resté haut ne redéclenche pas, il faut un nouveau front.
    2. Message de capture pleine : `Capture full at {0} ms. Click Restart capture to capture anew.`
3. ✅ **Aide FR** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : section « Profondeur et relance », réarmement du déclenchement.
4. ✅ **Bancs** :
    1. [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : bloc profondeur et relance (fenêtre glissante à 250 k, réserve, profondeur réduite ou allongée en cours et sur capture pleine, relance avec et sans déclenchement, débit). `--ancien` : 17 échecs.
    2. [verify-analyseur-recharge.mjs](scripts/verify-analyseur-recharge.mjs) A5 : profondeur gardée dans le .projix, journal de 700 000 fronts à 250 k sans trou en tête, reprise au rechargement. `--ancien` : 5 échecs.
    3. Nouveau [verify-analyseur-profondeur.mjs](scripts/verify-analyseur-profondeur.mjs) (`npm run verify:analyseur-profondeur`, port 9433) : vrai onglet en Chrome, VRAIE souris et VRAI clavier en CDP — bouton, durées affichées, relance au clic, déclenchement réarmé, capture pleine puis profondeur changée à la flèche du clavier, arrêt, reprise du réglage. `--ancien` : 20 échecs.
    4. Typecheck et construction propres. `verify:all` : 143/146. `verify:i18n` et `verify:help-bars` rouges attendus (traductions, cf. 5).
    5. ⏳ `verify:realtime` rouge, aussi seul : « reprise après pause » à 0,77 puis 0,79× (seuil 0,8). Hors lot : ce banc teste [avr.mts](src/webview/engines/avr.mts), non modifié. Cause probable : un renderer Chrome orphelin d'un banc (port 9421, profil `kablix-bits`) occupait un cœur depuis le 25/09, 12 h 41 ; arrêté. Mesure à refaire.
5. ⏳ Traductions avant publication : `l10n/bundle.l10n.fr.json` — `Restart capture`, `Depth` et leurs infobulles ; [i18n.mts](src/webview/i18n.mts) — `Capture full at {0} ms. Click Restart capture to capture anew.` (l'ancienne clé `…Set the trigger again to capture anew.` ne sert plus). Aide EN.
6. ℹ️ Limite connue : recharger l'onglet après une relance rejoue tout le journal de la session — la mesure d'avant la relance revient.
7. ℹ️ [_diag-analyseur-gel.mjs](scripts/_diag-analyseur-gel.mjs) toujours hors enregistrement (cf. v160, 7).

---

# v2026.9.5.160
1. ✅ **Gel de l'analyseur** (« De temps en temps tout se fige (les menus s'ouvrent mais pour le reste rien ne bouge, les curseurs, le déclenchement, le zoom, le déplacement), je suis obligé de le fermer et le relancer »).
    1. Cause : [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) `decoderTous` versait chaque décodage par `out.push(...decoder())` — une annotation par argument. Vue dézoomée sur une longue capture DmxSimple, bits affichés : plus de 150 000 annotations, la pile débordait. Le rendu levait à CHAQUE image : plus rien ne peignait, seuls les menus HTML répondaient.
    2. Versement un par un ; même motif corrigé dans [sim.mts](src/webview/sim.mts) (`garde.fronts.push(...log)`).
    3. Filet dans [analyseur.mts](src/webview/analyseur.mts) `rendu()` : un décodage qui lève est abandonné (console), la vue continue de peindre.
    4. Vitesse de la même vue : formateur de dixièmes gardé (`Intl.NumberFormat` neuf à chaque BREAK court), annotations retouchées sur place, largeurs de texte mesurées une fois, index par piste et par rangée dans [analyseur-vue.mts](src/webview/analyseur-vue.mts) (dichotomies au lieu d'un parcours complet par trame).
    5. Banc [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : 5 s de DmxSimple, bits affichés, deux décodages — `decoderTous` ne déborde pas et rend l'ordre du temps. `--ancien=analyseur-decodage` : 2 échecs.
2. ✅ **Copie SVG en image** (« Copy SVG → dans Word j'ai le fichier texte, dans Inkscape rien du tout »).
    1. Cause : `env.clipboard` de VS Code n'écrit que du texte. Word collait le code SVG, Inkscape ne voyait pas d'image.
    2. [analyseur.mts](src/webview/analyseur.mts) `copierEnImage` : la page écrit elle-même le presse-papier (`navigator.clipboard.write`) en deux formes — `image/svg+xml` pour Inkscape, `image/png` deux fois plus fin que l'écran pour Word (`vue.png()`, même `peindre()` que l'écran). Au-delà de 32 000 px de large, SVG seul. Écriture refusée → l'hôte copie le texte, comme avant.
    3. [panel.ts](src/panel.ts) : message `Kablix: curves copied to the clipboard as a picture.` quand l'image est passée ; infobulle de « Copie SVG » mise à jour.
3. ✅ **Export CSV : toutes les voies, fronts droits** (« il manque 2 signaux sur 3 (test sur dmx-uno), seul Sig est exporté. Il faut rajouter des temps de montée et de descente, sinon le tracé fait des droites entre les débuts et fins d'un signal »).
    1. Cause : le journal de session s'écrit par BROCHE. Sig, DMX− et DMX+ remontent toutes à la broche 3 : une seule ligne par front, sous la première voie.
    2. [analyseur-journal.ts](src/analyseur-journal.ts) `csvExport` (remplace `extraitCsv`) : format LARGE — `temps_ms` puis une colonne par voie. Chaque front = deux lignes au même instant, niveau d'avant puis niveau d'après : un tableur trace des créneaux verticaux. Case vide = niveau encore inconnu. Temps arrondis à la picoseconde (bruit flottant).
    3. La page envoie les colonnes : chaque voie posée, sous son nom affiché, lue comme à l'écran (`capture.estInversee` : câblage sur `−` et case « Inverser »). Sans elles (ancienne page), les voies déclarées du journal.
    4. M1 et M2 posés : lignes au niveau de chaque voie à M1 et à M2 encadrant la plage. En-tête : voies, broches, inversions, plage, mode de lecture.
    5. Tenue : 2 M de fronts → 2,9 s et 53 Mo en entier, 1,3 s pour 1 ms de plage.
    6. Banc [verify-analyseur-export.mjs](scripts/verify-analyseur-export.mjs) : 97 contrôles (colonnes, fronts doublés, plages, trois voies sur une broche dont une inversée, repli sans colonnes, copie image côté hôte). `--ancien` couvre aussi `src/*.ts` et la construction de panel.ts ; `--ancien=panel,analyseur-journal,analyseur` : 19 échecs, dont « seul Sig ».
4. ✅ **Bulles de la marge** (« Dans la marge il faudrait des bulles explicatives au survol de chaque bouton »).
    1. Les boutons sont peints dans le canvas : le `title` du canvas prend la bulle du bouton survolé ([analyseur.mts](src/webview/analyseur.mts) `bulleBouton`, `bulleMarqueur`). Curseur main sur les boutons.
    2. Pastille : réglages de la voie. T : à quoi sert le déclenchement ; armé sur la voie, lequel (`Rising edge`, `Falling edge`, `Frame start`, `START code 0x00`). P : à quoi sert le décodage et quels bus ; décodé, lequel. M1 et M2 : garés, à quoi ils servent ; posés, comment les ranger. Flèche de rappel inchangée.
    3. Banc [verify-analyseur-marqueurs.mjs](scripts/verify-analyseur-marqueurs.mjs) section 6, VRAIE souris : 12 contrôles. `--ancien=analyseur` : 10 échecs.
    4. Aide FR [sonde-logique.md](docs/fr/composants/sonde-logique.md) : bulles, inversion dans les réglages de la pastille, Copie SVG en image, colonnes du CSV.
5. ✅ **Icône de l'analyseur retouchée par Frank** ([analyseur.svg](media/analyseur.svg), [icones.svg](media/icones.svg)) : enregistrée telle quelle. Rendu vérifié en Chrome à 16 et 128 px, fonds clair et sombre : rien de rogné.
6. ⏳ Traductions avant publication (`l10n/bundle.l10n.fr.json`) : `Kablix: curves copied to the clipboard as a picture.`, nouvelles infobulles de « Copie SVG » et « Exporter CSV », les sept bulles de la marge (`Channel settings…`, `Trigger: wait…`, `Trigger on this channel: {0}…`, `Decoding: read…`, `Decoding: {0}…`, les deux `Marker {0}…`). Aide EN ([sonde-logique.md](docs/en/composants/sonde-logique.md)).
7. ℹ️ [_diag-analyseur-gel.mjs](scripts/_diag-analyseur-gel.mjs) (script de mesure du gel) laissé hors enregistrement : à garder ou non, à toi de voir.
8. ✅ **Tests** : typecheck et construction propres. `verify:all` : 141/145. `verify:i18n` et `verify:help-bars` rouges attendus (traductions, cf. 6). `verify:transistor` (défilement d'une liste mesuré trop tôt) et `verify:servo` (angle relevé à 0,3 s) rouges sous charge, verts seuls : 185 et 18 contrôles.

---

# v2026.9.5.159
1. ✅ **Menu ☰ des exports de l'analyseur** (« Le bouton Exporter en CSV disparait au profit d'un bouton hamburger qui ouvre un menu dans lequel on retrouve : Exporter SVG, Copie SVG, Exporter SVG »). Lu : Exporter CSV, Copie SVG, Exporter SVG.
    1. [analyseur-panel.ts](src/analyseur-panel.ts) : bouton `#menu-export` (☰, `aria-haspopup`, `aria-expanded`) à la place de `#exporter` ; menu `#menu-export-liste` écrit caché dans la page, trois entrées `data-export` avec leurs infobulles.
    2. Classe `menu-flottant`, pas `.flottant` : `.flottant` désigne LE panneau ouvert d'une voie, et quatre bancs le cherchent ainsi (`verify-analyseur-trames` lisait les entrées du menu ☰ à la place du menu T : 10 échecs avant la correction).
    3. [analyseur.mts](src/webview/analyseur.mts) : ouvert sous le bouton ; fermé au second clic, à Échap, au clic à côté, au choix d'une entrée et à l'ouverture d'un panneau de voie.
2. ✅ **CSV borné par M1 et M2** (« Même mécanique pour l'export csv. On place M1 au début de l'export souhaité et M2 à la fin »).
    1. La page envoie `analyseurExport { plage }` quand les deux marqueurs sont posés à deux instants distincts ; sans eux, `analyseurExport` nu → tout le journal, comme avant.
    2. [analyseur-journal.ts](src/analyseur-journal.ts) `extraitCsv` : en-tête gardé, plus une ligne `# plage exportée : de a à b ms` avant la ligne de colonnes ; puis le niveau de chaque voie à M1 (ligne datée de M1, recopiée de son dernier front d'avant ; aucune si la voie n'a pas encore bougé) ; puis les fronts compris entre M1 et M2 (bornes incluses), triés par temps. L'ordre des marqueurs ne compte pas.
3. ✅ **Copie SVG et Exporter SVG** (« On place M1 au début de l'export souhaité et M2 à la fin. Le facteur de zoom est celui actuellement sélectionné »).
    1. Nouveau [contexte-svg.mts](src/webview/contexte-svg.mts) : `ContexteSvg`, contexte 2D qui écrit du SVG au lieu de peindre. Chemins, rectangles, arrondis, textes mesurés par un vrai canvas ; couleurs en `#rrggbb` + opacité ; ni `rgba()` ni `dominant-baseline` (lecteurs anciens).
    2. [analyseur-vue.mts](src/webview/analyseur-vue.mts) : le dessin passe dans `peindre()`, commun à l'écran et à `svg()`. En export : fond plein du thème, ni boutons T/P, ni flèche de rappel, ni marqueurs garés ou hors plage, ni réticule.
    3. [analyseur.mts](src/webview/analyseur.mts) `exporterSvg` : plage = M1 → M2, sinon la fenêtre affichée ; largeur = marges + durée × px/ms de l'écran. Refus envoyés à l'hôte : `vide` (rien de mesuré), `etroit` (moins de 40 px de courbe), `large` (plus de 50 000 px).
    4. [panel.ts](src/panel.ts) `exporterSvgAnalyseur` : presse-papier (`env.clipboard`) ou dialogue `.svg` à côté du .projix (`demanderCibleAnalyseur`, commun au CSV) ; refus dits en avertissement, avec la largeur et quoi faire (zoomer, dézoomer).
4. ✅ **CHANGELOG par thème** (« Désormais tu organisera le changelog par thème… »). Section 2026.9.6 regroupée : dans chaque partie, les entrées d'un même thème se suivent (composants, analyseur, Grove DMX512, Pico, débogage…). Texte des entrées inchangé. Consigne gardée en mémoire.
5. ✅ **Aide FR** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : section « Exporter » ; marqueurs M1 et M2 ajoutés aux gestes (ils n'y figuraient pas).
6. ✅ **Banc** [verify-analyseur-export.mjs](scripts/verify-analyseur-export.mjs) réécrit :
    1. Page : vrai HTML et vrai `analyseur.mts` en Chrome, VRAIE souris en CDP — menu (ouverture, trois entrées dans l'ordre, fermetures), M1 et M2 glissés, molette. SVG relu : XML valide, image décodée et peinte (sur une page vierge : la CSP de l'onglet refuse les images), fond du thème, noms des voies, M1 et M2 aux bords, graduations à l'échelle de l'écran, sans boutons T/P. Refus `etroit` et `large` provoqués à la souris.
    2. Hôte : plages CSV exactes (à l'envers, sans front, avant tout front), SVG copié et enregistré octet pour octet, refus sans dialogue ni presse-papier, contenu non SVG ignoré.
    3. **82 contrôles verts** ; `--ancien=analyseur` : 5 échecs.
7. ✅ **Bancs de l'analyseur solides sous charge** : `verify:all` a fait tomber trames, voies-partagees et bouton (verts seuls). Cause : sept bancs en parallèle, Chrome met plus de 10 s à ouvrir son port de mise au point, et la page plus de 10 s à se dire prête ; les bancs n'attendaient que 10 s (12 s pour bouton). Attentes portées à 30 s dans les neuf bancs Chrome de l'analyseur (export, trames, voies-partagees, bouton, bits, zoom, marqueurs, dht-vue). Preuve : les neuf lancés ensemble, deux passes, 9/9 verts (avant : 2 à 3 rouges par passe, jamais les mêmes).
8. ✅ **Tests** : typecheck et construction propres. `verify:all` : 140/145 ; les 3 bancs de l'analyseur ci-dessus (corrigés, cf. 7) ; `verify:i18n` et `verify:help-bars` rouges attendus (traductions, cf. 9).
9. ⏳ Traductions avant publication (`l10n/bundle.l10n.fr.json`) : `Copy SVG`, `Export SVG`, infobulle du ☰, infobulles des trois entrées (celle de `Export CSV` a changé : M1 et M2), `SVG pictures`, `Export the logic analyzer curves (SVG)`, `Kablix: curves copied to the clipboard as SVG.`, les deux avertissements de largeur. Libellés FR donnés par ta consigne : « Exporter CSV », « Copie SVG », « Exporter SVG ». Aide EN ([sonde-logique.md](docs/en/composants/sonde-logique.md)).

---

# v2026.9.5.158
1. ✅ **⏮ ⏭ sautent les trames identiques** (réponse « A » à l'option du lot .157 : DmxSimple renvoie la même trame toutes les ~2 ms, ~490 fois par couleur). [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) `changementsDeTrame` : garde le début d'une trame quand son contenu diffère de la trame précédente DU MÊME décodage, la première toujours. Contenu = textes des annotations hors `cadre` (BREAK et sa durée, MAB, PAUSE, MBB, présence) et hors résumé. [analyseur.mts](src/webview/analyseur.mts) `sauterTrame` s'en sert : ⏭ va au contenu suivant, ⏮ au début de la série d'avant. Le déclenchement « Frame start » garde toutes les trames (`debutsDeTrame`).
2. ✅ Infobulles de ⏮ ⏭ ([analyseur-panel.ts](src/analyseur-panel.ts)) et aide FR ([sonde-logique.md](docs/fr/composants/sonde-logique.md)) disent le saut.
3. ✅ **Bancs** :
    1. [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : six trames DmxSimple (rouge ×3 dont une au BREAK de 95,7 µs, cyan ×2, rouge) → trois changements ; DMX et UART entrelacés, chacun comparé à ses propres trames. **331 contrôles verts.**
    2. [verify-analyseur-trames.mjs](scripts/verify-analyseur-trames.mjs) : répétitions identiques de A et B dans la ligne série, vraie souris : ⏭ et ⏮ les sautent. **24 contrôles verts** ; `--ancien` : 5 échecs.
4. ⏳ Traductions avant publication : les deux infobulles de ⏮ ⏭ (`l10n/bundle.l10n.fr.json`), aide EN.

---

# v2026.9.5.157
1. ✅ **Ton icône Kablix** (« J'ai refait mon icone kablix. Tu ne la modifies plus. STP. Et c'est celle-ci qui est celle des fichier projix »). [media/kablix.ico](media/kablix.ico) enregistré tel que tu l'as livré (165 Ko), sans y toucher. Consigne gardée en mémoire : plus jamais modifié ni régénéré. Aucun script du projet ne le réécrit. `refreshProjixIcon` (lot .156) remplacera la copie de `%LOCALAPPDATA%\Kablix` au prochain lancement, puisqu'elle diffère du paquet.
2. ✅ **dmx-pico : 17 canaux dans le désordre pour 4 envoyés.** Cause : ton schéma pose trois pinces (Sig, DMX+, DMX−) qui remontent toutes à GP0. Le moteur branchait le journal UART une fois PAR PINCE : chaque octet y était versé trois fois, bout à bout. Une trame de 6 octets se lisait START code + 17 canaux, valeurs en triple. [pico.mts](src/webview/engines/pico.mts) et [avr.mts](src/webview/engines/avr.mts) `setLogicProbes` : une broche une seule fois (`new Set(names)`).
3. ✅ **Bouton de rappel de M1 et M2** (« Si on zoom on peut perdre les curseurs M1 et M2… un bouton flèche vers la gauche qui les ramène dans leur position initiale… tout à gauche de la marge »). [analyseur-vue.mts](src/webview/analyseur-vue.mts) : flèche ← dessinée tout à gauche de la bande des marqueurs (`RAPPEL_W` = 18 px, `zoneRappel`, `rappelA`), pâle tant qu'aucun marqueur n'est posé ; le garage de M1 et M2 décalé d'autant. [analyseur.mts](src/webview/analyseur.mts) : un clic les renvoie au garage ; curseur main et info-bulle au survol.
4. ✅ **dmx-uno : chaque trame répétée « plein de fois » avant la suivante.** Deux choses mêlées :
    1. **Défaut réel** : DmxSimple ne tient le BREAK que 76,6 µs avec ton binaire (onze `delayMicroseconds(8)`), sous les 88 µs de la norme. L'analyseur le lisait en octet mal cadré, et toute la suite en une trame géante où c1-c4 revenaient jusqu'à c512. [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) `breakDmxMinMs` : seuil = min(88 µs, un créneau de 11 bits) − 1 ns, comme un vrai récepteur (un octet valable n'est jamais bas plus de 9 bits). Étiquette `BREAK 76,6 µs < 88 µs` quand il est court. Même seuil au déclenchement `START code` ([analyseur-capture.mts](src/webview/analyseur-capture.mts)).
    2. **Comportement réel, pas un défaut** : DmxSimple renvoie tout l'univers en boucle, une trame toutes les ~2 ms, soit ~490 trames identiques par couleur tenue une seconde. C'est ce que montre un vrai analyseur.
5. ✅ **Bouton Analyseur dans la barre de simulation** (« Dans media\icones.svg, j'ai rajouté une icone Analyseur… Il n'apparaîtra que si une simulation avec analyseur logique existe et a été fermée et permettra de la rouvrir »). Icône extraite de ta planche : [media/analyseur.svg](media/analyseur.svg) (`_extract-icon.mjs Analyseur`). Bouton `#open-analyseur` caché par défaut ([webview-html.ts](src/webview-html.ts)). Visible quand trois conditions tiennent :
    1. une pince sur le schéma — seule la page le sait ([sim.mts](src/webview/sim.mts) `majBoutonAnalyseur`) ;
    2. quelque chose à rouvrir : onglet déjà vu ouvert dans la session, mesure au journal, ou capture d'un ancien .projix — seul l'hôte le sait ;
    3. l'onglet fermé.
   Hôte : [analyseur-panel.ts](src/analyseur-panel.ts) prévient à chaque ouverture, fermeture ou changement de clé (`surChangement`, simple ensemble d'écouteurs : les faux `vscode` des bancs n'ont pas d'`EventEmitter`). [panel.ts](src/panel.ts) `signalerAnalyseur` envoie `analyseurOnglet {ouvert, rouvrable}` sans doublon, et le redit à une page rechargée. Un clic poste `openAnalyseur`. La sonde ouvre toujours l'analyseur d'elle-même au lancement.
6. ✅ **Aide FR** : [USAGE.md](docs/fr/USAGE.md) (barre de simulation : « rouvrir l'analyseur logique ») et [sonde-logique.md](docs/fr/composants/sonde-logique.md) (onglet fermé par mégarde).
7. ✅ **Bancs** :
    1. Nouveau [verify-analyseur-bouton.mjs](scripts/verify-analyseur-bouton.mjs) (`verify:analyseur-bouton`, port 9431, dans `verify:all:serie`). Volet hôte : vrai constructeur (`createForHost`), parcours prêt → run → ouvert → fermé → page rechargée → rouvert, second atelier sans effet sur le premier, ancien .projix. Volet page : vrais HTML, CSS et `sim.mts` en Chrome, icône chargée, VRAI clic en CDP. **31 contrôles verts.** Contre-épreuve `--ancien` : 25 échecs ; `sim.mts` seul en HEAD : 3 échecs ; `analyseur-panel.ts` seul : échec nommé.
    2. [verify-dmx.mjs](scripts/verify-dmx.mjs) : trois pinces sur GP0, canaux comptés par trame, trames DmxSimple séparées. **115 contrôles verts** ; `--ancien` rouge.
    3. [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : BREAK DmxSimple de 76,6 µs, seuil `breakDmxMinMs`, bouton de réouverture dans les sources ; `--ancien` rouge.
    4. [verify-analyseur-marqueurs.mjs](scripts/verify-analyseur-marqueurs.mjs) : étape 5, rappel à la vraie souris après un zoom à la molette ; `--ancien` rouge.
    5. [verify-help-bars.mjs](scripts/verify-help-bars.mjs) : `#open-analyseur` exigé dans l'aide.
8. ✅ **Tests** : `typecheck` et construction verts. `verify:all` : 145 bancs en 678 s, 136 verts. Rouges :
    1. 6 bancs Chrome de l'analyseur (trames, voies-partagees, zoom, bouton, dht-vue, bits), lancés ensemble au départ : « Chrome ne répond pas sur le port ». Rejoués seuls : tous verts (22, 22, 15, 31, vert, 43).
    2. `verify:deleted-file` : vrai défaut de banc. `updateTitle` prévient désormais la page (`signalerAnalyseur`), et le squelette d'atelier du banc n'avait pas de `post`. [verify-deleted-file.mjs](scripts/verify-deleted-file.mjs) : `post` muet ajouté. **34 contrôles verts.**
    3. `verify:i18n` et `verify:help-bars` : traductions EN attendues (point 10), rouges comme prévu.
9. ℹ️ Le binaire compilé par les bancs, du même `dmx-uno-lib.ino`, tient le BREAK 95,7 µs : le cas court est prouvé sur une trame synthétique de 76,6 µs.
10. ⏳ Traductions avant publication : `Bring M1 and M2 back to their starting place` ([i18n.mts](src/webview/i18n.mts)), `Reopen the logic analyzer` (`l10n/bundle.l10n.fr.json`), aide EN ([USAGE.md](docs/en/USAGE.md) : `verify:help-bars` l'attend, [sonde-logique.md](docs/en/composants/sonde-logique.md)).

---

# v2026.9.5.156
1. ✅ **Icône `.projix` à fond vert** (« à partir d'une certaine taille mon icone kablix prends un fond vert qu'elle n'avait pas avant »). Cause : [media/kablix.ico](media/kablix.ico) refait au lot v2026.7.225 (audit du vsix) depuis un PNG en palette détouré sur vert pur : les images 16 à 128 px avaient un fond `#00FC00` OPAQUE, seule la 256 px gardait sa transparence. Avant ce lot, le `.ico` portait l'ancien logo « K » ; le médaillon est arrivé avec le défaut.
2. ✅ **`kablix.ico` reconstruit** depuis le médaillon RGBA sain (`media/icon.png` d'avant cf99cf6) : 8 tailles (256, 128, 96, 64, 48, 32, 24, 16), réduction Lanczos, PNG en palette 256 couleurs AVEC alpha. 45 Ko (37 Ko avant, 155 Ko en couleurs pleines, sans différence visible au zoom). Coins transparents et bords adoucis contrôlés à chaque taille ; planche avant/après sur fond clair et sombre.
3. ✅ **Copie déjà installée remplacée** : le script d'association copie l'icône dans `%LOCALAPPDATA%\Kablix\kablix.ico`, et le registre pointe sur cette copie ; corriger le paquet ne suffisait pas. [associate.ts](src/associate.ts) `refreshProjixIcon()`, appelé à l'activation ([extension.ts](src/extension.ts)) : si la copie existe et diffère de l'icône du paquet, le script est rejoué en silence (copie, registre, `SHChangeNotify`). Copie absente (jamais associé, ou association retirée) : rien. Arguments du script mis en commun (`scriptArgs`, `packagedIcon`).
4. ✅ **Tests** : `typecheck` et construction verts ; `verify:docs` vert ; banc jetable (esbuild, `vscode` et `child_process` simulés, aucun registre touché) sur le vrai `refreshProjixIcon` : copie absente → 0 appel, copie identique → 0 appel, copie verte → 1 appel avec les bons arguments. **`verify:all`** : 144 bancs en 738 s, 139 verts. Rouges : `verify:i18n` (traductions attendues à la publication) ; `verify:servo`, `verify:analyseur-export`, `verify:analyseur-marqueurs`, `verify:analyseur-bits` (charge des bancs en parallèle), verts rejoués seuls (18, 33, 49 et 43 contrôles).
5. ℹ️ Ta copie locale n'a pas été touchée : elle sera remplacée au prochain lancement de l'extension construite (F5). Si l'Explorateur garde l'ancienne image, `ie4uinit.exe -show` vide son cache.
6. ℹ️ `media/icon.png` (icône de la place de marché) : même PNG en palette, mais sans vert visible ; bord crénelé (transparence tout ou rien). Pas touché.

---

# v2026.9.5.155
1. ✅ **rp2040js 1.3.4 → 1.4.0** (« Vérifie (rp2040js 1.3.4 → 1.4.0) et si nécessaire fais la mise à jour », puis « vas y pour la mise à jour de rp2540 »). Tes deux gestes (le classifieur me les refusait) : `patches/rp2040js+1.3.4.patch` déplacé dans `A Examiner/patches/`, `npm install rp2040js@1.4.0` ([package.json](package.json), `package-lock.json`). Le portage du brouillon posé sur la 1.4.0 installée, ramené en LF comme le paquet d'origine, puis `npx patch-package rp2040js` → [patches/rp2040js+1.4.0.patch](patches/rp2040js+1.4.0.patch) : mêmes 7 fichiers et mêmes +1007 / −695 lignes que l'ancien, aucun CRLF ; `npx patch-package` le rapporte appliqué.
2. ✅ **Conversions cycles ↔ temps de [pico.mts](src/webview/engines/pico.mts)** : la 1.4.0 simule les PLL, et `mcu.clkSys` suit maintenant la fréquence que programme le firmware (200 MHz après `machine.freq(200_000_000)`), alors que le cœur avance toujours de 8 ns par cycle. Les six conversions (DHT, HC-SR04, NeoPixel, `pulseActive`, `readPwmDuty`, servo) passent par `nanosParCycle` = `chip.cycleNanos`, le pas réel du cœur.
3. ✅ **`suivreClkPeri` retiré du RP2040** ([rp-chip.mts](src/webview/engines/rp-chip.mts)) : la 1.4.0 suit elle-même `CLK_PERI_CTRL` et prévient les UART (`clkPeriChanged`) ; notre enveloppe réécrivait `clkPeri` par-dessus sans prévenir. Gardée pour le RP2350 (rp2350js fige toujours clk_peri). Preuve : `verify:dmx` 109/109, décodage du DMX Pico à 250 000 bauds compris.
4. ✅ **Nouveau banc** [verify-pico-freq.mjs](scripts/verify-pico-freq.mjs) (`verify:pico-freq`, dans `verify:all:serie`) : vrai firmware MicroPython, `machine.freq(200_000_000)` puis servo à 1,5 ms sur 20 ms. **6 contrôles verts** (clkSys suivi, `sleep_ms(200)` = 199 772 µs, impulsion 1 500,0 µs, rapport 0,0750). **Contre-épreuve** `--ancien` (pico.mts et rp-chip.mts de HEAD) : impulsion lue 937,5 µs, 1 échec. **État publié** (1.3.4 + HEAD, mesuré dans le brouillon) : 2 400 µs — la PWM comptait à 125 MHz un diviseur calculé pour 200 : le servo était déjà faux après `machine.freq()`.
5. ✅ **Tests** : `typecheck` et construction verts ; bancs Pico `verify:micropython`, `dmx`, `servo`, `ultrasonic`, `dht22`, `dht-e2e`, `neopixel`, `pwmled`, `pico2` (rp2040 et rp2350), `serial`, `realtime`, `simspeed`, `ds18b20-moteur`, `npchain`, `picow-led`, `pin-readback` : 16/16 verts. **`verify:all`** : 144 bancs en 633 s, 140 verts. Rouges : `verify:i18n` (traductions attendues à la publication) ; `verify:decode` (référence datée de 1.3.4, corrigé : point 6) ; `verify:analyseur-dht-vue` et `verify:analyseur-export` (onglet Chrome pas monté sous la charge des 8 bancs en parallèle), verts rejoués seuls (33 contrôles pour l'export).
6. ✅ **Référence du décodeur M0** [_decode-reference.json](scripts/_decode-reference.json) : `_gen-decode-rp2040.mjs` rejoué dans le brouillon sur le `cortex-m0-core.js` propre de la 1.4.0 (identique octet pour octet à celui de la 1.3.4). Seul le champ `version` change. `verify:decode` : 6 contrôles verts, 65 536 opcodes et 16,8 M couples larges décodés comme la cascade d'amont.
7. ℹ️ **Limite connue, inchangée** : le cœur et les PIO avancent toujours à 125 MHz. Après `machine.freq()`, un programme ne va pas plus vite, et une PIO réglée en fréquence tourne au rapport 125 / fréquence choisie. Pico 2 : rp2350js ne simule pas les PLL, `machine.freq()` n'y change rien.
8. ℹ️ En-tête de [rp-chip.mts](src/webview/engines/rp-chip.mts) passé à 1.4.0. Mentions de rp2040js 1.3.x laissées dans [vitesse-pico.md](scripts/vitesse-pico.md) et [_banc-rp2040js-nu.mjs](scripts/_banc-rp2040js-nu.mjs) : ce sont des relevés datés.

---

# v2026.9.5.154
1. ✅ **Tensions du SN75176A sur les voies DMX- et DMX+** (« pour le sn 75176A VOH = 3,7 V et VOL = 1,1 V ce sont ces tensions que je veux sur DMx- et DMx+ »). Nouveau champ de manifeste `probeLevels` (patte → `[bas, haut]` en volts), à côté de `probeMirrors` et `probeInverted` : [catalog.mts](src/webview/diagram/catalog.mts), [kompixLibrary.ts](src/kompixLibrary.ts), [build-kompix.mjs](scripts/build-kompix.mjs), [_lire-kompix.mjs](scripts/_lire-kompix.mjs). Champ à part : une version qui ne le connaît pas (la 2026.9.5 en ligne, qui télécharge les composants depuis main) l'ignore et garde les tensions de la carte.
2. ✅ **Modèle** [model.mts](src/webview/diagram/model.mts) : `LogicProbeVoie.niveaux?: { bas, haut }`. Le suivi du fil garde les tensions du PREMIER reflet traversé, celui dont la sortie pilote le point pincé ; une carte traversée plus loin ne les reprend pas. Aide `inversion` renommée `apportReflet` (inversion et tensions, trois appels).
3. ✅ **Atelier et onglet** : [sim.mts](src/webview/sim.mts) envoie `volts` = `niveaux.haut` (sinon 3,3 V / 5 V de la carte) et `voltsBas` = `niveaux.bas` (absent sans niveaux). [analyseur.mts](src/webview/analyseur.mts) le garde s'il est entre 0 et la tension haute, [analyseur-vue.mts](src/webview/analyseur-vue.mts) l'écrit face au trait bas (0 V sinon).
4. ✅ **Composant dmx-grove 2026.9.3** : `"probeLevels": { "+": [1.1, 3.7], "-": [1.1, 3.7] }` dans [_sources.json](kablix_components/_sources.json) ; `build-kompix` et `build-components-index` relancés (paquet, vignette, index, README). Fiche [dmx-grove/fr.md](kablix_components/help/dmx-grove/fr.md) et [sonde-logique.md](docs/fr/composants/sonde-logique.md) : phrase sur les tensions de l'émetteur.
5. ✅ **Bancs** : [verify-analyseur-voies-partagees.mjs](scripts/verify-analyseur-voies-partagees.mjs), 6 contrôles de plus (22) — modèle sur le vrai schéma dmx-uno-lib (DMX± à 1,1 / 3,7 V, Sig sans, manifeste d'avant sans tensions, émetteur suivi d'une carte sans tensions), marge relevée à l'écran (« 3.7 V » face au haut, « 1.1 V » face au bas, Sig à « 5 V » / « 0 V », tension basse incohérente écartée). **Contre-épreuve** `--ancien` : 3 échecs. [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : deux contrôles sur l'envoi de `sim.mts` (hors `--ancien`), et le bloc `case 'voies'` découpé jusqu'au `case` suivant (la longueur fixe de 3 600 caractères laissait sortir `capture.renumeroter(` dès qu'une ligne s'ajoutait).
6. ✅ **Tests** : `typecheck` et construction verts ; les 19 bancs de l'analyseur et des sondes, `verify:kompix`, `verify:dmx` (109), `verify:docs` verts.
7. ℹ️ `build-kompix` a réécrit huit autres paquets (ds18b20, ds18b20-etanche, grove-light-sensor, grove-rfid, grove-uno, ir-barrier, soil-moisture-sensor, spot) : contenu identique fichier par fichier, seules les dates du zip changent. Enregistrés tels quels.
8. ⏳ Traductions avant publication : fiche EN de dmx-grove (`help/dmx-grove/en.md`) et de la sonde logique (tensions de l'émetteur).

---

# v2026.9.5.153
1. ✅ **Flèches ⏮ ⏭ dans l'analyseur** (« Rajoute des flèches (flèche avec trait vertical ⏮ ⏭) qui permettent de sauter d'une trame à l'autre en positionnant le début de la trame à gauche »). [analyseur-panel.ts](src/analyseur-panel.ts) : `#trame-prec` et `#trame-suiv` autour de ◀ ▶, grisés sans décodage. [analyseur.mts](src/webview/analyseur.mts) `sauterTrame()` : cherche le début de trame suivant ou précédent, tous décodages mêlés dans l'ordre du temps, et le pose à 2 % du bord gauche (`MARGE_TRAME`), zoom inchangé. Au bout de la capture, la flèche ne bouge plus.
2. ✅ **Début de trame, par protocole** : [analyseur-decodage.mts](src/webview/analyseur-decodage.mts), drapeau `trame` posé par chaque décodeur — I²C : `START` hors trame (pas le START répété) ; SPI : `CS ↓`, ou sans CS le premier octet d'une salve (écart > 4× l'écart ordinaire) ; UART : premier caractère après un silence d'au moins un caractère ; 1-Wire : `RESET` ; DHT : demande du maître ; DMX : `BREAK`. `debutsDeTrame()` les trie et ignore les décodages incomplets.
3. ✅ **Déclenchement « Frame start »** (« pour tous les protocoles, tu prévois un déclenchement sur début de trame comme pour le DMX »). Menu T d'une voie de données décodée (hors DMX, qui garde `START code 0x00`). [analyseur-capture.mts](src/webview/analyseur-capture.mts) : sens `'trame'`, `chercherTrame()` décode les 100 ms qui précèdent (`RECUL_TRAME_MS`) et prend le premier début après l'armement ; en direct, une garde de 50 ms (`GARDE_TRAME_MS`) écarte un faux début : la fenêtre de recul coupe un caractère, et le suivant semble sortir d'un silence. Changer le décodage relance la recherche (`reglerDecodages`). Bouton T dessiné : trait suivi d'un créneau ([analyseur-vue.mts](src/webview/analyseur-vue.mts)). [projix.ts](src/projix.ts) : `'trame'` enregistré.
4. ✅ **Défaut du point 10 de .152 corrigé** : `restaurer()` avance `idDecodage` au-delà des identifiants rechargés, et règle les décodages AVANT le déclenchement (le début de trame en a besoin).
5. ✅ **Fiche d'aide** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : flèches ⏮ ⏭, paragraphe « Début de trame » avec la liste par protocole. **CHANGELOG** : deux entrées Nouveauté sous 2026.9.6.
6. ✅ **Bancs** : [verify-analyseur.mjs](scripts/verify-analyseur.mjs), section « Début de trame » (drapeaux des six décodeurs, `debutsDeTrame`, capture armée avant, pendant et après, décodage posé après coup, flot continu de 260 ms, I²C par tranches). Contre-épreuve de la garde (greffon qui la met à 0, dans le brouillon) : les contrôles du flot continu échouent. Nouveau [verify-analyseur-trames.mjs](scripts/verify-analyseur-trames.mjs) (`verify:analyseur-trames`, port 9429, dans `verify:all:serie`) : VRAIS clics sur ⏮ ⏭ et dans les menus P et T, position lue à l'écran (front d'ouverture au bord gauche à 2 px près) et dans la fenêtre confiée à VS Code, zoom gardé, « Frame start » absent d'une voie sans décodage, identifiant d'un décodage ajouté après réouverture. **22 contrôles verts ; contre-épreuve** `--ancien` : 14 échecs.
7. ✅ **Tests** : `typecheck` et construction verts ; les 19 bancs de l'analyseur et des sondes verts.
8. ℹ️ **Bilan `verify:all` du lot .152** : 142 bancs en 665 s, 141 verts. Seul rouge : `verify:i18n`, les traductions attendues à la publication.
9. ⏳ Traductions avant publication : `Frame start` ([i18n.mts](src/webview/i18n.mts)), les deux infobulles de ⏮ ⏭ (`l10n/bundle.l10n.fr.json`), fiche EN de la sonde logique (flèches, début de trame).

---

# v2026.9.5.152
1. ✅ **Tes modifications enregistrées et envoyées** (70064ec : todo, dmx-pico avec canal 4 = 220, projets DMX).
2. ✅ **dmx-pico : on repart du tien.** Programme de [_spec.mjs](testkablix/_spec.mjs) aligné sur ton `dmx-pico.py`, avec la mention « ne pas régénérer dmx-pico » ; `_generate.mjs` n'a pas été relancé.
3. ✅ **Décodage DMX du Pico sans bibliothèque** (« je ne vois pas le bon décodage mais des pauses et cadrages. Une fois ça a marché »). Deux causes, mesurées sur ton programme avec [_diag-dmx-pico-decodage.mjs](scripts/_diag-dmx-pico-decodage.mjs) :
    1. **Débit faux** : MicroPython branche `clk_peri` sur la PLL USB (48 MHz, `CLK_PERI_CTRL = 0x840`) et calcule le diviseur de l'UART pour 48 MHz ; rp2040js le lisait à 125 MHz. `UART(…, 250000)` sortait à 651 000 bauds. [rp-chip.mts](src/webview/engines/rp-chip.mts) : `suivreClkPeri()` suit la source choisie par le programme (clk_sys, PLL USB, ROSC, XOSC), sur RP2040 et RP2350 (où le registre est gardé par Kablix, la bibliothèque le relisant `0xFFFFFFFF`).
    2. **BREAK sur le fil du rasoir** : l'émulateur émettait 88 µs pile, le seuil du récepteur. À plusieurs secondes d'heure absolue, la différence de deux dates flottantes donnait 87,999… µs : BREAK lu comme un octet mal cadré. D'où le « une fois ça a marché » : ça dépendait de l'instant. [uart-fronts.mts](src/webview/engines/uart-fronts.mts) `frontsDeBreak` émet les minima de l'ÉMETTEUR (92 µs + 12 µs de marque) ; décodeur ([analyseur-decodage.mts](src/webview/analyseur-decodage.mts)) et déclenchement ([analyseur-capture.mts](src/webview/analyseur-capture.mts)) acceptent 88 µs moins 1 ns.
4. ✅ **Banc** [verify-dmx.mjs](scripts/verify-dmx.mjs) : pinces posées (`setPulseMonitors`, sans elles l'Uno rendait « 0 BREAK »), un BREAK sans START code toléré au démarrage du Pico, contrôles du décodage analyseur sur uno, uno-lib et pico. **109/109**.
5. ✅ **Traits de M1 et M2 en pointillés** ([analyseur-vue.mts](src/webview/analyseur-vue.mts), `setLineDash([2, 3])`, remis à plein après).
6. ✅ **L'analyseur garde son zoom** (« si je déplace l'onglet ou que je change un paramètre … la courbe est bien gardée mais pas le facteur de zoom »). Deux causes :
    1. **Onglet déplacé** : VS Code recharge la page, qui repartait de « toute la capture ». [analyseur.mts](src/webview/analyseur.mts) range la fenêtre (`t0`, `duree`, suivi) dans l'état de la page (`getState`/`setState`, la `cle` du sérialiseur gardée), la reprend au rechargement : fenêtre entière si elle recouvre encore la capture, sinon sa durée seule ; en plein run, la durée et le suivi.
    2. **Réglage changé** : chaque réglage marque le projet modifié → `updateTitle` → `suivreAnalyseur` → `reprendreOngletRestaure`, qui renvoyait toute la capture à l'onglet : la page se recadrait. [panel.ts](src/panel.ts) : l'onglet déjà rattaché n'est plus resservi.
    3. **Banc** [verify-analyseur-zoom.mjs](scripts/verify-analyseur-zoom.mjs) (`verify:analyseur-zoom`, dans `verify:all:serie`, port 9428) : hôte réel (panel.ts) et page réelle en Chrome, VRAIE molette (10 crans), menus T et P à la vraie souris, rechargement de page. **15 contrôles verts** ; **contre-épreuve** `--ancien` (analyseur.mts et panel.ts de HEAD) : **4 échecs** (2 hôte, 2 rechargement).
7. ✅ **Téléversement Arduino sans port : c'est dans Arduino-VsCode-IDE, rien à changer dans Kablix.** Lu dans [arduino.ts](../Arduino-VsCode-IDE/src/arduino/arduino.ts) (sans rien modifier) :
    1. Sans port du tout, l'extension ne lance rien : elle pose une simple notification « Serial port is not specified… » (Oui/Non) qui disparaît seule dans le coin.
    2. Les **10 tentatives** viennent d'un port **réglé mais faux** : l'échafaudage des exemples écrit `COM1` en dur dans `arduino.yaml` (`/dev/cu.usbmodem1`, `/dev/ttyUSB0` ailleurs), ou le port est périmé (carte débranchée, autre numéro). avrdude boucle alors sur `stk500_getsync() attempt x of 10`.
    3. **Interrompre** : rien d'annulable dans l'extension (aucune progression `cancellable`). Dans un terminal : `Stop-Process -Name avrdude -Force` (PowerShell) ou `taskkill /IM avrdude.exe /T /F`. arduino-cli s'arrête aussitôt en erreur.
    4. **Prompt pour Arduino-VsCode-IDE** (à coller dans une session ouverte sur ce projet) :

```text
Défaut : téléverser avec un port série absent ou faux fait tourner avrdude dix fois (« stk500_getsync(): not in sync … attempt 1 of 10 ») pendant une vingtaine de secondes, puis échoue. L'utilisateur ne voit rien de clair et ne peut rien annuler.

Constaté dans src/arduino/arduino.ts :
- sans port, `selectSerial` (vers la ligne 617) ne pose qu'un showInformationMessage « Serial port is not specified… » (Yes/No), qui disparaît seul dans le coin ; puis retour false.
- l'échafaudage des exemples (vers les lignes 431-436) écrit `port: dc.port || defaultPort` avec COM1 en dur sous Windows (/dev/cu.usbmodem1, /dev/ttyUSB0 ailleurs) : un port qui n'existe presque jamais, et qui, lui, déclenche les dix tentatives. Même effet avec un port périmé dans arduino.yaml (carte débranchée, autre numéro COM).
- aucune progression annulable autour de arduino-cli upload (lancement du processus dans src/common/util.ts, vers la ligne 210).

À faire :
1. Sans port : fenêtre MODALE (`{ modal: true }`) « Aucun port série choisi pour le téléversement », bouton « Choisir un port » qui ouvre arduino.selectSerialPort puis RELANCE le téléversement une fois le port choisi.
2. Avant de lancer arduino-cli : vérifier que dc.port figure dans la liste des ports présents (même source que le sélecteur de port). Absent → même fenêtre modale, texte « Le port COMx n'est pas branché », sans lancer avrdude.
3. Un seul port USB présent (VID/PID connus) et port vide ou absent → le proposer directement dans la fenêtre (« Téléverser sur COM5 »).
4. Barre d'état : l'élément du port passe en avertissement (backgroundColor = new ThemeColor('statusBarItem.warningBackground'), texte « $(warning) Aucun port ») tant que le port est vide ou absent.
5. Téléversement dans un withProgress (notification) cancellable: true : l'annulation tue l'ARBRE de processus — arduino-cli lance avrdude en fils ; sous Windows `taskkill /PID <pid> /T /F`, ailleurs spawn `detached` puis `process.kill(-pid)`.
6. Lire la sortie d'avrdude : au premier « not in sync » ou « programmer is not responding », tuer l'arbre et afficher « La carte ne répond pas sur COMx : vérifier le port et la carte choisie », avec le bouton « Choisir un port ».
7. Échafaudage des exemples : ne plus écrire de port par défaut (laisser `port` absent si dc.port est vide) ; le point 1 prend le relais.
8. Chaînes nouvelles via vscode.l10n.t, langue de base (EN) seulement ; les traductions attendent la publication (⏳ dans todo.md).
9. Tests : un banc par cas (port vide, port absent, port unique, annulation). L'annulation se prouve avec un faux arduino-cli qui lance un fils endormi : vérifier que le fils meurt aussi.
```
8. ✅ (fait en .155) **rp2040js 1.3.4 → 1.4.0 : mise à jour utile, portage prêt, attend ton accord.** La 1.4.0 (parue le 25/09) modélise les PLL et fait suivre `clk_peri` à sa source, avec recalcul du débit des UART (`updateClkPeri`, `uart.clkPeriChanged`) — la correction du point 3.1, côté bibliothèque. Notre correctif `patches/rp2040js+1.3.4.patch` (7 fichiers : horloge de simulation, cœur M0, PIO, UART, rp2040.js) est porté sur la 1.4.0 dans le brouillon (`rp140/essai/node_modules/rp2040js`), pas encore passé aux bancs du projet. **Bloquant** : `patch-package` applique tout `patches/` ; l'ancien fichier doit quitter ce dossier (vers `A Examiner/patches/`) avant de produire `rp2040js+1.4.0.patch`. Je n'y ai pas touché — dis-moi si je le déplace. `suivreClkPeri` reste nécessaire pour le RP2350 (rp2350js ne garde que REF et SYS), sans effet sur le RP2040 une fois en 1.4.0.
9. ✅ [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : sources lues avec fins de ligne ramenées à `\n`. Le rapatriement des lots .150 et .151 (tirage de `claude/exciting-johnson-poy463`, 25/09 à 13:28) a réécrit les fichiers en CRLF (git `autocrlf`) ; ces lots avaient été testés dans un environnement en LF. Le bloc de `restaurer()` se découpait à vide et six contrôles tombaient sans rapport avec le code. D'autres bancs à motifs textuels peuvent avoir le même travers : `verify:all` le dira.
10. ✅ (corrigé en .153, point 4) **Défaut repéré, pas corrigé** : `restaurer()` garde les identifiants de décodage enregistrés (`d1`, `d2`…) sans avancer le compteur `idDecodage` ; un décodage ajouté ensuite reprend `d1`. À corriger avec les flèches ⏮ ⏭ (même code).
11. ℹ️ **DS18B20 « explique »** : déjà traité au lot .151, point 7 (conversation et fiche [sonde-logique.md](docs/fr/composants/sonde-logique.md)).
12. ✅ **Tests** : `typecheck` et construction verts. Tous les `verify:analyseur*` verts (zoom compris), `verify:dmx` 109/109, `verify:decode`, `verify:serial`, `verify:pico2`, `verify:micropython`, `verify:souris`, `verify:reouverture` verts.

---

# v2026.9.5.151
1. ✅ **DMX : les trois pinces tracent** (Frank, dmx-uno-lib : « Dmx+ affiche le signal mais dmx- et sig n'affichent rien »). Mesuré sur le vrai schéma : le modèle résolvait bien les trois pinces (Sig, DMX-, DMX+) sur la broche `3`, mais la capture de l'onglet rangeait ses voies dans une table broche → voie à UNE entrée ; seule la dernière déclarée (DMX+) recevait les fronts. [analyseur-capture.mts](src/webview/analyseur-capture.mts) : `parPin` → liste de voies par broche, `verser` sert chacune (`verserVoie`), `renumeroter` prend la liste du schéma et laisse en place une voie déjà à son numéro. [analyseur.mts](src/webview/analyseur.mts) `restaurer()` : même règle (une voie enregistrée à sa place y reste, les autres prennent un numéro libre de leur broche).
2. ✅ **DMX- inversé** (« le signal inversé sur dmx- »). Nouveau champ de manifeste `probeInverted` (pattes reflétées à l'envers), lu par [model.mts](src/webview/diagram/model.mts) `suivreFilVersMcu` (parité des reflets traversés : deux inversions se compensent) → `LogicProbeVoie.inverse` → message des voies ([sim.mts](src/webview/sim.mts)) → [analyseur.mts](src/webview/analyseur.mts) `majInversions()` : inversion de CÂBLAGE et « Inverser » de l'élève se composent (cocher « Inverser » sur DMX- la remet à l'endroit pour la décoder). Transmis par [kompixLibrary.ts](src/kompixLibrary.ts), [catalog.mts](src/webview/diagram/catalog.mts), [build-kompix.mjs](scripts/build-kompix.mjs), [_lire-kompix.mjs](scripts/_lire-kompix.mjs). **Choix de compatibilité** : un premier essai en `"-": "!SIG"` rendait la pince `-` MUETTE (`not-mcu`) sous le code publié — or la 2026.9.5 télécharge ses composants depuis `main`. Avec un champ à part, l'ancien code l'ignore et garde le reflet (prouvé par la contre-épreuve).
3. ✅ **Composant `dmx-grove` 2026.9.2** : `probeInverted: ["-"]` dans [_sources.json](kablix_components/_sources.json), fiche FR (paragraphe analyseur), `.kompix` et index reconstruits (seul `dmx-grove` gardé : les 8 autres paquets ne différaient que par le rendu Chromium Linux des vignettes, restaurés). Un projet rouvert reprend le composant plus récent de la bibliothèque (cf. `verify-projix-parts`).
4. ✅ **Tensions dans la marge** (« avec 1 chiffre après la virgule (mais pas le 0) »). [analyseur-vue.mts](src/webview/analyseur-vue.mts) : `formatTension()` (« 3,3 V », « 5 V », « 0 V »), écrites à droite de la colonne des noms, face au trait haut et au trait bas du créneau (10 px, estompées) ; le nom se raccourcit d'autant. Tension de l'état haut = celle de la carte (`volts` du message des voies : 3,3 sur Pico, 5 sinon). Rien pour une voie en défaut ni pour une capture relue sans schéma.
5. ✅ **Tests UART** `uart-uno`, `uart-pico` et le jumeau `uart-pico2` (« fais-moi un fichier de test pour l'uart arduino et pico ») : deux liaisons à deux vitesses, une pince posée sur chaque TX — Uno : `Serial` 9600 bauds sur D1 + `SoftwareSerial` 4800 bauds sur D3 ; Pico : UART0 9600 bauds sur GP0 + UART1 4800 bauds sur GP4. Les projets s'ouvrent avec les **deux décodages UART déjà réglés** : nouveau champ `analyseur` des tests ([_generate.mjs](testkablix/_generate.mjs) l'écrit dans `kablix.json`, [_verify.mjs](testkablix/_verify.mjs) le contrôle). Pinces calées sur leurs pastilles par `_diag-cale-sondes.mjs` (écart ≤ 0,03 px) et tenues au pixel (`GEOMETRIE_A_JOUR`). Nouveau `poseJumeau` dans [_spec.mjs](testkablix/_spec.mjs) : la Pico 2 est en portrait, la translation laissait les pinces du jumeau à 160 px de leurs broches. Ligne ajoutée à [testkablix/README.md](testkablix/README.md).
6. ⏳ **Tests UART non joués en simulation ici** : l'environnement cloud n'a ni le firmware MicroPython (micropython.org refusé par le réseau) ni `arduino-cli`. À lancer par Frank dans VS Code : les octets « Bonjour n » (TX, TX0) et « Kn » (TX2, TX1) doivent s'écrire sous les créneaux.
7. ✅ **DS18B20 : « je ne comprends pas ce qu'affiche l'analyseur »** — expliqué dans la conversation et dans la fiche [sonde-logique.md](docs/fr/composants/sonde-logique.md) (déroulé d'une mesure : `RESET` `PRÉSENT` `SKIP ROM` `CONVERT T`, puis `RESET` `PRÉSENT` `MATCH ROM` + 8 octets d'adresse, `READ SCRATCHPAD` + 9 octets dont la température en seizièmes de degré ; le `SEARCH ROM` du démarrage ne forme pas d'octets). **Défaut trouvé en route et corrigé** : l'impulsion de présence du capteur (110 µs, 30 µs après le RESET) était lue comme un bit et s'affichait en erreur magenta « 1 bits » juste après le `RESET`. [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) : nommée `PRÉSENT` (repère de trame violet, chaîne `PRESENCE` déjà traduite pour le DHT). Le banc du décodeur fabriquait des RESET sans présence : cas réel ajouté à [verify-analyseur.mjs](scripts/verify-analyseur.mjs), avec le cas sans capteur ; contre-épreuve : « 1 bits » sur l'ancien code.
8. ✅ **Banc** [verify-analyseur-voies-partagees.mjs](scripts/verify-analyseur-voies-partagees.mjs) (`verify:analyseur-voies-partagees`, dans `verify:all:serie`) : modèle sur le VRAI schéma de dmx-uno-lib, capture et format sous Node, onglet réel dans Chrome à la VRAIE souris (niveaux lus au réticule : Sig 1, DMX- 0, DMX+ 1 ; tensions ; Pico 3.3 V ; voie en défaut ; restauration avec « Inverser »). **16 contrôles verts ; contre-épreuve** `--ancien` (4 sources de HEAD) : 12 échecs. [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : nouvelle signature de `renumeroter`, motif de `restaurer()` (fonction entière), reflet `probeInverted` du paquet publié.
9. ✅ **Tests** : `typecheck` et construction verts ; `verify:all` joué dans l'environnement cloud (Linux, Chromium) : **138/141**. Les 3 rouges ne viennent pas du lot : `verify:i18n` (traductions attendues à la publication), `verify:compiler` et `verify:creator-ui` (chemin `V:\…` et variable `%ProgramFiles%` : contrôles propres à Windows). À rejouer sur le poste de Frank.
10. ⏳ Traductions avant publication : fiche EN de la sonde logique (tensions, pinces sur un même signal, déroulé DS18B20, `PRÉSENT`), fiche EN de `dmx-grove` (paragraphe analyseur). Aucune chaîne d'interface nouvelle.
11. ℹ️ `Todo temp.md` non touché (port Arduino non sélectionné : pas dans todo.md).

---

# v2026.9.5.150
1. ✅ **Affichage binaire dans l'analyseur** (Frank : « Rajoute un affichage binaire. S'il est sélectionné, les bits s'affichent en dessous du signal en étant synchronisé avec et un marqueur sépare chaque bit »). Code et banc écrits dans la session VS Code (commits « v2026.9.5.149 intermédiaire » et « intermédiaire 2 »), repris et livrés ici. [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) : réglage `bits`, les six décodeurs sortent chaque bit lu en annotation `bit` dans SA cellule sur le fil (UART/DMX : durée du bit ; I²C/SPI : d'un front d'horloge au suivant ; 1-Wire : le slot ; DHT : de creux à creux), octets et repères descendus d'une ligne. [analyseur-vue.mts](src/webview/analyseur-vue.mts) : chiffres sous le créneau, trait pointillé à chaque bord de bit (un seul par bord), rien sous `BIT_MIN_PX` = 3 px. [analyseur.mts](src/webview/analyseur.mts) : case « Bits » du panneau de décodage, décochée = rien écrit dans le projet, gardée au changement de protocole.
2. ✅ **Fiche d'aide** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : paragraphe de la case **Bits** (ordre des bits par protocole, repères descendus, chiffres masqués de loin). **CHANGELOG** : entrée « Affichage binaire » sous 2026.9.6.
3. ✅ **Banc** [verify-analyseur-bits.mjs](scripts/verify-analyseur-bits.mjs) déclaré (`verify:analyseur-bits`, dans `verify:all:serie`) ; il accepte aussi `CHROME_PATH` (chemins Windows inchangés). **43 contrôles verts**. **Contre-épreuve** avec les trois sources de `100d08b` (d'avant l'affichage binaire) : **30 échecs sur 43**. ℹ️ `--ancien` compile HEAD, qui contient déjà la fonction depuis les commits intermédiaires : il ne vaut contre-épreuve que sur un arbre non commité.
4. ✅ **Correction du banc** [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : le contrôle « changer de protocole garde la base choisie » exigeait le texte exact `const { id, base } = d;` — il accepte désormais d'autres réglages gardés (`bits`). Le comportement n'a pas changé.
5. ✅ **Tests** : `typecheck` et construction verts ; tous les `verify:analyseur-*` verts (rendu, dht-vue, marqueurs, projix, recharge, export joués dans Chromium), `verify:decode` vert.
6. ⏳ Traductions avant publication : `Bits` et l'infobulle `Write each bit under the signal, with a marker between bits.` ([i18n.mts](src/webview/i18n.mts)), fiche EN de la sonde logique à aligner.

---

# v2026.9.5.149
1. ✅ **Correction : déplacer l'onglet de l'analyseur vers une autre fenêtre effaçait les courbes** (Frank : « si je déplace l'onglet VS Code, sur un autre écran par exemple, les courbes disparaissent »). Cause : VS Code RECHARGE la page d'un onglet déplacé ; elle repart vide et se redit prête. L'hôte ne lui rendait que la capture de l'ancien .projix (souvent rien), les salves postées pendant le rechargement étaient perdues, et le `depart` renvoyé effaçait le reste. La mesure du run n'existait plus que dans le journal CSV.
2. ✅ **Le journal garde la mesure en mémoire** : [analyseur-journal.ts](src/analyseur-journal.ts) retient par broche une TÊTE (70 000 premiers fronts : capture déclenchée tôt) et une QUEUE (70 000 derniers : fin du run), `capture()` les rend. [panel.ts](src/panel.ts) `etatAnalyseur()` : la mesure de la session d'abord, celle du .projix seulement si aucun run n'a eu lieu.
3. ✅ **La page rechargée reçoit l'état complet** : [analyseur-panel.ts](src/analyseur-panel.ts), à chaque « prête », la file d'attente est jetée (la mesure la contient déjà) et l'hôte pousse voies → départ (si run en cours) → mesure, via `fournirEtat()` lu à l'instant. Révéler un onglet déjà vivant ne lui renvoie plus que ses voies.
4. ✅ **Rejeu fidèle** : [analyseur-capture.mts](src/webview/analyseur-capture.mts) `rejouer()` verse la mesure par tranches de temps (1 024 fronts, toutes broches ensemble), [analyseur.mts](src/webview/analyseur.mts) `restaurer()` règle échantillonnage, inversions, vitesses et déclenchement AVANT le rejeu (versée d'abord, la mesure était rabotée à la fin du run avant que le déclenchement n'existe). `verser()` garde un front d'AVANT l'instant où la capture s'est remplie : versé dans la même salve après la broche qui l'a remplie, il était jeté et la voie restait plate jusqu'à 10 ms avant la fin.
5. ✅ **Deux trous bouchés en route** : un départ sans front encore reçu renvoyait la vieille capture du .projix (rejouée devant le nouveau run) ; une mesure vide accompagnée de réglages vidait les voies de la capture de la page — un onglet ouvert en plein run avec un déclenchement réglé restait plat. Les voies du schéma sont gardées.
6. ✅ **Banc** [verify-analyseur-recharge.mjs](scripts/verify-analyseur-recharge.mjs) (`verify:analyseur-recharge`, dans `verify:all:serie`) : hôte (vrais panel.ts, analyseur-panel.ts, journal ; page rechargée en plein run, à l'arrêt, onglet ouvert en plein run, .projix hérité, run de 250 000 fronts), capture (rejeu = direct, avec et sans déclenchement, sur tête + queue), page dans Chrome (même état « Capture full at 600.0 ms » qu'en direct, pistes tracées contre un témoin). 32 contrôles verts ; **contre-épreuve** `--ancien` (5 fichiers de HEAD) : 19 échecs. [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : motif de `declarerVoies` mis à jour, contrôle « réglages seuls ». Tous les `verify:analyseur-*`, `verify:oscillo`, `verify:sonde-fil`, typecheck et construction verts.
7. ℹ️ Limite : un déclenchement réarmé en plein run, ou tombé dans le trou entre tête et queue d'un très long run, ne se rejoue pas à l'identique après un rechargement.

---

# v2026.9.5.148
1. ✅ **Marqueurs M1 et M2** (Frank : « poser des marqueurs, ils doivent avoir tendance à coller sur les fronts. 2 marqueurs successifs affichent entre eux une flèche qui donne la durée entre eux. M1 et M2 (…) complètement à gauche dans la barre de temps, M1 bleu et M2 orangé. Quand on les déplace et qu'on les pose, ils affichent un trait vertical de leur couleur »). [analyseur-vue.mts](src/webview/analyseur-vue.mts) : barre de temps passée de 22 à 42 px (`GRAD_H` 22 de graduations + `BANDE_M` 20 de bande des marqueurs, `REGLE_H` = somme) ; au garage, drapeaux « M1 » (#0969da / #4493f8) et « M2 » (#d4731a / #f0883e) dans la colonne des noms ; posé, trait vertical de 1,5 px de sa couleur sur toutes les pistes, drapeau au-dessus ; hors fenêtre, pointe de sa couleur au bord ; les deux posés, flèche à double pointe entre les drapeaux et l'écart (`formatTemps`, valeur absolue) en gras sur plaque au fond de l'éditeur, au milieu s'il y a la place, sinon à côté. `marqueurA(x, y)` : zones du drapeau et du trait (±4 px). [analyseur.mts](src/webview/analyseur.mts) : prise en phase de capture avant le glissé de vue (drapeau OU trait), curseur ↔ au survol, aimantation au front le plus proche à 8 px (fronts LUS : échantillonnage et inversion compris, toutes voies visibles), ramené dans la colonne des noms = regaré. Instants en ms simulées : les marqueurs suivent le défilement et le zoom. Non enregistrés dans le projet, non remis à zéro au départ d'un run.
2. ✅ **Correction : restaurer deux fois la même capture la doublait** (vu en mesurant le rendu). `restaurer()` déclarait les voies (qui gardent leurs fronts à broche inchangée) puis versait : rouvrir le même projet, onglet ouvert, ajoutait les fronts derrière les premiers, le temps repartait en arrière et chaque piste se barrait d'un trait parasite du dernier front au premier. `capture.reinitialiser()` avant le versement : une capture enregistrée remplace, elle ne s'ajoute pas.
3. ✅ **Bancs** : [verify-analyseur-marqueurs.mjs](scripts/verify-analyseur-marqueurs.mjs) étendu, VRAIE souris en CDP — garés au chargement dans les deux thèmes (couleurs lues), survol ↔, M1 lâché près de 5 ms collé à 5 ms, M2 collé à 8 ms, « 3 ms » + flèche + plaque, M2 pris par son trait et lâché loin de tout front (pas d'aimantation, la vue ne défile pas), glissé de vue (M1 suit son instant), M1 ramené à gauche (garé, plus de trait ni d'écart), option `--image=`. Tout vert ; **contre-épreuve** `--ancien=analyseur,analyseur-vue` : 21 échecs. [verify-analyseur-rendu.mjs](scripts/verify-analyseur-rendu.mjs) : comptage PAR PISTE aux bornes exactes (la coupe en deux moitiés mettait la barre de temps dans la première), seuils pris sur un TÉMOIN (même piste sans un front, 1 510 px ; l'ancien « > 2 000 » acceptait une piste nue), nouveau contrôle « restaurée deux fois = dessinée une fois » ; contre-épreuve (`analyseur.mts` de HEAD) : 4 échecs. Hauteurs mises à jour dans `verify-analyseur-dht-vue.mjs` et `_diag-analyseur-gestes.mjs`. Tous les `verify:analyseur-*`, `verify:souris`, `typecheck` et construction verts.

---

# v2026.9.5.147
1. ✅ **Instant du réticule lisible sur la barre de temps** (Frank : « le temps qui suit le curseur temporel n'est pas lisible s'il se superpose à une info de la barre temporelle »). [analyseur-vue.mts](src/webview/analyseur-vue.mts) : `boiteInstant()` calcule la place de l'instant AVANT la règle ; `regle()` tait la graduation qu'il recouvre (la plaque seule en laissait dépasser un bout : « 16,194 mss ») ; `reticule()` peint une plaque opaque au fond de l'éditeur (`--vscode-editor-background`) cerclée d'un trait léger, puis l'instant dessus.
2. ✅ **Niveau 1 en #1BAF7A** (Frank) : `NIVEAU_COULEUR`, thème clair et sombre (c'est le vert des start de décodage).
3. ✅ **Banc** [verify-analyseur-marqueurs.mjs](scripts/verify-analyseur-marqueurs.mjs) (`verify:analyseur-marqueurs`, dans `verify:all:serie`) : vrai HTML de l'onglet, Chrome en CDP, VRAIE souris ; deux thèmes ; instant posé sur une graduation à gauche et à droite : aucune graduation écrite dessous, plaque opaque à la couleur du fond juste sous le texte ; niveau 1 vert #1BAF7A, 0 rouge. 24 contrôles verts. **Contre-épreuve** `--ancien=analyseur-vue` : 14 échecs. Le banc accueillera les marqueurs M1/M2.

---

# v2026.9.5.146
1. ✅ **Spot DMX : le 4e canal (effets) est lu** (Frank : « canal 4 : intensité 0-189, clignotement 190-250, pas de changement 251-254 — je n'arrive pas à faire fonctionner le 4e canal »). Cause : le projecteur ne lisait que trois canaux (`channels: 3`), le 4e n'existait pas pour la simulation. Nouveau `spotLight(r, g, b, fx, simMs)` dans [dmx.mts](src/webview/engines/dmx.mts) : 0-189 = intensité (couleur × fx/189), 190-250 = clignotement de 1 Hz (190) à 10 Hz (250), rapport cyclique 50 %, en TEMPS SIMULÉ (figé en pause), 251-255 = couleur telle quelle. [sim.mts](src/webview/sim.mts) `refreshVisuals` l'appelle à chaque image ; le halo suit la couleur obtenue. [model.mts](src/webview/diagram/model.mts) : `spot` passe à `channels: 4`.
2. ✅ **Bibliothèque** : spot 2026.9.1 (libellé EN du paramètre `address` : quatre canaux), `.kompix`, `index.json` et README régénérés (tous les `.kompix` changent d'octets : horodatage du zip). Fiche [help/spot/fr.md](kablix_components/help/spot/fr.md) : section « Canaux » (tableau des plages), phrase sur le clignotement en temps simulé. `verify:kompix` 43/43, `verify:kompixhelp` vert.
3. ✅ **Tests** : [dmx-uno.ino](testkablix/Arduino/dmx-uno/dmx-uno.ino) et `_spec.mjs` (uno et pico) règlent le canal effets à 189 (à 0 le projecteur resterait éteint), spec à 4 canaux. Emplacements du schéma non touchés.
4. ✅ **Banc** [verify-dmx.mjs](scripts/verify-dmx.mjs) : section « 1ter » (189 plein feu, 0 éteint, 50 réduit, 251-255 inchangé, 1 Hz / 10 Hz / 5,5 Hz, rapport cyclique) ; liaison à 4 canaux ; `dmx-uno-lib` ajouté à la liaison ; bout en bout Pico et uno : les couleurs attendues se LISENT dans le programme (tableau `COULEURS`) et les états de passage (univers relevé en pleine trame) sont tolérés ; uno : canal effets à 189 contrôlé ; DmxSimple : états attendus lus dans les `DmxSimple.write` de `loop()` (programme actuel de Frank : 255,0,0,189 / 0,255,255,189 / 0,255,255,50 / 0,0,255,200, tous reçus). arduino-cli trouvé dans le stockage de l'extension Arduino (`autreStockageGlobal`) : les étapes uno ne sont plus sautées. **96 contrôles verts.**
5. ℹ️ Choix à confirmer par Frank : fréquences du clignotement (1 à 10 Hz, la notice ne les donne pas) ; 255 traité comme 251-254 (« pas de changement ») ; canal effets à 0 = projecteur éteint.
6. ℹ️ [dmx-pico.py](testkablix/dmx-pico.py) (retouché par Frank, non enregistré, pas touché) n'écrit pas le canal 4 : le spot y reste noir en simulation. Ajouter `trame[ADRESSE + 3] = 189` après la création de `trame`.
7. ⏳ Traductions avant publication : libellé FR du paramètre `address` du spot (`_sources.json`, bloc `l10n`), fiche `help/spot/en.md` (section Canaux).

---

# v2026.9.5.145
1. ✅ **Variables Arduino invisibles en pause : cause racine** (Frank : « Les variables ne sont plus visibles pour arduino pdt le débogage »). Cause : depuis la .139, une pince d'analyseur posée replie Variables au lancement (`inspectorFoldedByRun` dans `startRun`), et rien ne le dépliait à la pause — table de hauteur nulle derrière la bande étroite. Reproduit sur `sonde-logique-uno` (les compilations de Frank de 07:08 et 07:14, `loop::lent` puis `lent` en globale, lisibles tous deux). Écartés au banc : extraction DWARF, données de l'hôte, cache, worker comme fil principal, ⏸, pas à pas, point d'arrêt posé juste après `runProgram`, code minifié es2020, fenêtre de 700×800, vrais projets `button-uno` et `sonde-logique-uno` chargés par `loadProject`, état d'interface mémorisé de Frank.
2. ✅ **Correctif** ([sim.mts](src/webview/sim.mts)) : `renderDebugPause` (hors redessin) déplie Variables replié, sans le mémoriser (`inspectorOpenedByPause`) ; la reprise (bouton ⏸/▶) le replie ; l'arrêt en pleine pause rend son repli à l'élève s'il était manuel. Replié À LA MAIN pendant une pause (`inspectorFoldedInPause`) : les pas suivants le respectent jusqu'à la reprise. `saveUiState` mémorise le choix de l'élève, pas l'ouverture due à la pause. Vaut aussi pour MicroPython (même panneau).
3. ✅ **Banc** [verify-debugvars-e2e.mjs](scripts/verify-debugvars-e2e.mjs) (`verify:debugvars-e2e`, ajouté à `verify:all:serie`) : vrai HTML, vrais styles, `sim.mts` et worker minifiés comme en production, servis en HTTP local ; Chrome en CDP, VRAIS clics (⏸, pas, chevron). Croquis AVR écrit à la main (globale `compteur`, locale `travail`), joué en worker et en fil principal : pause, pas, reprise, seconde pause, point d'arrêt ; puis schéma à une pince (replié en marche, déplié en pause et au pas, replié à la reprise, repli à la main respecté, repli de l'élève rendu à l'arrêt). 52 contrôles verts. Options de mise au point : `--payload=` (entrée du cache de compilation), `--projix=`, `--ligne=`, `--capture=`, `--fenetre=`. **Contre-épreuve** `--sim-git=HEAD` (sim.mts d'avant correctif tiré de git, disque intact) : 12 échecs, dont « la pause DÉPLIE Variables ». Joué aussi sur les sim.mts publiés : 9.4 (`f43f42f`) et 9.5 (`24c8275`) montrent les variables — leurs seuls échecs sont les fonctions venues après (locales nommées, repli par l'analyseur).
4. ℹ️ « Depuis au moins 2 versions publiées » non reproduit : le repli fautif n'existe dans aucune version publiée. Si le défaut se voit sur la 9.5 installée : il faut le projet et la carte.
5. ℹ️ `_dbg-ino.mjs` à la racine : essai non suivi (compilation d'un .ino par le vrai arduino-cli). Laissé en place, à trancher par Frank.

---

# v2026.9.5.144
1. ✅ **Signal au démarrage : composant mis à jour ou nouveaux composants dans le dépôt** (Frank : « signal au démarrage si un composant est modifié ou si de nouveaux composants sont apparus » — cas d'origine : `dmx-grove` 2026.8.1 installé, sans les `probeMirrors` du 2026.9.1). Nouveau module [componentUpdates.ts](src/componentUpdates.ts) : `componentsReport()` (bilan pur) + `checkComponentsOnStartup()` lancé à l'activation ([extension.ts](src/extension.ts)) après `library.whenReady()`. Une notification unique, deux boutons (`Open the manager` → `kablix.openComponentManager`, `Not now`), chaînes existantes réutilisées. Règles : mise à jour = installé que le dépôt fait avancer (versions comparées en nombres), signalée UNE fois par version du dépôt ; nouveau = type jamais vu sur la machine et non installé ; 1re vérification = seules les mises à jour (on ne crie pas « nouveau » sur tout le dépôt) ; mémoire `globalState` `kablix.componentsSeen` (type → version) COMPLÉTÉE, jamais remplacée (un dépôt muet un jour ne fait pas tout revenir) ; écrite AVANT la question (deux fenêtres) ; rien d'écrit si aucun dépôt n'a répondu ; délai de 8 s par dépôt ; muet sur toute panne. Liste tronquée à 5 noms « … (+N) ». Libellés dans la langue de VS Code. Rien n'est touché dans la bibliothèque installée.
2. ✅ **Lecture des dépôts partagée** : `fetchRepositoryComponents()` et `compareVersions()` déménagent de [componentManager.ts](src/componentManager.ts) vers `componentUpdates.ts` (le gestionnaire garde une méthode relais — le banc kompix la remplace — et ré-exporte `compareVersions`). Délai optionnel (AbortController), absent dans le gestionnaire.
3. ✅ **Réglage `kablix.checkComponentsOnStartup`** (booléen, activé par défaut) dans [package.json](package.json), décrit dans [package.nls.json](package.nls.json).
4. ✅ **Doc** [USAGE.md](docs/fr/USAGE.md) : paragraphe « Signal au démarrage » dans le gestionnaire de composants ; le filtre « Nouveaux » mentionne enfin les mises à jour (cadre orange).
5. ✅ **Banc** [verify-kompix-signal.mjs](scripts/verify-kompix-signal.mjs) (`verify:kompix-signal`, ajouté à `verify:all:serie`) : vrai module bundlé, faux `vscode`/dépôts/bibliothèque — 1re vérification, silence au démarrage suivant, mise à jour + nouveau dans une seule notification, boutons, « Not now », réseau absent (mémoire vierge), erreur HTTP, deux dépôts dont un muet, installé à jour / dépôt plus ancien / `2026.9.10 > 2026.9.9`, bibliothèque illisible, doublon entre dépôts, troncature, langue FR, délai au démarrage seulement, vrai `index.json` (le dmx-grove 2026.8.1 est signalé), branchement activation / réglage / gestionnaire. 37 contrôles verts. Contre-épreuve par 5 mutants du module (garde de 1re fois, mémoire remplacée, écriture sans dépôt, mise à jour à chaque démarrage, sans délai) : **chacun fait échouer le banc**. `verify:kompix` 43/43, construction et `typecheck` verts.
6. ⏳ Traductions avant publication : les 3 messages de notification (`l10n/bundle.l10n.fr.json`), `kablix.config.checkComponentsOnStartup` (`package.nls.fr.json`), paragraphe EN de USAGE. `verify:i18n` les signale — normal.

---

# v2026.9.5.143
1. ✅ **DHT : un octet par case, trait séparateur, valeur en hexa dedans** (Frank : « matérialise chaque octet par un trait séparateur vertical et sa valeur en hexa dedans »). `decoderDht` ([analyseur-decodage.mts](src/webview/analyseur-decodage.mts)) pose cinq annotations d'octet bord à bord, de `debuts[8k]` à `debuts[8k+8]` (la dernière jusqu'à la fin de trame) ; le bord gauche de chaque case, déjà tracé par la vue, fait le séparateur. Base du réglage respectée (`0x32` ou `50`). Case de somme aux couleurs du verdict.
2. ✅ **DHT : les valeurs sur une deuxième ligne** (Frank : « 50 % HR et 22,0 °C et somme avec la coche »). Nouveau champ `Annotation.ligne` (0 par défaut). Ligne 1 : humidité sous les octets 0-1, température sous 2-3, `somme ✓` (court `✓`) sous 4 ; le résumé de loin (`50 %HR · 22,0 °C · somme ✓`) passe aussi en ligne 1. DHT11 : température au dixième (`22,0 °C`, l'exemple de Frank), octet 3 lu en dixièmes et son bit 7 en signe (modèles récents) ; humidité entière.
3. ✅ **Pistes de hauteur variable** ([analyseur-vue.mts](src/webview/analyseur-vue.mts)) : `lignesDe(protocole)` / `lignesSousVoie(reglages, voie)` donnent le nombre de lignes d'après les RÉGLAGES (pas d'après les annotations visibles : la hauteur ne saute pas). `VoieVue.lignesDecodage`, `hauteurPiste`, `hautsPistes` ; `hauteurPour` et `pisteA` acceptent les voies réelles (l'ancienne forme numérique reste). `annotations()` suit l'occupation par RANGÉE (piste + ligne) : les valeurs ne sont pas bloquées par les octets du dessus ; un résumé ne masque que les champs de SA ligne ; il déborde jusqu'à la prochaine annotation de la piste, toutes lignes confondues. [analyseur.mts](src/webview/analyseur.mts) branche `lignesDecodage` et dimensionne le canvas sur les voies.
4. ✅ **Fiche d'aide** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : puce DHT réécrite (deux lignes, cases, coche) ; lecture du DHT11 corrigée (température au dixième).
5. ✅ **Bancs** : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) — cinq cases hexa égales aux octets du moteur, bord à bord, chacune au creux de son 1er bit ; ligne 2 humidité / température / somme cochée sous SES octets ; natures ; résumé en ligne 1 ; `lignesSousVoie` ; chevauchement contrôlé par ligne ; DHT11 `22,0 °C`, `21,7 °C` et `-3,5 °C` sur trames fabriquées ; hauteur de piste à deux lignes et `pisteA` sur pistes mixtes. 290 contrôles verts. [verify-analyseur-dht-vue.mjs](scripts/verify-analyseur-dht-vue.mjs) (Chrome headless, vraie molette, FR et EN) : canvas de 112 px, octets en ligne 1 et valeurs en ligne 2 à chaque cran, cases bord à bord avec un trait à chaque frontière (espions `fillRect` / `moveTo`), option `--image=` ; contre-épreuve `--ancien=analyseur,analyseur-vue,analyseur-decodage` : **12 échecs** sur l'ancien code. Autres bancs `verify:analyseur-*` et `verify:souris` verts, construction et `typecheck` verts.
6. ⏳ Fiche EN de la sonde logique à aligner avant publication (puce DHT, lecture DHT11).

---

# v2026.9.5.142
1. ✅ **Octets en hexadécimal ou en décimal** (Frank, ds18b20-pico2 : « proposer à la sélection du protocole un affichage décimal ou hexadécimal sous la courbe »). Réglage générique `base?: 'hex' | 'dec'` dans `ReglageDecodage` ([analyseur-decodage.mts](src/webview/analyseur-decodage.mts)), hexadécimal par défaut et jamais écrit dans le projet. `octet(n, base)` remplace `hex2` dans les six décodeurs (I²C adresse et données, SPI MOSI/MISO, DMX start code et canaux, UART, 1-Wire, DHT). Repères, noms de commande 1-Wire et grandeurs physiques inchangés. Étendu à tous les protocoles plutôt qu'au seul 1-Wire : la demande visait « la sélection du protocole », panneau commun à tous.
2. ✅ **Interface** ([analyseur.mts](src/webview/analyseur.mts)) : liste « Values » (Hexadecimal / Decimal) dans le panneau de décodage, pour tous les bus. Changer de protocole garde la base (c'est une façon de lire, pas un rôle de voie).
3. ✅ **Fiche d'aide** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : paragraphe dans « Ce qui se règle ».
4. ✅ **Bancs** : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) + 10 contrôles — hex par défaut identique à `base: 'hex'` ; 1-Wire en décimal `204 SKIP ROM`, `68`, aucun `0x`, RESET inchangé ; UART `72 'H'` (court `72`), octet non imprimable `7` ; deux décodages d'une capture, chacun sa base ; plus aucun `hex2` hors `octet` ; panneau commun, base gardée au changement de protocole, fiche. 280 contrôles verts, construction et `typecheck` verts.
5. ⏳ Clé `Values` à traduire (« Valeurs ») dans [i18n.mts](src/webview/i18n.mts) avant publication ; `Hexadecimal` / `Decimal` sont déjà traduites. Fiche EN à aligner.

---

# v2026.9.5.141
1. ✅ **Déclenchement sur le START code DMX** (Frank : « déclenchement sur start code (premier 0x00) »). Nouveau sens `dmxStart` dans [analyseur-capture.mts](src/webview/analyseur-capture.mts) : `chercherStartDmx` parcourt la courbe AFFICHÉE (`fenetre` : inversée, échantillonnée) ; palier bas ≥ 88 µs = BREAK, le front descendant qui suit = start bit du START code, qui vaut 0x00 si ce palier bas dure 9 bits (± 0,5) avant de remonter. Rend le start bit. Un canal à 0x00 ou un start code non nul ne déclenchent pas. Relit les 3 fronts d'avant `depuis` : une salve coupée entre BREAK et START code ne le perd pas. Armé en plein run : seul un start bit postérieur à l'armement compte. Durée du bit : `reglerVitesses` (vitesse de la voie, 250 kbauds sinon), qui recale si elle change.
2. ✅ **Interface** ([analyseur.mts](src/webview/analyseur.mts), [analyseur-vue.mts](src/webview/analyseur-vue.mts)) : entrée `START code 0x00` (terme de la norme, non traduit) au menu T, seulement sur une voie décodée en DMX ou déjà armée dessus ; bouton T armé → « SC ». `majVitesses()` au réglage d'une voie et à la restauration, avant le déclenchement. Type élargi dans [projix.ts](src/projix.ts) (l'hôte transmet tel quel).
3. ✅ **Fiche d'aide** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : paragraphe dans « Le déclenchement ».
4. ✅ **Bancs** : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) + 14 contrôles — START code 0x00 de la 2e trame trouvé, pas le start code 0xCC ni le canal à 0x00 de la 1re ; salves de 1, 2, 3 et 5 fronts ; capture arrêtée ; ligne inversée trouvée seulement une fois la voie inversée ; trame à 125 kbauds trouvée seulement après `reglerVitesses` ; échantillonné à 1 MHz au tic du start bit ; entrée réservée au DMX, « SC », vitesses avant le déclenchement, fiche. Bancs `verify:analyseur-*` et `verify:docs` verts, construction et `typecheck` verts. Contrôle en Chrome headless (vrai clic CDP) : bouton « SC », entrée cochée, origine des temps sur le start bit.
5. ⏳ Fiche EN de la sonde logique à aligner avant publication (paragraphe du déclenchement DMX).

---

# v2026.9.5.140
1. ✅ **DMX : BREAK, MAB, Start, valeur en hexa, STOP, PAUSE, MBB et START code** (Frank). `decoderDmx` réécrit à la façon de l'UART ([analyseur-decodage.mts](src/webview/analyseur-decodage.mts)) : recalage sur le front descendant de chaque start bit, chaque bit lu en son milieu (`Lecteur`). Un palier bas ≥ 88 µs = `BREAK` ; `MAB` = [fin du BREAK, premier start bit] ; par créneau `Start` [t0, t0+b], valeur [t0+b, t0+9b], `STOP` [t0+9b, fin des 2 bits d'arrêt ou front descendant suivant] ; `PAUSE` si la ligne reste haute plus d'un demi-bit entre deux créneaux ; `MBB` = [fin du dernier STOP, BREAK suivant]. Premier créneau : `START code 0x00` (violet), non nul → `START code 0xCC` (orange) et aucun canal numéroté ; canaux `c1=0xC8`, texte court `0xC8` quand la place manque. Un front loin de toute frontière de bit (au-delà de la tolérance) → `cadrage` à la place de la valeur ; bit d'arrêt à 0 → `cadrage` à la place du STOP. Termes jamais traduits (commentaire d'en-tête à jour). `reculNecessaireMs('dmx')` 30 ms : un univers de 513 créneaux dure 22,7 ms, le BREAK doit rester dans la fenêtre décodée.
2. ✅ **Start vert, STOP rouge pour tous les protocoles** : nouvelles natures `start` / `stop` ([analyseur-vue.mts](src/webview/analyseur-vue.mts)). Données passées au bleu, erreurs au magenta (sinon confondues avec le start et le STOP). I²C : START = [front SDA, premier SCL descendant], STOP = [dernier SCL montant, front SDA]. SPI : CS↓ = [CS, premier front SCK], CS↑ = [dernier front SCK, CS]. 1-Wire `RESET` et DHT `DÉPART` en vert.
3. ✅ **UART découpé comme sur le fil** : `Start` (1 bit), valeur `0x48 'H'` (court `0x48`), `STOP`. Parité fausse posée sur le seul bit de parité ; bit d'arrêt à 0 → `cadrage` à la place du STOP, la valeur reste affichée (elle disparaissait).
4. ✅ **Fiche d'aide** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : légende des couleurs, puce UART réécrite, puce DMX512 ajoutée.
5. ✅ **Bancs** : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) — DMX : ordre `BREAK MAB Start START code 0x00 STOP Start c1=0xC8 STOP`, Start d'un bit, STOP de deux, MAB de 3 bits, aucune erreur ni PAUSE sur trame collée ; PAUSE de 5 bits, MBB de 7 bits, numérotation qui repart à c1 après chaque BREAK ; start code non nul ; termes identiques en anglais ; recul ≥ 23 ms. UART : séquence Start/valeur/STOP et largeurs, parité sur son bit, cadrage à 1 + 9 bits avec valeur gardée. I²C et SPI : bornes et natures start/stop. Bancs de vue (dht-vue, rendu, export, journal, restaure) verts. Contrôle visuel en Chrome headless à trois zooms : BREAK, MAB, Start vert, START code 0x00, STOP rouge, c1=0xC8, PAUSE, MBB à leur place. `verify:all` **134/135** : seul rouge `verify:i18n` sur « Invert » (traduction attendue à la publication) ; `verify:dmx` repasse au vert.
6. ℹ️ **« Aucun signal en sortie de Mod1 » (dmx-pico)** : le `dmx-grove.kompix` INSTALLÉ chez Frank est en 2026.8.1 (21/08), sans `probeMirrors` ; or le composant installé remplace la copie embarquée dans le .projix (`installesDabord`, [panel.ts](src/panel.ts)), même plus ancienne. La 2026.9.1 publiée déclare `{"+":"SIG","-":"SIG"}` : avec elle les sondes sur `+`/`-` voient GP0 (contrôlé par [verify-analyseur.mjs](scripts/verify-analyseur.mjs), « la carte Grove DMX512 publiée déclare ses deux reflets »). **Remède côté Frank** : Gestionnaire de composants → mettre à jour « Grove DMX512 ». Rien touché dans son `globalStorage`. Pistes à trancher : [A] notification au démarrage quand un composant installé a une mise à jour ; [B] patte `-` en reflet INVERSÉ (vraie ligne B du RS-485) ; [C] `installesDabord` garde la plus récente des deux versions.
7. ⏳ Clé FR `start {0} ignored` de [i18n.mts](src/webview/i18n.mts) devenue inutile (plus aucun `t('start {0} ignored')`) : à retirer au lot de traduction avant publication.
8. ⏳ Rien de neuf à traduire côté interface : les termes DMX/UART ne se traduisent pas. Fiche EN de la sonde logique à aligner avant publication.

---

# v2026.9.5.139
1. ✅ **La courbe disparaissait au changement de déclenchement, et revenait au lancement suivant** (Frank). Cause racine : l'atelier poste `analyseurDepart` AVANT d'ouvrir l'onglet ([sim.mts](src/webview/sim.mts), `bindInputs` puis `ouvrirAnalyseur`). Au PREMIER lancement l'onglet n'existe pas encore : l'hôte jette le message, et la page croit toute la course que la simulation est arrêtée. Un changement de déclenchement cherche alors dans une capture figée ; si elle est pleine, `repartir` la vide et la vue reste posée sur un instant jeté — plus rien ne s'y dessine. Au lancement suivant l'onglet existe, le `depart` arrive, d'où le « ça remarche en relançant ». Correction : l'hôte retient le run en cours (`analyseurEnCours`, [panel.ts](src/panel.ts)) et le redit à la page qui naît, après ses voies et sa capture (`pousserEtat`, [analyseur-panel.ts](src/analyseur-panel.ts)). Un onglet déjà vivant qu'on révèle ne reçoit PAS de second départ (il effacerait sa capture). Donc **aucune note « relancer la simulation »** : le défaut est corrigé, pas contourné.
2. ✅ **Second défaut du même geste** : au lancement suivant, `restaure` arrive après `depart`, et le cadrage `ajuster()` de `restaurer()` coupait le suivi de la fin. En plein run, `restaurer()` remet le suivi ([analyseur.mts](src/webview/analyseur.mts)). La lecture (échantillonnage, inversion) est réglée AVANT le déclenchement.
3. ✅ **Sonde-logique-uno : déclenchement « ignoré », premier front 2 ms plus loin** (Frank). Le projet est enregistré avec un **échantillonnage de 1 kHz** (`echantillonnage: 1000`) sur une horloge à ~2,4 kHz : la courbe dessine ce que lit chaque tic, mais le déclenchement se posait sur le front BRUT. Le trait rouge tombait donc là où la courbe ne montre rien, et « montant »/« descendant » donnaient le même dessin. Correction : le déclenchement se cherche sur la lecture de la vue (échantillonnée, inversée) et se date au tic ([analyseur-capture.mts](src/webview/analyseur-capture.mts), `chercher`). Recherche incrémentale (`luJusqua`) : seuls les intervalles CLOS sont lus. Changer l'échantillonnage ou inverser la voie du déclenchement le recale (`recaler`). Une voie qui ne bouge qu'une fois est relue quand le temps avance sur les autres voies. Mesuré en Chrome headless, à 1 kHz : trait rouge x = 211, front affiché 210/211, en montant comme en descendant ; capture pleine réarmée : OK. Même cause pour le front « à 1 ms et pas 0 » de sonde-logique-pico.
4. ✅ **Niveaux 0/1 à gauche des courbes** en gras, 0 rouge, 1 vert ([analyseur-vue.mts](src/webview/analyseur-vue.mts), `NIVEAU_COULEUR`).
5. ✅ **Texte sous les courbes** : gras 11 px, bande d'annotations 14 → 18 px (pas de piste 60 → 64 px).
6. ✅ **Message gris sur les courbes** coupé sur 3 lignes au plus quand l'onglet est étroit (`couperLignes`), messages d'erreur des voies compris.
7. ✅ **« Repos haut » → « Inverser »** dans le menu de voie (`t('Invert')`).
8. ✅ **Panneau Variables replié au lancement** quand l'analyseur s'ouvre, seulement s'il était ouvert, rouvert à l'arrêt (`inspectorFoldedByRun`, [sim.mts](src/webview/sim.mts)). Le repli de la simulation n'est pas enregistré comme choix de l'utilisateur.
9. ℹ️ **Bauds** : vitesse imposée au décodage de CETTE voie, prioritaire sur celle du protocole ; vide = valeur du protocole, ou détection automatique. **Tolérance** : écart admis sur la durée d'un bit, en fraction (0,25 = ±25 %, par défaut) ; un palier qui tombe au-delà est signalé « cadrage » au lieu d'être arrondi en silence. Utile sur un signal qui dérive (horloge approximative).
10. ✅ **Bancs** : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) + 5 contrôles (déclenchement échantillonné sur le tic 3 et non le brut 0,5 ; recalage au retour en illimité ; recalage à l'inversion ; voie à front unique relue ; Variables replié/rouvert), regex « ≥1 pince ouvre l'onglet » assouplie (accolade). [verify-analyseur-restaure.mjs](scripts/verify-analyseur-restaure.mjs) §5 : onglet ouvert en plein run → `voies` puis `depart` ; onglet révélé → pas de second départ ; à l'arrêt → aucun départ. Contre-épreuve sur `analyseur-panel.ts` de HEAD (compilé depuis `git show`, arbre intact) : échec nommé. [verify-analyseur-rendu.mjs](scripts/verify-analyseur-rendu.mjs) et [verify-analyseur-dht-vue.mjs](scripts/verify-analyseur-dht-vue.mjs) recalés sur le pas de 64 px. [_diag-analyseur-gestes.mjs](scripts/_diag-analyseur-gestes.mjs) : pas 60 → 64. `verify:all` : 134/135 ; seul `verify:i18n` échoue, sur « Invert » sans traduction FR (item 11, attendu jusqu'à la publication).
11. ⏳ Traduction FR de « Invert » (« Inverser ») dans la table de [i18n.mts](src/webview/i18n.mts) : attend la publication.
12. ✅ **Deux fenêtres de VS Code : la seconde n'efface plus le journal de la première** (Frank : « Corrige ce pb »). Journaux rangés par processus, `kablix-analyseur/<pid>/` (chaque fenêtre a son hôte d'extensions, donc son pid). `nettoyerOrphelins()` ne balaie plus que les dossiers des processus MORTS (`process.kill(pid, 0)` : ESRCH = mort, EPERM = vivant), ne touche pas un dossier qui n'est pas un pid, et dans son propre dossier (pid réutilisé après un arrêt brutal) garde les journaux ouverts. Ancien rangement (fichiers à la racine, versions ≤ .138 encore ouvertes) : balayé seulement après 24 h sans écriture. `fermerTous()` retire le dossier du processus s'il est vide ([analyseur-journal.ts](src/analyseur-journal.ts)).
13. ✅ **Le banc du journal avait le même défaut** : son balayage final vidait le VRAI `%TEMP%/kablix-analyseur`, donc les journaux des fenêtres de Frank ouvertes pendant `verify:all`. [verify-analyseur-journal.mjs](scripts/verify-analyseur-journal.mjs) §9 : une autre « fenêtre » vivante (processus fils) garde son journal, puis le perd une fois tuée ; dossier d'un processus mort balayé ; ancien rangement vieux balayé / récent gardé ; dossier non-pid intouché ; `fermerTous()` retire le dossier. 41/41. Contre-épreuve sur l'ancien module (compilé depuis `git show HEAD`) : 4 échecs nommés. [verify-analyseur-export.mjs](scripts/verify-analyseur-export.mjs) suit le nouveau chemin (33/33).
14. ℹ️ « Annotations des décodeurs écrites en dur en français » : **déjà fait en v2026.9.4.133** (f10e504). `DÉPART`, `PRÉSENT`, `cadrage`, `parité`, `tronqué`, `START rép.`, `adr`, `start … ignoré` passent tous par `t()` sur une clé anglaise (`REQUEST`, `PRESENCE`, `framing`, `parity`, `truncated`, `START rep.`…), table FR dans [i18n.mts](src/webview/i18n.mts). Vérifié par [verify-analyseur-dht-vue.mjs](scripts/verify-analyseur-dht-vue.mjs) en fr et en. Élément retiré de « À faire ».

---

# v2026.9.5.138
1. ✅ **Propriétés en 4 exemplaires à la pose d'une sonde logique** (Frank, dht22-pico2). Cause : `poserSonde` rafraîchissait l'inspecteur par `renderPartInspector`, qui AJOUTE ses lignes sans vider le panneau — seul `renderInspector` vide d'abord. Chaque pose sur une patte, sonde sélectionnée, empilait donc un exemplaire de plus ; le premier changement de propriété passait par `renderInspector` et nettoyait tout. Même défaut, jamais signalé, sur l'interrupteur 3V3/5V du Grove Shield et les bascules du dessin (cavalier, badge RFID) : les trois appels passent par `renderInspector` ([editor.mts](src/webview/diagram/editor.mts)).
2. ✅ **Banc à vraie souris** : [verify-souris.mjs](scripts/verify-souris.mjs) compte les titres de l'inspecteur après la pose d'une pince sur la broche 8 (§9) et après une pince tirée de la palette (§12). Contre-épreuve sur l'ancien code : « 2 titre(s) » en §9, échec nommé. Code corrigé : 55/55.
3. ✅ **`CANAUX = 3` gardé dans `dmx-pico.py`** (Frank). [verify-dmx.mjs](scripts/verify-dmx.mjs) lit le nombre de canaux du programme de test (`CANAUX =` en Python, `#define CANAUX` en C) et en déduit son seuil de fronts : deux trames au minimum (2 fronts de BREAK/MAB, 2 par octet), plafonné à l'ancien seuil de 100. `verify:dmx` : 73/73.
4. ℹ️ README FR et EN retouchés par Frank (enregistrés en v2026.9.5.135) : ils servent désormais de base.
5. ℹ️ Fichiers de Frank de la v2026.9.5.134 (`Todo temp.md`, schémas de test sonde-logique, dmx, dht22-pico2) : déjà enregistrés et envoyés en v2026.9.5.135 (07cabc0). Dépôt propre à la reprise.

---

# v2026.9.5.137
1. ✅ **`@xmldom/xmldom` retiré des dépendances** (Frank : option A). Ajouté en v2026.7.110 (claviers à touches dures), jamais importé : aucune trace dans `src/`, `scripts/`, `A Examiner/`, `Archives/`, ni dans l'historique git — sans doute un script jetable de nettoyage SVG, installé sans `-D`. Son nom n'entrait dans `dist/extension.js` que par la liste `__DEPENDENCIES__` injectée par esbuild ([updates.ts](src/updates.ts)), qui ne surveille que `avr8js`, `rp2040js` et `lit`. `npm uninstall` : sorti de [package.json](package.json) et `package-lock.json` (aucun autre paquet n'en dépendait), plus aucune occurrence dans `dist/extension.js`. `npm audit` : 0 vulnérabilité.
2. ✅ **Tests** : `typecheck` et construction verts ; `verify:all` **134/135**, identique à v.136. Seul rouge `verify:dmx` (2 contrôles, `CANAUX = 3`, seuil de [verify-dmx.mjs](scripts/verify-dmx.mjs) à abaisser — toujours ⏳).
3. ℹ️ `node_modules/@xmldom/` reste là, vide : npm ne retire pas le dossier de portée. Sans effet.

---

# v2026.9.5.136
1. ✅ **Failles `npm audit` corrigées** (Frank : option A). `npm audit fix` : `@xmldom/xmldom` 0.9.10 → 0.9.12, `qs` 6.15.2 → 6.16.0 (tiré par vsce), `svgo` 4.0.2 → 4.1.0 ; `esbuild` 0.28.0 → 0.28.2, version exacte dans [package.json](package.json). `npm audit` : 0 vulnérabilité. Aucune n'atteignait l'utilisateur : rien de tout ça n'entre dans le `.vsix` (`xmldom` n'est importé nulle part, seul son nom figure dans `dist/extension.js`).
2. ✅ **Piège npm** : après `npm audit fix`, `package-lock.json` était à jour mais PAS `node_modules` — le cache `node_modules/.package-lock.json` annonçait déjà les nouvelles versions (écrit par `npm audit fix --dry-run` ou l'installation de vsce), donc npm ne réinstallait rien et `npm ls` mentait. Remède sans rien effacer : `touch` des quatre dossiers (npm ne se fie plus au cache quand un dossier est plus récent), puis `npm install`. Contrôle par lecture directe de chaque `node_modules/<paquet>/package.json`. `patch-package` : `rp2040js@1.3.4 ✔`.
3. ✅ **Construction comparée** au `dist/` du paquet de 10:14 (anciennes versions) : `webview.js`, `webview-worker.js`, `analyseur.js` et les posters **identiques à l'octet** — `svgo` 4.1.0 rend les mêmes SVG. Seuls `extension.js` et `zip.js` changent : l'aide CommonJS d'esbuild 0.28.2 relance l'erreur d'un module dont l'initialisation a échoué.
4. ✅ **Tests** : `typecheck` et construction verts ; `verify:all` **134/135**, identique à v.135. Seul rouge `verify:dmx` (2 contrôles, `CANAUX = 3`, seuil de [verify-dmx.mjs](scripts/verify-dmx.mjs) à abaisser — toujours ⏳).
5. ℹ️ **`@xmldom/xmldom` déclaré en dépendance d'exécution sans usage** : aucun import dans `src/` ni `scripts/`. Candidat au retrait, à trancher par Frank → retiré en v2026.9.5.137.

---

# v2026.9.5.135
1. ✅ **Publication 2026.9.5 faite** (Frank, 24/09/2026). [CLAUDE.md](CLAUDE.md) : état « dernière version en ligne `2026.9.5`, publiée le 24 septembre 2026 ; prochaine publication `2026.9.6` », CHANGELOG à ouvrir sous `## 2026.9.6 (prochaine publication)`. Clôt le ⏳ 13 de v2026.9.5.134.
2. ✅ **« The latest version of @vscode/vsce is 4.0.0 and you have 3.9.2 » à chaque `npm run package`** (Frank : option A). Cause : [package-vsix.mjs](scripts/package-vsix.mjs) lance la copie LOCALE `node_modules/@vscode/vsce`, épinglée à `3.9.2` dans les devDependencies ; `npm install -g` ne met à jour que la copie globale, jamais appelée. `npm install -D -E @vscode/vsce@4.0.0` : [package.json](package.json) garde une version exacte, comme les autres. La 4.0.0 exige Node ≥ 22 (Node 24.11 installé).
3. ✅ **Avertissement esbuild `direct-eval` sur `vendor/rp2350js/src/utils/time.ts`** : branche morte `eval('require')('perf_hooks')` (repli Node, `performance` existe partout). Nouveau correctif [08-time-sans-eval.patch](patches/rp2350js/08-time-sans-eval.patch), fabriqué contre le fichier d'origine et contrôlé par `git apply --check` sur une copie vierge ; reporté dans [time.ts](vendor/rp2350js/src/utils/time.ts) et [ORIGINE.md](vendor/rp2350js/ORIGINE.md), comme le ferait `_vendor-rp2350js.mjs`. Plutôt qu'un `logOverride` global dans esbuild.js, qui masquerait aussi un vrai `eval` dans notre code.
4. ✅ **Empaquetage d'essai** (demandé par l'option A) : `kablix-2026.9.5.135.vsix`, aucun avertissement. Comparé au paquet v.133 fait par vsce 3.9.2 : mêmes fichiers (427 contre 425 — les deux fiches EN `gbf.md` et `sonde-logique.md` ajoutées en v.134), `extension.vsixmanifest` identique hors numéro de version, éditeur `electropol-fr`.
5. ✅ **Tests** : `typecheck` vert ; `verify:all` **134/135**, dont `verify:pico2` (rp2350js) vert. Seul rouge `verify:dmx`, mêmes 2 contrôles qu'en v.134 (« la sonde posée sur GP0 voit les fronts », 30 fronts, Pico 1 et 2) : `CANAUX = 3` dans `testkablix/dmx-pico.py`, que Frank garde. ⏳ Reste à abaisser le seuil de [verify-dmx.mjs](scripts/verify-dmx.mjs), qui suppose des trames de 513 octets (noté dans `Todo temp.md`).
6. ℹ️ **CHANGELOG non touché** : rien ne change pour l'utilisateur dans ce lot.
7. ℹ️ **`npm audit`** : 4 vulnérabilités, antérieures au lot (dont 2 hautes sur `svgo` 4.0.0–4.0.2, outil de construction, `npm audit fix` disponible). Non traitées : hors périmètre.

---

# >>>>  v2026.9.5.134 — Préparation de la publication
1. ✅ **Préparation de la publication 2026.9.5** (Frank : « prépare la publication. Tu notes que l'analyseur logique est pour l'instant expérimentale »).
2. ✅ **Traductions de l'interface** : [i18n.mts](src/webview/i18n.mts), [bundle.l10n.fr.json](l10n/bundle.l10n.fr.json), [package.nls.fr.json](package.nls.fr.json) — générateur BF, sommaire et recherche du guide, poignées de fil, panneau Variables, repli des panneaux, clés du manifeste. `verify:i18n` vert.
3. ✅ **Fiches EN** : [sonde-logique.md](docs/en/composants/sonde-logique.md) et [gbf.md](docs/en/composants/gbf.md) créées. `verify:docs` : 81/81 fiches appariées, liens du sommaire OK.
4. ✅ **[USAGE.md](docs/en/USAGE.md) EN aligné sur le FR** : sommaire, repli des panneaux (`kablix.foldLibraryOnRun`), réglages dans le menu, analyseur, « se repérer dans l'aide », glissé de segment, mise au point (tableaux, structures, pointeurs), raccourci `Ctrl`.
5. ✅ **[README.en.md](README.en.md) aligné** : tableau des 10 catégories, bibliothèque publique, bloc d'aide réécrit. [README.md](README.md) et les deux USAGE : 76 composants, catégorie « Appareils de mesure » avec le générateur BF et la sonde logique.
6. ✅ **Analyseur logique marqué expérimental** : CHANGELOG, fiches FR et EN de la sonde logique, USAGE FR et EN, README.
7. ✅ **DS18B20 (bibliothèque)** : aides EN [ds18b20](kablix_components/help/ds18b20/en.md) et [ds18b20-etanche](kablix_components/help/ds18b20-etanche/en.md) ; les deux composants passent en 2026.9.2. Paquets reconstruits (`build-kompix`, `build-components-index`) ; les 7 autres `.kompix` l'ont été aussi : leur aide recollée en v.125 n'y était jamais descendue, version inchangée (texte seulement). `verify:kompix` 43/43, `verify:kompixhelp` 39 OK.
8. ✅ **CHANGELOG** : section datée `## 2026.9.5 (24 septembre 2026)`, mention « expérimental » sur l'entrée de l'analyseur, coquilles corrigées (ponctuation doublée, gras, nom de la commande « Détecter à nouveau arduino-cli »).
9. ✅ **Version** : `2026.9.5`, `buildNumber` 134. Éditeur `electropol-fr` vérifié.
10. ℹ️ **Fiches FR corrigées au passage** : [sonde-logique.md](docs/fr/composants/sonde-logique.md) — libellés alignés sur l'interface (« Toute la capture », « Suivre en direct », « Exporter en CSV », menus T et P) ; DS18B20 — lien mort vers la sonde étanche, image de la sonde étanche absente de son paquet, gras mal fermé, « Un thermomètre, Il ».
11. ✅ **Tests** : `typecheck`, `build`, `verify:docs`, `verify:i18n`, `verify:kompix`, `verify:kompixhelp` verts. `verify:all` : **134/135 verts**, seul rouge `verify:dmx` (2 contrôles sur 73 : « la sonde posée sur GP0 voit les fronts », 30 fronts pour un seuil de 100, Pico 1 et Pico 2). Cause : la retouche NON enregistrée de Frank dans `testkablix/dmx-pico.py` (`CANAUX = 512` → `3`), trames bien plus courtes. Contre-épreuve sans toucher à son fichier (préchargement qui sert au banc la version HEAD du script) : **73/73 verts**. Le code du lot n'y est pour rien.
12. ⏳ **À trancher par Frank** : garder `CANAUX = 3` dans `dmx-pico.py` → abaisser le seuil de fronts de [verify-dmx.mjs](scripts/verify-dmx.mjs) (il suppose des trames de 513 octets) ; ou revenir à 512.
13. ⏳ **Ni paquet `.vsix` ni publication** : attendent l'accord explicite de Frank. À la publication réelle, mettre à jour la ligne « état au 17/09/2026 » du [CLAUDE.md](CLAUDE.md) du projet.
14. ℹ️ Fichiers de Frank laissés hors de l'enregistrement : `Todo temp.md`, `testkablix/Arduino/sonde-logique-uno/sonde-logique-uno.projix`, `testkablix/dmx-pico.projix`, `testkablix/dmx-pico.py`, `testkablix/sonde-logique-pico2.projix`, `testkablix/sonde-logique-pico.projix`, `testkablix/dht22-pico2.projix` (modifié à 09:39 pendant les tests, aucun banc ne l'écrit).

---

# v2026.9.4.133
1. ✅ **Annotations des décodeurs dans la langue de VS Code** (Frank : option A). [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) passe par `t()`, clé anglaise : `REQUEST` / `PRESENCE` (DHT), `checksum ✓` / `CHECKSUM ✗`, `{0} %RH`, `addr {0} {1}`, `START rep.`, `truncated`, `framing`, `parity`, `start {0} ignored`. [i18n.mts](src/webview/i18n.mts) : 11 entrées FR, identiques à l'affichage d'avant (`DÉPART`, `somme ✓`, `%HR`, `cadrage`…). Termes des normes inchangés dans les deux langues : START, STOP, ACK/NACK, BREAK, RESET, commandes 1-Wire. Variables locales `t` renommées (`tBit`, `celsius`) : elles masquaient la traduction.
2. ✅ **Valeurs DHT22 à la virgule en français** : `56,7 %HR · 23,4 °C` (`dixiemes()` → `toLocaleString(locale())`, sans séparateur de milliers, −0 ramené à 0). Fiche [sonde-logique.md](docs/fr/composants/sonde-logique.md) alignée.
3. ✅ **Bancs** : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) construit le décodeur avec son `initLocale`, lit en français et gagne 8 contrôles anglais sur les MÊMES signaux (`enAnglais()`) : I²C, DMX, UART parité, cadrage, DHT (départ/accusé, résumé à point décimal, aucun mot français, somme fausse). [verify-analyseur-dht-vue.mjs](scripts/verify-analyseur-dht-vue.mjs) : mesure refaite sur une page par langue (même Chrome, `Page.navigate`) — en anglais aussi, rien ne se recouvre à aucun cran.
4. ✅ **Contre-épreuves** (décodeur de HEAD, lecture seule) : verify-analyseur → 12 rouges (contrôles anglais et virgules) ; `verify-analyseur-dht-vue --ancien=analyseur-decodage` → 4 rouges, tous en anglais.
5. ℹ️ « Idle high » gardé tel quel, « Repos haut » en français (Frank : option B).

---

# v2026.9.4.132
1. ✅ **Analyseur logique traduit en français** (Frank : « Fait la traduction de l'interface de l'analyseur logique en français » — demande expresse, elle lève pour cette partie la règle « traductions avant publication »). [i18n.mts](src/webview/i18n.mts) : 37 entrées — messages du tracé, état de capture, menus « T » et « P », panneau de décodage, réglages de voie, plus la sonde (libellé, « Couleur », Ambre / Vert foncé / Bleu canard / Rose, « déjà prise par une autre sonde ») et le nom de voie (« Broche {0} », « décrochée »). [bundle.l10n.fr.json](l10n/bundle.l10n.fr.json) : 19 entrées — barre de l'onglet ([analyseur-panel.ts](src/analyseur-panel.ts)), titre de l'onglet, message et dialogue d'export CSV ([panel.ts](src/panel.ts)).
2. ✅ **Temps de la barre d'état à la française** : « Dernière capture : 5,0 ms » au lieu de « 5.0 ms », comme la règle des temps. `majEtat` ([analyseur.mts](src/webview/analyseur.mts)) passe par `toLocaleString(locale())`, sans séparateur de milliers ; rien ne change en anglais.
3. ✅ **« unclipped » → « décrochée »** : « non accrochée » était coupé (« non accro… ») dans la colonne des noms de voie. Message de la piste aligné (« Sonde décrochée : … »).
4. ✅ **Banc [verify-i18n.mjs](scripts/verify-i18n.mjs)** : relit aussi l'alias `const l = vscode.l10n` → `l.t('…')`. Les 14 chaînes de l'onglet d'analyseur échappaient au contrôle ; contre-épreuve : le banc les listait toutes avant l'ajout des traductions.
5. ✅ **Vérification visuelle** : captures Chrome headless de l'onglet en français — voies en défaut (décrochée, hors carte, alimentation), voie analogique, menus T et P, réglages de voie. Aucun texte ne déborde.
6. ✅ CHANGELOG : entrée « L'analyseur logique est en français » ; l'entrée « Pin 9 » devient « Broche 9 ».
7. ℹ️ **À Frank** : les annotations des décodeurs sont écrites en dur EN FRANÇAIS (`DÉPART`, `PRÉSENT`, `cadrage`, `parité`, `tronqué`, `START rép.`…) : un utilisateur anglais les voit en français. La langue de base du code étant l'anglais, il faudrait les passer par `t()` avec une clé anglaise.
8. ℹ️ « Idle high » traduit « Repos haut », d'après le nom actuel : option A renommer « Invert » / option B garder — Frank : garder (v2026.9.4.133).
9. ✅ `verify:i18n` reste rouge HORS analyseur : générateur BF, sommaire et recherche du guide, poignées de fil, panneau Variables, repli des panneaux, 3 clés du manifeste — traduit en v2026.9.5.134, `verify:i18n` vert.

---

# v2026.9.4.131
1. ✅ **DHT11-pico : « je ne vois pas les valeurs s'afficher, juste départ »** — deux causes, chacune prouvée par le banc. (a) **Vue** : la mesure (`50 %HR · 22 °C`) partageait l'intervalle des octets et n'était jamais écrite ; de loin, la trame (~4 ms) ne fait que quelques pixels. [analyseur-decodage.mts](src/webview/analyseur-decodage.mts) : `decoderDht` rend trois CHAMPS contigus (humidité, température, somme — texte long `0x32 0x00 · 50 %HR`, court `50 %HR`) plus un RÉSUMÉ `resume: true` ; [analyseur-vue.mts](src/webview/analyseur-vue.mts) : `annotations()` en trois passes — résumés retenus si un champ ne peut s'écrire, champs long → court → rien, résumés écrits d'un bloc à droite de la trame jusqu'à l'annotation suivante. (b) **Décodage** : zoomé sur la trame, le `DÉPART` (18 ms) sortait de la fenêtre décodée (±10 %), donc plus rien n'était reconnu. `reculNecessaireMs('dht')` = 30 ms, pris en compte par `calculerAnnotations` ([analyseur.mts](src/webview/analyseur.mts)).
2. ✅ **DMX-Pico : « les sondes SD1 et SD2 n'affichent rien »** — deux causes. (a) **SD2** (sur le `-` du spot, relié par w-6 au `-` de la carte) : le reflet de sonde n'était appliqué qu'à la patte PINCÉE. `suivreFilVersMcu` ([model.mts](src/webview/diagram/model.mts)) parcourt maintenant les nœuds en largeur : chaque patte d'un nœud visité qui déclare un `probeMirrors` fait sauter au nœud de la patte reflétée (borne de 8 sauts, nœuds visités une fois). (b) **SD1** (sur `+` de la carte) : la carte DMX installée chez Frank date du 21/08 (2026.8.1, sans `probeMirrors`) et son `.projix` en grave une copie qui, à l'ouverture, s'enregistrait PAR-DESSUS la bibliothèque. [panel.ts](src/panel.ts) : `installesDabord()` remplace, dans le `loadProject`, chaque composant gravé par sa version installée quand elle existe (script de comportement retiré) ; la copie gravée ne sert plus que si le composant manque. **Reste côté Frank** : mettre à jour la carte DMX (2026.9.1) dans le gestionnaire de composants.
3. ✅ **Bancs** : [verify-analyseur-dht-vue.mjs](scripts/verify-analyseur-dht-vue.mjs) (NOUVEAU, port 9417, dans `verify:all`) — vraie molette CDP, 19 crans sur trois trames DHT11 : `DÉPART` et résumé au cadrage large, humidité et température écrites à CHAQUE cran, trois champs longs de près, aucun recouvrement ; option `--ancien=` qui compile des modules dans leur version HEAD (`git show`, lecture seule). [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : 4 contrôles DHT (champs, résumé, frontière sur un front, pas de chevauchement) et 5 contrôles de reflet (spot relié par `-` et `+`, pince par cordon, carte non pilotée, spot non relié). [verify-projix-parts.mjs](scripts/verify-projix-parts.mjs) : 4 contrôles de réouverture (la version installée remplace la copie gravée, sans script ; composant non installé → copie gravée).
4. ✅ **Contre-épreuves** : `--ancien=analyseur,analyseur-vue,analyseur-decodage` → 3 rouges, symptôme exact (seul `DÉPART`, puis rien des crans 11 à 19) ; `--ancien=analyseur` seul → 2 rouges, `--ancien=analyseur-vue` seul → 2 rouges. Reflets : 3 rouges avant la réécriture de `suivreFilVersMcu`. Réouverture : appel à `installesDabord` retiré → 1 rouge. Tout vert une fois la source remise.
5. ✅ **Diagnostics** : [_diag-analyseur-dht.mjs](scripts/_diag-analyseur-dht.mjs) (annotations d'une trame) et [_diag-dmx-reflets.mjs](scripts/_diag-dmx-reflets.mjs) (voies du `testkablix/dmx-pico.projix`, carte gravée puis carte publiée : SD1 et SD2 passent de `not-mcu` à `GP0`). [_lire-kompix.mjs](scripts/_lire-kompix.mjs) recopiait `unpackKompix` sans `probeMirrors` : ajouté.
6. ✅ **Fiche d'aide FR** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : décodage DHT, valeur sous ses bits, texte court, bloc de mesure vu de loin.
7. ℹ️ **À Frank** : SD3 est posée sur `3V3` (voie `power`, normal) ; dans son `dht11-pico.projix`, les décodages visent les voies 0 et 1 alors que la pince DATA est en voie 4 — décodages orphelins, à refaire dans l'onglet.
8. ✅ Fiche d'aide EN : faite en v2026.9.5.134.

---

# v2026.9.4.130
1. ✅ **Analyseur : flèches ◀ ▶ dans la barre, touches ← → au clavier** (Frank : « des flèches gauche et droite qui permettent de se déplacer dans la courbe »). `defiler(±1)` décale la fenêtre d'une DEMI-largeur — la moitié de ce qu'on regardait reste à l'écran —, zoom intact, suivi de la fin coupé comme au glissé. Les touches sont ignorées quand la frappe va à un champ (nom de voie, liste d'échantillonnage) ou avec Ctrl/Alt/Méta.
2. ✅ **Voies masquées : bouton de retour dans la barre** (Frank : « si je cache une courbe, je la fais réapparaître comment ? »). Réponse honnête : on ne pouvait pas — la case « Hide » vit dans le menu de la pastille de teinte, qui disparaît avec la piste. Nouveau bouton `#reafficher` (« Show hidden channels (n) »), caché tant qu'aucune voie du montage n'est masquée, remis à jour à chaque rendu (`majMasquees`) ; un clic démasque tout et envoie les réglages à l'hôte (gravés dans le `.projix`).
3. ✅ **Choix de couleur des voies retiré** (Frank : « ne sert à rien »). Bloc Teinte sorti du menu de voie, `couleur` retiré de `VoieVue` et de `ReglageVoie`, `teinteVoie` rend toujours la teinte de l'indice de voie (un vieux `.projix` qui porte encore `couleur` est ignoré), CSS `.teintes` de l'onglet supprimé.
4. ✅ **« Pin 9 » au lieu de « 9 »** (sonde-logique-uno) : `nomVoie` de [sim.mts](src/webview/sim.mts) nomme `Pin {0}` une broche au numéro seul ; `A0`, `GP14` et les étiquettes posées par l'élève ne changent pas. Vaut aussi pour la colonne « nom » de l'export CSV.
5. ℹ️ **« Idle high » expliqué à Frank** (réponse dans la conversation) : la case INVERSE la voie, pour lire une ligne de polarité inversée. Son nom trompe — une ligne UART, 1-Wire ou DMX est déjà au repos haut, et cocher la case y casse le décodage. Renommage proposé (« Invert »), en attente de sa décision.
6. ✅ **Fiche d'aide FR** [sonde-logique.md](docs/fr/composants/sonde-logique.md) : nom par défaut `Pin 8`, flèches et touches, réglages de voie et bouton de réaffichage.
7. ✅ **Bancs** : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) adapté (la teinte suit toujours l'indice, plus de `r.couleur`) et 7 contrôles de plus (plus de choix de couleur, bouton de réaffichage, mise à jour au rendu, flèches, touches hors champ, demi-fenêtre, « Pin {0} »). Scénario `fleches` dans [_diag-analyseur-gestes.mjs](scripts/_diag-analyseur-gestes.mjs), **vraie souris et vrai clavier** en CDP : ◀ décale les fronts de plot/2 px, → revient au pixel près, ▶ puis ← aller-retour exact, ← dans le champ du nom ne bouge rien, Hide → piste partie et bouton « (1) », clic sur le bouton → piste revenue, bouton effacé, `masquee: false` envoyé.
8. ✅ **Contre-épreuves dans la source** : défilement à 0 et `majMasquees()` retiré du rendu → 6 rouges (◀, →, ▶, ←, Hide, réaffichage) ; garde des champs retirée → « ← dans le champ du nom » rouge. Source remise, tout vert.
9. ✅ Traduction FR des nouvelles chaînes (info-bulles des flèches, « Show hidden channels ({0}) » et son info-bulle, « Pin {0} ») : faite en v2026.9.5.134.

---

# v2026.9.4.129
1. ✅ **Analyseur : les courbes qui « disparaissaient », le trait continu, le trait qui clignote haut/bas.** Retours de Frank du 23/09 (changement de front, « No trigger » qui ne retire rien, protocole qui transforme la courbe en trait, sonde-logique-uno à 1 kHz, ds18b20-pico2 en front descendant). Une seule mécanique derrière, prouvée par la mesure : une vue qui cesse de suivre la fin, puis le plafond de 60 000 fronts par voie qui mange ce qu'elle regarde.
2. ✅ **Plafond : ce qui est jeté laisse une trace.** Nouveau champ `perte` par voie ([analyseur-capture.mts](src/webview/analyseur-capture.mts)) : instant du dernier front jeté, avant lequel le niveau est INCONNU. Avant, `niveauInitial` était recalculé à chaque salve : une vue posée sur la partie jetée dessinait un trait plat qui basculait haut, bas, haut à chaque image — le « trait clignotant » de Frank. `fenetre()` rend `connuDepuis`, la vue ([analyseur-vue.mts](src/webview/analyseur-vue.mts)) peint l'inconnu en pointillé à mi-hauteur. `niveauBrut` supprimée, `niveauA` réécrite sur `perte`.
3. ✅ **Déclenchement : la capture garde l'événement.** Une fois le front survenu, le rabot ne jette plus que ce qui le précède au-delà d'une réserve (`RESERVE_AVANT`, 6 000 fronts) ; quand ce qui le suit remplit la profondeur, la capture est **pleine** et s'arrête, toutes voies au même instant. L'état l'affiche (« Capture full at … ms. Set the trigger again to capture anew. »). Régler de nouveau le déclenchement relance une acquisition, qui repart du niveau courant de chaque voie. Avant, le plafond finissait par manger le déclenchement lui-même.
4. ✅ **La vue saute sur le déclenchement et y reste** (`allerAuDeclenchement`, 10 % de la fenêtre avant le front), au premier front qui répond. Avant, le déclenchement ne posait que l'origine de la règle et la vue courait après la fin : sur une ligne 1-Wire qui parle de loin en loin, trait continu.
5. ✅ **Déclenchement posé sur une capture arrêtée** : `chercherDeclenchement()` le trouve dans les fronts déjà là (aussi à la réouverture d'un `.projix`). Avant, rien ne le marquait jamais.
6. ✅ **« No trigger » ne retire que le déclenchement de SA voie.** Avant, cliqué sur la voie 1, il retirait celui posé sur la voie 0.
7. ✅ **Un clic n'est plus un glissé** : seuil de 3 px avant de décaler la vue. Mesuré à la vraie souris : un clic sur la trace (pour refermer un menu) qui tremblait de 2 px coupait le suivi, la vue restait figée et le plafond la vidait ensuite.
8. ℹ️ **Piste écartée par la contre-épreuve** : je soupçonnais les boutons T/P (un `stopPropagation` qui laisserait passer le glissé). Faux : Chrome visite la cible en deux passes, capture puis bouillonnement, et `stopPropagation` coupe bien la seconde. Code d'origine gardé.
9. ✅ **Bancs** : 18 contrôles de plus dans [verify-analyseur.mjs](scripts/verify-analyseur.mjs) (perte datée, niveau inconnu stable d'une salve à l'autre, réserve avant déclenchement, capture pleine à 60 000 fronts, nouvelle acquisition, recherche sur capture arrêtée, câblage de la vue). Gestes à la vraie souris en CDP dans [_diag-analyseur-gestes.mjs](scripts/_diag-analyseur-gestes.mjs) (port 9416, scénario `gigue`) ; vrai programme sonde-logique-uno dans [_diag-analyseur-uno.mjs](scripts/_diag-analyseur-uno.mjs) : déclenché à 0,03 ms, capture pleine à 12,35 s, tenue.
10. ✅ **Contre-épreuve dans la source** : seuil remis à 0 → « clic sur la trace, 2 px » passe au rouge (vue figée). Remis, vert.
11. ✅ Items de tête « changelog » et « sonde logique.md / DS18B20 » : les versions de Frank sont celles enregistrées depuis la v.125, tous les lots partent d'elles. « Commit et push y compris mes fichiers » : fait en v.128 (cd07e50).
12. ✅ Traduction FR des nouvelles chaînes (« Capture full… », « waiting for the trigger edge ») : faite en v2026.9.5.134.

---

# v2026.9.4.128
1. ✅ **Analyseur : la mesure s'exporte en CSV.** Bouton « Export CSV » dans la barre de l'onglet, à côté de « Follow live ». Il recopie le journal de session ([analyseur-journal.ts](src/analyseur-journal.ts)) tel quel : c'était déjà le CSV, il n'y a rien à convertir.
2. ℹ️ **La demande ne porte aucune donnée** : la page envoie `analyseurExport`, c'est l'hôte qui lit le journal. La page rabote sa capture (`FRONTS_MAX_PAR_VOIE`, 60 000 fronts par voie) : elle aurait exporté une mesure amputée de son début. Le journal, lui, a tout.
3. ✅ **Fichier proposé à côté du `.projix`** (`<projet>-analyzer.csv`) ; projet jamais enregistré → dossier de l'espace de travail, comme l'export du traceur. Rien de mesuré → un message le dit, pas de dialogue. Écriture refusée → message d'erreur. Aucune incidence sur le point « à enregistrer ».
4. ✅ **Marche en plein run** : aucun arrêt de simulation nécessaire, un second export plus tard porte les fronts arrivés entre-temps. **Marche aussi depuis un onglet restauré** par VS Code au démarrage (chemin `reprendreAnalyseur`, lot .126).
5. ℹ️ L'échantillonnage choisi dans l'onglet ne s'applique PAS au fichier : il porte les fronts bruts de la simulation. Dit dans l'info-bulle du bouton.
6. ✅ **Banc** [verify-analyseur-export.mjs](scripts/verify-analyseur-export.mjs), 33 contrôles, deux volets. **Page** : vrai HTML de l'onglet (CSP gardée), vrai `analyseur.mts`, bouton cliqué à la **vraie souris** en CDP (port 9415) → exactement un `analyseurExport`, sans données, sans réglages. **Hôte** : vrai `panel.ts` sous faux `vscode`, mesure versée par les messages ordinaires, vrai journal sur disque → le fichier écrit est le journal **octet pour octet**. Journaux détournés dans un dossier temporaire PRIVÉ : `verify-analyseur-journal`, en parallèle, balaie les « orphelins » et emporterait les nôtres.
7. ✅ **Contre-épreuve dans la source** (pas de `git stash`) : câblage du bouton et gestionnaire de l'hôte neutralisés → **21 rouges**, page et hôte. Source remise, `cmp` **IDENTIQUE**, banc vert.
8. ✅ **Non-régression** : typage strict propre ; les 9 autres bancs de l'analyseur, `verify:paquet`, `verify:hygiene`, `verify:panneaux` verts. `verify:i18n` : mêmes 7 rouges qu'avant (traductions différées), avec 3 chaînes de plus dans la liste « extension ».
9. ✅ Traduction FR des nouvelles chaînes (bouton, info-bulle, messages, nom de fichier `analyzer`) : faite en v2026.9.5.134.
10. ⏳ **Défaut repéré, NON corrigé (hors périmètre, à trancher)** : `AnalyseurJournal.nettoyerOrphelins()`, appelé à l'activation, efface TOUS les journaux du dossier temporaire qui ne sont pas à lui. Deux fenêtres VS Code avec Kablix : l'ouverture de la seconde efface le journal vivant de la première. La suite de la mesure se réécrit dans un fichier sans en-tête, et l'export perd le début. Piste : un sous-dossier par processus (`kablix-analyseur/<pid>/`), et ne balayer que ceux dont le processus est mort.

---

# v2026.9.4.127
1. ✅ **Page grise, DEUXIÈME cause — et celle-là ne se voyait qu'installée.** Constat de Frank : « je fais F5 je lance et j'ai des courbes. Je build, je lance et j'ai la page grise. Version 126 affichée dans les 2 cas. » Même version, même code, deux comportements : l'écart n'était donc pas dans le code mais dans l'emballage.
2. ✅ **`dist/analyseur.js` n'était pas dans le `.vsix`.** Le [.vscodeignore](.vscodeignore) exclut `dist/**` en bloc — c'est voulu, les posters de brochage ne doivent pas y être — puis réautorise les bundles **un par un**. Celui de l'analyseur n'avait jamais été ajouté à cette liste. L'onglet chargeait un `<script src>` inexistant : page grise, sans un mot d'erreur.
3. ℹ️ **Pourquoi F5 ne pouvait pas le voir** : en développement le dossier `dist/` est sur le disque, le fichier est là, tout marche. Le défaut n'existe QUE dans le paquet installé. Aucun banc ne peut le trouver en exécutant du code — il faut lire l'emballage.
4. ℹ️ **Exactement le même piège qu'en v2026.8.55** : `dist/webview-worker.js` oublié dans cette même liste, plus aucune simulation dès que le réglage du fil d'exécution passait à « activé ». Un contrôle avait été ajouté alors — mais pour ce fichier-là seulement, ligne écrite à la main. Deuxième oubli, même cause.
5. ✅ **Banc général** [verify-paquet.mjs](scripts/verify-paquet.mjs) : il lit les `outfile` déclarés dans [esbuild.js](esbuild.js) et exige que **chacun** soit réautorisé dans le `.vscodeignore`, ligne exacte en début de ligne. La liste se tient désormais toute seule — ajouter un bundle au build suffit à ce que le banc réclame sa place dans le paquet. Vérifie aussi que les bundles existent sur le disque sous le nom déclaré (une faute de frappe dans esbuild.js passerait sinon pour une exclusion) et que les posters de brochage sont toujours embarqués.
6. ✅ **Contre-épreuve** : ligne `!dist/analyseur.js` retirée → **1 rouge**, nommant le fichier. Remise, banc vert.
7. ℹ️ **Les deux causes étaient réelles et indépendantes.** Le sérialiseur du lot .126 (onglet restauré au redémarrage) et cette exclusion du paquet se masquaient l'une l'autre : Frank a eu ses courbes en F5 dès .126, et la page grise est revenue dès qu'il a installé le paquet.

---

# v2026.9.4.126
1. ✅ **Page grise de l'analyseur : LA cause racine**, trouvée par la mesure. Constat de Frank au lot précédent : « non j'ai toujours une page grise », avec un journal CSV de 257 414 lignes parfaitement rempli à côté. Les données étaient bonnes, l'affichage mort.
2. ℹ️ **Ce qui a été écarté d'abord, chiffres à l'appui** — parce qu'un banc vert qui ne mord sur rien ne prouve rien. Le rendu de l'onglet : les vraies données de Frank rejouées dans le vrai `analyseur.mts` peignent 20 131 px dans les trois enchaînements plausibles. Le relais de l'hôte : le vrai `panel.ts` envoie bien `voies (3)`, `depart` et les deux salves de `fronts`, dans le bon ordre. Un `restaure` à capture vide (la branche que le lot .124 venait d'ouvrir) : 61 596 px, **plus** que la référence. Trois hypothèses, trois mesures, trois fois faux.
3. ✅ **La vraie cause** : `AnalyseurPanel` n'avait **aucun `WebviewPanelSerializer`**. VS Code réaffiche au démarrage les onglets de webview qui étaient ouverts, mais ne les rend à l'extension que si elle en a posé un. Sans lui, l'onglet revenait en cadavre : absent du registre `ouverts`, donc `this.analyseur()` rendait `undefined` et **aucun message** ne l'atteignait plus — ni voies, ni départ, ni fronts. Le journal, lui, ne passe pas par l'onglet : il se remplissait normalement, ce qui rendait le défaut invisible côté données.
4. ℹ️ **Pourquoi aucun banc ne l'avait vu** : les neuf bancs de l'analyseur partent tous d'un onglet ouvert par `AnalyseurPanel.ouvrir()`. Aucun ne rejouait un onglet **restauré**. Le défaut vivait exactement dans l'angle mort commun à toute la série.
5. ✅ **Correctif, côté hôte** : `brancher()` extrait de `ouvrir()` (page, abonnements, registre) et partagé avec la nouvelle `enregistrerRestauration()`, qui pose le sérialiseur sur `kablix.analyseur`. Un onglet restauré redevient donc en tous points un onglet ouvert normalement.
6. ✅ **Correctif, côté page** : la clé du projet est écrite dans la page (`KABLIX_ANALYSEUR_CLE`) et confiée à VS Code par `setState` — c'est le seul état qui survive à la fermeture de l'éditeur, et c'est lui qui dit au démarrage à quel atelier rendre l'onglet. Posée par la page et non par l'hôte : `acquireVsCodeApi()` ne s'appelle qu'une fois par page, et c'est `analyseur.js` qui le fait. La **capture** n'est pas mémorisée : une mesure appartient à une simulation, pas à une fenêtre.
7. ✅ **L'atelier arrive après, et c'est le cas normal** : VS Code restaure les webviews bien avant d'avoir rouvert le `.projix`. L'onglet est donc rendu vivant tout de suite, et l'atelier est cherché **à chaque appel** ; quand il arrive, `suivreAnalyseur()` lui repousse son état (`reprendreEtat`). Un onglet sans clé, ou en double sous une clé déjà prise, est fermé plutôt que laissé mort à l'écran.
8. ✅ **Banc dédié** [verify-analyseur-restaure.mjs](scripts/verify-analyseur-restaure.mjs), 7 contrôles : l'API de VS Code est simulée, l'extension « redémarre » avec un onglet resté ouvert, et on compte les messages qui atteignent la page. Il exige que l'onglet revienne au registre, que sa page soit réécrite et qu'il reçoive voies **et** fronts.
9. ✅ **Contre-épreuve faite dans la source** (jamais au `git stash`) : sérialiseur neutralisé → **2 rouges**, dont « un onglet restauré reste sourd ». Source remise, `diff` **IDENTIQUE**, banc vert. Le banc mord sur le vrai défaut.
10. ✅ **Non-régression** : les 9 bancs de l'analyseur verts, plus `verify:panneaux`, `verify:reouverture`, `verify:open-blank`, `verify:oscillo`, `verify:plotter` et `verify:layout`. Typage strict propre.
11. ℹ️ **Trois bancs jetables rangés** dans `A Examiner/scripts/` (`_repro-gris.mjs`, `_repro-gris2.mjs`, `_repro-hote.mjs`) : ce sont eux qui ont écarté les trois fausses pistes. Rien n'a été supprimé.

---

# v2026.9.4.125
1. ✅ **Règle posée pour tous les projets** : dans un `.md`, un paragraphe tient sur une seule ligne. Plus de retour à la ligne à 80 colonnes, ni dans une puce, ni dans une citation `>`, et plus de saut forcé « deux espaces » en pleine phrase. Écrite dans le CLAUDE.md global (section Markdown) et en mémoire.
2. ✅ **Environ 1 300 coupures recollées dans 35 fichiers `.md`** : roadmap, README FR/EN, `concurrents.md`, les deux scénarios « Créer un composant », `vitesse-pico.md`, la spécification `.kompix`, `testkablix/README.md`, les fiches d'aide des composants de bibliothèque, etc. Relancer l'outil de recollage ne trouve plus rien.
3. ✅ **Sauts forcés** : les 107 de `roadmap.md` étaient tous en pleine phrase, recollés. `README.md` passe de 28 à 6 : les 6 restants sont voulus (rubriques de la citation, fin de phrase « explorateur. »).
4. ✅ **Corrigé à la source** : le modèle du README de `kablix_components/` dans [build-components-index.mjs](scripts/build-components-index.mjs) produisait lui aussi des paragraphes coupés. Script relancé : README identique au modèle, `index.json` ne change que par sa date.
5. ℹ️ **Rendu inchangé** : le moteur maison de l'aide ([markdown.ts](src/markdown.ts)) recollait déjà les lignes d'un paragraphe, comme le Markdown standard. Seuls les sauts forcés en pleine phrase disparaissent, ce qui était le but. Commentaire du moteur mis à jour.
6. ℹ️ **Laissé exprès** : les lignes « une phrase par ligne » écrites par Frank dans `USAGE.md` (5 en FR, 5 en EN), ses notes collées dans `Promotion.md`, `LICENSE-wokwi`, les étiquettes en gras des modèles `.github`. Ce ne sont pas des coupures de mise en forme.
7. ℹ️ **Aucun recollage** dans `CHANGELOG.md`, `todo.md`, `Pistes.md`, `sonde-logique.md` et `ds18b20/fr.md` : rien à y reprendre. Les retouches de Frank dans ces fichiers partent telles quelles avec ce lot.
8. ⏳ **Paquets `.kompix` non reconstruits** : les fiches recollées (`kablix_components/help/`) n'y descendront qu'à la prochaine reconstruction. Contenu identique à l'affichage.
9. ✅ **Non-régression** : `npm run verify:all`, **130 bancs verts sur 131** en 676 s. Seul rouge : `verify:i18n`, sur les **mêmes 7 contrôles** qu'au lot précédent (traductions différées) — attendu.
10. ⏳ Traductions (`docs/en/`, fiches `en.md`) : seulement recollées, texte non retouché — la mise à jour attend le lot d'avant publication.

---

# v2026.9.4.124
1. ✅ **La mesure de l'analyseur quitte le `.projix` pour un journal CSV de session** (item 1, architecture décidée par Frank). Constat de départ, le sien : « au lancement de la simulation le fichier projix ne s'enrichit jamais de mesures ». Vérifié dans le code — et c'est structurel.
2. ℹ️ **Pourquoi c'était structurel** : `analyseurCapture` n'avait **qu'un seul émetteur**, `stopRun()` ([sim.mts](src/webview/sim.mts)). Toute la mesure dépendait d'un instant unique — l'arrêt de la simulation par le chemin prévu. Les fronts, eux, étaient collectés en continu par `verserFrontsAnalyseur()` et jetés si cet instant ne venait pas.
3. ✅ **Nouveau module** [analyseur-journal.ts](src/analyseur-journal.ts) : un journal CSV **par projet ouvert**, rangé sous la même clé que l'onglet (l'URI du `.projix`), écrit dans le temporaire du système. Les fronts y sont versés **au fil de l'eau**, dès `analyseurFronts` — il n'y a donc plus d'instant unique dont tout dépend.
4. ✅ **CSV dès l'écriture**, pas à l'export : `temps_ms,voie,broche,nom,niveau`, précédé d'un en-tête qui décrit les voies. Le fichier se lit seul, sans le projet, et l'export n'aura **rien à convertir** — c'est le format demandé par Frank.
5. ✅ **Cycle de vie complet** : `demarrer()` à chaque lancement (nouvelle mesure = fichier neuf), `suivreProjet()` sur « enregistrer sous » (sinon le fichier resterait orphelin sous l'ancienne URI), `fermer()` à la fermeture du projet — **c'est elle qui supprime le fichier**, comme demandé — et `fermerTous()` à l'extinction de l'extension.
6. ✅ **Balayage des orphelins au démarrage** ([extension.ts](src/extension.ts)) : VS Code peut s'arrêter brutalement sans passer par `fermer()`. Sans ce balayage le dossier temporaire grossirait sans fin. Les journaux de la session en cours sont épargnés.
7. ✅ **La capture n'est plus gravée dans le `.projix`** ([panel.ts](src/panel.ts)) : `analyseurPourProjix()` n'écrit plus que les **réglages** de l'instrument (déclenchement, décodages, réglages de voie). Le fichier ne s'alourdit plus de dizaines de milliers de fronts, et le point ● ne se pose plus sur un schéma que personne n'a touché.
8. ℹ️ **Les anciens projets sont quand même relus** : `chargerAnalyseur()` continue d'accepter une capture gravée par une version précédente. La jeter ferait perdre à son auteur une mesure qu'il croyait gardée — elle ne sera simplement pas réécrite.
9. ✅ **Étape 3 (affichage en direct) : déjà en place, vérifié.** La chaîne `analyseurFronts` → `case 'fronts'` ([analyseur.mts:1037](src/webview/analyseur.mts#L1037)) → `capture.verser()` → `dessiner()` tourne à chaque image de simulation. Rien à écrire : le direct était masqué par le problème de stockage, pas absent.
10. ✅ Nouveau banc [verify-analyseur-journal.mjs](scripts/verify-analyseur-journal.mjs), **33 contrôles**, ajouté à `verify:all` (131 bancs). Il fait tourner le **vrai** module empaqueté par esbuild et **relit les fichiers écrits** — aucun bouchon d'écriture. Il prouve ce que l'ancien stockage ne permettait pas : les fronts sont sur le disque **pendant** la mesure.
11. ✅ **Ce que le banc contrôle vraiment** : écriture au fil de l'eau sans arrêt de simulation, ajout et non réécriture, **aucun doublon** quand l'atelier renvoie sa fenêtre, un journal **distinct par projet** sans fuite de l'un à l'autre, suppression à la fermeture, suivi du renommage, export conforme, nom de voie à virgule cité, balayage des orphelins.
12. ✅ **Contre-épreuve faite** (écriture neutralisée **dans le source**, jamais par `git stash`) : **8 contrôles passent rouges**. Fichier comparé à sa copie de secours après remise en état : **identique**, banc revenu à 33/33.
13. ℹ️ **Piège Windows évité** : le chemin du projet contient des espaces ; `new URL(...).pathname` les laissait encodés en `%20` et esbuild ne trouvait pas le module. Corrigé avec `fileURLToPath`.
14. ✅ [CHANGELOG](CHANGELOG.md) et fiche d'aide [sonde-logique.md](docs/fr/composants/sonde-logique.md) corrigés : les deux affirmaient que la capture est enregistrée avec le projet, ce qui **n'est plus vrai**. Une documentation qui ment coûte plus cher qu'une documentation absente.
15. ✅ **Banc [verify-analyseur-dirty.mjs](scripts/verify-analyseur-dirty.mjs) retourné** (18 contrôles). Il prouvait l'inverse au lot .123 : que la capture devait poser le ●. Cette règle n'existe plus, il prouve maintenant qu'une mesure **ne salit jamais** le projet, et que les **réglages** le salissent toujours. Ajout d'un contrôle sur l'**empreinte** : deux captures opposées aux mêmes réglages doivent donner la même empreinte — c'est elle qui décide du ●, et c'est donc là que la preuve porte. Contre-épreuve faite : gravure de la capture rétablie dans le source, **2 contrôles rouges**, source comparée à sa copie de secours après remise en état — identique.
16. ✅ **Banc [verify-analyseur-projix.mjs](scripts/verify-analyseur-projix.mjs) rebranché sur une source pérenne.** Il lisait ses captures dans les `.projix` de test — une source que ce lot vient de supprimer par conception. Les 6 captures **réelles** ont été figées dans [testkablix/captures/analyseur-reelles.json](testkablix/captures/analyseur-reelles.json), extraites des fichiers tels qu'ils sont dans git : 348 à 16 008 fronts, issus de vraies simulations. C'est ce qui fait l'intérêt de ce banc face à la capture jouet de `verify-analyseur-rendu`. Vert sur les 6, stable sur les 4 enchaînements.
17. ℹ️ **Rien restauré dans les fichiers de Frank** : ses 6 `.projix` modifiés ont perdu leur capture en étant réenregistrés. Ce sont ses fichiers — le banc a été adapté, pas eux.
18. ⏳ **Export CSV** : le journal est déjà au bon format et `lire()` le rend tel quel — la commande d'export reste à brancher dans l'interface. Prochain lot.
19. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication.

---

# v2026.9.4.123
1. ✅ **Une mesure d'analyseur ne part plus à la poubelle en silence** (item 1.1). La capture et les réglages étaient bien gravés dans le `.projix`… mais rien ne posait le point ● natif. VS Code fermait donc l'onglet **sans rien demander**, et la mesure était perdue.
2. ℹ️ **Le bon critère n'est pas « un message de l'analyseur est arrivé »** mais « ce que le `.projix` contiendra a changé ». Une capture identique, un réglage remis à sa valeur d'avant, ne sont pas des modifications — sinon le ● se poserait tout seul à la moindre ouverture.
3. ✅ Correction dans [panel.ts](src/panel.ts) : `analyseurEmpreinte()` sérialise ce que `analyseurPourProjix()` grave, et `majAnalyseur()` compare avant/après chaque changement venu de l'analyseur — `markProjectDirty()` n'est appelé que si les octets diffèrent. Les trois entrées y passent : `analyseurCapture`, `analyseurDepart` (nouveau lancement = capture jetée) et `analyseurReglages`.
4. ℹ️ `chargerAnalyseur()` — la relecture depuis le disque — ne passe **délibérément pas** par `majAnalyseur()` : ouvrir un projet doit le laisser propre.
5. ✅ Nouveau banc [verify-analyseur-dirty.mjs](scripts/verify-analyseur-dirty.mjs), **19 contrôles**, ajouté à `verify:all`. Il empaquette le **vrai** `src/panel.ts` (esbuild, module `vscode` factice + greffon qui bouchonne `./analyseur-panel`) et compte les ● réellement posés. Il contrôle le comportement, pas seulement des motifs de source.
6. ✅ **Contre-épreuve faite** (correction neutralisée dans le source, jamais par `git stash`) : **6 contrôles de comportement passent rouges**. Fichier comparé à sa copie de secours après remise en état : identique, banc revenu à 19/19.
7. ℹ️ **Le banc a pris mon propre contrôle en défaut** : avec la correction neutralisée en `if (false && …)`, le contrôle de source restait **vert** — motif trop lâche. Ancré en début de ligne (`/^s*if (…);$/m`), exactement le piège déjà relevé au lot .122.
8. ✅ **Fond de la console et du traceur** (item 1.3, débloqué par la réponse de Frank : variable du thème, pas de couleur en dur). `.serial__out` et `.plotter__wrap` ([styles.css](media/styles.css)) passent à `--vscode-editorWidget-background` (repli `#f7f9f9`) — la **même** variable que les panneaux Propriétés et Composants. L'ancien `--vscode-textCodeBlock-background` est **translucide** : sa teinte visible était un mélange avec le fond de l'éditeur, elle changeait donc de thème en thème et de version en version.
9. ℹ️ `.debug__vars` garde son ancien fond : hors du périmètre demandé, rien touché.
10. ✅ Fiche d'aide [sonde-logique.md](docs/fr/composants/sonde-logique.md) complétée : la capture fait partie du projet, fermer sans enregistrer déclenche la question de VS Code.
11. ✅ **Non-régression** : `npm run verify:all`, **128 bancs verts sur 130** en 597 s. Deux rouges, aucun dû à ce lot — `verify:i18n` sur les **mêmes 7 contrôles** (traductions différées) et `verify:analyseur-projix`, voir ci-dessous.
12. ⚠️ **`verify:analyseur-projix` est rouge pour une raison qui n'est pas ce lot** : « aucun `.projix` de test ne porte de capture ». Mesuré en décompressant les 6 fichiers et en les comparant à `git HEAD` — **les réenregistrements ont effacé toutes les captures** : `dht11-pico` 348 fronts → aucun bloc analyseur ; `dmx-pico` 6 172 → 0 voie ; `ds18b20-pico2` 6 316 → aucun bloc ; `sonde-logique-pico` 9 474 → aucun bloc ; `sonde-logique-pico2` 16 008 → aucun bloc ; `sonde-logique-uno` 16 002 → aucun bloc. **Rien restauré, rien touché** : ce sont les fichiers de Frank, c'est lui qui tranche.
13. ℹ️ **Ce que ce chiffre dit de la page grise** : la page est grise parce que **le fichier ne contient plus rien**. Ce n'est pas l'affichage qui est en panne, c'est l'enregistrement qui efface. Piste à creuser au prochain lot, sur accord de Frank : `analyseurDepart` vide `analyseurCapture`, et un enregistrement peut tomber **avant** que `stopRun()` n'ait remonté la nouvelle capture — on graverait alors du vide par-dessus la mesure précédente.
14. ✅ **Les deux questions de Frank répondues avant toute correction**, comme demandé : où vivent les mesures (mémoire de simulation `logicCapture` → `VoieCapture { voie, pin, nom, fronts: Front[], niveauInitial }` avec `Front { t: ms simulées, niveau }` dans [analyseur-capture.mts](src/webview/analyseur-capture.mts) → clé `analyseur` du `kablix.json` dans le zip `.projix`) et les lignes qui lancent le tracé ([analyseur.mts:1052](src/webview/analyseur.mts#L1052) `restaure` → [1066](src/webview/analyseur.mts#L1066) `restaurer()` → [235](src/webview/analyseur.mts#L235) `dessiner()` → [256](src/webview/analyseur.mts#L256) → [282](src/webview/analyseur.mts#L282) `rendu()` → [analyseur-vue.mts:555-610](src/webview/analyseur-vue.mts#L555-L610) le trait lui-même).
15. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `verify:i18n` rouge sur les **mêmes 7 contrôles** : **attendu**.

---

# v2026.9.4.122
1. ✅ **La page grise : la cause racine, enfin mesurée de bout en bout** (item 1.1, quatrième passe). Les trois lots précédents ont chacun corrigé un vrai défaut, mais aucun ne touchait le chemin réellement emprunté à l'ouverture d'un projet. Méthode changée pour ce lot : plutôt que de raisonner sur le code, j'ai **rejoué les 5 vraies captures** des `.projix` de Frank dans l'onglet réel (Chrome headless) selon **six enchaînements de messages différents**, en comptant les pixels peints **piste par piste**. Trois enchaînements sur six s'effondraient.
2. ℹ️ **Ce que la mesure a éliminé** — et qui aurait pu coûter un lot de plus : l'enregistrement fonctionne (les 5 fichiers portent bien une capture), les broches résolues par l'atelier **coïncident exactement** avec celles des captures, et le dessin est correct en ordre nominal, en ordre de file d'attente, et onglet né caché. Trois pistes fermées par la mesure, pas par l'intuition.
3. ℹ️ **Cause racine** : `pousserVoiesLogiques()` était appelé **hors du garde `loadingProject`** dans `editor.onChange` ([sim.mts](src/webview/sim.mts)). Il se déclenchait donc à **chaque étape du montage** d'un projet : le `clear()` notifie sur un schéma vide, puis les **composants sont posés avant les fils**. Une sonde reliée par un fil n'a alors aucune broche à suivre et ressort en défaut (`not-mcu` / `nowhere`). **4 des 5 fichiers** ont au moins une pince résolue par un fil — d'où le défaut général.
4. ℹ️ **Pourquoi c'était irrécupérable** : ce message arrive **après** le `restaure` de l'hôte (deux canaux distincts, aucun ordre garanti entre eux). Le garde du lot .118 ne couvrait que la **liste vide** ; une liste **pleine de voies en défaut** passait au travers, et `declarerVoies()` ne retenant que les voies saines, **les fronts étaient détruits**. Quand l'atelier finissait par résoudre ses sondes, il n'y avait plus rien à dessiner.
5. ✅ **Chiffré sur `sonde-logique-pico.projix`** : pistes à `[24527, 24370, 3228, 4282]` px en ordre nominal, tombant à `[3258, 2306, 2369, 3164]` — soit **62 051 px de courbes réduits à 16 677**, c'est-à-dire le seul quadrillage et les étiquettes. **La page grise de Frank.** Effondrement mesuré sur les 5 fichiers.
6. ✅ **Correction à la source**, [sim.mts](src/webview/sim.mts) : `pousserVoiesLogiques()` passe **sous le garde `loadingProject`** — un schéma à moitié monté n'a pas à décrire ses sondes. Comme le `notify()` final de `loadDiagram` tombe lui aussi pendant le chargement, les voies sont poussées **explicitement une fois, après coup**, sur le schéma complet (`loadProject` et import Wokwi).
7. ✅ **Correction de sûreté**, [analyseur.mts](src/webview/analyseur.mts) : le garde .118 est élargi de « liste vide » à « **liste qui n'apporte aucune piste pour les broches déjà capturées** ». Hors simulation, un tel message décrit un montage en cours, pas un schéma — il est ignoré. Même principe que le repli de `restaurer()`. Les deux corrections sont utiles : l'une tarit la source, l'autre protège la capture quel que soit l'expéditeur.
8. ✅ Nouveau banc [verify-analyseur-projix.mjs](scripts/verify-analyseur-projix.mjs), ajouté à `verify:all`. Il rejoue les **vraies captures** des `.projix` de test dans **quatre enchaînements** (nominal, file d'attente, onglet caché, **séquence réelle de chargement**) et exige des pixels **rigoureusement identiques** au nominal, piste par piste. Ces scénarios ne changent que l'ordre des messages, jamais les données : toute différence est un défaut.
9. ℹ️ **Pourquoi un banc de plus** : `verify-analyseur-rendu.mjs` se sert d'une capture **jouet** (2 voies, 5 fronts) qu'il fabrique lui-même. Il ne pouvait structurellement pas voir un défaut qui détruit les fronts d'une capture **réelle** lors d'un enchaînement **réel** — c'est pourquoi trois lots sont passés verts pendant que les 6 fichiers restaient gris.
10. ✅ **Le banc existant a pris ma première correction en défaut, et c'est ce qui l'a sauvée.** J'avais écrit le critère « aucune piste utile pour les broches déjà capturées » — trop large : c'est aussi ce que produit un **vrai** changement de schéma (second projet, pince déplacée), où la capture DOIT céder la place. `verify-analyseur-rendu.mjs` est passé rouge sur le scénario du lot .120. Critère resserré sur ce qui distingue réellement un montage en cours : **toutes ses voies sont en défaut**. Une seule voie saine suffit à reprendre la main.
11. ✅ [verify-analyseur.mjs](scripts/verify-analyseur.mjs) mis à jour : contrôles source des deux gardes (liste vide, liste toute en défaut) et **deux contrôles neufs côté atelier** (`pousserVoiesLogiques` sous le garde, et poussé une fois le schéma complet) — la correction de `sim.mts` n'était gardée nulle part. Motifs **ancrés en début de ligne** : sans cela un `false &&` les laissait verts, vérifié.
12. ✅ **Contre-épreuve faite trois fois** (corrections neutralisées dans le source, jamais par `git stash`) : garde de l'onglet retiré → **5 échecs au banc de rendu, tous sur `chargement-reel`** et sur lui seul, les trois autres enchaînements restant verts ; garde de l'atelier retiré → le contrôle source correspondant passe rouge. Corrections rétablies, tout revert au vert : **5 projets, 62 051 px stables sur les 4 enchaînements**.
13. ✅ Scripts de diagnostic jetables (`_diag-reel`, `_diag-voies`, `_diag-partiel`) **déplacés** dans `A Examiner/scripts/` — rien supprimé.
14. ✅ **Non-régression complète** : `npm run verify:all`, **129 bancs verts sur 130** en 577 s (le nouveau banc compris). Le seul rouge est `verify:i18n`, sur les **mêmes 7 contrôles** que les lots précédents — aucun libellé nouveau dans ce lot. Au passage, deux bancs que ma première version avait fait passer rouges (`verify:analyseur`, `verify:analyseur-rendu`) sont revenus au vert après resserrement du critère.
15. ✅ `dht11-pico.projix` conservé et versionné, comme demandé — il porte désormais une capture exploitable et sert de cas de test au nouveau banc.
16. ⏳ Fond de la console et du traceur (item 1.3) : toujours en attente de la réponse de Frank, rien touché.
17. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `npm run verify:i18n` reste rouge sur les **mêmes 7 contrôles** : c'est **attendu**, aucun libellé nouveau dans ce lot.

---

# v2026.9.4.121
1. ✅ **Une pince posée sur un bus ne voyait qu'une moitié du dialogue** (item 1.1, suite — cause distincte de celle du lot .120). Découvert en cherchant pourquoi la capture de `ds18b20-pico2.projix` est **entièrement vide** alors que la pince y est bien accrochée et bien résolue vers GP14 (mesuré : `accroche: "R1/1"` remonte jusqu'à la broche, `suivi: true`). Ce n'était donc ni la pince, ni la résolution, ni l'affichage : **rien n'était jamais enregistré**.
2. ℹ️ **Cause racine** : `noteScopeEdge` n'avait qu'**un seul appelant par moteur**, `samplePulses()`, qui lit l'état vu du **maître**. Les réponses d'un capteur arrivent par un autre chemin, `setInput()`, qui ne notifiait rien. Sur un bus bidirectionnel — 1-Wire, DHT, toute carte qui répond — seule la moitié émise par le programme pouvait entrer au journal.
3. ℹ️ **Et le maître lui-même était mal lu** : sur une broche relâchée, l'état de broche ne rend pas un niveau mais un **mode** (`Input`, `InputPullUp` côté Pico ; `PinState.Input` côté AVR), jamais « haut ». Sur un bus au repos — le cas de Frank — le journal restait donc vide **des deux côtés**, pas seulement incomplet. Cela explique le vide total plutôt qu'une capture tronquée.
4. ✅ Correction **dans les deux moteurs**, [avr.mts](src/webview/engines/avr.mts) et [pico.mts](src/webview/engines/pico.mts) : `setInput()` passe par un nouveau `noterFrontEntree()`, `samplePulses()` lit désormais le niveau du **fil** et non celui du maître, et un registre `niveauFil` partagé par les deux sources évite qu'un même front soit noté deux fois. Les deux moteurs étaient à corriger : le fichier de Frank tourne sur le Pico, le banc 1-Wire existant est AVR.
5. ✅ **Déduplication indispensable** : `setInput` est appelé à chaque balayage de clavier et à chaque repos de capteur, toujours avec la même valeur. Sans le registre, la capture aurait été noyée sous des fronts qui n'existent pas — le banc le contrôle explicitement.
6. ✅ Nouveau banc [verify-analyseur-fronts.mjs](scripts/verify-analyseur-fronts.mjs), **13 contrôles**, ajouté à `verify:all`. Il fait dialoguer un vrai DS18B20 avec un vrai moteur, pince posée, puis **trie les fronts selon qui les a posés** (maître ou capteur) — c'est cette séparation qui prouve quelque chose, un journal non vide ne suffisait pas. Mesuré après correction : **82 fronts côté AVR, 40 maître / 42 capteur** ; côté Pico les fronts d'entrée entrent bien, une valeur répétée n'en invente aucun, et une broche sans pince reste hors du journal.
7. ✅ **Contre-épreuve faite** (en neutralisant la correction dans le source, jamais par `git stash`) : **7 échecs**, et surtout **journal entièrement vide des deux côtés** — exactement le symptôme de Frank. Les deux fichiers ont été comparés à leur copie de secours après remise en état : identiques.
8. ℹ️ **Le banc a pris ma propre correction en défaut**, et c'est ce qui justifie de l'avoir écrit. Ma première version lisait `inputValue` côté Pico : or il vaut `INFROMPAD && inputEnable`, et `inputEnable` reste faux tant que le programme n'a pas configuré la broche en entrée — un capteur qui répond sur un bus au repos restait **invisible**. Lecture corrigée sur **INFROMPAD** (bit 17 du registre STATUS, fiche technique RP2040 § 2.19.6), qui est public et documenté, plutôt qu'un contournement de visibilité.
9. ✅ **Non-régression complète** : `npm run verify:all`, **127 bancs verts sur 128** en 1 218 s. Le seul rouge est `verify:i18n`, sur les **mêmes 7 contrôles** que les lots précédents — aucun libellé nouveau n'a été introduit par ce lot.
10. ⏳ Fond de la console et du traceur (item 1.3) : toujours en attente de la réponse de Frank, rien touché.
11. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `npm run verify:i18n` est donc rouge (7 contrôles) : c'est **attendu**, pas un défaut.

---

# v2026.9.4.120
1. ✅ **La page grise, la cause qui restait** (item 1.1, troisième passe). Les deux lots précédents avaient corrigé deux vrais défauts, mais aucun ne touchait le chemin emprunté par Frank : **ouvrir un SECOND projet dans un atelier déjà ouvert**. L'hôte a deux façons d'alimenter l'onglet, et elles ne se ressemblent pas. À l'ouverture de l'onglet, `pousserEtat()` ([analyseur-panel.ts](src/analyseur-panel.ts)) envoie **`voies` PUIS `restaure`** — tout va bien. Mais `chargerAnalyseur()` ([panel.ts](src/panel.ts)), appelé quand un projet remplace le précédent, n'envoie que **`restaure`**, jamais `voies`.
2. ℹ️ **Conséquence** : les pistes restent celles du projet **précédent**. Or le repli de `restaurer()` ne les redressait que si la liste était **vide** (`diagnostics.length === 0`) — avec un projet déjà ouvert elle ne l'est pas, le repli ne jouait donc pas, et la capture du second projet n'avait **nulle part où se dessiner**. Une capture entière, par-dessus une piste qui n'est pas la sienne.
3. ✅ Correction dans [analyseur.mts](src/webview/analyseur.mts) : le bon critère n'est pas « aucune piste » mais « **aucune piste pour les broches de cette capture** ». Si aucune piste en place ne porte une broche mesurée, les pistes sont redressées depuis la capture.
4. ✅ **Chiffré sur le cas de Frank** (projet à une pince sur GP21, puis ouverture de `sonde-logique-pico2`) : avant, le second projet gardait **une** piste de 90 px et **1 290 px** de trait plat par-dessus 16 000 fronts — c'est très exactement sa page grise. Après : **150 px, deux pistes, 7 507 et 15 421 px** de courbes, soit **32 292** contre 4 032. Gardé par 3 contrôles de bout en bout dans [verify-analyseur-rendu.mjs](scripts/verify-analyseur-rendu.mjs) et 1 sur le source dans [verify-analyseur.mjs](scripts/verify-analyseur.mjs). **Contre-épreuve faite : 2 échecs côté rendu, 1 côté Node**, les nouveaux et eux seuls.
5. ⏳ **Fond de la console et du traceur** (item 1.3) : **analysé, rien corrigé — question pour Frank.** Mesuré, pas supposé : les deux éléments (`.serial__out` et `.plotter__wrap`, [styles.css](media/styles.css)) partagent la même règle, `background: var(--vscode-textCodeBlock-background, rgba(0, 0, 0, 0.3))`. Cette règle **n'a jamais changé depuis la création du projet** (`git log -L` sur le bloc : trois touches, toutes antérieures à la v2026.7.35, aucune sur le fond). Le `body` n'a **jamais** porté de `background`, `.stage` non plus, et **aucun code** ne pose de fond sur ces éléments.
6. ℹ️ **D'où vient alors la couleur** : ce fond est **translucide**, sa teinte visible est un mélange avec ce qu'il y a dessous — c'est-à-dire `--vscode-editor-background`, la couleur du **thème VS Code**. Rendu mesuré dans Chrome : un thème qui fournit `--vscode-textCodeBlock-background` donne `rgba(10, 10, 10, 0.5)`, un thème qui ne la fournit pas tombe sur le repli `rgba(0, 0, 0, 0.3)`. **Deux fonds très différents pour le même code.** Le changement vient donc de l'extérieur de Kablix : thème changé, ou mise à jour de VS Code qui fournit désormais cette variable (ou ne la fournit plus).
7. ❓ **Question** : je peux couper la dépendance au thème et fixer un fond qui ne bouge plus, mais je ne sais pas **laquelle** des deux teintes Frank veut retrouver. Rien n'a été touché en attendant sa réponse.
8. ⏳ Traductions : inchangé, rien de traduit avant publication.

---

# v2026.9.4.119
1. ✅ **La page grise, la VRAIE cause** (item 1.1, retour de Frank : « toujours aucune courbes »). Le lot précédent avait corrigé un chemin réel mais **pas celui-là**. La capture enregistrée et le schéma désignent la même sonde de deux façons : la capture par la **broche** mesurée, le schéma par le **numéro de voie** de la pince. La vue apparie les fronts à leur piste **par numéro** — et le numéro n'est qu'une teinte, qui bouge dès qu'on renumérote une pince, qu'on en ajoute ou qu'on en retire.
2. ℹ️ **Chiffré sur le cas de Frank**, `sonde-logique-pico.projix` : schéma sur les voies **0/2/3/4**, capture sur les voies **0 et 1**. Les 3 988 fronts de GP15 étaient rangés en voie 1, qui n'a **aucune piste**, pendant que la piste 2 — la pince POSÉE sur GP15 — restait plate. Mesuré piste par piste : **31 348 px** pour celle qui tombait juste, **2 508** pour les autres (leur seul trait de repos). Trois sondes muettes sur quatre — et zéro courbe dès que la voie 0 ne coïncide pas non plus.
3. ✅ Correction : **la broche fait foi**. `restaurer()` range la capture sur les voies du schéma par broche, et `capture.renumeroter()` (nouveau, dans [analyseur-capture.mts](src/webview/analyseur-capture.mts)) recale une capture déjà restaurée quand le message `voies` arrive en retard — sans lui, `declarerVoies` (qui ne garde les fronts qu'à voie ET broche identiques) les aurait jetés. Une broche que le schéma ne sonde plus garde son numéro et ses fronts ; un numéro déjà pris n'est pas volé. Après correction : piste 2 à **31 152 px**.
4. ✅ Gardé par 6 contrôles sur `renumeroter` et 2 sur le source dans [verify-analyseur.mjs](scripts/verify-analyseur.mjs), plus 2 de bout en bout dans [verify-analyseur-rendu.mjs](scripts/verify-analyseur-rendu.mjs). **Contre-épreuve faite : 5 échecs** côté Node, **1** côté rendu.
5. ℹ️ **Deux pièges de banc rencontrés, tous deux déjà documentés dans le projet et tous deux repayés.** (a) Mon premier seuil de pixels comparait à une constante : il passait **avant comme après** la correction — un contrôle qui ne prouve rien. Il compare maintenant les deux pistes entre elles (3 542 contre 2 264 ; la capture jouet du banc n'a que 3 fronts, d'où un écart bien plus étroit que sur la capture réelle). (b) Le `check` de `verify-analyseur.mjs` n'accepte qu'un booléen : une méthode absente **tuait** le banc au lieu de le faire échouer, et la contre-épreuve rendait un banc **muet**, donc vert en apparence. Les appels sont enveloppés.
6. ⏳ Traductions : inchangé, rien de traduit avant publication.

---

# v2026.9.4.118
1. ✅ **La page grise de l'analyseur — une première cause, réelle mais pas la bonne** (item 1.1). Corrigée et gardée, mais elle ne suffisait pas : voir le lot .119. Un message `voies` **VIDE** arrivant après la capture écrasait tout : `diagnostics` remis à zéro **et** `capture.declarerVoies([])`, qui **jette les fronts**. L'onglet affichait alors son message « aucune sonde » par-dessus une capture entière. Mesuré sur la capture réelle de `sonde-logique-pico` : **23 897 pixels de courbes tombant à 936**.
2. ℹ️ **D'où venait ce message vide** : l'atelier pousse ses voies à **chaque changement du schéma** ([sim.mts](src/webview/sim.mts), `pousserVoiesLogiques()` dans `editor.onChange`), et les changements « neutres » qui suivent le chargement d'un projet arrivent **avant** qu'aucune sonde ne soit résolue. Ce message partait donc **après** le `restaure` de l'hôte, sur une capture déjà peinte. Le repli écrit au lot précédent dans `restaurer()` ne rattrapait rien : il ne dresse les pistes qu'**au moment** du `restaure`, pas après.
3. ✅ Correction dans [analyseur.mts](src/webview/analyseur.mts) : une liste vide reçue **hors simulation, sur une capture existante**, est ignorée. Pendant une capture en cours, au contraire, une liste vide veut bien dire « plus aucune pince » et vide la vue — une capture enregistrée, elle, n'appartient plus au schéma, et retirer ses pinces n'efface pas une mesure faite.
4. ✅ Gardé par 2 contrôles de bout en bout dans [verify-analyseur-rendu.mjs](scripts/verify-analyseur-rendu.mjs) (le dessin doit survivre **à l'identique**, hauteur comprise) et 1 sur le source dans [verify-analyseur.mjs](scripts/verify-analyseur.mjs). **Contre-épreuve faite : 2 échecs sur l'ancien code** — 936 px contre 9 276, hauteur rabattue de 150 à 90.
5. ℹ️ **Trois fausses pistes écartées par la mesure**, pas par le raisonnement : les voies du schéma désaccordées de celles de la capture (0/2/3/4 contre 0/1 dans `sonde-logique-pico`) dessinent **très bien** ; le `ResizeObserver` rattrape **bien** le passage de 0 à 884 px dès qu'un vrai navigateur sert des images ; et la largeur nulle à l'arrivée de l'état n'empêche **rien** à elle seule. Un banc en `--dump-dom` laissait croire le contraire — Chrome n'y sert aucune image, donc aucun `ResizeObserver` ne tire : ce banc-là ne peut pas départager, il faut le pilotage CDP.
6. ✅ **La sonde tirée de la palette droit sur une pastille ne s'accrochait pas** (item 1.2). Cause racine : le lâcher d'une pose **depuis la palette** (`startPlaceFromPalette`) n'appelait jamais `poserSonde()` dans [editor.mts](src/webview/diagram/editor.mts) — seul le **déplacement** d'une pince déjà posée le faisait. La pince naissait donc sans `accroche` ni `voie` : grise sur la planche et absente de l'analyseur. C'est très exactement « il faut la poser sur le schéma et la déplacer ».
7. ✅ Le geste est **prouvé à la vraie souris** : section 12 ajoutée à [verify-souris.mjs](scripts/verify-souris.mjs) — la pince est tirée de la palette et l'écart pointe→curseur est **mesuré en cours de geste** (`hotspotCenter`) pour viser la pastille avec la POINTE, pas avec le curseur. Exigé : `accroche`, `voie`, et l'attribut `voie` sur l'élément dessiné. **Contre-épreuve faite : 3 échecs sur l'ancien code**, les trois nouveaux et eux seuls. 53 contrôles au vert.
8. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `npm run verify:i18n` est donc rouge : c'est **attendu**, pas un défaut.

---

# v2026.9.4.117
1. ✅ **`verify:align` repassé au vert** : le contrôle « la pointe de la mâchoire tombe PILE sur la pastille » est **retiré** de [verify-align.mjs](scripts/verify-align.mjs). C'est le réglage de Frank qui fait foi — il est le bon, et la tolérance du banc n'est pas touchée (elle reste à 0,2 pour tous les autres composants).
2. ℹ️ **Pourquoi ce contrôle seul était faux** : la pince est **inclinée**. Il comparait le coin de la **boîte englobante** de la mâchoire à la pastille, or la boîte d'un objet penché déborde toujours de sa pointe. Il mesurait donc l'inclinaison, pas l'alignement — c'est pour ça qu'aucun autre composant du banc (résistance, LED, LDR, CTN, CTP, tous droits) n'était touché.
3. ✅ Le **vrai** point de connexion reste gardé, au vingtième d'unité près : « crochet : son extremite tombe PILE sur le croisement de la grille » mesure le **nœud du trait**, pas une boîte — insensible à l'inclinaison. Contre-épreuve faite : `SONDE_PIN` décalée de trois carreaux → 3 échecs. 65 contrôles au vert.

---

# v2026.9.4.116
1. ✅ **Saisie au clavier sur un curseur de simulation** (item 3). Double-clic sur le curseur OU sur la valeur, dans [custom-part.mts](src/webview/composants/custom-part.mts) : `ouvrirSaisie()` remplace la valeur par un champ **texte** — surtout pas `type="number"`, qui refuse la virgule sur un clavier français et rend une chaîne **vide** en silence. Point et virgule normalisés à la main, Entrée valide, Échap annule, perte du focus = validation, hors bornes ramené dans la course.
2. ✅ Le geste est **prouvé à la vraie souris** : 8 contrôles ajoutés à [verify-souris.mjs](scripts/verify-souris.mjs) (§11), composant de bibliothèque monté seul avec `simulating`. Sans ce banc, rien ne prouvait que `dblclick` arrive jusqu'au curseur — l'atelier appelle `preventDefault()` sur `pointerdown`, ce qui tue `dblclick`, et c'est exactement ce qui avait fait livrer deux lots verts sur un double-clic mort (v.71, v.72).
3. ✅ **DMX : la sonde ne voyait rien en sortie de la carte** (item 4.1). Cause racine : `dmx-grove` porte un SP3485, qui prend un signal TTL asymétrique sur `SIG` et sort une paire différentielle sur `+` / `-`. Ces pattes ne sont sur **aucun nœud commun** — et c'est juste : les relier dans la netlist court-circuiterait la sortie sur son entrée. Une sonde sur `+` ne trouvait donc aucune broche de carte (`not-mcu`).
4. ✅ Solution : **`probeMirrors`**, table « la patte X reflète le signal de la patte Y », lue **uniquement par l'analyseur**, jamais par la netlist électrique. Chaîne complète : [_sources.json](kablix_components/_sources.json) → [build-kompix.mjs](scripts/build-kompix.mjs) → `.kompix` → [kompixLibrary.ts](src/kompixLibrary.ts) → [catalog.mts](src/webview/diagram/catalog.mts) → `refletDeSonde()` dans [model.mts](src/webview/diagram/model.mts), qui remonte la chaîne avec une borne de 8 sauts. `dmx-grove` passe en `2026.9.1` avec `{ "+": "SIG", "-": "SIG" }`.
5. ✅ 5 contrôles ajoutés à [verify-analyseur.mjs](scripts/verify-analyseur.mjs) : entrée, les deux sorties, la carte **non reliée** qui doit rester muette (le reflet ne doit pas inventer de signal), et la déclaration dans le paquet publié. **Contre-épreuve faite : 3 échecs sur l'ancien code**, dont les deux `not-mcu` du défaut de Frank.
6. ℹ️ Le banc construisait le modèle et le catalogue en **deux paquets esbuild séparés**, donc avec deux catalogues distincts : un composant enregistré dans l'un restait inconnu de l'autre. Les deux sont maintenant réunis en un seul paquet, par un module `stdin`. Piège rencontré : `export *` sur les deux modules **fait pendre** la résolution (le modèle importe déjà le catalogue) — l'export du catalogue est donc **nommé**.
7. ✅ **Boutons T et P sur les pistes** (items 4.2 à 4.7). Le nom de voie passe à 15 px, et deux boutons épais de 18 px sont **dessinés dans le canvas** sous lui — pas posés en HTML : ils doivent suivre la piste, qui se déplace dès qu'une voie est masquée. `ZoneBouton` relues par `vue.boutonA(x, y)`, panneaux HTML flottants ancrés par-dessus (une liste, un champ texte et huit pastilles se font mal au canvas et y perdraient le clavier). Un seul panneau à la fois, refermé au clic à côté, à Échap et quand les voies changent.
8. ✅ **T** montre le sens du déclenchement (front montant ou descendant dessiné à la place de la lettre, les autres voies revenant à T), **P** le protocole décodé sur cette voie. La barre du haut perd donc légende, sélecteurs `trigger`/`rising` et bouton « + Decode ».
9. ✅ **Fréquence d'échantillonnage** dans la barre du haut (item 4.7). Kablix date les fronts au cycle, il n'échantillonne pas : le réglage **retire** ce qu'un instrument de cette vitesse n'aurait pas vu, appliqué **en sortie** comme l'inversion — revenir en « illimité » retrouve tout. Front daté au **tic** qui suit, avec une marge d'un échantillon à gauche de la fenêtre pour ne pas perdre un front lu juste après le bord.
10. ℹ️ Le **décodeur** ([analyseur-decodage.mts](src/webview/analyseur-decodage.mts)) lit toujours la capture **brute**, non échantillonnée. Laissé tel quel volontairement : mélanger les deux demanderait de refaire toute la chaîne, pour un gain douteux.
11. ✅ Le réglage est **enregistré avec le projet** (`echantillonnage` dans `ProjixAnalyseur`) et repris à la réouverture.
12. ✅ Bancs de l'analyseur remis d'aplomb : [verify-analyseur.mjs](scripts/verify-analyseur.mjs) (5 contrôles d'échantillonnage, 3 réécrits pour les nouveaux boutons) et [verify-analyseur-rendu.mjs](scripts/verify-analyseur-rendu.mjs), dont le contrôle de légende devient un **comptage de pixels peints** dans la colonne de gauche. **Contre-épreuve faite : 1 échec sur l'ancienne vue** (189 px peints contre plus de 200).
13. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `npm run verify:i18n` est donc rouge (7 contrôles) : c'est **attendu**, pas un défaut.
14. ⏳ **`npm run verify:align` est rouge sur UN contrôle** — « la pointe de la mâchoire tombe PILE sur la pastille », pointe (11,23 ; 69,25) contre pastille (10 ; 70). La cause n'est pas ce lot : c'est le `RECALAGE` de [sonde-logique-element.mts](src/webview/composants/sonde-logique-element.mts), que **Frank a recalé lui-même** à `{ x: 0.5, y: 0 }` (`-0.73 ; 0.75` auparavant) — « Dessin de la sonde logique recalé. On ni touche plus. » Le banc, lui, exige que la pointe du dessin coïncide **exactement** avec le point de connexion. **Question pour Frank** : c'est le dessin qui fait foi (alors le banc doit tolérer un écart d'environ 1,2 px), ou le banc (alors le recalage est à reprendre) ? Rien n'a été touché des deux côtés en attendant.

---

# v2026.9.4.115
1. ✅ **Position de la pastille de la sonde : les deux constantes à retoucher** sont dans [sonde-logique-element.mts](src/webview/composants/sonde-logique-element.mts). `SONDE_PIN = { x: 10, y: 70 }` (ligne 34) est le **point de connexion** : il doit rester sur un croisement de la grille de 10 px, sinon plus rien ne s'accroche — **ne pas y toucher**. `RECALAGE = { x: -0.73, y: 0.75 }` (ligne 52) est le **décalage du dessin** : c'est CE couple qu'il faut bouger. `x` négatif décale le dessin vers la gauche, `y` positif vers le bas. Un dixième d'unité = un centième de carreau.
2. ✅ **La pince reliée par un fil ne changeait pas de couleur** — cause trouvée : `colorerSondesReliees()` atteignait la pince par `document.getElementById(partId)`, or le conteneur d'un composant ne porte QUE la classe `.part`, jamais son identifiant de schéma. La fonction sortait donc sans rien colorer, en silence. Corrigé en passant par `editor.elementOf(partId)`.
3. ✅ Ce chemin est maintenant **gardé** : [verify-sonde-fil.mjs](scripts/verify-sonde-fil.mjs) passe de 12 à 19 contrôles — une section navigateur qui prouve la jonction (`elementOf` trouve, `getElementById` ne trouve pas, la pince prend une vraie couleur) et trois contrôles sur le source de `sim.mts` qui refusent le retour de `getElementById`. Contre-épreuve faite : 2 échecs sur l'ancien code.
4. ✅ **L'onglet de l'analyseur restait vide** — vraie cause racine, trouvée dans [analyseur-panel.ts](src/analyseur-panel.ts) : la file d'attente des messages envoyés avant que la page soit prête était plafonnée à 200 et **évinçait le PLUS ANCIEN**, c'est-à-dire `voies`, `depart` et `restaure` — les seuls messages qui ne se rattrapent pas. Sans `voies`, `capture.verser()` jette toutes les salves suivantes en silence : l'onglet restait vide pour toute la session, sans la moindre erreur. À 60 images par seconde, le plafond était atteint en 3,3 s : toute machine plus lente que ça à charger la webview tombait dedans.
5. ✅ Correction : la fonction `rangerEnAttente()` **n'évince que des salves de fronts** ; `voies`/`depart`/`restaure` sont intouchables. Exportée et pure, pour être éprouvée hors de VS Code (le module importe `vscode`).
6. ✅ Nouveau banc [verify-analyseur-file.mjs](scripts/verify-analyseur-file.mjs) : 8 contrôles sur la file d'attente, avec un bouchon `vscode` fourni par un greffon esbuild. Contre-épreuve (`file.shift()` nu) : 3 échecs.
7. ✅ Nouveau banc [verify-analyseur-e2e.mjs](scripts/verify-analyseur-e2e.mjs) : il charge le **vrai micrologiciel** Pico, exécute le programme de `sonde-logique-pico.py` et compte les fronts réellement émis. Résultat : Pico 1 → 13 296 / 6 647 fronts, rapport 2,00 ; Pico 2 → 32 228 / 16 113, rapport 2,00. **Le moteur était donc hors de cause depuis le début.** Le cas B (moteur sans `setPulseMonitors`) prouve le couplage des deux déclarations.
8. ✅ Les deux bancs sont inscrits dans `verify:all:serie`.
9. ✅ **Tutoriel pas à pas** ajouté en tête de la fiche [sonde-logique.md](docs/fr/composants/sonde-logique.md) : « Première fois : le tour complet en cinq minutes » — le tableau des quatre pinces du schéma de test, puis huit étapes du lancement à la loupe et au suivi. Le pas à pas de dépannage existant garde sa place en dessous, avec une note sur le défaut de file désormais corrigé.
10. ✅ Commentaire faux corrigé dans [sonde-logique-pico.py](testkablix/sonde-logique-pico.py) : SD3 est sur GP17, pas sur GND.
11. ✅ Spec de `sonde-logique-pico` réaccordée au `.projix` retouché par Frank dans [_spec.mjs](testkablix/_spec.mjs) — emplacements repris **du fichier de Frank**, pas régénérés. `_generate.mjs` n'a volontairement pas été lancé.
12. ✅ **Rigole de la platine d'essai rétrécie** dans [breadboard.mts](src/webview/composants/breadboard.mts) : elle prenait 24 px sur les 30 de l'écart e→f. Elle vaut maintenant **un tiers de cet écart, centré**. Les trous ne bougent pas d'un pixel — ils viennent de `breadboardPins()` seul, que ce calcul ne touche pas.
13. ✅ [verify-platine.mjs](scripts/verify-platine.mjs) gagne une section d'immobilité des trous (rangées e et f alignées, écart e→f toujours de 3 pas, pas de 10 px conservé, sur les trois tailles) plus trois contrôles sur le calcul de la rigole. 69 contrôles au vert.
14. ✅ **kablix_components ne migre PAS vers un dépôt dédié** — analyse ajoutée au README (générée par [build-components-index.mjs](scripts/build-components-index.mjs)). Raison décisive : l'URL du dépôt officiel est écrite dans `kompixLibrary.ts` (la changer casse les installations en place), les scripts de construction et les bancs vivent ici, et surtout **un composant et le code qui le simule se modifient ensemble**. À reconsidérer si la bibliothèque dépasse quelques dizaines de Mo ou si les contributions externes deviennent régulières.
15. ✅ Deux scénarios de bout en bout à la racine, écrits **pour une vidéo explicative**, avec repères « À filmer » à chaque étape : [Créer un composant 2D.md](Créer%20un%20composant%202D.md) (carte moteur Joy-it SBC-MotoDriver3) et [Créer un composant 3D.md](Créer%20un%20composant%203D.md) (véhicule PMMA : Pico, carte moteur, 4 moteurs, platine, roues sur les axes). Chacun traite le comportement de simulation **avec IA et sans IA**, avec la demande type à copier.
16. ℹ️ La carte Joy-it s'appelle **SBC-MotoDriver3** (pas MotorDriver3) : un PCA9634 en I²C à l'adresse 0x15 qui commande deux DRV8833, 4 moteurs CC, `VM` de 4 à 10 V. Vérifié sur la fiche produit, pas déduit.
17. ✅ Enregistrement des modifications en attente depuis le lot précédent (README, archives, programmes de test DS18B20, `c_cpp_properties.json`).
18. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication.

---

# v2026.9.4.114
1. ✅ DS18B20 validé par Frank : drapeau `"experimental"` retiré des deux composants (TO-92 et sonde étanche), version des composants passée à `2026.9.1`, `.kompix` et `index.json` reconstruits.
2. ✅ Curseur de température abrégé : l'étiquette `Temperature` / `Température` devient `T°` dans les deux entrées de `_sources.json` (base EN et l10n FR). Les autres composants à curseur de température (NTC, PTC, DHT22, HC-SR04) n'affichent pas ce mot — ils portent déjà une icône 🌡 ou aucune étiquette.
3. ℹ️ « Lecture ratée » à −55 °C sur `ds18b20-uno` : ce n'est PAS un défaut de Kablix. La bibliothèque **DallasTemperature** travaille en 1/128 °C et utilise `DEVICE_DISCONNECTED_RAW = -7040`, soit exactement −55 °C ; son test est `raw <= -7040`, donc la borne basse légitime du capteur est confondue avec une panne. Notre encodage est juste (aller-retour vérifié : −55 → `0xFC90` → −55). Un vrai DS18B20 donnerait le même résultat. MicroPython (`ds18x20`) n'a pas ce défaut.
4. ✅ Les deux fiches d'aide expliquent ce piège et indiquent le contournement (régler −54,5 °C), et citent la nouvelle étiquette `T°`.
5. ✅ Mention « Expérimental » du DS18B20 retirée du CHANGELOG 2026.9.5.
6. ⏳ Enregistrement des modifications en cours de Frank (README, archives, programmes de test DS18B20, `c_cpp_properties.json`) — reporté au lot suivant, rien n'avait été enregistré.

---

---

# Journal Kompix Editor avant la fusion (v2026.10.0.77 à v2026.10.0.2)

---

# v2026.10.0.77 (Kompix Editor) — Liaisons : pivot, rotule, linéaire rectiligne, alignement, visibilité (Frank, 06/12/2026)

468. ✅ Format : `Axis.liaison?` (`pivot`, `pivot-glissant`, `helicoidale`, `rotule`, `lineaire-rectiligne`) dans `model3d.ts` ; absent = pivot si `dir`, rotule sinon. `validate.ts` refuse un type inconnu et une liaison à direction sans `dir`. `docs/format-v2.md` complété.
469. ✅ `assemble.ts` : `liaisonKind`, `liaisonNeedsDir`, `axisLiaison`, `AxisPatch.liaison`, `alignTargets`, `alignAxis` (pivot = même droite, position le long de l'axe gardée ; rotule = même point ; linéaire = même point et direction ; d'un ensemble à l'autre par le premier exemplaire monté). Tests `kompix-core/test/liaisons.test.ts`.
470. ✅ Vue : pivot et linéaire = petite bille bleue / verte et UN pointillé de sa couleur le long de l'axe ; rotule = sphère rouge et pointillés X/Y/Z. Chaque bille connaît ses pièces porteuses (boîte qui contient la bille).
471. ✅ Liste : case (montrer / cacher), symbole (rond bleu à point blanc, rond rouge, trait vert épais), bulle du type. Liaison cachée avec ses pièces ; forçage oublié quand une de ses pièces change, ou par « Tout afficher » / « Isoler ». Bille cachée = non cliquable.
472. ✅ Inspecteur de pastille : liste « Liaison », « Cible » (liaisons de même famille) et bouton « Aligner les axes » / « Superposer » (Ctrl+Z annule). Chaînes EN + FR.
473. ✅ Banc : § 3 bis revu (1 pointillé par pivot, bleu à l'écran), liaisons cachées avec leur pièce et case cochée à la vraie souris, § 8c bis (symboles, cibles, Aligner, Superposer, type). `axis-lines.test.ts` réécrit. Recette § K4.9 à K4.14.
474. ⏳ Limite : aligner une pastille d'accroche déplace tout son ensemble avec elle (le montage s'y emboîte).
475. ⏳ Côté Kablix (lot de recopie, sur demande de Frank) : champ `liaison` de `Axis` et contrôle de `validate.ts`.
476. ℹ️ `npm test` : toujours le seul échec hors lot de `led-strip.test.ts` (modification locale de Frank).

---

# v2026.10.0.76 (Kompix Editor) — Glisser depuis l'Explorateur de VS Code : remplacé par un clic droit (Frank, 06/12/2026)

462. ✅ Diagnostic dans un VRAI VS Code piloté en CDP (`--extensionDevelopmentPath`, glisser intercepté `Input.setInterceptDrags` puis rejoué) : avec Maj, le plan de travail débloque bien la vue (calque absent, `pointer-events: auto`, `elementFromPoint` = l'iframe), mais aucun événement n'atteint la vue. Chromium ne livre pas un glisser né dans le plan de travail (`vscode-file://`) à la vue (`vscode-webview://`, autre site). Les mêmes données envoyées directement au cadre de la vue → question « Unité du fichier » : le code de la vue n'est pas en cause.
463. ✅ Sans Maj, la classe du plan de travail (`windowDidDragStart`) bloque la vue à chaque `dragover` hors d'elle, et le message `drag` de l'hôte de la vue la rebloque : un fichier de Windows ne peut pas se lâcher sans Maj. Le constat de la v.75 (« sans Maj ») était faux : son banc `bench.ts` § 10 bis tourne dans Chrome seul, hors VS Code.
464. ✅ Nouvelle commande `kompixEditor.importIntoEditor` (« Importer dans l'éditeur Kompix ouvert ») : clic droit dans l'Explorateur sur un .stl/.3mf/.step/.stp, quand un éditeur Kompix est actif (`activeCustomEditorId`) ; aussi dans la palette (ouvre le dialogue d'import). Passe par `dropMesh` (URI) — `dropMesh` et `importMesh` rendus publics. Vérifié dans le vrai VS Code : entrée du menu cliquée → « Unit of the file ».
465. ✅ Info-bulle du bouton « Importer un maillage… », commentaire de `main.ts`, CHANGELOG et recette § K6.1 corrigés (EN + FR).
466. ℹ️ Scripts de reproduction gardés hors projet (bloc-notes de session) : `drag-vscode.mjs` (glisser par la page, clic droit) et `drag-oopif.mjs` (glisser envoyé au cadre de la vue).
467. ℹ️ `npm test` : toujours le seul échec hors lot de `led-strip.test.ts` (modification locale de Frank).

---

# v2026.10.0.75 (Kompix Editor) — Retours de recette : glisser-déposer, couleurs, suppression dans le JSON, Entrée (Frank, 06/12/2026)

452. ✅ Recette [Recette mécatronique.md](Recette%20mécatronique.md) (partie K) relue : OK/NOK → ✅/❌, constats et corrections écrits (§ K3.13, 6.1, 6.6, 6.12, 7.11), § K10.4-10.5 « NON » notés (araignée, patte et ruban restent Béta).
453. ✅ § K6.1 glisser-déposer : `dragenter`/`dragover` annulés au niveau du document (`main.ts`) — le script d'accueil de VS Code les écoute sur `window` et confiait le glisser de fichiers au plan de travail. Banc `bench.ts` § 10 bis (vrai glisser `Input.dispatchDragEvent`), contre-épreuve : échoue sur l'ancien code.
454. ✅ § K6.1 couleurs : STL binaire coloré (`stlBinary`, en-tête `COLOR=`, attribut RGB555 par face, bit 15 = gris) ; `threeMfTriangles` lit `basematerials`/`colorgroup` (triangle > objet) et les filaments de Bambu (`model_settings.config` + `filament_colour`) ; `occtTriangles` lit `brep_faces` et ramène le linéaire d'OpenCascade en sRGB. Type `MeshRgb` (le nom `Rgb` est pris par `led-chain`). Tests `mesh-convert.test.ts` (3). Script ponctuel `packages/kompix-editor/scripts/_verif-couleurs.ts`.
455. ✅ § K6.12 : `PoseDocument.orphanSideFiles()` + `removeSide` (extension.ts) — maillage voisin d'un `.model3d.json` d'une pièce supprimée mis à la corbeille à l'enregistrement, dossier vide aussi ; Ctrl+Z puis Ctrl+S le réécrit. Test `document.test.ts`.
456. ✅ § K7.11 : Entrée dans un champ des propriétés — formulaire à un champ = envoi implicite, la webview naviguait (page blanche). `submit` annulé, Entrée valide le champ (perte/reprise du focus). Banc au vrai clavier (caractère `\r` compris : l'envoi part du `keypress`), contre-épreuve : page navigue sur l'ancien code.
457. ✅ § K6.6 : `recette/maillage-abime.stl` fourni (STL sans facette), fabriqué par `build-recette.ts`.
458. ✅ § K3.13 sauvegarde de secours : pas un défaut de l'extension. VS Code n'était pas quitté (processus principal vivant depuis le 4/12, 6 fenêtres), seule la fenêtre `TestKompixEditor` a été fermée ; avec `files.hotExit=onExit`, VS Code jette alors les secours. Procédure de Recette mécatronique.md (partie K) corrigée (Fichier > Quitter, ou `onExitAndWindowClose`) ; essai refait par Frank : OK.
459. ⏳ `step.ts` (import d'assemblage STEP) : `piece.extra.couleur = hex(color)` prend la couleur linéaire d'OpenCascade (trop sombre) — même conversion sRGB à faire.
460. ✅ « Retouche des icônes » = remplacer les raccourcis de saisie de Frank dans Recette mécatronique.md (partie K) par les icônes : `OK` → ✅, `NOK` → ❌, `??` → ❓, `NN` → ⬜. Fait (§ K1.7, § K3.13), légende ajoutée en tête de la recette.
461. ℹ️ `npm test` : toujours l'échec hors lot de `led-strip.test.ts` (`components/led-strip.kompix` enregistré à 12 LED par la recette de Frank, non enregistré dans git).

---

# v2026.10.0.74 (Kompix Editor) — Retours de recette : import STL/3MF/STEP, Maj-glisser, suppression de pièce, Décor (Frank, 06/12/2026)

443. ✅ Recette [Recette mécatronique.md](Recette%20mécatronique.md) (partie K) : « OK/NOK » de Frank remplacés par ✅/❌, réponses écrites (§ K4.8, 6.5), § K6.1/6.3/6.7 réécrites, § K6.11 ajoutée.
444. ✅ Import de maillages : glb/gltf retirés du sélecteur (la lecture des paquets existants reste) ; STL, 3MF et STEP. Nouveau `packages/kompix-core/src/mesh-convert.ts` (`importFormat`, `threeMfTriangles` — unité, composants `p:path` de Bambu, matrices de `<build>` —, `occtTriangles`, `trianglesStl`) ; 3MF et STEP convertis en STL (mm), STEP par OpenCascade (`getOcct`/`occtMessage` exportés de `step-commands.ts`). Tests `test/mesh-convert.test.ts` (6).
445. ✅ Maj + glisser un fichier sur la vue : cadre « Lâchez un fichier… », message `dropMesh` (URI de l'Explorateur de VS Code ou octets du système), mêmes questions que le bouton.
446. ✅ Supprimer une pièce : bouton « Supprimer la pièce » (inspecteur) et touche Suppr ; `removePiece` (kompix-core) et `PoseDocument.removePiece`, Ctrl+Z ; le maillage d'une pièce supprimée quitte le paquet à l'enregistrement (`bytes()`/`markSaved()`). Test dans `document.test.ts`.
447. ✅ « Habillage » → « Décor (sans collision) », bulle d'explication ; choix « Décor » à l'import.
448. ✅ Collisions de l'araignée analysées (`packages/kompix-editor/test/_collisions-araignee.ts`, script ponctuel hors suite) : 22 réelles, le calcul tient compte des rotations.
449. ⏳ Sauvegarde de secours (§ K3.13) toujours KO, cause non trouvée : journal `secours.log` dans le stockage global de l'extension (`%APPDATA%/Code/User/globalStorage/<éditeur>.kompix-editor/`) — activation, ouverture (`backupId`), écriture et effacement du secours. À lire après le prochain essai de Frank.
450. ⏳ Nouvelles chaînes (Décor, Supprimer la pièce, dépôt, format non pris en charge) en ES/ZH avant publication (FR fait).
451. ℹ️ `npm test` : un échec hors lot — `led-strip.test.ts` attend 10 LED, `components/led-strip.kompix` modifié non enregistré (12 LED) dans l'arbre de Frank.

---

# v2026.10.0.73 (Kompix Editor) — Numéro de version seul dans l'en-tête (Frank, 06/12/2026)

441. ✅ Plus de mot « build » ni « construction » : l'en-tête affiche le numéro seul, `v2026.10.0.73` (`src/html.ts`) ; chaîne `build` retirée de `UI_STRINGS` et de `l10n/bundle.l10n.fr.json` (le point 440 tombe).
442. ✅ `test/html.test.ts` (2) mis à jour. Pas de `.vsix` (demande de Frank).

---

# v2026.10.0.72 (Kompix Editor) — En-tête « Kompix Editor » et numéro de version dans le panneau latéral (Frank, 06/12/2026)

436. ✅ En haut du panneau latéral de l'éditeur : « Kompix Editor », puis dessous `v2026.10.0 · construction 72` (`src/html.ts`, `media/viewer.css`).
437. ✅ Numéros injectés à la construction par esbuild (`build.mjs` lit `version` et le 4e segment de `buildNumber` du `package.json` racine → `__KOMPIX_VERSION__`, `__KOMPIX_BUILD__` dans l'hôte) ; « build » traduit « construction » (`UI_STRINGS`, `l10n/bundle.l10n.fr.json`).
438. ✅ Test `packages/kompix-editor/test/html.test.ts` (3) ; `npm test` : cœur 325/325, éditeur 306/307 (seul l'échec connu `led-strip.kompix`, point 29) ; typecheck, construction et banc visionneuse verts ; rendu vérifié en Chrome headless.
439. ℹ️ Affiché dans tous les modes (F5 et `.vsix` installé), comme les deux lignes de Kablix (décision du 19/09/2026).
440. ✅ ~~« build » en ES/ZH avant publication~~ : sans objet depuis v2026.10.0.73 (mot retiré).

---

# v2026.10.0.71 (Kompix Editor) — C6an : transistor PN2222A en 3D

426. ✅ Paquet `components/pn2222a.kompix` version `2026.12.0`, Béta, `kind` `transistor`, aucune propriété, libellés EN/FR « Transistor PN2222A (NPN) » ; 10 766 octets, 5 fichiers, 3 pattes, 4 pièces, boîte 5,53 × 3,8 × 17,7, aide en+fr. Fabriqué par `packages/kompix-core/scripts/convert-pn2222a.ts <racine Kablix> components` ; deux générations donnent les mêmes octets (md5 ab34ac19…).
427. ✅ Module partagé `packages/kompix-core/scripts/lib/to92.ts` : dessin TO-92 aux ids préfixés `to92-` (6 références internes réécrites, aucune orpheline), inscription `packageText` au coefficient 0,62 de Kablix (deux lignes, base et taille au centième de la capture), volume aux cotes réelles, contrôle des pattes `to92PinGaps` (E au bord gauche, B au milieu, C au bord droit du bout dessiné, refus au-delà d'1 px).
428. ✅ Pattes E/B/C à (10/20/30 ; 40), au bout des pattes dessinées : écarts E 0,003/0, B 0,003/0,149, C 0,003/0 px.
429. ✅ Modèle `bjt` dans `packages/kompix-core/src/sim.ts` : `bjtSim`, `bjtOn`, `bjtBaseAmps`, `bjtMaxCollector`, `bjtDrop`, entrée `bjt` de `SIM_MODELS` (symboles npn, pnp, darlington-npn, darlington-pnp) ; paquet : β 35, Vbe 0,7, Vce(sat) 0,2, vcemax 40, icmax 0,6, pmax 0,625.
430. ✅ Tests : `packages/kompix-core/test/sim-bjt.test.ts` (7), `packages/kompix-core/test/to92.test.ts` (5), `packages/kompix-editor/test/pn2222a.test.ts` (5).
431. ✅ Contre-épreuves, toutes rouges puis rétablies (paquet identique au même octet) : (a) plafond 0,1 A retiré, (b) polarité inversée, (c) Vbe 0,6, (d) Vce(sat) 0,3, (e) pattes B, E, C (le convertisseur refuse, le test est rouge), (f) coefficient 0,6, (g) préfixe retiré.
432. ✅ Documentation : `docs/bibliotheque.md` (ligne du tableau, paragraphe, fabrication), `docs/format-v2.md` (modèle `bjt`, boîtier partagé TO-92), `roadmap.md` (C6an, relevé des types sans paquet, suivant proposé), CHANGELOG (Nouveauté, Composants).
433. ℹ️ Le relevé de la consigne annonçait 5 références internes dans le dessin ; il y en a 6 (3 `xlink:href` + 3 `url(#…)`).
434. ℹ️ `packages/kompix-core/test/led-chain.test.ts` : `bjt` ajouté à la liste attendue des modèles de `SIM_MODELS`.
435. ℹ️ Autres paquets inchangés au même octet. `npm test` : cœur 325/325, éditeur 303/304 (seul l'échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts. Pas de `.vsix` (lot de nuit).

---

# v2026.10.0.70 (Kompix Editor) — Servo aligné sur la feuille Kablix (axe `inverse`, palonnier vers +Y)

409. ✅ Format des axes : champ facultatif `inverse: true` (direction retournée), préféré à `AxisDir` étendu à `'-z'` pour ne casser ni les `switch` ni la liste de l'inspecteur. Pris en compte dans `axisVector`, `coaxial`, `setAxis`, la cinématique (pivot, glissière, roue), la validation, `articulations()`. Absent = comportement inchangé. Documenté dans `docs/format-v2.md` (section « Axe nommé ») et `docs/cinematique.md`.
410. ✅ Paquet `servo` `2026.12.0` : `horn` inversé (angle croissant = sens horaire vu de dessus : 0° +Y, 90° +X, 180° −Y, comme `rotate(angle)` de la feuille de Kablix) et `palonnier-bras` dessiné vers +Y. Seul `servo.kompix` change parmi les neuf paquets regénérés. `docs/bibliotheque.md` à jour.
411. ✅ Inspecteur : directions `−x`, `−y`, `−z` dans la liste (écrites `dir` + `inverse`) ; la liste des axes et la cible de contrainte affichent `−z`.
412. ✅ Tests : pivot sur axe inversé (bout à +X à 90°, −Y à 180° ; sans `inverse`, −X à 90° comme avant), glissière inversée, `setAxis` avec `inverse`, regravure à l'identique d'un modèle avec et sans `inverse` (ordre des clés compris), `inverse` invalide refusé, paquet `servo` (version, axe, étendue du bras, pivot du bout à 0/90/180°).
413. ℹ️ Régressions relues : aucune valeur attendue à changer — `kinematics.test.ts` et `step.test.ts` fabriquent leurs propres axes / maillages de servo, sans lire `servo.kompix` ; `meca.test.ts` (direction `z` de `horn`) reste vrai ; le banc lit les neuf paquets sans en vérifier le palonnier ; `Recette mécatronique.md` (partie K) ne cite pas le palonnier ; pas de démonstrateur servo dans Kompix Editor.
414. ℹ️ `npm test` : seul l'échec connu `led-strip.kompix` (point 29) reste rouge. Typecheck, construction et banc de la visionneuse (`npm run bench`) verts. Kablix non touché (recopie listée en tête).

---

# v2026.10.0.69 (Kompix Editor) — Retours de recette (étapes réécrites, association Windows)

402. ✅ `Recette mécatronique.md` (partie K) § K1.3 réécrite (quoi regarder sur `led-strip.kompix` : Propriétés, Dessin, volume) ; § K1.1, 1.2, 1.4 précisées « dans l'explorateur de VS Code » et passées ✅ (constats de Frank) ; § K7.10 réécrite (ouvrir `testkablix/led-strip-pico.projix` dans Kablix, 30 LED WS2812, comparer spirale et pattes GND/5V/DIN ; puis APA102) ; § K9.1 et 9.2 réécrites avec des fichiers fournis.
403. ✅ Dossier versionné `recette/` : `forme-en-panne.kompix` (ruban de LED + propriété « Panne » : Aucune / Boucle sans fin / Erreur) et `volume-invalide.model3d.json` (JSON valide, `"ep": "trois"`), fabriqués par `node packages/kompix-core/scripts/build-recette.ts` (jamais à la main). § K9.2 : le « Fichier illisible » de Frank venait d'un JSON invalide, message juste pour ce cas — dit dans l'étape.
404. ✅ Test `test/recette.test.ts` : boucle coupée par le délai, erreur rangée, propriétés encore réglables, retour à « Aucune » ; « Volume 3D invalide » avec le chemin exact. Contre-épreuve : sans les fichiers de `recette/` (ou avec un `ep` numérique), le test est rouge — c'est leur contrat.
405. ✅ Association `.kompix` dans l'Explorateur Windows (§ K1.1/1.2, point 26) : mécanisme de Kablix repris tel quel (`src/associate.ts`, `outils/associer-kompix-windows.ps1`, icône `media/kompix-editor.ico` copiée de la racine) — HKCU seulement, sans droits administrateur, réversible (`-Remove`), et JAMAIS sans accord : proposition unique à la première activation, ou commande « Kompix: Associer les fichiers .kompix à VS Code ». Rien n'a été écrit dans le registre pendant ce lot (script seulement analysé par PowerShell, 0 erreur). Nouvelle étape `Recette mécatronique.md` (partie K) § K1.8.
406. ⏳ Association : `.model3d.json` ne peut pas s'associer (Windows ne voit que `.json`) ; pas de rafraîchissement automatique de l'icône copiée (Kablix a `refreshProjixIcon`) — à ajouter si Frank change l'icône.
407. ⏳ Chaînes de l'association (« Associate .kompix files… », « Not now »…) et propriété « Panne » du paquet de recette en ES/ZH avant publication (base anglaise et FR faites).
408. ℹ️ `npm test` : seul l'échec connu `led-strip.kompix` (point 29) reste rouge. `npm run typecheck` et `npm run build` verts. Visionneuse non touchée : pas de banc.

---

# v2026.10.0.68 (Kompix Editor) — Retours de recette (billes d'axe)

398. ✅ Billes rouges d'axe (demande de Frank, tête de `todo.md`) : trois pointillés X rouge, Y vert, Z bleu (couleurs du cube de navigation, `AXIS_LINE_COLORS`) passent par le centre de chaque bille ; ils couvrent la pièce dont la boîte contient la bille (à défaut tout l'exemplaire d'ensemble), plus une marge de max(3 mm, 8 %) de chaque côté (`axisSegments` dans `scene.ts`). Pointillés enfants de la bille : ils la suivent quand la poignée la déplace. Bille en `MeshPhongMaterial` (reflet spéculaire blanc, brillance 90, légère émission pour rester lisible à l'ombre), 24 × 18 facettes.
399. ✅ Défaut trouvé en passant : la bille (`depthTest: false`, passe opaque) était peinte AVANT les pièces translucides, qui la recouvraient. Passée en `transparent: true` (opacité 1) : rangée dans la passe transparente, triée par `renderOrder`, elle reste au premier plan.
400. ✅ Test `test/axis-lines.test.ts` (segments, repli sur l'ensemble, 3 pointillés par bille de l'araignée) et banc visionneuse (3 pointillés par bille, pixels rouge/vert/bleu, bille visible et reflet mesurés autour du centre projeté ; capture `node_modules/.cache-bench/bille.png`). Contre-épreuve : `git stash` de `scene.ts` → test rouge, banc 4 rouges (0 px de bille : le défaut 399 est confirmé).
401. ℹ️ `npm test` : seul l'échec connu `led-strip.kompix` (point 29) reste rouge. `npm run bench` vert.

---

# v2026.10.0.67 (Kompix Editor) — Retours de recette (cible de contrainte, sauvegarde de secours, deux onglets)

390. ✅ Cible de contrainte « figée » (Recette mécatronique.md (partie K) § K4.5, § K4.6) : la liste « Cible » n'avait pas d'entrée vide (impossible de revenir à « aucune cible ») et gardait la valeur de la pièce précédente quand on en choisissait une autre. Correction dans `main.ts` (`fillTargets`) : « — » en tête, boutons grisés tant qu'aucune cible ; la cible n'est gardée que pour la même pièce (écho de l'hôte), remise à « — » sinon. La liste elle-même répondait bien à la souris (vérifié au banc).
391. ✅ Banc visionneuse : cible choisie à la VRAIE souris (`Input.dispatchMouseEvent` sur la liste, puis flèches et Entrée en `Input.dispatchKeyEvent`) — « — » au départ, Plaquer, écho de l'hôte, autre cible, retour à la première, retour à « — », autre pièce = liste rafraîchie. Contre-épreuve : `git stash` du correctif → 4 rouges.
392. ✅ Sauvegarde de secours (§ K3.13) — cause principale : **VS Code ne garde aucune sauvegarde de secours pour une fenêtre de développement d'extension (F5)** ; `doOpenInBrowserWindow` (mainImpl.js) n'appelle `registerFolderBackup` que sans `extensionDevelopmentPath`. Le test ne peut réussir qu'avec l'extension INSTALLÉE (`.vsix`), étape de Recette mécatronique.md (partie K) précisée. Défaut réel trouvé à côté : un document relu depuis la sauvegarde se croyait non modifié (le surveillant du disque pouvait écraser les modifications retrouvées). Correction : `PoseDocument.markRestored()`, appelé par `openCustomDocument` quand `backupId` est fourni ; enregistrer ou rétablir le remet à zéro.
393. ✅ Test `document.test.ts` : modification → octets de sauvegarde → réouverture (`.kompix` et `.model3d.json`), modification retrouvée, document modifié, puis enregistré / rétabli = propre. Contre-épreuve : `git stash` → rouge.
394. ✅ Même fichier dans deux onglets (§ K3.14) : vérifié par script, pas de défaut — l'hôte diffuse le modèle à tous les panneaux (`broadcast`), chacun garde sa pièce choisie, sa cible et ses poignées. Ajout au banc : modèle changé par « l'autre onglet » reçu, sélection gardée, pièce reposée.
395. ✅ Recette mécatronique.md (partie K) : § K3.13, § K3.14, § K4.5, § K4.6 repassés ⬜ « Corrigé en v2026.10.0.67 — à revérifier » ; § K3.13 précisé (extension installée, pas F5).
396. ℹ️ `npm test` : seul l'échec connu `led-strip.kompix` (point 29) reste rouge. `npm run bench` vert.
397. ⏳ Contraintes : la cible reste limitée aux pièces et pastilles du MÊME ensemble (`ConstraintTarget` de kompix-core) ; viser une pièce d'un autre ensemble = à demander par Frank.

---

# v2026.10.0.66 (Kompix Editor) — Retours de recette (propriété conditionnelle, ligne Simulation, note d'éclaté)

384. ✅ « Ordre des couleurs » toujours visible (Recette mécatronique.md (partie K) § K7.1) : `showIf` était bien appliqué (attribut `hidden` posé), mais `.param { display: flex }` l'emportait sur la règle `[hidden]` du navigateur. Correction dans `viewer.css` : `[hidden] { display: none !important; }`, valable pour toute la page. Défaut de l'éditeur, pas du paquet : `led-strip.kompix` non touché.
385. ✅ Ligne « Simulation » coupée (§ K7.7, § K7.8) : `.inspector__info` passe à la ligne (`white-space: normal`, `overflow-wrap: anywhere`) au lieu de couper en « … » ; texte complet en bulle (`title`) sur la ligne Simulation, la légende du dessin et le rôle de la pièce.
386. ✅ Note « Poignées cachées en vue éclatée. » invisible (§ K3.8) : la note était placée avant la vue dans la page et passait SOUS le canevas, et ne s'affichait qu'avec une pièce choisie. Correction : `z-index: 2` sur `.hint`, note affichée dès l'éclaté dans un document modifiable.
387. ✅ Banc visionneuse : lignes de propriétés comptées à l'affichage réel (`getComputedStyle`), « Ordre des couleurs » du VRAI ruban invisible hors WS2801, ligne Simulation entière (`scrollWidth ≤ clientWidth`) avec sa bulle, note d'éclaté au premier plan (`elementFromPoint`). Contre-épreuve : `git stash` du correctif → 4 rouges.
388. ✅ Recette mécatronique.md (partie K) : § K3.8, § K7.1, § K7.7, § K7.8 repassés ⬜ « Corrigé en v2026.10.0.66 — à revérifier ».
389. ℹ️ `npm test` : seul l'échec connu `led-strip.kompix` (point 29) reste rouge.

---

# v2026.10.0.65 (Kompix Editor) — Retours de recette (import de maillage)

380. ✅ Import de maillage cassé (Recette mécatronique.md (partie K) § K6.1 et § K5.5, « Cannot read properties of undefined (reading 'slice') ») : `vscode.workspace.fs.readFile` rend un `Buffer` de Node ; VS Code sérialise les messages de webview par `JSON.stringify`, qui appelle `Buffer.prototype.toJSON` avant son remplaçant des tampons, donc la webview recevait `{ type: 'Buffer', data: [...] }` sans `.buffer`. Correction : `postable()` (vue `Uint8Array` simple, sans copie) et `meshFileMessage()` dans `protocol.ts`, appliqués au message `meshFile` et aux maillages du message `load` (fichiers lus à côté d'un `.model3d.json`, pièces ajoutées).
381. ✅ Test `test/mesh-import-message.test.ts` : transport de VS Code reproduit (sérialisation de `extHostWebview.ts` + désérialisation webview), STL binaire, STL texte et GLB lus en `Buffer` → pièce mesurée ; le défaut d'origine est reproduit (« reading 'slice' »). Contre-épreuves : `meshFileMessage` sans `postable` → 3 rouges ; `git stash` du correctif → rouge.
382. ✅ Recette mécatronique.md (partie K) : § K5.5 et § K6.1 repassés ⬜ « Corrigé en v2026.10.0.65 — à revérifier » ; le reste de la section 6 redevient testable.
383. ℹ️ Le chemin réel dans VS Code reste à revérifier à la main par Frank (F5) : le transport est imité, pas exécuté.

---

# v2026.10.0.64 (Kompix Editor) — nom du .vsix avec version et construction

378. ✅ `npm run package` : `packages/kompix-editor/scripts/package.mjs` lit `buildNumber` du package.json racine et dépose `kompix-editor-<version>.<construction>.vsix` (ex. `kompix-editor-2026.10.0.64.vsix`) à la racine de kompix_editor. README mis à jour.
379. ℹ️ CHANGELOG non touché : rien ne change pour l'utilisateur.

---

# v2026.10.0.63 (Kompix Editor) — cube de navigation façon FreeCAD (retouches de Frank)

1. ✅ Libellés : « Roll … » → `Rotate counterclockwise` / `Rotate clockwise` (`DEFAULT_LABELS`, `main.ts`, `protocol.ts`) ; FR « Tourner dans le sens antihoraire / horaire ».
2. ✅ Menu du coin supprimé : bouton cible `data-navcube="fit"` (titre `fitAll`, « Recadrer ») au coin bas droit, qui appelle le recadrage de l'hôte. Libellés `menu`, `orthographic`, `perspective` retirés (`NavCubeLabels`, `main.ts`, `protocol.ts`, l10n FR).
3. ✅ `projection()` / `setProjection()` gardés dans l'API du cube (plus aucun bouton ne les appelle ; le banc s'en sert).
4. ✅ Géométrie d'après NaviCube.cpp de FreeCAD 1.0, code three réécrit : `cellPolygon` (octogone / bande / hexagone, sommets à 1 − 2c et 1 − 4c, `CHAMFER` 0,12), couleurs à plat `NAVCUBE_COLORS` (E2E8EF à 75 %, survol AAE2FF, noir), opacité 50 % hors survol, caméra `CUBE_CAMERA` (5,1 ; ±2,1 ; angle 2·atan(1,1·tan 22,5°)), libellés Arial à taille rapprochée (plus petite + 30 % de l'écart, × 0,9), trièdre depuis (−1,1 ; −1,1 ; −1,1).
5. ✅ Flèches et bouton aux tracés de FreeCAD (`buttonShape`, SVG 200 × 200) : flèches courbes en haut, l'antihoraire pointe à gauche, l'horaire à droite ; pas de 90°.
6. ✅ Cube plus grand : bloc `CUBE_SIZE` = 132 px (`CubeSize` de FreeCAD), cube et boutons dans le même carré (avant : cube de 80 px plus flèches autour).
7. ✅ API inchangée : 26 zones, `Cell`, `cellPose`, `locate`, survol, `data-navcube` (`cube`, `up`, `down`, `left`, `right`, `rollLeft`, `rollRight`, `fit`) ; `navcube.ts` n'importe que three.
8. ✅ Tests `navcube.test.ts` : 18 (8 nouveaux — valeurs FreeCAD, polygones plans et directs, surface fermée et Euler, flèches droites et courbes, bouton cible, libellés, pas de 90°).
9. ✅ Banc à vraie souris (section 17) : bloc 132 px, plus de menu, boutons attendus, opacité, face / arête / coin, quatre flèches droites, deux flèches courbes (sens vérifié), projection par l'API, bouton cible → vue d'ensemble ; tout vert.
10. ✅ Contre-épreuve (`git stash push -- navcube.ts`) : `navcube.test.ts` échoue à l'import (`CHAMFER` absent) ; le banc échoue (bloc 120 × 124, menu présent, boutons, « Roll », tracés absents).
11. ✅ Capture `docs/img/navcube-freecad.png` (Chrome headless, coin survolé), citée dans le README du paquet.
12. ✅ README du paquet (section du cube), CHANGELOG (Modification > Visionneuse 3D), buildNumber 2026.10.0.63.
13. ℹ️ Copie de travail en CRLF par `core.autocrlf`, dépôt en LF.

---

# v2026.10.0.62 (Kompix Editor) — C6am : condensateur en 3D

1. ✅ Kablix relu (rien modifié) : `capacitor-element.mts` (`SKINS` np / p / chem : cadres 30 × 50 et 30 × 70, `pinInfo` `1`/`2`, `formatFarads`, `fitValue`), `diagram/catalog.mts` l.890-908 (une entrée de palette, `condo-p-1`/`condo-p-2` en `variant: true`) et `capacitorDefOf` l.1910, `diagram/model.mts` (`capacitorNodes`, `capacitorFarads` : RC exact, Thévenin, plancher 1 Ω, MCU 25 Ω, pull 65 kΩ, hystérésis 0,6/0,3, claquage verrouillé), aides FR/EN.
2. ✅ Sources `components/source/condo-np/` : `condo-np.svg`, `condo-p-1.svg`, `condo-p-2.svg` (dessins de Kablix), `pins.json` (par habillage), `condo-np-interne.svg`, `condo-p-interne.svg` (gardés, non portés), `shape-logic.mjs` → `shape.mjs` généré ; capture `components/source/condo-np-capture.json` (48 cas : trois habillages × valeurs témoins).
3. ✅ Modèle NEUF `capacitor` dans `packages/kompix-core/src/sim.ts` (`ResolvedCapacitor`, `CAPACITOR_DEFAULTS`, `capacitorSim`, `capacitorTau`, `capacitorStep`, `capacitorHot`, `capacitorLogic`, `capacitorBroken`, `capacitorThevenin`, entrée de `SIM_MODELS` avec `ctype` en choix np / p / chem) ; `capacitor` ajouté à la liste de `led-chain.test.ts`.
4. ✅ Test `packages/kompix-core/test/sim-capacitor.test.ts` (7) : replis, polarité et noms − / +, τ avec plancher, pas exact, Thévenin, armature / hystérésis / claquage, manifeste.
5. ✅ `packages/kompix-core/scripts/convert-condo-np.ts` → `components/condo-np.kompix` (23 311 octets, 5 fichiers, version `2026.12.0`, Béta, `kind` `capacitor`, propriétés `ctype` / `value` / `vmax`, `sim` `{ model: 'capacitor', value, vmax, ctype }`, aide FR/EN avec image). Refait deux fois : mêmes octets (md5 `3d6bbffb…`) ; les 22 autres paquets inchangés au même octet.
6. ✅ Dessins : sept ids communs aux trois dessins (`ntc-linearGradient594-5` et ses arrêts) → chaque dessin préfixé (`condo-np-`, `condo-p-1-`, `condo-p-2-`), références comprises ; `xlink:href` → `href` ; aucun id commun entre dessins, aucune référence orpheline (contrôlé par le script et le test).
7. ✅ Pattes : `1`/`2` dans les trois habillages, (10 ; 40)/(20 ; 40) en film, (10 ; 60)/(20 ; 60) sinon ; écart au bout des pattes dessinées 0,001 / 0.
8. ✅ Volumes : film 3 pièces (4,3 × 2,5 × 10,4), tantale 12 pièces (goutte en dix tranches, 5,7 × 3,5 × 15,7), chimique 5 pièces (corps, bande et couvercle en habillage, 5,05 × 5 × 17,6) ; aucune collision.
9. ✅ Tests `packages/kompix-editor/test/condo-np.test.ts` (6) : pattes = `pinInfo` au bout des pattes dessinées, dessin élément par élément = capture pour les 48 cas, ids préfixés et uniques entre dessins, références résolues, inscription (texte exact, taille à 0,011 près, 47 exactes), volume (corps, pattes sous les pastilles, aucune collision, bande côté −), manifeste v2 / Béta / propriétés / FR / `resolveSim`, `PoseDocument` film → tantale → chimique sans perte de pattes.
10. ✅ Contre-épreuves, chacune rouge puis rétablie (md5 de `sim.ts`, du script, du paquet et de `shape.mjs` identiques, tests verts après) : (a) plancher 1 Ω → 0 → `sim-capacitor` rouge (τ) ; (b) Euler au lieu de l'exponentielle → rouge (pas exact) ; (c) seuils d'hystérésis inversés, puis égaux → rouge les deux fois ; (d) claquage `>=` → rouge ; (e) `pinY` tantale 40 → le convertisseur refuse (`pins.json p: differs from pinInfo`), et le paquet muté directement → `condo-np.test` rouge (2 tests) ; (f) préfixe d'ids retiré sur le dessin tantale → le convertisseur PASSE (aucun id commun restant) mais `condo-np.test` rouge (ids préfixés).
11. ✅ Doc : `docs/bibliotheque.md` (ligne du tableau + paragraphe), `docs/format-v2.md` (modèle `capacitor`), `roadmap.md` (C6am, relevé, suivant `pn2222a`), CHANGELOG (thème Composants).
12. ℹ️ `kind` `capacitor` (repère C dans Kablix) ; pas de champ `category` ni de `pinRoles` dans le paquet.
13. ✅ `buildNumber` 2026.10.0.62. Pas de `.vsix` (consigne de nuit).

---

# v2026.10.0.61 (Kompix Editor) — C6al : thermistance CTP en 3D

1. ✅ Kablix relu (rien modifié) : `ptc-element.mts` (85 lignes, jumeau de la CTN : cadre 40 × 80, pattes `1` (10 ; 70) et `2` (30 ; 70), curseur assaini −55/125), `diagram/model.mts` (loi = dernière branche de `variableResistorOhms` l.1067-1069, `VARIABLE_RESISTOR_INPUT.ptc` l.1007, hors `PHOTO_DEVICE_TYPES` l.1016), catalogue l.960-969, `i18n.mts` l.546-554, aucune entrée dans `refnames.mts`, `internal-wiring.mts` l.31/320, aides FR/EN, banc `rv-pico`. Aucun code de fusible réarmable ni d'auto-échauffement. `svg retouche/PTC.edit.svg` introuvable.
2. ✅ Capture `components/source/ptc-capture.json` (`tools/capture-kablix.mjs`, sans rien y ajouter) ; sources `components/source/ptc/` : `ptc.svg` (`<svg>` imbriqué), `pins.json`, `ptc-interne.svg`.
3. ✅ Modèle NEUF `ptc` dans `packages/kompix-core/src/sim.ts` (`ResolvedPtc` avec `resettableFuse: false`, `PTC_DEFAULTS`, `ptcOhms`, `ptcSliderRange`, `ptcSim`, `ptcDividerLevel`, entrée de `SIM_MODELS` avec `tc` positif) : R = max(1, R25 · (1 + tc/100 · (t − 25))), replis 2000 / 0,79, tc ≤ 0 → repli, 1 Ω sous −101,58 °C, aucune borne haute, curseur de la CTN.
4. ✅ Test `packages/kompix-core/test/sim-ptc.test.ts` (7) : valeurs de la consigne (2000, 1605, 2395, 2869, 3185, 736, 3580, 17 405, 9,2, 1), zéro de la droite, replis, curseur, pont `rv-pico` (0,5 / 0,41076), manifeste. `ptc` ajouté à la liste des modèles de `led-chain.test.ts`.
5. ✅ `packages/kompix-core/scripts/convert-ptc.ts` → `components/ptc.kompix` (25 919 octets, version `2026.12.0`, Béta, `kind` `resistor`, quatre propriétés `r25`/`tc`/`tmin`/`tmax`, `control` slider `minParam` `tmin` / `maxParam` `tmax`, `sim` `{ model: 'ptc', r25, tc, tmin, tmax }`, aide FR/EN avec image). Inventaire contrôlé (g 3, path 415, dégradés linéaires 418, radiaux 2, stop 39, 880 ids, 413 `xlink:href`, 415 `url(#`). Refait deux fois : mêmes octets (md5 `35e6883a…`).
6. ✅ Dessin : `<svg>` imbriqué gardé tel quel, sans allègement ; 413 `xlink:href` → `href` ; ids de Kablix gardés (déjà `ptc-`), dont `ptc-ntcGradient` ; 828 références, aucune orpheline ; texte « PTC » et sa transformation `scale(0.99333156,1.0067132)` gardés.
7. ✅ Pattes : aucune pastille ; `1` à −0,012 du milieu du bout `ptc-path1447-5`, `2` à +0,002 du milieu de `ptc-path1447`, au bas exact.
8. ✅ Volume : celui de la CTN pièce pour pièce (9 pièces, boîte 5,48 × 2,5 × 10,5), perle `#b45c32ff`.
9. ✅ Tests `packages/kompix-editor/test/ptc.test.ts` (5) : pattes, dessin élément par élément (879 = capture), volume identique à la CTN hors teinte, manifeste, `PoseDocument`.
10. ✅ Contre-épreuves, chacune rouge puis verte (md5 du paquet rétabli) : (a) repli tc 0,5 → `sim-ptc` 2 échecs, `ptc.test` 1 ; (b) borne basse 1 Ω retirée → 1 et 1 ; (c) tc négatif accepté → 1 et 1 ; (d) pattes 1/2 permutées dans le paquet → `ptc.test` 2 ; (e) un dégradé hérité rendu orphelin → 1.
11. ✅ 21 paquets voisins reconstruits dans le scratchpad : tous identiques au même octet ; fichiers enregistrés inchangés.
12. ✅ Doc : `docs/bibliotheque.md` (ligne du tableau + paragraphe), `docs/format-v2.md` (modèle `ptc`), `roadmap.md` (C6al, relevé, suivant `condo-np`), CHANGELOG (thème Composants).
13. ℹ️ Repère R et catégorie Discretes dans Kablix (`kind` `resistor`) ; pas de champ `category` ni de `pinRoles` dans le paquet.
14. ✅ `buildNumber` 2026.10.0.61. Pas de `.vsix` (consigne de nuit).

---

# v2026.10.0.60 (Kompix Editor) — C6ak : thermistance CTN en 3D

1. ✅ Kablix relu (rien modifié) : `ntc-element.mts` (cadre 40 × 80, pattes `1` (10 ; 70) et `2` (30 ; 70), bornes du curseur assainies, −55/125), `diagram/model.mts` l.1005-1069 (loi `variableResistorOhms`, hors `PHOTO_DEVICE_TYPES`, `resistorPowers` exclut les résistances variables), catalogue l.950-959, `i18n.mts` l.545-553, aucune entrée dans `refnames.mts`, aides FR/EN, banc `rv-pico`.
2. ✅ Capture `components/source/ntc-capture.json` (`tools/capture-kablix.mjs`, boîtes du bout des pattes, des pattes, de la perle et du texte) ; sources `components/source/ntc/` : `ntc.svg` (`<svg>` imbriqué, 222 188 o), `pins.json`, `ntc-interne.svg`.
3. ✅ Modèle NEUF `ntc` dans `packages/kompix-core/src/sim.ts` (`ResolvedNtc`, `NTC_DEFAULTS`, `ntcOhms`, `ntcSliderRange`, `ntcSim`, `ntcDividerLevel`, entrée de `SIM_MODELS`) : loi de Kablix telle quelle, replis 10 000 / 3950, température illisible → 25, 1 Ω borne basse, aucune borne haute, curseur min = min(tmin, max − 1). `types.ts` : `minParam?` dans `KompixControl`.
4. ✅ Test `packages/kompix-core/test/sim-ntc.test.ts` (6) : valeurs de la consigne de 25 à 1000 °C, zéro absolu, replis, bornes du curseur (tmin 50 / tmax 20 → 19-20), pont `rv-pico`, manifeste. `ntc` ajouté à la liste des modèles de `led-chain.test.ts`.
5. ✅ `packages/kompix-core/scripts/convert-ntc.ts` → `components/ntc.kompix` (25 055 octets, version `2026.12.0`, Béta, `kind` `resistor`, quatre propriétés, `control` slider `minParam` `tmin` / `maxParam` `tmax`, `sim` `{ model: 'ntc', r25, beta, tmin, tmax }`, aide FR/EN avec image). Dessin contrôlé par chaînes exactes et inventaire (882 éléments, 414 `xlink:href`, 416 `url(#`, 883 ids). Refait deux fois : mêmes octets (md5 `e43b235f…`).
6. ✅ Dessin : `<svg>` imbriqué gardé tel quel, sans allègement ; 414 `xlink:href` → `href`, `xmlns:xlink` retiré avec le `<svg>` imbriqué ; ids de Kablix gardés (déjà `ntc-`) ; 830 références, aucune orpheline ; texte « NTC » gardé (style calculé = attributs, aucun report).
7. ✅ Pattes : aucune pastille ; `1` à −0,012 du milieu du bout `ntc-path1447-5`, `2` à +0,002 du milieu de `ntc-path1447`, au bas exact (écart vertical 0).
8. ✅ Volume : `perle-1` à `perle-7` (ovoïde Ø 2,5 × 3,5 de 1 à 4,5, `#3f8f40ff`), `patte-1` / `patte-2` 0,4 de la perle (±0,4) aux broches (±2,54) jusqu'à −6 (`#c4c4c4ff`, alu) ; 9 pièces, boîte 5,48 × 2,5 × 10,5 ; aucune collision, aucun axe.
9. ✅ Tests `packages/kompix-editor/test/ntc.test.ts` (5) : pattes (pinInfo, bout des pattes), dessin élément par élément (882), volume, manifeste (Béta, propriétés, curseur, aide, FR, simulation), `PoseDocument`.
10. ✅ Contre-épreuves, chacune rouge puis verte (md5 de `sim.ts` et du paquet rétablis) : (a) repli beta 3380 → `sim-ntc` 1 échec, `ntc.test` 1 ; (b) borne basse 1 Ω retirée → 1 et 1 ; (c) température de repli 20 °C → 2 et 1 ; (d) pattes 1/2 permutées dans le paquet → `ntc.test` 3 échecs ; (e) un dégradé hérité rendu orphelin dans le paquet → 1 échec.
11. ✅ md5 avant/après identiques pour les 20 paquets voisins (ldr, phototransistor, photodiode, ntc-temp, photoresistor, diode, ventilo, joystick, dip-switch, slide-switch, button, button-6mm, buzzer, rgb-led, led, relais, resistor, pot, slide-pot, pot-rot2).
12. ✅ Doc : `docs/bibliotheque.md` (ligne du tableau + paragraphe), `docs/format-v2.md` (modèle `ntc`, champ `minParam`), `roadmap.md` (C6ak, relevé, suivant `ptc`, mise en commun en ℹ️), CHANGELOG (thème Composants).
13. ℹ️ Pont `rv-pico` à 80 °C : la loi donne 0,887294 ; la consigne citait 0,88732 pour Kablix (écart au 5e chiffre) → test à 4 décimales (0,8873).
14. ℹ️ Repère R et catégorie Discretes dans Kablix (`kind` `resistor`, aucune entrée dans `refnames.mts`) ; pas de champ `category` ni de `pinRoles` dans le paquet.
15. ℹ️ Volume : la perle en pavé du module `ntc-temp` (C6o) n'est pas réemployée ; perle ovoïde propre.
16. ✅ `buildNumber` 2026.10.0.60. typecheck et construction verts ; `npm test` : kompix-core 295/295, kompix-editor 267/268 (seul échec : `led-strip.kompix`, connu, point 29). Pas de `.vsix` (consigne de nuit).

---

# v2026.10.0.59 (Kompix Editor) — Cube de navigation de la vue 3D

1. ✅ `packages/kompix-editor/src/webview/navcube.ts` : module autonome (n'importe que three), recopié tel quel par Kablix. Calcul pur (poses des 26 zones, flèches, interpolation sphérique, bascule ortho/perspective, `setOrbitUp`) testable sous Node, puis `createNavCube(options)` pour l'affichage.
2. ✅ Affichage : canevas WebGL à part, en haut à droite (80 px de cube, flèches et menu autour, 120 px en tout) ; ses événements n'atteignent pas OrbitControls. 26 boîtes (faces, arêtes, coins) éclairées au survol, libellés traduits orientés comme la vue, trièdre X/Y/Z. Couleurs tirées des variables `--vscode-*`, suivies au changement de thème. Styles posés en JS (CSP de la page).
3. ✅ Pôles : vue HAUT avec AVANT en bas (haut d'écran +Y), BAS avec AVANT en haut. `camera.up` reste Z ; la caméra est décalée de 1e-4 rad vers le haut voulu (OrbitControls borne l'angle polaire à 1e-6) : aucun saut au premier glisser (banc : 6,2° pour un glisser de 10 px, soit la rotation demandée).
4. ✅ Roulis : `camera.up` devient le haut de l'écran et l'orbite le suit. OrbitControls ne relit PAS `object.up` à chaque `update()` pour l'axe d'orbite : `_quat` n'est calculé qu'au constructeur (three 0.186.1) ; `lookAt` et le panoramique, eux, le relisent. `setOrbitUp` recalcule `_quat`/`_quatInverse` (champs internes : à revoir à chaque montée de three). Clic sur le cube ou vue d'ensemble → Z de nouveau en haut.
5. ✅ Orthographique : caméra créée par le cube, cadre = taille apparente de la perspective au point visé ; `controls.object`, `gizmo.camera`, lancer de rayon de la sélection et rendu suivent par `onCamera` ; `resize()` règle l'aspect des deux caméras, `fit()` recadre l'orthographique (zoom 1) ; molette = `camera.zoom` (OrbitControls). `drawKablix()` n'utilise pas la caméra. Retour en perspective : distance recalculée, zoom compris.
6. ✅ `main.ts` : `persp` + caméra active `camera`, cube branché, libellés via `t()` (15 chaînes EN dans `UI_STRINGS`, FR dans `l10n/bundle.l10n.fr.json`), cube caché en vue Kablix, `window.kompixViewer.camera` devenu accesseur, `navcube` exposé.
7. ✅ Tests Node `test/navcube.test.ts` : 10 tests verts (26 zones et pôles, flèches 90° et ×4, roulis, quaternion, placement, tenue au `update()` d'OrbitControls avec glisser sans saut, interpolation, bascule ortho/perspective).
8. ✅ Banc point 17 (joué avant le 15) : HAUT → −Z (écart 0,006°, tolérance 0,5°), coin → isométrique, arête → 45°, flèche droite 90°, flèche courbe roulis 90°, pas de saut après vue de dessus et après roulis, menu ortho (poignées, orbite, molette) / perspective (taille conservée) / vue d'ensemble, glisser sur le cube sans effet, clic dans la scène qui sélectionne. Banc : 157 contrôles verts.
9. ✅ Contre-épreuve : `git stash push -m navcube-contre-epreuve -- main.ts` (branchement retiré, limité à ce fichier pour ne pas emporter les fichiers déjà modifiés) → banc rouge (2 échecs : cube absent, exception qui arrête le point 17) ; `git stash apply <sha>`, entrée supprimée par son nom → banc vert.
10. ✅ Doc FR : section « Cube de navigation » du README de l'extension, une ligne par geste. `roadmap.md` ne cite pas le sujet : inchangé.
11. ℹ️ CHANGELOG : entrée mise sous le thème existant **Visionneuse 3D** (la consigne proposait « Vue 3D », absent).
12. ℹ️ API : `camera` (perspective d'origine) + rappel `onCamera` au lieu d'un `getCamera`, la caméra active étant aussi lisible par `navcube.camera()`.
13. ℹ️ Tests : kompix-core 289/289, kompix-editor 262/263 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.

---

# v2026.10.0.58 (Kompix Editor) — C6aj : photorésistance en 3D

1. ✅ Sources : capture de `<kablix-ldr>` dans Kablix-mecatronique → `components/source/ldr-capture.json` (boîtes rendues de `ldr-rect24`, `ldr-path29`, `ldr-path29-1`, `ldr-path4`, `ldr-path4-6`, `ldr-circle40`, `ldr-circle40-2-4`) ; `components/source/ldr/` : `ldr.svg` (`<svg>` imbriqué capturé tel quel), `pins.json` (`pinInfo` : `1` (10 ; 30) puis `2` (90 ; 30)), `ldr-interne.svg` (gardé, non porté). `tools/capture-kablix.mjs` inchangé.
2. ✅ kompix-core : NOUVEAU modèle `ldr` dans `sim.ts` (`ResolvedLdr`, `ldrSim`, `ldrOhms`, `ldrDividerLevel`, `LDR_DEFAULTS`) — R = clamp(RL0 · (L0/lux)^γ, 1, 1e7), replis 100 000 / 10 / 0,8, ancien format `r1lx` (L0 1 lx, γ 0,7), non polarisé, aucun contrôle de montage ; `sim-ldr.test.ts` (6 tests) ; liste `SIM_MODELS` de `led-chain.test.ts` complétée.
3. ✅ `packages/kompix-core/scripts/convert-ldr.ts` → `components/ldr.kompix` (14 225 octets, 7 fichiers), Béta juste après le type, version `2026.12.0`, trois propriétés (`l0`, `rl0`, `gamma`, bornes du catalogue de Kablix), `attrs` (`lux` 500 compris), curseur `control` fixe 0-1000 lx, libellés EN/FR, `kind` `resistor`, `sim` `ldr`, aide FR/EN avec image et courbe R(L) de chaque langue. Deux fabrications : mêmes octets (md5 09917677…).
4. ✅ Dessin : 140 éléments identiques à la capture ; 22 dégradés et 141 ids de Kablix gardés ; 6 `xlink:href` → `href`, `xmlns:xlink` disparu avec le `<svg>` imbriqué ; 15 références, aucune orpheline ; 17 `clipPath` inutilisés gardés ; aucun `#ff0000`, aucun commentaire. Cadre 100 × 60.
5. ✅ Pattes : aucune pastille ; `1` à +0,542 du bout gauche du fil `ldr-rect24`, `2` à −0,512 de son bout droit, sur l'axe (écart vertical 0).
6. ✅ Volume : `corps` (disque Ø 5 × 2), `piste-1` à `piste-9` (serpentin de CdS en habillage), `patte-1` et `patte-2` en Z ; 12 pièces, boîte 20,82 × 5 × 8,05 ; aucune collision.
7. ✅ Tests éditeur `ldr.test.ts` (5) : pattes = `pinInfo` dans l'ordre et au bout du fil ; dessin = capture, aucun xlink ni orphelin ; volume sans collision ; manifeste valide, Béta, bornes, curseur, aide et libellés FR, `ldr` (4 373,4 Ω au repos, replis, plafond et plancher, pont 50 kΩ 92,0 %) ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves, chacune rouge puis verte une fois rétablie : (a) repli γ 0,7 en format courant dans `sim.ts` → rouge « replis 100 000 Ω / 10 lx / 0,8 » ; (b) plafond 1e7 retiré → rouge « quasi-obscurité plafonnée à 10 MΩ » (3,98e10) ; (c) pattes 1 et 2 permutées en position dans le paquet → rouge « 1 » ; (d) id `ldr-lead` renommé (dégradé hérité orphelin) → rouge « aucune référence orpheline ». Rétabli : `sim.ts` intact, paquet identique (md5 09917677…).
9. ✅ Non-régression : `phototransistor`, `photodiode`, `photoresistor`, `diode`, `ventilo`, `joystick`, `dip-switch`, `slide-switch`, `button`, `button-6mm`, `buzzer`, `rgb-led`, `led`, `relais`, `resistor`, `pot`, `slide-pot`, `pot-rot2` reconstruits depuis Kablix-mecatronique : mêmes octets.
10. ✅ `docs/bibliotheque.md` (ligne `ldr`, paragraphe, fabrication, titre jusqu'à C6aj), `docs/format-v2.md` (modèle `ldr`), `roadmap.md` (C6aj, relevé mis à jour, suivant : `ntc`), CHANGELOG (Nouveauté / Composants).
11. ✅ Tests : kompix-core 289/289 ; éditeur 252/253 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
12. ℹ️ Écarts et choix à confirmer : points 325 à 337.

---

# v2026.10.0.57 (Kompix Editor) — C6ai : phototransistor en 3D

1. ✅ Sources : capture de `<kablix-phototransistor>` dans Kablix-mecatronique → `components/source/phototransistor-capture.json` (boîtes rendues de `rect19-9`, `path19-2`, `path20-79`, `path21-5`) ; `components/source/phototransistor/` : `phototransistor.svg` (`<svg>` imbriqué capturé tel quel), `pins.json` (`pinInfo` : `c` (10 ; 40) puis `e` (20 ; 40)), `phototransistor-interne.svg` (gardé, non porté). `tools/capture-kablix.mjs` inchangé.
2. ✅ `packages/kompix-core/scripts/convert-phototransistor.ts` → `components/phototransistor.kompix` (11 938 octets, 5 fichiers), Béta juste après le type, version `2026.12.0`, trois propriétés (`eemax` 0,01-1000 ; `ron` 1-1e6 ; `rdark` 1000-1e8, bornes du catalogue de Kablix), `attrs` (`ee` 1 compris), `pinRoles` c/e, curseur `control`, libellés EN/FR, `kind` `resistor`, `sim` `photo-device` / `phototransistor`, aide FR/EN de Kablix avec image, pas de licence Wokwi. Deux exécutions : mêmes octets (md5 e865ec2b…).
3. ✅ Dessin : aucun dégradé, aucune référence, aucun `#ff0000` ; ids d'Inkscape gardés ; `xmlns:xlink` disparu avec le `<svg>` imbriqué ; contrôles par chaînes exactes et comptes (4 g, 9 path, 1 rect, 1 ellipse, 2 polygon) ; 17 éléments identiques à la capture. Cadre 30 × 50.
4. ✅ Pattes : aucune pastille ; c au bout de la patte droite `rect19-9`, e au bout de la patte coudée `path19-2`, écarts au milieu du bout −0,04 / −0,05 en x et 0,003 en y.
5. ✅ Volume : cotes de la LED 5 mm dupliquées — `collerette`, `corps`, `corps-dome-1` à `-4`, `patte-c` (25), `patte-e` (27) ; 8 pièces, boîte 5,45 × 5,78 × 35,6 ; aucune collision.
6. ✅ kompix-core : modèle `photo-device` réemployé sans modification ; `sim-photo-device.test.ts` complété (replis 200 / 1e7 / 5, loi, rôles permutables, pont 1 kΩ) → 9 tests.
7. ✅ Tests éditeur `phototransistor.test.ts` (5) : pattes = `pinInfo` dans l'ordre et au bout de leur patte ; dessin = capture, aucun xlink ; volume sans collision ; manifeste valide, Béta, bornes, curseur et libellés FR, `photo-device` (1 kΩ au repos, pont 1 kΩ 50 % et 83 %) ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) borne `ron` max 1e8 → rouge `phototransistor` ; (b) repli `ron` du phototransistor 20 000 dans `sim.ts` → rouge `sim-photo-device` (éditeur vert : il lit `kompix-core` construit) ; (c) pattes c/e inversées → rouge `phototransistor`. Rétabli : `sim.ts` intact, paquet identique (md5 e865ec2b…).
9. ✅ Non-régression : `photodiode`, `diode`, `ventilo`, `joystick`, `dip-switch`, `slide-switch`, `button`, `button-6mm`, `buzzer`, `rgb-led`, `led`, `relais`, `resistor`, `pot`, `slide-pot`, `pot-rot2` reconstruits depuis Kablix-mecatronique : mêmes octets ; md5 de tous les paquets de `components/` inchangés.
10. ✅ `docs/bibliotheque.md` (ligne `phototransistor`, paragraphe, fabrication, titre jusqu'à C6ai), `docs/format-v2.md` (exemple et pont 1 kΩ), `roadmap.md` (C6ai, relevé mis à jour, suivant : `ldr`), CHANGELOG (Nouveauté / Composants).
11. ✅ Tests : kompix-core 283/283 ; éditeur 247/248 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
12. ℹ️ Écarts et choix à confirmer : points 312 à 324.

---

# v2026.10.0.56 (Kompix Editor) — C6ah : photodiode en 3D

1. ✅ Sources : capture de `<kablix-photodiode>` dans Kablix-mecatronique → `components/source/photodiode-capture.json` (boîtes rendues de `rect19-9-2`, `path19-2-8`, `path412`, `path21-5-0`) ; `components/source/photodiode/` : `photodiode.svg` (`<svg>` imbriqué capturé tel quel), `pins.json` (`pinInfo` : `K` (10 ; 40) puis `A` (20 ; 40)), `photodiode-interne.svg` (gardé, non porté). `tools/capture-kablix.mjs` inchangé.
2. ✅ `packages/kompix-core/scripts/convert-photodiode.ts` → `components/photodiode.kompix` (10 399 octets, 5 fichiers), Béta juste après le type, trois propriétés (`eemax`, `ron`, `rdark`), `attrs` (`ee` 1 compris), `pinRoles`, curseur `control`, libellés EN/FR, `kind` `resistor`, `sim` `photo-device`, aide FR/EN de Kablix avec image, pas de licence Wokwi. Deux exécutions : mêmes octets (md5 3e92b7e8…).
3. ✅ Dessin : aucun dégradé, aucune référence, aucun texte ; ids d'Inkscape gardés (aucun référencé) ; `xmlns:xlink` disparu avec le `<svg>` imbriqué ; contrôles par chaînes exactes et comptes (3 g, 10 path, 1 rect, 1 ellipse, 2 polygon) ; 17 éléments identiques à la capture. Cadre 30 × 50.
4. ✅ Pattes : aucune pastille ; K au bout de la patte droite `rect19-9-2`, A au bout de la patte coudée `path19-2-8`, écarts au milieu du bout −0,039 / −0,049 en x et 0,003 en y.
5. ✅ Volume : cotes de la LED 5 mm dupliquées — `collerette`, `corps`, `corps-dome-1` à `-4`, `patte-K` (25), `patte-A` (27) ; 8 pièces, boîte 5,45 × 5,78 × 35,6 ; aucune collision.
6. ✅ kompix-core : nouveau modèle générique `photo-device` (champ `device` requis, `ee`, `eemax`, `ron`, `rdark` ; loi bornée, replis par type, non polarisé, pont obligatoire), avec `photoDeviceParam`, `photoDeviceOhms`, `photoDeviceSim`, `photoDeviceDividerLevel`, `photoDeviceSeriesOhms`, `photoDeviceFault`, `PHOTO_DEVICE_DEFAULTS`, `PHOTO_DEVICE_TYPES`. `sim-photo-device.test.ts` (8) ; liste des modèles de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `photodiode.test.ts` (5) : pattes = `pinInfo` dans l'ordre et au bout de leur patte ; dessin = capture, aucun xlink ni orphelin ; volume sans collision ; manifeste valide, Béta, propriétés, curseur et libellés FR, `photo-device` (50 % et 83 % du banc de Kablix) ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) borne `ron` retirée de la loi → 1 rouge `sim-photo-device` ; (b) repli `rdark` de la photodiode mis à 1e7 → 1 rouge `sim-photo-device` ; (c) pattes K/A inversées dans le paquet → 3 rouges `photodiode` (le convertisseur refuse un `pins.json` inversé). Rétabli : `sim.ts` identique, paquet identique (md5 3e92b7e8…).
9. ✅ Non-régression : `diode`, `ventilo`, `joystick`, `dip-switch`, `slide-switch`, `button`, `button-6mm`, `buzzer`, `rgb-led`, `led`, `relais`, `resistor`, `pot`, `slide-pot`, `pot-rot2` reconstruits depuis Kablix-mecatronique : mêmes octets ; md5 de tous les paquets de `components/` inchangés.
10. ✅ `docs/bibliotheque.md` (ligne `photodiode`, paragraphe, fabrication, titre jusqu'à C6ah), `docs/format-v2.md` (section du modèle `photo-device`), `roadmap.md` (C6ah, relevé mis à jour, suivant : `phototransistor`), CHANGELOG (Nouveauté / Composants).
11. ✅ Tests : kompix-core 282/282 ; éditeur 242/243 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
12. ℹ️ Version du paquet `2026.12.0` : calver du mois du jour (01/12/2026), comme `diode`.
13. ℹ️ Écarts et choix à confirmer : points 297 à 310.

---

# v2026.10.0.55 (Kompix Editor) — C6ag : diode en 3D

1. ✅ Sources : capture de `<kablix-diode>` dans Kablix-mecatronique → `components/source/diode-capture.json` (avec les boîtes rendues de `rect7-1`, `rect16`, `Body_1_`) ; `components/source/diode/` : `diode.svg` (`<svg>` imbriqué capturé tel quel), `pins.json` (`pinInfo` : `K` (10 ; 10) puis `A` (50 ; 10)), `diode-interne.svg` (gardé, non porté).
2. ✅ `packages/kompix-core/scripts/convert-diode.ts` → `components/diode.kompix` (5 599 octets), Béta juste après le type, une propriété `vf` (0…5 pas 0,1 défaut 0,6), attrs, libellés EN/FR, `kind` `diode`, `sim` `{ model: 'diode', vf: '$vf' }`, aide FR/EN de Kablix avec image, pas de licence Wokwi (dessin de Frank). Deux exécutions : mêmes octets (md5 49e0d78f…).
3. ✅ Dessin : 2 dégradés préfixés `diode-` (`url(#…)` et `href` suivis, aucun orphelin) ; `xlink:href` → `href`, `xmlns:xlink` retiré ; 3 `enable-background="new    "` retirés (sans effet) ; contrôles par chaînes exactes ; comparé élément par élément à la capture. Cadre 60 × 20.
4. ✅ Pattes : aucune pastille dessinée ; chacune au bout du fil `rect7-1`, sur son axe y = 10, écart ≤ 0,0005 unité au rendu Chrome. Bague `rect16` rendue de x 22,455 à 25,363 : côté K.
5. ✅ Volume : `corps` noir Ø 2,436 × 6,137 couché (axe à 1,218), `bague` grise Ø 2,536 côté K en habillage, `patte-K` / `patte-A` 0,508 repliées vers le bas à ±5,08 jusqu'à −6 ; 4 pièces, boîte 10,668 × 2,536 × 8,486 ; aucune collision hors contacts voulus.
6. ✅ kompix-core : nouveau modèle `diode` (champ `vf` ; rôles `A`/`K` ; A → K 0 Ω chute `vf`, K → A bloquée ; repli 0,6 V, 0 accepté ; ni claquage ni grillage), avec `diodeForwardV`, `diodeSim`, `diodeEdges`, `diodeEdgeCrossable`, `voltsAfterDiodes`, `diodeNetLevel`, `diodeFlybackFault`. `sim-diode.test.ts` (8) ; liste des modèles de `led-chain.test.ts` complétée. Modèle `led` non réemployé (couleur, grillage, lumière sans objet). `relais` inchangé : le paquet porte `kind` `diode` et les pattes `A`/`K` attendus par `flybackFault`.
7. ✅ Tests éditeur `diode.test.ts` (5) : pattes = `pinInfo` dans l'ordre et au bout du fil ; dessin = capture, aucun xlink, `enable-background` ni orphelin ; volume, bague côté K, sans collision ; manifeste valide, Béta, propriété et libellés FR, `diode` ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) sens inversé (arête K → A passante) → 1 rouge `sim-diode` ; (a′) niveaux inversés → 2 rouges `sim-diode` ; (b) repli 0,6 V supprimé → 1 rouge `sim-diode` ; (c) pattes K/A inversées dans le paquet → 3 rouges `diode` (le convertisseur, lui, refuse un `pins.json` inversé). Rétabli : tout vert, paquet identique (md5 49e0d78f…).
9. ✅ Non-régression : `ventilo`, `joystick`, `dip-switch`, `slide-switch`, `button`, `button-6mm`, `buzzer`, `rgb-led`, `led`, `relais`, `resistor`, `pot` reconstruits depuis Kablix-mecatronique : md5 de tous les paquets de `components/` identiques.
10. ✅ `tools/capture-kablix.mjs` : clé `@id` qui mesure la boîte rendue d'un élément du dessin (champ `boxes`).
11. ✅ `docs/bibliotheque.md` (ligne `diode`, paragraphe, fabrication, titre jusqu'à C6ag), `docs/format-v2.md` (section du modèle `diode`), `roadmap.md` (C6ag, relevé mis à jour, suivant : `photodiode`), CHANGELOG (Nouveauté / Composants).
12. ✅ Tests : kompix-core 274/274 ; éditeur 237/238 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
13. ✅ Points 280 (aide `angle` du ventilateur) et 281 (tests `ventilo-pico`) de C6af corrigés en ℹ️.
14. ℹ️ Version du paquet `2026.12.0` : calver du mois du jour (01/12/2026), comme `ventilo`.
15. ℹ️ Écarts et choix à confirmer : points 288 à 296.

---

# v2026.10.0.54 (Kompix Editor) — C6af : ventilateur en 3D

1. ✅ Sources : capture de `<kablix-ventilo>` dans Kablix (racine Kablix-mecatronique, fichiers identiques dans Kablix) → `components/source/ventilo-capture.json` (avec l'axe `.spin` et 7 pales) ; `components/source/ventilo/` : `ventilo.svg` (`<svg>` imbriqué capturé tel quel) et `pins.json` (`pinInfo` : `+` (10 ; 180), `-` (10 ; 190)).
2. ✅ `packages/kompix-core/scripts/convert-ventilo.ts` → `components/ventilo.kompix` (23 028 octets), Béta juste après le type, deux propriétés (`voltage` 1…24 pas 0,1 défaut 5 ; `current` 0,001…5 défaut 0,85), attrs, libellés EN/FR, `sim` `{ model: 'fan', voltage: '$voltage', current: '$current' }`, aide de Kablix, pas de licence Wokwi (dessin de Frank). Deux exécutions : mêmes octets (md5 7865511d…), idem depuis la racine Kablix.
3. ✅ Dessin : enveloppe `<g class="spin">` retirée (`ventilo-helices` reste dans `g31`) ; 17 dégradés préfixés `ventilo-` (34 références, toutes résolues, aucun orphelin) ; 8 `xlink:href` → `href`, `xmlns:xlink` retiré ; 36 `gorn` retirés ; `font-size="medium"` gardé ; dégradés morts au rendu (`radialGradient4746`, `4769`, `4560`) gardés ; contrôles par chaînes exactes ; comparé élément par élément à la capture (83 éléments = capture moins l'enveloppe). Cadre 230 × 220.
4. ✅ Pattes : chacune au bout gauche de son fil dessiné (`+` rouge, `-` noir), écart ≤ 0,075 unité (tolérance 0,1, sinon le convertisseur s'arrête).
5. ✅ Volume : `cadre` 48,768 × 48,768 × 10 percé (ouverture Ø 46,6, 4 trous Ø 1,65), `socle` Ø 16,874 de 0 à 1,5, `helice` séparée de 1,5 à 9 autour de l'axe Z du moyeu (7 secteurs aux angles des pales dessinées, bout r 22,5), `fil-plus` / `fil-moins` 0,684 ; 5 pièces, boîte 51,652 × 48,768 × 10 ; aucune collision. Axe `.spin` de Kablix à 0,05 mm du centre du moyeu.
6. ✅ kompix-core : nouveau modèle `fan` (champs `voltage`, `current` ; R = U / I plancher 0,1 Ω ; plafonds alim 1 A / broche 0,04 A / rail 0,5 A → `starved` ; seuil 30 % ; PWM ; 50 tr/s ; pas de diode de roue libre), avec `fanSim`, `fanLoadOhms`, `fanSupply`, `fanCircuit`, `fanSpeed`, `fanDuty`, `fanBoardVolts`, `fanTurnsPerS`. `sim-fan.test.ts` (9) ; liste des modèles de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `ventilo.test.ts` (5) : pattes au bout des fils ; dessin = capture, aucun xlink ni orphelin ; volume sans collision, hélice séparée ; manifeste valide, Béta, propriétés et libellés FR, `fan` ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) seuil `starved` supprimé → 1 rouge `sim-fan` + 1 rouge `ventilo` ; (b) seuil 30 % supprimé → 2 rouges `sim-fan` ; (c) pattes + et - inversées dans le paquet → 2 rouges `ventilo`. Rétabli : tout vert, paquet identique (md5 7865511d…).
9. ✅ Non-régression : `joystick`, `dip-switch`, `slide-switch`, `button`, `button-6mm`, `buzzer`, `rgb-led`, `led`, `relais`, `flame`, `pot`, `resistor` reconstruits : md5 identiques (`flame` depuis la racine Kablix : sa fiche d'aide diffère dans Kablix-mecatronique).
10. ✅ `docs/bibliotheque.md` (ligne `ventilo`, paragraphe, fabrication, titre jusqu'à C6af), `docs/format-v2.md` (section du modèle `fan`), `roadmap.md` (C6af, relevé mis à jour, suivant : `diode`), CHANGELOG (Nouveauté / Composants).
11. ✅ Tests : kompix-core 266/266 ; éditeur 232/233 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
12. ℹ️ Le modèle `moteur-dc` existant ne donne que des rôles : `fan` est un modèle à part.
13. ℹ️ Écarts voulus : points 279 à 283.

---

# v2026.10.0.53 (Kompix Editor) — C6ae : joystick analogique en 3D

1. ✅ Sources : capture de `<kablix-analog-joystick>` dans Kablix, manette au repos → `components/source/joystick-capture.json` ; `components/source/joystick/` : `joystick.svg` (`<svg>` imbriqué capturé tel quel) et `pins.json` (`pinInfo`, 5 pattes VCC, VERT, HORZ, SEL, GND).
2. ✅ `packages/kompix-core/scripts/convert-joystick.ts` → `components/joystick.kompix` (15 630 octets), Béta juste après le type, aucune propriété, libellés EN/FR, `sim` `{ model: 'joystick' }`, aide de Kablix. Deux exécutions : mêmes octets (md5 e3df41d7…).
3. ✅ Dessin : ids référencés préfixés `joystick-` (pattern64, packed-circles, noise, g-knob-base, g-knob, pin, knob), `xlink:href` → `href`, `tabindex` retiré, contrôles par chaînes exactes et compte des éléments ; zones de clic écartées ; comparé élément par élément à la capture (40 éléments). Cadre 120 × 134,5677.
4. ✅ Pattes : chacune sur sa pastille dessinée (écart ≤ 0,04 unité, tolérance 0,1, sinon le convertisseur s'arrête).
5. ✅ Volume KY-023 : `carte` 25,5 × 31,7 × 1,6 noire percée de 4 trous, `boitier` 16 × 16 de 1,6 à 12,6 sur la base dessinée, `capuchon` Ø 21,2 de 12,6 à 18,6 sur la manette, 5 `patte-<nom>` 0,64 de −6 à 0 ; 8 pièces, boîte 25,5 × 31,7 × 24,6 ; aucune collision. Débattement plein = 9,843 unités = 2,5 mm.
6. ✅ kompix-core : nouveau modèle `joystick` (aucun champ ; VERT = (y + 1) / 2, HORZ = (x + 1) / 2 imposés, sans diviseur ; SEL actif bas, appui minimal 150 ms), avec `joystickSim`, `joystickPosition` (cercle unité, pas de 0,01, sans −0), `joystickBinding`, `joystickInputs`, `joystickSelHighAt`. `sim-joystick.test.ts` (10) ; liste des modèles de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `joystick.test.ts` (5) : pattes sur leurs pastilles ; dessin = capture ; volume sans collision ; manifeste valide et Béta ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves sur `sim-joystick` : (a) VERT lu sur `xValue` → 2 rouges ; (b) axe en diviseur (0 sans VCC) → 1 rouge ; (c) SEL actif haut → 4 rouges. Rétabli : tout vert, md5 de `sim.ts` identique (dae3f1ba…).
9. ✅ Non-régression : `dip-switch`, `slide-switch`, `button`, `button-6mm`, `buzzer`, `rgb-led`, `led`, `slide-pot`, `pot`, `pot-rot2`, `resistor`, `tilt` reconstruits : md5 identiques.
10. ✅ `docs/bibliotheque.md` (ligne `joystick`, paragraphe, fabrication, titre jusqu'à C6ae), `docs/format-v2.md` (section du modèle `joystick`), `roadmap.md` (C6ae, relevé mis à jour, suivant : `ventilo`), CHANGELOG (Nouveauté / Composants).
11. ✅ Tests : kompix-core 257/257 ; éditeur 227/228 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
12. ℹ️ Ids `ellipse39` et `circle46` gardés (non référencés) ; `translate(0 0)` gardé tel quel.
13. ℹ️ Écarts voulus : point 271.

---

# v2026.10.0.52 (Kompix Editor) — C6ad : interrupteurs DIP en 3D

1. ✅ Sources : capture de `<kablix-dip-switch-8>` dans Kablix, huit leviers ouverts (`tools/capture-kablix.mjs` inchangé, il connaissait déjà le cas `dip-switch-8` et retire les commentaires de Lit) → `components/source/dip-switch-capture.json` ; `components/source/dip-switch/` : `dip-switch.svg` (`<svg>` imbriqué capturé tel quel) et `pins.json` (`pinInfo`, 16 pattes). Relevé vérifié conforme (élément 120 lignes, SVG 7 463 octets).
2. ✅ `packages/kompix-core/scripts/convert-dip-switch.ts` → `components/dip-switch.kompix` (7 727 octets, 6 fichiers dont `LICENSE-wokwi.md`), version `2026.12.0`, Béta juste après le type, `kind` `dip-switch`, aucune propriété, libellés EN/FR (`DIP switch ×8` / « Interrupteur DIP ×8 »), `sim` `{ model: 'dip-switch' }`, aide FR/EN de Kablix avec son image. Deux exécutions : mêmes octets (md5 cb6e41e9…).
3. ✅ Dessin : contrôles par chaînes exactes (cadre, levier, groupes `g67`/`g38`/`g65`/`g47`/`g66`, `rect67`, textes), huit leviers ouverts, compte des éléments (25 rect, 1 path, 8 use, 2 text, 2 tspan, 5 g, 2 defs), refus de filter/mask/clipPath/image/commentaire ; levier `switch` renommé `dip-switch-switch`, `xlink:href` → `href` (aucun `xlink` restant), ids uniques, huit références résolues ; `g66` vide et textes gardés ; comparé élément par élément à la capture (45 éléments). Cadre 90 × 70.
4. ✅ Pattes : `1a`…`8a` (y 60) sur `rect23`…`rect30`, `8b`…`1b` (y 10) sur `rect38`…`rect31`, centrées en x et au bout extérieur de leur trait, écart 0, sinon le convertisseur s'arrête.
5. ✅ Volume DIP 8 positions : `corps` 21,844 × 10,16 × 5 rouge percé de 8 rainures (`holes`), `rainure-1…8` 1,539 × 3,44 fond à 4 à leur place dessinée, `levier-1…8` 1,5 × 1,5 de 4 à 6 au bout `a` (ouverts), 16 `patte-<nom>` en L 0,5 × 0,25 du flanc (z = 1) à 3,5 sous le sol ; boîte 21,844 × 12,949 × 9,5 ; aucune collision, aucun axe.
6. ✅ kompix-core : nouveau modèle `dip-switch` (aucun champ ; canal `n` fermé → `na`↔`nb`, ouvert → rien, tous ouverts par défaut, aucun rebond), avec `dipSwitchSim`, `dipSwitchPair`, `dipSwitchContacts`, `dipSwitchReadSide` (côté `a` puis `b`, l'autre à la masse), `dipSwitchRead` (fermé → BAS). `sim-dip-switch.test.ts` (6) ; liste des modèles de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `dip-switch.test.ts` (5) : pattes au bout de leurs traits ; dessin = capture, leviers ouverts, id préfixé, aucun xlink ; volume, cotes et collisions ; manifeste (Béta juste après le type, aucune propriété, FR, licence, aide, `sim`) ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) paire `1a`↔`2a` dans `dipSwitchPair` → 2 rouges côté core, 1 côté éditeur ; (b) pattes `b` rangées `1b`…`8b` dans le paquet → 2 rouges côté éditeur ; (c) canal fermé lu HAUT dans `dipSwitchRead` → 1 rouge côté core. Rétabli : tout vert, md5 de `sim.ts` et du paquet identiques.
9. ✅ Non-régression : `slide-switch`, `button`, `button-6mm`, `buzzer`, `rgb-led`, `led`, `slide-pot`, `pot`, `pot-rot2`, `resistor` reconstruits : md5 identiques.
10. ✅ `docs/bibliotheque.md` (ligne `dip-switch`, paragraphe, fabrication/tests, titre jusqu'à C6ad), `docs/format-v2.md` (section du modèle `dip-switch`), `roadmap.md` (C6ad, relevé des types sans paquet mis à jour, suivant : `joystick`), CHANGELOG (Nouveauté / Composants).
11. ✅ Tests : kompix-core 247/247 ; éditeur 222/223 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
12. ℹ️ Pas de vue interne : Kablix n'en a pas pour les interrupteurs DIP.
13. ℹ️ Écarts de volume voulus : rangées à 12,7 (point 259) ; levier centré sur sa rainure (le levier dessiné en est décalé de 0,1 unité) ; rainures au pas irrégulier du dessin (moins de 0,1 mm du pas de 2,54).
14. ℹ️ Choix des interrupteurs DIP fait sans Frank : point 262.

---

# v2026.10.0.51 (Kompix Editor) — C6ac : interrupteur à glissière en 3D

1. ✅ Sources : capture de `<kablix-slide-switch>` dans Kablix aux positions 0 et 1 (`tools/capture-kablix.mjs` inchangé) → `components/source/slide-switch-capture.json` (balisage identique aux deux positions) ; `components/source/slide-switch/` : `slide-switch.svg` (`<svg>` capturé tel quel) et `pins.json` (`pinInfo` 1, 2, 3). Relevé du 30/11 vérifié conforme (élément 96 lignes, SVG 2 605 octets).
2. ✅ `packages/kompix-core/scripts/convert-slide-switch.ts` → `components/slide-switch.kompix` (5 215 octets, 6 fichiers dont `LICENSE-wokwi.md`), version `2026.11.0`, Béta juste après le type, `kind` `slide-switch`, aucune propriété, libellés EN/FR (`Slide switch` / « Interrupteur glissière »), `sim` `{ model: 'slide-switch' }`, aide FR/EN de Kablix avec son image. Deux exécutions : mêmes octets (md5 33c66a1f…).
3. ✅ Dessin : contrôles par chaînes exactes (cadre, dégradé, groupe `g26`, `rect20`, `#handle`, traits des pattes), refus de filter/mask/clipPath/image/text/xlink, commentaires retirés, dégradé `a` renommé `slide-switch-a`, ids uniques, seule référence résolue ; comparé élément par élément à la capture (17 éléments). Cadre 40 × 45.
4. ✅ Pattes : 1 (10 ; 40), 2 (20 ; 40), 3 (30 ; 40), chacune sur SON trait dessiné (`rect18`, `rect17`, `rect19`) au pixel près, à 0,9 du bout bas, sinon le convertisseur s'arrête.
5. ✅ Volume SS12D00 : `semelle-1`/`semelle-3` 1,4 × 3,6 × 0,8, `corps` 8,6 × 3,6 × 2,7 aluminium, `manette` 1,5 × 1,5 × 4 noire au centre du curseur dessiné (x = −0,777), `patte-1/2/3` 0,5 × 0,3 de 4,3 au pas de 2,54 ; boîte 8,6 × 3,6 × 11 ; aucune collision.
6. ✅ kompix-core : nouveau modèle `slide-switch` (aucun champ ; commun `2`, position 0 → `2`↔`1`, position 1 → `2`↔`3`, jamais `1`↔`3`, aucun rebond), avec `slideSwitchSim`, `slideSwitchContact`, `slideSwitchLevels` (trois sens de câblage de `slideSwitchBindings()`, côté en l'air = inverse du rail d'en face), `slideSwitchRead`. `sim-slide-switch.test.ts` (8) ; liste des modèles de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `slide-switch.test.ts` (5) : pattes sur les traits ; dessin = capture, position 1 identique, curseur non décalé, id préfixé ; volume, cotes et collisions ; manifeste (Béta, aucune propriété, FR, licence, aide, `sim`) ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) positions inversées dans `slideSwitchContact` → 1 rouge côté core, 1 côté éditeur ; (b) pattes 1 et 3 inversées dans le paquet → 2 rouges côté éditeur ; (c) côté en l'air laissé flottant → 1 rouge côté core, 1 côté éditeur. Rétabli : tout vert, md5 du paquet identique.
9. ✅ Non-régression : `button`, `button-6mm`, `buzzer`, `rgb-led`, `led`, `slide-pot`, `pot`, `pot-rot2`, `resistor` reconstruits : md5 identiques ; `flame` diffère pour la raison connue (point 246), identique avec l'ancien `sim.ts`, non écrit.
10. ✅ `docs/bibliotheque.md` (ligne `slide-switch`, paragraphe, fabrication/tests, titre jusqu'à C6ac), `docs/format-v2.md` (section du modèle `slide-switch`), `roadmap.md` (C6ac, relevé des types sans paquet, suivant : `dip-switch`), CHANGELOG (Nouveauté / Composants).
11. ✅ Tests : kompix-core 241/241 ; éditeur 217/218 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
12. ℹ️ Pas de vue interne : Kablix n'en a pas pour l'interrupteur à glissière.
13. ℹ️ Écarts de volume voulus : manette 3D haute de 4 (2,15 dans le dessin) ; bord intérieur des semelles à ±2,9 (±2,696 dans le dessin) pour ne pas mordre les pattes ; semelle centrale du dessin non modelée (la patte 2 la traverse).
14. ℹ️ Choix de l'interrupteur à glissière fait sans Frank : point 252.

---

# v2026.10.0.50 (Kompix Editor) — C6ab : LED RVB en 3D

1. ✅ Sources : capture de `<kablix-rgb-led>` dans Kablix (`tools/capture-kablix.mjs` inchangé) → `components/source/rgb-led-capture.json` ; `components/source/rgb-led/` : `rgb-led.svg` (`<svg>` capturé) et `pins.json` (`pinInfo` R, COM, G, B). Seul écart avec le fichier brut de Kablix : `circle38 fill="rgb(0, 0, 0)"` réécrit par `updated()`, retenu.
2. ✅ `packages/kompix-core/scripts/convert-rgb-led.ts` → `components/rgb-led.kompix` (7 105 octets, 6 fichiers dont `LICENSE-wokwi.md`), version `2026.11.0`, Béta juste après le type, `kind` `rgb-led`, propriété `common` (cathode/anode), libellés EN/FR (`LED RGB`, « Broche commune », « Cathode commune (K) » / « Anode commune (A) »), `sim` `{ model: 'rgb-led', common: '$common' }`, aide FR/EN de Kablix. Deux exécutions : mêmes octets (md5 86fca37d…).
3. ✅ Dessin : contrôles par chaînes exactes (viewBox, 4 filtres, flous à 0, 5 cercles à opacité 0, 4 traits de pattes), commentaires retirés, ids de filtres préfixés `rgb-led-`, ids uniques, 5 références résolues, aucun `xlink` ; comparé élément par élément à la capture (37 éléments). Cadre 49,873417 × 70 (viewBox à 69,999999 : écart ignoré).
4. ✅ Pattes : R (10 ; 50), COM (20 ; 60), G (30 ; 50), B (40 ; 50), chacune au bout de SON trait dessiné à 10⁻⁵ près, sinon le convertisseur s'arrête.
5. ✅ Volume : collerette Ø 5,8 × 1 à méplat, corps Ø 5 jusqu'à 5,8, dôme en 4 tranches jusqu'à 8,6 (`#f4f4f4e6`, pmma), 4 pattes carrées 0,5 sous les pastilles au pas de 2,54 (COM 28, autres 25) ; boîte 8,12 × 5,78 × 36,6 ; aucune collision.
6. ✅ kompix-core : nouveau modèle `rgb-led` (champ `common`, un canal par couleur aux Vf 1,8 / 2,1 / 3,0 de `ledSim`, cathode/anode, PWM inversé en anode, `COM` mal câblé → éteint, grillage commun et définitif), avec `rgbLedSim`, `rgbLedLit`, `rgbLedChannelRaw`, `rgbLedLevels`, `rgbLedHalo`. Modèle `led` inchangé. `sim-rgb-led.test.ts` (10) ; liste des modèles de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `rgb-led.test.ts` (5) : pattes au bout des traits, COM plus bas ; dessin = capture, halo éteint, aucun `xlink`, références résolues ; volume, boîte et collisions ; manifeste (Béta, propriété, FR, licence, aide, `sim`) ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) `common` ignoré (toujours cathode) → 3 rouges côté core, 1 côté éditeur ; (b) pattes R et G inversées dans le paquet → 2 rouges côté éditeur ; (c) grillage limité au canal fautif → 1 rouge. Rétabli : tout vert, md5 du paquet identique.
9. ✅ Non-régression : `led`, `buzzer`, `slide-pot`, `pot`, `pot-rot2`, `resistor`, `button`, `button-6mm`, `flame` reconstruits : md5 identiques (hors `flame`, voir 13).
10. ✅ `docs/bibliotheque.md` (ligne `rgb-led`, paragraphe, fabrication/tests, titre jusqu'à C6ab), `docs/format-v2.md` (section du modèle `rgb-led`), `roadmap.md` (C6ab, relevé des types sans paquet, suivant : `slide-switch`), CHANGELOG (Nouveauté / Composants).
11. ✅ Tests : kompix-core 233/233 ; éditeur 212/213 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
12. ℹ️ Pas de vue interne : Kablix n'a pas de schéma interne pour la LED RVB.
13. ℹ️ `flame.kompix` reconstruit a changé, uniquement parce que l'aide FR de Kablix a évolué depuis C6k : non enregistré, remis tel quel (`git checkout`), point 246.
14. ℹ️ Choix de la LED RVB fait sans Frank : point 242.

---

# v2026.10.0.49 (Kompix Editor) — C6aa : buzzer en 3D

1. ✅ Sources : capture de `<kablix-buzzer>` dans Kablix → `components/source/buzzer-capture.json` ; `components/source/buzzer/` : `buzzer.svg` (`<svg>` du corps tel quel) et `pins.json` (`pinInfo` `1`, `2`). `tools/capture-kablix.mjs` : le `<svg>` du corps est cherché par `svg:not(.music-note)`, la note de musique le précédant dans le shadowRoot (autres captures inchangées).
2. ✅ `packages/kompix-core/scripts/convert-buzzer.ts` → `components/buzzer.kompix` (6 002 octets, 7 fichiers dont `LICENSE-wokwi.md`), version `2026.11.0`, Béta juste après le type, `kind` `buzzer`, aucune propriété, libellés EN/FR, `sim` `{ model: 'buzzer' }`, aide FR/EN de Kablix avec son image. Deux exécutions : mêmes octets (md5 2aa70105…). `slide-pot`, `pot`, `pot-rot2`, `resistor`, `button`, `button-6mm`, `led`, `tilt` reconstruits : md5 identiques.
3. ✅ Dessin : commentaires retirés, `xlink:href` converti en `href` (tout `xlink` restant arrête le convertisseur), ids uniques, 2 références de dégradé toutes résolues ; comparé élément par élément à la capture (10 éléments).
4. ✅ Pattes : `1` (20 ; 50) et `2` (30 ; 50), chacune au bout de SON trait dessiné (`M 20,50 V 29.32`, `M 30,50 V 29.32`), sinon le convertisseur s'arrête.
5. ✅ Volume aux cotes d'un buzzer 12 mm : `boitier` Ø 12 × 9, `boitier-face` 0,5 percée d'un trou Ø 2 (`holes`), pattes Ø 0,6 de 16 et 13 au pas de 7,6 ; boîte 12 × 12 × 25,5 ; aucune collision, aucun axe.
6. ✅ kompix-core : nouveau modèle `buzzer` (aucun champ ; pattes `1`/`2`, sans polarité, actif sur bascule ou au-delà de 4 % de PWM, 25 mA, 2 000 Hz par défaut, 20–20 000 Hz bornes exclues), avec `buzzerActive` et `buzzerHz`. `sim-buzzer.test.ts` (5) ; liste des modèles de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `buzzer.test.ts` (5) : pattes au bout des traits ; dessin = capture, aucun `xlink`, aucune note ; volume et collisions ; manifeste (Béta, aide, licence, FR, `sim`) ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) modèle rendu polarisé (seul 1/0 actif) → 2 rouges ; (b) pattes 1 et 2 inversées dans le paquet → 2 rouges ; (c) `xlink:href` laissé dans le dessin → 1 rouge. Rétabli : 10 verts, md5 identique.
9. ✅ `docs/bibliotheque.md` (ligne `buzzer`, paragraphe du modèle, fabrication/tests, titre jusqu'à C6aa ; le format des modèles est décrit là, pas d'autre fichier), `roadmap.md` (C6aa, suivant : LED RVB), CHANGELOG (Nouveauté / Composants).
10. ✅ Tests : kompix-core 223/223 ; éditeur 207/208 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
11. ℹ️ C6x avait gardé `xlink:href` ; ici il est converti en `href` SVG2 (contre-épreuve c).
12. ℹ️ Pas de vue interne : Kablix n'a pas de schéma interne pour le buzzer.
13. ℹ️ Choix du buzzer fait sans Frank : point 232.

---

# v2026.10.0.48 (Kompix Editor) — C6z : potentiomètre à glissière en 3D

1. ✅ Sources : capture de `<kablix-slide-potentiometer>` dans Kablix aux valeurs témoin 0, 25, 50, 100 → `components/source/slide-pot-capture.json` ; `components/source/slide-pot/` : `slide-pot.svg` (rendu à 50 %), `pins.json` (`pinInfo` VCC, SIG, GND) et `shape-logic.mjs` (`shape.mjs` généré). `tools/capture-kablix.mjs` inchangé.
2. ✅ `packages/kompix-core/scripts/convert-slide-pot.ts` → `components/slide-pot.kompix` (9 927 octets, 5 fichiers), version `2026.11.0`, Béta juste après le type, libellés EN/FR, `sim` avec `invert: true`, aide FR/EN de Kablix avec son image. Deux exécutions : mêmes octets (md5 f22002fe…). `pot`, `pot-rot2`, `resistor`, `button`, `button-6mm`, `led` reconstruits : md5 identiques.
3. ✅ Dessin : rendu capturé au caractère près aux 4 valeurs témoin ; curseur `#tip` décalé par `translate(offsetX 0)` (−15 / −7,5 / 0 / +15 unités), arithmétique de `currentCenter()` / `positionTip()` ; cadre `<svg>` repris de `renderSVG()` (le dessin de Kablix n'en a pas) ; ids uniques, dégradés tous résolus.
4. ✅ Pattes : VCC, SIG, GND de `pinInfo`, chacune contrôlée sur le bord de SA patte dessinée (`rect6`, `rect8`, `rect7`) à 0,5 px près, sinon le convertisseur s'arrête ; bords mesurés 10,0004 et 199,988 px.
5. ✅ Volume à l'échelle du dessin : boîtier 53,338 × 6,994 × 7, manette 8,233 × 4,371 × 8 décalée avec la position (course 28,8 mm), 3 pattes droites ; boîte 53,338 × 6,994 × 18,5 ; aucune collision, aucun axe cinématique.
6. ✅ kompix-core : modèle `potentiometer` étendu d'un champ `invert` (`bool`) : fraction = 1 − position / 100 si `true` ou `"true"` ; sans lui, résolution identique, clés comprises. Test ajouté à `sim-potentiometer.test.ts` (valeurs témoin 0 → 1, 25 → 0,75, 50 → 0,5, 100 → 0 ; texte, faux, nombre refusé ; `pot` inchangé ; manifeste valide).
7. ✅ Tests éditeur `slide-pot.test.ts` (5) : pattes au bord de leur patte dessinée ; dessin = capture aux valeurs témoin, mêmes nombres d'éléments, dégradés résolus ; volume, course 28,8 mm, collisions ; manifeste (Béta, propriétés, FR, `sim` inversé) ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) `invert` ôté du manifeste → test du paquet rouge ; inversion ôtée de `sim.ts` → kompix-core 6/7 et éditeur 4/5 ; (b) `tipOffset(50)` au lieu de la position → 3 rouges ; (c) VCC et GND inversées → 3 rouges. Rétabli : vert, md5 identique.
9. ✅ `docs/bibliotheque.md` (ligne `slide-pot`, paragraphe avec l'option `invert`, fabrication/tests, titre jusqu'à C6z), `roadmap.md` (C6z, suivants : buzzer, LED RVB), CHANGELOG (Nouveauté / Composants).
10. ✅ Tests : kompix-core 218/218 ; éditeur 202/203 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
11. ℹ️ Échelle : 1 unité du viewBox = 0,96 mm (10 px = 2,54 mm), d'où une course de 28,8 mm et non 30.
12. ℹ️ Gardés tels que capturés : symbole `screw` inutilisé, `stop33` à opacité 0, rect `firefox-workaround` ; aucun filtre `#outline` dans cet élément.
13. ℹ️ Choix de la glissière fait sans Frank : point 222.

---

# v2026.10.0.47 (Kompix Editor) — C6y : potentiomètre ajustable en 3D

1. ✅ Sources : capture de `<kablix-pot-rot2>` dans Kablix sur 9 cas témoin (`ohms` 10 000 à `value` 0, 50, 100 ; `value` 50 à `ohms` 5, 56, 220, 4 700, 100 000, 1 000 000) → `components/source/pot-rot2-capture.json` ; `components/source/pot-rot2/` : `pot-rot2.svg` (rendu à 50 % et 10 kΩ), `pins.json` (`pinInfo` SIG, GND, VCC) et `shape-logic.mjs` (`shape.mjs` généré). `tools/capture-kablix.mjs` inchangé.
2. ✅ `packages/kompix-core/scripts/convert-pot-rot2.ts` → `components/pot-rot2.kompix` (19 189 octets, 5 fichiers, 9 pièces), version `2026.11.0`, Béta juste après le type, libellés EN/FR, `sim`, aide FR/EN de Kablix avec son image. Deux exécutions : mêmes octets (md5 b6ca5a60…). `pot`, `resistor`, `button`, `button-6mm`, `led` : md5 identiques.
3. ✅ Dessin : rendu capturé au caractère près aux 9 cas ; vis `#rotating` tournée par `transform="rotate(angle 63.4966 10.4824)"` (−135° / 0° / +135°), écart 0 px contre la rotation CSS de Kablix dans Chrome (`value` 0, 30, 50, 100) ; code EIA calculé par `eiaCode` / `printCode` de Kablix (« 104 » du SVG jamais affiché) ; ids uniques, aucune référence externe.
4. ✅ Pattes : SIG, GND, VCC de `pinInfo` dans cet ordre (numéros 2, 1, 3), chacune contrôlée sur SON rect gris et la largeur de son connecteur à 0,5 px près, sinon le convertisseur s'arrête.
5. ✅ Volume aux cotes réelles (Bourns 3362) : boîtier 6,8 × 6,8 × 4,5, vis Ø 3 à fente qui tourne, 3 pattes en L sous les pastilles ; boîte 6,8 × 10,66 × 8,8 ; aucune collision, aucun axe cinématique.
6. ✅ kompix-core : modèle `potentiometer` réemployé, `SIM_MODELS` inchangé ; test ajouté à `sim-potentiometer.test.ts` (pattes SIG, GND, VCC : même résolution et mêmes rôles que `pot`, manifeste valide).
7. ✅ Tests éditeur `pot-rot2.test.ts` (5) : pattes sur le dessin, dessin = capture aux 10 cas (défaut compris), angle, code EIA, bornes, `ohms` illisible ; volume, vis, collisions ; manifeste (Béta, propriétés, FR, aide), `resolveSim` ; chargement dans `PoseDocument` (50 → 100 %, 10 kΩ → 4,7 kΩ = « 472 »).
8. ✅ Contre-épreuves (faute injectée dans le `shape.mjs` du paquet) : (a) code EIA sans le `- 1` de l'exposant → 2 rouges ; (b) `value` ignorée → 3 rouges ; (c) GND et VCC inversées → 3 rouges. Rétabli par le convertisseur : vert, md5 identique.
9. ✅ `docs/bibliotheque.md` (ligne `pot-rot2`, paragraphe, fabrication/tests, titre jusqu'à C6y), `roadmap.md` (C6y, suivants : `slide-pot`, buzzer, LED RVB), CHANGELOG (Nouveauté / Composants).
10. ✅ Tests : kompix-core 217/217 ; éditeur 197/198 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
11. ℹ️ Rotation : Kablix tourne la vis par CSS (`transform-origin` en repère local Inkscape), sans effet hors de l'élément ; d'où l'attribut `transform`, même centre.
12. ℹ️ Choix de l'ajustable fait sans Frank : point 210.

---

# v2026.10.0.46 (Kompix Editor) — C6x : potentiomètre rotatif en 3D

1. ✅ Sources : capture de `<kablix-potentiometer>` dans Kablix aux valeurs témoin 0, 25, 50, 100 (min 0, max 100, ohms 10 000) → `components/source/pot-capture.json` ; `components/source/pot/` : `pot.svg` (rendu à 50 %), `pins.json` (`pinInfo` GND, SIG, VCC) et `shape-logic.mjs` (`shape.mjs` généré). `tools/capture-kablix.mjs` : une clé préfixée d'un point (`.value=25`) pose une PROPRIÉTÉ en nombre. Kablix non modifié.
2. ✅ `packages/kompix-core/scripts/convert-pot.ts` → `components/pot.kompix` (10 313 octets, 5 fichiers), version `2026.11.0`, Béta juste après le type, libellés EN/FR, `sim`, aide FR/EN de Kablix avec son image. Deux exécutions : mêmes octets. `resistor`, `button`, `button-6mm`, `led` refaits : md5 identiques.
3. ✅ Dessin : rendu capturé au caractère près aux quatre valeurs témoin, bloc `defs24` du filtre de focus ôté (3 éléments), aiguille `#rotating` tournée par `transform="rotate(angle 48.787586 41.290924)"` (−135° / −67,5° / 0° / +135°), `xmlns:xlink` déclaré pour le dégradé radial ; chaînes contrôlées exactement, ids uniques, références résolues.
4. ✅ Pattes : GND, SIG, VCC de `pinInfo`, chacune contrôlée sur SON anneau (`path36`, `path36-6`, `path36-2`) et sur le trou du corps, sinon le convertisseur s'arrête.
5. ✅ Volume aux cotes réelles, origine au centre du corps au sol : corps Ø 16 × 7, canon Ø 7 × 5, axe Ø 6 × 15 à méplat qui suit la position, 3 pattes en L sous les pastilles ; boîte 16 × 18,233 × 30,5 ; aucune collision, aucun axe cinématique.
6. ✅ kompix-core : modèle nommé `potentiometer` (`potentiometerSim`, `ResolvedPotentiometer` : rôles VCC/SIG/GND, `ohms`, `fraction`, `upperOhms`, `lowerOhms`) dans `SIM_MODELS` ; tests `sim-potentiometer.test.ts` (5), liste de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `pot.test.ts` (5) : pattes = `pinInfo` dans l'ordre et sur leur anneau, dessin = capture (même nombre d'éléments, filtre en moins), angle aux valeurs témoin, bornes, volume, méplat, collisions, paquet (Béta, propriétés, défauts, libellés FR, aide), `resolveSim`, chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) VCC et GND inversés dans le modèle → 1 rouge (`pot.test`) + 2 (`sim-potentiometer`) ; (b) `value` ignorée par `shape.mjs` → 3 rouges ; (c) pattes GND et VCC inversées → 3 rouges. Rétabli : vert, `pot.kompix` identique au md5 près (3f52c248…).
9. ✅ `docs/bibliotheque.md` (ligne `pot`, paragraphe, fabrication/tests, titre jusqu'à C6x), `roadmap.md` (C6x, suivants proposés : `pot-rot2`, `slide-pot`, buzzer, LED RVB), CHANGELOG (Nouveauté / Composants).
10. ✅ Tests : kompix-core 216/216 ; éditeur 192/193 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
11. ℹ️ Écarts au relevé de la consigne : `potBindings` est à la ligne 5354 de `model.mts` (pas 5336) ; fiches d'aide FR 1 265 octets, EN 1 171 (tailles inversées dans la consigne).
12. ℹ️ `sim` écrit `{ model: 'potentiometer', ohms: '$ohms', value: '$value' }` et non `{ model: 'potentiometer' }` : sans ses champs, le modèle ne suivrait pas les propriétés.
13. ℹ️ Pattes 3D au pas du dessin (2,54 mm) et non au pas de 5 mm d'un vrai 16 mm, pour tomber sous les pastilles (à confirmer : point 196). Choix du potentiomètre fait sans Frank : point 201.

---

# v2026.10.0.45 (Kompix Editor) — C6w : boutons-poussoirs en 3D

1. ✅ Sources : capture de `<kablix-pushbutton>` et `<kablix-pushbutton-6mm>` dans Kablix (six couleurs chacun) → `components/source/button-capture.json` et `components/source/button-6mm-capture.json` ; `components/source/button/` et `components/source/button-6mm/` : dessin au repos à la couleur par défaut du catalogue (vert, rouge), `pins.json` (`pinInfo`) et `shape-logic.mjs` commun (`shape.mjs` généré).
2. ✅ `packages/kompix-core/scripts/convert-button.ts` (les deux tailles, ou une seule en 3e argument) → `components/button.kompix` (12 523 octets) et `components/button-6mm.kompix` (11 247 octets), 5 fichiers chacun, version `2026.11.0`, Béta juste après `type`, `kind` `pushbutton`, `attrs` du catalogue, propriété `color` (six choix sans libellé), libellés `Pushbutton` / `Bouton` et `Pushbutton (6mm)` / `Bouton poussoir (6 mm)`, `Couleur`, `sim` `{ model: 'pushbutton' }`, aide FR/EN de Kablix avec son image. Refait deux fois : mêmes octets.
3. ✅ Dessins : rendu capturé au caractère près ; la couleur va sur les stops [1] et [2] des deux dégradés et sur le capuchon plein (chaînes contrôlées exactement par le convertisseur) ; cercle enfoncé gardé, masqué ; dégradés du 6 mm renommés `grad-up-pushbutton6mm0` / `grad-down-pushbutton6mm0` (ids communs aux deux éléments de Kablix). Aucun autre écart sur les 12 captures. `fill="#1b1b1"` invalide gardé (point 190).
4. ✅ Pattes : `1.l`, `2.l`, `1.r`, `2.r` de `pinInfo`, chacune contrôlée sur une patte dessinée (bras `path31`…`path34` du 12 mm, `rect18*` du 6 mm), sinon le convertisseur s'arrête.
5. ✅ Volume aux cotes réelles, origine au centre du boîtier au sol : boîtes 18,38 × 12 × 11 (12 mm) et 8,22 × 6 × 8,5 (6 mm) ; capuchon à la couleur ; aucune collision, aucun axe.
6. ✅ kompix-core : modèle nommé `pushbutton` (`pushbuttonSim`, `ResolvedPushbutton` : paires, contact `1.l`↔`2.l`, liaison GND puis VCC, 150 ms, sans rebond) dans `SIM_MODELS` ; tests `sim-pushbutton.test.ts` (3), liste de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `button.test.ts` (11) : pour chaque taille, pattes = `pinInfo` dans l'ordre et sur le dessin, dessin = capture au caractère près (six couleurs), couleur sur stops et capuchon, cercle enfoncé masqué, volume et cotes, paquet (Béta, propriété, FR, aide, simulation), `PoseDocument` ; aucun id commun entre les deux paquets.
8. ✅ Contre-épreuves : contact sur `1.l`↔`1.r` → 2 rouges (`button.test`) + 1 (`sim-pushbutton`) ; couleur ignorée par `shape.mjs` → 4 rouges ; pattes `1.l`/`2.l` inversées → 6 rouges. Rétabli : vert, md5 identique (paquets et `sim.ts`). Paquets `led`, `resistor`, `keypad` et tous les autres inchangés (md5).
9. ✅ `docs/bibliotheque.md` (lignes `button` et `button-6mm`, paragraphe, fabrication/tests, titre de section jusqu'à C6w), `roadmap.md` (C6w, suivant proposé : potentiomètre), CHANGELOG (Nouveauté / Composants).
10. ✅ Tests : kompix-core 211/211 ; éditeur 187/188 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
11. ℹ️ Écart à la consigne : `MIN_PRESS_MS` est à la ligne 3525 de `sim.mts` de Kablix (employé l. 3550, 3729, 3900), pas dans la plage 3880-3920 annoncée ; valeur 150 vérifiée.
12. ℹ️ Bouton-poussoir pris de nuit sans Frank (point 193) ; validation Béta et cotes : point 188.

---

# v2026.10.0.44 (Kompix Editor) — C6v : résistance en 3D

1. ✅ Sources : capture de `<kablix-resistor>` dans Kablix (21 cas : 4 dessins, valeurs témoin, puissances) → `components/source/resistor-capture.json` ; `components/source/resistor/` : `resistor.svg` (couchée), `res-vert.svg` (debout), `rp1.svg`, `rp2.svg`, `pins.json` (4 jeux de `pinInfo`, pattes `1`/`2`) et `shape-logic.mjs` (`shape.mjs` généré ; `resistorVariant`, `breakValue`, `bandColorsFor`, `resistorCode`, `powerCode` recopiées de Kablix).
2. ✅ `packages/kompix-core/scripts/convert-resistor.ts` → `components/resistor.kompix` (19 812 octets, 7 fichiers, version `2026.11.0`, Béta juste après `type`, `kind` `resistor`, propriétés `value`, `rtype`, `power`, `orientation` avec `showIf` `rtype == 'film'`, libellés `Resistor` / `Résistance`, `sim` `{ model: 'resistor', ohms: '$value', power: '$power' }`, aide FR/EN de Kablix avec trois images). Refait deux fois : mêmes octets (md5 `48c885ee…`).
3. ✅ Dessins : `<svg>` extérieur refait à l'identique (`preserveAspectRatio="none"`, `xmlns:xlink` déclaré car le dessin couché emploie `xlink:href`), `<svg>` imbriqué de Kablix tel quel, `<use>` et ids gardés (uniques, références résolues) ; anneaux `rect19`/`path19`/`path20` (couchée) et `rect19`/`path19-0`/`path20-1` (debout) recolorés selon la valeur ; inscription des boîtiers de puissance dans `text27-6` (`rp1`, R) et `text11` (`rp2`, Ω), texte échappé ; écrasement de la pose debout reproduit (boîte 40 × 35 sur un dessin 40 × 70). Aucun écart au rendu de Kablix sur les 21 captures.
4. ✅ Pattes : `1` puis `2` pour chaque dessin, contrôlées sur une patte dessinée (`rect18`, bouts de `rect146`, `ellipse16`/`ellipse18`, `rect10-3`), sinon le convertisseur s'arrête.
5. ✅ Volume aux cotes réelles, origine au centre du corps au sol : boîtes 15,84 × 2,6 × 8,55 (couchée), 6,68 × 2,6 × 13,8 (debout), 51,6 × 16 × 15 (`rp1`), 28,74 × 10 × 15 (`rp2`) ; anneaux du volume à la couleur de la valeur. Aucune collision.
6. ✅ kompix-core : modèle nommé `resistor` (`resistorSim`, `RESISTOR_HEAT_START` 0,5, bornes `1`/`2`, replis 220 Ω et ¼ W, grillage définitif, puissance moyennée sur le PWM) dans `SIM_MODELS` ; tests `sim-resistor.test.ts` (4), liste de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `resistor.test.ts` (7) : pattes et dessin, dessin = capture au caractère près (21 cas), anneaux des valeurs témoin (995 Ω commenté « Défaut hérité de Kablix »), inscriptions, volume et cotes, paquet (Béta, propriétés, FR, aide, simulation), `PoseDocument`.
8. ✅ Contre-épreuves : seuil d'échauffement à 1 → `sim-resistor` 1 rouge ; anneaux figés sur 220 Ω → 3 rouges ; pattes 1/2 de la couchée inversées → 2 rouges. Rétabli : vert, md5 identique. Paquets `led`, `relais`, `keypad` inchangés (md5).
9. ✅ `docs/bibliotheque.md` (ligne `resistor`, paragraphe, fabrication/tests, titre de section jusqu'à C6v), `roadmap.md` (C6v, suivant proposé : bouton-poussoir), CHANGELOG (Nouveauté / Composants).
10. ✅ Tests : kompix-core 208/208 ; éditeur 176/177 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
11. ℹ️ `resistor` prise de nuit sans Frank (point 184) ; validation Béta et cotes : point 180 ; `rp2` raccourci : point 187.

---

# v2026.10.0.43 (Kompix Editor) — C6u : LED 5 mm en 3D

1. ✅ Sources : capture de `<kablix-led>` dans Kablix (`tools/capture-kablix.mjs`, 15 cas : défaut, 7 couleurs, 7 couleurs retournées) → `components/source/led-capture.json` ; `components/source/led/led.svg` (rendu rouge éteint), `pins.json` (`pinInfo` A x 20, C x 10, y 40) et `shape-logic.mjs` (`shape.mjs` généré). Entre couleurs, seuls changent `#path25` (nom CSS) et `#ellipse28` (couleur de lumière, posée même éteinte).
2. ✅ `packages/kompix-core/scripts/convert-led.ts` → `components/led.kompix` (11 800 octets, 5 fichiers, version `2026.11.0`, Béta juste après `type`, `kind` `led`, `attrs` `{ color: 'red' }`, propriété `color` enum 7 choix défaut `red`, libellés `LED` EN/FR, choix FR Rouge…Violet, `sim` `{ model: 'led', color: '$color' }`, aide FR/EN de Kablix avec image). Refait deux fois : mêmes octets (md5 `b5025001…`).
3. ✅ Dessin : rendu de Kablix tel quel (commentaires retirés), ids de Kablix gardés (uniques, filtres `light1`/`light2` résolus), halo `#g30` gardé caché ; la forme pose la couleur sur `#path25` et `#ellipse28`, couleur inconnue → rouge. Aucun écart au rendu de Kablix pour les 7 couleurs.
4. ✅ Pattes : A puis C, chacune contrôlée au bout bas d'une patte du dessin (`rect19`, `path19`), sinon le convertisseur s'arrête. `flip` : miroir de pose, pas de propriété (point 176).
5. ✅ Volume : 8 pièces (collerette à méplat, corps, 4 tranches de dôme, `patte-A`, `patte-C` sous les pastilles), boîte 5,45 × 5,78 × 35,6, teinte translucide selon `color`. Aucune collision.
6. ✅ kompix-core : modèle nommé `led` (`ledSim`, `LED_COLORS`, `LED_FORWARD_V`, `LED_LIGHT_COLORS` : Vf par couleur, 35 mA, 10 mA, 0,2 mA, PWM, grillage définitif, rôles `anode`/`cathode`) dans `SIM_MODELS` ; tests `sim-led.test.ts` (4), liste de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `led.test.ts` (6) : pattes = `pinInfo` et dessin, flip = miroir de la capture, dessin = capture au caractère près pour les 7 couleurs (comptes, références, ids uniques), volume et cotes, paquet (Béta, propriété, FR, aide, simulation), `PoseDocument` (rouge → bleu).
8. ✅ Contre-épreuves : Vf bleu à 2,0 → `sim-led` 2 rouges et `led` 1 rouge ; `color` ignorée par la forme → convertisseur en erreur, puis (garde-fou levé) 3 tests sur 6 rouges ; A et C inversées dans `pins.json` → convertisseur en erreur, puis (garde-fou levé) 4 tests sur 6 rouges. Rétabli : vert, md5 identique. Paquets `7seg`, `led-bar`, `keypad`, `relais` inchangés (md5).
9. ✅ `docs/bibliotheque.md` (ligne `led`, paragraphe, fabrication/tests), `roadmap.md` (C6u, suivants proposés), CHANGELOG (Nouveauté / Composants).
10. ✅ Tests : kompix-core 204/204 ; éditeur 169/170 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
11. ℹ️ `led` prise de nuit sans Frank (point 177) ; validation Béta et cotes : point 174.

---

# v2026.10.0.42 (Kompix Editor) — C6t : clavier matriciel en 3D

1. ✅ Sources : capture de `<kablix-membrane-keypad>` dans Kablix (`tools/capture-kablix.mjs`, qui relève maintenant aussi la graisse des textes) → `components/source/keypad-capture.json`, les 4 dessins (membrane / touches dures × 3 / 4 colonnes) et `pins.json` dans `components/source/keypad/`.
2. ✅ `packages/kompix-core/scripts/convert-keypad.ts` → `components/keypad.kompix` (37 342 octets, 5 fichiers, version `2026.11.0`, Béta juste après `type`, `kind` `passive`, `attrs` `{ columns: '4', hardkeys: '' }`, propriétés `hardkeys` (bool) puis `columns` (3/4), `sim` `{ model: 'keypad', columns: '$columns' }`, libellés `Membrane keypad` / `Clavier à membrane`, aide FR/EN de Kablix avec image). Forme calculée : `shape-logic.mjs` + `VARIANTS` injectées → `shape.mjs`. Refait deux fois : mêmes octets (md5 `4e9ae861…`).
3. ✅ Traitement du dessin : attributs d'interaction de `wireKeys` retirés (`tabindex`, classes `key`), style des textes figé en attributs (sans-serif, graisse 300, `pointer-events="none"`), dégradés suivis par `xlink:href`, transformations `translate`/`matrix`/`scale`/`rotate` cumulées.
4. ✅ Pattes : R1..R4 + C1..C3 (7) en 3 colonnes, + C4 (8) en 4 colonnes, au pas de 2,54 sur y 320, contrôlées chacune sur une pastille du dessin (≤ 0,1 px par axe, sinon le convertisseur s'arrête). En touches dures, pastilles libres relevées : (70, 320) et (150, 320) en 3 col, (99,94, 320,04) et (189,94, 320,04) en 4 col.
5. ✅ Volume : membrane (support, touches, nappe, connecteur percé au droit des pattes, broches) 22 / 27 pièces ; touches dures (carte, bande, touches `#424242`, broches) 21 / 26 pièces. Touches triées = étiquettes de la simulation. Aucune collision.
6. ✅ kompix-core : modèle nommé `keypad` (`keypadSim`, lignes R1..R4, colonnes C1..C3/C4, étiquettes, contact idéal à tirage haut, appui minimal 150 ms, `roles`) dans `SIM_MODELS` ; tests `sim-keypad.test.ts`, liste de `led-chain.test.ts` complétée.
7. ✅ Tests éditeur `keypad.test.ts` (5) : pattes = capture et pastilles, dessin = capture (comptes, attributs retirés, références, ids uniques), volume, paquet, `PoseDocument` (4 → 3 colonnes puis `hardkeys`). Rendu Chrome hors Kablix : boîtes des touches = `VARIANTS` à 0,00 px, style des textes = capture.
8. ✅ Contre-épreuves : étiquettes indexées `r*n+c` → rouge ; patte décalée dans `pins.json` → convertisseur en erreur et test rouge ; `hardkeys` ignoré → 4 tests sur 5 rouges. Rétabli : vert, md5 identique. Paquets `7seg`, `lcd`, `pca9685` inchangés (md5).
9. ✅ `docs/bibliotheque.md` (ligne `keypad`, paragraphe, fabrication/tests), `roadmap.md` (C6t), CHANGELOG (Nouveauté / Composants).
10. ✅ Tests : kompix-core 200/200 ; éditeur 163/164 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.
11. ℹ️ `keypad` pris de nuit sans Frank (point 172) ; validation Béta et cotes : point 166.

---

# v2026.10.0.41 (Kompix Editor) — C6s : pilote PWM PCA9685 en 3D

1. ✅ Capture du rendu de Kablix (`tools/capture-kablix.mjs` lancé depuis Kablix-mecatronique, cas `pca9685`) → `components/source/pca9685-capture.json` : 54 pattes de `pca9685Pins()`, cadre 300 × 200. Pas de `pinScale`. Kablix non modifié.
2. ✅ Sources : `components/source/pca9685/pca9685.svg` (le `<svg>` de l'élément tel quel, 638 036 octets) et `pins.json`.
3. ✅ Modèle de simulation `pca9685` dans `packages/kompix-core/src/sim.ts` : `ResolvedPca9685`, `pca9685Sim(pads)` → adresse 0x40 | pads, General Call, SWRST 0x06, 16 canaux, registres (base 0x06, pas de 4, bit 0x10), 20 000 µs, 4,5–5,5 V, surtension `burn`, 0,2 A par servo, rails de `PCA9685_STRIPS`, rôles (`pwm` en tableau de 16). Nouveau type de champ `bool` ; `validateSim` aplatit les rôles en tableau. Tests `packages/kompix-core/test/sim-pca9685.test.ts` (4) ; liste des modèles de `led-chain.test.ts` complétée.
4. ✅ `packages/kompix-core/scripts/convert-pca9685.ts` → `components/pca9685.kompix` (191 239 octets, version `2026.11.0`, Béta, `kind` `i2c-pwm`, propriétés `ad0`…`ad5` bool cochées, `attrs` de Kablix gardés, `sim` `{ model: 'pca9685', ad0: '$ad0'… }`, libellés `16-channel PWM driver (PCA9685)` / `Pilote PWM 16 canaux (PCA9685)`, aide FR/EN de Kablix et ses deux images). Dessin contrôlé par chaînes exactes (`checkDrawing`) ; 54 terminaux Fritzing associés aux pattes à moins de 0,103 px, en bijection (`checkTerminals`). Refait deux fois : mêmes octets (md5 `2c3433e9…`).
5. ✅ Volume : carte `#044b7f` 68,47 × 48,16 × 1,6 au contour de `path114` (807 points) percée de 5 trous, Grove, bornier et deux vis, puce, 16 embases centrées sur Pn.5V, 54 broches (48 debout, GND/VCC/SDA/SCL couchées jusqu'au Grove, GND.2/V+ couchées du bornier à la pastille). Boîte 71,12 × 48,16 × 12,1. Aucune collision.
6. ✅ Infobulle de simulation de l'éditeur (`main.ts`) : « pca9685 — I²C 0x7F · 16 PWM ».
7. ✅ Tests `packages/kompix-editor/test/pca9685.test.ts` (6) : pastilles = `pca9685Pins()` au px près et dans l'ordre ; terminaux Fritzing recalculés indépendamment, un par patte ; dessin = `<svg>` de la capture tel quel, viewBox imbriqué, références résolues, comptes `<use>`/`<text>`/dégradés = capture ; volume (carte et 5 trous, embases, broches au droit des pastilles, aucune collision) ; paquet v2 valide, Béta, six `bool`, libellés FR, aide ; `resolveSim` 0x7F défaut, 0x40 tout décoché, rôles et rails sur des pattes existantes ; chargement `PoseDocument` et réglage d'une propriété.
8. ✅ Contre-épreuves : (a) bit AD5 pris pour le bit 4 dans `sim.ts` → `sim-pca9685` 3/4 rouge, `pca9685.test` 1/6 rouge ; (b) rangée du bas dans l'ordre du haut (P9 à x = 240) dans `pins.json`, paquet refait → `pca9685.test` 3/6 rouge ; (c) `GND.2` retiré du rail de masse → `sim-pca9685` 1/4 rouge, `pca9685.test` 1/6 rouge ; rétabli → tout vert, `pca9685.kompix` identique octet pour octet (md5 `2c3433e9…`).
9. ✅ Paquets existants intacts (md5 avant/après : `relais` `e39ac736…`, `tilt` `2ebccf87…`, `flame` `a13759f2…`).
10. ✅ `npm test` : kompix-core 195/195 ; kompix-editor 158/159 (échec connu `led-strip.kompix`, point 29, non touché). `npm run typecheck` et `npm run build` verts.
11. ✅ Doc : `docs/bibliotheque.md` (ligne `pca9685` et paragraphe de choix), `roadmap.md` (C6s fait, suivant proposé `keypad`), `CHANGELOG.md`.
12. ℹ️ Cotes, volume simplifié, désaccord bool/chaîne, pistes internes en `rails`, effet « Boum » non porté : points ⏳ 156 à 165.

---

# v2026.10.0.40 (Kompix Editor) — C6r : relais en 3D

1. ✅ Capture du rendu de Kablix (`tools/capture-kablix.mjs` lancé depuis Kablix-mecatronique, cas `relais` et `relais?voltage=12`) → `components/source/relais-capture.json` : 6 pattes B1 (30 ; 10), NF (10 ; 20), Com.1 (70 ; 20), NO (10 ; 40), Com.2 (70 ; 40), B2 (30 ; 50), cadre non entier 80,0002 × 60,0003. Pas de `pinScale`. Kablix non modifié.
2. ✅ `tools/capture-kablix.mjs` étendu : relève le style CALCULÉ des `<text>` (police, centrage, couleur, `pointer-events`), car la CSS du shadowRoot ne suit pas le dessin hors de Kablix.
3. ✅ Sources : `components/source/relais/relais.svg` (le `<svg>` de l'élément à 5 V, tel quel), `pins.json`, `shape-logic.mjs` (logique de la forme calculée ; `shape.mjs` généré par le convertisseur).
4. ✅ Modèle de simulation `relais` dans `packages/kompix-core/src/sim.ts` : `ResolvedRelais`, `RELAIS_VOLTAGES`, `relaisSim(voltage)` → bobine 0,2 W, `ohms` = U² / 0,2, `pullInRatio` 0,8, `flyback: 'required'`, repli 5 V ; rôles `b1`, `b2`, `com` = `Com.1`, `com2` = `Com.2`, `nf`, `no`. Champ `voltage` obligatoire, pris dans la liste. Tests `packages/kompix-core/test/sim-relais.test.ts` (4) ; liste des modèles de `led-chain.test.ts` complétée.
5. ✅ `packages/kompix-core/scripts/convert-relais.ts` → `components/relais.kompix` (14 039 octets, version `2026.11.0`, Béta, `kind` `relay`, propriété `voltage` 3/5/6/9/12/24 défaut 5, `sim` `{ model: 'relais', voltage: '$voltage' }`, libellés `Relay OMRON G5V` / `Relais OMRON G5V`, aide FR/EN de Kablix avec image). Dessin contrôlé par chaînes exactes (`checkDrawing`) ; chaque trait de patte vérifié bout à bout (pastille et intérieur du boîtier). Refait deux fois : mêmes octets (md5 `e39ac736…`).
6. ✅ Forme calculée : seule la ligne « <volts>VDC » suit `voltage` (repli 5 comme `render()`), dessin, pattes et volume fixes ; style des textes reporté en attributs (`Consolas, monospace`, `middle`, `#d6d6d6`, `pointer-events="none"`).
7. ✅ Volume : boîtier `#252525` 12,056 × 7,282 × 9,6 aux coins arrondis (r 0,254, 4 segments), 6 pattes plates de section 0,508 couchées au sol, de la pastille à la face du boîtier, couleurs des dégradés. Boîte 15,24 × 10,16 × 9,6. Aucune collision.
8. ✅ Tests `packages/kompix-editor/test/relais.test.ts` (6) : pastilles = `pinInfo` au px près, dessin 5 V et 12 V = rendu de Kablix élément par élément (style ajouté retiré puis contrôlé contre le style calculé), volume identique à 5 et 24 V, pattes au droit des pastilles et sur la face du boîtier, paquet v2 valide et Béta, libellés FR, `resolveSim` → `relais`, chargement et changement de tension dans `PoseDocument`.
9. ✅ Contre-épreuves : (a) rôle `com2` pointé sur `Com` → `relais.test` 5/6 rouge ; (b) noms NF et NO échangés dans le paquet → 4/6 rouge ; (c) inscription figée à `5VDC` → 4/6 rouge ; rétabli → 6/6 vert, `relais.kompix` identique octet pour octet (md5 `e39ac736…`). Variante (b0), NF et NO permutés dans la table des pattes du convertisseur : refusée par le convertisseur lui-même.
10. ✅ Paquets existants refaits = mêmes octets (md5 avant/après : `tilt` `2ebccf87…`, `heartbeat` `1d5f4071…`, `led-bar` `189381d8…`).
11. ✅ `npm test` : kompix-core 191/191 ; kompix-editor 152/153 (échec connu `led-strip.kompix`, point 29, non touché). `npm run typecheck` et `npm run build` verts.
12. ✅ Doc : `docs/bibliotheque.md` (ligne `relais` et paragraphe de choix), `roadmap.md` (C6r fait, suivant `pca9685` non commencé), `CHANGELOG.md` (Nouveauté, Composants).
13. ℹ️ Les traits des pattes vont déjà de la pastille jusque DANS le boîtier : aucune prolongation, les barres du volume s'arrêtent sur sa face. Section 0,508 (trait de 2 px exacts) au lieu de 0,51 ; bout des traits à ≈ 0,003 px des pastilles.
14. ⏳ Validation Béta et cotes : point 146 ; hauteur : point 147 ; pattes couchées : point 148 ; inscription : point 149 ; vue interne : point 150 ; Kablix : point 151 ; idée de la scène 3D : point 152 ; ES/ZH : point 153 ; choix du lot : point 154 ; capture étendue : point 155.

---

# v2026.10.0.39 (Kompix Editor) — C6q : capteur d'inclinaison en 3D

1. ✅ Capture du rendu de Kablix (`tools/capture-kablix.mjs` lancé depuis Kablix-mecatronique, cas `tilt-switch`, `tilted` faux) → `components/source/tilt-capture.json` : 3 pattes GND (100 ; 20), VCC (100 ; 30), OUT (100 ; 40), cadre non entier 105,82864 × 60. Pas de `pinScale`. Kablix non modifié (`git status` vide).
2. ✅ Sources : `components/source/tilt/tilt.svg` (le `<svg>` imbriqué de la capture, tel quel : les deux commentaires de retouche y sont déjà absents) et `pins.json`.
3. ✅ Modèle de simulation `tilt` dans `packages/kompix-core/src/sim.ts` : `ResolvedTilt`, `tiltSim()` → `{ model: 'tilt', output: 'digital', activeHigh: true, roles: { gnd: 'GND', vcc: 'VCC', out: 'OUT' } }`, aucun champ (commentaire citant `sim.mts` et `el.tilted`). `pir` non réutilisé (déclenchement et ordre de pattes différents). Tests `packages/kompix-core/test/sim-tilt.test.ts` (rôles, actif haut, `pir` inchangé, champs `sticky`/`state` refusés, patte OUT absente refusée) ; liste des modèles de `led-chain.test.ts` complétée.
4. ✅ `packages/kompix-core/scripts/convert-tilt.ts` → `components/tilt.kompix` (11 799 octets, version `2026.11.0`, Béta, `kind` `digital-source`, sans propriété ni `attrs`, `sim` `{ model: 'tilt' }`, libellés `Tilt sensor` / `Capteur d'inclinaison`, aide FR/EN de Kablix avec image). Géométrie contrôlée par chaînes exactes du dessin (`checkDrawing`) ; lecteur de tracés étendu au `L` implicite après `M` (pattes `path41`, `path63`). Refait deux fois : mêmes octets (md5 `2ebccf87…`).
5. ✅ Volume : carte au contour de `path24` (4 trous, tous les sous-tracés lus), 2 résistances CMS (`g45`, `g52`, matrice 1,0322 composée) et leurs bornes en plaques de 0,6, corps `capteur` en prisme diagonal au contour de `path66` (9,39 × 8,92, hauteur 4,56 = petit côté, base à 2,2 sur les CMS), pattes `patte-capteur-1/2` en barres de 0,6 sous le corps, 3 broches coudées (embase 1,72 × 1,72 × 2,5, tige 0,64 × 0,64 de 6,15) dans l'ordre GND, VCC, OUT. Boîte 23,18 × 14,58 × 6,76. Aucune collision.
6. ✅ SVG retouché : nettoyage minimal (commentaires et lignes vides) ; classes `tilt-shape`, groupes vides `g66`–`g68`, clipPath `d`/`c` dans `g52` et cercles de rayon nul de `g38` gardés (le 2D suit le rendu de Kablix élément par élément). Le dessin de Kablix reste intouché.
7. ✅ Tests `packages/kompix-editor/test/tilt.test.ts` (5) : pastilles = `pinInfo` au px près, dessin = rendu de Kablix élément par élément (cadre 105,82864 × 60), volume (4 trous, corps sur le contour de `path66`, pattes, résistances, broches à l'est au droit des pastilles, aucune collision), paquet v2 valide et Béta, `resolveSim` → `tilt`, chargement dans `PoseDocument`.
8. ✅ Contre-épreuves : (a) rôle `out` de `tiltSim` pointé sur `DO` → `sim-tilt` 0/2 et `tilt.test` 4/5, rouges ; (b) broches à l'ouest → `tilt.test` 4/5 rouge ; broches dans l'ordre VCC, GND, OUT → 4/5 rouge ; rétabli → vert, `tilt.kompix` identique octet pour octet (md5 `2ebccf87…`).
9. ✅ Paquets existants refaits = mêmes octets (md5 avant/après : `heartbeat` `1d5f4071…`, `ntc-temp` `fd552001…`, `pir` `9afc4efa…`).
10. ✅ `npm test` : kompix-core 187/187 ; kompix-editor 146/147 (échec connu `led-strip.kompix`, point 29, non touché). `npm run typecheck` et `npm run build` verts.
11. ✅ Doc : `docs/bibliotheque.md` (ligne `tilt` et paragraphe de choix), `roadmap.md` (C6q fait, suivant `relais` non commencé), `CHANGELOG.md` (Nouveauté, Composants).
12. ℹ️ Écarts sub-pixel des broches (dessin de Frank non touché) : embases GND/VCC/OUT décalées de 0,039 / 0,036 / −0,001 px de leur pastille, tige OUT de 0,068 px, embase GND haute de 6,77 px au lieu de 6,76. Petit côté du corps mesuré 4,56 (entre les grands côtés) et non 4,2 (coin à coin du petit côté droit).
13. ⏳ Choix de `tilt` comme lot suivant fait sans Frank (point 124) ; validation Béta, cotes, prisme, trous et CMS : points 138 à 141 ; aide EN périmée : point 142 ; Kablix : point 143 ; idée de la scène 3D : point 144 ; ES/ZH : point 145.

---
# v2026.10.0.38 (Kompix Editor) — C6p : capteur de pouls en 3D

1. ✅ Capture du rendu de Kablix (`tools/capture-kablix.mjs`, cas `heart-beat-sensor`) → `components/source/heartbeat-capture.json` : 3 pattes GND (100 ; 20), VCC (100 ; 30), OUT (100 ; 40), cadre 110 × 85. Pas de `pinScale`.
2. ✅ Sources : `components/source/heartbeat/heartbeat.svg` (le `<svg>` imbriqué de la capture, tel quel) et `pins.json`.
3. ✅ Modèle de simulation `heartbeat` dans `packages/kompix-core/src/sim.ts` : `ResolvedHeartbeat`, `heartbeatSim()`, `heartbeatLevel(s, bpm, ms)`, pattes fixes (`gnd` GND, `vcc` VCC, `out` OUT), constantes de `pulseWaveform` de Kablix (0 à 200 bpm, 72 par défaut, base 0,6, amplitude 0,15, pic systolique 0,16/0,1, onde dicrotique 0,42/0,1 × 0,35, ligne plate 0,08, horloge réelle), aucun champ. Liste des modèles mise à jour dans `led-chain.test.ts`.
4. ✅ `packages/kompix-core/scripts/convert-heartbeat.ts` → `components/heartbeat.kompix` (9 632 octets, version `2026.11.0`, Béta, `kind` `analog-source`, sans propriété, `attrs` `{ bpm: '72' }`, `sim` `{ model: 'heartbeat' }`, libellés `Heart-beat sensor` / `Capteur de pouls`, aide FR/EN de Kablix avec image). Refait deux fois : mêmes octets (md5 `1d5f4071…`).
5. ✅ Dessin contrôlé par chaînes exactes ; SVG nettoyé a minima, groupe vide `g26` gardé.
6. ✅ Volume, 20 pièces : carte percée de 2 trous ; LED couchée et collerette ; 2 pattes de LED ; élément sud hors de la carte et ses 2 pattes ; 2 résistances CMS et 4 bornes en plaques de 0,6 ; 3 embases et 3 broches coudées vers l'est au pas de 2,54. Aucune collision.
7. ✅ Tests : `packages/kompix-core/test/sim-heartbeat.test.ts` (3, dont l'égalité avec `pulseWaveform` recopiée de Kablix) et `packages/kompix-editor/test/heartbeat.test.ts` (5).
8. ✅ Contre-épreuves : rôle `out` → `AO` (tests de sim rouges, conversion refusée), broches à l'ouest (test du volume rouge), ordre VCC/GND/OUT (rouge). Code rétabli, tout vert, md5 identique.
9. ✅ `npm test` : kompix-core 185/185, kompix-editor 141/142 (seul échec : `led-strip`, connu, point 29). `npm run typecheck` et `npm run build` verts. `ntc-temp`, `pir` et `photoresistor` refaits : mêmes octets.
10. ✅ Doc : `docs/bibliotheque.md`, `roadmap.md`, `CHANGELOG.md`.
11. ⏳ Pose de la LED, nature de l'élément sud, CMS et cotes choisies sans Frank (points 131 à 134).
12. ℹ️ Aucun écart au rendu de Kablix : pattes et dessin identiques. Rien modifié dans Kablix. Fins de ligne LF. Choix du composant fait de nuit, sans Frank (point 124).

---

# v2026.10.0.37 (Kompix Editor) — C6o : capteur de température NTC en 3D

1. ✅ Capture du rendu de Kablix (`tools/capture-kablix.mjs`, cas `ntc-temperature-sensor`) → `components/source/ntc-temp-capture.json` : 3 pattes, cadre 145,24001 × 77,485306.
2. ✅ Sources : `components/source/ntc-temp/ntc-temp.svg` (le `<svg>` imbriqué de la capture, tel quel) et `pins.json` (GND 140 ; 30, VCC 140 ; 40, OUT 140 ; 50).
3. ✅ Modèle de simulation `ntc-temp` dans `packages/kompix-core/src/sim.ts` : `ResolvedNtcTemp`, `ntcTempSim()`, pattes fixes (`gnd` GND, `vcc` VCC, `out` OUT), constantes de `ntc-temperature-sensor-element.mts` (R0 10 kΩ, T0 298,15 K, B 3950 K, Rsérie 10 kΩ, −55 à +125 °C), aucun champ. Liste des modèles mise à jour dans `led-chain.test.ts`.
4. ✅ `packages/kompix-core/scripts/convert-ntc-temp.ts` → `components/ntc-temp.kompix` (11 540 octets, version `2026.11.0`, Béta, `kind` `analog-source`, sans propriété, `sim` `{ model: 'ntc-temp' }`, libellés `NTC temperature sensor` / `Capteur de température (NTC)`, aide FR/EN de Kablix avec image). Refait plusieurs fois : mêmes octets (md5 `fd552001…`).
5. ✅ Dessin contrôlé par chaînes exactes (carte, perle, pastilles, résistance, groupes de broches et leurs `translate`) ; SVG nettoyé a minima (commentaires, lignes vides), restes de retouche vides gardés.
6. ✅ Volume, 13 pièces : carte 23,92 × 18,99 × 1,6 percée de 12 trous ; perle `ntc` hors de la carte côté ouest ; `patte-ntc-1/2` droites ; résistance et 2 bornes en plaques de 0,6 ; 3 embases et 3 broches coudées vers l'est au pas de 2,54. Aucune collision.
7. ✅ Tests : `packages/kompix-core/test/sim-ntc-temp.test.ts` (3) et `packages/kompix-editor/test/ntc-temp.test.ts` (5).
8. ✅ Contre-épreuves : rôle `out` → `AO` (tests de sim rouges), broches à l'ouest (test du volume rouge), ordre VCC/GND/OUT (rouge). Code rétabli, tout vert, md5 identique.
9. ✅ `npm test` : kompix-core 182/182, kompix-editor 136/137 (seul échec : `led-strip`, connu, point 29). `npm run typecheck` et `npm run build` verts. `pir`, `photoresistor` et `sound` refaits : mêmes octets.
10. ✅ Doc : `docs/bibliotheque.md`, `roadmap.md`, `CHANGELOG.md`.
11. ℹ️ Rien modifié dans Kablix. Fins de ligne LF. Choix du composant fait de nuit, sans Frank (point 124).

---

# v2026.10.0.36 (Kompix Editor) — C6n : capteur de lumière en 3D

1. ✅ Capture Kablix `components/source/photoresistor-capture.json` (cas `photoresistor-sensor`, balise `kablix-photoresistor-sensor`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
2. ✅ Source `components/source/photoresistor/` : `photoresistor.svg` (le `<svg>` imbriqué de la capture, copié tel quel : dessin retouché `externe/photoresistor.svg` rendu au repos, LED de simulation absentes), `pins.json` (`pinInfo` : VCC (180 ; 20), GND (180 ; 30), DO (180 ; 40), AO (180 ; 50) — pattes à l'EST, noms courts, ordre propre, ni celui de la flamme, ni du gaz, ni du son).
3. ✅ Pas de `pinScale` (absent de l'entrée `photoresistor` du catalogue) : pattes brutes, cadre non entier 185,38074 × 66,60199.
4. ✅ SVG retouché nettoyé a minima par le script (le fichier source reste la copie exacte de la capture) : nœuds texte parasites `false` des `<defs>` retirés ; pas de commentaire de retouche dans le rendu capturé ; aucun `xlink:href`, donc pas de `xmlns:xlink`. `ledFilter` (LED de simulation) et `clipPath37` inutilisés gardés dans les `<defs>` : la comparaison élément par élément reste exacte. `opacity:0.85` de chaque élément gardée dans le 2D ; le volume prend les `fill` bruts. Le dessin de Kablix n'est pas touché.
5. ✅ `packages/kompix-core/scripts/convert-photoresistor.ts` → `components/photoresistor.kompix` (9 959 octets, version `2026.11.0`, Béta, `kind` `ao-do-sensor`, `attrs` `{ sensitivity: "50" }`, `params` `sensitivity` nombre 0–100 pas 1 défaut 50, `Sensitivity (%)` / `Sensibilité (%)`) : `sim` `{ model: 'ao-do-sensor', sensitivity: '$sensitivity', aout: 'AO', dout: 'DO' }`, libellés EN/FR (`Light sensor` / `Capteur de lumière`), aide FR/EN de Kablix avec image. Refait deux fois : mêmes octets (md5 `0fd4c9e5…`).
6. ✅ Modèle `ao-do-sensor` repris SANS modification ; script autonome, aucune factorisation. `flame.kompix`, `gas-sensor.kompix` et `sound.kompix` inchangés (md5 contrôlés avant/après).
7. ✅ Volume, à l'échelle du dessin (10 px = 2,54) : `carte` `#1c2546` 35,40 × 16,01 × 1,6 au contour de `path33`, trois trous (ellipses Ø 1,79 en (27,98 ; 9,86) et (27,98 ; 60,29), trou de fixation Ø 3,93 en (128,73 ; 34,06), polygones à 32 côtés) ; `ldr` `#cc4247` hors de la carte côté ouest (voir point 119) ; `patte-ldr-1/2` `#a8b6ba` ; `potentiometre` `#466fb5` 8,36 × 8,36 × 5 (`rect62`) et sa `vis` `#bcc2d5` Ø 3,42 × 0,3 (`circle62`) ; `comparateur` `#29261c` 4,19 × 6,07 × 1,5 (`rect61`) ; `cms-1…6` (`rect48`, `rect49`, `rect44`, `rect50`, `path45`, `path47`) et `led-alim`, `led-do` (`rect52`, `rect54`, `#fffefe`) en plaques de 0,6 ; 4 broches coudées dans l'ordre de `pinInfo` : `embase-<nom>` `#433b38` 1,71 × 1,71 × 2,5 (`path69` des groupes `g1`, `g1-9`, `g1-2`, `g1-7`, translate(0, 10 i) appliqué), `broche-<nom>` `#9f9f9f` 0,64 × 0,64 couchée à mi-hauteur de l'embase, de sa face EST jusqu'au droit de la pastille (5,67 de long), au pas de 2,54. 23 pièces, aucune collision. Géométrie contrôlée par le script (chaînes exactes du dessin).
8. ℹ️ Trou de fixation : suit `path33` (centre 128,72664) ; l'anneau `path64` qui l'entoure est centré en 129,44407, décalé de 0,72 px à l'est. Anneau plat, non repris (le test vérifie que le trou n'est pas au centre de l'anneau). Les anneaux `ellipse37`/`ellipse38` (x 28,49) sont eux aussi décalés d'environ 0,5 px des petits trous (x 27,98). Groupes `g74`…`g77` vides : ignorés.
9. ✅ Tests `packages/kompix-editor/test/photoresistor.test.ts` (5) : pastilles = `pinInfo` au px près, ordre VCC, GND, DO, AO, à l'est, sans mise à l'échelle ; dessin = rendu de Kablix élément par élément (au moins 60 éléments), cadre 185,38074 × 66,60199, aucun `scale(`, opacité gardée ; volume (carte, trois trous aux centres de `path33`, photorésistance entièrement à l'ouest du bord de la carte, pattes de sa face est au centre des pastilles, potentiomètre et vis, comparateur, CMS, LED, embases et tiges côté est au droit des pastilles, au pas de 2,54, aucune collision) ; v2 valide, Béta, propriété, libellé FR, `resolveSim` (sensibilité 50 puis 20, rôles `aout` = `AO`, `dout` = `DO`, tous sur des pattes existantes) ; chargement dans `PoseDocument`.
10. ✅ Contre-épreuve (a) : `aout`/`dout` retirés du `sim` → la validation du script refuse déjà le paquet (« needs a pin named AOUT/DOUT ») ; paquet falsifié directement (sim sans `aout`/`dout`) → test de simulation rouge. Rétabli.
11. ✅ Contre-épreuve (b) : pattes dans l'ordre du son (AO, GND, VCC, DO aux mêmes positions) → tests des pastilles et de l'éditeur rouges. Rétabli → 5/5 vert, paquet identique octet pour octet (md5 `0fd4c9e5…`).
12. ✅ `npm test` : kompix-core 179/179 ; kompix-editor 131/132 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
13. ✅ Doc : `docs/bibliotheque.md` (ligne `photoresistor`, paragraphe de choix, titre de section C6n) ; `roadmap.md` (C6n fait, famille `ao-do-sensor` complète, suivants proposés) ; CHANGELOG (Nouveauté, Composants).
14. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 118) ; pose de la photorésistance (point 119) ; hauteurs (point 120) ; CMS (point 121) ; remplacement côté Kablix (point 122) ; ES/ZH (point 123) ; lot suivant (point 124).
15. ℹ️ Aucun écart au rendu Kablix au repos : les deux LED (alimentation verte, DO rouge) et leur halo `ledFilter` n'apparaissent qu'en simulation ou en détection ; le curseur `Lumière` est hors du `svg` de l'élément. Ne pas confondre avec `ldr` (photorésistance nue, hors lot).
16. ✅ Fins de ligne : script et test ramènent `\r\n` à LF (source SVG et fiches d'aide) ; fichiers du lot écrits en LF.
17. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.35 (Kompix Editor) — C6m : capteur de son en 3D

1. ✅ Capture Kablix `components/source/sound-capture.json` (cas `small-sound-sensor`, balise `kablix-small-sound-sensor`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
2. ✅ Source `components/source/sound/` : `sound.svg` (le `<svg>` imbriqué de la capture, copié tel quel : dessin retouché `externe/sound.svg` rendu au repos, LED de simulation absentes), `pins.json` (`pinInfo` : AOUT (10 ; 20), GND (10 ; 30), VCC (10 ; 40), DOUT (10 ; 50) — pattes à l'ouest, ordre propre, ni celui de la flamme ni celui du gaz).
3. ✅ Pas de `pinScale` (absent de l'entrée `sound` du catalogue) : pattes brutes, cadre 150 × 70.
4. ✅ SVG retouché nettoyé a minima par le script (le fichier source reste la copie exacte de la capture) : `xmlns:xlink` déclaré (motifs `pattern77`/`pattern78` vers `pin-pattern`, broches `<use xlink:href="#header-pin">`), nœuds texte parasites `false` retirés ; pas de commentaire de retouche dans le rendu capturé. `<defs>` imbriqués gardés tels quels. Le filtre `ledFilter`, rangé dans les `<defs>` du dessin, est gardé (inutilisé au repos) : la comparaison élément par élément reste exacte. Le dessin de Kablix n'est pas touché.
5. ✅ Décalage du groupe `g78` (`translate(-10,-10)`) : lu et contrôlé dans le dessin, appliqué par `gx`/`gy` à toutes les cotes relevées dans les tracés avant le calcul du volume. Broches : transformations des `<use>` composées (`x`/`y` du `<use>`, puis `matrix(1.0006,…)`, puis −10) ; la dernière (DOUT) est décalée de 0,035 px au sud dans le dessin, embase reprise à sa place exacte, tige alignée sur la pastille. Groupes `g74`…`g77` (petits `translate` verticaux) vides dans le rendu : sans effet.
6. ✅ `packages/kompix-core/scripts/convert-sound.ts` → `components/sound.kompix` (10 838 octets, version `2026.11.0`, Béta, `kind` `ao-do-sensor`, `attrs` `{ sensitivity: "50" }`, `params` `sensitivity` nombre 0–100 pas 1 défaut 50, `Sensitivity (%)` / `Sensibilité (%)`) : `sim` `{ model: 'ao-do-sensor', sensitivity: '$sensitivity' }`, libellés EN/FR (`Sound sensor` / `Capteur de son`), aide FR/EN de Kablix avec image. Refait deux fois : mêmes octets (md5 `cb9367f7…`).
7. ✅ Modèle `ao-do-sensor` repris SANS modification ; script autonome, aucune factorisation. `flame.kompix` et `gas-sensor.kompix` refaits : identiques octet pour octet (md5 `a13759f2…`, `45b1d3b5…`).
8. ✅ Volume, à l'échelle du dessin (10 px = 2,54) : `carte` `#931917` 28,72 × 12,81 × 1,6 au contour de `path32` (encoche est aux coins arrondis échantillonnés, trou de fixation Ø 4,28 en polygone à 32 côtés) ; `micro` `#d6d6d2` cylindre Ø 5,74 × 5 au cercle `circle73`, posé sur la carte au-dessus de l'encoche (voir point 113) ; `puce` `#3b3838` 3,53 × 3,96 × 1,5 (`rect34`) ; `potentiometre` `#4875ce` 7,17 × 3,61 × 5 (`rect39`) et sa `vis` `#f1d99f` Ø 1,17 × 0,3 dessus (`circle40`) ; `led-alim`, `led-dout` (`rect41`, `rect44`) et `resistance-1…6` (`rect47`…`rect62`) en plaques 2,9 × 1,2 × 0,6 ; 4 broches coudées dans l'ordre de `pinInfo` : `embase-<nom>` `#433b38` 1,66 × 1,66 × 2,5 (`path30` à sa place composée), `broche-<nom>` `#9f9f9f` 0,64 × 0,64 couchée à mi-hauteur de l'embase, de sa face OUEST jusqu'au droit de la pastille (5,94 de long), au pas de 2,54. 21 pièces, aucune collision. Géométrie contrôlée par le script (chaînes exactes du dessin).
9. ✅ Tests `packages/kompix-editor/test/sound.test.ts` (5) : pastilles = `pinInfo` au px près, ordre AOUT, GND, VCC, DOUT, à l'ouest, sans mise à l'échelle ; dessin = rendu de Kablix élément par élément, cadre 150 × 70, seul `scale(-1)` celui du dessin (`rect33`) ; volume (carte avec encoche vide et trou au centre dessiné, micro au centre DESSINÉ, puce, potentiomètre et vis, CMS, embases et tiges côté ouest au droit des pastilles, au pas de 2,54, aucune collision) ; v2 valide, Béta, propriété, libellé FR, `resolveSim` (sensibilité 50 puis 20, rôles sur des pattes existantes) ; chargement dans `PoseDocument`.
10. ✅ Contre-épreuve (a) : décalage du groupe oublié (`G` = 0) → test du volume rouge ; rétabli → vert, md5 identique.
11. ✅ Contre-épreuve (b) : pattes dans l'ordre du gaz (AOUT, DOUT, GND, VCC) → tests des pastilles, du volume et de l'éditeur rouges ; rétabli → 5/5 vert, paquet identique octet pour octet (md5 `cb9367f7…`).
12. ✅ `npm test` : kompix-core 179/179 ; kompix-editor 126/127 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
13. ✅ Doc : `docs/bibliotheque.md` (ligne `sound`, paragraphe de choix, titre de section C6m) ; `roadmap.md` (C6m fait ; lumière `photoresistor` suivant naturel) ; CHANGELOG (Nouveauté, Composants).
14. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 112) ; place du micro (point 113) ; hauteurs (point 114) ; CMS (point 115) ; remplacement côté Kablix (point 116) ; ES/ZH (point 117).
15. ℹ️ Aucun écart au rendu Kablix au repos : les deux LED (alimentation, D0) et leur halo `ledFilter` n'apparaissent qu'en simulation ou en détection ; le curseur `Son` est hors du `svg` de l'élément. Fiche d'aide FR de Kablix : sa table des propriétés cite encore `state` (Wokwi) et non `sensitivity` — copiée telle quelle, à corriger dans Kablix si Frank le veut.
16. ✅ Fins de ligne : script et test ramènent `\r\n` à LF (source SVG et fiches d'aide).
17. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.34 (Kompix Editor) — C6l : capteur de gaz en 3D

1. ✅ Capture Kablix `components/source/gas-sensor-capture.json` (cas `gas-sensor`, balise `kablix-gas-sensor`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
2. ✅ Source `components/source/gas-sensor/` : `gas-sensor.svg` (le `<svg>` imbriqué de la capture, copié tel quel : dessin retouché `externe/gas-sensor.svg` tel que rendu au repos, LED de simulation absentes), `pins.json` (`pinInfo` : AOUT (140 ; 20), DOUT (140 ; 30), GND (140 ; 40), VCC (140 ; 50) — ordre inverse du capteur de flamme).
3. ✅ Pas de `pinScale` : l'entrée `gas-sensor` du catalogue de Kablix n'en a pas. Pattes brutes, cadre 150 × 70, aucune mise à l'échelle (le traitement de C6k ne s'applique pas).
4. ✅ SVG retouché nettoyé a minima par le script (le fichier source reste la copie exacte de la capture) : `xmlns:xlink` déclaré à la racine (le motif `pattern1` renvoie à `#a` par `xlink:href`), nœuds texte parasites `false` retirés de `<defs>`, commentaire de retouche retiré, `<svg>` imbriqué (même viewBox) aplati dans `<g id="gas-sensor">`. Le filtre `gasLedGlow` (LED de simulation seulement) n'est pas repris. Le dessin de Kablix n'est pas touché.
5. ✅ `packages/kompix-core/scripts/convert-gas-sensor.ts` → `components/gas-sensor.kompix` (8 840 octets, version `2026.11.0`, Béta, `kind` `ao-do-sensor`, `attrs` `{ sensitivity: "50" }`, `params` `sensitivity` nombre 0–100 pas 1 défaut 50, `Sensitivity (%)` / `Sensibilité (%)`) : `sim` `{ model: 'ao-do-sensor', sensitivity: '$sensitivity' }`, libellés EN/FR (`Gas sensor (MQ)` / `Capteur de gaz (MQ)`), aide FR/EN de Kablix avec image. Refait deux fois : mêmes octets (md5 `45b1d3b5…`).
6. ✅ Modèle `ao-do-sensor` du lot C6k repris SANS modification ; aucune factorisation avec `convert-flame.ts` (script autonome). `flame.kompix` refait : identique octet pour octet (md5 `a13759f2…`).
7. ✅ Volume, à l'échelle du dessin (10 px = 2,54) : `carte` `#0664af` 28,74 × 15,53 × 1,6 au contour de `path31`, percée de ses 4 trous elliptiques ; `capteur` `#dedede` cylindre (polygone à 32 côtés) Ø 16,29 (`circle34`) × 10, centre dessiné (47,78 ; 35,35), posé sur la carte (il déborde la carte de 0,37 au nord et au sud, comme sur le dessin) ; `led-alim` et `led-dout` `#999999` 2,23 × 1 × 0,8 (`rect17`, `rect17-9`) ; 4 broches coudées dans l'ordre de `pinInfo` : `embase-<nom>` noire 1,8 × 1,8 × 2,5 (`rect1`) sur la carte, `broche-<nom>` `#c5c095` 0,64 × 0,64 couchée à mi-hauteur de l'embase (Z 2,85), de sa face est jusqu'au droit de la pastille (6,15 de long), au pas de 2,54. La tige part de la face de l'embase (et non du début de `rect2`, caché sous l'embase) pour éviter une collision. Géométrie contrôlée par le script (chaînes exactes du dessin). Aucune collision. Couleur du capteur : boîtier métallique `circle35` plutôt que la grille `#bab3ad`, qui n'occupe que le centre.
8. ✅ Tests `packages/kompix-editor/test/gas-sensor.test.ts` (5) : pastilles = `pinInfo` au px près, ordre AOUT, DOUT, GND, VCC, sans mise à l'échelle ; dessin = rendu de Kablix élément par élément, cadre 150 × 70, `xmlns:xlink`, sans `false` ni LED de simulation ; volume (carte, capteur au centre dessiné, LED, embases et tiges dans l'ordre de `pinInfo`, au droit des pastilles, au pas de 2,54, aucune collision) ; v2 valide, Béta, propriété, libellé FR, `resolveSim` (sensibilité 50 puis 20 de la propriété, rôles sur des pattes existantes) ; chargement dans `PoseDocument`.
9. ✅ Contre-épreuve (a) : échelle 10/9,6 du capteur de flamme appliquée aux pattes, paquet refait → test des pastilles rouge (et volume, broches décalées) ; rétabli → vert.
10. ✅ Contre-épreuve (b) : ordre des broches du volume inversé (ordre de `flame`) → test du volume rouge ; rétabli → 5/5 vert, paquet identique octet pour octet (md5 `45b1d3b5…`).
11. ✅ `npm test` : kompix-core 179/179 ; kompix-editor 121/122 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
12. ✅ Doc : `docs/bibliotheque.md` (ligne `gas-sensor`, paragraphe de choix, titre de section C6l) ; `roadmap.md` (C6l fait ; son et lumière suivants naturels) ; CHANGELOG (Nouveauté, Composants).
13. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 106) ; hauteur du MQ (point 107) ; potentiomètre absent (point 108) ; LED CMS (point 109) ; remplacement côté Kablix (point 110) ; ES/ZH (point 111).
14. ℹ️ Aucun écart au rendu Kablix au repos : les halos verts des deux LED n'apparaissent qu'en simulation (alimentation) ou en détection (D0) ; le curseur `Gaz` est hors du `svg` de l'élément.
15. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.
16. ✅ Fins de ligne : git (`core.autocrlf`) rend `gas-sensor.svg` en CRLF sur une copie fraîche ; script et test ramènent `\r\n` à LF. Essai : source en CRLF → paquet identique (md5 `45b1d3b5…`), 5/5 vert.

---

# v2026.10.0.33 (Kompix Editor) — C6k : capteur de flamme en 3D

1. ✅ Capture Kablix `components/source/flame-capture.json` (cas `flame-sensor`, balise `kablix-flame-sensor`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
2. ✅ Source `components/source/flame/` : `flame.svg` (rendu de `renderBody()` au repos, copié de la capture : LED de simulation absentes, filtre `ledFilter` présent comme dans le rendu), `pins.json` (`pinInfo` BRUT : VCC (199 ; 14,6), GND (199 ; 24,3), DOUT (199 ; 34), AOUT (199 ; 43,7)).
3. ✅ Choix `pinScale` : la capture et `pins.json` gardent les positions BRUTES (ce que publie l'élément ; le `pinScale` est une donnée du catalogue, pas de l'élément), et `tools/capture-kablix.mjs` reste inchangé (captures existantes intactes). Le script applique `WOKWI_PIN_SCALE` puis le calage de `pinPos`/`snapPinTo` ; le test recalcule la même formule ET contrôle les repères relevés dans Kablix (x 207,2917 ; y 15,2083 / 25,2083 / 35,2083 / 45,2083). Le format v2 ne porte aucun facteur d'échelle de pattes : le paquet reçoit les positions effectives.
4. ✅ Choix du dessin : groupe `<g transform="scale(10/9,6)">` sous `<g id="flame">`, cadre et viewBox 208,3333 × 64,0625. La viewBox (et non un `width`) donne la taille du composant dans Kablix (`kompixLibrary.ts`) : agrandir la viewBox seule aurait laissé le dessin à 200 × 61,5.
5. ✅ Choix : **volume fixe avec une propriété** (`sensitivity` ne change pas la forme), sur le motif du PIR (C6j) ; pas de `shape.mjs`.
6. ✅ `packages/kompix-core/scripts/convert-flame.ts` → `components/flame.kompix` (8 202 octets, version `2026.11.0`, Béta, `kind` `ao-do-sensor`, `attrs` `{ sensitivity: "50" }`, `params` `sensitivity` nombre 0–100 pas 1 défaut 50, `Sensitivity (%)` / `Sensibilité (%)`) : `sim` `{ model: 'ao-do-sensor', sensitivity: '$sensitivity' }`, libellés EN/FR (`Flame sensor` / `Capteur de flamme`), aide FR/EN de Kablix avec image. Refait deux fois : mêmes octets (md5 `a13759f2…`).
7. ✅ Volume, à l'échelle du dessin effectif (10 px = 2,54) : `carte` `#1c2546` 35,98 × 16,27 × 1,6 (x 44 → 180 bruts), percée de ses 3 trous (2 ellipses 3,44 × 3,34, cercle r 7,55) ; `capteur` `#29261c` (photodiode : demi-disque r 9,94 + corps + collerette), couchée hors de la carte à l'ouest comme sur le dessin, 9,95 de long, épaisseur 5,26 (diamètre dessiné), base au niveau du dessus de la carte ; `potentiometre` `#466fb5` 8,49 × 8,49 × 5 ; `comparateur` `#29261c` 4,26 × 6,16 × 1,5 ; 4 `broche-<nom>` (vcc, gnd, dout, aout) 0,64 × 0,64 couchées sur la carte, du début des barres grises (x 171,558 bruts) jusqu'au droit de leur pastille, 7,26 de long, au pas de 2,54. Géométrie relevée dans les tracés et contrôlée par le script (chaînes exactes du dessin). Aucune collision.
8. ✅ Modèle nommé générique `ao-do-sensor` dans `packages/kompix-core/src/sim.ts` (`ResolvedAoDoSensor`, `aoDoSensorSim`, exportés) : champs `sensitivity` (nombre ou `"$sensitivity"`), `aout` et `dout` (noms des pattes, `AOUT`/`DOUT` par défaut — le capteur de lumière de Kablix a `AO`/`DO`) ; rend `{ model, sensitivity, analog: { falling: true }, digital: { activeHigh: false }, roles: { aout, dout, vcc: 'VCC', gnd: 'GND' } }`, replis de Kablix (sensibilité illisible → 50). Nouveau type de champ `number` dans le contrôle du bloc `sim` (nombre fini, zéro admis ; `int` exige ≥ 1). Liste des modèles de `led-chain.test.ts` mise à jour.
9. ✅ Test `packages/kompix-core/test/sim-ao-do-sensor.test.ts` (3) : forme exacte et pattes AO/DO ; `$sensitivity` résolue (défaut, 0, 73) ; sim validé (champ inconnu, texte, propriété inconnue, patte DOUT absente, patte AO absente refusés).
10. ✅ Tests `packages/kompix-editor/test/flame.test.ts` (5) : pastilles = positions effectives de Kablix au px près ; dessin = rendu de Kablix élément par élément sous le groupe `scale`, cadre effectif, sans LED de simulation ; volume (carte, capteur, potentiomètre, comparateur aux places du dessin, posés au niveau du dessus de la carte ; 4 broches dans l'ordre de `pinInfo`, bout au droit de leur pastille, au pas de 2,54 ; aucune collision) ; v2 valide, Béta, propriété, libellé FR, `resolveSim` (sensibilité 50 puis 80 de la propriété, rôles sur des pattes existantes) ; chargement dans `PoseDocument`.
11. ✅ Contre-épreuve (a) : `pinScale` retiré (échelle 1, positions brutes), paquet refait → test des pastilles rouge ; rétabli → 5/5 vert, paquet identique (md5).
12. ✅ Contre-épreuve (b) : `activeHigh` du DOUT passé à `true` dans `aoDoSensorSim()` → `sim-ao-do-sensor.test.ts` rouge ; rétabli → 3/3 vert, paquet refait identique octet pour octet (md5 `a13759f2…`).
13. ✅ Paquets existants refaits dans le scratchpad (`pir`, `dht22`, `dht11`, `ili9341`, `led-bar`, `7seg`) : identiques octet pour octet. `led-strip` non touché.
14. ✅ `npm test` : kompix-core 179/179 ; kompix-editor 116/117 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
15. ✅ Doc : `docs/bibliotheque.md` (ligne `flame`, paragraphes de choix, du `pinScale` et du modèle `ao-do-sensor`, titre de section C6k) ; `roadmap.md` (C6k fait ; gaz, son, lumière suivants naturels) ; CHANGELOG (Nouveauté, Composants).
16. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 100) ; CMS (point 101) ; traitement du `pinScale` (point 102) ; remplacement côté Kablix (point 103) ; ES/ZH (point 104) ; spécification de Kablix (point 105).
17. ℹ️ Aucun écart au rendu Kablix au repos : les halos verts des deux LED n'apparaissent qu'en simulation (alimentation) ou en détection, hors capture ; le curseur d'intensité est hors du `svg` de l'élément.
18. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.32 (Kompix Editor) — C6j : détecteur de mouvement PIR en 3D

1. ✅ Source `components/source/pir/` : `pir.svg` (dessin retouché de Kablix `externe/pir.svg`, copié tel quel, commentaire de retouche retiré par le script), `pins.json` (`pinInfo` de `pir-motion-sensor-element.mts` : VCC (40, 100), OUT (50, 100), GND (60, 100)).
2. ✅ Capture Kablix `components/source/pir-capture.json` (cas `pir-motion-sensor` : fichier `pir-motion-sensor-element.mts`, balise `kablix-pir-motion-sensor`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
3. ✅ Choix : **volume fixe**, sur le motif du TFT (C6g) et des DHT (C6i). Dessin et pattes fixes, ni `attrs` ni `props` au catalogue : pas de forme calculée.
4. ✅ `packages/kompix-core/scripts/convert-pir.ts` → `components/pir.kompix` (8 462 octets, version `2026.11.0`, Béta, `kind` `digital-source`, ni `attrs` ni `params`) : `sim` `{ model: 'pir' }`, libellés EN/FR (`PIR motion sensor` / `Détecteur de mouvement (PIR)`), aide FR/EN de Kablix avec image. Refait deux fois : mêmes octets (md5 `9afc4efa…`).
5. ✅ Volume, à l'échelle du dessin (10 px = 2,54) : `carte` `#253674` 24 × 19,66 × 1,6 au contour de `path31` (le circuit bleu dessiné ; `rect31` est le socle de la lentille), percée de ses 2 trous Ø 2 ; `socle` `#dde5e3` 17,33 × 17,33 × 1 = `rect31`, posé sur la carte ; dôme de Fresnel en demi-sphère du rayon de `circle32` (8,2), couleur de `circle33` `#d9e1e1`, en 6 disques empilés `dome-1`…`dome-6` (rayon de la sphère à la base de chaque disque) ; 3 `broche-<nom>` (vcc, out, gnd) 0,64 × 0,64 couchées sous la carte (Z −0,64 à 0), du haut des broches dessinées (y 70,87) jusqu'au droit de la pastille, au pas de 2,54, couleur du dessin `#c6bf95`. Aucun axe, aucun rôle mécanique.
6. ✅ Modèle nommé `pir` dans `packages/kompix-core/src/sim.ts` (`ResolvedPir`, `pirSim`, exportés) : aucun champ, rend `{ model: 'pir', output: 'digital', activeHigh: true, roles: { out: 'OUT', vcc: 'VCC', gnd: 'GND' } }`. `hall` écarté : drain ouvert, actif bas. Test `packages/kompix-core/test/sim-pir.test.ts` (2 : forme exacte ; champ inconnu refusé, patte OUT absente refusée) ; liste des modèles de `led-chain.test.ts` mise à jour.
7. ✅ Tests `packages/kompix-editor/test/pir.test.ts` (5) : pastilles de la source et du paquet = capture au px près ; dessin = rendu de Kablix élément par élément ; volume (carte au contour de `path31` avec 2 trous, socle `rect31` posé dessus, 6 disques centrés sur `circle32`, décroissants, empilés, hauteur = rayon, dans le socle ; 3 broches dans l'ordre de `pinInfo`, au pas de 2,54, bout sud au droit de leur pastille ; aucune collision) ; paquet v2 valide, Béta, sans propriété ni forme, libellé FR, aide, `resolveSim` → `pir`, rôles sur des pattes existantes ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuve (a) : patte OUT décalée de 10 px (x 50 → 60) dans `pins.json`, paquet refait → tests des pastilles, du volume et de l'éditeur rouges (2/5) ; rétabli → 5/5 vert.
9. ✅ Contre-épreuve (b) : `activeHigh` passé à `false` dans `pirSim()` → `sim-pir.test.ts` rouge (1/2) ; rétabli → 2/2 vert, paquet refait identique octet pour octet (md5 `9afc4efa…`).
10. ✅ Paquets existants refaits dans le scratchpad (`7seg`, `dht22`, `dht11`, `ili9341`, `lcd`, `led-bar`, `led-ring`, `neopixel-matrix`, `neopixel`, `oled-ssd1306`) : identiques octet pour octet. `led-strip` non touché.
11. ✅ `npm test` : kompix-core 176/176 ; kompix-editor 111/112 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
12. ✅ Doc : `docs/bibliotheque.md` (ligne `pir`, paragraphe de choix, titre de section C6j) ; `roadmap.md` (C6j fait, reste le reste des composants) ; CHANGELOG (Nouveauté, Composants).
13. ⏳ Décisions prises sans Frank, à confirmer : cotes, carte au contour de `path31`, dôme en disques (point 96) ; potentiomètres et cavalier absents (point 97) ; remplacement côté Kablix (point 98) ; ES/ZH (point 99).
14. ℹ️ Aucun écart au rendu Kablix au repos : le disque rouge de détection (`motion`) et les bulles d'aide n'apparaissent qu'en simulation, hors capture.
15. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.31 (Kompix Editor) — C6i : capteurs DHT22 et DHT11 en 3D

1. ✅ Sources `components/source/dht22/` et `components/source/dht11/` : `dht22.svg` et `dht11.svg` (dessins retouchés de Kablix `externe/dht22.svg` et `externe/DHT11.svg`, copiés tels quels, commentaires retirés par le script), `pins.json` (`pinInfo` de `dht22-element.mts` : VCC, DATA, NC, GND en x = 20 à 50, y = 120 pour le DHT22, 90 pour le DHT11).
2. ✅ Captures Kablix `components/source/dht22-capture.json` (cas `dht22`) et `dht11-capture.json` (cas `dht22?model=dht11` : il n'existe pas de `dht11-element.mts`, la balise `kablix-dht22` réglée en DHT11 donne le même rendu que `kablix-dht11`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
3. ✅ Choix : **deux paquets à volume fixe**, un seul script. Kablix a deux types de catalogue distincts (`dht22`, `dht11`) et aucune propriété (`props: []`) : un paquet par type, comme au catalogue ; pas de forme calculée.
4. ✅ `packages/kompix-core/scripts/convert-dht.ts` → `components/dht22.kompix` (7 071 octets) et `components/dht11.kompix` (13 252 octets), version `2026.11.0`, Béta, `kind` `passive`, `attrs` du catalogue (`model`, `temperature: "22"`, `humidity: "50"`), sans `params` : `sim` `{ model: 'dht', variant }`, libellés EN/FR (`Temp/humidity sensor (DHTxx)` / `Capteur temp/humidité (DHTxx)`), aide FR/EN de Kablix avec image. Refait deux fois : mêmes octets (md5 `5c102a7c…` et `a8afe25a…`).
5. ✅ Volume, à l'échelle du dessin (10 px = 2,54), couché face avant vers le haut : `boitier` au contour du corps (`path31` du DHT22, `#f2f2f2`, 15 × 24,1 × 7,7 ; `rect5185` du DHT11, `#48a1d1`, 12,1 × 14,7 × 5,5) ; `grille` 0,1 posée dessus (`rect35` `#c0c0c0` ; cases de `rect4672` `#343434`) ; 4 `broche-<nom>` 0,5 × 0,25, au ras du dessous, du bas du boîtier jusqu'au droit de la pastille, au pas de 2,54. Aucun axe, aucun rôle mécanique.
6. ✅ Modèle nommé `dht` dans `packages/kompix-core/src/sim.ts` (`ResolvedDht`, `DHT_VARIANTS`, `dhtSim`, exportés) : champ `variant` obligatoire, `dht11` ou `dht22` ; rend `{ model, variant, wire: 'one-wire', roles: { data: 'DATA', vcc: 'VCC', gnd: 'GND' }, ranges: { humidity, temperature, step } }`, plages de `MODELS` de Kablix (DHT22 0–100 %HR, −40–80 °C, pas 0,1 ; DHT11 20–90 %HR, 0–50 °C, pas 1). Les champs de modèle admettent désormais une liste `choices` : une valeur écrite en clair hors liste est refusée par `validateSim`. Test `packages/kompix-core/test/sim-dht.test.ts` (2) ; liste des modèles de `led-chain.test.ts` mise à jour.
7. ✅ Tests `packages/kompix-editor/test/dht.test.ts` (10, 5 par paquet) : pastilles de la source et du paquet = capture au px près ; dessin = rendu de Kablix élément par élément, `xmlns:xlink` déclaré ; volume (boîtier au contour du corps, grille posée dessus et dedans, 4 broches dans l'ordre de `pinInfo`, bout sud au droit de leur pastille et sortant du bas du boîtier, aucune collision) ; paquet v2 valide, Béta, sans propriété ni forme, `attrs`, libellés FR, aide, `resolveSim` → `dht`, bonne variante et plages, rôles sur des pattes existantes ; chargement dans `PoseDocument`.
8. ✅ Contre-épreuve (a) : patte DATA du DHT22 décalée de 10 px (x 30 → 40) dans `pins.json`, paquets refaits → tests des pastilles, du volume et de l'éditeur du DHT22 rouges (7/10) ; rétabli → 10/10 vert.
9. ✅ Contre-épreuve (b) : plages des deux variantes échangées dans `DHT_VARIANTS` → `sim-dht.test.ts` rouge (1/2) ; rétabli, paquets refaits → 2/2 et 10/10 verts, paquets identiques octet pour octet (md5 `5c102a7c…`, `a8afe25a…`).
10. ✅ Paquets existants refaits dans le scratchpad (`7seg`, `ili9341`, `lcd`, `led-bar`, `led-ring`, `neopixel-matrix`, `neopixel`, `oled-ssd1306`) : identiques octet pour octet. `led-strip` non touché.
11. ✅ `npm test` : kompix-core 174/174 ; kompix-editor 106/107 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
12. ✅ Doc : `docs/bibliotheque.md` (lignes `dht22` et `dht11`, paragraphe de choix, titre de section mis à jour C6h–C6i) ; `roadmap.md` (C6i fait, reste le reste des composants) ; CHANGELOG (Nouveauté, Composants).
13. ⏳ Décisions prises sans Frank, à confirmer : cotes et choix des deux paquets (point 92) ; face ajourée (point 93) ; remplacement côté Kablix (point 94) ; ES/ZH et fiche EN `SDA` (point 95).
14. ℹ️ À l'exécution, `dhtSim` retombe sur le DHT22 pour une variante inconnue, comme Kablix (`MODELS[model] ?? MODELS.dht22`) ; seule la validation du paquet la refuse. `NC` sans rôle.
15. ℹ️ Aucun écart au rendu Kablix : les curseurs de simulation sont hors du `svg` de l'élément, la capture ne les contient pas. Le DHT11 se capture par `dht22?model=dht11` (même élément).
16. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.30 (Kompix Editor) — C6h : LED NeoPixel seule en 3D

1. ✅ Source `components/source/neopixel/` : `neopixel.svg` (dessin retouché de Kablix, copié tel quel depuis `src/webview/composants/externe/`, commentaires retirés par le script), `pins.json` (`pinInfo` de `neopixel-element.mts` : VDD (10, 10), DOUT (10, 20), VSS (30, 20), DIN (30, 10), dans cet ordre).
2. ✅ Capture Kablix `components/source/neopixel-capture.json` (cas `neopixel`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
3. ✅ Choix : **volume fixe**, sur le motif de l'anneau (C6a) et de la matrice (C6b). Dessin et pattes fixes, aucune propriété au catalogue (ni `attrs` ni `props`) : rien n'impose une forme calculée.
4. ✅ `packages/kompix-core/scripts/convert-neopixel.ts` → `components/neopixel.kompix` (4 998 octets, version `2026.11.0`, Béta, `kind` `neopixel`, ni `attrs` ni `params`) : `sim` `{ model: 'led-chain', count: 1, protocol: 'ws2812' }`, libellés EN/FR (`NeoPixel` / `NeoPixel`), aide FR/EN de Kablix avec image. Refait deux fois : mêmes octets (md5 `88f50948…`).
5. ✅ Dessin : celui de Kablix au repos (fond `rect14` `rgb(242, 242, 242)` et halo `ellipse26` `rgb(255, 255, 255)`, couleurs posées par `updated()`), plus une annotation : `ellipse23` à `ellipse26` (spots R, V, B, halo) regroupés dans un `<g class="pixel">` (LED 0), allumé par l'essai des LED comme la matrice (`groupPixelStyle` = formules de `updated()`).
6. ✅ Volume, à l'échelle propre du dessin (3,7795 px/mm, lue dans le `matrix` du groupe `board`) : `pixel-0` boîtier 5050 blanc `pmma` 5 × 5 × 1,6 sous `rect14` (comme les LED de l'anneau) ; 4 `patte-<nom>` (`alu`, `#c3c2c3`) dans l'ordre de `pinInfo`, chacune au rectangle `rect15`…`rect18` le plus proche de sa pastille, 0,9 de long, 0,3 d'épaisseur, au ras du dessous, réduite à sa partie hors du boîtier. Pas de carte, aucun axe, aucun rôle mécanique.
7. ✅ Tests `packages/kompix-editor/test/neopixel.test.ts` (7) : pastilles de la source et du paquet = capture au px près ; dessin = rendu de Kablix élément par élément (hors `g.pixel` ajouté), un seul `g.pixel` aux 4 cercles dans l'ordre R, V, B, halo ; paquet v2 valide, Béta, sans propriété ni forme, libellés FR, aide ; volume (`pixel-0` sous `rect14` de la capture, 4 pattes dans l'ordre sous leur pastille à 0,05 mm près et du bon côté, une patte par `rect15`…`rect18`, aucune collision) ; `resolveSim` → `led-chain` un fil GRB 1 LED, rôle `data` sur `DIN` existante, trame d'une LED verte ; essai des LED (rouge → spot R et halo `rgb(255, 0, 0)`, éteinte → styles vidés) ; chargement dans `PoseDocument` (volume fixe).
8. ✅ Contre-épreuve (a) : patte DIN décalée de 10 px (x 30 → 40) dans `pins.json`, paquet refait → test des pastilles rouge (6/7) ; rétabli → 7/7 vert.
9. ✅ Contre-épreuve (b) : noms DIN/DOUT inversés dans `pins.json`, paquet refait → tests des pastilles et du volume rouges (5/7) ; rétabli, paquet refait → 7/7 vert, paquet identique octet pour octet (md5 `88f50948…`).
10. ✅ Paquets existants non touchés (ni `src/` ni leurs scripts modifiés). `led-strip` non touché.
11. ✅ `npm test` : kompix-core 172/172 ; kompix-editor 96/97 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
12. ✅ Doc : `docs/bibliotheque.md` (ligne `neopixel`, paragraphe de choix) ; `roadmap.md` (C6h fait, reste le reste des composants) ; CHANGELOG (Nouveauté, Composants).
13. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 87) ; forme marquée `pixel` (point 88) ; module ou LED 5 mm non faits (point 89) ; remplacement côté Kablix (point 90) ; ES/ZH (point 91).
14. ℹ️ Rôles `led-chain` : `resolveSim` rend `{ data: 'DIN' }` (fil unique), patte existante ; `DOUT`, `VDD`, `VSS` sans rôle, comme l'anneau et la matrice. Aucun modèle nommé nouveau, `sim.ts` non touché.
15. ℹ️ Écarts au rendu Kablix : aucun au repos. Allumée, l'essai des LED ne rejoue ni l'assombrissement du fond `rect14` ni le flou `feGaussianBlur13` réglé sur l'intensité (peinture de l'hôte). Le dessin fait chevaucher pattes et boîtier (0,017 à l'ouest, 0,033 à l'est) : seules les pattes 3D sont réduites, le dessin 2D reste celui de Kablix.
16. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.29 (Kompix Editor) — C6g : écran TFT ILI9341 en 3D

1. ✅ Source `components/source/ili9341/` : `ili9341.svg` (dessin retouché de Kablix, copié tel quel depuis `src/webview/composants/externe/`, commentaires retirés par le script), `pins.json` (`pinInfo` de `ili9341-element.mts` : VCC, GND, CS, RST, D/C, MOSI, SCK, LED, MISO, y = 300, x = 60 à 140 au pas de 10).
2. ✅ Capture Kablix `components/source/ili9341-capture.json` (cas `ili9341`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
3. ✅ Choix : **volume fixe**, sur le motif de l'anneau (C6a). Dessin et pattes fixes, aucune propriété au catalogue (`flipHorizontal`/`flipVertical` non exposés, non repris) : rien n'impose une forme calculée.
4. ✅ `packages/kompix-core/scripts/convert-ili9341.ts` → `components/ili9341.kompix` (9 974 octets, version `2026.11.0`, Béta, `kind` `spi-tft`, ni `attrs` ni `params`) : `sim` `{ model: 'ili9341' }`, libellés EN/FR (`TFT display (ILI9341, SPI)` / `Écran TFT (ILI9341, SPI)`), aide FR/EN de Kablix avec image. Refait deux fois : mêmes octets (md5 `eee19c1c…`).
5. ✅ Volume, à l'échelle du dessin (10 px = 2,54) : carte `#a82a29` 49,4 × 77,6 × 1,6 au contour extérieur de `path9` (lu dans le dessin), percée de ses 4 trous de fixation (Ø 3,58) ; dalle noire `ecran` = `rect60` lu dans le dessin et mis à l'échelle (43,3 × 61,9), épaisseur 2, posée sur la carte ; 9 `broche-<nom>` 0,64 × 0,64 × 6 sous la carte au droit des pastilles (pas de 2,54), `D/C` → `broche-dc`. Coins droits : le contour dessiné est un rectangle. Aucun axe, aucun rôle mécanique.
6. ✅ Modèle nommé `ili9341` dans `packages/kompix-core/src/sim.ts` (`ResolvedIli9341`, `ili9341Sim`, exportés) : `{ model, bus: 'spi', width: 240, height: 320, roles }`, rôles `vcc`, `gnd`, `cs`, `rst`, `dc`, `mosi`, `sck`, `led`, `miso` ; aucun champ, tout champ fourni refusé. Test `packages/kompix-core/test/sim-ili9341.test.ts` (2) ; liste des modèles de `led-chain.test.ts` mise à jour.
7. ✅ Tests `packages/kompix-editor/test/ili9341.test.ts` (5) : pastilles de la source et du paquet = capture au px près ; dessin = rendu de Kablix élément par élément (18 éléments), `rect60` gardé, sans image ni note ; volume (carte au contour de `path9`, 4 trous, `ecran` à la place de `rect60` mis à l'échelle, 9 broches dans l'ordre au pas de 2,54 sous chaque pastille, aucune collision) ; paquet v2 valide, Béta, sans propriété, libellés FR, `resolveSim` sur des pattes existantes ; chargement dans `PoseDocument` (volume fixe).
8. ✅ Contre-épreuve (a) : patte MOSI décalée de 10 px (x 110 → 120) dans `pins.json`, paquet refait → tests des pastilles, du volume et de l'éditeur rouges (3/5) ; rétabli → 5/5 vert.
9. ✅ Contre-épreuve (b) : noms MOSI/MISO inversés dans `pins.json`, paquet refait → 4 tests sur 5 rouges (pastilles, volume, `resolveSim`, éditeur) ; rétabli, paquet refait → 5/5 vert, paquet identique octet pour octet (md5 `eee19c1c…`).
10. ✅ Paquets existants non touchés. `led-strip` non touché.
11. ✅ `npm test` : kompix-core 172/172 ; kompix-editor 89/90 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
12. ✅ Doc : `docs/bibliotheque.md` (ligne `ili9341`, paragraphe de choix) ; `roadmap.md` (C6g fait, reste le reste des composants) ; CHANGELOG (Nouveauté, Composants).
13. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 83) ; image dans le volume (point 84) ; remplacement côté Kablix (point 85) ; ES/ZH (point 86).
14. ℹ️ Aucun écart au rendu Kablix : le canvas de l'image est posé hors du `svg` de l'élément, la capture ne le contient pas. Nom de patte `D/C` gardé tel quel ; `dc` pour la pièce 3D et la clé de rôle.
15. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.28 (Kompix Editor) — C6f : écran OLED SSD1306 en 3D

1. ✅ Source `components/source/oled-ssd1306/` : `oled-ssd1306.svg` (dessin retouché de Kablix, copié tel quel depuis `src/webview/composants/externe/`), `pins.json` (les deux listes de `pinInfo` de `ssd1306-element.mts` : `i2c` SDA/SCL/SA0/RST/CS/VDD/VIN/GND, `spi` DATA/CLK/DC/RST/CS/3V3/VIN/GND, y = 20, x = 59 à 129), `shape-logic.mjs` (logique de forme et volume).
2. ✅ Capture Kablix `components/source/oled-ssd1306-capture.json` (cas `ssd1306?pins=i2c` et `ssd1306?pins=spi`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique avec le type `ssd1306`, sans modifier l'outil.
3. ✅ Choix : **forme calculée**, sur le motif du LCD. Dessin et position des pattes sont fixes, mais `pins` change leurs noms et le format n'a pas de pattes dérivées d'une propriété sans script ; aucune voie plus simple (un paquet par variante doublerait le type).
4. ✅ `packages/kompix-core/scripts/convert-oled-ssd1306.ts` → `components/source/oled-ssd1306/shape.mjs` puis `components/oled-ssd1306.kompix` (11 903 octets, version `2026.11.0`, Béta, `kind` `i2c-oled`) : propriété `pins` du catalogue (`i2c`, `spi`, libellés FR « I²C (SDA/SCL) » / « SPI (4 fils) »), `attrs` `{ pins: 'i2c' }`, `sim` `{ model: 'ssd1306', pins: '$pins' }`, aide FR/EN de Kablix avec image. Pattes hors grille de 10 px : avertissement de validation attendu, filtré de l'affichage du script.
5. ✅ Volume : carte bleue `#006989` 48,26 × 35,56 × 1,6 aux coins arrondis de 3,81 ; dalle noire `ecran` = rectangle `screenRectOf` du dessin (x 33,87, y 35,63, 122,84 × 68,74 px) mis à l'échelle, 1,5 d'épaisseur, posée sur la carte ; 8 `broche-<nom>` 0,64 × 0,64 × 6 sous la carte au droit des pastilles (pas de 2,54), noms de la variante. Aucun axe, aucun rôle mécanique.
6. ✅ Modèle nommé `ssd1306` dans `packages/kompix-core/src/sim.ts` (`ResolvedSsd1306`, `ssd1306Roles`) : `{ model, bus: 'i2c' | 'spi', width: 128, height: 64, address?, roles }` ; adresse `0x3c` en I²C seulement (champ `address` facultatif) ; toute valeur autre que `spi` → I²C. Test `packages/kompix-core/test/sim-ssd1306.test.ts` (3) ; liste des modèles de `led-chain.test.ts` mise à jour.
7. ✅ Tests `packages/kompix-editor/test/oled-ssd1306.test.ts` (5) : pastilles de la source et du paquet = capture au px près dans les deux variantes, mêmes positions ; dessin = rendu de Kablix élément par élément, rectangle de l'écran gardé ; volume (carte, `ecran` au `foreignObject` de la capture mis à l'échelle, 8 broches dans l'ordre au pas de 2,54 sous chaque pastille, aucune collision) ; paquet v2 valide, Béta, libellés FR, `resolveSim` sur des pattes existantes ; `PoseDocument` et bascule `i2c` → `spi`.
8. ✅ Contre-épreuve (a) : patte RST (I²C) décalée de 10 px (x 89 → 99) dans `pins.json`, paquet refait → tests des pastilles, du volume et de l'éditeur rouges ; source rétablie.
9. ✅ Contre-épreuve (b) : noms DATA/CLK inversés dans la variante SPI de `pins.json`, paquet refait → 4 tests sur 5 rouges (pastilles, volume, `resolveSim`, éditeur) ; rétabli, paquet refait → 5/5 vert, paquet et `shape.mjs` identiques octet pour octet (md5).
10. ✅ Paquets existants non touchés (md5 inchangés). `led-strip` non touché.
11. ✅ `npm test` : kompix-core 170/170 ; kompix-editor 84/85 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
12. ✅ Doc : `docs/bibliotheque.md` (ligne `oled-ssd1306`, paragraphe de choix) ; `roadmap.md` (C6f fait, reste le reste des composants) ; CHANGELOG (Nouveauté, Composants).
13. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 79) ; image dans le volume (point 80) ; remplacement côté Kablix (point 81) ; ES/ZH (point 82).
14. ℹ️ Écart au rendu Kablix, d'exécution seulement : le `foreignObject` + `canvas` que Kablix ajoute pour l'image est ignoré par la comparaison et absent du paquet. Kablix pose ce `foreignObject` aux coordonnées du rectangle sans la translation (−0,905 ; −0,082) de son groupe : le paquet suit Kablix (écart < 1 px).
15. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.27 (Kompix Editor) — C6e : barre de 10 LED en 3D

1. ✅ Source `components/source/led-bar/` : `led-bar.svg` (dessin retouché de Kablix, copié tel quel depuis `src/webview/composants/externe/`), `pins.json` (20 pattes de `pinInfo` de `led-bar-graph-element.mts` avec leurs numéros de broche : A1…A10 = 1…10, C1…C10 = 20…11 ; le script n'en garde que nom et position, le format `KompixPin` n'a pas de numéro), `shape-logic.mjs` (logique de forme et volume).
2. ✅ Capture Kablix `components/source/led-bar-capture.json` (cas `led-bar-graph?color=GYR`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique avec le type `led-bar-graph`, sans modifier l'outil.
3. ✅ Choix : **forme calculée**, alors que dessin et pattes sont fixes. Le format ne sait pas colorer une pièce du volume d'après une propriété sans script (`$prop` n'existe que dans `sim`) ; un volume fixe aurait figé les segments dans une seule couleur. Le script ne fait que peindre les segments du dessin en éteint et colorer les 10 segments du volume.
4. ✅ `packages/kompix-core/scripts/convert-led-bar.ts` → `components/source/led-bar/shape.mjs` puis `components/led-bar.kompix` (6 902 octets, version `2026.11.0`, Béta, `kind` `led-bar`) : propriété `color` du catalogue (`GYR`, `red`, `green`, `blue`, `yellow`, défaut `GYR`, libellés FR de `i18n.mts` de Kablix), `attrs` `{ color: 'GYR' }`, `sim` `{ model: 'led-bar', color: '$color' }`, aide FR/EN de Kablix avec image. 31 pièces : boîtier, 10 `segment-*`, 20 `broche-*`.
5. ✅ Modèle nommé `led-bar` dans `packages/kompix-core/src/sim.ts` (`ResolvedLedBar`, `ledBarSim`, `ledBarColors`, `LED_BAR_PALETTES`) : `{ model: 'led-bar', count: 10, colors, segments: [{ anode, cathode }…], roles }` ; palettes `GYR` et `BCYR` de Kablix, couleur unie du catalogue ou `#rrggbb`, toute autre valeur → `GYR`. Test `packages/kompix-core/test/sim-led-bar.test.ts` (4) ; liste des modèles de `led-chain.test.ts` mise à jour.
6. ✅ Tests `packages/kompix-editor/test/led-bar.test.ts` (5) : pastilles de la source et du paquet = capture au px près (numéros de broche contrôlés) ; dessin = rendu de Kablix élément par élément, 10 segments éteints ; volume `GYR` et `blue` (couleurs des 10 `segment-*` = palette et = `resolveSim`, pas de 2,54, segment 0 au nord, 20 `broche-*` dans l'ordre des pattes, anodes à l'ouest, aucune collision) ; paquet v2 valide, Béta, choix du catalogue, libellés FR, aide, `resolveSim` (10 couples anode/cathode sur des pattes existantes) ; `PoseDocument` : chargement, `GYR` → `yellow`, pattes inchangées.
7. ✅ Contre-épreuve (a) : patte C7 décalée de 10 px (y 70 → 80) dans `pins.json`, paquet refait → test des pastilles et test de l'éditeur rouges ; source rétablie.
8. ✅ Contre-épreuve (b) : palette `GYR` inversée dans `shape-logic.mjs`, paquet refait → test du volume et test de l'éditeur rouges ; rétablie, paquet refait → 5/5 vert, paquet identique octet pour octet (sha1 `4fe98bb8…`).
9. ✅ Paquets `7seg`, `lcd`, `led-ring`, `neopixel-matrix` refaits : mêmes octets. `led-strip` non touché.
10. ✅ `npm test` : kompix-core 167/167 ; kompix-editor 79/80 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
11. ✅ Doc : `docs/bibliotheque.md` (ligne `led-bar`, paragraphe de choix) ; `roadmap.md` (C6e fait, reste le reste des composants) ; CHANGELOG (Nouveauté, Composants).
12. ⏳ Décisions prises sans Frank, à confirmer : cotes et repli de couleur (point 75) ; palette `BCYR` (point 76) ; remplacement côté Kablix (point 77) ; ES/ZH (point 78).
13. ℹ️ Aucun écart au rendu Kablix au repos (segments `#444` posés par `updated()` repris dans le dessin du paquet). Le niveau fractionnaire (`color-mix`) et l'explosion d'une barre grillée restent de l'hôte.
14. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.26 (Kompix Editor) — C6d : afficheur LCD texte en 3D

1. ✅ Source `components/source/lcd/` : `lcd-i2c.svg`, `lcd-i2c-20x4.svg`, `lcd.svg`, `lcd-parallel-20x4.svg` (dessins retouchés de Kablix, copiés tels quels depuis `src/webview/composants/externe/`), `pins.json` (pattes de `VARIANTS` de `lcd1602-element.mts`, 4 variantes, dans l'ordre des numéros de `pinInfo` : le format `KompixPin` n'a pas de numéro), `shape-logic.mjs` (logique de forme et volume).
2. ✅ Capture Kablix `components/source/lcd-capture.json` (4 cas : `lcd1602?pins=i2c`, `…&lcdSize=20x4`, `lcd1602?pins=full`, `…&lcdSize=20x4`) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
3. ✅ `packages/kompix-core/scripts/convert-lcd.ts` → `components/source/lcd/shape.mjs` puis `components/lcd.kompix` (11 165 octets, version `2026.11.0`, Béta, `kind` `i2c-lcd`) : propriétés `pins` et `lcdSize` du catalogue (libellés FR de `i18n.mts` de Kablix), `attrs` du catalogue, `sim` `{ model: 'lcd', pins: '$pins', lcdSize: '$lcdSize' }`, aide FR/EN de Kablix avec image. Pièces : I²C 10, parallèle 19.
4. ✅ Modèle nommé `lcd` dans `packages/kompix-core/src/sim.ts` (`ResolvedLcd`, `lcdRoles`) : `{ model, bus: 'i2c' | 'parallele', cols, rows, address?, roles }` ; I²C → `gnd/vcc/sda/scl`, adresse `0x27` (champ `address` facultatif) ; parallèle → `vss, vdd, v0, rs, rw, e, d0…d7, a, k`, sans adresse ; replis de `variantKey`. Test `packages/kompix-core/test/sim-lcd.test.ts` (2) ; liste des modèles de `led-chain.test.ts` mise à jour.
5. ✅ Tests `packages/kompix-editor/test/lcd.test.ts` (5) : pastilles de la source et du paquet = capture au px près pour les 4 variantes ; dessin = rendu de Kablix élément par élément, zone de caractères comprise ; volume (16 `broche-*` en parallèle dans l'ordre, 4 en I²C, module PCF8574 seulement en I²C, 4 trous, carte plus grande en 20 × 4, aucune collision) ; paquet v2 valide, Béta, libellés FR, `resolveSim` (une patte existante par rôle, adresse en I²C seulement) ; `PoseDocument` I²C → parallèle → 20 × 4.
6. ✅ Contre-épreuve (a) : patte E de la variante parallèle 20 × 4 décalée de 10 px dans `pins.json`, paquet refait → test des pastilles et test de l'éditeur rouges ; source rétablie.
7. ✅ Contre-épreuve (b) : `shape()` forcé à toujours rendre `lcd-i2c`, paquet refait → les 5 tests rouges (I²C 20 × 4 par la taille du dessin, parallèle par les pattes et les broches) ; rétabli, paquet refait → 5/5 vert, paquet identique octet pour octet.
8. ✅ Paquets `7seg`, `led-ring`, `neopixel-matrix` refaits : mêmes octets (git inchangé). `led-strip` non touché.
9. ✅ `npm test` : kompix-core 163/163 ; kompix-editor 74/75 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
10. ✅ Doc : `docs/bibliotheque.md` (ligne `lcd`, paragraphe de choix) ; `roadmap.md` (C6d fait, reste le reste des composants) ; CHANGELOG (Nouveauté, Composants).
11. ⏳ Décisions prises sans Frank, à confirmer : cotes et bord des broches parallèles (point 71) ; texte dans le volume (point 72) ; remplacement côté Kablix (point 73) ; ES/ZH (point 74).
12. ℹ️ Écarts au rendu Kablix, tous d'exécution : l'opacité 0 posée par Kablix sur la zone de caractères et son groupe vide `lcd-overlay` sont ignorés par la comparaison et absents du paquet ; guillemets de `url("…")` ajoutés par Chrome ignorés.
13. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.25 (Kompix Editor) — C6c : afficheur 7 segments en 3D

1. ✅ Source `components/source/7seg/` : `7seg.svg`, `7seg-2dig.svg`, `7seg-4dig.svg` (dessins retouchés de Kablix, copiés tels quels depuis `src/webview/composants/externe/`), `pins.json` (pattes de `VARIANTS` de `7segment-element.mts` pour 1, 2 et 4 chiffres) et `shape-logic.mjs` (logique de forme et volume, repère `// @variants`).
2. ✅ Capture Kablix `components/source/7seg-capture.json` (4 cas : 1, 2, 4 chiffres, 4 chiffres avec deux-points) par `tools/capture-kablix.mjs`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
3. ✅ `packages/kompix-core/scripts/convert-7seg.ts` → `components/source/7seg/shape.mjs` (logique + table VARIANTS, dessins sans commentaires) puis `components/7seg.kompix` (10 576 octets, version `2026.11.0`, Béta, `kind` `7segment`) : propriétés `color`, `common`, `digits`, `colon` (`showIf` 4 chiffres) avec `attrs` du catalogue de Kablix, libellés FR, `sim` `7segment`, aide FR et EN de Kablix (avec son image), `schema.svg` = dessin 1 chiffre dans `<g id="7seg">`. Pièces 20 / 28 / 46 pour 1 / 2 / 4 chiffres (boîtier, face avant, 8 segments par chiffre, broches ; + 2 deux-points).
4. ✅ Modèle nommé `7segment` dans `packages/kompix-core/src/sim.ts` (`ResolvedSevenSegment`, `sevenSegmentRoles`) : segments `a`…`g`, `dp` → A…DP ; 1 chiffre → `com1`/`com2` (COM.1/COM.2) ; 2 et 4 → `dig1`…`digN` ; autre valeur → 1 chiffre comme Kablix. Test `packages/kompix-core/test/sim-7segment.test.ts` (2) ; liste des modèles mise à jour dans `led-chain.test.ts`.
5. ✅ Tests `packages/kompix-editor/test/7seg.test.ts` (5) : pastilles de la source et du paquet = capture au px près pour chaque nombre de chiffres ; dessin = rendu de Kablix élément par élément (4 cas, taille comprise), 7 × chiffres polygones ; volume : 8 × chiffres pièces `segment-*` dans l'ordre, couleur choisie, deux-points seulement en 4 chiffres avec `colon`, broches au pas de 2,54, aucune collision (6 combinaisons) ; paquet v2 valide, Béta, libellés FR, `resolveSim` → `7segment` avec une patte existante par rôle ; chargement dans `PoseDocument` et passage 1 → 4 chiffres.
6. ✅ Contre-épreuve (a) : première patte de la variante 4 chiffres décalée de 10 px dans `pins.json`, paquet refait → test des pastilles et test de l'éditeur rouges ; source rétablie, paquet refait → 5/5 vert.
7. ✅ Contre-épreuve (b) : `shape()` forcé à toujours rendre 1 chiffre, paquet refait → les 5 tests rouges (2 et 4 chiffres en défaut) ; rétabli, paquet refait → 5/5 vert, paquet identique (10 576 octets).
8. ✅ `npm test` : kompix-core 161/161 ; kompix-editor 69/70 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
9. ✅ Doc : `docs/bibliotheque.md` (ligne `7seg`, paragraphe de choix) ; `roadmap.md` (C6c fait, reste LCD) ; CHANGELOG (Nouveauté, Composants).
10. ⏳ Décisions prises sans Frank, à confirmer : cotes du volume (point 66) ; N chiffres (point 67) ; essai des segments (point 68) ; remplacement côté Kablix (point 69) ; ES/ZH (point 70).
11. ℹ️ Écarts au rendu Kablix : le liseré `stroke` de 0,05 que `setSeg` pose sur un segment éteint (peinture de l'hôte) est ignoré par la comparaison et absent du paquet ; les `data-*` d'exécution de Kablix aussi. Le dessin garde le `<svg>` imbriqué de l'élément, avec `xmlns:xlink` en plus (exigé par la lecture XML de l'éditeur). Noms de couleurs traduits en FR (Kablix ne les traduit pas).
12. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix. Ruban, anneau et matrice non touchés.

---

# v2026.10.0.24 (Kompix Editor) — C6b : matrice NeoPixel en 3D

1. ✅ Source `components/source/neopixel-matrix/` : `neopixel-matrix.svg` (dessin retouché de Kablix, copié tel quel depuis `src/webview/composants/externe/neopixel-matrix.svg`, 64 `g.pixel` de 4 cercles R, V, B, halo) et `pins.json` (pattes de `pinInfo` : GND, VCC, DIN, DOUT en y = 190, x = 90 à 120).
2. ✅ Capture Kablix `components/source/neopixel-matrix-capture.json` par `tools/capture-kablix.mjs neopixel-matrix`, lancé depuis Kablix-mecatronique, sans modifier l'outil.
3. ✅ `packages/kompix-core/scripts/convert-neopixel-matrix.ts` → `components/neopixel-matrix.kompix` (16 418 octets, version `2026.11.0`, Béta) : dessin dans le cadre 205,82635 × 193,45 de l'élément (commentaires de retouche retirés), pattes, `attrs` = `{ rows: "8", cols: "8" }` (catalogue de Kablix, aucune propriété exposée), `kind` `neopixel`, `sim` `led-chain` WS2812 64 LED, aide FR et EN de Kablix (avec son image), volume : carte 65 × 65 × 1,6, 64 LED 5050 `pixel` au pas de 8 (LED 0 au nord-ouest, ligne par ligne vers l'est, lignes vers le sud = ordre du dessin et de `sim.mts`), quatre pastilles au dos à 2,5 du bord sud (GND, VCC, DIN, DOUT), aucun axe. Script autonome (pas d'aide commune) : `led-ring.kompix` refait par son script reste identique à l'octet près.
4. ✅ Essai des LED pour les LED dessinées en groupes : `groupPixelStyle` (copie de `setPixel` de `neopixel-matrix-element.mts` : opacités des points R/V/B, opacité et couleur du halo) et `paintPixel` (LED simple → `pixelStyle` inchangé ; groupe → ses 4 cercles ; éteinte → styles vidés, retour au dessin d'origine) dans `packages/kompix-core/src/led-chain.ts` ; `updateLeds` de `main.ts` passe par `paintPixel`.
5. ✅ Tests `packages/kompix-editor/test/neopixel-matrix.test.ts` (7) : pastilles de la source et du paquet = capture au px près ; dessin = rendu de Kablix élément par élément (plus de 320 éléments comparés), 64 `g.pixel` de 4 cercles ; paquet v2 valide, Béta, 64 pièces `pixel` au pas de 8 mm, LED 0 au nord-ouest (-28, 28), LED 7 au nord-est, LED 56 au sud-ouest, aucune collision ; `resolveSim` → `led-chain` un fil GRB 64 LED sur DIN, trame `driveLedChain` : LED 0 rouge, LED 63 bleue, les autres éteintes ; essai des LED en groupe (rouge, blanc à mi-intensité, éteinte) et LED simple ; chargement dans `PoseDocument`.
6. ✅ Contre-épreuve pastilles : DIN décalée de 10 px dans `pins.json` (x 110 → 120) → test des pastilles rouge ; rétablie → vert.
7. ✅ Contre-épreuve essai des LED : ancien rendu rétabli (fill/filter posés sur le groupe, cercles ignorés) → test du groupe rouge ; code nouveau → vert.
8. ✅ `npm test` : kompix-core 159/159 ; kompix-editor 64/65 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
9. ✅ Doc : `docs/bibliotheque.md` (ligne `neopixel-matrix`, paragraphe de choix) ; `roadmap.md` (C6b fait) ; CHANGELOG (Nouveauté, Composants).
10. ⏳ Décisions prises sans Frank, à confirmer : 8 × 8 fixes ligne par ligne, cotes du volume (points 62 et 63) ; remplacement côté Kablix (point 64) ; ES/ZH (point 65).
11. ℹ️ Écarts au rendu Kablix : aucun sur le dessin (mêmes éléments, mêmes attributs) ; le SVG imbriqué de l'élément est mis à plat, rendu identique. Essai des LED : même calcul que `setPixel` ; seule différence, une LED éteinte vide les styles (le dessin reprend ses `opacity="0"`) au lieu d'écrire `opacity: 0`, rendu identique.
12. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.23 (Kompix Editor) — C6a : anneau de LED en 3D

1. ✅ Source `components/source/led-ring/` : `led-ring.svg` (dessin retouché de Kablix, copié tel quel depuis `src/webview/composants/externe/led-ring.svg`) et `pins.json` (pattes de `pinInfo` : GND, VCC, DIN, DOUT en y = 160, x = 60 à 90). Volume statique, calculé par le script de conversion (pas de `shape.mjs` : 16 LED fixes).
2. ✅ Capture Kablix `components/source/led-ring-capture.json` par `tools/capture-kablix.mjs led-ring`, lancé depuis Kablix-mecatronique, sans modifier l'outil (il charge déjà `<type>-element.mts`).
3. ✅ `packages/kompix-core/scripts/convert-led-ring.ts` → `components/led-ring.kompix` (11 249 octets, version `2026.11.0`, Béta) : dessin dans le cadre 150 × 165 de l'élément (commentaires de retouche retirés), pattes, `attrs.pixels = "16"` (catalogue de Kablix, aucune propriété exposée), `kind` `neopixel`, `sim` `led-chain` WS2812 16 LED, aide FR et EN de Kablix (avec son image), volume : couronne Ø 68 / Ø 52 × 1,6, 16 LED 5050 `pixel` sur Ø 60 (LED 0 au nord, sens horaire vu de dessus = ordre du dessin), quatre pastilles au dos (GND, VCC, DIN, DOUT), aucun axe.
4. ✅ Tests `packages/kompix-editor/test/led-ring.test.ts` (5) : pastilles de la source et du paquet = capture au px près ; dessin = rendu de Kablix élément par élément, 16 `rect.pixel` à 22,5·k degrés ; paquet v2 valide, Béta, 16 pièces `pixel` sur le cercle médian, aucune collision ; `resolveSim` → `led-chain` un fil GRB 16 LED sur DIN, trame `driveLedChain` décodée : LED 0 rouge, LED 15 bleue, les autres éteintes ; chargement dans `PoseDocument`.
5. ✅ Contre-épreuve : GND décalée de 10 px dans `pins.json` (x 60 → 50) puis paquet refait → test des pastilles rouge ; rétablie → vert.
6. ✅ `npm test` : kompix-core 159/159 ; kompix-editor 57/58 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
7. ✅ Doc : `docs/bibliotheque.md` (section « Composants électroniques en 3D ») ; `roadmap.md` (C6a fait) ; CHANGELOG (Nouveauté, Composants).
8. ⏳ Décisions prises sans Frank, à confirmer : 16 LED fixes, cotes du volume (points 58 et 59) ; remplacement côté Kablix (point 60) ; ES/ZH (point 61).
9. ℹ️ Écarts au rendu Kablix : aucun sur le dessin (mêmes éléments, mêmes attributs) ; le SVG imbriqué de l'élément (`<svg>` du dessin dans le `<svg>` 150 × 165, même `viewBox`) est mis à plat, rendu identique. Le halo et le blanc d'une LED éteinte restent l'affaire de l'hôte (`pixelStyle`, lot C4).
10. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.22 (Kompix Editor) — D8b : WASM OpenCascade à la demande, commande d'import STEP

1. ✅ `packages/kompix-editor/src/occt.ts` (code Node de l'éditeur) : `OCCT_VERSION` 0.0.23, `OCCT_URLS` (jsDelivr puis unpkg), `OCCT_FILES` (taille + SHA-256 en dur), `occtCacheDir(globalStorage)` ; `ensureOcct(cacheDir, { confirm, fetch?, progress?, signal? }) → Promise<{ glue, wasm }>` ; `loadOcct(paths) → Promise<OcctInstance>` ; `OcctError` (`refused`, `network`, `hash`, `load`) sur le modèle de `ScadError`. Tout est téléchargé et vérifié en mémoire avant écriture (`.part` puis renommage) ; cache revérifié avant chaque chargement ; fichier faux du cache effacé puis retéléchargé ; repli sur unpkg sur erreur réseau ou HTTP seulement ; aucune boucle de nouvel essai.
2. ✅ `src/step-import.ts` : `existingSystem(projix) → nombre de pièces | undefined` ; `importStepIntoProjix(stepBytes, projixBytes, occt) → { bytes?, doc, problems, replaced }` (millimètres, sans `recentrer`, `writeProjixSystem`) ; `step-echec` (lecture OCCT qui lève comprise) et `step-vide` → pas de `bytes`.
3. ✅ `src/step-commands.ts` + `extension.ts` : commande `kompixEditor.importStep` (palette sans condition, clic droit de l'explorateur sur `resourceExtname =~ /^.(step|stp)$/i`). Déroulé : STEP (sauf clic droit) → `.projix` existant → modale « Remplacer » si montage → OpenCascade (accord modal, progression annulable) → conversion → écriture par `vscode.workspace.fs` → message ; problèmes dans le canal de sortie « Kompix » (code + texte traduit). Instance gardée pour la session. Pas d'`activationEvents` : VS Code ≥ 1.74 les déduit des commandes contribuées.
4. ✅ Textes : base EN (`vscode.l10n.t`, `package.nls.json`) ; FR dans `l10n/bundle.l10n.fr.json` (26 chaînes) et `package.nls.fr.json`.
5. ✅ Tests : `test/occt.test.ts` (10, faux `fetch` servant les vrais fichiers npm : empreintes, cache vide + accord, refus, octets faux, cache présent sans réseau, cache corrompu, repli unpkg, réseau en erreur, annulation, `loadOcct`) et `test/step-import.test.ts` (5, vrai `occt-import-js` et `robot-mini.step` sur un `.projix` JSZip : `system.json` + 5 STL, autres entrées identiques à l'octet, montage remplacé, `step-echec`, `step-vide`, `system.json` illisible). Types minimaux d'`occt-import-js` dans `test/occt-import-js.d.ts`.
6. ✅ Contre-épreuve : vérification d'empreinte au téléchargement faussée (toujours vraie) → « octets faux → hash, rien d'écrit » rouge (9/10) ; rétablie → 10/10, `occt.ts` rendu intact.
7. ℹ️ Empreintes : relevées sur `node_modules/occt-import-js/dist/` (D8a) puis vérifiées par un vrai téléchargement le 24/11/2026 — identiques à l'octet sur jsDelivr ET unpkg (colle 96 871 octets `3fb44ce1…3379`, WASM 7 604 031 octets `33391fc9…1952`).
8. ℹ️ Vérification réelle (`packages/kompix-editor/scripts/verif-occt.ts`, hors `npm test`, exclu du `.vsix`) : téléchargement depuis jsDelivr dans un cache temporaire, empreintes conformes, instance chargée, `robot-mini.step` → 5 pièces, 0 problème, `.projix` rendu.
9. ✅ `npm test` : kompix-core 159/159 ; kompix-editor 52/53 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
10. ℹ️ `dist/extension.cjs` : 171 426 → 186 478 octets (+15 Ko : `step-commands`, `occt`, `step.ts`, `system.ts` et `roles.ts` de kompix-core) ; aucun octet d'`occt-import-js` (relevé esbuild). `webview.js` inchangé.
11. ✅ Doc : `docs/step.md` (section « Téléchargement et commande ») ; README de l'extension (commande, téléchargement à la demande, licence LGPL-2.1) ; CHANGELOG (Nouveauté, Projets Kablix).
12. ⏳ Choix pris sans Frank (point 54) ; essai F5 (point 55) ; ES/ZH (point 56) ; D8c côté Kablix (point 57).
13. ℹ️ Aucune dépendance npm nouvelle (`fetch` de Node) ; `package-lock.json` non touché. Pas de `.vsix` (mode nuit).

---

# v2026.10.0.21 (Kompix Editor) — D8a : conversion d'un assemblage STEP en document système

1. ✅ `packages/kompix-core/src/step.ts` (module pur, exporté par `index.ts`) : types `OcctResult`/`OcctNode`/`OcctMesh` ; `stepToSystem(result, { recentrer? }) → { doc, files, problems }` ; `stepPieceId(nom)`. STL écrits par `stlBinary` (D4). Problèmes `step-echec`, `step-vide`, `maillage-invalide` (pièce écartée) et ceux de `checkRoles` relayés.
2. ✅ Fixture réelle `test/fixtures/robot-mini.step` (AP214, 887 entités) produite par `scripts/fixture-step.py` sous `freecadcmd` : `chassis`, `servo:S1` (Part déplacée de (10, 20, 3) contenant corps + palonnier), `aimant:A1`, `hall:U3`, `entretoise`. Noms gardés dans les `PRODUCT` du STEP.
3. ℹ️ Constaté sur le fichier réel : millimètres ; sommets en coordonnées GLOBALES (translation de la Part appliquée) ; OCCT aplatit le sous-assemblage `servo:S1` en un seul nœud portant les maillages `corps` et `palonnier`. D'où la règle ajoutée : un maillage à rôle dans un nœud sans rôle fait sa propre pièce (sinon un `servo:S2` dans un sous-assemblage `bras` serait perdu).
4. ✅ `occt-import-js` `0.0.23` en `devDependencies` de kompix-core (version exacte), jamais en `dependencies` : hors paquet et hors `.vsix`.
5. ✅ `test/step.test.ts` : 14 tests — 10 sur sorties écrites à la main (feuilles, nœud intermédiaire porteur, rôle sur sous-assemblage fusionné, maillage à rôle séparé, noms en double → `-2`, nom absent, `recentrer`, `success` faux, arbre vide, index hors bornes et positions non multiples de 3, `role-inconnu`/`role-doublon` relayés), 3 sur `robot-mini.step` lu par `occt-import-js` (pièces, rôles, repères ; boîtes en mm avec translation retrouvée ; triangles des STL = index / 3), 1 de relecture (`readSystem` → `writeSystem` identique, `checkRoles` muet).
6. ✅ Contre-épreuve : fusion du sous-assemblage faussée (une pièce par maillage) → 7 tests sur 14 rouges (dont les 3 du fichier réel) ; rétablie → 14 verts, `step.ts` identique à la sauvegarde.
7. ✅ `npm test` : kompix-core 159/159 ; kompix-editor 37/38 (échec connu `led-strip.kompix`, point 29). `npm run typecheck` et `npm run build` verts.
8. ✅ Doc : `docs/step.md` (entrée, constats, règles, problèmes, manques) ; section « Noms venus d'un STEP » dans `docs/nommage.md` ; point 6 (B6) renvoyé à D8a/D8b.
9. ⏳ Règles de conversion prises sans Frank, à confirmer (point 50).
10. ℹ️ Aucune liaison déduite (le STEP n'en porte pas) : `liaisons: []`.
11. ℹ️ `package-lock.json` non enregistré (modifié par Frank avant le lot) : point 52. `npm install` normal, lock touché de +10 lignes seulement.
12. ℹ️ CHANGELOG : rien, aucune fonction visible (la commande d'import viendra avec D8b). Pas de `.vsix`.
13. ℹ️ `packages/kompix-core/scripts/__pycache__/` créé par le passage de `freecadcmd` : laissé non suivi, non enregistré.

---

# v2026.10.0.20 (Kompix Editor) — D7b : rôle ultrason, paquets hcsr04 et hall

1. ✅ `roles.ts` : rôle `ultrason` (sorte `propre`, type accepté `hcsr04`) ajouté à `RoleName` et à `ROLES`, entre `hall` et `roue` ; commentaire de tête mis à jour. `parseRole` et `checkRoles` inchangés (pilotés par la table).
2. ✅ `roles.test.ts` : table du contrat ; `ultrason:U1` et `Ultrason:U1` reconnus (propre, repère `U1`) ; doublon → `role-doublon` ; source `servo` → `role-type` ; schéma `U1 → hcsr04` sans problème, `U1 → hall` → `role-type`.
3. ✅ Contre-épreuve : `ultrason` retiré provisoirement de `ROLES` → 5 tests de `roles.test.ts` rougissent (18/23) ; rétabli → 23/23.
4. ✅ Paquet `hcsr04` (Béta, `2026.11.0`, fabriqué par `build-meca.ts`) : carte 45 × 20 × 1,6 (dessous à Z = 0), transducteurs Ø 16 × 12 en x = ±13 ; axe `faisceau` (0, 0, 13,6) `dir: 'z'`, sommet du volume : le rayon part vers +Z. Dessin 2D et pattes VCC, TRIG, ECHO, GND capturés dans Kablix (`tools/capture-kablix.mjs hc-sr04 hall`, ajoutés à `kablix-capture.json`, captures existantes intactes).
5. ✅ Paquet `hall` (Béta, `2026.11.0`) : boîtier TO-92 aplati 4,5 (X) × 1,6 (Y) × 3,5 (Z), sans axe nommé ; pattes V+, GND, S capturées dans Kablix (élément `kablix-hall`, boîtier TO92S nu, pas un module). Attributs par défaut repris du catalogue de Kablix pour les deux paquets.
6. ℹ️ Pattes du Hall non modélisées en volume : elles agrandiraient la boîte englobante par laquelle Kablix lit le capteur (D7a).
7. ✅ `sim.ts` : modèles `hcsr04` (vcc/trig/echo/gnd) et `hall` (vcc/gnd/out = V+/GND/S), comme servo/moteur/aimant ; `led-chain.test.ts` (liste des modèles) suit.
8. ✅ `meca.test.ts` : les neuf paquets s'ouvrent, valides, Béta ; `hcsr04` : version, pattes, boîte 45 × 20 × 13,6, axe `faisceau` au sommet, transducteurs Ø 16 × 12 à entraxe 26 ; `hall` : version, pattes, boîte, aucun axe. Banc `npm run bench` section 16 : neuf paquets, lignes de simulation — vert.
9. ✅ Docs : `bibliotheque.md` (neuf paquets, deux lignes, écart « faisceau »), `nommage.md` (rôle `ultrason`), `format-v2.md` (modèles `hcsr04`, `hall`). CHANGELOG : Projets Kablix et Bibliothèque mécanique.
10. ✅ `npm test` : kompix-core 145/145 ; kompix-editor 37/38 (échec connu `led-strip.kompix`, point 29). Typecheck et construction verts.

---

# v2026.10.0.19 (Kompix Editor) — D6b′ : voie de la conduite différentielle

1. ✅ `KinWheel` gagne `piece` (pièce roue = `l.a.piece` du couplage `roue-sol`), renseigné par `buildKinematics`.
2. ✅ `rollStep` : point de contact de chaque roue = origine de la pièce roue projetée sur l'axe de son pivot (`wheelContact`, repère du châssis), au lieu de `j.point`. Voie = écart de ces deux points. Défaut relevé par `verify:volumes` de Kablix (v2026.11.5.344) : pivots du robot deux roues à 90 mm, roues à 147 mm, virage 1,6 fois trop rapide.
3. ℹ️ `rel` d'un nœud = `inv(parent.doc)·doc` : pose de la pièce dans le repère de la pièce PARENTE de la liaison (le châssis pour une roue), pas relative au pivot, prise à la pose du document (= valeur `zero`, où `jointMat` vaut l'identité). L'origine de la roue dans le repère du châssis est donc `rel.t` ; sa rotation propre autour de l'axe ne change pas la projection.
4. ✅ `checkWheels` : contrôle de coaxialité inchangé (sur la droite des axes) ; en plus, deux roues au même point de contact (voie nulle, division par zéro) sont refusées `roues-incompatibles`.
5. ✅ Tests : `carDoc` pose les roues le long de l'axe (troisième terme) ; nouveau cas pivots à ±45 / roues à ±73,5 (ligne droite r·θ, rotation sur place lacet = 2rθ/147 milieu fixe, châssis décalé de l'essieu) ; refus voie nulle ; robot deux roues de `meca.test.ts` : lacet exact 2·32,5·90/147.
6. ✅ Contre-épreuve : retour provisoire à `j.point` → le nouveau test et le test `meca` du robot deux roues rougissent (135/137) ; rétabli → 137/137.
7. ✅ `docs/cinematique.md` : phrase de la voie précisée. CHANGELOG : correction côté utilisateur (Projets Kablix).
8. ✅ `npm test` : kompix-core 137/137, kompix-editor 37/38 (échec connu `led-strip.kompix`, point 29) ; typecheck et construction verts.

---

# v2026.10.0.18 (Kompix Editor) — D4 : fabrication

1. ✅ `packages/kompix-core/src/fabrication.ts` (exporté par `index.ts`, sans three.js ni Node) : `pieceSvg` (mm, `width="…mm"`, trait `#ff0000` de 0,1 mm, sans remplissage, y vers le bas = dessin de la planche, pas de miroir), `pieceDxf` (ASCII R12, `$INSUNITS = 4`, une `POLYLINE` fermée par contour, y retourné pour la même image), `piecesSheet` (pièces de même épaisseur en rangées, marge et écart 2 mm, `maxWidth` facultatif, épaisseurs mêlées refusées), `pieceTriangles` / `pieceStl` (STL binaire, pièce à plat de z = 0 à ep), `modelStl(model, assembly?)` (ensemble monté par `placements`/`placePoint` : `rot`, `pos`, `miroir`, sous-ensembles), `stlBinary`, `pieceArea`, `pieceRings`, `triangulateRings`. Pièce maillée : `FabricationError` (`not-extruded`).
2. ✅ Trianguleur propre (découpe d'oreilles, trous reliés par ponts d'Eberly, contours nettoyés des doublons et points alignés) : `collision.ts` passait par `THREE.ShapeUtils`, interdit dans kompix-core.
3. ✅ `packages/kompix-editor/src/scad.ts` : `findOpenscad(env, opts?)` (`KOMPIX_OPENSCAD`, puis `PATH`/`Path`, puis les deux dossiers Program Files sous Windows) et `scadToStl(scad, out, { openscad?, timeout = 120 s })`, erreur nommée `ScadError` (`not-found`/`timeout`/`failed`) avec la sortie d'OpenSCAD. Placé dans l'éditeur : kompix-core n'a ni types ni modules Node (il est aussi embarqué dans la webview).
4. ✅ Commandes `kompixEditor.exportLaser`, `kompixEditor.exportStl`, `kompixEditor.importScad` (catégorie « Kompix », visibles quand la visionneuse est active ; `src/fabrication-commands.ts`) sur le dernier panneau actif ; l'import `.scad` réutilise la fin de l'import de maillage (`sendMesh`, découpé d'`importMesh`) en STL, mm, Z en haut, nom = nom du `.scad`. Titres EN dans `package.nls.json`, FR dans `package.nls.fr.json` ; messages EN dans le code, FR dans `l10n/bundle.l10n.fr.json`.
5. ✅ Tests `packages/kompix-core/test/fabrication.test.ts` (10) : SVG 40 × 20 (coins, trou, trait, marge), sens non retourné, refus des pièces maillées (SVG/DXF/STL), `chassis-2-roues` (taille = boîte 120 × 160, 7 trous), planche (positions, 2ᵉ rangée, épaisseurs mêlées), DXF (R12, `$INSUNITS`, polylignes fermées, y retourné, `EOF`), triangulation (aire, triangles directs), STL pièce (taille 84 + 50 n, fermé, orienté, volume = aire × ep pour rectangle, plaque trouée, châssis ; normales écrites ; posée sur z = 0), STL ensemble `rot` + `miroir` (boîte attendue, pièce maillée laissée de côté), araignée entière (volume = Σ aire × ep).
6. ✅ Tests `packages/kompix-editor/test/scad.test.ts` (4) : `findOpenscad` sur faux environnements, échec nommé, conversion réelle `cube([10,20,3]);` → STL relu par three.js 10 × 20 × 3 et script faux → message d'OpenSCAD remonté (OpenSCAD Nightly trouvé dans Program Files : test non sauté), STL de kompix-core relu par le chargeur STL de three.js.
7. ✅ Contre-épreuves : parois en sens inverse → 3 tests STL rouges ; trous oubliés dans la triangulation → 3 rouges ; variable `KOMPIX_OPENSCAD` ignorée → 1 rouge ; rétabli → vert.
8. ✅ Doc [docs/fabrication.md](../Kablix/kompix_editor/docs/fabrication.md) : formats, unités, sens, convention de trait, ouverture dans Bambu Studio / LightBurn / Inkscape / LibreCAD, import `.scad`, limites.
9. ✅ Typecheck et construction verts ; `kompix-core` 136/136, `kompix-editor` 37/38.
10. ℹ️ Échec connu `led-strip.kompix` (point 29), non touché. Pas de `.vsix` (mode nuit).
11. ⏳ Convention de trait, recette F5, limites, autres langues : points 40 à 43.

---

# v2026.10.0.17 (Kompix Editor) — D3 : bibliothèque mécanique de départ

1. ✅ Sept paquets `.kompix` v2 dans `components/meca/`, tous `"experimental": true` dès la création, version `2026.11.0` : `servo` (axes `horn`, `fixation-1`, `fixation-2`), `moteur-dc` TT (`arbre`, `fixation-1`, `fixation-2`), `roue` Ø 65 (`moyeu`, propriété `diametre`, forme calculée), `engrenage` module 1 (`moyeu`, propriétés `dents`/`epaisseur`/`alesage`, forme calculée en développante), `aimant` Ø 10 × 3 (`pose`, pôles par la couleur), `palier` 608 (`alesage`), `chassis-2-roues` (plaque extrudée unique de 3 mm, axes `moteur-gauche`/`moteur-droit` alignés, `roue-folle`).
2. ✅ Fabrication reproductible : `node packages/kompix-core/scripts/build-meca.ts` (sources dans `components/source/meca/`, dont `kablix-capture.json` : dessins 2D et pattes du servo, du moteur et de l'aimant capturés dans Kablix). Le script valide, relit et refuse un paquet sans drapeau Béta.
3. ✅ kompix-core : modèles de simulation `servo`, `moteur-dc`, `aimant` ajoutés à `SIM_MODELS` (sans champ, pattes de rôle de Kablix contrôlées) ; type `ResolvedKablixModel` ; `modelAxes(model3d)` (axes nommés de tous les ensembles, pour `buildKinematics`).
4. ✅ Visionneuse : ligne « Simulation : servo — GND + V+ + PWM » pour les modèles Kablix ; l'essai des LED ne se branche que sur `led-chain`.
5. ✅ Tests `packages/kompix-core/test/meca.test.ts` : chaque paquet s'ouvre, valide en v2, porte `experimental`, expose ses axes et sa simulation ; propriétés qui changent le volume ; engrenages 20/40 → rapport −½ ; châssis + 2 moteurs (encastrement) + 2 roues (pivot + `roue-sol`) sans problème, ligne droite de π·D par tour, rotation sur place autour du milieu de l'essieu. kompix-core 126/126.
6. ✅ Contre-épreuve : drapeau Béta retiré → 7 tests rouges ; axe `horn` retiré → 1 rouge ; rétabli et refabriqué → vert.
7. ✅ Banc de la visionneuse, section 16 : les sept paquets affichés en volume (6, 4, 3, 1, 2, 3, 1 pièces) avec leur ligne de simulation ; tout vert.
8. ✅ Doc : [docs/bibliotheque.md](../Kablix/kompix_editor/docs/bibliotheque.md) (pièces, dimensions, axes, propriétés, type Kablix, exemple de `system.json`, écarts) ; modèles Kablix dans [docs/format-v2.md](../Kablix/kompix_editor/docs/format-v2.md) ; `modelAxes` dans [docs/cinematique.md](../Kablix/kompix_editor/docs/cinematique.md).
9. ℹ️ Les roues pivotent sur le châssis (`buildKinematics` exige un même parent de pivot pour les deux roues d'un `roue-sol`) ; les moteurs y sont encastrés.
10. ℹ️ `kompix-editor` 33/34 : échec connu `led-strip.kompix` (point 29), non touché. Typecheck et construction verts.

---

# v2026.10.0.16 (Kompix Editor) — D5 : convention de nommage rôle:repère

1. ✅ `packages/kompix-core/src/roles.ts` (exporté par `index.ts`, sans dépendance) : table figée `ROLES` (rôle → `kind` propre/entraîné/sol, types acceptés), conforme au contrat de `docs/systeme_specification.md` de Kablix.
2. ✅ `parseRole(nom)` : coupure au premier `:`, espaces de bord retirés, rôle insensible à la casse, `sol` seul ; `role-inconnu`, `role-sans-repere` (`servo:`, `sol:x`). `effectiveRef(piece)` : `ref`, sinon repère d'un rôle propre.
3. ✅ `checkRoles(doc, schema?)` → `{ roles, problems }` : `role-inconnu`, `role-sans-repere`, `role-ref-different`, `role-doublon` (repère effectif), `role-type` (par `source`, et par schéma s'il est fourni), `role-repere-absent` (rôle entraîné, avec schéma). Pièce en défaut absente de `roles` (inerte), sauf `role-ref-different` (`ref` l'emporte).
4. ✅ `test/roles.test.ts` : 19 tests (table, chaque rôle, casse, espaces, premier `:`, sans `:`, `sol`, `sol:x`, `servo:`, inconnu, `ref` différent, doublon, deux roues sur un moteur, type par source puis par schéma, repère entraîné absent, pièce `fichier` sans type).
5. ✅ Contre-épreuve : coupure au DERNIER `:` → 1 test rouge ; contrôle de doublon neutralisé → 1 test rouge ; rétabli, 19/19.
6. ✅ Inspecteur de l'éditeur 3D : sous le nom de la pièce d'assemblage, le rôle reconnu (« Rôle : servo de Act1 ») ou la faute (« Rôle inconnu : srevo »), caché sans rôle ; 4 chaînes de base anglaises dans `UI_STRINGS`, FR dans `l10n/bundle.l10n.fr.json`.
7. ✅ Banc de la visionneuse (`npm run bench`) : 3 contrôles (nom libre, `Servo:Act1`, `srevo:Act1`), tout vert ; contre-épreuve sur l'ancien `main.ts` → 2 rouges.
8. ✅ `docs/nommage.md` : API, contrôles, choix là où le contrat laisse de la marge.
9. ✅ Typecheck et construction verts ; `kompix-core` 116/116.
10. ℹ️ `kompix-editor` 33/34 : échec connu `led-strip.kompix` (point 29), non touché. Kablix non modifié ; `kinematics.ts` non modifié.
11. ⏳ `checkRoles` affiché, écarts à reporter, autres langues : points 32 à 34.

---

# v2026.10.0.15 (Kompix Editor) — D2 : solveur cinématique en arbre

1. ✅ `packages/kompix-core/src/kinematics.ts` (exporté par `index.ts`, sans dépendance) : matrices 3×4 (`Mat`, `poseToMat`, `matToPose`, `matMul`, `matInv`, `matAxisRot`…) à la convention du format (`rotXYZ` réutilisé).
2. ✅ `buildKinematics(doc, axesOf)` → `{ tree, problems }` : arbre `encastrement`/`pivot`/`glissiere` (`a` enfant, `b` parent), poses relatives figées depuis le document ; engrenages et roues à part.
3. ✅ `solve(tree, q, base?)` : poses monde, bornes `min`/`max` (saturation dans `saturated`), `zero`, engrenages propagés meneur d'abord (valeur fournie pour un pivot mené ignorée, `variable-menee`), `base` pour imposer la pose d'une pièce.
4. ✅ `rollStep(state, tree, deltas)` pur : une roue (`rayon × Δθ`) ou conduite différentielle (voie tirée des poses, arc intégré exactement) ; `rollStart`, `rollBase`, `rollChassis`.
5. ✅ Refus : `boucle-fermee`, `axe-absent`, `engrenage-sans-pivot`, `couplage-cycle`, `roue-sans-rayon`, `roues-incompatibles`, `type-inconnu`, plus `parametre-invalide` et `roue-sans-pivot` ; pièces concernées laissées à leur pose du document, reste résolu.
6. ✅ `test/kinematics.test.ts` : 16 tests (matrice = `rotXYZ`, servo + palonnier à 0/90/180°, pièce tournée, chaîne de deux pivots, bornes, `zero`, glissière, engrenages externe/interne/rapport/chaîne, roue seule 2πr, conduite différentielle, chaque refus).
7. ✅ Contre-épreuve : rotation du pivot neutralisée → 6 tests rouges ; ordre des produits de matrices inversé → 9 tests rouges ; rétabli, 16/16.
8. ✅ `docs/cinematique.md` : API, conventions, cas refusés, écarts à la spécification de Kablix.
9. ✅ Typecheck et construction verts ; `kompix-core` 97/97.
10. ℹ️ `kompix-editor` 33/34 : échec connu `led-strip.kompix` (point 29), non touché. Kablix non modifié. Rien dans l'interface.
11. ⏳ Animation dans la visionneuse et report des écarts dans la spécification de Kablix : points 30 et 31.

---

# v2026.10.0.14 (Kompix Editor) — D1 : document système du .projix

1. ✅ `packages/kompix-core/src/system.ts` (exporté par `index.ts`) : types `SystemDoc`, `SystemPiece`, `SystemLink`, `SystemPose`, `SystemSource`, `SystemEnd`, conformes à `docs/systeme_specification.md` de Kablix (format `kablix-system` v1).
2. ✅ `readSystem(raw)` tolérant → `{ doc, problems }` ; codes repris de Kablix (`format`, `version-future`, `piece-invalide`, `piece-doublon`, `liaison-invalide`, `liaison-doublon`, `liaison-piece-absente`) plus `chemin-refuse` (`..`, absolu, lettre de lecteur). Pièce ou liaison écartée = gardée brute dans `doc.rejected`.
3. ✅ `writeSystem(doc)` : champs inconnus de chaque objet (racine, pièce, source, pose, liaison, bout) rangés dans `extra` à la lecture et regravés ; entrées écartées regravées en fin de liste.
4. ✅ `readProjixSystem(zipBytes)` / `writeProjixSystem(zipBytes, doc, files)` (jszip) : seuls `system.json` et `system/…` changent, les autres entrées ressortent au même contenu octet pour octet ; `doc` absent = montage retiré ; chemin de fichier refusé = erreur.
5. ✅ `test/system.test.ts` : 10 tests (aller-retour, inconnus, chaque écart, version future, chemins, `.projix` fabriqué avec jszip, entrées étrangères comparées octet pour octet, ajout puis retrait). Contre-épreuve faite : archive neuve au lieu de l'archive lue → 2 tests rouges, puis rétabli.
6. ✅ Typecheck et construction verts ; `kompix-core` 81/81.
7. ℹ️ `kompix-editor` 33/34 : l'échec (`led-strip.kompix`) vient de `components/led-strip.kompix` modifié avant le lot (valeur 10 → 12), non touché ; voir point 29.
8. ⏳ Commande d'export dans l'éditeur et `systemFromAssembly` : points 27 et 28. Kablix non modifié.

---

# v2026.10.0.13 (Kompix Editor)

1. ✅ Icône de l'extension : `kompix-editor.png` (1254 px, dessin de Frank) réduit en 256 px (Lanczos, transparence gardée) → `packages/kompix-editor/media/icon.png`, champ `icon` du manifeste.
2. ✅ `kompix-editor.png` et `kompix-editor.ico` enregistrés à la racine tels que livrés (sources, hors paquet).
3. ℹ️ `.ico` sans usage pour l'instant : VS Code n'en lit pas ; il servira à une association Windows des fichiers `.kompix` si Frank la demande. Kablix non modifié.

---

# v2026.10.0.12 (Kompix Editor)

1. ✅ `npm run package` à la racine : construction puis `vsce package --no-dependencies` (esbuild met three, lit et kompix-core dans `dist/`) → `kompix-editor.vsix` à la racine du dépôt (ignoré par git).
2. ✅ `@vscode/vsce` 4.0.0 en dépendance de développement de l'extension (même version que Kablix).
3. ✅ `packages/kompix-editor/.vscodeignore` : ni `src/`, ni `test/`, ni `.map`, ni outils de construction dans le paquet ; `LICENSE` (copie de la racine) et `README.md` d'extension en français.
4. ℹ️ `.vsix` non construit (sur demande de Frank seulement) ; contenu contrôlé par `vsce ls`. Kablix non modifié.

---

# v2026.10.0.11 (Kompix Editor)

1. ✅ `Recette mécatronique.md` (partie K) : recette à la main de toute l'extension, 11 parties (préparation et tests automatiques, ouverture, visionneuse, poses, assemblage, vue Kablix, maillages, propriétés et dessin calculé, essai des LED, robustesse, validations réservées à Frank), une ligne par geste et son résultat attendu, libellés de l'interface en français.
2. ✅ README : renvoi vers `Recette mécatronique.md` (partie K).
3. ℹ️ Documentation seule : code inchangé. Kablix non modifié.

---

# v2026.10.0.10 (Kompix Editor)

1. ✅ C5 — `components/source/led-strip/shape.mjs` : script de forme du ruban, copie de `stripGeometry` (spirale d'Archimède, LED 0 à l'extérieur, connectique centrée sur la grille) et du rendu de `<kablix-led-strip>`, élément par élément ; LED marquées `class="pixel"` dans l'ordre de la chaîne ; mêmes replis que Kablix (nombre illisible → 10, protocole inconnu → WS2812).
2. ✅ Volume calculé (1 px = 1 mm) : par LED une bande de ruban 12 × 12 tournée dans le sens du ruban (`habillage` : les bandes se chevauchent dans les tours) et une LED 8 × 8 marquée `pixel` ; connectique pleine. Aucune collision (1, 10, 60 LED).
3. ✅ `packages/kompix-core/scripts/convert-led-strip.ts` → `components/led-strip.kompix` : v2, Béta, propriétés du catalogue de Kablix (nombre de LED, protocole, ordre des couleurs sous `showIf`), `sim` `led-chain` relié aux propriétés, ancre GND, `schema.svg` par défaut, aide FR/EN et image de Kablix, l10n FR (libellés, RVB/BRV/VRB).
4. ✅ `tools/capture-kablix.mjs` : un cas peut régler des attributs (`"led-strip?leds=60&protocol=apa102"`). Capture `components/source/led-strip-capture.json` : 12 réglages (1, 2, 10, 60, 300 LED ; WS2811, WS2812, APA102, WS2801 ; `leds=0`, `leds=7.9`, protocole inconnu). Kablix non modifié.
5. ✅ Tests (`kompix-editor/test/led-strip.test.ts`) : chaque cas rendu au px près dans le bac à sable (`runShape`) — taille, pattes, dessin (suite d'éléments, attributs triés) ; `anchorShift` = `stripShift` de Kablix, mêmes pastilles pour 1 et 300 LED recalées sur GND ; volume ; paquet (valide, Béta, script = source, FR, `resolveSim`, trame décodée) ; document de l'éditeur à 60 LED APA102. Banc section 15 : le vrai paquet à 60 LED, essai des LED allumé dans le dessin et le volume (+4 contrôles).
6. ✅ Contre-épreuves (11) : centre arrondi, entrée à l'est, connectique SPI décalée, LED 0 au centre, angle à deux décimales, nombre arrondi, ruban plein, LED non marquées, paquet sans Béta, choix non traduit, ordre des couleurs non relié → tests rouges. Code rétabli, paquet régénéré.
7. ⏳ Côté Kablix (copie dans `kablix_components/`, `testkablix` avant/après, retrait de l'élément intégré) : sur demande de Frank.
8. ℹ️ Tests : 71 (kompix-core) + 34 (éditeur) verts ; banc 112 ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.9 (Kompix Editor)

1. ✅ C4 — `kompix-core/led-chain.ts` : `pixelStyle(rgb)` = rendu `setPixel` de Kablix (intensité = plus forte composante, éteinte sous `PIXEL_LIT` 0,004, boîtier `255 + (c − 255)·√intensité`, deux `drop-shadow`), plus la teinte pure et l'intensité pour le volume ; `rainbowFrame(n, niveau)` (LED 0 rouge).
2. ✅ Volume : champ de pièce `pixel` (rang dans la chaîne, entier ≥ 0, contrôlé). `scene.ts` : `paintPixels(couleurs)` met à la pièce un matériau propre (boîtier teinté, émission de la couleur pure × intensité), rappelé après chaque teinte (choix, collision).
3. ✅ Éditeur : bouton « Essai des LED » (panneau Propriétés, visible si le modèle `led-chain` se résout) — trame arc-en-ciel passée par `driveLedChain` (donc par le décodeur du protocole choisi), LED du dessin (`.pixel`, dans l'ordre) et pièces `pixel` allumées ; suit protocole et nombre ; relâché, tout s'éteint.
4. ✅ Pas de `render()` dans le script de forme : l'hôte peint, le paquet ne fait que marquer ses LED (choix « plus simple » de la feuille de route).
5. ✅ Tests : empreinte du rendu de Kablix (corps de `setPixel` LU dans `led-strip-element.mts` et exécuté sur 48 couleurs : noir, seuil, primaires, tirées au sort) dans `test/fixtures/pixel-style-kablix.json` ; arc-en-ciel ; contrôle de `pixel`. Banc : +7 contrôles.
6. ✅ Contre-épreuves (7) : teinte sans racine, seuil décalé, arc-en-ciel inversé, `pixel` non contrôlé → test kompix-core rouge ; volume jamais allumé, essai figé au changement de propriété, LED jamais éteintes → banc rouge. Code rétabli.
7. ⏳ Kablix peint ses LED lui-même : à brancher côté Kablix, sur demande de Frank.
8. ℹ️ Tests : 71 (kompix-core) + 29 (éditeur) verts ; banc 108 ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.8 (Kompix Editor)

1. ✅ C3 — `kompix-core/led-chain.ts` : `Ws2812Decoder` et `SpiLedStripDevice` copiés à l'identique de Kablix (seul changement : `count` en champ explicite, le mode « types effacés » de Node refuse les propriétés de paramètre), `ledChainDecoder`, `driveLedChain` (couleurs → fronts T0H/T1H ou octets APA102/WS2801 → décodeur → couleurs lues).
2. ✅ `kompix-core/sim.ts` : `SIM_MODELS` (registre ; `led-chain` = `count` obligatoire, `protocol`, `order`), `resolveSim(manifeste, props)` = table de Kablix (`neopixelBindings`, `spiStripBindings`, `neopixelCount`) : protocole inconnu → WS2812, nombre illisible → 10, WS2811 en RGB, WS2812 en GRB, SPI en RGB sauf WS2801 qui suit son réglage ; pattes de rôle DIN ou DI + CI ; reset 300 µs.
3. ✅ Validation du bloc `sim` : v2 obligatoire, modèle et champs connus, `$propriété` existante, littéraux contrôlés, champs obligatoires, pattes de rôle présentes (sauf forme calculée : contrôle à l'exécution).
4. ✅ Éditeur : ligne « Simulation : led-chain — WS2812 · 10 LED · GRB · DIN » dans le panneau Propriétés, recalculée à chaque propriété ; modèle inconnu signalé (« servo ? ») ; panneau visible avec une simulation seule.
5. ✅ Tests : empreinte des décodeurs ORIGINAUX de Kablix (42 cas tirés au sort : 16 et 125 cycles/µs, 3 ordres, 1 à 60 LED, bruit de ±20 %, pauses courtes ou longues, débuts noirs, trames trop longues ; APA102 et WS2801) rangée dans `test/fixtures/led-chain-kablix.json`, rejouée sur la copie ; table de `resolveSim` ; aller-retour `driveLedChain` sur tous les protocoles et ordres ; validation. Banc : +6 contrôles.
6. ✅ Contre-épreuves (8) : plancher de flush retiré, verrou WS2801 doublé, luminosité APA102 ignorée, WS2811 en GRB, `$propriété` non substituée, `$propriété` inconnue acceptée, essai WS2801 sans l'ordre → test kompix-core rouge ; ligne Simulation figée → banc rouge. Code rétabli.
7. ⏳ Kablix garde ses décodeurs : à remplacer côté Kablix, sur demande de Frank.
8. ℹ️ Tests : 68 (kompix-core) + 29 (éditeur) verts ; banc 101 ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.7 (Kompix Editor)

1. ✅ C2 — Forme procédurale : `kompix-core/shape.ts`. `ShapeResult` = ce que rend `shape(props)` : `width`, `height`, `svg` (contenu, repère `0 0 w h`), `pins`, `pixels` (LED, pour C4), `model3d` facultatif. `validateShapeResult` (dimensions, pattes, doublons, ancre présente, LED, volume ; patte hors grille de 10 px = avertissement), `anchorShift` (décalage qui garde l'ancre en place = `stripShift` de Kablix), `shapeSvg`.
2. ✅ Manifeste v2 : `shape` (script de l'archive) et `anchor` (patte qui ne bouge pas), validés ; script absent du paquet = erreur.
3. ✅ Éditeur : `src/shape-runner.ts` — module ES ramené à un script (`export` retiré, `import` refusé), `node:vm` à contexte vide, génération de code par chaîne interdite, délai de 1 s au chargement comme à l'appel ; propriétés entrantes et résultat sortant en JSON.
4. ✅ `PoseDocument` procédural : forme calculée au chargement et à chaque propriété (annuler compris) ; volume calculé en lecture seule, jamais écrit (seul le manifeste change) ; erreur du script rangée (`shape`), propriétés toujours réglables.
5. ✅ Webview : panneau « Dessin » — SVG du script nettoyé (`script`, `foreignObject`, `on…`, liens externes retirés), pattes en pastilles nommées, ancre en bleu, légende (taille, nombre de pattes, ancre).
6. ✅ Tests : +5 kompix-core (résultat correct et fautif, hors grille, ancre, manifeste), +5 éditeur (exports, refus, bac à sable, document recalculé et ancre fixe, script fautif). Banc : +7 contrôles, dont `<script>` et `onclick` du dessin jamais exécutés.
7. ✅ Contre-épreuves (12) : `onclick` gardé, ancre non marquée → banc rouge ; `eval` permis, délai retiré à l'appel ou au chargement, forme non recalculée, volume calculé écrit, procédural éditable → test éditeur rouge ; ancre absente acceptée, script manquant accepté → test kompix-core rouge. Code rétabli.
8. ⏳ Chargeur de Kablix : à faire côté Kablix, sur demande de Frank.
9. ℹ️ Tests : 64 (kompix-core) + 29 (éditeur) verts ; banc 95 ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.6 (Kompix Editor)

1. ✅ C1 — Propriétés typées : `kompix-core/params.ts`. `KompixParam` garde la forme v1 (`{ name, label, value: number }`) et gagne en v2 `type` (`int`, `number`, `enum`, `string`, `bool`), `min`, `max`, `step`, `unit`, `choices` (valeurs ou `{ value, label }`), `showIf`. Outils : `paramType`, `choiceList`, `coerceParam` (arrondi, bornes, choix inconnu → défaut), `paramProps`, `visibleParams`.
2. ✅ `showIf` : petit analyseur (`parseCondition`/`evalCondition`) — `==`, `!=`, `in [...]`, `!`, `&&` (plus fort que `||`), parenthèses, nom seul = case cochée. Jamais d'`eval` : un paquet est une donnée étrangère.
3. ✅ Validation : champ typé en v1 = erreur ; type inconnu, entier non entier, valeur hors bornes, `min > max`, liste sans choix ou valeur absente des choix, `choices` hors liste, condition illisible ou vers une propriété inconnue, nom en double.
4. ✅ `l10n` : bloc `choices` (libellé de chaque choix, par propriété puis par valeur).
5. ✅ Éditeur : panneau « Propriétés » en tête de la barre latérale (nombre, liste, case, texte ; unité), libellés et choix traduits par l'hôte (langue de VS Code), `showIf` appliqué tout de suite ; la valeur part à l'hôte (`setParam`) → `PoseDocument.setParam` change la valeur par défaut du manifeste, annulable, « modifié » suit aussi le manifeste. Réglable même sur un paquet sans volume.
6. ✅ Tests : +5 kompix-core (conversion, showIf du ruban, grammaire et refus, validation, traduction des choix), +3 éditeur (annuler/rétablir/enregistrer, paquet sans volume, `.model3d.json` sans propriété). Banc : +10 contrôles (88 verts), case cochée à la vraie souris.
7. ✅ Contre-épreuves : showIf non rafraîchi, valeur brute envoyée, lecture seule non grisée → banc rouge ; « modifié » sans le manifeste, manifeste non écrit → test éditeur rouge ; v1 typée acceptée, priorité `&&`/`||` perdue, choix non traduits → test kompix-core rouge. Code rétabli.
8. ⏳ Inspecteur et créateur de Kablix : à faire côté Kablix, sur demande de Frank.
9. ℹ️ Tests : 59 (kompix-core) + 24 (éditeur) verts ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.5 (Kompix Editor)

1. ✅ B4 — Import de maillages : `kompix-core/mesh.ts` (`meshFormat`, `MESH_UNITS`, `meshDefaults` : STL = mm et Z en haut, glTF = m et Y en haut ; `uniqueMeshPath` dans `meshes/` ; `addPiece` ; `pieceOutline` = rectangle w × h d'une pièce maillée, pris par `modelBounds`, les contraintes et les collisions). Champs v2 `meshScale` (mm par unité), `meshUp` (`y`/`z`), `habillage`, validés ; `setPose` les règle (échelle → w/h/ep à l'échelle, axe vertical → h et ep échangés, épaisseur refusée).
2. ✅ Lecture (`src/mesh-geometry.ts`) : chargeurs de three.js (STL binaire et texte, .glb, .gltf à données intégrées), tous les maillages fusionnés dans leur pose, couleur de base de chaque matériau en couleur de sommet, mise en mm, Y → Z, centre de la boîte à l'origine. Tourne sous Node (tests) comme dans la webview.
3. ✅ Hôte : bouton « Importer un maillage… » → dialogue de fichier, unité, axe vertical, pleine/habillage, ensemble (QuickPick) ; la webview lit et mesure, renvoie la pièce (`addMesh`) ou l'échec (`meshError`) ; `PoseDocument.addMesh` l'ajoute avec ses octets, annulable. Enregistrement : fichier dans le paquet (`.kompix`) ou à côté du JSON (`.model3d.json`, dossier `meshes/`), seulement s'il est encore référencé. Chaque panneau ne reçoit un maillage qu'une fois. CSP : `connect-src blob: data:` (images des glb).
4. ✅ Webview : géométries lues une fois (clé fichier + échelle + axe), boîte grise d'attente, scène reconstruite à la fin de la lecture ; pièce importée choisie ; inspecteur « Maillage » (fichier, triangles, échelle, axe vertical, case Habillage ; épaisseur grisée).
5. ✅ Vue Kablix : pièces maillées retirées et signalées (« N pièce(s) maillée(s) : absente(s) dans Kablix. »).
6. ✅ Tests : +5 kompix-core (formats, chemins, ajout et boîte, pose, validation), +4 lecture (STL binaire/texte en pouces, glb deux nœuds m → mm et Y → Z avec couleur, gltf intégré, fichiers illisibles), +2 document (`.kompix` : écrit dans le paquet, pas s'il est annulé, relu ; `.model3d.json` : à côté, absent = erreur).
7. ✅ Banc : +15 contrôles (STL et glb mesurés, échec renvoyé, pièce choisie, maillage lu à sa pose, inspecteur et échelle, collision pleine/habillage, couleurs, vue Kablix). 78 verts.
8. ✅ Contre-épreuves : rotation Y → Z retirée → banc rouge ; échelle retirée → banc rouge ; habillage non sauté → banc rouge ; avertissement retiré → banc rouge ; géométrie partagée prise pour une boîte → banc rouge ; tous les importés écrits même annulés → test rouge ; maillages non relus → 2 tests rouges. Code rétabli.
9. ℹ️ Le filtre des pièces maillées dans la vue Kablix est un garde-fou : iso3d ne trace déjà rien d'un contour vide (sa contre-épreuve reste verte).
10. ℹ️ Tests : 54 (kompix-core) + 21 (éditeur) verts ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.4 (Kompix Editor)

1. ✅ B3 — Pastilles d'articulation : listées sous leur ensemble, choisies d'un clic (bille ou liste), déplacées par poignée (translation seule, aimantée), inspecteur (nom, position, direction). Message `axisEdit` → `PoseDocument.editAxis` → `setAxis` : annulable comme une pose.
2. ✅ « Emboîter sur » : renomme la pastille dans la famille d'un autre ensemble (`fitName`) ; le montage d'iso3d pose alors un exemplaire par pastille de la famille. Nom invalide ou déjà pris refusé dans la webview.
3. ✅ Contraintes : `kompix-core/assemble.ts` (`coaxial`, `flush`, `axisVector`, `pieceNormal`) ; boutons Coaxial et Plaquer avec écart (= distance) vers une pièce ou une pastille. Gestes ponctuels, pas de solveur.
4. ✅ Collisions (`src/collision.ts`) : pièces triangulées en prismes convexes, test SAT, phase large par boîtes, tolérance 0,02 mm (plaqué ≠ collision). Case « Collisions », compte, pièces en rouge.
5. ✅ B5 — Vue Kablix : `src/vendor/iso3d.mts` = copie exacte du moteur de Kablix (test d'égalité quand Kablix est présent, `tools/sync-iso3d.mjs`), `src/kablix-view.ts` = cadrage de `montre.mjs`, SVG rendu par lit. Lacet réglable, éclaté et pièces cachées suivis, pièces tournées signalées.
6. ✅ Défaut trouvé par le banc : three.js écrit `display:block` en ligne sur son canevas, la vue Kablix restait dessous. `canvas[hidden]` en `!important` ; le banc lit le style calculé.
7. ✅ Banc : +26 contrôles à la vraie souris (bille cliquée, flèche de pastille glissée, emboîtement, Plaquer/écart/Coaxial = kompix-core, collisions et teinte, vue Kablix = iso3d en faces et pastilles, pièce cachée, lacet). 64 verts.
8. ✅ Contre-épreuves : tolérance de collision à 1 mm → banc rouge ; copie d'iso3d altérée → test rouge ; écart de Plaquer ignoré → banc rouge ; canevas non caché → banc rouge. Code rétabli.
9. ℹ️ L'araignée montée compte 22 collisions (0,6 à 3 mm : fémur/tibia, pattes voisines) — à voir par Frank.
10. ℹ️ Tests : 49 (kompix-core) + 15 (éditeur) verts ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.3 (Kompix Editor)

1. ✅ B2 — Éditeur de poses : poignées three.js (TransformControls) déplacer/tourner sur la pièce choisie, aimantation à la grille (pas réglable) et aux zéros des axes d'articulation (2 mm), pas d'angle réglable ; seuls les axes tirés s'aimantent. Poignées cachées à l'éclaté, avec une note.
2. ✅ Inspecteur : position, rotation, épaisseur, miroir (aucun/x/y/z) de la pièce choisie, saisis au clavier ; champs grisés en lecture seule.
3. ✅ Hôte : `CustomEditorProvider` — la webview prévisualise, l'hôte inscrit chaque pose dans l'historique (annuler/rétablir, « modifié », enregistrer, enregistrer sous, rétablir, sauvegarde de secours). `PoseDocument` sans VS Code : le `.kompix` réécrit garde ses autres fichiers intacts, le `.model3d.json` reste du JSON indenté. Relecture sur disque ignorée si modifié ou si écho de notre écriture. Rechargement : sélection et point de vue gardés.
4. ✅ `kompix-core/pose.ts` : `setPose` (nouveau modèle, arrondi au µm, rotation ramenée dans ]-180, 180], refus d'épaisseur nulle), `snapPos`, `axisZeros`, `unmirror`.
5. ✅ Miroir : la copie d'une pièce tournée est son reflet (`mirrorRot`, `Placement.rot`) ; sans effet sur les données iso3d. [docs/format-v2.md](../Kablix/kompix_editor/docs/format-v2.md) à jour.
6. ✅ Araignée et patte converties : `tools/capture-kablix.mjs` capture le dessin et les pattes du rendu Kablix (Chrome headless, Kablix lu, pas modifié) → `components/source/kablix-capture.json` ; `convert-araignee.ts` → `components/araignee.kompix`, `components/patte.kompix` (v2, `experimental: true`, aide FR/EN et image reprises de Kablix).
7. ✅ Archive : plus d'entrée de dossier datée du jour (`createFolders: false`) — même paquet, mêmes octets. Test + contre-épreuve.
8. ✅ Banc : +21 contrôles à la vraie souris (inspecteur, alignement des poignées sur une pièce tournée sur 3 axes, glisser de la flèche X, anneau Z au pas de 15°, épaisseur tapée, écho de l'hôte, éclaté, lecture seule). 38 verts.
9. ✅ Contre-épreuves : aimantation coupée → banc rouge ; ordre d'Euler XYZ → banc rouge ; `mirrorRot` retiré → test rouge. Code rétabli.
10. ✅ F5 ouvre `components/`.
11. ℹ️ Tests : 43 (kompix-core) + 6 (éditeur) verts ; typecheck vert. Kablix non modifié (`git status` propre).

---

# v2026.10.0.2 (Kompix Editor)

1. ✅ B1 — `packages/kompix-editor` : extension VS Code, visionneuse 3D en lecture seule (`CustomReadonlyEditorProvider`) ouverte par défaut sur `*.kompix` et `*.model3d.json`. three.js 0.186.1 (MIT), construction esbuild (hôte CommonJS + webview), kompix-core pris dans ses sources (condition `source`).
2. ✅ Orbite libre (OrbitControls, Z en haut), recadrage, grille, billes rouges aux zéros des axes, liste des pièces par ensemble : case cacher/afficher, « Isoler » (re-cliqué = retour), « Tout afficher », curseur d'éclaté 0–60 mm, clic dans la vue = sélection de la pièce. Rendu à la demande, couleurs du thème VS Code.
3. ✅ Relecture automatique du fichier à chaque enregistrement (boucle « redessiner → recharger » de `montre.mjs`), point de vue gardé.
4. ✅ `kompix-core/montage.ts` : port fidèle du montage d'iso3d (PLANES, MATIERES, miroir, familles d'axes, `montage`) + rotation v2 (`rotXYZ`), `placements`, `placePoint`, `modelBounds`, `pieceColor`. Fixture `montage.ref.json` calculée par le vrai `iso3d.mts` de Kablix (lu, pas modifié) : montage et bornes identiques à 1e-9 mm.
5. ✅ Banc `npm run bench` : la vraie page dans Chrome headless (WebGL SwiftShader), souris réelle en CDP — boîte three.js = kompix-core = iso3d (araignée, patte, éclaté, pièce tournée sur 3 axes), image non vide, isoler/case/tout afficher/glisser/clic de sélection. 17 contrôles verts.
6. ✅ Contre-épreuves : ordre de rotation inversé → banc rouge ; « Isoler » cassé → banc et test rouges ; signe du lacet du montage inversé → banc et 2 tests rouges. Code rétabli ensuite.
7. ✅ Lancement F5 (`.vscode/launch.json`) : ouvre le dossier des fixtures, `araignee.model3d.json` s'affiche dans la visionneuse.
8. ℹ️ Tests : 34 (kompix-core) + 1 (état de la visionneuse) verts ; typecheck des deux paquets vert.

---

# v2026.10.0.1 (Kompix Editor)

1. ✅ Dépôt à espaces de travail npm (`packages/*`), TypeScript 6.0.3, tests `node --test` exécutés sur les sources `.ts` sans compilation.
2. ✅ `packages/kompix-core` : types du format (v1 recopiée fidèlement de Kablix + v2), lecture/écriture de l'archive (ordre et date fixes : mêmes octets à chaque écriture), dessins externe/interne, l10n sans VS Code, calver (`isCalver`, `bumpCalver`, `compareVersions`), validation (`validateManifest`, `validateModel3d`, `validatePackage`), SHA-256 par WebCrypto. Ni VS Code ni DOM.
3. ✅ Étape 0.1 : inventaire des imports ([docs/inventaire-imports.md](../Kablix/kompix_editor/docs/inventaire-imports.md)).
4. ✅ Étape 0.2 : format v1 figé — les 15 paquets publiés de `kablix_components` copiés en `test/golden`, instantané `golden.json` (manifeste, empreinte de chaque fichier, empreinte des dessins extraits). Contre-épreuve faite : `groupContent` cassé → le test d'or échoue.
5. ✅ Étape 0.4 : format v2 du volume ([docs/format-v2.md](../Kablix/kompix_editor/docs/format-v2.md)) — `model3d.json` = assemblages d'iso3d + `rot`, `mesh`, `width`. Import réel de l'araignée et de la patte depuis `assemblages.mts` (`scripts/import-assemblages.ts`), validés et relus à l'identique.
6. ✅ Étape 1.1 : `kompix-core` extrait. 25 tests verts.
7. ℹ️ Le validateur a trouvé un défaut dans deux paquets publiés (`ds18b20`, `ds18b20-etanche`) : attendu explicitement par le test d'or, Kablix non corrigé.
8.
