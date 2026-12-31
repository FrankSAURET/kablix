# Vue 3D du montage (Béta)

La vue 3D montre le **montage mécanique** d'un projet : châssis, moteurs, roues, servo, aimant… Pendant la simulation, les pièces bougent avec les composants du schéma : le palonnier suit l'angle du servo, les roues tournent avec leur moteur et le robot roule sur le sol.

> Fonction **Béta**, comme les composants mécaniques qu'elle affiche. Elle ne fait que de la cinématique : ni masse, ni frottement, ni glissement des roues.

## Ouvrir la vue

Le bouton **3D** de la barre (un cube bleu entre deux flèches jaunes) n'apparaît que si le projet `.projix` emporte un montage mécanique (fichier `system.json`, créé avec Kompix Editor). Un clic ouvre un panneau flottant sur la feuille : on le déplace en tirant son titre, on le redimensionne en tirant son coin bas droit. Il reste toujours dans la feuille. Il s'ouvre dans le coin où il cache le moins les composants du montage ; une fois déplacé ou redimensionné, il garde sa place.

| Geste | Effet |
| --- | --- |
| Glisser (bouton gauche) | tourner autour du montage |
| Glisser (bouton droit) | déplacer la vue |
| Molette | zoomer |
| Survol d'une pièce | bulle : rôle, repère, défauts |
| Clic sur une pièce | sélectionne son composant sur la feuille et affiche ses propriétés (simulation arrêtée, pièce reliée à un composant du schéma) |

Changer de projet ferme la vue.

## Cube de navigation

Le cube en haut à droite de la vue montre son orientation ; il reprend le dessin de celui de FreeCAD (faces octogonales, arêtes et coins coupés). Il est à demi transparent tant que la souris n'est pas dessus. Le trièdre X/Y/Z, à son coin, indique les axes du montage (Z vers le haut).

| Geste | Effet |
| --- | --- |
| Clic sur une face (HAUT, AVANT, DROITE…) | vue de face, de dessus, de côté ; en vue de dessus, l'avant est en bas |
| Clic sur une arête | vue à 45° entre les deux faces |
| Clic sur un coin | vue isométrique |
| Flèches droites autour du cube | pivoter la vue d'un quart de tour dans ce sens |
| Flèches courbes (au-dessus du cube) | tourner l'image d'un quart de tour dans l'écran : celle de gauche dans le sens antihoraire, celle de droite dans le sens horaire |
| Cible (coin bas droit) | **Recadrer** : revenir à la vue d'ouverture |

Le changement de vue est animé ; un glisser dans la scène l'interrompt. Glisser sur le cube ne fait rien.

## Les pièces et leur rôle

Chaque pièce vient d'un **composant 3D** de la bibliothèque (paquet `.kompix`) ou d'un fichier maillé (STL, glTF) rangé dans le projet. Kablix embarque les composants 3D de ses exemples ; il s'en sert quand la bibliothèque n'a pas le composant, en a une version plus ancienne ou n'en a que le dessin à plat. Une pièce introuvable des deux côtés apparaît comme une **boîte rouge**.

Kablix reconnaît un paquet à son **type**, écrit dans le paquet, et non au nom du fichier : `roue.kompix` renommé en `vieille-roue.kompix` reste le composant `roue` et la pièce reste affichée. Pour retirer un composant, sortez le fichier du dossier de la bibliothèque (ou changez son extension `.kompix`).

Le **nom** d'une pièce lui donne son rôle, sous la forme `rôle:repère`, où le repère est celui du composant dans le schéma :

| Nom | La pièce… |
| --- | --- |
| `servo:Act1` | tourne ce qui est monté sur son palonnier selon l'angle du servo `Act1` |
| `moteur:Act1` | fait tourner ce qui est monté sur son arbre selon la vitesse du moteur `Act1` |
| `roue:Act1` | tourne avec le moteur `Act1` ; posée sur le sol, elle fait rouler le châssis |
| `aimant:A1` | représente l'aimant `A1` du schéma |
| `hall:U1` | le capteur à effet Hall `U1` : détecte l'aimant qui s'approche de lui |
| `ultrason:U4` | le capteur à ultrasons `U4` : mesure la distance de la pièce devant lui |
| `fdc:S1` | le fin de course `S1` : actionné par la pièce qui touche son levier |
| `sol` | le sol sur lequel roulent les roues |

Une pièce sans rôle (châssis, décor) suit les pièces auxquelles elle est fixée, sans être pilotée.

## Déplacer une pièce depuis la feuille

La feuille est la vue **de dessus** du montage : la droite de la feuille est le X du montage, le haut de la feuille est l'arrière (Y). Déplacer un composant sur la feuille déplace sa pièce 3D du même écart, à l'échelle (3,78 px de la feuille pour 1 mm). Par exemple, l'aimant glissé le long du palonnier s'éloigne de l'axe du servo en 3D ; le capteur à effet Hall rapproché de l'aimant sur la feuille se rapproche aussi en 3D. La hauteur (Z) et l'orientation de la pièce ne changent pas ; tourner ou retourner un composant sur la feuille ne touche pas le montage. Une pièce fixée par une liaison garde sa nouvelle place par rapport à la pièce qui la porte.

La vue 3D ouverte suit aussitôt, sans changer de point de vue. Ctrl+Z sur la feuille ramène aussi la pièce. Le nouveau montage est enregistré avec le projet.

## Montage importé d'un STEP

Kompix Editor importe un assemblage STEP (exporté de SolidWorks, FreeCAD…) dans un projet `.projix` : commande **Importer un assemblage STEP…**. Chaque pièce garde la place et la couleur qu'elle a dans le STEP ; un STEP sans couleur s'affiche tout en gris (le démonstrateur `robot-step` reçoit les siennes après l'import : châssis orange, servo bleu, aimant rouge, capteur noir, entretoise jaune). Nommez les pièces dans votre logiciel de CAO selon la convention `rôle:repère` (`servo:S1`, `aimant:A1`, `hall:U3`) : elles prennent leur rôle à l'import.

Le projet peut rester ouvert dans Kablix pendant l'import : Kablix voit le fichier changer et le relit (bouton **3D** compris). S'il y avait des modifications non enregistrées sur la feuille, elles sont gardées et seul le montage 3D est repris du fichier.

Un STEP ne décrit aucune liaison : le montage importé reste **fixe** dans la vue 3D. Les capteurs (Hall, ultrasons) y lisent quand même la position des pièces. Conséquence : dans `robot-step`, l'aimant reste à 17 mm du capteur, vue ouverte. Avec un seuil de 10 mm le capteur ne voit jamais l'aimant, avec 20 mm il le voit toujours, quel que soit l'angle du servo sur la feuille. Vue fermée, le capteur revient à la feuille et réagit au passage de l'aimant porté par le palonnier.

## Pendant la simulation

- **Servo** : le palonnier tourne avec l'angle du servo, de 0 à 180°, à la vitesse réglée sur le composant (propriété de vitesse, comme sur la feuille), et emporte la pièce montée dessus. Dans un composant 3D, les sous-pièces dont le nom commence par `palonnier` tournent autour de l'axe `horn` ; le dessin du composant correspond à 0°. Le palonnier part de la même position et tourne dans le même sens que sur la feuille (sens horaire vu de dessus).
- **Moteur à courant continu** : la vitesse du moteur fait tourner son arbre ; à pleine vitesse, 200 tours par minute (motoréducteur jaune courant). Un moteur grillé s'arrête.
- **Deux roues sur le même axe** : vitesses égales, le robot va tout droit ; vitesses différentes, il tourne.
- **Capteur à effet Hall** (pièce nommée `hall:U1`) : il détecte l'aimant le plus proche du montage (pièce `aimant:A1`) quand l'écart entre les deux pièces ne dépasse pas son seuil de déclenchement (10 mm par défaut, propriété du capteur dans le schéma). Tant que la vue est ouverte, c'est la scène 3D qui décide : l'aimant de la feuille et l'aimant glissant ne comptent plus pour ce capteur. Vue fermée, il revient à la feuille.
- **Capteur à ultrasons HC-SR04** (pièce nommée `ultrason:U4`) : il mesure la distance jusqu'à la première pièce du montage devant ses transducteurs, sol compris. Cette distance règle le curseur du capteur dans le schéma, dans les bornes de sa plage (2 à 400 cm par défaut) ; sans rien devant lui, il lit sa distance maximale. Le programme la lit comme d'habitude, par TRIG et ECHO. Vue fermée, la dernière distance reste et le curseur reprend la main.
- **Fin de course** (pièce nommée `fdc:S1`) : une autre pièce du montage pousse son galet ou son levier, qui s'enfonce d'autant et revient quand elle s'écarte. Le contact bascule en cours de course, quand le levier a tourné de 3° (environ 1 mm au galet) ; un simple effleurement ne suffit pas. Le levier s'arrête à 6,5°, galet contre le boîtier. Toucher le boîtier n'actionne rien. Le contact du schéma suit, NO ou NF selon la propriété du composant, et le levier s'abaisse sur la feuille quand le contact bascule. La souris peut toujours l'actionner sur la feuille. Vue fermée, rien ne change : le montage est calculé sans être affiché, et la pièce actionne quand même le fin de course. Fermer ou ouvrir la vue en pleine simulation n'interrompt pas le mouvement. Dans un composant 3D, le levier est l'ensemble des sous-pièces dont le nom commence par `levier` ; elles tournent autour de l'axe nommé `levier`. Les sous-pièces dont le nom commence par `poussoir` (le bouton rouge) rentrent dans le boîtier sous le levier, puis ressortent avec lui.

Pendant la simulation, un encart reste affiché au bas de la vue. Il signale ce qui cloche, cadre jaune : pièce **en butée** (angle hors des bornes de sa liaison), pièce **non pilotée par la simulation** (son composant n'est pas dans le schéma), défaut du montage. Quand rien ne cloche, il affiche « Simulation en cours : aucun défaut », cadre vert. À l'arrêt de la simulation, toutes les pièces reviennent à leur position de départ et l'encart disparaît, sauf si le montage a des pièces en rouge.

## Pièces en rouge

Une pièce en défaut s'affiche en **rouge**. L'encart au bas de la vue donne la cause et le nom de la pièce dès l'ouverture, simulation lancée ou non ; la bulle de survol dit la même chose :

- repère absent du schéma (composant supprimé ou renommé) ;
- rôle inconnu, rôle qui ne correspond pas au composant, rôle donné deux fois ;
- composant 3D absent de la bibliothèque, fichier maillé absent du projet ;
- composant 3D plus ancien que celui qu'attend le projet : la pièce peut être mal placée ou tourner à l'envers, copiez le dernier paquet dans la bibliothèque ;
- liaison impossible (boucle fermée, axe introuvable…).

Une pièce en défaut reste immobile en simulation ; le reste du montage fonctionne.

## Projets d'exemple

Neuf projets démonstrateurs sont fournis dans le dépôt de Kablix, dossier `docs/exemples/mecanique/` :

- **bras-servo-aimant** : un servo fait tourner un aimant devant un capteur à effet Hall ; dans la vue 3D, l'aimant tourne avec le palonnier et passe devant le capteur à 90°, qui le détecte.
- **robot-deux-roues** : deux moteurs, chacun commandé par un transistor PN2222A avec sa diode de roue libre ; dans la vue 3D, le robot roule tout droit puis tourne.
- **robot-step** : un montage importé du fichier `robot-mini.step` fourni à côté (châssis, servo, aimant, capteur à effet Hall) ; ses pièces sont rangées dans le projet, il s'ouvre sans rien ajouter à la bibliothèque. Le servo balaie sur la feuille, le montage reste fixe en 3D. L'aimant est à 17 mm du capteur : « rien » avec la distance de déclenchement par défaut (10 mm), « AIMANT » en la portant à 20 mm.
- **radar-ultrason** : un servo fait pivoter un télémètre HC-SR04 devant une boîte et un mur ; pendant la simulation, le curseur « distance » du capteur suit tout seul ce que voit son rayon (environ 10 cm à 0°, 23 cm à 90°, 400 cm à 180°, côté dégagé) et le moniteur série affiche chaque mesure.
- **fin-de-course-3d** : un servo fait tourner son palonnier, qui porte une came ; à 90°, le palonnier et la came poussent peu à peu le galet d'un fin de course, le contact bascule, la LED de la carte s'allume et le moniteur série affiche « ACTIONNE ».
- **led-3d** : deux LED s'allument dans la vue 3D, l'une clignote, l'autre varie en luminosité.
- **led-rvb-3d** : deux LED RVB, l'une à boîtier diffusant, l'autre à boîtier transparent et pattes courtes. Cliquez une LED, sur la feuille ou dans la vue 3D : la section « Aspect en 3D » règle son boîtier et ses pattes, pour elle seule.
- **barre-led-3d** : une barre de 10 LED ; la vue 3D montre son vrai volume (boîtier blanc à dessus noir, 10 segments). Pendant la simulation, les segments s'allument un à un puis s'éteignent, avec les couleurs de la feuille.
- **picow-3d** : une Raspberry Pi Pico W et une LED qui clignote. Cliquez la carte sur la feuille : la propriété « Barrettes de broches » (section « Aspect en 3D ») soude ou retire ses deux barrettes dans la vue 3D.

Les pièces de ces projets, sauf robot-step, sont des composants 3D de Kompix Editor (`servo`, `aimant`, `moteur-dc`, `roue`, `chassis-2-roues`, `hcsr04`, `fin-de-course`, `led`, `pico`…) : Kablix les embarque, il n'y a rien à copier dans la bibliothèque.
