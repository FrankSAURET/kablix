# Recette de test — piste mécatronique (Kablix + Kompix Editor)

Recette à dérouler à la main, pas à pas. Elle couvre ce que la piste mécatronique a ajouté : dans Kablix (branche `mecatronique`, lots v328 à v355) et dans Kompix Editor (lots `v2026.10.0.14` à `v2026.10.0.41`). Rédigée le 28/11/2026 (v2026.11.5.384), à partir du `todo.md` des deux projets, des fiches d'aide et des textes de l'interface ; rien n'a encore été essayé dans la vraie fenêtre (aucun essai F5).

Mode d'emploi : chaque ligne a une case **Résultat** à remplir (✅ conforme, ❌ + ce qu'on voit, ❓ pas compris ce qu'il faut valider). Une ligne ❌ ou ❓ suffit : je reprends la liste au lot suivant.

Saisie : taper `ok` (✅), `nok` (❌), `??` (❓) ou `NN` (⬜) ; Claude les remplace par les symboles à la lecture.

**Mise à jour du 09/12/2026** (tes saisies du 04/12 et du 06/12 sont gardées mot pour mot, après « Ton constat ») : raccourcis remplacés par les icônes ; cases corrigées depuis remises à ⬜ « corrigé vN, à revérifier » (A5.1, A5.3, A7.1, A7.2, A8.1, B1.6, B1.7) ; réponses écrites dans A4.5 et A7.3 ; A8.2 réécrite (démonstrateur radar) ; étapes neuves : K6.18 à K6.20 (import STEP par couleur, GLB, STEP archivé), K11 (axes et points d'ancrage), K12 (bibliothèque de composants assemblables), K13 (contraintes sur les arêtes et liaisons), B7 (cartes Uno, Mega, Pico). Les lots du 04 au 07/12 n'avaient pas touché la recette, que tu avais modifiée sans l'enregistrer.

---

# 0. Préparation

| #   | Faire                                                                                                                                                                                                              | Attendu                                                                                                                            | Résultat |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 0.1 | Kablix : dans `C:\- VS Code\Extensions\Kablix-mecatronique`, `npm run package`, puis `code --install-extension kablix-2026.11.5.<dernier>.vsix --force`, recharger la fenêtre.                                     | Kablix s'ouvre ; le numéro à 4 segments est visible (hors production).                                                             | ✅        |
| 0.2 | Kompix Editor : dans `C:\- VS Code\Extensions\Kablix\kompix_editor`, F5 « Kompix Editor » (ouvre `components/`).                                                                                                   | Une fenêtre de développement s'ouvre sur `components/`.                                                                            | ✅        |
| 0.3 | Palette « Kablix : Ouvrir la bibliothèque de composants » ; copier dedans les neuf paquets de `kompix_editor\components\meca\` (servo, moteur-dc, roue, engrenage, aimant, roulement — ex-palier —, chassis-2-roues, hall, hcsr04). | Les fichiers `.kompix` sont dans le dossier de la bibliothèque. Sans eux, la vue 3D de Kablix montre des boîtes rouges (partie A). | ✅        |
| 0.4 | (Facultatif) Tests automatiques Kompix Editor : `npm test` dans `kompix_editor`.                                                                                                                                   | kompix-core 195/195 ; kompix-editor 158/159, le seul échec étant `led-strip.kompix` (défaut connu, point 29 de son `todo.md`).     | ⬜        |
| 0.5 | (Facultatif) Tests automatiques Kablix : `npm run verify:vue3d`, `npm run verify:exemples-meca`, `npm run verify:volumes`, `npm run verify:cinematique`.                                                           | 85/85, 34/34, tous verts.                                                                                                          | ⬜        |

---

# A. Kablix

Aucune nouvelle commande de palette : tout passe par « Kablix : Ouvrir le simulateur », « Kablix : Ouvrir un projet (.projix) » et le bouton « 3D » de la barre.

## A1. Composant Aimant (Béta) sur la feuille 2D

Fichier d'essai : un projet neuf (Uno), ou `testkablix\Arduino\aimant-uno` / `testkablix\aimant-pico.projix`.

| #     | Faire                                                                                                                                                                                                                                                                                                                 | Attendu                                                                                                                                                                                                                                                                                                                                                        | Résultat                                                                                                                                                     |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A1.1  | Bibliothèque, catégorie Mécanique : poser un « Aimant » et un servo.                                                                                                                                                                                                                                                     | Barreau 20 × 10 mm, N rouge, S bleu, aucune broche, pastille Béta. Repère `A1`. Propriété « Fixé sur (repère du servo) » vide.                                                                                                                                                                                                                                 | ✅                                                                                                                                                            |
| A1.2  | Glisser l'aimant seul sur le palonnier du servo, puis l'ajuster de quelques pixels ; enfin, glisser un composant quelconque en tenant **Alt**.                                                                                                                                                                        | Pendant le geste, un cadre vert entoure le palonnier visé (tolérance 5 mm). Au lâcher, « Fixé sur » vaut le repère du servo (`Act1`) ; un petit anneau apparaît au-dessus de l'aimant. L'aimant avance **au pixel près** (plus de saut de 10 px). Avec Alt, le composant suit la souris sans aucun accrochage ; VS Code n'ouvre pas son menu au relâché d'Alt. | ✅                                                                                                                                                            |
| A1.3  | Déplacer l'aimant sur le corps de SON servo, hors palonnier.                                                                                                                                                                                                                                                          | Il reste fixé.                                                                                                                                                                                                                                                                                                                                                 | ✅                                                                                                                                                            |
| A1.4  | Poser un 2e servo ; lâcher l'aimant sur SON palonnier.                                                                                                                                                                                                                                                                | « Fixé sur » passe au 2e servo.                                                                                                                                                                                                                                                                                                                                | ✅                                                                                                                                                            |
| A1.5  | Lâcher l'aimant ailleurs sur la feuille.                                                                                                                                                                                                                                                                              | Il se détache (champ vidé, anneau disparu).                                                                                                                                                                                                                                                                                                                    | ✅                                                                                                                                                            |
| A1.6  | Écrire le repère à la main dans « Fixé sur ».                                                                                                                                                                                                                                                                         | L'aimant est fixé comme par le glisser.                                                                                                                                                                                                                                                                                                                        | ✅                                                                                                                                                            |
| A1.7  | Lancer une simulation qui fait balayer le servo (0/90/180°).                                                                                                                                                                                                                                                          | L'aimant tourne avec le palonnier (rotation, miroir, zoom du servo respectés). À l'arrêt, il revient à sa place d'origine.                                                                                                                                                                                                                                     | ✅ |
| A1.8  | Sélectionner servo + aimant, Ctrl+C / Ctrl+V (ou Ctrl+D).                                                                                                                                                                                                                                                             | L'aimant copié est fixé sur le servo COPIÉ (`Act2`). Un aimant copié seul reste fixé sur le servo d'origine.                                                                                                                                                                                                                                                   | ✅                                                                                                                                                            |
| A1.9  | Supprimer le servo (Suppr), puis un seul Ctrl+Z.                                                                                                                                                                                                                                                                      | Suppr : ses aimants se détachent, ceux des autres servos ne bougent pas. Ctrl+Z : servo revenu, aimants refixés.                                                                                                                                                                                                                                               | ✅                                                                                                                                                            |
| A1.10 | « Fixé sur » = `Act9` (inexistant), lancer la simulation.                                                                                                                                                                                                                                                             | Message « Aimant A1 : aucun composant « Act9 » sur lequel le fixer. », cadre rouge, aimant immobile.                                                                                                                                                                                                                                                           | ✅                                                                                                                                                            |
| A1.11 | « Fixé sur » = repère d'une LED, lancer la simulation.                                                                                                                                                                                                                                                                | Message « Aimant A1 : « D1 » ne peut pas le porter — seul un servo le peut, pour l'instant. »                                                                                                                                                                                                                                                                  | ✅                                                                                                                                                            |
| A1.12 | Aimant fixé sur `Act1`. Sélectionner le servo, champ **Repère** (sous le titre de l'inspecteur) : taper `Bras`, Entrée. Puis essayer `A1` (déjà pris) et `1x` (mal formé). Puis Ctrl+Z. | `Bras` accepté : en-tête du servo et « Fixé sur » de l'aimant deviennent `Bras`, les fils restent branchés, l'aimant suit toujours le palonnier en simulation. `A1` et `1x` refusés : le champ revient à `Bras` et clignote en rouge (raison au survol). Ctrl+Z : retour à `Act1`, aimant compris. Champ grisé pendant la simulation. | ✅ |
| A1.13 | Hors simulation, aimant fixé sur `Act1` un peu à côté du centre du palonnier : glisser le servo, le tourner (+ / −, boutons ↺ ↻ de l'inspecteur), le retourner (⇆, ⇅), puis le tourner encore une fois retourné. | À chaque geste, l'aimant suit le servo : il garde sa place et son angle sur le palonnier, et se retourne avec lui. « Fixé sur » reste `Act1`. Un aimant LIBRE (non fixé), lui, ne bouge pas avec le servo. | ✅ |
| A1.14 | Ouvrir la bibliothèque, vue par catégorie. | Une catégorie **Mécanique** (entre Systèmes et Piles / Batteries) contient l'aimant ; il n'est plus dans Divers. | ✅ |

## A2. Capteur à effet Hall avec un aimant

Fichiers : `testkablix\hall-pico.projix`, `testkablix\Arduino\hall-uno`, puis `testkablix\Arduino\aimant-uno` et `testkablix\aimant-pico.projix`.

| #    | Faire                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Attendu                                                                                                                                                                                                                                                                                  | Résultat |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A2.1 | `hall-uno` : d'abord **supprimer l'aimant `A1`** posé à gauche du capteur (enregistré dans le fichier pendant la recette du 29/11). Aucun aimant ne doit rester sur la feuille : un aimant de la bibliothèque y remplace l'aimant de démonstration, qui disparaît, et il reste immobile pendant la simulation. Lancer : l'aimant de démonstration (barreau N rouge / S bleu) apparaît **à droite du boîtier, seulement pendant la simulation**. Le saisir au clic gauche et le glisser vers le boîtier. | Une cote donne la distance ; le trait devient vert quand le capteur commute ; la série écrit « AIMANT », LED intégrée allumée. Dans la bibliothèque, « Capteur à effet Hall » et « Aimant » ne figurent qu'une fois chacun (les paquets méca copiés à l'étape 0.3 ne font plus doublon). | ✅        |
| A2.2 | Retirer la résistance de rappel (ou `INPUT` au lieu de `INPUT_PULLUP` côté Pico), relancer.                                                                                                                                                                                                                                                                                                                                                                                                             | Message : la sortie du capteur à effet Hall est à drain ouvert ; cadre rouge.                                                                                                                                                                                                            | ✅        |
| A2.3 | `aimant-uno` : servo qui balaie 0/90/180°, aimant fixé, Hall en face de 90°.                                                                                                                                                                                                                                                                                                                                                                                                                            | L'aimant de démonstration a disparu. Le Hall ne commute qu'à 90° (cercle vert pointillé sur le capteur).                                                                                                                                                                                 | ✅        |
| A2.4 | Même chose avec `aimant-pico` (servo par PCA9685).                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Même comportement.                                                                                                                                                                                                                                                                       | ✅        |

## A3. Montage 3D (`system.json`) à l'ouverture d'un projet

| #    | Faire                                                                                               | Attendu                                                                                                                            | Résultat                                                                                                                       |
| ---- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| A3.1 | Ouvrir `docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix`.                          | Aucun avertissement ; le bouton « 3D » apparaît dans la barre (infobulle « Vue 3D du montage »).                                   | ✅                                                                                                                              |
| A3.2 | Ouvrir un projet sans `system.json` (n'importe quel test de `testkablix`).                          | Pas de bouton « 3D ».                                                                                                              | ✅                                                                                                                              |
| A3.3 | Dans une COPIE du robot, supprimer le moteur `Act2` du schéma, enregistrer, rouvrir.                | Avertissement d'une ligne « Kablix : montage 3D du projet — composants absents du schéma : Act2 … ». Le projet s'ouvre quand même. | ✅ |
| A3.4 | Dans la copie, enregistrer après une modification du schéma, puis ouvrir le `.projix` comme un zip. | `system.json` et `system/` sont toujours là, identiques (rien perdu, champs inconnus gardés).                                      | ⏳ On verra plus tard |

## A4. Vue 3D (Béta)

| #    | Faire                                                                            | Attendu                                                                                                                         | Résultat                                                     |
| ---- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| A4.1 | Robot deux roues ouvert, clic sur « 3D »                                         | Premier clic : petit temps de chargement, puis panneau flottant avec la scène (sol 2 × 2 m, châssis, deux moteurs, deux roues). Image : [A4.1.webp](docs/img/recette/A4.1.webp) (le robot est petit au milieu du sol : zoomer à la molette). | ✅ |
| A4.2 | Glisser gauche / glisser droit / molette.                                        | Orbite / déplacement / zoom.                                                                                                    | ✅                                                            |
| A4.3 | Déplacer et redimensionner le panneau, puis ✕.                                   | Le panneau suit ; ✕ (« Fermer ») le ferme.                                                                                      | ✅                                                            |
| A4.4 | Survoler une roue.                                                               | Bulle : rôle `roue`, repère `Act1`, pièce mécanique.                                                                            | ✅                                                            |
| A4.5 | Fermer la vue. Palette « Kablix : Ouvrir la bibliothèque de composants » : le dossier qui s'ouvre est `%APPDATA%\Code\User\globalStorage\electropol-fr.kablix\kablix_components` (et NON `kompix_editor\components\meca\`, d'où les paquets ont été copiés à l'étape 0.3). Déplacer `roue.kompix` de CE dossier sur le bureau, puis rouvrir la vue. | Les deux roues deviennent des boîtes rouges de 20 mm, bulle « Paquet du composant absent ». Remettre `roue.kompix` dans le dossier après. | ✅ Réponse (v441) : renommer ne retire pas le paquet, c'est voulu. Kablix reconnaît un paquet au `type` écrit dans son manifeste, pas au nom du fichier : `autre.kompix` reste la roue, comme dans la palette. Seuls un changement d'extension ou une sortie du dossier le retirent. Ton constat : OK. Bizarrement un renomage ne fonctionne pas. |
| A4.6 | Vue du robot deux roues ouverte, ouvrir `bras-servo-aimant.projix` (palette « Kablix : Ouvrir un projet » ou double-clic dans l'explorateur). | Le bras s'ouvre dans un NOUVEL onglet, vue 3D fermée (le bouton « 3D » est là, le panneau non). Revenir à l'onglet du robot : sa vue est restée ouverte, c'est voulu (un onglet = un projet et sa vue ; la vue d'un onglet caché ne calcule rien). Le défaut serait un panneau 3D déjà ouvert dans l'onglet du bras sans avoir cliqué « 3D ». | ✅ |
| A4.7 | Dans la copie de A3.3 (moteur absent), ouvrir la vue.                            | La pièce du moteur absent est rouge, avec un cadre rouge et la bulle « Repère absent du schéma ».                               | ✅                                                            |

## A5. Démonstrateur « bras servo + aimant »

Fichiers : `docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix` + `.ino`.

| #    | Faire                                                                   | Attendu                                                                                                                                                                       | Résultat                                                       |
| ---- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| A5.1 | **Avant** : abandonner ta copie modifiée de `bras-servo-aimant.projix`, puis `node scripts/_exemples-meca.mjs bras-servo-aimant`. Ouvrir le projet, coller le `.ino` si besoin, ouvrir la vue 3D, lancer. | L'aimant tourne avec le palonnier en 3D (0/90/180° chaque seconde), à la même vitesse et dans le même sens que sur la feuille (0° vers le haut, 90° vers la droite). Le capteur à effet Hall `Capt1` est en 3D, en face de la position 90°. Image à 90° : [A5.1.webp](docs/img/recette/A5.1.webp) (aimant rouge et bleu au bout du bras blanc, face au capteur). | ⬜ Corrigé v439 (vitesse) et v444 (sens, Hall en 3D), à revérifier. Ton constat : OK. Mais la rotation est trop instantanée. Respecter la durée de la vue habituelle. De plus la position  du servo n'est pas la même quei la vue 2D et le capteur à effet hall est absent |
| A5.2 | Regarder la série (115200).                                             | « 0 degres : rien », « 90 degres : AIMANT », « 180 degres : rien » ; LED intégrée allumée à 90°. Vue 3D ouverte, le Hall est lu dans la scène (pièce `hall:Capt1`, depuis v444) ; vue fermée, par la feuille 2D. | ✅                                                              |
| A5.4 | Le programme compile-t-il ?                                             | Les `.ino` des exemples n'ont jamais été compilés (arduino-cli absent à l'époque).                                                                                            | ✅                                                              |
| A5.3 | Arrêter la simulation.                                                  | Pendant la simulation, l'encart du bas est affiché (« Simulation en cours : aucun défaut », cadre vert, si tout va bien). À l'arrêt, la scène revient à la pose de départ et l'encart disparaît. | ⬜ Corrigé v440 (l'encart n'apparaissait que s'il y avait un défaut), à revérifier. Ton constat : ❓ Pas d'encart du tout |

## A6. Démonstrateur « robot deux roues »

Fichiers : `docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix` + `.ino`.

| #    | Faire                                                 | Attendu                                                                                                                                        | Résultat                     |
| ---- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| A6.1 | Vue 3D ouverte, lancer.                               | 2 s tout droit (roues à 200 tr/min au plus), 1 s de virage autour de la roue droite immobile, 1 s d'arrêt, en boucle.                          | ✅  |
| A6.2 | Juger la vitesse.                                     | Choix fait sans Frank : 200 tr/min à pleine vitesse (motoréducteur TT), vitesse proportionnelle au PWM, toujours en marche avant. À confirmer. | ✅                            |
| A6.3 | Juger le virage.                                      | Voie de 147 mm (écart des roues). Aucune physique (ni masse, ni frottement, ni glissement).                                                    | ✅                            |
| A6.4 | Faire griller un moteur (si possible dans le schéma). | Le moteur grillé s'arrête en 3D.                                                                                                               | ✅                            |

## A7. Démonstrateur « robot STEP » (montage importé)

Fichiers : `docs\exemples\mecanique\robot-step\robot-step.projix` + `.ino` (source CAO : `robot-mini.step`).

| #    | Faire                                | Attendu                                                                                                                                                           | Résultat                                                                                                                                                                        |
| ---- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A7.1 | **Avant** : abandonner ta copie modifiée de `robot-step.projix`, puis `node scripts/_exemple-step.mjs`. Ouvrir, vue 3D. | Montage fixe, pièces à leur place, aucun paquet nécessaire. Couleurs posées par le générateur (le STEP n'en porte aucune) : châssis orange, servo S1 bleu, aimant A1 rouge, Hall U3 noir, entretoise jaune. Image : [A7.1.webp](docs/img/recette/A7.1.webp). | ⬜ Attendu réécrit en v445 (« couleurs d'origine » était faux : tout sortait gris), à revoir. Ton constat : ✅ |
| A7.2 | Lancer, puis régler la « Distance de déclenchement » de U3 à 20 mm (inspecteur), puis la remettre à 10. | Sur la feuille, le servo balaie sans fin de 0 à 180° et retour. En 3D, rien ne tourne : c'est voulu, un STEP ne porte aucune liaison, le montage reste fixe. Le Hall 3D lit l'écart aimant/capteur dans la scène, 17 mm : moniteur série « 0 deg : rien », « 10 deg : rien »… à 10 mm ; « … : AIMANT » et LED 13 allumée à 20 mm. | ⬜ Encart corrigé v440 (voir A5.3), à revérifier. Ton constat : ❌ pas d'encart mais bonne détectioon à 20 et pas à10 (normal) |
| A7.3 | Fermer la vue pendant la simulation. | Le Hall repasse sur la feuille 2D.                                                                                                                                | ⬜ Réponse (v445) : pas un défaut. Vue ouverte, le Hall est lu dans la scène 3D ; or, dans ce STEP, l'aimant est posé sur le châssis, pas sur le palonnier : il reste à 17 mm du capteur quel que soit l'angle du servo. Seuil à 10 mm : jamais détecté ; à 20 mm : toujours. Vue fermée, la feuille reprend la main (aimant porté par le palonnier). Faire bouger l'aimant en 3D demanderait une liaison ajoutée au démonstrateur : sur ta demande. À revoir. Ton constat : ❓ et ❌    En 2d que la vue 3d soit ouverte ou non le bras du servo tourne par contre la détection ne marche quu si la 3d est fermée ou plutot l'aimant et tjs détecté si 3d ouverte.                                                                                                                                                                               |

## A8. Capteurs dans la scène 3D

| # | Faire | Attendu | Résultat |
|---|---|---|---|
| A8.1 | Hall 3D (robot STEP) : survoler le Hall et l'aimant. | Commutation quand l'écart des boîtes (alignées sur les axes du monde) est ≤ au seuil du capteur (10 mm par défaut). Une pièce tournée grossit sa boîte : règle à confirmer. | ⬜ Corrigé v445 : pièces colorées (le « truc gris » venait du STEP sans couleur) ; « rien qui bouge » est voulu (voir A7.3). À revoir après régénération (voir A7.1). Ton constat : ❌ dans robo step j'ai tjs un truc gris et rien qui bouge |
| A8.2 | HC-SR04 3D : paquet `hcsr04` dans la bibliothèque (étape 0.3), ouvrir `docs\exemples\mecanique\radar-ultrason\radar-ultrason.projix` + `.ino` (démonstrateur fait en v442), vue 3D, lancer. | Le servo `Act1` balaie 0-180° par pas de 15°, le HC-SR04 `Capt1` debout sur le palonnier. Le curseur « distance » de `Capt1` bouge seul. Série : environ 10,6 cm à 0° (boîte), 23,6 cm à 90° (mur), 400 cm (rien) à 180°. | ⬜ Étape réécrite (démonstrateur v442). Ton constat : A faire donc |
| A8.3 | Fin de course 3D. | ⏳ N'existe pas (D7c attend Frank). | — |

---

# B. Kompix Editor

La recette détaillée de la visionneuse et de l'éditeur est la partie [K](#k-kompix-editor--validation-complète-de-léditeur-ex-testsmd) plus bas (ex-`kompix_editor\Tests.md`). Ce chapitre couvre ce qui n'y est pas.

## B1. Bibliothèque mécanique (`components\meca\`)

Ouvrir chaque paquet (clic dans l'explorateur), tourner, cocher Axes.

| #     | Paquet            | Attendu                                                                                                    | Résultat                                                                                                                                         |
| ----- | ----------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| B1.1  | `servo`           | Axes `horn`, `fixation-1`, `fixation-2`.                                                                   | ✅ |
| B1.2  | `moteur-dc`       | Axes `arbre`, `fixation-1`, `fixation-2`.                                                                  | ✅ |
| B1.3  | `roue`            | Propriété `diametre` (30-200, défaut 65), le volume suit ; axe `moyeu`.                                    | ✅ |
| B1.4  | `engrenage`       | Propriétés `dents` (8-200), `epaisseur`, `alesage`, le volume suit ; axe `moyeu`.                          | ✅ |
| B1.5  | `aimant`          | Sud bleu en bas, nord rouge en haut ; axe `pose`.                                                          | ✅ |
| B1.6  | `roulement` (ex-`palier`) | Axe `alesage`. Bibliothèque mécanique : « Roulement » (« Ball bearing » en anglais), plus de « Palier ». Un montage qui nomme encore `palier` s'ouvre sans erreur ; enregistré, le fichier dit `roulement`. | ⬜ Renommé en v2026.10.0.84 (Kompix Editor), à revérifier. Ton constat : ✅ mais à renommer roulement |
| B1.7  | `chassis-2-roues` | Plaque, quatre équerres de 3 mm (fixation du moteur TT, dont les trous sont parallèles à l'arbre) et découpe servo visibles. Liste des axes : 18 axes, chacun « Porté par » sa pièce. « Ajouter un axe » (K11) en survolant un trou de fixation moteur → cercle Ø 3 au même endroit que l'axe existant. Moteur TT en Coaxial sur `moteur-gauche-fixation-1` puis `-fixation-2` → trous concordants. Roue en Coaxial sur l'arbre → la roue tourne hors du châssis. Clic sur un côté de la plaque → « milieu d'arête » au milieu du côté. Export STL/SVG de la plaque → aucune matière manquante autour de la découpe servo. | ⬜ Refait en v2026.10.0.84 (repères sur les vrais trous) ; points d'ancrage en v.83 (K11), contraintes sur les arêtes en v.86 (K13). À revérifier. Ton constat : ❌ le chassis n'a pas les bons reperes. Il faut des point d'ancrage pour assemble les pieces ensembles. Rajoute des contrainte sur les arrêtes |
| B1.8  | `hcsr04`          | Axe `faisceau`.                                                                                            | ✅ |
| B1.9  | `hall`            | TO-92 aplati.                                                                                              | ❌ ⏳ A refaire. On verra plus tard pour les allures des éléements 3 D |
| B1.10 | Toutes            | Dimensions choisies sans Frank : à valider (points 35 et 45 du `todo.md` de Kompix Editor).                | ℹ️ Ta réponse : pour les dimensions on partira en mm pour les pièces les unes par rapport aux autres |

## B2. Composants électroniques en 3D (`components\`, tous Béta)

Pour chacun : ouvrir, tourner, comparer le dessin 2D et les pattes à Kablix (case « Vue Kablix »), changer les propriétés s'il y en a, Ctrl+Z, Ctrl+S, rouvrir (valeur gardée). Paquet calculé : volume en lecture seule, panneaux « Propriétés » et « Dessin ».

| # | Paquet | Propriétés et attendu | Résultat |
|---|---|---|---|
| B2.1 | `led-ring` | Couronne Ø 68, 16 LED, GND/VCC/DIN/DOUT. « Essai des LED » : arc-en-ciel, LED 0 rouge. | ⬜ |
| B2.2 | `neopixel-matrix` | Carte de 65 mm, 64 LED. Essai des LED. | ⬜ |
| B2.3 | `neopixel` | LED 5050, 4 pattes. Essai des LED (1 LED). | ⬜ |
| B2.4 | `led-strip` | Nombre de LED, protocole (APA102 → 4 pattes, « Ordre des couleurs » en WS2801 seulement). Défaut connu : 12 LED au lieu de 10 (point 29). | ⬜ |
| B2.5 | `7seg` | `digits` 1/2/4, `color`, `common`, `colon` (4 chiffres seulement). Segments éteints dans l'essai : normal. | ⬜ |
| B2.6 | `lcd` | `pins` i2c/full × `lcdSize` 16x2/20x4 : quatre dessins et jeux de pattes ; PCF8574 au dos en I²C. | ⬜ |
| B2.7 | `led-bar` | `color` (défaut « VJR »), DIP-20. | ⬜ |
| B2.8 | `oled-ssd1306` | `pins` i2c/spi : les noms des 8 pattes changent ; carte bleue, dalle noire. | ⬜ |
| B2.9 | `ili9341` | Carte rouge, 9 broches. | ⬜ |
| B2.10 | `dht22` / `dht11` | Boîtier blanc / bleu, 4 broches. | ⬜ |
| B2.11 | `pir` | Dôme de Fresnel en 6 disques. | ⬜ |
| B2.12 | `flame`, `gas-sensor`, `sound`, `photoresistor` | `sensitivity` 0-100, défaut 50. | ⬜ |
| B2.13 | `ntc-temp`, `heartbeat`, `tilt` | Aucune propriété. | ⬜ |
| B2.14 | `relais` | `voltage` 3/5/6/9/12/24 V inscrite sur le dessin 2D (pas sur le volume). | ⬜ |
| B2.15 | `pca9685` | Cases `ad0`…`ad5` (cochées par défaut = 0x7F), 54 pattes ; volume simplifié. | ⬜ |
| B2.16 | Tous | Cotes et simplifications à valider : points 58-163 du `todo.md` de Kompix Editor. | ⬜ |

## B3. Fabrication (On passe ça en dernier)

Les trois commandes agissent sur le dernier fichier ouvert dans la visionneuse (sinon : « Open a .kompix or .model3d.json file in the Kompix viewer first. »).

| # | Faire | Attendu | Résultat |
|---|---|---|---|
| B3.1 | `meca\chassis-2-roues.kompix` ouvert, palette « Kompix: Exporter la pièce pour la découpe laser (SVG/DXF) », choisir `.svg`. | Liste « Pièce à découper », puis dialogue, puis « Exported: <chemin> ». Dans Inkscape ou LightBurn : 120 × 160 mm réels, contour + trous, trait rouge `#ff0000` de 0,1 mm, sans remplissage. | ⬜ |
| B3.2 | Même chose en `.dxf`, ouvrir dans LibreCAD. | Unités mm, pas de miroir. | ⬜ |
| B3.3 | Export laser sur un paquet maillé seul (ex. `led-ring`). | « Aucune pièce extrudée à découper : une pièce maillée n'a pas de contour à exporter. » | ⬜ |
| B3.4 | « Kompix: Exporter en STL pour l'impression 3D », « Ensemble entier » puis une pièce, sur le châssis puis sur `packages\kompix-core\test\fixtures\araignee.model3d.json`. | Dans Bambu Studio : pièce posée à plat, bon sens, maillage fermé. Pièces maillées laissées de côté, le message le dit. | ⬜ |
| B3.5 | « Kompix: Importer une pièce OpenSCAD (.scad) » sans OpenSCAD installé (ou `KOMPIX_OPENSCAD` faux). | Message « OpenSCAD introuvable… » + bouton « Télécharger OpenSCAD ». | ⬜ |
| B3.6 | Même commande avec OpenSCAD et un `.scad` de `C:\- VS Code\3D paramétrique`. | « OpenSCAD : calcul de <nom>… », puis les questions de l'import de maillage ; la pièce porte le nom du fichier. | ⬜ |
| B3.7 | Convention de trait laser. | À valider (point 40). | ⬜ |

## B4. Import d'assemblage STEP

Fichier d'essai : `kompix_editor\packages\kompix-core\test\fixtures\robot-mini.step`. Il faut un `.projix` existant : en enregistrer un vide depuis Kablix (copie jetable).

| # | Faire | Attendu | Résultat |
|---|---|---|---|
| B4.1 | Palette « Kompix: Importer un assemblage STEP… » (aucun fichier ouvert), choisir le `.step` puis le `.projix`. | Dialogues « Assemblage STEP à importer » puis « Importer dans ce projet ». | ⬜ |
| B4.2 | Premier usage. | Modale « Importer un STEP demande OpenCascade (environ 7 Mo, téléchargé une seule fois depuis jsDelivr). Télécharger ? », progression annulable, puis « N pièces importées dans <projet>.projix » (ou avertissement « — N problème(s), voir la sortie Kompix »). | ⬜ |
| B4.3 | Refaire l'import dans le même projet. | Modale « Ce projet a déjà un montage (N pièces). Le remplacer ? ». Aucun nouveau téléchargement. | ⬜ |
| B4.4 | Refuser le téléchargement (après avoir vidé le cache `occt/0.0.23/` du stockage global de l'extension). | Aucun message, `.projix` intact. | ⬜ |
| B4.5 | Couper le réseau, cache vidé, importer. | « Impossible de télécharger OpenCascade depuis <adresse> (hors ligne ou réseau bloqué)… » | ⬜ |
| B4.6 | Clic droit sur un `.step` dans l'explorateur. | Entrée d'import STEP dans le menu. | ⬜ |
| B4.7 | Ouvrir le `.projix` comme un zip. | `system.json`, `system/meshes/*.stl` ; ids `servo-s1`, `aimant-a1`, `hall-u3`… ; autres entrées inchangées. | ⬜ |
| B4.8 | Textes du dialogue. | Quelques chaînes peuvent rester en anglais (« Kablix project receiving the assembly », « … is not a readable Kablix project ») : à signaler. | ⬜ |

## B5. Chaîne complète Kompix Editor → Kablix

| # | Faire | Attendu | Résultat |
|---|---|---|---|
| B5.1 | Ouvrir dans Kablix le `.projix` de B4 (schéma avec servo `S1`, aimant `A1`, Hall `U3` déjà posés, ou un schéma vide). | Avec les repères présents : vue 3D comme A7. Schéma vide : avertissement « composants absents du schéma : S1, A1, U3 » et pièces rouges. | ⬜ |

## B6. Ce qui n'a pas d'interface (tests automatiques seulement)

Solveur cinématique dans Kompix Editor (pas d'animation dans la visionneuse : point 30, sur demande), contrôle des rôles (seule trace : « Rôle : servo de Act1 » sous le nom d'une pièce d'ensemble dans l'inspecteur), lecture et écriture de `system.json` hors import STEP. Rien à dérouler à la main.

## B7. Cartes Arduino Uno, Mega et Pico en 3D (v2026.10.0.87, Béta)

Cartes sommaires, à retoucher par toi : aucun modèle 3D de licence libre utilisable (STEP officiels sans licence de redistribution). Circuit et trous aux cotes officielles.

| # | Faire | Attendu | Résultat |
|---|---|---|---|
| B7.1 | Ouvrir un `.model3d.json`, panneau Bibliothèque. | Groupe « Cartes » entre Mécanique et Électronique : trois cartes avec vignette et pastille Béta. | ⬜ |
| B7.2 | Double-clic sur Uno, Mega, Pico. | Cartes insérées, circuit et trous visibles. | ⬜ |
| B7.3 | Liste des axes d'une carte. | `fixation-1…`, `usb` (vers −X), `dessous`, portés par la carte. | ⬜ |
| B7.4 | Coaxial `fixation-1` sur un trou de la plaque du châssis, puis `fixation-2`. | Trous concordants. | ⬜ |
| B7.5 | Plan sur plan : `dessous` sur le dessus de la plaque. | Carte posée à plat. | ⬜ |
| B7.6 | Juger l'allure des trois cartes. | À retoucher par toi (blocs USB, jack, puces, connecteurs). | ⬜ |

---

# K. Kompix Editor — validation complète de l'éditeur (ex-`Tests.md`)

Ancienne recette `kompix_editor\Tests.md`, reprise telle quelle le 06/12/2026 : ses sections 0 à 10 deviennent K0 à K10, une étape se cite « K3.13 » (section K3, étape 13). Chemins relatifs au dossier `C:\- VS Code\Extensions\Kablix\kompix_editor`.

Recette à la main de toute l'extension, à dérouler avant de déclarer Kompix Editor validé. Cocher ✅ ce qui passe, noter ❌ et une ligne de constat sinon. Raccourcis de saisie, remplacés par l'icône à la relecture : `OK` → ✅, `NOK` → ❌, `??` → ❓ (pas compris), `NN` → ⬜ (pas fait). Version testée : noter le `buildNumber` de `package.json`.

## K0. Préparation

1. ✅ Dans `kompix_editor/` : `npm install` puis `npm run typecheck` → aucune erreur.
2. ✅ `npm run build` → sans erreur.
3. ✅ `npm test` → kompix-core et éditeur tout verts (71 + 34 au 28/10/2026).
4. ✅ `npm run bench` → « banc visionneuse : tout est vert » (Chrome requis).
5. ✅ VS Code en français. Ouvrir le dossier `kompix_editor`, F5 (« Kompix Editor ») → une fenêtre de test s'ouvre sur `components/`.
6. ✅ Copier `packages/kompix-core/test/fixtures/araignee.model3d.json` dans un dossier jetable (jamais modifier la fixture) et préparer un `.stl`, un `.3mf` (Bambu Studio : Fichier > Exporter) et un `.step` du commerce (servo, vis…).

## K1. Ouverture des fichiers

1. ✅ **Dans l'explorateur de VS Code**, simple clic sur `araignee.kompix` → s'ouvre dans Kompix Editor (pas en binaire), titre et liste « Pièces » remplis, volume 3D affiché. 
2. ✅ Dans l'explorateur de VS Code, `patte.kompix` 
3. ✅ Dans l'explorateur de VS Code, simple clic sur `components/led-strip.kompix` (le ruban de LED, composant à forme calculée) → trois choses à voir dans l'onglet : (a) à droite, un panneau « Propriétés » avec « Nombre de LED » et « Protocole » ; (b) un panneau « Dessin » qui montre le ruban enroulé en spirale, avec ses pattes au bout ; (c) au centre, le volume 3D du ruban (la même spirale, en relief, LED comprises). Le détail des propriétés se vérifie en section 7 ; ici, seulement : le fichier s'ouvre et les trois zones sont remplies.
4. ✅ **Dans l'explorateur de VS Code**, simple clic sur `araignee.model3d.json` (copie jetable) → s'ouvre aussi dans Kompix Editor. 
5. ✅ Un paquet v1 de Kablix (`kablix_components/ds18b20.kompix`, ouvert par Fichier > Ouvrir) → message « Ce paquet n'a pas de volume 3D (format version 1). », aucune pièce, rien de cassé.
6. ✅ Un fichier renommé en `.kompix` qui n'en est pas un → « Fichier illisible : … », pas de plantage.
7. ✅ Tous les textes de l'interface sont en français (boutons, infobulles, messages).
8. ✅ **Explorateur Windows**, avec l'extension INSTALLÉE (`.vsix`) : à la première ouverture d'un `.kompix`, VS Code propose « Associer les fichiers .kompix à VS Code… » → « Associer » (ou, plus tard : palette de commandes, « Kompix: Associer les fichiers .kompix à VS Code (Explorateur Windows) »). Puis, dans l'Explorateur Windows, double-clic sur `araignee.kompix` → VS Code s'ouvre sur l'araignée dans Kompix Editor, sans la fenêtre « Choisir une application » ; les `.kompix` portent l'icône de Kompix Editor. Même mécanisme que les `.projix` de Kablix : écrit seulement dans le registre de l'utilisateur (HKCU), sans droits administrateur ; pour annuler : `powershell -ExecutionPolicy Bypass -File outils\associer-kompix-windows.ps1 -Remove` dans le dossier de l'extension.

## K2. Visionneuse 3D

1. ✅ Glisser gauche → la vue tourne ; molette → zoom ; glisser droit → déplacement.
2. ✅ « Recadrer » → tout le volume tient dans la vue.
3. ✅ Case d'une pièce dans « Pièces » → la pièce disparaît / revient.
4. ✅ « Isoler » sur une pièce → elle seule reste ; recliqué → tout revient.
5. ✅ « Tout afficher » → toutes les pièces reviennent.
6. ✅ Curseur « Éclaté » → les pièces s'écartent du centre, valeur en mm affichée ; retour à 0 → montage normal.
7. ✅ Cases « Axes » et « Grille » → les pastilles d'articulation et la grille s'affichent / se cachent. La grille ✅.
8. ✅ Clic sur une pièce dans la vue → elle est surlignée et choisie dans la liste.
9. ✅ Couleurs plausibles : PMMA, alu, servo, carte, laiton, pile ; une couleur lue sur le dessin prime sur la matière.

## K3. Éditeur de poses (`araignee.kompix` ou `patte.kompix`)

1. ✅ Pièce choisie → inspecteur : nom, position (mm), rotation (°), épaisseur, miroir.
2. ✅ Mode « Déplacer » : glisser la flèche X → la pièce bouge en X seulement, aimantée au « Pas de grille » ; Y et Z inchangés.
3. ✅ Décocher « Aimanter » → déplacement libre.
4. ✅ Mode « Tourner » : glisser l'anneau Z → rotation par pas de « Pas d'angle » (15° par défaut).
5. ✅ Pièce déjà tournée → poignées alignées sur la pièce (pas sur le monde).
6. ✅ Saisie directe position / rotation / épaisseur dans l'inspecteur → appliquée tout de suite.
7. ✅ Miroir x / y / z → la pièce est posée deux fois, la copie en reflet.
8. ✅ Éclaté > 0 → poignées cachées, message « Poignées cachées en vue éclatée. ».
9. ✅ Ctrl+Z / Ctrl+Y → annule / rétablit chaque geste ; libellé « Déplacer la pièce », « Tourner la pièce »… dans Édition.
10. ✅ Onglet marqué modifié (●) après un geste ; Ctrl+S → enregistré, ● disparaît.
11. ✅ Fermer, rouvrir → la pose enregistrée est bien là.
12. ✅ Modifier sans enregistrer, « Rétablir le fichier » (Fichier > Rétablir) → retour à l'enregistré.
13. ✅ **Avec l'extension INSTALLÉE (**`.vsix`**), pas dans la fenêtre de test F5** — VS Code ne garde aucune sauvegarde de secours pour une fenêtre de développement d'extension : modifier sans enregistrer, fermer VS Code entier (croix de la dernière fenêtre), rouvrir → la sauvegarde de secours restitue les modifications et l'onglet est marqué modifié (●). .
14. ✅ Le même fichier ouvert dans deux onglets (Diviser) → un geste dans l'un se voit dans l'autre, la sélection n'est pas perdue.

## K4. Assemblage (pastilles et contraintes)

1. ✅ Clic sur une bille d'axe → inspecteur de pastille : nom, position, direction, « Emboîter sur ».
2. ✅ Glisser la flèche X de la pastille → elle bouge, aimantée.
3. ✅ Renommer une pastille ; nom vide ou déjà pris → refusé.
4. ✅ « Emboîter sur » une autre pastille → le sous-ensemble se monte dessus (un bras par socle).
5. ✅ Contrainte : choisir une « Cible », « Plaquer » → la pièce vient au contact ; « Écart (mm) » respecté. Puis choisir une autre cible → « Plaquer » l'y emmène ; revenir à la première ou à « — » (aucune cible, boutons grisés) reste possible.
6. ✅ « Coaxial » → les axes des deux pièces sont alignés.
7. ✅ Chaque contrainte s'annule par Ctrl+Z.
8. ✅ Case « Collisions » → nombre affiché, pièces en collision teintées ; deux pièces plaquées → aucune collision. **Les 22 collisions de l'araignée sont réelles : défaut du modèle, pas de l'outil.** Le calcul des collisions TIENT COMPTE des rotations ; seule la « Vue Kablix » (§ K5.4) les ignore — les deux n'ont rien à voir, ma phrase précédente prêtait à confusion. Détail (survol du nombre de collisions = liste des paires) : 8 × fémur ↔ servo du tibia, enfoncé de 1,5 mm (= la moitié d'une plaque de 3 mm : le servo est posé au milieu de la plaque au lieu de sa face) ; 4 × tibia ↔ servo, 0,1 mm (arrondi, sans gravité) ; 9 entre pattes voisines (fémur n° 1 ↔ fémur n° 3 : jusqu'à 3 mm, pièces superposées ; fémur n° 0 ↔ n° 2 : 2,5 mm) ; 1 × supports du corps ↔ fémur n° 1, 0,6 mm. À corriger dans le dessin ou les poses de l'araignée.
9. ⬜ Liaisons (v2026.10.0.77), sur `araignee.kompix` : toutes ses pastilles sont orientées, donc des pivots → dans la liste, chaque pastille a un rond bleu à point blanc ; dans la vue, une bille bleue et UN pointillé bleu le long de l'axe de rotation, plus de pointillés X/Y/Z.
10. ⬜ Choisir une pastille, « Liaison » = « Rotule » → sphère rouge plus grosse, trois pointillés X/Y/Z, rond rouge dans la liste. « Linéaire rectiligne » → bille et pointillé verts, trait vert épais dans la liste. « Pivot glissant », « Hélicoïdale » → comme un pivot. Ctrl+Z revient au type d'avant.
11. ⬜ Survol d'une ligne de pastille dans la liste → bulle du type de liaison.
12. ⬜ Pivot choisi, « Cible » = un autre pivot, « Aligner les axes » → la pastille vient sur l'axe de rotation de la cible (même droite, sa hauteur le long de l'axe gardée). Sans cible : bouton grisé. Ctrl+Z annule.
13. ⬜ Deux pastilles passées en rotule : sur l'une, « Cible » = l'autre, bouton « Superposer » → même point. Idem avec deux linéaires rectilignes → même point, même direction. La liste « Cible » ne propose que les liaisons de la même famille.
14. ⬜ Décocher la case d'une pièce → ses liaisons disparaissent de la vue, leurs cases se décochent. Cocher la case d'une de ces liaisons → elle revient, la pièce reste cachée. Cliquer la case ne choisit pas la pastille. « Tout afficher » ou « Isoler » → les liaisons suivent de nouveau leurs pièces.

## K5. Vue Kablix

1. ✅ « Vue Kablix » → dessin plat isométrique à la place du volume, comme dans Kablix.
2. ✅ Curseur « Lacet (°) » → le dessin tourne.
3. ✅ Pièce cachée dans la liste → absente du dessin.
4. ✅ Pièce tournée → avertissement « … pièce(s) tournée(s) : Kablix les montre sans rotation. ».
5. ✅ Pièce maillée → avertissement « … pièce(s) maillée(s) : absente(s) dans Kablix. ».
6. ✅ Recliqué → retour au volume 3D.

## K6. Import de maillages

1. ✅ « Importer un maillage… » → sélecteur limité à **stl / 3mf / step / stp**. Même chose en **lâchant le fichier sur la vue en tenant Maj** depuis l'Explorateur de Windows (sans Maj, VS Code ouvre le fichier lui-même) : cadre en pointillés « Lâchez un fichier STL, 3MF ou STEP. », puis les mêmes questions. Un autre format lâché → « Fichier non pris en charge… ». Depuis l'Explorateur de VS Code : **clic droit sur le fichier → « Importer dans l'éditeur Kompix ouvert »** (entrée présente seulement quand un éditeur Kompix est actif). Les couleurs du fichier passent dans le STL rangé : STEP (couleur de chaque face), 3MF (matériaux, couleurs, filaments de Bambu Studio) ; un fichier sans couleur reste gris.
2. ✅ STL : questions unité (mm proposé « habituel »), axe vertical (Z), « Pleine » ou « Décor », ensemble si plusieurs → pièce ajoutée, choisie, à la bonne taille.
3. ✅ 3MF (Bambu Studio) : seule question l'axe vertical (Z proposé), puis « Pleine »/« Décor » → pièce à la bonne taille (le 3MF porte son unité), tous les objets du plateau réunis en une pièce.
4. ✅ Inspecteur d'une pièce maillée : nombre de triangles, échelle et axe vertical réglables, épaisseur grisée, case « Décor (sans collision) ».
5. ✅ Pièce pleine qui chevauche une plaque → collision ; même pièce en décor → aucune. **« Habillage » renommé « Décor (sans collision) » en v2026.10.0.74** : la pièce se voit dans la vue, mais le calcul des collisions l'ignore. Pour les détails qui chevauchent forcément une autre pièce sans être une faute : têtes de vis, câbles, étiquettes, détails fins d'un modèle du commerce.
6. ✅ Fichier abîmé → « Maillage illisible : … », rien n'est ajouté.
7. ✅ STEP : première fois, accord pour télécharger OpenCascade (comme l'import d'assemblage STEP) ; « Lecture de … » ; pièce en mm, axe Z proposé, une seule pièce maillée (toutes les formes du fichier réunies).
8. ✅ Ctrl+S puis réouverture → la pièce maillée est toujours là (fichier rangé dans le paquet).
9. ✅ Même import dans le `.model3d.json` jetable → le maillage est écrit à côté du JSON à l'enregistrement.
10. ✅ Annuler l'import (Ctrl+Z) avant d'enregistrer → la pièce et son fichier disparaissent.
11. ✅ Supprimer une pièce (maillée ou non) : la choisir, bouton « Supprimer la pièce » en bas de l'inspecteur, ou touche Suppr dans la vue → elle disparaît, l'onglet est marqué modifié ; Ctrl+Z la rend. Pièce maillée supprimée puis Ctrl+S → son fichier quitte le paquet.
12. ✅ Même suppression dans le `.model3d.json` jetable, puis Ctrl+S → le fichier du maillage voisin part à la corbeille, et le dossier `meshes/` aussi s'il est vide. Ctrl+Z puis Ctrl+S → le fichier est réécrit.
13. ⬜ **v2026.10.0.79 — un seul bouton « Importer… »** (remplace « Importer un maillage… ») : le sélecteur propose **stl / 3mf / step / stp / scad** (filtre « Fichiers 3D »). Info-bulle : sans question, mm, Z en haut, pièce pleine. **Aucune question** à l'import, ni par le bouton, ni par Maj-glisser, ni par le clic droit « Importer dans l'éditeur Kompix ouvert » (qui apparaît aussi sur un `.scad`) : la pièce arrive en mm, Z en haut, « Pleine », dans l'ensemble affiché. Les questions des points 2, 3 et 7 n'existent plus.
14. ⬜ `components/imports/engrenage/engrenage.scad` par « Importer… » : OpenSCAD le rend (« OpenSCAD : rendu de … ») → pièce d'environ 22 × 22 × 5 mm. OpenSCAD absent : message avec le bouton « Télécharger OpenSCAD », rien d'ajouté. Même résultat en lâchant le `.scad` avec Maj depuis l'Explorateur de Windows.
15. ⬜ Assemblage STEP de plusieurs pièces (ex. `test/fixtures/robot-mini.step` du dépôt kompix-core) : **une pièce par pièce du STEP**, chacune avec son nom, sa couleur et sa place ; un seul Ctrl+Z retire tout l'import. `Servo-sg90.step` et `WC1602A.step` (un seul solide chacun) → une pièce chacun. Avertissement si des formes du fichier sont écartées (« … pièce(s) importée(s) de … »).
16. ⬜ Propriétés d'une pièce importée : nouvelle liste **Unité** (mm, cm, m, in, autre) liée à l'**Échelle** (cm → échelle 10, la pièce grandit ; échelle tapée à la main hors liste → « autre »), **Axe vertical**, case **Décor (sans collision)** ; chaque changement s'annule par Ctrl+Z.
17. ⬜ Changer unité, axe et Décor, Ctrl+S, fermer puis rouvrir (`.kompix` et `.model3d.json` jetable) → les trois réglages sont retrouvés.
18. ⬜ **v2026.10.0.80 — STEP découpé par couleur**, fichiers de `components/imports/` : « Importer… » `led-ring/1463 16x NeoPixel Ring.step` → 1 pièce gris clair ; `hcsr04/HC-SR04_couleurs.step` → 13 pièces, carte bleue, transducteurs gris clair ; `0-Réserve/moteur-dc/3777 TT Motor.step` → 5 pièces, carter jaune vif. Ctrl+Z retire tout l'import d'un coup.
19. ⬜ **v2026.10.0.81 — maillages en GLB compressé** : « Importer… » `meshes/608zz_ball_bearing.stl` → pièce `.glb` sous `meshes/`, alésage lisse. « Importer… » un `.glb` de plusieurs pièces → une pièce par nœud, noms et couleurs gardés ; Ctrl+Z retire tout. Commande « Convertir les maillages en GLB » sur un composant à STL → message des tailles ; Ctrl+Z rend les STL ; enregistrer puis rouvrir. « Exporter en STL » de l'ensemble avec une pièce importée → la pièce est dans le STL, à sa place.
20. ⬜ **v2026.10.0.82 — STEP d'origine gardé dans le paquet** : « Importer… » `roulement/608ZZ_Ball_Bearing.step` puis enregistrer → le `.kompix` (ouvert comme un zip) contient `sources/608zz-ball-bearing.stpZ`, qui s'ouvre dans FreeCAD. Ctrl+Z de l'import avant enregistrement → la source part avec les pièces. Commande « Refaire le maillage depuis le STEP… », finesse « Très fin » → message des tailles, alésage plus lisse ; Ctrl+Z rend l'ancien maillage. « Importer… » un `.scad` → `sources/<nom>.scad` dans le paquet. Ouvrir le composant dans Kablix → aucun changement.

## K7. Propriétés et dessin calculé (`led-strip.kompix`)

1. ✅ Panneau « Propriétés » : « Nombre de LED » (champ numérique), « Protocole » (liste : WS2811, WS2812(B) / SK6812, APA102, WS2801) ; « Ordre des couleurs » absent. 
2. ✅ Protocole WS2801 → « Ordre des couleurs » apparaît tout de suite, choix RVB / BRV / VRB.
3. ✅ Nombre de LED 2,7 → ramené à 3 ; 0 → ramené à 1.
4. ✅ Nombre de LED 60 → la spirale grandit dans « Dessin », le volume suit, la légende donne la taille en px et « 3 patte(s) ».
5. ✅ Protocole APA102 → 4 pattes GND, 5V, DI, CI ; GND marquée ancre (en bleu).
6. ✅ Passer de 1 à 300 LED → la connectique se recentre sur la spirale ; l'ancre GND est la patte que Kablix gardera fixe.
7. ✅ Ligne « Simulation » : « led-chain — WS2812 · 10 LED · GRB · DIN », suit protocole, nombre et ordre. 
8. ✅ Volume calculé en lecture seule : pas de poignées, inspecteur grisé. 
9. ✅ Chaque changement de propriété s'annule par Ctrl+Z et s'enregistre par Ctrl+S (rouvert : la valeur est gardée).
10. ✅ Comparer à Kablix : le ruban de Kompix Editor doit être dessiné comme celui de Kablix. Dans Kablix, ouvrir `testkablix/led-strip-pico.projix` (ruban de 30 LED, protocole WS2812). Dans Kompix Editor, sur `led-strip.kompix` : « Nombre de LED » = 30, « Protocole » = WS2812(B) / SK6812. Comparer côte à côte le ruban de Kablix et le panneau « Dessin » : même spirale (même nombre de tours, LED 0 à l'extérieur), mêmes 3 pattes dans le même ordre (GND, 5V, DIN), au même endroit au bout du ruban. Refaire avec `testkablix/led-strip-apa102-pico.projix` et le protocole APA102 → 4 pattes GND, 5V, DI, CI. 
11. ✅ Taper un nombre dans « Nombre de LED » puis Entrée → la valeur est prise, le curseur reste dans le champ, rien d'autre ne bouge.

## K8. Essai des LED

1. ✅ « Essai des LED » → toutes les LED du dessin s'allument en arc-en-ciel, LED 0 (extérieur) rouge, avec le halo de Kablix.
2. ✅ Dans le volume, les LED brillent de la même couleur.
3. ✅ Bouton enfoncé, changer protocole ou nombre → l'arc-en-ciel suit.
4. ✅ Bouton relâché → tout s'éteint (LED blanches).
5. ✅ Paquet sans simulation (araignée) → pas de bouton.

## K9. Robustesse

1. ✅ Script de forme en panne : ouvrir `recette/forme-en-panne.kompix` (fourni, fabriqué par `node packages/kompix-core/scripts/build-recette.ts` : le ruban de LED avec une propriété de plus, « Panne »). Il s'ouvre normalement (spirale, volume). Dans « Propriétés », « Panne » = « Boucle sans fin » → en une seconde environ, le message « Erreur du script de forme : Script execution timed out… » ; VS Code reste réactif (menus, autres onglets) et les propriétés restent réglables. « Panne » = « Erreur » → « Erreur du script de forme : deliberate fault for the test plan ». « Panne » = « Aucune » (ou Ctrl+Z) → la spirale revient. **Pas compris** **Étape réécrite en v2026.10.0.69 — à refaire.**
2. ✅ Volume invalide : ouvrir `recette/volume-invalide.model3d.json` (fourni : JSON VALIDE, mais l'épaisseur de la pièce est un texte, `"ep": "trois"`) → « Volume 3D invalide : ep (thickness, mm) must be a number ≥ 0 (model3d.assemblies.recette.pieces[0].ep) », aucune pièce, rien de cassé. Un fichier au JSON lui-même cassé (guillemet ou virgule manquant) donne « Fichier illisible : … » : c'est le bon message pour ce cas-là (étape 1.6), pas celui-ci. **Fichier illisible : Expected double-quoted property name in JSON at position 111 (line 6 column 17)** **Étape réécrite en v2026.10.0.69 — à refaire avec le fichier fourni** (le constat ci-dessus venait d'un JSON invalide : message attendu pour ce cas).
3. ✅ Gros ruban (300 LED) → affichage fluide, essai des LED sans blocage.

## K10. Validations réservées à Frank

1. ✅ Rotation d'une pièce en miroir (§ K3.7).
2. ✅ Les 22 collisions de l'araignée montée (§ K4.8) : réelles, mais **abandonné** (Frank, 06/12/2026) : le modèle de l'araignée n'est pas corrigé.
3. ✅ Sens d'« habillage » (§ K6.5) : renommé « Décor (sans collision) ».
4. ✅ Araignée et patte converties : sortie de Béta ? **NON** — restent Béta.
5. ✅ Ruban de LED converti : sortie de Béta ? **NON** — reste Béta.
6. ⬜ Kompix Editor entièrement validé → feu vert pour toucher à Kablix (points ⏳ 18 à 23 de [todo.md](todo.md) (partie Kompix Editor)).

## K11. Axes et points d'ancrage (v2026.10.0.83)

Sur une pièce extrudée (ex. `meca/chassis-2-roues.kompix`), puis sur deux pièces d'un `.model3d.json` jetable.

1. ⬜ Choisir une pièce, bouton « Ajouter un axe » de l'inspecteur, survoler la pièce → repère jaune (point, direction, cercle ou segment) et bulle (« face », « cercle Ø 8 mm », « milieu d'arête »).
2. ⬜ Créer un axe par un clic sur une face (axe normal au centre de la zone), par le bord d'un trou (axe au centre, Ø affiché juste), par une arête (milieu ; avec Maj, au bout le plus proche). Échap quitte le mode sans rien créer.
3. ⬜ Renommer un axe (`pose`, suggestions proposées) ; le supprimer. Ctrl+Z / Ctrl+Y défont et refont chaque geste.
4. ⬜ Enregistrer, rouvrir → axes présents, « Porté par … » affiché. Déplacer la pièce → l'axe suit.
5. ⬜ Coaxial entre deux axes créés sur deux pièces → la pièce se place ; un seul Ctrl+Z annule.

## K12. Bibliothèque de composants assemblables (v2026.10.0.85)

1. ⬜ Ouvrir un `.model3d.json` → panneau Bibliothèque (Mécanique, Cartes, Électronique), vignettes, pastille Béta.
2. ⬜ Taper « hcsr » dans la recherche → HC-SR04 seul.
3. ⬜ Glisser le châssis dans la vue → posé au sol sous la souris (au mm). Lâché hors de la vue ou Échap → rien.
4. ⬜ Double-clic deux fois sur le moteur TT → `moteur-dc` à l'origine, puis `moteur-dc-2` décalé.
5. ⬜ Choisir une roue → partie Composant de l'inspecteur (type, version) ; changer le diamètre → la roue grandit, Ctrl+Z la remet. « Ouvrir le paquet » ouvre `roue.kompix`.
6. ⬜ Ctrl+Z après une insertion → la pièce disparaît en un pas.
7. ⬜ Enregistrer, fermer, rouvrir → identique.
8. ⬜ Renommer le type du composant dans le fichier → boîte grise et avertissement, rien de perdu.
9. ⬜ Ajouter un dossier dans le réglage `kompixEditor.libraryFolders` → groupe « Ma bibliothèque » en tête du panneau.

## K13. Contraintes sur les arêtes et liaisons (v2026.10.0.86)

Insérer châssis, moteur TT et roue (K12). Mode « Contraindre » : premier clic = élément de la pièce qui bouge, second = élément de la pièce fixe ; panneau d'étapes en bas de la vue.

1. ⬜ « Contraindre », survoler un trou du moteur → repère jaune et bulle ; clic, puis clic sur un trou de l'équerre → moteur plaqué, trous confondus. Même chose sur le second trou → rien ne bouge (déjà en place).
2. ⬜ Face sur face avec un décalage de 2 → écart de 2 mm.
3. ⬜ Arête sur arête : milieux confondus ; avec Maj → bouts confondus. Arête parallèle avec décalage, arête sur face : à essayer aussi.
4. ⬜ Deux éléments de la même pièce → refusé. Pièce tournée d'un angle qui n'est pas un quart de tour → « Tourner la pièce d'abord ».
5. ⬜ Échap au milieu → rien ne change. Ctrl+Z → tout revient.
6. ⬜ Mode « Liaison » : axe `moyeu` de la roue, puis axe `arbre` du moteur, type Pivot → roue posée sur l'arbre, ⛓ dans la liste. Types aussi proposés : glissière, pivot glissant, rotule, encastrement. Connu : la roue arrive au centre du moteur, à faire glisser le long de l'axe pour sortir du châssis.
7. ⬜ Déplacer le moteur → la roue suit (le porteur entraîne ses pièces).
8. ⬜ Enregistrer, rouvrir → contraintes et liaison gardées.

---

# C. Points en attente de Frank rencontrés pendant la recette

1. Validation des composants Béta : Aimant (Kablix), neuf paquets méca, vingt composants électroniques 3D.
2. Régime 200 tr/min, rayon unique du HC-SR04, règle d'écart du Hall par boîtes, convention du miroir (plan X = 0).
3. Où les utilisateurs trouvent les paquets mécaniques (dépôt officiel ?).
4. Champ magnétique progressif et fin de course : simulation à préciser.
5. Désaccord case à cocher (Kablix) / `bool` (kompix-core) du PCA9685.
