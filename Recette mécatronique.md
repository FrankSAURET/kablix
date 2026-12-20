# Recette de test — piste mécatronique (Kablix + Kompix Editor)

**Légende de la recette** (colonne Résultat ; tout ce qui est ici est livré, sauf mention contraire) :

| Symbole | À taper | Sens |
| --- | --- | --- |
| ⬜ | `NN` | Fait par Claude, à tester par Frank |
| ✅ | `ok` | Testé par Frank, conforme |
| ❌ | `nok` | Testé par Frank, défaut : écrire ce qu'on voit |
| ❓ | `??` | Frank n'a pas compris quoi faire ou quoi valider |

Recette à dérouler à la main, pas à pas. Elle couvre ce que la piste mécatronique a ajouté : dans Kablix (branche `mecatronique`, lots v328 à v355) et dans Kompix Editor (lots `v2026.10.0.14` à `v2026.10.0.41`). Rédigée le 28/11/2026 (v2026.11.5.384), à partir du `todo.md` des deux projets, des fiches d'aide et des textes de l'interface ; rien n'a encore été essayé dans la vraie fenêtre (aucun essai F5).

Mode d'emploi : chaque ligne a une case **Résultat** à remplir (✅ conforme, ❌ + ce qu'on voit, ❓ pas compris ce qu'il faut valider). Une ligne ❌ ou ❓ suffit : je reprends la liste au lot suivant.

Chemins : chacun part de la racine de son dépôt, nommée en tête du chemin. `Kablix-mecatronique` = `C:\- VS Code\Extensions\Kablix-mecatronique` (Kablix, branche `mecatronique`) ; `kompix_editor` = `C:\- VS Code\Extensions\Kablix\kompix_editor` (Kompix Editor). Une commande (`npm …`, `node …`) se lance depuis le dossier indiqué à côté d'elle.

Saisie : taper `ok` (✅), `nok` (❌), `??` (❓) ou `NN` (⬜) ; Claude les remplace par les symboles à la lecture.

Tu réponds **uniquement ici**, plus dans le `todo.md` : un essai, une question ou une validation est toujours une ligne de tableau (Faire, Attendu, Résultat). Une question à trancher se reconnaît à « Question : » dans Faire ; ta réponse va dans Résultat.

Sections traitées : une section dont toutes les lignes sont ✅ est entourée de marqueurs de région. `Ctrl+K` puis `Ctrl+8` replie les sections traitées, `Ctrl+K` puis `Ctrl+9` les déplie.

**Mise à jour du 18/12/2026** (copie d'avant dans `A Examiner/Recette mécatronique 18-12-2026.md`) : toute la recette est en tableaux `# | Faire | Attendu | Résultat` ; partie K (K1 à K21) et partie C converties, colonne « Paquet » de B1 et B2 devenue « Faire » ; tes saisies `ok`, `nok`, `??` remplacées par ✅, ❌, ❓, tes constats gardés mot pour mot dans Résultat ; sections entièrement ✅ repliables ; K18, K19 et K20 réécrites avec une explication en tête et un montage de départ fourni (`essai-chassis.model3d.json`) ; tes réponses du 16/12 dans le todo (halos, fin de course) reportées en A10.

**Mise à jour du 09/12/2026** (tes saisies du 04/12 et du 06/12 sont gardées mot pour mot, après « Ton constat ») : raccourcis remplacés par les icônes ; cases corrigées depuis remises à ⬜ « corrigé vN, à revérifier » (A5.1, A5.3, A7.1, A7.2, A8.1, B1.6, B1.7) ; réponses écrites dans A4.5 et A7.3 ; A8.2 réécrite (démonstrateur radar) ; étapes neuves : K6.18 à K6.20 (import STEP par couleur, GLB, STEP archivé), K11 (axes et points d'ancrage), K12 (bibliothèque de composants assemblables), K13 (contraintes sur les arêtes et liaisons), B7 (cartes Uno, Mega, Pico). Les lots du 04 au 07/12 n'avaient pas touché la recette, que tu avais modifiée sans l'enregistrer.

---

# 0. Préparation

| #   | Faire                                                                                                                                                                                                              | Attendu                                                                                                                            | Résultat |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 0.1 | Kablix : dans `C:\- VS Code\Extensions\Kablix-mecatronique`, `npm run package`, puis `code --install-extension kablix-2026.11.5.<dernier>.vsix --force`, recharger la fenêtre.                                     | Kablix s'ouvre ; le numéro à 4 segments est visible (hors production).                                                             | ✅        |
| 0.2 | Kompix Editor : dans `C:\- VS Code\Extensions\Kablix\kompix_editor`, F5 « Kompix Editor » (ouvre `kompix_editor\components\`).                                                                                                   | Une fenêtre de développement s'ouvre sur `kompix_editor\components\`.                                                                            | ✅        |
| 0.3 | Palette « Kablix : Ouvrir la bibliothèque de composants » ; copier dedans les neuf paquets de `kompix_editor\components\meca\` (servo, moteur-dc, roue, engrenage, aimant, roulement — ex-palier —, chassis-2-roues, hall, hcsr04). | Les fichiers `.kompix` sont dans le dossier de la bibliothèque. Sans eux, la vue 3D de Kablix montre des boîtes rouges (partie A). | ✅        |
| 0.4 | (Facultatif) Tests automatiques Kompix Editor : `npm test` dans `kompix_editor`.                                                                                                                                   | kompix-core 195/195 ; kompix-editor 158/159, le seul échec étant `led-strip.kompix` (défaut connu, point 29 de son `todo.md`).     | ⬜        |
| 0.5 | (Facultatif) Tests automatiques Kablix, depuis `Kablix-mecatronique` : `npm run verify:vue3d`, `npm run verify:exemples-meca`, `npm run verify:volumes`, `npm run verify:cinematique`.                                                           | 85/85, 34/34, tous verts.                                                                                                          | ⬜        |

---

# A. Kablix

Aucune nouvelle commande de palette : tout passe par « Kablix : Ouvrir le simulateur », « Kablix : Ouvrir un projet (.projix) » et le bouton « 3D » de la barre.

<!-- #region ✅ A1. Composant Aimant : traité -->

## A1. Composant Aimant (Béta) sur la feuille 2D

Fichier d'essai : un projet neuf (Uno), ou `Kablix-mecatronique\testkablix\Arduino\aimant-uno\aimant-uno.projix` / `Kablix-mecatronique\testkablix\aimant-pico.projix`.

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

<!-- #endregion -->

<!-- #region ✅ A2. Capteur à effet Hall avec un aimant : traité -->

## A2. Capteur à effet Hall avec un aimant

Fichiers : `Kablix-mecatronique\testkablix\hall-pico.projix`, `Kablix-mecatronique\testkablix\Arduino\hall-uno\hall-uno.projix`, puis `Kablix-mecatronique\testkablix\Arduino\aimant-uno\aimant-uno.projix` et `Kablix-mecatronique\testkablix\aimant-pico.projix`.

| #    | Faire                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Attendu                                                                                                                                                                                                                                                                                  | Résultat |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A2.1 | `hall-uno` : d'abord **supprimer l'aimant `A1`** posé à gauche du capteur (enregistré dans le fichier pendant la recette du 29/11). Aucun aimant ne doit rester sur la feuille : un aimant de la bibliothèque y remplace l'aimant de démonstration, qui disparaît, et il reste immobile pendant la simulation. Lancer : l'aimant de démonstration (barreau N rouge / S bleu) apparaît **à droite du boîtier, seulement pendant la simulation**. Le saisir au clic gauche et le glisser vers le boîtier. | Une cote donne la distance ; le trait devient vert quand le capteur commute ; la série écrit « AIMANT », LED intégrée allumée. Dans la bibliothèque, « Capteur à effet Hall » et « Aimant » ne figurent qu'une fois chacun (les paquets méca copiés à l'étape 0.3 ne font plus doublon). | ✅        |
| A2.2 | Retirer la résistance de rappel (ou `INPUT` au lieu de `INPUT_PULLUP` côté Pico), relancer.                                                                                                                                                                                                                                                                                                                                                                                                             | Message : la sortie du capteur à effet Hall est à drain ouvert ; cadre rouge.                                                                                                                                                                                                            | ✅        |
| A2.3 | `aimant-uno` : servo qui balaie 0/90/180°, aimant fixé, Hall en face de 90°.                                                                                                                                                                                                                                                                                                                                                                                                                            | L'aimant de démonstration a disparu. Le Hall ne commute qu'à 90° (cercle vert pointillé sur le capteur).                                                                                                                                                                                 | ✅        |
| A2.4 | Même chose avec `aimant-pico` (servo par PCA9685).                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Même comportement.                                                                                                                                                                                                                                                                       | ✅        |

<!-- #endregion -->

## A3. Montage 3D (`system.json`) à l'ouverture d'un projet

| #    | Faire                                                                                               | Attendu                                                                                                                            | Résultat                                                                                                                       |
| ---- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| A3.1 | Ouvrir `Kablix-mecatronique\docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix`.                          | Aucun avertissement ; le bouton « 3D » apparaît dans la barre (infobulle « Vue 3D du montage »).                                   | ✅                                                                                                                              |
| A3.2 | Ouvrir un projet sans `system.json` (n'importe quel test de `Kablix-mecatronique\testkablix\`).                          | Pas de bouton « 3D ».                                                                                                              | ✅                                                                                                                              |
| A3.3 | Dans une COPIE du robot, supprimer le moteur `Act2` du schéma, enregistrer, rouvrir.                | Avertissement d'une ligne « Kablix : montage 3D du projet — composants absents du schéma : Act2 … ». Le projet s'ouvre quand même. | ✅ |
| A3.4 | Dans la copie, enregistrer après une modification du schéma, puis ouvrir le `.projix` comme un zip. | `system.json` et `system/` sont toujours là, identiques (rien perdu, champs inconnus gardés).                                      | ⏳ On verra plus tard |

<!-- #region ✅ A4. Vue 3D : traité -->

## A4. Vue 3D (Béta)

| #    | Faire                                                                                                                                                                                                                                                                                                                                               | Attendu                                                                                                                                                                                                                                                                                                                                       | Résultat |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A4.1 | Robot deux roues ouvert, clic sur « 3D »                                                                                                                                                                                                                                                                                                            | Premier clic : petit temps de chargement, puis panneau flottant avec la scène (sol 2 × 2 m, châssis, deux moteurs, deux roues). Image : [A4.1.webp](docs/img/recette/A4.1.webp) (le robot est petit au milieu du sol : zoomer à la molette).                                                                                                  | ✅        |
| A4.2 | Glisser gauche / glisser droit / molette.                                                                                                                                                                                                                                                                                                           | Orbite / déplacement / zoom.                                                                                                                                                                                                                                                                                                                  | ✅        |
| A4.3 | Déplacer et redimensionner le panneau, puis ✕.                                                                                                                                                                                                                                                                                                      | Le panneau suit ; ✕ (« Fermer ») le ferme.                                                                                                                                                                                                                                                                                                    | ✅        |
| A4.4 | Survoler une roue.                                                                                                                                                                                                                                                                                                                                  | Bulle : rôle `roue`, repère `Act1`, pièce mécanique.                                                                                                                                                                                                                                                                                          | ✅        |
| A4.5 | Fermer la vue. Palette « Kablix : Ouvrir la bibliothèque de composants » : le dossier qui s'ouvre est `%APPDATA%\Code\User\globalStorage\electropol-fr.kablix\kablix_components` (et NON `kompix_editor\components\meca\`, d'où les paquets ont été copiés à l'étape 0.3). Déplacer `roue.kompix` de CE dossier sur le bureau, puis rouvrir la vue. | Les deux roues deviennent des boîtes rouges de 20 mm, bulle « Paquet du composant absent ». Remettre `roue.kompix` dans le dossier après.                                                                                                                                                                                                     | ✅        |
| A4.6 | Vue du robot deux roues ouverte, ouvrir `Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix` (palette « Kablix : Ouvrir un projet » ou double-clic dans l'explorateur).                                                                                                                                                                                                       | Le bras s'ouvre dans un NOUVEL onglet, vue 3D fermée (le bouton « 3D » est là, le panneau non). Revenir à l'onglet du robot : sa vue est restée ouverte, c'est voulu (un onglet = un projet et sa vue ; la vue d'un onglet caché ne calcule rien). Le défaut serait un panneau 3D déjà ouvert dans l'onglet du bras sans avoir cliqué « 3D ». | ✅        |
| A4.7 | Dans la copie de A3.3 (moteur absent), ouvrir la vue.                                                                                                                                                                                                                                                                                               | La pièce du moteur absent est rouge, avec un cadre rouge et la bulle « Repère absent du schéma ».                                                                                                                                                                                                                                             | ✅        |

<!-- #endregion -->

<!-- #region ✅ A5. Démonstrateur « bras servo + aimant » : traité -->

## A5. Démonstrateur « bras servo + aimant »

Fichiers : `Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix` + `bras-servo-aimant.ino` (même dossier).

| #    | Faire                                                                                                                                                                                                     | Attendu                                                                                                                                                                                                                                                                                                                                                          | Résultat |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A5.1 | **Avant** : abandonner ta copie modifiée de `bras-servo-aimant.projix`, puis, depuis `Kablix-mecatronique`, `node scripts/_exemples-meca.mjs bras-servo-aimant`. Ouvrir le projet, coller le `.ino` si besoin, ouvrir la vue 3D, lancer. | L'aimant tourne avec le palonnier en 3D (0/90/180° chaque seconde), à la même vitesse et dans le même sens que sur la feuille (0° vers le haut, 90° vers la droite). Le capteur à effet Hall `Capt1` est en 3D, en face de la position 90°. Image à 90° : [A5.1.webp](docs/img/recette/A5.1.webp) (aimant rouge et bleu au bout du bras blanc, face au capteur). | ✅       |
| A5.2 | Regarder la série (115200).                                                                                                                                                                               | « 0 degres : rien », « 90 degres : AIMANT », « 180 degres : rien » ; LED intégrée allumée à 90°. Vue 3D ouverte, le Hall est lu dans la scène (pièce `hall:Capt1`, depuis v444) ; vue fermée, par la feuille 2D.                                                                                                                                                 | ✅        |
| A5.4 | Le programme compile-t-il ?                                                                                                                                                                               | Les `.ino` des exemples n'ont jamais été compilés (arduino-cli absent à l'époque).                                                                                                                                                                                                                                                                               | ✅        |
| A5.3 | Arrêter la simulation.                                                                                                                                                                                    | Pendant la simulation, l'encart du bas est affiché (« Simulation en cours : aucun défaut », cadre vert, si tout va bien). À l'arrêt, la scène revient à la pose de départ et l'encart disparaît.                                                                                                                                                                 | ✅       |

<!-- #endregion -->

<!-- #region ✅ A6. Démonstrateur « robot deux roues » : traité -->

## A6. Démonstrateur « robot deux roues »

Fichiers : `Kablix-mecatronique\docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix` + `robot-deux-roues.ino` (même dossier).

| #    | Faire                                                 | Attendu                                                                                                                                        | Résultat                     |
| ---- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| A6.1 | Vue 3D ouverte, lancer.                               | 2 s tout droit (roues à 200 tr/min au plus), 1 s de virage autour de la roue droite immobile, 1 s d'arrêt, en boucle.                          | ✅  |
| A6.2 | Juger la vitesse.                                     | Choix fait sans Frank : 200 tr/min à pleine vitesse (motoréducteur TT), vitesse proportionnelle au PWM, toujours en marche avant. À confirmer. | ✅                            |
| A6.3 | Juger le virage.                                      | Voie de 147 mm (écart des roues). Aucune physique (ni masse, ni frottement, ni glissement).                                                    | ✅                            |
| A6.4 | Faire griller un moteur (si possible dans le schéma). | Le moteur grillé s'arrête en 3D.                                                                                                               | ✅                            |

<!-- #endregion -->

<!-- #region ✅ A7. Démonstrateur « robot STEP » : traité -->

## A7. Démonstrateur « robot STEP » (montage importé)

Fichiers : `Kablix-mecatronique\docs\exemples\mecanique\robot-step\robot-step.projix` + `robot-step.ino` (même dossier) ; source CAO : `Kablix-mecatronique\docs\exemples\mecanique\robot-step\robot-mini.step`.

| #    | Faire                                                                                                                   | Attendu                                                                                                                                                                                                                                                                                                                           | Résultat |
| ---- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A7.1 | **Avant** : abandonner ta copie modifiée de `robot-step.projix`, puis, depuis `Kablix-mecatronique`, `node scripts/_exemple-step.mjs`. Ouvrir, vue 3D. | Montage fixe, pièces à leur place, aucun paquet nécessaire. Couleurs posées par le générateur (le STEP n'en porte aucune) : châssis orange, servo S1 bleu, aimant A1 rouge, Hall U3 noir, entretoise jaune. Image : [A7.1.webp](docs/img/recette/A7.1.webp).                                                                      | ✅        |
| A7.2 | Lancer, puis régler la « Distance de déclenchement » de U3 à 20 mm (inspecteur), puis la remettre à 10.                 | Sur la feuille, le servo balaie sans fin de 0 à 180° et retour. En 3D, rien ne tourne : c'est voulu, un STEP ne porte aucune liaison, le montage reste fixe. Le Hall 3D lit l'écart aimant/capteur dans la scène, 17 mm : moniteur série « 0 deg : rien », « 10 deg : rien »… à 10 mm ; « … : AIMANT » et LED 13 allumée à 20 mm. | ✅       |
| A7.3 | Fermer la vue pendant la simulation.                                                                                    | Le Hall repasse sur la feuille 2D.                                                                                                                                                                                                                                                                                                | ✅       |

<!-- #endregion -->

## A8. Capteurs dans la scène 3D

| #    | Faire                                                                                                                                                                                                                                        | Attendu                                                                                                                                                                                                                                                                                                                                                                                                  | Résultat                                                                                                                                                                                                                                                                                                                |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A8.1 | Robot STEP (A7), vue 3D ouverte : poser la souris, sans cliquer, sur le Hall U3 (noir), puis sur l'aimant A1 (rouge).                                                                                                                        | Une bulle donne le nom de la pièce, son rôle et son repère (U3, puis A1). Rien d'autre à faire ici : la commutation du Hall 3D (écart aimant/capteur de 17 mm, seuil 10 mm → rien, 20 mm → « AIMANT ») est celle que tu as validée en A7.2.                                                                                                                                                              | ✅ |
| A8.2 | HC-SR04 3D : paquet `hcsr04` dans la bibliothèque (étape 0.3), ouvrir `Kablix-mecatronique\docs\exemples\mecanique\radar-ultrason\radar-ultrason.projix` + `radar-ultrason.ino` (même dossier) (démonstrateur fait en v442), vue 3D, lancer. | Le servo `Act1` balaie 0-180° par pas de 15°, le HC-SR04 `Capt1` debout sur le palonnier. À 0° il vise la boîte orange, à 90° le mur gris (derrière le servo, face à toi dans la vue par défaut), à 180° le vide. Le curseur « distance » de `Capt1` bouge seul. Série : environ 10,7 cm à 0° (boîte), 23,7 cm à 90° (mur), 400 cm (rien) à 180°. Image à 90° : [A8.2.webp](docs/img/recette/A8.2.webp). | ⬜ corrigé v457 (capteur retourné, boîte et mur passés de l'autre côté), à revérifier — ton constat : ✅ Ça marche pour la boîte marron mais le capteur ne pointe jamais vers le mur, il faut faire faire un 180° au capteur.<br>Du coup c'est idiot si tu retourne le capteur et le mur le capteur ne vois jamais le mur <br>→ noté (18/12), todo priorité 2.2, à faire quand le `.projix` du radar (modifié, non enregistré dans le dossier) sera enregistré. |
| A8.3 | Fin de course 3D.                                                                                                                                                                                                                            | ⏳ N'existe pas (D7c attend Frank).                                                                                                                                                                                                                                                                                                                                                                       | —                                                                                                                                                                                                                                                                                                                       |

## A9. Tests de la famille NeoPixel : un seul fichier par élément (v2026.11.5.460, point 6 du todo)

Réponse au point 6 : oui, ton « Neopixel ring » et le « LED ring » sont le même composant (élément `kablix-led-ring`, type `led-ring`, nommé « Anneau NeoPixel » dans la palette). Le fichier `Neopixel-ring-pico` (fait main, sans équivalent Uno) doublait `led-ring-pico` : il est rangé dans `A Examiner/`, le nom `led-ring` est gardé. Les autres NeoPixel ne sont PAS des doublons : chacun a son propre élément (`neopixel` = 1 pixel, `neopixel-matrix` = matrice, `led-strip` = ruban). Le ruban a trois tests (`led-strip`, `led-strip-apa102`, `led-strip-ws2801`) parce qu'il décode trois protocoles différents : ils sont gardés.

| #    | Faire | Attendu | Résultat |
| ---- | ----- | ------- | -------- |
| A9.1 | Ouvrir le dossier `Kablix-mecatronique\A Examiner\testkablix\` : deux fichiers déplacés, `Neopixel-ring-pico.projix` (896 o) et `Neopixel-ring-pico.py` (1 148 o). Les deux scripts de mesure de vitesse (`scripts\_mesure-pico.mjs`, `scripts\_mesure-nets.mjs`) vont les lire là. Question : on les garde dans `A Examiner/` ou tu les effaces ? | Ta décision (garder / effacer). | ⬜ |
| A9.2 | Ouvrir `Kablix-mecatronique\testkablix\led-ring-pico.projix` + `led-ring-pico.py` (même dossier), lancer la simulation. | Chenillard bleu sur l'anneau de 16 LED (une LED allumée qui tourne). | ⬜ |
| A9.3 | Question : faut-il aussi renommer les tests `neopixel-*` (1 pixel et matrice) en `led-neopixel-*` pour qu'ils commencent par « LED » ? Aujourd'hui le nom d'un test suit le type du composant (`neopixel`, `neopixel-matrix`). | Ta réponse (renommer / laisser). | ⬜ |

## A10. Halos des LED et fin de course : pas encore faits (réponses du 16/12)

Tes réponses écrites dans le `todo.md` le 16/12 (priorité du 15/12, points 5 à 10), reportées ici mot pour mot. Ces lots ne sont **pas encore faits** : tu as testé l'état d'avant, d'où « pas de halo » et « pas trouvé ». Rien à tester pour l'instant ; chaque lot livré remplacera sa ligne par de vraies étapes. Tes constats servent d'état de départ.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A10.1 | Halos des LED en dégradé, lot 1 (LED simple). | ⏳ Pas encore fait (todo, priorité du 15/12, point 5). Ton « OK » ne vaut pas validation : rien n'avait changé. | — ton constat du 16/12 : OK |
| A10.2 | Halos, lot 2 : bargraphe et afficheur 7 segments. | ⏳ Pas encore fait (point 6). État de départ noté : pas de halo du tout sur ces deux composants. | — ton constat du 16/12 : ❌ j'ai lancé 7seg-pico.projix, 7seg-pico-grove.projix, led-bar-pico.projix -> pas de halo |
| A10.3 | Question du 16/12 : les halos de la LED RGB, de la NeoPixel, de l'anneau, du ruban et de la matrice sont-ils un dégradé ou un flou ? | Réponse, vérifiée dans le code : un **flou**, pas un dégradé. LED RGB et NeoPixel : flou SVG (`feGaussianBlur`) ; anneau et ruban : ombre floue CSS (`drop-shadow`) ; matrice : cercles « halo » flous ; LED simple : flou SVG aussi. Le dégradé de ton choix (lot 3, point 7) n'est pas encore fait. Rien à tester : `ok` si la réponse te suffit. | ⬜ ton constat du 16/12 : ❓ il ont bien des halo mais je ne sais pas si c'est un degradé ou un flou. |
| A10.4 | Halo dans la vue 3D. | ⏳ Pas encore fait (point 8) : on mesure d'abord le coût. Les étapes de test viendront avec le lot. | — ton constat du 16/12 : ❓ Je test comment |
| A10.5 | Composant fin de course en 2D. | ⏳ Pas encore fait (point 9) : le composant n'existe pas encore dans la palette. | — ton constat du 16/12 : ❓ Pas trouvé |
| A10.6 | Fin de course en 3D (paquet Kompix Editor). | ⏳ Pas encore fait (point 10), vient après le 2D. | — ton constat du 16/12 : ❓ Pas trouvé |

---

# B. Kompix Editor

La recette détaillée de la visionneuse et de l'éditeur est la partie [K](#k-kompix-editor--validation-complète-de-léditeur-ex-testsmd) plus bas (ex-`kompix_editor\Tests.md`). Ce chapitre couvre ce qui n'y est pas.

## B1. Bibliothèque mécanique (`kompix_editor\components\meca\`)

Ouvrir chaque paquet (clic dans l'explorateur), tourner, cocher Axes.

| #     | Faire | Attendu                                                                                                                                                                                                     | Résultat                                                                                                                                        |
| ----- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| B1.1  | Ouvrir `kompix_editor\components\meca\servo.kompix`, tourner la vue, cocher Axes. | Axes `horn`, `fixation-1`, `fixation-2`.                                                                                                                                                                    | ✅                                                                                                                                               |
| B1.2  | Ouvrir `kompix_editor\components\meca\moteur-dc.kompix`, tourner la vue, cocher Axes. | Axes `arbre`, `fixation-1`, `fixation-2`.                                                                                                                                                                   | ✅                                                                                                                                               |
| B1.3  | Ouvrir `kompix_editor\components\meca\roue.kompix`, tourner la vue, cocher Axes. | Propriété `diametre` (30-200, défaut 65), le volume suit ; axe `moyeu`.                                                                                                                                     | ✅                                                                                                                                               |
| B1.4  | Ouvrir `kompix_editor\components\meca\engrenage.kompix`, tourner la vue, cocher Axes. | Propriétés `dents` (8-200), `epaisseur`, `alesage`, le volume suit ; axe `moyeu`.                                                                                                                           | ✅                                                                                                                                               |
| B1.5  | Ouvrir `kompix_editor\components\meca\aimant.kompix`, tourner la vue, cocher Axes. | Sud bleu en bas, nord rouge en haut ; axe `pose`.                                                                                                                                                           | ✅                                                                                                                                               |
| B1.6  | Ouvrir `kompix_editor\components\meca\roulement.kompix`, `kompix_editor\components\meca\palier.kompix`, tourner la vue, cocher Axes. | Axe `alesage`. Bibliothèque mécanique : « Roulement » (« Ball bearing » en anglais), plus de « Palier ». Un montage qui nomme encore `palier` s'ouvre sans erreur ; enregistré, le fichier dit `roulement`. | ✅                                                                                                                                               |
| B1.7  | Dérouler le tableau « B1.7 en détail » ci-dessous. | Pas à pas dans le tableau « B1.7 en détail » ci-dessous (B1.7a à B1.7h) : le châssis seul, puis un assemblage châssis + moteur TT + roue fait de zéro.                                                      | ❓ réécrite v2026.10.0.112 (Kompix Editor), à refaire (tableau B1.7 en détail) — ton constat : ❓ Je ne sais tjs pas comment faire un assemblage |
| B1.8  | Ouvrir `kompix_editor\components\meca\hcsr04.kompix`, tourner la vue, cocher Axes. | Axe `faisceau`.                                                                                                                                                                                             | ✅                                                                                                                                               |
| B1.9  | Ouvrir `kompix_editor\components\meca\hall.kompix`, tourner la vue, cocher Axes. | TO-92 aplati.                                                                                                                                                                                               | ❌ ⏳ A refaire. On verra plus tard pour les allures des éléements 3 D                                                                            |
| B1.10 | Question : dimensions des pièces mécaniques choisies sans toi. | Dimensions choisies sans Frank : à valider (points 35 et 45 du `todo.md` de Kompix Editor).                                                                                                                 | ℹ️ Ta réponse : pour les dimensions on partira en mm pour les pièces les unes par rapport aux autres                                            |

### B1.7 en détail — châssis 2 roues, puis un assemblage fait de zéro

Un assemblage se fait dans un fichier `.model3d.json` : on y insère les composants depuis le panneau Bibliothèque, puis on les accroche l'un à l'autre avec les boutons « Contraindre » et « Liaison » de la barre au-dessus de la vue. Les étapes a à c se font dans le paquet du châssis seul, d à h dans un assemblage neuf.

| #     | Faire                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Attendu                                                                                                                                                                                                                                                                                | Résultat                                                                                                                                                                                                                                                                                                                                 |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1.7a | Dans l'explorateur de VS Code, clic sur `kompix_editor\components\meca\chassis-2-roues.kompix`. Cocher « Axes » dans la barre. Tourner la vue (glisser gauche) pour voir le dessous.                                                                                                                                                                                                                                                                                                          | Plaque, quatre équerres de 3 mm sous la plaque (elles tiendront les moteurs TT, dont les trous de vis sont parallèles à l'arbre), découpe du servo à l'avant. Liste des axes à gauche : 18 axes, chacun avec « Porté par » et le nom de sa pièce (plaque ou équerre).                  | ❓ C'est difficile il faut revoir les contrainte et liaison. Quand je clique sur contraindre je dois choisir face, arrête, trou ou bout d'arrêt et pas facile de désigner quel bout d'arrête. Typiquement pour un angle il y en a 3 il faut ajouter un appui sur espace pour passer de l'un à l'autre. Une fois la contrainte appliquée, <br>→ noté (18/12) : touche Espace pour passer d'un repère candidat au suivant, todo priorité 2.2, à faire. Ta phrase s'arrête à « Une fois la contrainte appliquée, » : la finir ici. <br>→ fait en v2026.10.0.126, essai en K26. |
| B1.7b | Clic sur l'équerre intérieure gauche (`equerre-gauche-int`) dans la vue ou dans la liste « Pièces ». Dans l'inspecteur à gauche, bouton « Ajouter un axe ». Survoler, sans cliquer, un des deux trous de cette équerre. Échap.                                                                                                                                                                                                                                                                | Repère jaune en cercle et bulle « cercle Ø 3 mm », au même endroit que la bille de l'axe existant `moteur-gauche-fixation-1` (ou `-2`). Échap sort du mode sans rien créer.                                                                                                            | ✅ |
| B1.7c | Toujours dans le châssis : clic sur la plaque, « Ajouter un axe », survoler un des quatre côtés du dessus de la plaque. Échap.                                                                                                                                                                                                                                                                                                                                                                | Bulle « milieu d'arête », repère jaune au milieu du côté (là où sont les axes `bord-avant`, `bord-gauche`…).                                                                                                                                                                           | ✅ |
| B1.7d | Fermer le châssis. Barre d'activité à gauche de VS Code : icône cube « Kompix Editor » → vue « Démarrer » → « Nouveau volume 3D ». Enregistrer `essai-chassis.model3d.json` dans un dossier jetable.                                                                                                                                                                                                                                                                                          | La visionneuse s'ouvre sur un volume vide ; panneau Bibliothèque à gauche avec les groupes Mécanique, Cartes, Électronique.                                                                                                                                                            | ✅ |
| B1.7e | Groupe Mécanique : double-clic sur « Châssis 2 roues », puis sur « Motoréducteur TT », puis sur « Roue de robot ». Cocher « Axes ».                                                                                                                                                                                                                                                                                                                                                           | Trois pièces dans la liste « Pièces » : châssis à l'origine, moteur et roue posés à côté (décalés, pas encore montés).                                                                                                                                                                 | ✅ |
| B1.7f | Monter le moteur : bouton « Contraindre » de la barre. Premier clic = pièce qui bouge : le bord d'un trou de vis du moteur (bulle « cercle Ø 3 mm »), sur la face du moteur qui doit toucher l'équerre. Second clic = pièce fixe : le bord du trou correspondant de l'équerre intérieure gauche, côté moteur. Dans le panneau d'étapes en bas de la vue : type « Trou sur trou », Décalage 0, bouton « Appliquer ». Recommencer avec le second trou du moteur et le second trou de l'équerre. | Après le premier : le moteur saute contre l'équerre, les deux trous confondus (les quarts de tour se font tout seuls). Après le second : rien ne bouge, l'autre paire de trous est déjà concordante. Le moteur est sous la plaque, arbre vers l'extérieur. Ctrl+Z défait chaque geste. | ✅ mais dans la bulle (par exemple cercle 3mm) on doit aussi avoir le nom du composant <br>→ fait en v2026.10.0.123 (« cercle Ø 3 mm — moteur ») : à revoir avec K23. |
| B1.7g | Monter la roue : bouton « Liaison » de la barre. Premier clic = bille de l'axe `moyeu` de la roue. Second clic = bille de l'axe `roue-gauche` du châssis (centre de roue prévu, hors du châssis). Dans le panneau d'étapes : type « Pivot », bouton « Appliquer ».                                                                                                                                                                                                                            | La roue vient au bout de l'arbre du moteur, hors du châssis, sans toucher la plaque ni les équerres (case « Collisions » : aucune paire roue / châssis). ⛓ à côté de la roue dans la liste. Déplacer le châssis (flèche X) → moteur et roue suivent.                                   | ✅ mais comment sont posées les billes et j'ai 2 colisions <br>→ noté (18/12) : explication de la pose des billes et examen des 2 collisions, todo priorité 2.2 → fait en v2026.10.0.127, explication et essai en K27. |
| B1.7h | Revenir à `chassis-2-roues.kompix`. Palette de commandes (Ctrl+Maj+P) : « Kompix: Exporter la pièce pour la découpe laser (SVG/DXF) », choisir la plaque, enregistrer un `.svg` jetable ; puis « Kompix: Exporter en STL pour l'impression 3D », même pièce. Ouvrir les deux fichiers (navigateur pour le SVG, Bambu Studio pour le STL).                                                                                                                                                     | Contour complet de la plaque : aucune matière manquante autour de la découpe du servo, lumières des équerres et trous présents.                                                                                                                                                        | ✅ mais il faut ajouter uen menu hamburger avec les différentes fonctionnalitées. Le nom par défaut doit être le même (chassis-2-roues) mettre le 3mf par defaut pour l'impression. L'export tient il compte du fait que le laser enlève de la matière (plus de jeux) ? <br>→ menu ☰ et nom par défaut faits en v2026.10.0.125 (K25) ; 3MF par défaut en attente (Kompix Editor n'écrit pas encore de 3MF) ; trait du laser non compensé, réponse et choix en K25.11. |

## B2. Composants électroniques en 3D (`kompix_editor\components\`, tous Béta)

Pour chacun : ouvrir, tourner, comparer le dessin 2D et les pattes à Kablix (case « Vue Kablix »), changer les propriétés s'il y en a, Ctrl+Z, Ctrl+S, rouvrir (valeur gardée). Paquet calculé : volume en lecture seule, panneaux « Propriétés » et « Dessin ».

| #     | Faire | Propriétés et attendu                                                                                                                     | Résultat                                                                                                                                                                                                                                                                   |
| ----- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B2.1  | Ouvrir `kompix_editor\components\led-ring.kompix` (gestes en tête de B2). | Couronne Ø 68, 16 LED, GND/VCC/DIN/DOUT. « Essai des LED » : arc-en-ciel, LED 0 rouge.                                                    | ⬜ corrigé v2026.10.0.111 (Kompix Editor), à revérifier : chaque LED porte un hublot rond Ø 3,3 ; à l'« Essai des LED », seul le hublot s'allume, le boîtier reste blanc — ton constat : ✅ faire le hublot de la led |
| B2.2  | Ouvrir `kompix_editor\components\neopixel-matrix.kompix` (gestes en tête de B2). | Carte de 65 mm, 64 LED. Essai des LED.                                                                                                    | ⬜ corrigé v2026.10.0.111 (Kompix Editor), à revérifier : chaque LED porte un hublot rond Ø 3,3 ; à l'« Essai des LED », seul le hublot s'allume, le boîtier reste blanc — ton constat : ✅ faire le hublot de la led |
| B2.3  | Ouvrir `kompix_editor\components\neopixel.kompix` (gestes en tête de B2). | LED 5050, 4 pattes. Essai des LED (1 LED).                                                                                                | ⬜ corrigé v2026.10.0.111 (Kompix Editor), à revérifier : chaque LED porte un hublot rond Ø 3,3 ; à l'« Essai des LED », seul le hublot s'allume, le boîtier reste blanc — ton constat : ✅ faire le hublot de la led |
| B2.4  | Ouvrir `kompix_editor\components\led-strip.kompix` (gestes en tête de B2). | Nombre de LED, protocole (APA102 → 4 pattes, « Ordre des couleurs » en WS2801 seulement). Défaut connu : 12 LED au lieu de 10 (point 29). | ⬜ corrigé v2026.10.0.113 (Kompix Editor), à revérifier : en 3D, un ruban noir continu en spirale (10 mm de large, 60 LED/m), et dessus, à plat et alignée, une NeoPixel 5050 blanche par LED avec son hublot (seul allumé à l'« Essai des LED ») ; LED 0 en haut, à l'extérieur, près de la connectique. Il reste une forme calculée (nombre de LED réglable) : choix [A]/[B] dans le todo — ton constat : ❌ ne s'aouvre pas comme les autres. on ne doit pas voir des carrés tournés mais une spirale continu avec dessus les carrés des LED. faire le hublot de la led et mettre le substrat (rubant) d'une autre couleur. en clair une neopixel dupliqué sur un ruban en spirale |
| B2.5  | Ouvrir `kompix_editor\components\7seg.kompix` (gestes en tête de B2). | `digits` 1/2/4, `color`, `common`, `colon` (4 chiffres seulement). Segments éteints dans l'essai : normal.                                | ✅                                                                                                                                                                                                                                                                         |
| B2.6  | Ouvrir `kompix_editor\components\lcd.kompix` (gestes en tête de B2). | `pins` i2c/full × `lcdSize` 16x2/20x4 : quatre dessins et jeux de pattes ; PCF8574 au dos en I²C.                                         | ✅                                                                                                                                                                                                                                                                         |
| B2.7  | Ouvrir `kompix_editor\components\led-bar.kompix` (gestes en tête de B2). | `color` (défaut « VJR »), DIP-20.                                                                                                         | ✅                                                                                                                                                                                                                                                                         |
| B2.8  | Ouvrir `kompix_editor\components\oled-ssd1306.kompix` (gestes en tête de B2). | `pins` i2c/spi : les noms des 8 pattes changent ; carte bleue, dalle noire.                                                               | ✅                                                                                                                                                                                                                                                                         |
| B2.9  | Ouvrir `kompix_editor\components\ili9341.kompix` (gestes en tête de B2). | Carte rouge, 9 broches.                                                                                                                   | ✅                                                                                                                                                                                                                                                                         |
| B2.10 | Ouvrir `kompix_editor\components\dht22.kompix`, `kompix_editor\components\dht11.kompix` (gestes en tête de B2). | Boîtier blanc / bleu, 4 broches.                                                                                                          | ❌ On le refera pluis tard                                                                                                                                                                                                                                                |
| B2.11 | Ouvrir `kompix_editor\components\pir.kompix` (gestes en tête de B2). | Dôme de Fresnel en 6 disques.                                                                                                             | ❌ On le refera pluis tard                                                                                                                                                                                                                                                |
| B2.12 | Ouvrir `kompix_editor\components\flame.kompix`, `kompix_editor\components\gas-sensor.kompix`, `kompix_editor\components\sound.kompix`, `kompix_editor\components\photoresistor.kompix` (gestes en tête de B2). | `sensitivity` 0-100, défaut 50.                                                                                                           | ❌ On le refera pluis tard                                                                                                                                                                                                                                                |
| B2.13 | Ouvrir `kompix_editor\components\ntc-temp.kompix`, `kompix_editor\components\heartbeat.kompix`, `kompix_editor\components\tilt.kompix` (gestes en tête de B2). | Aucune propriété.                                                                                                                         | ❌ On le refera pluis tard                                                                                                                                                                                                                                                |
| B2.14 | Ouvrir `kompix_editor\components\relais.kompix` (gestes en tête de B2). | `voltage` 3/5/6/9/12/24 V inscrite sur le dessin 2D (pas sur le volume).                                                                  | ❌ On le refera pluis tard |
| B2.15 | Ouvrir `kompix_editor\components\pca9685.kompix` (gestes en tête de B2). | Cases `ad0`…`ad5` (cochées par défaut = 0x7F), 54 pattes ; volume simplifié.                                                              | ❌ On le refera pluis tard                                                                                                                                                                                                                                                |
| B2.16 | Question : cotes et simplifications des composants 3D. | Cotes et simplifications à valider : points 58-163 du `todo.md` de Kompix Editor.                                                         | On referra les composants pas beau plus tard                                                                                                                                                                                                                               |

## B3. Fabrication (On passe ça en dernier)

Les trois commandes agissent sur le dernier fichier ouvert dans la visionneuse (sinon : « Open a .kompix or .model3d.json file in the Kompix viewer first. »).

| # | Faire | Attendu | Résultat |
|---|---|---|---|
| B3.1 | `kompix_editor\components\meca\chassis-2-roues.kompix` ouvert, palette « Kompix: Exporter la pièce pour la découpe laser (SVG/DXF) », choisir `.svg`. | Liste « Pièce à découper », puis dialogue, puis « Exported: <chemin> ». Dans Inkscape ou LightBurn : 120 × 160 mm réels, contour + trous, trait rouge `#ff0000` de 0,1 mm, sans remplissage. | ⬜ |
| B3.2 | Même chose en `.dxf`, ouvrir dans LibreCAD. | Unités mm, pas de miroir. | ⬜ |
| B3.3 | Export laser sur un paquet maillé seul (ex. `led-ring`). | « Aucune pièce extrudée à découper : une pièce maillée n'a pas de contour à exporter. » | ⬜ |
| B3.4 | « Kompix: Exporter en STL pour l'impression 3D », « Ensemble entier » puis une pièce, sur le châssis puis sur `kompix_editor\packages\kompix-core\test\fixtures\araignee.model3d.json`. | Dans Bambu Studio : pièce posée à plat, bon sens, maillage fermé. Pièces maillées laissées de côté, le message le dit. | ⬜ |
| B3.5 | « Kompix: Importer une pièce OpenSCAD (.scad) » sans OpenSCAD installé (ou `KOMPIX_OPENSCAD` faux). | Message « OpenSCAD introuvable… » + bouton « Télécharger OpenSCAD ». | ⬜ |
| B3.6 | Même commande avec OpenSCAD et un `.scad` de `C:\- VS Code\3D paramétrique`. | « OpenSCAD : calcul de <nom>… », puis les questions de l'import de maillage ; la pièce porte le nom du fichier. | ⬜ |
| B3.7 | Convention de trait laser. | À valider (point 40). | ⬜ |

## B4. Import d'assemblage STEP

Fichier d'essai : `kompix_editor\packages\kompix-core\test\fixtures\robot-mini.step`. Il faut un `.projix` existant : en enregistrer un vide depuis Kablix (copie jetable).

| #    | Faire                                                                                                          | Attendu                                                                                                                                                                                                                                                             | Résultat                     |
| ---- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| B4.1 | Palette « Kompix: Importer un assemblage STEP… » (aucun fichier ouvert), choisir le `.step` puis le `.projix`. | Dialogues « Assemblage STEP à importer » puis « Importer dans ce projet ».                                                                                                                                                                                          | ✅                           |
| B4.2 | Premier usage.                                                                                                 | Modale « Importer un STEP demande OpenCascade (environ 7 Mo, téléchargé une seule fois depuis jsDelivr). Télécharger ? », progression annulable, puis « N pièces importées dans &lt;projet>.projix » (ou avertissement « — N problème(s), voir la sortie Kompix »). | ⬜ open cascade déjà installé |
| B4.3 | Refaire l'import dans le même projet.                                                                          | Modale « Ce projet a déjà un montage (N pièces). Le remplacer ? ». Aucun nouveau téléchargement.                                                                                                                                                                    | ✅                           |
| B4.4 | Vider le cache d'OpenCascade, puis refuser le téléchargement. (1) Fermer toutes les fenêtres VS Code qui ont déjà importé un STEP : OpenCascade reste chargé en mémoire tant que la fenêtre vit. (2) Explorateur Windows, coller dans la barre d'adresse `%APPDATA%\Code\User\globalStorage\electropol-fr.kompix-editor\occt` (même dossier pour la fenêtre F5 et l'extension installée). (3) Renommer le dossier `0.0.23` en `0.0.23-copie` : le cache est vide, rien n'est perdu ; le renommer de nouveau en `0.0.23` à la fin évite de retélécharger 7 Mo. (4) Noter la taille et la date du `.projix` d'essai. (5) Rouvrir VS Code, refaire B4.1 ; à la modale « Importer un STEP demande OpenCascade… Télécharger ? », cliquer « Annuler ». Même manœuvre (étapes 1 à 3) pour faire B4.2 et B4.5. | Aucun message d'erreur, aucune progression de téléchargement ; le `.projix` garde sa taille et sa date. Relancer l'import → la modale revient (le refus n'est pas retenu). | ⬜ réécrite v2026.10.0.112 (Kompix Editor), à refaire — ton constat : ❓ je ne sais pas quoi faire |
| B4.5 | Couper le réseau, cache vidé, importer.                                                                        | « Impossible de télécharger OpenCascade depuis &lt;adresse> (hors ligne ou réseau bloqué)… »                                                                                                                                                                        | ⬜ Cf B4.2                    |
| B4.6 | Clic droit sur un `.step` dans l'explorateur.                                                                  | Entrée d'import STEP dans le menu.                                                                                                                                                                                                                                  | ✅                           |
| B4.7 | Ouvrir le `.projix` comme un zip.                                                                              | `system.json`, `system/meshes/*.stl` ; ids `servo-s1`, `aimant-a1`, `hall-u3`… ; autres entrées inchangées.                                                                                                                                                         | ✅                           |
| B4.8 | Textes du dialogue.                                                                                            | Quelques chaînes peuvent rester en anglais (« Kablix project receiving the assembly », « … is not a readable Kablix project ») : à signaler.                                                                                                                        | ✅                           |

## B5. Chaîne complète Kompix Editor → Kablix

| #    | Faire                                                                                                                 | Attendu                                                                                                                                  | Résultat                                                    |
| ---- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| B5.1 | Ouvrir dans Kablix le `.projix` de B4 (schéma avec servo `S1`, aimant `A1`, Hall `U3` déjà posés, ou un schéma vide). | Avec les repères présents : vue 3D comme A7. Schéma vide : avertissement « composants absents du schéma : S1, A1, U3 » et pièces rouges. | ⬜ corrigé v458, à revérifier : l'onglet Kablix resté ouvert sur le `.projix` pendant l'import gardait l'ancien contenu (et Enregistrer effaçait le montage) ; il relit maintenant le fichier dès que Kompix Editor l'a réécrit, avec le message « … a été modifié en dehors de Kablix et vient d'être rechargé », puis le bouton 3D apparaît. Si l'onglet était fermé quand tu l'as rouvert, dis-le : ce serait un autre défaut — ton constat : ❌ Rein si ce n'est une carte arduino que j'ai posé dessus |

## B6. Ce qui n'a pas d'interface (tests automatiques seulement)

Solveur cinématique dans Kompix Editor (pas d'animation dans la visionneuse : point 30, sur demande), contrôle des rôles (seule trace : « Rôle : servo de Act1 » sous le nom d'une pièce d'ensemble dans l'inspecteur), lecture et écriture de `system.json` hors import STEP. Rien à dérouler à la main.

## B7. Cartes Arduino Uno, Mega et Pico en 3D (v2026.10.0.87, Béta)

Cartes sommaires, à retoucher par toi : aucun modèle 3D de licence libre utilisable (STEP officiels sans licence de redistribution). Circuit et trous aux cotes officielles.

| #    | Faire                                                                        | Attendu                                                                                          | Résultat                                                                                                                                                                                                                                         |
| ---- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| B7.1 | Ouvrir un `.model3d.json`, panneau Bibliothèque.                             | Groupe « Cartes » entre Mécanique et Électronique : trois cartes avec vignette et pastille Béta. | ⬜ corrigé v2026.10.0.109 (Kompix Editor), à revérifier : Ouvrir ne montre d'office que les `.model3d.json`, Nouveau et Enregistrer sous (Ctrl+Maj+S dans la visionneuse) complètent le suffixe — ton constat : ✅ mais packages\kompix-core\test\fixtures\araignee.model3d.json Araignée et patte . json s'ouvrent mais ausun des autres de ce dossier. Il faurt le model3D devant json. Il lfaut le proposer par défuat à l'enregistrement et enregistrer sous <br>→ réponse (18/12) : les autres fichiers de `packages\kompix-core\test\fixtures\` ne sont pas des volumes 3D (`led-chain-kablix.json`, `pixel-style-kablix.json` = relevés de couleurs des LED, `montage.ref.json` = positions attendues pour un test) : normal qu'ils ne s'ouvrent pas. Suffixe proposé à l'enregistrement : fait en v2026.10.0.122 (K22). |
| B7.2 | Double-clic sur Uno, Mega, Pico.                                             | Cartes insérées, circuit et trous visibles.                                                      | ⬜ corrigé v2026.10.0.110 (Kompix Editor), à revérifier : boutons « Supprimer la pièce » et « Supprimer l'axe » en texte et cadre rouges du thème VS Code, fond rouge sombre au survol, en thème clair et sombre — ton constat : Supprimer le composant pas toujours visible mettre une couleur du theme vscode |
| B7.3 | Liste des axes d'une carte.                                                  | `fixation-1…`, `usb` (vers −X), `dessous`, portés par la carte.                                  | ❌ Quand je supprime une carte les axe et sphères restent <br>→ noté (18/12), todo priorité 2.2 → corrigé en v2026.10.0.128, essai en K28. |
| B7.4 | Coaxial `fixation-1` sur un trou de la plaque du châssis, puis `fixation-2`. | Trous concordants.                                                                               | ✅                                                                                                                                                                                                                                               |
| B7.5 | Poser la carte à plat sur la plaque (« plan sur plan » = face contre face). Dans le `.model3d.json` de B7.4 (carte et châssis insérés) : clic sur la carte, flèche Z de l'outil « Déplacer » → la monter de 10 mm au-dessus de la plaque. Bouton « Contraindre » de la barre. Premier clic = pièce qui bouge : la face du DESSOUS de la carte (tourner la vue par en dessous ; bulle « face »). Second clic = pièce fixe : la face du DESSUS de la plaque du châssis. Dans le panneau d'étapes en bas de la vue : type « Face sur face », Décalage 0, « Appliquer ». | La carte redescend et se pose à plat sur la plaque : dessous de la carte collé au dessus de la plaque, sans pénétration (case « Collisions » : aucune paire carte / plaque), trous toujours concordants si B7.4 a été fait juste avant. Décalage 5 au lieu de 0 → carte à 5 mm au-dessus (entretoises). Ctrl+Z défait. | ⬜ réécrite v2026.10.0.112 (Kompix Editor), à refaire — ton constat : ❓ pas compris |
| B7.6 | Juger l'allure des trois cartes.                                             | À retoucher par toi (blocs USB, jack, puces, connecteurs).                                       | ✅ |

---

# K. Kompix Editor — validation complète de l'éditeur (ex-`Tests.md`)

Ancienne recette `kompix_editor\Tests.md`, reprise telle quelle le 06/12/2026 : ses sections 0 à 10 deviennent K0 à K10, une étape se cite « K3.13 » (section K3, étape 13). Chemins donnés depuis la racine de leur dépôt (`kompix_editor\…` = `C:\- VS Code\Extensions\Kablix\kompix_editor`, `Kablix-mecatronique\…` = `C:\- VS Code\Extensions\Kablix-mecatronique`) ; commandes à lancer depuis `kompix_editor`.

Recette à la main de toute l'extension, à dérouler avant de déclarer Kompix Editor validé. Cocher ✅ ce qui passe, noter ❌ et une ligne de constat sinon. Raccourcis de saisie, remplacés par l'icône à la relecture : `OK` → ✅, `NOK` → ❌, `??` → ❓ (pas compris), `NN` → ⬜ (pas fait). Version testée : noter le `buildNumber` de `package.json`.

<!-- #region ✅ K0. Préparation : traité -->

## K0. Préparation

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Dans `kompix_editor/` : `npm install` puis `npm run typecheck` | Aucune erreur. | ✅ |
| 2 | Dans `kompix_editor/` : `npm run build` | Sans erreur. | ✅ |
| 3 | Dans `kompix_editor/` : `npm test` | Kompix-core et éditeur tout verts (71 + 34 au 28/10/2026). | ✅ |
| 4 | Dans `kompix_editor/` : `npm run bench` | « banc visionneuse : tout est vert » (Chrome requis). | ✅ |
| 5 | VS Code en français. Ouvrir le dossier `kompix_editor`, F5 (« Kompix Editor ») | Une fenêtre de test s'ouvre sur `kompix_editor\components\`. | ✅ |
| 6 | Copier `kompix_editor\packages\kompix-core\test\fixtures\araignee.model3d.json` dans un dossier jetable (jamais modifier la fixture) et préparer un `.stl`, un `.3mf` (Bambu Studio. | Fichier > Exporter) et un `.step` du commerce (servo, vis…). | ✅ |

<!-- #endregion -->

<!-- #region ✅ K1. Ouverture des fichiers : traité -->

## K1. Ouverture des fichiers

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | **Dans l'explorateur de VS Code**, simple clic sur `kompix_editor\components\araignee.kompix` | S'ouvre dans Kompix Editor (pas en binaire), titre et liste « Pièces » remplis, volume 3D affiché. | ✅ |
| 2 | Dans l'explorateur de VS Code, simple clic sur `kompix_editor\components\patte.kompix`. | S'ouvre dans Kompix Editor, comme l'araignée. | ✅ |
| 3 | Dans l'explorateur de VS Code, simple clic sur `kompix_editor\components\led-strip.kompix` (le ruban de LED, composant à forme calculée) | Trois choses à voir dans l'onglet : (a) à droite, un panneau « Propriétés » avec « Nombre de LED » et « Protocole » ; (b) un panneau « Dessin » qui montre le ruban enroulé en spirale, avec ses pattes au bout ; (c) au centre, le volume 3D du ruban (la même spirale, en relief, LED comprises). Le détail des propriétés se vérifie en section 7 ; ici, seulement : le fichier s'ouvre et les trois zones sont remplies. | ✅ |
| 4 | **Dans l'explorateur de VS Code**, simple clic sur `araignee.model3d.json` (copie jetable de K0.6) | S'ouvre aussi dans Kompix Editor. | ✅ |
| 5 | Un paquet v1 de Kablix (`Kablix-mecatronique\kablix_components\ds18b20.kompix`, ouvert par Fichier > Ouvrir) | Message « Ce paquet n'a pas de volume 3D (format version 1). », aucune pièce, rien de cassé. | ✅ |
| 6 | Un fichier renommé en `.kompix` qui n'en est pas un | « Fichier illisible : … », pas de plantage. | ✅ |
| 7 | Parcourir boutons, infobulles et messages. | Tous les textes de l'interface sont en français. | ✅ |
| 8 | **Explorateur Windows**, avec l'extension INSTALLÉE (`.vsix`) : à la première ouverture d'un `.kompix`, VS Code propose « Associer les fichiers .kompix à VS Code… » | « Associer » (ou, plus tard : palette de commandes, « Kompix: Associer les fichiers .kompix à VS Code (Explorateur Windows) »). Puis, dans l'Explorateur Windows, double-clic sur `kompix_editor\components\araignee.kompix` → VS Code s'ouvre sur l'araignée dans Kompix Editor, sans la fenêtre « Choisir une application » ; les `.kompix` portent l'icône de Kompix Editor. Même mécanisme que les `.projix` de Kablix : écrit seulement dans le registre de l'utilisateur (HKCU), sans droits administrateur ; pour annuler : `powershell -ExecutionPolicy Bypass -File outils\associer-kompix-windows.ps1 -Remove` dans le dossier de l'extension installée (dans le dépôt : `kompix_editor\packages\kompix-editor\outils\associer-kompix-windows.ps1`). | ✅ |

<!-- #endregion -->

<!-- #region ✅ K2. Visionneuse 3D : traité -->

## K2. Visionneuse 3D

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Glisser gauche | La vue tourne ; molette → zoom ; glisser droit → déplacement. | ✅ |
| 2 | « Recadrer » | Tout le volume tient dans la vue. | ✅ |
| 3 | Case d'une pièce dans « Pièces » | La pièce disparaît / revient. | ✅ |
| 4 | « Isoler » sur une pièce | Elle seule reste ; recliqué → tout revient. | ✅ |
| 5 | « Tout afficher » | Toutes les pièces reviennent. | ✅ |
| 6 | Curseur « Éclaté » | Les pièces s'écartent du centre, valeur en mm affichée ; retour à 0 → montage normal. | ✅ |
| 7 | Cases « Axes » et « Grille » | Les pastilles d'articulation et la grille s'affichent / se cachent. La grille ✅. | ✅ |
| 8 | Clic sur une pièce dans la vue | Elle est surlignée et choisie dans la liste. | ✅ |
| 9 | Couleurs plausibles. | PMMA, alu, servo, carte, laiton, pile ; une couleur lue sur le dessin prime sur la matière. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K3. Éditeur de poses : traité -->

## K3. Éditeur de poses (`kompix_editor\components\araignee.kompix` ou `kompix_editor\components\patte.kompix`)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Pièce choisie | Inspecteur : nom, position (mm), rotation (°), épaisseur, miroir. | ✅ |
| 2 | Mode « Déplacer » : glisser la flèche X | La pièce bouge en X seulement, aimantée au « Pas de grille » ; Y et Z inchangés. | ✅ |
| 3 | Décocher « Aimanter » | Déplacement libre. | ✅ |
| 4 | Mode « Tourner » : glisser l'anneau Z | Rotation par pas de « Pas d'angle » (15° par défaut). | ✅ |
| 5 | Pièce déjà tournée | Poignées alignées sur la pièce (pas sur le monde). | ✅ |
| 6 | Saisie directe position / rotation / épaisseur dans l'inspecteur | Appliquée tout de suite. | ✅ |
| 7 | Miroir x / y / z | La pièce est posée deux fois, la copie en reflet. | ✅ |
| 8 | Éclaté > 0 | Poignées cachées, message « Poignées cachées en vue éclatée. ». | ✅ |
| 9 | Ctrl+Z / Ctrl+Y | Annule / rétablit chaque geste ; libellé « Déplacer la pièce », « Tourner la pièce »… dans Édition. | ✅ |
| 10 | Onglet marqué modifié (●) après un geste ; Ctrl+S | Enregistré, ● disparaît. | ✅ |
| 11 | Fermer, rouvrir | La pose enregistrée est bien là. | ✅ |
| 12 | Modifier sans enregistrer, « Rétablir le fichier » (Fichier > Rétablir) | Retour à l'enregistré. | ✅ |
| 13 | **Avec l'extension INSTALLÉE (**`.vsix`**), pas dans la fenêtre de test F5** — VS Code ne garde aucune sauvegarde de secours pour une fenêtre de développement d'extension : modifier sans enregistrer, fermer VS Code entier (croix de la dernière fenêtre), rouvrir | La sauvegarde de secours restitue les modifications et l'onglet est marqué modifié (●). | ✅ |
| 14 | Le même fichier ouvert dans deux onglets (Diviser) | Un geste dans l'un se voit dans l'autre, la sélection n'est pas perdue. | ✅ |

<!-- #endregion -->

## K4. Assemblage (pastilles et contraintes)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Clic sur une bille d'axe | Inspecteur de pastille : nom, position, direction, « Emboîter sur ». | ✅ |
| 2 | Glisser la flèche X de la pastille | Elle bouge, aimantée. | ✅ |
| 3 | Renommer une pastille ; nom vide ou déjà pris | Refusé. | ✅ |
| 4 | « Emboîter sur » une autre pastille | Le sous-ensemble se monte dessus (un bras par socle). | ✅ |
| 5 | Contrainte : choisir une « Cible », « Plaquer » | La pièce vient au contact ; « Écart (mm) » respecté. Puis choisir une autre cible → « Plaquer » l'y emmène ; revenir à la première ou à « — » (aucune cible, boutons grisés) reste possible. | ✅ |
| 6 | « Coaxial » | Les axes des deux pièces sont alignés. | ✅ |
| 7 | Poser une contrainte, puis Ctrl+Z. | La contrainte est annulée. | ✅ |
| 8 | Case « Collisions » | Nombre affiché, pièces en collision teintées ; deux pièces plaquées → aucune collision. **Les 22 collisions de l'araignée sont réelles : défaut du modèle, pas de l'outil.** Le calcul des collisions TIENT COMPTE des rotations ; seule la « Vue Kablix » (§ K5.4) les ignore — les deux n'ont rien à voir, ma phrase précédente prêtait à confusion. Détail (survol du nombre de collisions = liste des paires) : 8 × fémur ↔ servo du tibia, enfoncé de 1,5 mm (= la moitié d'une plaque de 3 mm : le servo est posé au milieu de la plaque au lieu de sa face) ; 4 × tibia ↔ servo, 0,1 mm (arrondi, sans gravité) ; 9 entre pattes voisines (fémur n° 1 ↔ fémur n° 3 : jusqu'à 3 mm, pièces superposées ; fémur n° 0 ↔ n° 2 : 2,5 mm) ; 1 × supports du corps ↔ fémur n° 1, 0,6 mm. À corriger dans le dessin ou les poses de l'araignée. | ✅ |
| 9 | Liaisons (v2026.10.0.77), sur `kompix_editor\components\araignee.kompix` : toutes ses pastilles sont orientées, donc des pivots | Dans la liste, chaque pastille a un rond bleu à point blanc ; dans la vue, une bille bleue et UN pointillé bleu le long de l'axe de rotation, plus de pointillés X/Y/Z. | ✅ |
| 10 | Choisir une pastille, « Liaison » = « Rotule » | Sphère rouge plus grosse, trois pointillés X/Y/Z, rond rouge dans la liste. « Linéaire rectiligne » → bille et pointillé verts, trait vert épais dans la liste. « Pivot glissant », « Hélicoïdale » → comme un pivot. Ctrl+Z revient au type d'avant. | ✅ |
| 11 | Survol d'une ligne de pastille dans la liste | Bulle du type de liaison. | ✅ |
| 12 | Pivot choisi, « Cible » = un autre pivot, « Aligner les axes » | La pastille vient sur l'axe de rotation de la cible (même droite, sa hauteur le long de l'axe gardée). Sans cible : bouton grisé. Ctrl+Z annule. | ✅ |
| 13 | Deux pastilles passées en rotule : sur l'une, « Cible » = l'autre, bouton « Superposer » | Même point. Idem avec deux linéaires rectilignes → même point, même direction. La liste « Cible » ne propose que les liaisons de la même famille. | ⬜ |
| 14 | Décocher la case d'une pièce | Ses liaisons disparaissent de la vue, leurs cases se décochent. Cocher la case d'une de ces liaisons → elle revient, la pièce reste cachée. Cliquer la case ne choisit pas la pastille. « Tout afficher » ou « Isoler » → les liaisons suivent de nouveau leurs pièces. | ✅ |

<!-- #region ✅ K5. Vue Kablix : traité -->

## K5. Vue Kablix

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | « Vue Kablix » | Dessin plat isométrique à la place du volume, comme dans Kablix. | ✅ |
| 2 | Curseur « Lacet (°) » | Le dessin tourne. | ✅ |
| 3 | Pièce cachée dans la liste | Absente du dessin. | ✅ |
| 4 | Pièce tournée | Avertissement « … pièce(s) tournée(s) : Kablix les montre sans rotation. ». | ✅ |
| 5 | Pièce maillée | Avertissement « … pièce(s) maillée(s) : absente(s) dans Kablix. ». | ✅ |
| 6 | Recliqué | Retour au volume 3D. | ✅ |

<!-- #endregion -->

## K6. Import de maillages

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | « Importer un maillage… » | Sélecteur limité à **stl / 3mf / step / stp**. Même chose en **lâchant le fichier sur la vue en tenant Maj** depuis l'Explorateur de Windows (sans Maj, VS Code ouvre le fichier lui-même) : cadre en pointillés « Lâchez un fichier STL, 3MF ou STEP. », puis les mêmes questions. Un autre format lâché → « Fichier non pris en charge… ». Depuis l'Explorateur de VS Code : **clic droit sur le fichier → « Importer dans l'éditeur Kompix ouvert »** (entrée présente seulement quand un éditeur Kompix est actif). Les couleurs du fichier passent dans le STL rangé : STEP (couleur de chaque face), 3MF (matériaux, couleurs, filaments de Bambu Studio) ; un fichier sans couleur reste gris. | ✅ |
| 2 | STL : questions unité (mm proposé « habituel »), axe vertical (Z), « Pleine » ou « Décor », ensemble si plusieurs | Pièce ajoutée, choisie, à la bonne taille. | ✅ |
| 3 | 3MF (Bambu Studio) : seule question l'axe vertical (Z proposé), puis « Pleine »/« Décor » | Pièce à la bonne taille (le 3MF porte son unité), tous les objets du plateau réunis en une pièce. | ✅ |
| 4 | Inspecteur d'une pièce maillée. | Nombre de triangles, échelle et axe vertical réglables, épaisseur grisée, case « Décor (sans collision) ». | ✅ |
| 5 | Pièce pleine qui chevauche une plaque | Collision ; même pièce en décor → aucune. **« Habillage » renommé « Décor (sans collision) » en v2026.10.0.74** : la pièce se voit dans la vue, mais le calcul des collisions l'ignore. Pour les détails qui chevauchent forcément une autre pièce sans être une faute : têtes de vis, câbles, étiquettes, détails fins d'un modèle du commerce. | ✅ |
| 6 | Fichier abîmé | « Maillage illisible : … », rien n'est ajouté. | ✅ |
| 7 | STEP. | Première fois, accord pour télécharger OpenCascade (comme l'import d'assemblage STEP) ; « Lecture de … » ; pièce en mm, axe Z proposé, une seule pièce maillée (toutes les formes du fichier réunies). | ✅ |
| 8 | Ctrl+S puis réouverture | La pièce maillée est toujours là (fichier rangé dans le paquet). | ✅ |
| 9 | Même import dans le `.model3d.json` jetable | Le maillage est écrit à côté du JSON à l'enregistrement. | ✅ |
| 10 | Annuler l'import (Ctrl+Z) avant d'enregistrer | La pièce et son fichier disparaissent. | ✅ |
| 11 | Supprimer une pièce (maillée ou non) : la choisir, bouton « Supprimer la pièce » en bas de l'inspecteur, ou touche Suppr dans la vue | Elle disparaît, l'onglet est marqué modifié ; Ctrl+Z la rend. Pièce maillée supprimée puis Ctrl+S → son fichier quitte le paquet. | ✅ |
| 12 | Même suppression dans le `.model3d.json` jetable, puis Ctrl+S | Le fichier du maillage voisin part à la corbeille, et le dossier `meshes/` aussi s'il est vide. Ctrl+Z puis Ctrl+S → le fichier est réécrit. | ✅ |
| 13 | **v2026.10.0.79 — un seul bouton « Importer… »** (remplace « Importer un maillage… »). | Le sélecteur propose **stl / 3mf / step / stp / scad** (filtre « Fichiers 3D »). Info-bulle : sans question, mm, Z en haut, pièce pleine. **Aucune question** à l'import, ni par le bouton, ni par Maj-glisser, ni par le clic droit « Importer dans l'éditeur Kompix ouvert » (qui apparaît aussi sur un `.scad`) : la pièce arrive en mm, Z en haut, « Pleine », dans l'ensemble affiché. Les questions des points 2, 3 et 7 n'existent plus. | ❌ Il faut que le clic sur le step puis importer, importe dans l'onglet qui a le focus au lie de demander de choisir un fichier <br>→ noté (18/12), todo priorité 2.2, → corrigé en v2026.10.0.129, essai en K29. |
| 14 | `kompix_editor\components\imports\engrenage\engrenage.scad` par « Importer… » : OpenSCAD le rend (« OpenSCAD : rendu de … ») | Pièce d'environ 22 × 22 × 5 mm. OpenSCAD absent : message avec le bouton « Télécharger OpenSCAD », rien d'ajouté. Même résultat en lâchant le `.scad` avec Maj depuis l'Explorateur de Windows. | ✅ On ne peut changer que l'épaisseur et pas le nb de dents ou le module ? |
| 15 | Assemblage STEP de plusieurs pièces (ex. `kompix_editor\packages\kompix-core\test\fixtures\robot-mini.step`) : **une pièce par pièce du STEP**, chacune avec son nom, sa couleur et sa place ; un seul Ctrl+Z retire tout l'import. `kompix_editor\components\imports\0-Réserve\servo\Servo-sg90.step` et `kompix_editor\components\imports\lcd\WC1602A.step` (un seul solide chacun) | Une pièce chacun. Avertissement si des formes du fichier sont écartées (« … pièce(s) importée(s) de … »). | ⬜ |
| 16 | Propriétés d'une pièce importée. | Nouvelle liste **Unité** (mm, cm, m, in, autre) liée à l'**Échelle** (cm → échelle 10, la pièce grandit ; échelle tapée à la main hors liste → « autre »), **Axe vertical**, case **Décor (sans collision)** ; chaque changement s'annule par Ctrl+Z. | ⬜ |
| 17 | Changer unité, axe et Décor, Ctrl+S, fermer puis rouvrir (`.kompix` et `.model3d.json` jetable) | Les trois réglages sont retrouvés. | ⬜ |
| 18 | **v2026.10.0.80 — STEP découpé par couleur**, fichiers de `kompix_editor\components\imports\` : « Importer… » `kompix_editor\components\imports\led-ring\1463 16x NeoPixel Ring.step` | 1 pièce gris clair ; `kompix_editor\components\imports\hcsr04\HC-SR04_couleurs.step` → 13 pièces, carte bleue, transducteurs gris clair ; `kompix_editor\components\imports\0-Réserve\moteur-dc\3777 TT Motor.step` → 5 pièces, carter jaune vif. Ctrl+Z retire tout l'import d'un coup. | ⬜ |
| 19 | **v2026.10.0.81 — maillages en GLB compressé** : « Importer… » `kompix_editor\components\imports\meshes\608zz_ball_bearing.stl` | Pièce `.glb` sous `meshes/`, alésage lisse. « Importer… » un `.glb` de plusieurs pièces → une pièce par nœud, noms et couleurs gardés ; Ctrl+Z retire tout. Commande « Convertir les maillages en GLB » sur un composant à STL → message des tailles ; Ctrl+Z rend les STL ; enregistrer puis rouvrir. « Exporter en STL » de l'ensemble avec une pièce importée → la pièce est dans le STL, à sa place. | ⬜ |
| 20 | **v2026.10.0.82 — STEP d'origine gardé dans le paquet** : « Importer… » `kompix_editor\components\imports\roulement\608ZZ_Ball_Bearing.step` puis enregistrer | Le `.kompix` (ouvert comme un zip) contient `sources/608zz-ball-bearing.stpZ`, qui s'ouvre dans FreeCAD. Ctrl+Z de l'import avant enregistrement → la source part avec les pièces. Commande « Refaire le maillage depuis le STEP… », finesse « Très fin » → message des tailles, alésage plus lisse ; Ctrl+Z rend l'ancien maillage. « Importer… » un `.scad` → `sources/<nom>.scad` dans le paquet. Ouvrir le composant dans Kablix → aucun changement. | ⬜ |

<!-- #region ✅ K7. Propriétés et dessin calculé : traité -->

## K7. Propriétés et dessin calculé (`kompix_editor\components\led-strip.kompix`)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Panneau « Propriétés ». | « Nombre de LED » (champ numérique), « Protocole » (liste : WS2811, WS2812(B) / SK6812, APA102, WS2801) ; « Ordre des couleurs » absent. | ✅ |
| 2 | Protocole WS2801 | « Ordre des couleurs » apparaît tout de suite, choix RVB / BRV / VRB. | ✅ |
| 3 | Nombre de LED 2,7 | Ramené à 3 ; 0 → ramené à 1. | ✅ |
| 4 | Nombre de LED 60 | La spirale grandit dans « Dessin », le volume suit, la légende donne la taille en px et « 3 patte(s) ». | ✅ |
| 5 | Protocole APA102 | 4 pattes GND, 5V, DI, CI ; GND marquée ancre (en bleu). | ✅ |
| 6 | Passer de 1 à 300 LED | La connectique se recentre sur la spirale ; l'ancre GND est la patte que Kablix gardera fixe. | ✅ |
| 7 | Ligne « Simulation ». | « led-chain — WS2812 · 10 LED · GRB · DIN », suit protocole, nombre et ordre. | ✅ |
| 8 | Volume calculé en lecture seule. | Pas de poignées, inspecteur grisé. | ✅ |
| 9 | Changer une propriété, Ctrl+Z ; la changer de nouveau, Ctrl+S, fermer, rouvrir. | Ctrl+Z annule le changement ; rouvert, la valeur enregistrée est gardée. | ✅ |
| 10 | Comparer à Kablix : le ruban de Kompix Editor doit être dessiné comme celui de Kablix. Dans Kablix, ouvrir `Kablix-mecatronique\testkablix\led-strip-pico.projix` (ruban de 30 LED, protocole WS2812). Dans Kompix Editor, sur `kompix_editor\components\led-strip.kompix` : « Nombre de LED » = 30, « Protocole » = WS2812(B) / SK6812. Comparer côte à côte le ruban de Kablix et le panneau « Dessin » : même spirale (même nombre de tours, LED 0 à l'extérieur), mêmes 3 pattes dans le même ordre (GND, 5V, DIN), au même endroit au bout du ruban. Refaire avec `Kablix-mecatronique\testkablix\led-strip-apa102-pico.projix` et le protocole APA102 | 4 pattes GND, 5V, DI, CI. | ✅ |
| 11 | Taper un nombre dans « Nombre de LED » puis Entrée | La valeur est prise, le curseur reste dans le champ, rien d'autre ne bouge. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K8. Essai des LED : traité -->

## K8. Essai des LED

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | « Essai des LED » | Toutes les LED du dessin s'allument en arc-en-ciel, LED 0 (extérieur) rouge, avec le halo de Kablix. | ✅ |
| 2 | « Essai des LED » enfoncé, regarder le volume 3D. | Les LED du volume brillent de la même couleur que le dessin. | ✅ |
| 3 | Bouton enfoncé, changer protocole ou nombre | L'arc-en-ciel suit. | ✅ |
| 4 | Bouton relâché | Tout s'éteint (LED blanches). | ✅ |
| 5 | Paquet sans simulation (araignée) | Pas de bouton. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K9. Robustesse : traité -->

## K9. Robustesse

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Script de forme en panne : ouvrir `kompix_editor\recette\forme-en-panne.kompix` (fourni, fabriqué depuis `kompix_editor` par `node packages/kompix-core/scripts/build-recette.ts` : le ruban de LED avec une propriété de plus, « Panne »). Il s'ouvre normalement (spirale, volume). Dans « Propriétés », « Panne » = « Boucle sans fin » | En une seconde environ, le message « Erreur du script de forme : Script execution timed out… » ; VS Code reste réactif (menus, autres onglets) et les propriétés restent réglables. « Panne » = « Erreur » → « Erreur du script de forme : deliberate fault for the test plan ». « Panne » = « Aucune » (ou Ctrl+Z) → la spirale revient. | ✅ — constat d'avant la réécriture de v2026.10.0.69 : Pas compris |
| 2 | Volume invalide : ouvrir `kompix_editor\recette\volume-invalide.model3d.json` (fourni : JSON VALIDE, mais l'épaisseur de la pièce est un texte, `"ep": "trois"`) | « Volume 3D invalide : ep (thickness, mm) must be a number ≥ 0 (model3d.assemblies.recette.pieces[0].ep) », aucune pièce, rien de cassé. Un fichier au JSON lui-même cassé (guillemet ou virgule manquant) donne « Fichier illisible : … » : c'est le bon message pour ce cas-là (étape 1.6), pas celui-ci. | ✅ — constat d'avant la réécriture de v2026.10.0.69 (il venait d'un JSON invalide, message attendu pour ce cas) : Fichier illisible : Expected double-quoted property name in JSON at position 111 (line 6 column 17) |
| 3 | Gros ruban (300 LED) | Affichage fluide, essai des LED sans blocage. | ✅ |

<!-- #endregion -->

## K10. Validations réservées à Frank

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Juger la rotation d'une pièce en miroir (§ K3.7). | Ta validation. | ✅ |
| 2 | Les 22 collisions de l'araignée montée (§ K4.8). | Réelles, mais **abandonné** (Frank, 06/12/2026) : le modèle de l'araignée n'est pas corrigé. | ✅ |
| 3 | Sens d'« habillage » (§ K6.5). | Renommé « Décor (sans collision) ». | ✅ |
| 4 | Araignée et patte converties. | Sortie de Béta ? **NON** — restent Béta. | ✅ |
| 5 | Ruban de LED converti. | Sortie de Béta ? **NON** — reste Béta. | ✅ |
| 6 | Kompix Editor entièrement validé | Feu vert pour toucher à Kablix (points ⏳ 18 à 23 de [Kablix-mecatronique\todo.md](todo.md) (partie Kompix Editor)). | ⬜ |

## K11. Axes et points d'ancrage (v2026.10.0.83)

Sur une pièce extrudée (ex. `kompix_editor\components\meca\chassis-2-roues.kompix`), puis sur deux pièces d'un `.model3d.json` jetable.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Choisir une pièce, bouton « Ajouter un axe » de l'inspecteur, survoler la pièce | Repère jaune (point, direction, cercle ou segment) et bulle (« face », « cercle Ø 8 mm », « milieu d'arête »). | ⬜ |
| 2 | Créer un axe par un clic sur une face, puis par le bord d'un trou, puis par une arête (avec et sans Maj). Échap en cours de route. | Face : axe normal au centre de la zone. Trou : axe au centre, Ø affiché juste. Arête : au milieu ; avec Maj, au bout le plus proche. Échap quitte le mode sans rien créer. | ⬜ |
| 3 | Renommer un axe (`pose`), puis le supprimer. Ctrl+Z, Ctrl+Y. | Des suggestions de nom sont proposées. Ctrl+Z / Ctrl+Y défont et refont chaque geste. | ⬜ |
| 4 | Enregistrer, rouvrir | Axes présents, « Porté par … » affiché. Déplacer la pièce → l'axe suit. | ⬜ |
| 5 | Coaxial entre deux axes créés sur deux pièces | La pièce se place ; un seul Ctrl+Z annule. | ⬜ |

## K12. Bibliothèque de composants assemblables (v2026.10.0.85)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir un `.model3d.json` | Panneau Bibliothèque (Mécanique, Cartes, Électronique), vignettes, pastille Béta. | ⬜ |
| 2 | Taper « hcsr » dans la recherche | HC-SR04 seul. | ⬜ |
| 3 | Glisser le châssis dans la vue | Posé au sol sous la souris (au mm). Lâché hors de la vue ou Échap → rien. | ⬜ |
| 4 | Double-clic deux fois sur le moteur TT | `moteur-dc` à l'origine, puis `moteur-dc-2` décalé. | ⬜ |
| 5 | Choisir une roue | Partie Composant de l'inspecteur (type, version) ; changer le diamètre → la roue grandit, Ctrl+Z la remet. « Ouvrir le paquet » ouvre le `roue.kompix` de la bibliothèque. | ⬜ |
| 6 | Ctrl+Z après une insertion | La pièce disparaît en un pas. | ⬜ |
| 7 | Enregistrer, fermer, rouvrir | Identique. | ⬜ |
| 8 | Renommer le type du composant dans le fichier | Boîte grise et avertissement, rien de perdu. | ⬜ |
| 9 | Ajouter un dossier dans le réglage `kompixEditor.libraryFolders` | Groupe « Ma bibliothèque » en tête du panneau. | ⬜ |

## K13. Contraintes sur les arêtes et liaisons (v2026.10.0.86)

Insérer châssis, moteur TT et roue (K12). Mode « Contraindre » : premier clic = élément de la pièce qui bouge, second = élément de la pièce fixe ; panneau d'étapes en bas de la vue.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | « Contraindre », survoler un trou du moteur | Repère jaune et bulle ; clic, puis clic sur un trou de l'équerre → moteur plaqué, trous confondus. Même chose sur le second trou → rien ne bouge (déjà en place). | ⬜ |
| 2 | Face sur face avec un décalage de 2 | Écart de 2 mm. | ⬜ |
| 3 | Arête sur arête : milieux confondus ; avec Maj | Bouts confondus. Arête parallèle avec décalage, arête sur face : à essayer aussi. | ⬜ |
| 4 | Deux éléments de la même pièce | Refusé. Pièce tournée d'un angle qui n'est pas un quart de tour → « Tourner la pièce d'abord ». | ⬜ |
| 5 | Échap au milieu | Rien ne change. Ctrl+Z → tout revient. | ⬜ |
| 6 | Mode « Liaison » : axe `moyeu` de la roue, puis axe `arbre` du moteur, type Pivot | Roue posée sur l'arbre, ⛓ dans la liste. Types aussi proposés : glissière, pivot glissant, rotule, encastrement. Connu : la roue arrive au centre du moteur, à faire glisser le long de l'axe pour sortir du châssis. | ⬜ |
| 7 | Déplacer le moteur | La roue suit (le porteur entraîne ses pièces). | ⬜ |
| 8 | Enregistrer, rouvrir | Contraintes et liaison gardées. | ⬜ |

## K14. Arbre des pièces : suppression, ensembles, couleurs, démarrage (v2026.10.0.104 à .108)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Poser un moteur depuis la bibliothèque, puis une roue ; lier la roue à l'arbre (Contraindre › Liaison). Choisir le moteur, Suppr. | Ses billes, son trait d'axe et ses lignes `arbre`/`fixation-*` disparaissent de la vue et de l'arbre, l'icône ⛓ de la roue aussi. Ctrl+Z : tout revient d'un coup. Cacher une pièce, supprimer celle d'avant : la pièce cachée reste cachée, aucune autre ne l'est — corrigé v2026.10.0.104, à vérifier. | ⬜ |
| 2 | Ouvrir un `.model3d.json` à deux ensembles. Double-cliquer sur le titre d'un ensemble. | Un champ s'ouvre ; taper un nom déjà pris puis Entrée : refus dans la ligne ; Échap : rien ne change ; taper un nouveau nom puis Entrée : l'ensemble est renommé, à la même place ; Ctrl+Z rend l'ancien nom. Cliquer sur le titre, Suppr : confirmation dans la ligne ; Échap l'annule ; « Supprimer » retire l'ensemble, ses pièces et ses liaisons ; Ctrl+Z le rend. Avec un seul ensemble, ✕ est grisé. Supprimer toutes les pièces d'un ensemble : le titre reste, marqué « (vide) » ; le choisir puis « Importer… » : la pièce y va — v2026.10.0.105, à vérifier. | ⬜ |
| 3 | Ouvrir un modèle avec liaisons (`kompix_editor\docs\exemples\araignee-assemblee.model3d.json`). | Dans l'arbre, les cases des pièces sont bleues, celles des liaisons orange, en thème clair comme en thème sombre — v2026.10.0.106, à vérifier. | ⬜ |
| 4 | Barre d'activité : icône cube de Kompix Editor | Vue « Démarrer » à trois boutons (Nouveau volume 3D, Ouvrir…, Importer un assemblage STEP…). « Nouveau volume 3D » : dialogue d'enregistrement ; nommer `robot` → fichier `robot.model3d.json`, ouvert avec un ensemble vide nommé `robot`. Un `.model3d.json` vide (0 octet, créé dans l'Explorateur) s'ouvre comme un volume neuf, sans erreur — v2026.10.0.108, à vérifier. | ⬜ |

## K15. Pièce fixe et inversion du sens (v2026.10.0.115, Kompix Editor)

Ouvrir `kompix_editor\docs\exemples\araignee-assemblee.model3d.json` (ou un assemblage fait en K13 : châssis, moteur TT, roue liée).

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Survoler une ligne de pièce dans l'arbre. | Une punaise 📌 grisée apparaît à droite. Sans pièce fixe, la première pièce porte une punaise estompée en permanence (pièce de base) ; sa bulle le dit. | ⬜ |
| 2 | Cliquer la punaise d'une autre pièce. | Elle devient pleine et reste visible, l'estompée de la première pièce disparaît. Choisir cette pièce : pas de poignées, message « Cette pièce est fixe : retirez sa punaise pour la déplacer. », case « Pièce fixe » cochée dans l'inspecteur. | ⬜ |
| 3 | Décocher la case « Pièce fixe ». | La pièce est libérée, les poignées reviennent. Ctrl+Z la refixe, Ctrl+Z encore la libère. Enregistrer, rouvrir : la pièce fixe est gardée. | ⬜ |
| 4 | Contraindre face sur face (face d'une pièce sur le dessus d'une autre). | Avant « Appliquer », appuyer sur F (ou cliquer ⇅ « Inverser ») : le bouton s'enfonce. Appliquer : les deux faces sont alignées du même côté, la pièce passe de l'autre côté du plan au lieu d'être posée dessus. Ligne ✓ dans « Contraintes ». | ⬜ |
| 5 | Même essai en arête sur arête, arête sur face, trou sur trou. Taper F dans le champ « Décalage ». Appuyer deux fois sur F. | Arête retournée ; pièce de l'autre côté de la face ; trous alignés au lieu de plaqués. F dans « Décalage » ne bascule rien. Un second appui sur F remet le sens normal. | ⬜ |
| 6 | Liaison. | Axe `moyeu` de la roue, puis axe `arbre` du moteur, type Pivot, F, Appliquer : la roue est montée retournée sur l'arbre. Type Rotule : bouton ⇅ grisé. | ⬜ |
| 7 | Déplacer la pièce porteuse, enregistrer et rouvrir. | La pièce inversée garde son sens (rien de neuf dans le fichier, le sens est relu de la contrainte rangée). | ⬜ |

## K16. Aperçu de la pose et type de contrainte (v2026.10.0.116, Kompix Editor)

Même assemblage qu'en K15 (châssis, moteur TT, roue avec axe `moyeu`, moteur avec axe `arbre`).

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Contraindre face sur face. | Dès la seconde face choisie, la pièce mobile se montre posée, avant « Appliquer ». Le titre du document ne passe pas à « modifié ». | ⬜ |
| 2 | Pendant l'aperçu. | Changer le type, saisir un décalage (3), appuyer sur F : la pièce suit à chaque fois. | ⬜ |
| 3 | Échap (ou « Annuler »). | La pièce revient à sa pose d'origine, rien dans l'historique. Refaire, puis « Appliquer » : pose gardée, un seul Ctrl+Z la défait. | ⬜ |
| 4 | Contrainte impossible : liaison qui ferait une boucle (axe de la pièce porteuse vers la pièce déjà portée). | Pas d'aperçu, raison écrite en rouge sous la consigne, « Appliquer » grisé. | ⬜ |
| 5 | Type d'office : face sur face | Face ; trou sur trou → Cercle ; arête sur arête → Arête ; arête sur face → Arête sur face. Liaison entre deux axes neufs → Pivot ; si l'un des axes porte déjà un type (glissière…), c'est lui qui est proposé ; axe sans direction → Rotule seule. | ⬜ |
| 6 | Section « Contraintes » : chaque ligne porte une liste du type. Liaison : choisir Glissière | La pièce rejoue, ligne ✓. Ctrl+Z → retour à Pivot. Contrainte face sur face : liste grisée (un seul type possible). Arête sur arête : Arête ↔ Parallèle. | ⬜ |
| 7 | Enregistrer, rouvrir. | Le type changé est gardé. | ⬜ |

## K17. Vue au lancement (v2026.10.0.117, Kompix Editor)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Créer un fichier neuf (vide) dans Kompix Editor. | La grille se voit tout de suite, sans « Recadrer ». | ⬜ |
| 2 | Poser un aimant depuis la bibliothèque (glisser ou double-clic). | Il apparaît cadré à l'écran, sans « Recadrer ». | ⬜ |
| 3 | Fermer VS Code avec l'éditeur ouvert sur un fichier vide en arrière-plan (autre onglet devant), rouvrir, cliquer sur l'onglet. | La grille se voit. | ⬜ |

## K18. Mouvements restants (v2026.10.0.118, Kompix Editor)

À quoi ça sert : une fois des pièces liées, l'éditeur dit ce qu'il reste à chaque pièce comme mouvements possibles (rotations, translations). Où : choisir une pièce ; le texte est dans l'inspecteur à droite, des flèches de couleur sont dessinées dans la vue 3D, et la pièce porte « (−) » dans l'arbre des pièces.

Montage de départ, commun à K18, K19 et K20 : ouvrir `kompix_editor\components\meca\essai-chassis.model3d.json` (châssis 2 roues, deux motoréducteurs TT, deux roues ; chaque roue tourne en pivot sur l'axe `roue-droite` ou `roue-gauche` du châssis). Punaiser le châssis (📌 au survol de sa ligne, K15). Fichier › « Enregistrer sous… » (Ctrl+Maj+S) : `essai-liaison.model3d.json`, à côté. Les trois sections travaillent sur cette copie, l'original reste intact.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Nouveau volume 3D (K14.4), double-clic sur « Châssis 2 roues » puis « Roue de robot » dans la Bibliothèque, sans rien lier. Choisir chaque pièce. | Ni marque « (−) » dans la liste, ni texte de mouvements dans l'inspecteur, ni flèche. | ⬜ |
| 2 | Dans `essai-liaison.model3d.json` (châssis punaisé, roue en pivot), choisir la roue `roue`. | Une flèche courbe magenta autour de l'axe de la roue ; l'inspecteur écrit « Libre : 1 rotation autour de … » ; la roue porte « (−) » dans la liste, le survol donne le même texte. | ⬜ |
| 3 | Châssis choisi. | « Pièce fixe : aucun mouvement. », pas de « (−) », pas de flèche. | ⬜ |
| 4 | Changer la liaison en glissière (liste de la section « Contraintes »). | Une flèche droite cyan le long de l'axe, « Libre : 1 translation selon … ». En encastrement : « Entièrement tenue : plus aucun mouvement. », la marque « (−) » disparaît. | ⬜ |
| 5 | Pièce sans aucun lien dans un assemblage lié. | « Libre : 3 translations (x, y, z), 3 rotations (x, y, z) », six flèches. | ⬜ |
| 6 | Face sur face entre deux pièces. | 2 flèches droites dans le plan, 1 flèche courbe autour de la normale. Ajouter un trou sur trou : il ne reste que la rotation. | ⬜ |
| 7 | Roue choisie : passer en vue éclatée, puis en vue Kablix, puis lancer « Contraindre » et faire Échap. | Les flèches disparaissent dans ces trois cas et reviennent après Échap. | ⬜ |

## K19. Butées des liaisons (v2026.10.0.119, Kompix Editor)

À quoi ça sert : limiter la course d'une liaison, comme une vraie pièce qui tape contre un arrêt (un bras de servo qui ne fait qu'un quart de tour, un tiroir qui ne sort pas plus loin). Où : section « Contraintes » de l'inspecteur, sur la ligne de la liaison ; champs « Min » et « Max ».

Ouvrir `essai-liaison.model3d.json` (montage de départ de K18 : châssis punaisé, roue `roue` en pivot sur le châssis). Choisir la roue `roue`.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ligne du pivot dans la section « Contraintes ». | Champ d'angle, puis deux champs vides « Min (°) » et « Max (°) ». Le survol dit « Butée : vide = pas de butée ». | ⬜ |
| 2 | Taper min 0 et max 90. Taper un angle de 150. | La roue s'arrête à 90, le champ affiche 90. Un angle de −30 s'arrête à 0. | ⬜ |
| 3 | Angle à 60, puis max à 45. | La roue revient à 45. | ⬜ |
| 4 | Min à 120 (plus grand que max). | Message « La butée min ne peut pas dépasser la butée max. », le champ revient à sa valeur. Min à 200 : message « Les butées d'un pivot doivent rester entre -180° et 180°. » | ⬜ |
| 5 | Vider le champ max. | Plus de butée haute, un angle de 150 passe. | ⬜ |
| 6 | Changer une butée, puis Ctrl+Z. | Le changement s'annule d'un seul Ctrl+Z. | ⬜ |
| 7 | Changer la liaison en pivot glissant. | Butées gardées (degrés). Puis en glissière : butées vidées, libellés « Min (mm) » / « Max (mm) », champ « Position (mm) » à 0. | ⬜ |
| 8 | Glissière, max 5 : position 12 | La roue s'arrête à 5 mm. Tirer la roue à la souris le long de l'axe : elle s'arrête aussi à la butée. | ⬜ |
| 9 | Enregistrer, fermer, rouvrir. | Butées relues dans Kompix Editor. Attention : Kablix ne relit pas encore les butées (priorité du 15/12, point 13 du `todo.md`) ; ne pas les chercher dans la simulation Kablix pour l'instant. | ⬜ |

## K20. Animer une liaison (v2026.10.0.120, Kompix Editor)

À quoi ça sert : voir bouger une liaison sans lancer de simulation, pour vérifier qu'elle tourne ou glisse dans le bon sens et dans les bonnes limites. Où : section « Contraintes » de l'inspecteur, sous la ligne de la liaison ; bouton ▶ et curseur. L'animation ne modifie pas le fichier ; seul le curseur relâché garde l'angle.

Ouvrir `essai-liaison.model3d.json` (montage de départ de K18), retirer les butées de K19 (champs Min et Max vides). Choisir la roue.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ligne du pivot dans la section « Contraintes ». | Une seconde ligne en dessous, avec un bouton ▶ et un curseur. Pas de barre de défilement horizontale dans le panneau. | ⬜ |
| 2 | Pivot sans butée. | ▶ fait faire à la roue un tour complet en 4 s, en continu. Le bouton devient ■, le curseur suit. | ⬜ |
| 3 | ■. | La roue revient à sa pose d'avant, le curseur aussi. Le fichier n'est pas marqué modifié, Ctrl+Z n'annule rien de l'animation. | ⬜ |
| 4 | Butées min 0 et max 90 (K19). | ▶ fait un aller-retour entre 0 et 90, en 4 s par aller-retour. | ⬜ |
| 5 | Une seule butée (max 90, min vide). | L'aller-retour va de −180 à 90. | ⬜ |
| 6 | Pièce portée par la roue (encastrement ou autre liaison sur le moyeu). | Elle suit le mouvement. | ⬜ |
| 7 | Glisser le curseur. | La roue suit pendant le glissement. Le relâcher : l'angle est gardé, le fichier est marqué modifié, un seul Ctrl+Z rend l'angle d'avant. | ⬜ |
| 8 | Glissière sans butée. | ▶ fait un aller-retour de ±50 mm autour de la position actuelle. Avec butées : entre les butées. | ⬜ |
| 9 | Pendant l'animation : passer sur un autre onglet ; puis retirer la liaison (✕) ; puis modifier le fichier à la main ; puis commencer une contrainte ; puis saisir une poignée. | Dans chaque cas, l'animation s'arrête et rend la pose. | ⬜ |
| 10 | Dans un pivot glissant. | Même bouton et même curseur, sur l'angle. | ⬜ |

## K21. Relais SANYOU SRD, en plus de l'OMRON (v2026.10.0.121, Kompix Editor)

Ouvrir `components/relais-srd.kompix` dans Kompix Editor, puis `components/relais.kompix` pour comparer. Le dessin 2D et les rallonges des broches ont été faits sans Frank. Attention : le relais SRD n'est pas encore dans Kablix (priorité du 15/12, point 4 du `todo.md`) ; d'ici là, seul ce tableau se teste, dans Kompix Editor.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | `relais.kompix` (OMRON). | Rien n'a changé, ni le dessin, ni le volume, ni les six pattes. | ⬜ |
| 2 | `relais-srd`. | Pastille « Béta », boîtier bleu marqué « SRD » et « 5VDC » dessous, cinq pattes B1 et B2 (bobine, à gauche en haut et en bas), Com (à gauche au milieu), NF et NO (à droite). Les centres des pastilles tombent sur la grille. | ⬜ |
| 3 | Propriété « tension de bobine » à 12. | L'inscription devient « 12VDC ». | ⬜ |
| 4 | Vue 3D. | Boîtier bleu du relais SRD, cinq broches sous le boîtier, chacune reliée à sa pastille par une rallonge au ras du support. Taille du boîtier proche du vrai (19 × 15,5 × 15,5 mm environ). | ⬜ |
| 5 | NF au nord et NO au sud. | À confirmer sur un vrai SRD (l'empreinte KiCad ne les nomme pas). | ⬜ |
| 6 | Description (EN et FR) et aide. | La licence CC-BY-SA 4.0 du modèle KiCad est citée. L'aide FR donne 0,36 W et un collage à 75 % de la tension. | ⬜ |
| 7 | Question : le dessin sommaire du SRD convient-il, ou le redessines-tu dans `Composants2D.svg` ? | Ta réponse. | ⬜ |

## K22. Ensemble tout seul, nom complété (v2026.10.0.122, Kompix Editor)

Points 3 et 9 de Frank (17/12/2026). Cause du point 3 : le dernier ensemble d'un volume était protégé exprès (un volume en exige au moins un), d'où le ✕ grisé. Désormais ✕ le **vide** : pièces, axes, liaisons et contraintes partent, le titre reste.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\SuppressionAssemblage.model3d.json`. Survoler le ✕ du titre « servo aimant » dans la liste des pièces. | ✕ actif (plus grisé). Bulle : « Vider le dernier ensemble : ses pièces, ses axes et ses liaisons partent, l'ensemble reste (touche Suppr). Ctrl+Z les rend. » | ⬜ |
| 2 | Cliquer ✕. | Dans la ligne : « Vider l'ensemble « servo aimant » (2 pièce(s)) ? Il reste, vide. », boutons Supprimer et Annuler. Rien n'a encore changé. | ⬜ |
| 3 | Cliquer Annuler, puis cliquer le nom « servo aimant » et appuyer sur Suppr. Cliquer Supprimer. | Annuler ferme la question sans rien changer. Suppr rouvre la même question. Supprimer : servo et aimant disparaissent de la vue et de la liste, les billes d'axes aussi ; le titre reste, « servo aimant (vide) », son ✕ grisé. | ⬜ |
| 4 | Ctrl+Z, puis Ctrl+Y, puis Ctrl+Z. | Ctrl+Z : servo, aimant, leurs axes et la contrainte reviennent, à leur place. Ctrl+Y : revidé. Ctrl+Z : rendu. Fermer ensuite sans enregistrer (le fichier est le vôtre). | ⬜ |
| 5 | Question : quand il ne reste qu'un ensemble, ✕ le vide en gardant son nom (choix le plus simple, fait sans vous). Le garder, ou préférer qu'il disparaisse entièrement (volume sans ensemble, le prochain import en recréerait un) ? | Votre réponse. | ⬜ |
| 6 | Palette (Ctrl+Maj+P) › « Kompix : Nouveau volume 3D (.model3d.json) » (ou le lien « Nouveau volume 3D » de la vue Kompix Editor, barre d'activité). Dans la boîte, taper `essai-nom` et valider. | Fichier `essai-nom.model3d.json` créé et ouvert dans Kompix Editor. | ⬜ |
| 7 | Recommencer en tapant `essai-nom.json`, puis `essai-nom.model3d`. | Les deux fois : même nom `essai-nom.model3d.json`, jamais `essai-nom.json.model3d.json` ni `.model3d.model3d.json`. Comme il existe déjà (étape 6), une question demande « essai-nom.model3d.json existe déjà. Voulez-vous le remplacer ? » : Annuler le laisse intact. | ⬜ |
| 8 | Recommencer en tapant `essai-nom.model3d.json`. | La boîte de Windows elle-même demande de remplacer (une seule question, pas deux). | ⬜ |
| 9 | Dans `essai-nom.model3d.json` ouvert, Ctrl+Maj+S, taper `copie` et valider ; puis refaire Ctrl+Maj+S en tapant de nouveau `copie`. | Première fois : `copie.model3d.json` créé et ouvert. Seconde fois : question avant de remplacer `copie.model3d.json`. | ⬜ |
| 10 | Ranger : `essai-nom.model3d.json` et `copie.model3d.json` créés pour l'essai. | Ils sont à vous : à déplacer ou supprimer à la main. | ⬜ |

## K23. Billes qui suivent, bulles des axes, symbole des mouvements, outil de pose (v2026.10.0.123, Kompix Editor)

Points 1, 10, 11 et 4 de Frank (17/12/2026). Fichier d'essai : `C:\- VS Code\Extensions\Kablix\kompix_editor\components\SuppressionAssemblage.model3d.json` (servo avec ses axes `horn`, `fixation-1`, `fixation-2`, aimant avec `pose`). Le fermer à la fin sans enregistrer.

Réponse au point 4 : l'outil qui apparaît au clic sur une pièce (l'aimant par exemple) est l'**outil de pose**. En mode « Déplacer », ses flèches rouge (X), verte (Y) et bleue (Z) font glisser la pièce selon un axe, et ses petits carrés colorés la font glisser dans un plan ; en mode « Tourner », ses anneaux la font tourner autour d'un axe. Au lâcher, la nouvelle pose est enregistrée dans le fichier (Ctrl+Z l'annule) ; une pièce tenue par ses contraintes, ou la vue éclatée, n'a pas d'outil.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir le fichier d'essai. Cliquer l'aimant dans la vue. Bouton « Déplacer » allumé (barre du haut). | L'outil de pose apparaît sur l'aimant : trois flèches (rouge, verte, bleue) et trois petits carrés. | ⬜ |
| 2 | Saisir la flèche rouge et glisser lentement, sans relâcher ; relâcher ; Ctrl+Z. | L'aimant glisse selon X pendant le geste ; relâché, il reste ; Ctrl+Z le remet en place. L'outil sert bien à poser la pièce à la main (réponse au point 4). | ⬜ |
| 3 | Cliquer le servo. Saisir sa flèche rouge et glisser lentement **sans relâcher**. | Pendant tout le geste, les billes bleues `horn`, `fixation-1`, `fixation-2` et leurs pointillés suivent le servo, sans attendre le lâcher. Si l'aimant est contraint au servo, il suit aussi, avec sa bille `pose`. | ⬜ |
| 4 | Relâcher, puis Ctrl+Z. | Billes et pointillés restent où ils étaient au lâcher, puis reviennent avec le servo. | ⬜ |
| 5 | Bouton « Tourner ». Saisir l'anneau rouge (rotation autour de X) du servo et tourner sans relâcher ; relâcher ; Ctrl+Z. | Billes et pointillés tournent avec le servo pendant le geste ; le pointillé de `horn` reste dans l'axe du palonnier. | ⬜ |
| 6 | Bouton « Déplacer ». Survoler la bille `horn`, sans cliquer, une seconde. | Bulle : « horn (Pivot) — servo ». | ⬜ |
| 7 | Survoler le pointillé de `fixation-1`, loin de sa bille. Puis survoler le vide. | Bulle : « fixation-1 (Pivot) — servo ». Sur le vide : pas de bulle. | ⬜ |
| 8 | Bouton « Contraindre ». Survoler le bord d'un trou du servo, puis une face de l'aimant. Échap. | Le repère jaune s'affiche ; la bulle nomme l'élément ET la pièce, par exemple « cercle Ø 3 mm — servo », « face — aimant » (recette B1.7f). | ⬜ |
| 9 | Cliquer une pièce encore libre dans un assemblage contraint (marque « (−) » dans la liste des pièces ; l'aimant si sa contrainte le laisse libre, sinon le servo). | Le symbole des mouvements (flèches cyan et magenta) n'est plus sur la pièce : il est dans un carré, juste sous le cube de rotation, en haut à droite. Les flèches de l'outil de pose restent visibles. | ⬜ |
| 10 | Molette : zoomer puis dézoomer. Cliquer une autre pièce libre, plus grosse. | Le symbole garde la même taille à l'écran, quels que soient le zoom et la pièce. Il tourne avec la vue quand on fait tourner la caméra. | ⬜ |
| 11 | Ctrl+K Ctrl+T : passer en thème clair, refaire 6 et 9 ; revenir au thème sombre. | Bulles et symbole lisibles dans les deux thèmes. | ⬜ |
| 12 | Question : symbole de 96 px sous le cube, dans un carré sans cadre (choix le plus simple, fait sans vous). Le garder, ou le préférer plus grand, encadré, ou ailleurs ? | Votre réponse. | ⬜ |

## K24. Arbre des pièces, bibliothèque et panneau repliables (v2026.10.0.124, Kompix Editor)

Points 2, 7 et 8 de Frank (17/12/2026). La liste des pièces devient un arbre : ensemble, puis ses pièces, puis sous chaque pièce ses axes et ses liens (contraintes et liaisons). Un lien relie deux pièces : il apparaît sous chacune, suivi du nom de l'autre. La section « Contraintes » n'existe plus. Le panneau de gauche (bibliothèque et pièces) se règle en largeur et se replie comme celui de Kablix ; tout cela est retenu à la réouverture. Fichier d'essai : `C:\- VS Code\Extensions\Kablix\kompix_editor\docs\exemples\araignee-assemblee.model3d.json` (robot araignée, 18 pièces, liaisons `pivot-1` à `pivot-8`). Le fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir le fichier d'essai. Regarder la liste des pièces à gauche. | Arbre en retrait : titre de l'ensemble `araignee` avec une flèche ▾, dessous les 18 pièces, chacune avec sa flèche. Plus de section « Contraintes » en bas. | ⬜ |
| 2 | Sous `femur-gh`, lire les lignes en retrait. Puis sous `servo-hanche-gh`. | Sous `femur-gh` : la ligne « pivot-1 ↔ servo-hanche-gh » avec son ✓. Sous `servo-hanche-gh` : la même liaison, « pivot-1 ↔ femur-gh ». Les axes de la pièce sont aussi rangés sous elle. | ⬜ |
| 3 | Survoler le ✓ de `pivot-1`. | Bulle avec l'état de la liaison (et l'explication du solveur si elle est ⚠). | ⬜ |
| 4 | Sous `femur-gh`, taper `30` dans le champ angle de `pivot-1`, Entrée. Regarder la même ligne sous `servo-hanche-gh`. Ctrl+Z. | La patte tourne ; la copie sous `servo-hanche-gh` affiche aussi 30. Ctrl+Z rend l'angle d'avant aux deux copies. | ⬜ |
| 5 | Sous `femur-gh`, cliquer ▶ de `pivot-1`. Regarder la copie sous `servo-hanche-gh`. Cliquer ■ sur la copie. | La patte va et vient ; les deux copies montrent ■ et leurs curseurs bougent ensemble. ■ sur la copie arrête tout, la pose revient. | ⬜ |
| 6 | Cliquer la flèche de `femur-gh`, puis la recliquer. | Les lignes sous `femur-gh` se cachent (flèche ▸), puis reviennent (▾). | ⬜ |
| 7 | Cliquer la flèche du titre `araignee`. Puis cliquer le tibia gauche haut (`tibia-gh`) dans la vue 3D. | Repli : toutes les pièces se cachent sous le titre. Clic dans la vue : la branche se déplie seule, la ligne `tibia-gh` est choisie et visible. | ⬜ |
| 8 | Cliquer le titre « Pièces ». Le recliquer. | La liste entière se replie, puis revient. | ⬜ |
| 9 | Cliquer le titre « Bibliothèque ». Le recliquer. Puis cliquer le titre de la catégorie « Mécanique ». Taper `roue` dans la recherche, puis effacer. | La bibliothèque se replie puis revient. « Mécanique » se replie seule ; pendant la recherche, ses résultats se montrent quand même ; recherche effacée : elle est de nouveau repliée. | ⬜ |
| 10 | Saisir le bord droit du panneau (le curseur devient ↔, un trait bleu s'allume), glisser vers la droite, puis très loin à gauche, puis très loin à droite. | Le panneau suit la souris ; il ne descend pas sous 90 px et ne dépasse pas 520 px. La vue 3D prend le reste. | ⬜ |
| 11 | Cliquer le bouton de repli en haut du panneau (chevron « Bibliothèque et pièces »). Essayer de glisser le bord. Recliquer le bouton. | Le panneau se réduit à une fine barre ; le bord ne se glisse plus. Recliqué : le panneau revient à sa largeur d'avant. | ⬜ |
| 12 | Régler une largeur, replier `femur-gh` et la catégorie « Mécanique ». Fermer l'onglet sans enregistrer, rouvrir le fichier. Puis `Développeur : Recharger la fenêtre` et rouvrir. | À chaque réouverture : même largeur, `femur-gh` et « Mécanique » toujours repliés. Le fichier n'est pas marqué modifié (rien n'est écrit dedans). | ⬜ |
| 13 | Ctrl+K Ctrl+T : passer en thème clair, regarder l'arbre et le bord du panneau ; revenir au thème sombre. | Flèches, retraits, lignes de liens et trait du bord lisibles dans les deux thèmes. | ⬜ |
| 14 | Question : chaque lien est montré sous ses DEUX pièces (choix fait sans vous, d'après votre demande). Le garder, ou le montrer seulement sous la pièce qui bouge ? | Votre réponse. | ⬜ |
| 15 | Question : à la première ouverture, tout est déplié. Préférez-vous les pièces repliées par défaut (seuls leurs titres visibles) ? | Votre réponse. | ⬜ |
| 16 | Question : largeur par défaut du panneau 237 px (celle d'avant), bornes 90 et 520 px. Vous conviennent-elles ? | Votre réponse. | ⬜ |

## K25. Barre à icônes, bascules et menu ☰ (v2026.10.0.125, Kompix Editor)

Point 12 de Frank (17/12/2026) et remarque de B1.7h. Les boutons de la barre montrent vos dessins de `media/icones.svg` ; les cases à cocher deviennent des boutons enfoncés ou non ; un menu ☰ tout à droite regroupe Importer et les autres fonctions. Fichier d'essai : `C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-2-roues.kompix`. Le fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir le fichier d'essai. Regarder la barre au-dessus de la vue. | Dessins à la place des mots : Déplacer, Tourner, Aimanter, Contraindre, Liaison, Axes, Grille, Collisions, Tout afficher, Recadrer, Vue Kablix. Contour des dessins de la couleur du texte du thème. Restent en texte : Pas de grille, Pas d'angle, Vue éclatée (ce sont des champs, pas des boutons). | ⬜ |
| 2 | Survoler chaque bouton dessiné, sans cliquer. | Une bulle explique son rôle (ex. Grille : « Montrer ou cacher la grille du sol. »). | ⬜ |
| 3 | Cliquer Grille, puis le recliquer. Même chose avec Axes, Aimanter et Collisions. | Relâché : bouton à plat, la grille disparaît. Recliqué : bouton enfoncé (fond bleu, léger creux), la grille revient. Axes : billes et axes cachés puis rendus. Collisions : pièces qui se chevauchent teintées et comptées quand il est enfoncé. | ⬜ |
| 4 | Cliquer Tourner, puis Déplacer. | Le bouton de l'outil actif est enfoncé, l'autre relâché. | ⬜ |
| 5 | Ctrl+K Ctrl+T : passer en thème clair. Refaire 3. Revenir au thème sombre. | Dans les deux thèmes, un bouton enfoncé se distingue d'un coup d'œil d'un bouton relâché, et ses dessins restent lisibles. | ⬜ |
| 6 | Cliquer le bouton ☰ tout à droite de la barre. | Menu ouvert sous le bouton, rangé en quatre catégories : Importer, Fabrication, Maillages, Fichier. Le bouton Importer n'est plus dans la barre. | ⬜ |
| 7 | Menu ouvert : flèche bas deux fois, puis Échap. | La ligne choisie descend d'une ligne à chaque flèche ; Échap ferme le menu. | ⬜ |
| 8 | ☰ → Fabrication → « Exporter la pièce pour la découpe laser (SVG/DXF) ». Choisir la plaque. | Le menu se ferme, la boîte d'enregistrement propose `chassis-2-roues.svg` dans le dossier du fichier. Annuler. | ⬜ |
| 9 | ☰ → « Exporter en STL pour l'impression 3D ». Choisir « Ensemble entier ». | Boîte d'enregistrement : `chassis-2-roues.stl`. Annuler. | ⬜ |
| 10 | ☰ → Importer → « Importer un maillage ou un fichier STEP… ». Annuler. Puis cliquer ☰, et cliquer dans la vue 3D. | La boîte d'ouverture de fichier s'affiche (même import qu'avant). Clic dans la vue : le menu se ferme. | ⬜ |
| 11 | Réponse à votre question de B1.7h : « L'export tient-il compte du fait que le laser enlève de la matière ? » | Non : le SVG et le DXF sont à la cote exacte, sans compensation du trait (les trous sortent donc un peu plus grands, les contours un peu plus petits, de la moitié du trait de chaque côté). Voulez-vous un réglage « largeur du trait » (ex. 0,15 mm) qui décale le contour à l'export ? | ⬜ |
| 12 | Question : le 3MF par défaut pour l'impression demande d'écrire le format 3MF, que Kompix Editor ne sait pas encore produire (il le lit). Je le fais dans un lot à part, avec le 3MF en premier dans la boîte d'enregistrement et le STL en second ? | Votre réponse. | ⬜ |
| 13 | Réduire la fenêtre de VS Code (ou élargir le panneau de gauche) jusqu'à une vue de 300 px de large. | La barre passe sur plusieurs lignes ; aucun bouton ne disparaît ni n'en chevauche un autre ; le menu ☰ ouvert reste dans la fenêtre. | ⬜ |
| 14 | Question : dans `icones.svg`, le groupe `recadrer` porte l'étiquette Inkscape « Tout_afficher », et le groupe `tout_afficher` (cube et œil) n'a pas d'étiquette. J'ai suivi l'`id` : le cadre à quatre coins = Recadrer, le cube et l'œil = Tout afficher. Est-ce le bon sens ? | Votre réponse. | ⬜ |
| 15 | Question : le nom par défaut des exports est toujours celui du document, même pour une seule pièce choisie dans un ensemble qui en a plusieurs. Le garder, ou préférer `chassis-2-roues-plaque` dans ce cas ? | Votre réponse. | ⬜ |
| 16 | Question : contenu du menu ☰ (Importer, Fabrication, Maillages, Fichier — « Associer les fichiers .kompix » seulement sous Windows). Une fonction à ajouter, retirer ou déplacer ? | Votre réponse. | ⬜ |

## K26. Touche Espace : repère candidat suivant (v2026.10.0.126, Kompix Editor)

Votre demande de B1.7a. En « Contraindre » et en « Ajouter un axe », quand plusieurs éléments sont sous la souris, Espace passe de l'un à l'autre. Ordre : celui d'avant d'abord, puis ceux du même genre, puis les autres (au coin d'une pièce : les trois milieux d'arête, les trois bouts d'arête, la face). Fichier d'essai : `C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-2-roues.kompix`. Le fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir le fichier d'essai. Tourner la vue (glisser gauche) pour voir le dessous et une équerre de près (molette). Cliquer « Contraindre ». Poser la souris tout près d'un coin d'une équerre, sans bouger. | Repère jaune sur une arête et bulle « milieu d'arête — equerre-… (1/7, Espace : suivant) » (le nombre dépend de la forme du coin). | ⬜ |
| 2 | Sans bouger la souris, appuyer sur Espace plusieurs fois. | À chaque appui, le repère jaune passe à l'élément suivant et une bulle sous la souris donne son nom et son rang (2/7, 3/7…) : les arêtes du coin, puis les bouts de ces arêtes (même point, trois traits jaunes différents), puis la face. Après le dernier, retour au premier. Le mode « Contraindre » reste ouvert, la page ne bouge pas. | ⬜ |
| 3 | Revenir avec Espace sur un « bout d'arête » choisi, puis cliquer sans bouger. | Le panneau du bas annonce « Bouge : bout d'arête de equerre-… » : c'est bien l'élément montré, pas le premier. Échap pour annuler. | ⬜ |
| 4 | Cliquer « Contraindre » à nouveau, survoler le coin, appuyer deux fois sur Espace, puis déplacer la souris vers le milieu d'une face, et revenir au coin. | Au milieu de la face : bulle « face — … » sans rang (un seul élément). De retour au coin : le premier candidat (1/7), le choix a été oublié. | ⬜ |
| 5 | Survoler le bord d'un trou de l'équerre. Espace. | 1/2 : cercle Ø … mm ; 2/2 : la face qui porte le trou. | ⬜ |
| 6 | Choisir une équerre (clic), cliquer « Ajouter un axe » dans l'inspecteur, survoler un coin, Espace une fois, cliquer. Puis Ctrl+Z. | L'axe créé suit le 2e candidat (une autre arête que le premier). Ctrl+Z le retire. | ⬜ |
| 7 | Ctrl+K Ctrl+T : thème clair, refaire 2 ; revenir au thème sombre. | La bulle d'Espace reste lisible dans les deux thèmes (couleurs des bulles de VS Code). | ⬜ |
| 8 | Question : au coin, le bout d'arête n'arrive qu'au 4e appui sans Maj. Avec Maj enfoncée en arrivant sur le coin, les trois bouts viennent en premier. Préférez-vous, près d'un coin, les bouts d'arête en premier même sans Maj ? | Votre réponse. | ⬜ |
| 9 | Question : seule la face sous la souris est proposée, pas les deux autres faces du coin. Faut-il les ajouter (plus d'appuis sur Espace) ? | Votre réponse. | ⬜ |

## K27. Billes et collisions du montage châssis + moteur + roue (v2026.10.0.127, Kompix Editor)

Votre demande de B1.7g : comment sont posées les billes, et pourquoi 2 collisions. Les deux étaient fausses ; le calcul des collisions est corrigé.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Explication (à lire) : d'où viennent les billes. | Une bille = un axe d'assemblage (un point, une direction). Trois sources : (1) **le paquet** — chaque pièce de bibliothèque déclare ses axes nommés dans son `.kompix` (roue : `moyeu` ; châssis : `roue-gauche`, `roue-droite`, fixations du moteur… ; moteur : `arbre`, `fixation-1`, `fixation-2`). À l'insertion, ils sont copiés dans l'assemblage et portés par la pièce (renommés au besoin : `moyeu_2` pour la 2e roue). (2) **« Ajouter un axe »** (inspecteur) — sur le bord d'un trou (centre du cercle, axe du trou), le milieu d'une arête ou une face (normale). (3) **La liaison** — elle ne crée pas de bille : elle déplace la première pièce pour que sa bille vienne sur la seconde, zéros confondus, directions alignées ; ⇅ (ou F) retourne la pièce sur l'axe. La liaison est gardée : la pièce suit ensuite celle qui la porte. | Lu. | ⬜ |
| 2 | Explication (à lire) : les 2 collisions de B1.7g. | **Châssis × roue** : la jante était comptée par sa boîte englobante, qui déborde d'environ 1 mm sous la plaque ; la vraie jante n'a à cet endroit que le bossage du moyeu (rayon 5 mm), 11 mm sous la plaque. **Roue × moteur** : l'arbre (Ø 5,4) est emmanché dans l'alésage du moyeu (Ø 5,3) : contact voulu. Correction : une pièce à maillage (jante, pneu, moteur) compte par ses vrais triangles ; l'arbre d'une pièce liée en pivot n'est plus signalé contre la pièce qu'il porte. | Lu. | ⬜ |
| 3 | Refaire B1.7d à B1.7f (châssis, moteur, roue ; moteur contraint trou sur trou sur l'équerre intérieure gauche). Puis « Liaison » : bille `moyeu` de la roue, puis bille `roue-gauche` du châssis, type « Pivot », bouton ⇅ (bossage du moyeu côté moteur), « Appliquer ». Cocher « Collisions ». | La roue est au bout de l'arbre, bossage vers le moteur. Aucune collision signalée. | ⬜ |
| 4 | Ctrl+Z (annule la liaison), refaire la liaison sans ⇅, « Appliquer ». | La roue est à l'envers (bossage dehors) : la jante mord vraiment le bord de la plaque (environ 1 mm). Une collision châssis × roue : elle est réelle. | ⬜ |
| 5 | Choisir la roue, la déplacer de 5 mm vers le châssis (flèche X). | Collision châssis × roue : une vraie collision reste vue. Ctrl+Z. | ⬜ |
| 6 | Question : la bille `roue-gauche` du paquet `chassis-2-roues` pose la roue gauche à l'envers sans ⇅. Faut-il la retourner dans le paquet (`inverse`), pour que la roue gauche se monte droite sans ⇅ ? Votre copie du châssis est modifiée et non enregistrée : rien touché. | Votre réponse. | ⬜ |
| 7 | Limites connues : deux pièces à maillage entre elles restent comparées par leurs boîtes ; une pièce dessinée entièrement enfermée dans un maillage n'est pas vue. | Lu. | ⬜ |

## K28. Supprimer une carte emporte ses axes et ses billes (v2026.10.0.128, Kompix Editor)

Votre constat de B7.3 n'a pas pu être reproduit sur la version actuelle : depuis la v2026.10.0.104 (10/12), supprimer un composant de bibliothèque retire ses axes, et les cartes en font partie. Votre constat est du 11/12 : il a sans doute été fait avant l'installation de la v.104. Des tests verrouillent maintenant le cas des trois cartes. Si le défaut revient, dites-moi les gestes exacts faits avant la suppression.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir un `.model3d.json`, panneau Bibliothèque, groupe « Cartes », double-clic sur Uno. La carte insérée est choisie (sinon, clic dessus). | Billes et lignes d'axes `fixation-1` à `fixation-4`, `usb`, `dessous` dans la vue et sous la carte dans l'arbre. | ⬜ |
| 2 | Touche Suppr. | La carte disparaît avec ses billes, leurs pointillés et ses lignes d'axes, dans la vue et dans l'arbre. | ⬜ |
| 3 | Ctrl+Z. | La carte revient avec ses billes et ses lignes d'axes, en un seul pas. | ⬜ |
| 4 | Même chose avec Mega (axes `fixation-1` à `fixation-6`, `usb`, `dessous`) puis Pico, avec le bouton « Supprimer la pièce » au lieu de Suppr. | Même résultat. Avec plusieurs cartes, les suivantes ont des axes renommés (`fixation-1_2`…) : seuls ceux de la carte supprimée partent. | ⬜ |
| 5 | Carte liée au châssis (B7.4 : `fixation-1` coaxial sur un trou de la plaque), puis supprimer la carte. | La liaison (ou contrainte) disparaît avec la carte ; les billes du châssis restent. Ctrl+Z rend tout. | ⬜ |
| 6 | Pièce de bibliothèque quelconque : insérer un moteur TT et une roue, supprimer le moteur. Ajouter d'abord un axe à la main sur le moteur (« Ajouter un axe »). | Billes `arbre`, `fixation-1`, `fixation-2` du moteur parties ; la roue garde `moyeu` ; l'axe ajouté à la main reste, fixe dans l'ensemble (choix de la v.104). | ⬜ |

## K29. Clic droit « Importer dans l'éditeur Kompix ouvert » : le fichier cliqué (v2026.10.0.129, Kompix Editor)

Votre constat de K6.13 : un clic sur le `.step` l'ouvrait en aperçu, l'onglet actif n'était plus Kompix et l'entrée « Importer dans l'éditeur Kompix ouvert » disparaissait du menu. Restait l'import d'assemblage STEP, qui demande un projet Kablix. L'entrée tient maintenant tant qu'un éditeur Kompix est ouvert, vient en tête du menu et vise le dernier onglet Kompix actif.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir `kompix_editor\components\nouveau-volume.model3d.json` (ou Nouveau volume 3D). Dans l'Explorateur de VS Code, clic gauche sur `kompix_editor\components\imports\lcd\WC1602A.step` (il s'ouvre en aperçu), puis clic droit dessus, « Importer dans l'éditeur Kompix ouvert ». | L'entrée est la première du groupe Kompix, au-dessus de « Importer un assemblage STEP dans un projet Kablix… ». Aucune boîte de dialogue : les pièces du STEP arrivent dans l'onglet Kompix (OpenCascade se télécharge la première fois, c'est normal). | ⬜ |
| 2 | Même chose avec un `.stl`, un `.3mf`, puis un `.scad`. | Chaque fichier arrive dans l'onglet Kompix, sans question, en mm, Z en haut. | ⬜ |
| 3 | Dans l'Explorateur, choisir deux fichiers ensemble (Ctrl+clic, par exemple un `.stl` et un `.step`), clic droit sur l'un, « Importer dans l'éditeur Kompix ouvert ». | Les deux arrivent dans l'onglet Kompix. | ⬜ |
| 4 | Ctrl+Z dans l'onglet Kompix. | Le dernier import disparaît en un seul pas (un STEP entier compris). | ⬜ |
| 5 | Deux volumes ouverts dans deux onglets Kompix : cliquer dans le second, puis clic droit sur un `.stl` dans l'Explorateur, « Importer dans l'éditeur Kompix ouvert ». Fermer tous les onglets Kompix et refaire le clic droit. | La pièce arrive dans le second (le dernier actif). Plus aucun onglet Kompix : l'entrée n'apparaît plus. | ⬜ |
| 6 | Question : « le clic sur le step puis importer » voulait-il dire choisir le `.step` dans l'Explorateur, puis le bouton « Importer… » de la barre Kompix ? Ce cas garde le sélecteur de fichier (VS Code ne donne pas la sélection de l'Explorateur à l'extension). | Ta réponse. | ⬜ |

---

# C. Points en attente de Frank rencontrés pendant la recette

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| C.1 | Question : Validation des composants Béta : Aimant (Kablix), neuf paquets méca, vingt composants électroniques 3D. À trancher. | Ta réponse. | ⬜ |
| C.2 | Question : Régime 200 tr/min, rayon unique du HC-SR04, règle d'écart du Hall par boîtes, convention du miroir (plan X = 0). À trancher. | Ta réponse. | ⬜ |
| C.3 | Question : Où les utilisateurs trouvent les paquets mécaniques (dépôt officiel ?). À trancher. | Ta réponse. | ⬜ |
| C.4 | Question : Champ magnétique progressif et fin de course : simulation à préciser. À trancher. | Ta réponse. | ⬜ |
| C.5 | Question : Désaccord case à cocher (Kablix) / `bool` (kompix-core) du PCA9685. À trancher. | Ta réponse. | ⬜ |
