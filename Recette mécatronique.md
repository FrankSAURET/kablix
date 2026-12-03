# Recette de test — piste mécatronique (Kablix + Kompix Editor)

Recette à dérouler à la main, pas à pas. Elle couvre ce que la piste mécatronique a ajouté : dans Kablix (branche `mecatronique`, lots v328 à v355) et dans Kompix Editor (lots `v2026.10.0.14` à `v2026.10.0.41`). Rédigée le 28/11/2026 (v2026.11.5.384), à partir du `todo.md` des deux projets, des fiches d'aide et des textes de l'interface ; rien n'a encore été essayé dans la vraie fenêtre (aucun essai F5).

Mode d'emploi : chaque ligne a une case **Résultat** à remplir (✅ conforme, ❌ + ce qu'on voit, ❓ pas compris ce qu'il faut valider). Une ligne ❌ ou ❓ suffit : je reprends la liste au lot suivant.

**Dis moi comment mettre simplement ces symboles (touche de raccourcis)**
---

# 0. Préparation

| #   | Faire                                                                                                                                                                                                              | Attendu                                                                                                                            | Résultat |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 0.1 | Kablix : dans `C:\- VS Code\Extensions\Kablix-mecatronique`, `npm run package`, puis `code --install-extension kablix-2026.11.5.<dernier>.vsix --force`, recharger la fenêtre.                                     | Kablix s'ouvre ; le numéro à 4 segments est visible (hors production).                                                             | ✅        |
| 0.2 | Kompix Editor : dans `C:\- VS Code\Extensions\Kablix\kompix_editor`, F5 « Kompix Editor » (ouvre `components/`).                                                                                                   | Une fenêtre de développement s'ouvre sur `components/`.                                                                            | ✅        |
| 0.3 | Palette « Kablix : Ouvrir la bibliothèque de composants » ; copier dedans les neuf paquets de `kompix_editor\components\meca\` (servo, moteur-dc, roue, engrenage, aimant, palier, chassis-2-roues, hall, hcsr04). | Les fichiers `.kompix` sont dans le dossier de la bibliothèque. Sans eux, la vue 3D de Kablix montre des boîtes rouges (partie A). | ✅        |
| 0.4 | (Facultatif) Tests automatiques Kompix Editor : `npm test` dans `kompix_editor`.                                                                                                                                   | kompix-core 195/195 ; kompix-editor 158/159, le seul échec étant `led-strip.kompix` (défaut connu, point 29 de son `todo.md`).     | ⬜        |
| 0.5 | (Facultatif) Tests automatiques Kablix : `npm run verify:vue3d`, `npm run verify:exemples-meca`, `npm run verify:volumes`, `npm run verify:cinematique`.                                                           | 85/85, 34/34, tous verts.                                                                                                          | ⬜        |

---

# A. Kablix

Aucune nouvelle commande de palette : tout passe par « Kablix : Ouvrir le simulateur », « Kablix : Ouvrir un projet (.projix) » et le bouton « 3D » de la barre.

## A1. Composant Aimant (Béta) sur la feuille 2D

Fichier d'essai : un projet neuf (Uno), ou `testkablix\Arduino\aimant-uno` / `testkablix\aimant-pico.projix`.

| #     | Faire                                                                                                                                                                                                                                                                                                                 | Attendu                                                                                                                                                                                                                                                                                                                                                        | Résultat                                                                                                                                                     |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A1.1  | Bibliothèque, catégorie Divers : poser un « Aimant » et un servo.                                                                                                                                                                                                                                                     | Barreau 20 × 10 mm, N rouge, S bleu, aucune broche, pastille Béta. Repère `A1`. Propriété « Fixé sur (repère du servo) » vide.                                                                                                                                                                                                                                 | ✅                                                                                                                                                            |
| A1.2  | Glisser l'aimant seul sur le palonnier du servo, puis l'ajuster de quelques pixels ; enfin, glisser un composant quelconque en tenant **Alt**.                                                                                                                                                                        | Pendant le geste, un cadre vert entoure le palonnier visé (tolérance 5 mm). Au lâcher, « Fixé sur » vaut le repère du servo (`Act1`) ; un petit anneau apparaît au-dessus de l'aimant. L'aimant avance **au pixel près** (plus de saut de 10 px). Avec Alt, le composant suit la souris sans aucun accrochage ; VS Code n'ouvre pas son menu au relâché d'Alt. | ✅                                                                                                                                                            |
| A1.3  | Déplacer l'aimant sur le corps de SON servo, hors palonnier.                                                                                                                                                                                                                                                          | Il reste fixé.                                                                                                                                                                                                                                                                                                                                                 | ✅                                                                                                                                                            |
| A1.4  | Poser un 2e servo ; lâcher l'aimant sur SON palonnier.                                                                                                                                                                                                                                                                | « Fixé sur » passe au 2e servo.                                                                                                                                                                                                                                                                                                                                | ✅                                                                                                                                                            |
| A1.5  | Lâcher l'aimant ailleurs sur la feuille.                                                                                                                                                                                                                                                                              | Il se détache (champ vidé, anneau disparu).                                                                                                                                                                                                                                                                                                                    | ✅                                                                                                                                                            |
| A1.6  | Écrire le repère à la main dans « Fixé sur ».                                                                                                                                                                                                                                                                         | L'aimant est fixé comme par le glisser.                                                                                                                                                                                                                                                                                                                        | ✅                                                                                                                                                            |
| A1.7  | Lancer une simulation qui fait balayer le servo (0/90/180°).                                                                                                                                                                                                                                                          | L'aimant tourne avec le palonnier (rotation, miroir, zoom du servo respectés). À l'arrêt, il revient à sa place d'origine.                                                                                                                                                                                                                                     | Pas sur. L'aimant tourne bien avec le palonnier en simulaiton mais sir je tourne le servo hors simulation, l'aimant ne suit pas mais reste connecté au servo |
| A1.8  | Sélectionner servo + aimant, Ctrl+C / Ctrl+V (ou Ctrl+D).                                                                                                                                                                                                                                                             | L'aimant copié est fixé sur le servo COPIÉ (`Act2`). Un aimant copié seul reste fixé sur le servo d'origine.                                                                                                                                                                                                                                                   | ✅                                                                                                                                                            |
| A1.9  | Supprimer le servo (Suppr), puis un seul Ctrl+Z.                                                                                                                                                                                                                                                                      | Suppr : ses aimants se détachent, ceux des autres servos ne bougent pas. Ctrl+Z : servo revenu, aimants refixés.                                                                                                                                                                                                                                               | ✅                                                                                                                                                            |
| A1.10 | « Fixé sur » = `Act9` (inexistant), lancer la simulation.                                                                                                                                                                                                                                                             | Message « Aimant A1 : aucun composant « Act9 » sur lequel le fixer. », cadre rouge, aimant immobile.                                                                                                                                                                                                                                                           | ✅                                                                                                                                                            |
| A1.11 | « Fixé sur » = repère d'une LED, lancer la simulation.                                                                                                                                                                                                                                                                | Message « Aimant A1 : « D1 » ne peut pas le porter — seul un servo le peut, pour l'instant. »                                                                                                                                                                                                                                                                  | ✅                                                                                                                                                            |
| A1.12 | Rien à faire : étape sans objet (réécrite v392). L'éditeur ne permet PAS de renommer un composant : le repère (`Act1`, en tête de l'inspecteur) est donné à la pose et n'est modifiable nulle part. Seuls la copie (Ctrl+C / Ctrl+V, Ctrl+D) et la suppression changent un repère, et l'aimant les suit (A1.8, A1.9). | Question pour Frank : faut-il AJOUTER le renommage d'un composant (champ « Repère » éditable dans l'inspecteur) ? Si oui, l'aimant suivra le nouveau nom (fonction prête côté document système, à brancher).                                                                                                                                                   | ⬜ réécrite v392 : répondre **oui**                                                                                                                           |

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
| A3.3 | Dans une COPIE du robot, supprimer le moteur `Act2` du schéma, enregistrer, rouvrir.                | Avertissement d'une ligne « Kablix : montage 3D du projet — composants absents du schéma : Act2 … ». Le projet s'ouvre quand même. | Avertissement dans la vue 3D roue en rouget et bulle d'info. Par contre Ctrl + z inactif donc impossible de remettre le moteur |
| A3.4 | Dans la copie, enregistrer après une modification du schéma, puis ouvrir le `.projix` comme un zip. | `system.json` et `system/` sont toujours là, identiques (rien perdu, champs inconnus gardés).                                      | ❓ Pas compris ce ques sont les champs inconnus                                                                                 |

## A4. Vue 3D (Béta)

| #    | Faire                                                                            | Attendu                                                                                                                         | Résultat                                                     |
| ---- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| A4.1 | Robot deux roues ouvert, clic sur « 3D »                                         | Premier clic : petit temps de chargement, puis panneau flottant avec la scène (sol 2 × 2 m, châssis, deux moteurs, deux roues). | ⬜ corrigé v422, à revérifier (le panneau était fixe : il se déplace maintenant en tirant son titre, se redimensionne par le coin bas droit). Avant : ❌ Panneau non flotant le reste marche |
| A4.2 | Glisser gauche / glisser droit / molette.                                        | Orbite / déplacement / zoom.                                                                                                    | ✅                                                            |
| A4.3 | Déplacer et redimensionner le panneau, puis ✕.                                   | Le panneau suit ; ✕ (« Fermer ») le ferme.                                                                                      | ✅                                                            |
| A4.4 | Survoler une roue.                                                               | Bulle : rôle `roue`, repère `Act1`, pièce mécanique.                                                                            | ✅                                                            |
| A4.5 | Fermer la vue. Palette « Kablix : Ouvrir la bibliothèque de composants » : le dossier qui s'ouvre est `%APPDATA%\Code\User\globalStorage\electropol-fr.kablix\kablix_components` (et NON `kompix_editor\components\meca\`, d'où les paquets ont été copiés à l'étape 0.3). Déplacer `roue.kompix` de CE dossier sur le bureau, puis rouvrir la vue. | Les deux roues deviennent des boîtes rouges de 20 mm, bulle « Paquet du composant absent ». Remettre `roue.kompix` dans le dossier après. | ⬜ étape réécrite v423, à refaire. Avant : ❌ je n'a&i retiré que la roue mais elle reste dans la vue 3D. Relevé : le 02/12 à 18:50, c'est `kompix_editor\components\meca\roue.kompix` qui a été retiré puis remis ; le dossier de la bibliothèque de Kablix n'a pas bougé depuis le 29/11, la roue y était donc toujours. La vue lit la bibliothèque à chaque ouverture : rien à corriger côté Kablix |
| A4.6 | Vue du robot deux roues ouverte, ouvrir `bras-servo-aimant.projix` (palette « Kablix : Ouvrir un projet » ou double-clic dans l'explorateur). | Le bras s'ouvre dans un NOUVEL onglet, vue 3D fermée (le bouton « 3D » est là, le panneau non). Revenir à l'onglet du robot : sa vue est restée ouverte, c'est voulu (un onglet = un projet et sa vue ; la vue d'un onglet caché ne calcule rien). Le défaut serait un panneau 3D déjà ouvert dans l'onglet du bras sans avoir cliqué « 3D ». | ⬜ étape réécrite v424, à refaire. Avant : ❌non la vue reste ouverte dans les 2 projets. Relevé : chaque `.projix` s'ouvre dans son propre onglet (éditeur dédié) ; l'ancien attendu datait du panneau unique. Le chargement d'un projet dans un même onglet ferme bien la vue |
| A4.7 | Dans la copie de A3.3 (moteur absent), ouvrir la vue.                            | La pièce du moteur absent est rouge, avec un cadre rouge et la bulle « Repère absent du schéma ».                               | ✅                                                            |

## A5. Démonstrateur « bras servo + aimant »

Fichiers : `docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix` + `.ino`.

| #    | Faire                                                                   | Attendu                                                                                                                                                                       | Résultat                                                       |
| ---- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| A5.1 | Ouvrir le projet, coller le `.ino` si besoin, ouvrir la vue 3D, lancer. | L'aimant tourne avec le palonnier en 3D (0/90/180° chaque seconde).                                                                                                           | ⬜ corrigé v425, à revérifier. AVANT : votre copie du `.projix` (modifiée le 02/12) garde l'ancienne pose de l'aimant ; l'abandonner (`git checkout -- docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.projix`) puis `node scripts/_exemples-meca.mjs bras-servo-aimant`. Attendu : l'aimant repose au bout du bras blanc du palonnier et tourne avec lui. Avant : ❌ l'aimant ourne pas le palonnier. Relevé : le palonnier faisait partie du volume fixe du servo, et l'aimant était posé à 20 mm de l'autre côté de l'axe, hors du bras |
| A5.2 | Regarder la série (115200).                                             | « 0 degres : rien », « 90 degres : AIMANT », « 180 degres : rien » ; LED intégrée allumée à 90°. Ici le Hall est lu par la feuille 2D (pas de pièce `hall:` dans le montage). | ✅                                                              |
| A5.3 | Arrêter la simulation.                                                  | La scène revient à la pose de départ ; l'encart du bas disparaît.                                                                                                             | ✅l'encart du bas disparaît. je ne sais pas ce que ça veut dire |
| A5.4 | Le programme compile-t-il ?                                             | Les `.ino` des exemples n'ont jamais été compilés (arduino-cli absent à l'époque).                                                                                            | ✅                                                              |

## A6. Démonstrateur « robot deux roues »

Fichiers : `docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix` + `.ino`.

| #    | Faire                                                 | Attendu                                                                                                                                        | Résultat                     |
| ---- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| A6.1 | Vue 3D ouverte, lancer.                               | 2 s tout droit (roues à 200 tr/min au plus), 1 s de virage autour de la roue droite immobile, 1 s d'arrêt, en boucle.                          | ✅ Intéret de la zone grise ? |
| A6.2 | Juger la vitesse.                                     | Choix fait sans Frank : 200 tr/min à pleine vitesse (motoréducteur TT), vitesse proportionnelle au PWM, toujours en marche avant. À confirmer. | ✅                            |
| A6.3 | Juger le virage.                                      | Voie de 147 mm (écart des roues). Aucune physique (ni masse, ni frottement, ni glissement).                                                    | ✅                            |
| A6.4 | Faire griller un moteur (si possible dans le schéma). | Le moteur grillé s'arrête en 3D.                                                                                                               | ✅                            |

## A7. Démonstrateur « robot STEP » (montage importé)

Fichiers : `docs\exemples\mecanique\robot-step\robot-step.projix` + `.ino` (source CAO : `robot-mini.step`).

| #    | Faire                                | Attendu                                                                                                                                                           | Résultat                                                                                                                                                                        |
| ---- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A7.1 | Ouvrir, vue 3D.                      | Montage fixe, en couleurs d'origine, pièces à leur place (châssis, servo S1, aimant A1, Hall U3, entretoise), aucun paquet nécessaire.                            | ❓Je ne sais pas j'ai un truc tout gris qui ne m'évoque pas grand chose. La prochaine fois met une image webp de l'attendu. J'ai la même chose que quand je l'ouvre avec freecad |
| A7.2 | Lancer, puis régler la « Distance de déclenchement » de U3 à 20 mm (inspecteur), puis la remettre à 10. | Sur la feuille, le servo balaie sans fin de 0 à 180° et retour. En 3D, rien ne tourne : c'est voulu, un STEP ne porte aucune liaison, le montage reste fixe. Le Hall 3D lit l'écart aimant/capteur dans la scène, 17 mm : moniteur série « 0 deg : rien », « 10 deg : rien »… à 10 mm ; « … : AIMANT » et LED 13 allumée à 20 mm. | ⬜ corrigé v426, à revérifier (avant : le programme n'écrivait l'angle qu'une fois, le capteur voyant toujours 17 mm). Ancien résultat : ❌ sur la feuille le servo tourne un coup sur la vue 3D rien. Le prg est faut. |
| A7.3 | Fermer la vue pendant la simulation. | Le Hall repasse sur la feuille 2D.                                                                                                                                | ⬜                                                                                                                                                                               |

## A8. Capteurs dans la scène 3D

| # | Faire | Attendu | Résultat |
|---|---|---|---|
| A8.1 | Hall 3D (robot STEP) : survoler le Hall et l'aimant. | Commutation quand l'écart des boîtes (alignées sur les axes du monde) est ≤ au seuil du capteur (10 mm par défaut). Une pièce tournée grossit sa boîte : règle à confirmer. | ⬜ |
| A8.2 | HC-SR04 3D. | ⏳ Aucun démonstrateur : il faut une pièce `ultrason:<repère>` dans un montage. Le curseur « distance » du composant doit bouger seul (rayon unique depuis les transducteurs, 2-400 cm, 400 sans obstacle). À faire avec un projet préparé au lot suivant si besoin. | ⬜ |
| A8.3 | Fin de course 3D. | ⏳ N'existe pas (D7c attend Frank). | — |

---

# B. Kompix Editor

La recette détaillée de la visionneuse existe déjà dans `kompix_editor\Tests.md` (sections 0 à 10 ; la dernière passe de Frank s'est arrêtée à la section 3). Elle n'est pas recopiée ici : ce chapitre couvre ce qui n'y est pas.

## B1. Bibliothèque mécanique (`components\meca\`)

Ouvrir chaque paquet (clic dans l'explorateur), tourner, cocher Axes.

| # | Paquet | Attendu | Résultat |
|---|---|---|---|
| B1.1 | `servo` | Axes `horn`, `fixation-1`, `fixation-2`. | ⬜ |
| B1.2 | `moteur-dc` | Axes `arbre`, `fixation-1`, `fixation-2`. | ⬜ |
| B1.3 | `roue` | Propriété `diametre` (30-200, défaut 65), le volume suit ; axe `moyeu`. | ⬜ |
| B1.4 | `engrenage` | Propriétés `dents` (8-200), `epaisseur`, `alesage`, le volume suit ; axe `moyeu`. | ⬜ |
| B1.5 | `aimant` | Sud bleu en bas, nord rouge en haut ; axe `pose`. | ⬜ |
| B1.6 | `palier` | Axe `alesage`. | ⬜ |
| B1.7 | `chassis-2-roues` | Plaque 120 × 160 × 3, coins R 8, 4 lumières, 2 trous ; axes `moteur-gauche`, `moteur-droit`, `roue-folle`. | ⬜ |
| B1.8 | `hcsr04` | Axe `faisceau`. | ⬜ |
| B1.9 | `hall` | TO-92 aplati. | ⬜ |
| B1.10 | Toutes | Dimensions choisies sans Frank : à valider (points 35 et 45 du `todo.md` de Kompix Editor). | ⬜ |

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

## B3. Fabrication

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

---

# C. Points en attente de Frank rencontrés pendant la recette

1. Validation des composants Béta : Aimant (Kablix), neuf paquets méca, vingt composants électroniques 3D.
2. Régime 200 tr/min, rayon unique du HC-SR04, règle d'écart du Hall par boîtes, convention du miroir (plan X = 0).
3. Où les utilisateurs trouvent les paquets mécaniques (dépôt officiel ?).
4. Champ magnétique progressif et fin de course : simulation à préciser.
5. Désaccord case à cocher (Kablix) / `bool` (kompix-core) du PCA9685.
