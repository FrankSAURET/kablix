# Change Log

Format Calver : **ANNÉE.MOIS.incrément**, l'incrément repartant à 0 chaque mois.

[Voir en ligne](https://github.com/FrankSAURET/kablix/blob/main/CHANGELOG.md) · [View online](https://github.com/FrankSAURET/kablix/blob/main/CHANGELOG.md)

## 2026.11.6 (prochaine publication)

### Nouveauté

**Capteurs et mécanique**

- Nouveau composant **Aimant** (Béta) : fixé sur un servo, il tourne avec le palonnier pendant la simulation. Il se fixe en le glissant sur le palonnier (cercle vert sur la cible) et se détache en le reposant ailleurs. Copié avec son servo, il reste fixé sur la copie ; le servo supprimé, il se détache. Dans l'éditeur, il suit son servo quand on le déplace, le tourne ou le retourne.
- Nouvelle catégorie **Mécanique** dans la bibliothèque, pour les pièces ni électriques ni électroniques (l'aimant pour commencer).
- Le capteur à effet Hall détecte les aimants posés ou fixés sur la feuille ; un cercle vert signale l'aimant à portée.
- Nouveau composant **Fin de course** (Béta) : interrupteur à levier, contact NO ou NF au choix. En simulation, il s'actionne à la souris comme un bouton-poussoir (Ctrl+clic le garde actionné).

**Relais et transistors**

- Le relais SANYOU SRD de Kompix Editor (Béta) est simulé avec sa vraie bobine : plus gourmande que celle de l'OMRON, elle colle dès 75 % de sa tension. Sa tension de bobine se choisit dans une liste, et l'inscription du boîtier la suit (« 12VDC » à 12 V). Son contact NO est en haut, son contact NF en bas, et la liste va de 3 à 60 V.
- Un transistor fait dans Kompix Editor est simulé avec ses propres caractéristiques (NPN ou PNP, gain, tension de saturation), et non plus comme un NPN quelconque.

**Projets**

- Un projet peut emporter son montage mécanique en 3D (pièces, positions, liaisons). Kablix le conserve à l'enregistrement et signale à l'ouverture les pièces qui ne correspondent à aucun composant du schéma.
- Le nom d'une pièce du montage lui donne un rôle (`servo:Act1`, `roue:M2`, `sol`…). À l'ouverture, Kablix signale les rôles mal écrits, en double ou qui ne correspondent pas au composant du schéma.
- **Vue 3D du montage** (Béta) : le bouton « 3D » de la barre (un cube bleu entre deux flèches jaunes) montre le montage mécanique du projet en volume. Glisser pour tourner autour, molette pour zoomer ; le survol d'une pièce affiche son rôle, son repère et ses défauts. Les pièces en défaut sont en rouge. Le panneau se déplace par son titre et se redimensionne par son coin bas droit.
- La vue 3D suit la simulation : les servos (palonnier compris) et les moteurs à courant continu font tourner les pièces liées par leur rôle, et un robot à roues roule sur le sol. Un encart au bas de la vue signale les butées et les pièces non pilotées, ou « aucun défaut » quand tout va bien. Il donne aussi, dès l'ouverture, la cause des pièces en rouge. À l'arrêt, le montage revient à sa position de départ.
- Dans la vue 3D, un capteur à effet Hall du montage détecte l'aimant qui passe devant lui pendant la simulation.
- Dans la vue 3D, un capteur à ultrasons HC-SR04 du montage mesure la distance jusqu'à la première pièce devant lui ; le programme la lit comme d'habitude.
- Dans la vue 3D, un fin de course du montage s'actionne quand une autre pièce pousse son galet : le levier s'enfonce peu à peu avec elle, le contact bascule en cours de course, et tout revient au repos quand la pièce s'en va. Il s'actionne aussi quand la vue 3D est fermée.
- Cube de navigation dans la vue 3D, dessiné comme celui de FreeCAD (faces octogonales, arêtes et coins coupés) : un clic sur une face, une arête ou un coin oriente la vue ; des flèches la font pivoter ou tourner d'un quart de tour ; le bouton cible recadre le montage.
- La vue 3D montre un montage importé d'un assemblage STEP (SolidWorks, FreeCAD) par Kompix Editor : chaque pièce à sa place, dans sa couleur d'origine.
- Nouvel exemple `import-step` : un projet sans montage 3D, prêt à recevoir l'assemblage STEP fourni à côté, pour essayer l'import de Kompix Editor.
- La vue 3D montre le volume réel des composants mis à jour par Kompix Editor (roue, roulement, HC-SR04, capteur à effet Hall, afficheurs…) au lieu d'une boîte grise. Un montage qui nomme encore un `palier` le trouve sous son nouveau nom, `roulement`.
- Dans la vue 3D, la carte du schéma (Uno, Mega, Nano, Pico, Pico W, Pico 2, Pico 2 W) prend le volume de la carte 3D de Kompix Editor, avec ses trous de fixation pour l'assembler sur un châssis.
- Pico, Pico W, Pico 2 et Pico 2 W : la propriété **Barrettes de broches** ajoute ou retire les deux barrettes soudées sous la carte dans la vue 3D. Le câblage ne change pas.
- Déplacer un composant sur la feuille déplace sa pièce dans le montage 3D, à l'échelle, la feuille étant vue de dessus (l'aimant glissé le long du palonnier, le capteur rapproché…). Une vue 3D ouverte suit aussitôt, sans perdre son point de vue ; Ctrl+Z ramène la pièce.
- Dans la vue 3D, les LED du montage s'allument pendant la simulation : la LED s'éclaire de sa couleur avec un halo, à la luminosité de la feuille (PWM compris). Vaut pour la LED simple, la LED RVB, la barre de LED (segment par segment) et les NeoPixel (anneau, ruban, matrice : chaque LED à sa couleur).
- Un clic sur une pièce de la vue 3D sélectionne son composant sur la feuille et affiche ses propriétés.
- Fiche d'aide de la vue 3D, et neuf projets d'exemple dans le dépôt : un bras servo + aimant, un robot à deux roues, un montage importé d'un STEP, un radar à ultrasons (un servo fait pivoter un HC-SR04 dont la distance suit la scène 3D), un fin de course actionné par une came, deux LED allumées en 3D, deux LED RVB (boîtier diffusant et transparent), une barre de 10 LED en volume réel et une Pico W avec ou sans ses barrettes de broches.
- Kablix embarque les pièces 3D de ses exemples (LED, barre de LED, servo, aimant, capteur à effet Hall, HC-SR04, fin de course, roue, moteur, châssis, engrenage) et les quatre cartes Pico : les exemples 3D s'ouvrent complets sans rien copier dans la bibliothèque. Une pièce de la bibliothèque reste prioritaire, sauf si elle est plus ancienne que celle de Kablix.

**Éditeur**

- Un composant se renomme : champ **Repère** en tête de l'inspecteur (`R1` → `Bras`…). Les fils, les aimants fixés dessus et le montage 3D suivent ; un repère déjà pris ou mal formé est refusé ; Ctrl+Z défait le renommage.

### Modification

**Éditeur**

- L'aimant se déplace au pixel près, pour le caler précisément sur le palonnier.
- Alt enfoncé pendant le glisser déplace un composant sans aucun accrochage à la grille.
- Le bouton des explications de défaut est entièrement rouge, avec son symbole jaune par-dessus, sans contour ni bord blanc.
- Le bouton qui recadre la vue prend le dessin de Kompix Editor : quatre coins et un œil.
- Servomoteur : la propriété « Bras » s'appelle maintenant « Palonnier » (simple, double ou en croix), dans l'inspecteur comme dans l'aide.

**Vue 3D**

- Le glisser gauche fait tourner la vue sans butée : on passe par-dessus ou par-dessous le montage et on peut faire un tour complet, comme dans Kompix Editor.
- Dans la vue 3D, une pièce dont le composant de bibliothèque est plus ancien que celui qu'attend le projet est signalée dans sa bulle, avec le conseil de copier le dernier dans la bibliothèque. Les projets d'exemple à servo attendent le servo qui tourne dans le sens de la feuille.
- Un composant de bibliothèque à forme calculée prend en 3D les propriétés réglées sur la feuille : un transistor mis en boîtier TO-220 apparaît en TO-220, et non plus dans le boîtier par défaut.
- Le panneau de la vue 3D s'ouvre dans le coin de la feuille où il cache le moins les composants du montage. Déplacé à la main, il garde sa place.
- Aspect en 3D réglable depuis l'inspecteur, composant par composant : longueur des pattes de la LED et de la LED RVB, boîtier transparent ou diffusant de la LED RVB, teinte du boîtier de la photodiode et du phototransistor. Une vue 3D ouverte suit aussitôt.
- Pièces 3D embarquées remises à jour (LED à vrai dôme, HC-SR04, capteur à effet Hall, roue, châssis) ; la LED RVB, la photodiode et le phototransistor s'y ajoutent. Les inscriptions du HC-SR04 et du capteur à effet Hall restent nettes au zoom.

**LED**

- Le halo d'une LED allumée est dessiné en dégradé : même aspect, mais l'affichage reste fluide avec beaucoup de LED (jusqu'à deux fois et demie plus d'images par seconde à 300 LED).
- Les segments allumés de l'afficheur 7 segments (1, 2 et 4 chiffres) et les barres allumées du bargraphe ont désormais un halo, comme la LED, d'autant plus fort que le segment est lumineux.
- Les halos de la LED RVB, de la NeoPixel, de l'anneau, du ruban et de la matrice NeoPixel sont eux aussi dessinés en dégradé. La matrice gagne une lueur douce à la place d'un disque plein.
- Le boîtier transparent de la LED RVB se voit aussi sur la feuille, et plus seulement en 3D.

### Correction

**Capteurs et mécanique**

- L'aimant fixé sur un servo tourne de nouveau avec le palonnier pendant la simulation ; il restait immobile à sa place de départ.
- L'aimant fixé sur un servo reste toujours dessiné au-dessus de lui, même si le servo a été posé après l'aimant.
- Dans la vue 3D, le palonnier d'un servo tourne à la vitesse réglée sur le composant, comme sur la feuille ; il sautait d'un coup à l'angle demandé. Le capteur à effet Hall du montage suit ce mouvement.
- Dans la vue 3D, le palonnier d'un servo part de la même position et tourne dans le même sens que sur la feuille ; il tournait à l'envers. Le projet d'exemple bras servo + aimant montre aussi son capteur à effet Hall en 3D.
- Dans la vue 3D, un composant dont la bibliothèque n'a que le dessin à plat (le fin de course, par exemple) prend le volume embarqué dans Kablix ; il restait une boîte rouge.
- Exemple du fin de course en 3D : le bras du servo pousse vraiment le galet ; il passait juste devant.
- Fin de course dans la vue 3D : le bouton rouge s'enfonce sous le levier ; il passait au travers.
- Projet d'exemple bras servo + aimant : son montage 3D est à jour, aimant au bout du bras et capteur à effet Hall en face de 90° ; la feuille reste telle qu'elle était.
- Projet d'exemple du montage importé d'un STEP : le servo balaie sans fin au lieu de ne bouger qu'une fois, et le moniteur série affiche l'angle et l'état du capteur à effet Hall. Ses pièces sont en couleurs (le STEP n'en porte aucune) au lieu d'un bloc tout gris.
- Les composants mécaniques de Kompix Editor copiés dans la bibliothèque (capteur à effet Hall, aimant, servo…) n'apparaissent plus en double dans la bibliothèque à côté des composants de Kablix du même nom.
- Un composant de bibliothèque retouché puis réenregistré depuis l'atelier garde son volume 3D ; il le perdait jusqu'ici.
- « Ouvrir la bibliothèque de composants » ouvre l'explorateur dans la bibliothèque ; il ouvrait le dossier au-dessus, et les composants copiés là n'étaient jamais chargés.

**Contrôle du code**

- Programme MicroPython enregistré avec des fins de ligne Windows : le ruban APA102 plus long que ce que pilote le code et la boucle qui attend une broche sans rien faire sont de nouveau signalés.

**LED**

- Une LED en série avec un potentiomètre monté en rhéostat (curseur et une seule extrémité branchés) s'allume enfin : le potentiomètre règle sa luminosité, et la LED grille si sa résistance devient trop faible.
- Le halo des LED (LED, LED RVB, NeoPixel, matrice, anneau, ruban, afficheur 7 segments, bargraphe) n'est plus coupé net au bord du composant.

**Projets**

- Un projet ouvert dans Kablix et modifié par un autre outil (import STEP de Kompix Editor…) est relu aussitôt ; Kablix gardait l'ancien contenu, et l'enregistrer effaçait le travail de l'autre outil. Des modifications non enregistrées sur la feuille sont conservées : seul le montage 3D est alors repris.
- Exemple « bras servo et aimant » : le programme s'arrête aussi à 90° au retour, l'aimant est donc détecté à l'aller et au retour.

**Aide**

- Fiches des capteurs de flamme, de gaz, de son et de lumière : elles décrivent la vraie propriété « Sensibilité » (seuil de détection), le sens réel des sorties (tension analogique qui baisse quand le signal monte, sortie numérique à LOW en détection) et le réglage par le curseur du composant.
- Fiche du capteur d'inclinaison : elle ne parle plus d'une propriété disparue ; elle décrit la commande à la souris en simulation (clic maintenu, Ctrl+clic pour verrouiller).
- Fiche de l'écran OLED : elle décrit enfin le branchement en I²C et le choix de l'interface ; elle ne parlait que du SPI.
- Fiches complétées avec des réglages oubliés : servo (impulsions, vitesse), transistors, clavier matriciel, sonde logique, étiquette des appareils de mesure et de la batterie externe.
- Fiches corrigées : elles ne citent plus de propriétés inexistantes (LED, boutons-poussoirs, matrice et anneau NeoPixel, capteurs NTC et de pouls) et signalent ce qui se règle au curseur ou à la souris pendant la simulation. Valeurs de départ de la batterie externe rectifiées.

## 2026.11.5 (21 novembre 2026)

### Nouveauté

**Aide**

- Les fiches d'aide affichent les formules mathématiques (fractions, indices, exposants, lettres grecques).
- Les dessins SVG de l'aide suivent le thème de VS Code (textes et traits lisibles en thème sombre comme en clair).

### Modification

**Composants**

- LDR : nouveau modèle à éclairement de référence. Propriétés L0 (10 lx par défaut) et RL0 (résistance à L0, 100 kΩ), γ à 0,8. Les anciens projets gardent exactement leur courbe. Fiche d'aide réécrite, avec sa courbe.

**Signaler un problème**

- Le rapport retrace désormais chaque clic sur l'icône Kablix, pour comprendre les cas où elle ramène à l'Explorateur.

### Correction

**Atelier**

- Un atelier fermé pendant sa mise en place ne provoque plus d'erreur, et l'icône Kablix ouvre un atelier neuf si le précédent a disparu.

**Aide**

- Fiche du capteur DHT22 : la patte de données s'appelle DATA, comme sur le composant (elle était nommée SDA).

## 2026.11.4 (16 novembre 2026)

### Nouveauté

**Documentation**

- Kablix dans le navigateur avec GitHub Codespaces : guide et modèle prêt à copier (Kablix et la compilation Arduino installés d'office).

### Correction

**Projets**

- Un projet réenregistré sur un poste où l'un de ses composants de bibliothèque n'est pas installé garde ce composant : il ne disparaît plus, avec ses fils, à l'ouverture suivante sur un autre poste.

**Simulation Pico**

- Calculs avec retenue (nombres de 64 bits) et décalages de zéro bit : résultat juste dans tous les cas limites (émulateur du processeur RP2040 mis à jour).

## 2026.11.3 (14 novembre 2026)

### Nouveauté

**Vérification du montage**

- Ruban APA102 : un avertissement signale un programme qui pilote moins de LED que le ruban n'en a (la suivante s'allume en blanc).

**Compilation Arduino**

- arduino-cli absent : un bouton installe tout l'environnement Arduino (via l'extension Arduino VS Code IDE, installée au passage si besoin), puis relance la compilation.

**Assistance**

- Nouvelle commande « Kablix : Signaler un problème » : une description, et les journaux partent anonymisés avec, au choix, le projet et le programme.

### Modification

**Compilation Arduino**

- Servo.h, Stepper.h, LiquidCrystal.h manquants : le bouton installe d'un coup toutes les bibliothèques de base d'Arduino, comme Arduino IDE au premier lancement.

**Pico W simulée**

- La page servie par le script ne s'ouvre plus que sur cet ordinateur. Le réglage `kablix.picowServerOnLan` l'ouvre au réseau local, pour un téléphone.

### Correction

**Éditeur**

- Supprimer plusieurs éléments, ou changer une propriété sur plusieurs composants, s'annule en un seul Ctrl+Z.
- Dupliquer ne recolle plus une ancienne copie quand la sélection ne se copie pas.
- La palette ne reste plus bloquée après une pose interrompue.
- Un schéma contenant un composant inconnu s'ouvre quand même, sans ce composant ni ses fils ; un message le signale et mène au gestionnaire de composants.
- Un composant de bibliothèque installé n'est plus déclaré absent à l'ouverture d'un projet qui ne l'embarque pas.
- Un projet enregistré juste après l'installation d'un composant de bibliothèque l'embarque bien : il se rouvre entier sur un autre poste.
- Après une très longue séance, le projet n'apparaît plus « enregistré » à tort.
- Créateur de composant : les pattes choisies pour chaque rôle ne se perdent plus.
- Formules : `-2^2` vaut bien `-4`.
- Une étiquette de texte ne reste plus collée au curseur après un geste interrompu.

**Simulation**

- Générateur de fonctions : « 100 Hz » ne s'affiche plus « 1 Hz ».
- Ruban APA102 : une LED blanche à pleine luminosité s'allume bien.
- Écran LCD I²C : créer un caractère personnalisé ne décale plus le texte.
- Pico : `scan()` I²C ne fige plus la simulation après un point d'arrêt.
- Une erreur interne du moteur relance la simulation au lieu de la figer.
- Importer un projet Wokwi arrête la simulation en cours.
- Transistor : une valeur à 0 (Rds(on), Vce(sat), Vgs(th)) est respectée au lieu d'être remplacée par la valeur par défaut.
- Un composant I²C ou SPI défectueux n'empêche plus la simulation de démarrer.

**Analyseur logique**

- Modifier le câblage pendant la simulation n'efface plus la capture.
- I²C : le décodage reste affiché en zoomant au milieu d'une trame.

**Pico réelle**

- L'envoi ne reste plus bloqué quand la carte ne répond pas.
- Le fichier envoyé est bien celui qui est enregistré avant l'envoi.
- Deux envois lancés coup sur coup ne se marchent plus dessus.
- L'envoi utilise le Python choisi dans VS Code, et non plus le premier « python » trouvé sur l'ordinateur.
- Si pyserial manque, le message nomme le Python concerné et la commande exacte à lancer.

**Divers**

- Export CSV (nomenclature, journal de l'analyseur) : une cellule n'est plus lue comme une formule par le tableur.
- Les dossiers temporaires de compilation sont supprimés.
- Un `.kompix` déposé dans un dossier non approuvé n'entre plus seul dans la bibliothèque.

## 2026.11.2 (9 novembre 2026)

### Nouveauté

**Oscilloscope**

- **Position horizontale du déclenchement** : une flèche au bas de l'écran se glisse à la souris pendant la simulation. Elle place le point de déclenchement n'importe où sur la largeur, pour voir aussi ce qui précède le front.
- **Curseurs de mesure T et V** : deux cases à cocher sous l'écran font paraître deux lignes pointillées, verticales (T) ou horizontales (V). Une flèche double affiche leur écart en temps ou en tension. Les lignes se glissent à la souris pendant la simulation.

**Copie en image**

- **Sélection pendant la simulation** : le rectangle de sélection et Ctrl+A marchent aussi en simulation, même en pause. Ctrl+C copie alors le schéma en image avec les courbes en cours. Rien ne se modifie : la sélection sert seulement à copier.

### Modification

**Oscilloscope**

- **Nouveau dessin** : écran plus grand, carreaux de 20 px, boutons plus gros.

**Palette**

- En anglais, la catégorie « Passive » devient « Discretes » : transistors, diodes et LED ne sont pas des composants passifs. Même correction en espagnol et en chinois. Le français garde « Discrets ».

**Bibliothèque de composants**

- **Boîtiers TO-92 et TO-220** : la fiche d'aide écrit le nom de chaque patte sous le dessin du composant. Valable pour les transistors, le capteur à effet Hall, le LM35A, le DS18B20 et le régulateur L78SxxCV.
- **LM35A** : la fiche d'aide montre les câblages de la datasheet (températures positives seules, puis positives et négatives, avec une alimentation double ou unique) et donne un programme complet pour Arduino et pour Pico.
- **LM35A et L78SxxCV** : fiches d'aide et descriptions disponibles en anglais, espagnol et chinois.

### Correction

**Oscilloscope**

- Sur une impulsion brève et espacée (servo à 50 Hz), la courbe ne clignote plus sous 1 ms/div : le déclenchement automatique reste calé d'une image à l'autre.
- Plus de barre verticale parasite au bord droit de l'écran quand le déclenchement est calé ; le palier en cours part bien du bord gauche.

**Copie en image**

- Le rectangle de sélection prend un composant dès que son dessin visible est encadré. La patte d'araignée, plus petite que sa feuille, et ses fils manquaient à la copie.
- Les curseurs de mesure de l'oscilloscope affichés partent avec l'image copiée.

**Disposition**

- Un `.projix` placé dans le même panneau que son programme ne devient plus gris quand on clique sur son onglet, et le programme se ferme normalement.
- Un `.projix` ouvert depuis le panneau du code est ramené du côté de Kablix. Son programme ne s'ouvre plus par-dessus l'atelier, et le panneau du code n'est plus verrouillé.
- Un `.projix` resté en arrière-plan à la réouverture de VS Code charge son schéma normalement quand on l'affiche, même longtemps après.

**Transistor**

- Sur un écran de faible hauteur (petite résolution, mise à l'échelle Windows, zoom), la liste « Modèles correspondants » du sélecteur de transistor ne disparaît plus : elle garde sa hauteur et le panneau Propriétés défile.

**Entrées de la Pico**

- Une entrée réglée en `Pin.PULL_UP` que rien ne pilote lit 1, comme sur la vraie carte. Elle lisait 0 alors que le voltmètre affichait 3,3 V. Même chose pour `Pin.PULL_DOWN`, qui lit 0.
- L'interrupteur à glissière fonctionne avec la broche reliée à son commun (patte du milieu) et les côtés reliés à la masse ou au plus. Seul le montage inverse, commun à la masse, était reconnu.

**Traduction**

- L'explication affichée à côté d'une résistance grillée est en français.
- Les réglages du régulateur L78SxxCV (tension de sortie, radiateur) et du lecteur Grove RFID (mode, badge) sont traduits dans l'inspecteur.

## 2026.11.1 (4 novembre 2026)

### Nouveauté

**Compilation Arduino**

- **Bibliothèque manquante installée en un clic** : quand la compilation échoue sur un en-tête introuvable (`Servo.h: No such file or directory`), la notification propose « Installer la bibliothèque ». Kablix cherche dans l'index Arduino la bibliothèque qui fournit ce fichier et l'installe. S'il y a plusieurs candidates, il les présente dans une liste. Il relance ensuite la compilation. Utile sur les postes où l'IDE Arduino n'a jamais été ouvert avec le compte de l'élève : Servo et les autres bibliothèques « intégrées » n'y sont pas installées.

### Correction

**Débogage Arduino**

- **Points d'arrêt sans effet sur un ordinateur surchargé** : si la lecture des infos de débogage échouait, plus aucun point d'arrêt ne s'arrêtait, et ce jusqu'à la modification du croquis. Kablix fait maintenant un second essai, puis signale l'échec et retente au lancement suivant.

## 2026.11.0 (2 novembre 2026)

### Nouveauté

**Pico réelle et simulée**

- **Fichiers web d'un serveur** : l'envoi vers la carte emporte aussi les pages HTML, CSS, JS et images que le programme lit. Tout le dossier `www/` ou `static/` part, ainsi que les fichiers cités dans le code, avec leur arborescence.
- **Simulation identique à la carte** : le programme retrouve ces mêmes fichiers par `open()` et `os.listdir()` (24 Ko au maximum en simulation).
- **Même firmware sur la carte réelle** : nouvelle entrée du menu, sous « Mettre à jour le firmware du Pico (en simulation) ». Elle installe sur la vraie Pico le firmware de la simulation, après une fenêtre d'autorisation qui nomme le port ou demande de brancher la carte.
- **Bouton ■ Arrêter** dans l'onglet d'un programme MicroPython, à côté du bouton Envoyer : il arrête le programme qui tourne sur la carte et la laisse au REPL. Grisé quand aucune carte n'est branchée.

**Console et traceur**

- **Hauteur réglable** : la console du moniteur série et le traceur se redimensionnent en tirant la barre « ⋯ » juste au-dessus d'eux, comme les séparateurs de VS Code. Au survol, la barre prend la couleur des séparateurs du thème. Les espaces vides autour de la console sont réduits.
- **Icône du moniteur série** devant son titre, comme pour le traceur.
- **REPL** : lancer le REPL d'une Pico ouvre la console si elle était fermée.

**Atelier**

- **Poignées « ⋮ »** entre le canvas et les panneaux Composants et Propriétés : elles montrent où tirer pour changer la largeur. Au survol, la barre entière prend la couleur des séparateurs du thème de VS Code.

### Modification

**Atelier**

- **Marges réduites** autour du canvas et des panneaux Composants et Propriétés : plus de place pour le schéma.

**Pico réelle et simulée**

- **Boutons de la carte réservés à MicroPython** : Envoyer et Arrêter n'apparaissent que sur un `.py` d'un projet MicroPython, reconnu à son fichier `.micropico` (celui de l'extension MicroPico). Sur ces fichiers, le triangle « Exécuter le fichier Python » de l'extension Python est masqué ; le réglage `hidePythonRunButton` le rend.
- **MicroPython 1.29.0** (24 août 2026) pour les Pico, Pico W, Pico 2 et Pico 2 W. Le premier téléchargement prend désormais la dernière version publiée sur micropython.org (celle-ci en repli hors ligne).
- **Vérification du firmware activée par défaut** : le réglage `checkFirmwareUpdatesOnStartup` est coché ; sa description dit ce qu'il fait (chercher la dernière version en ligne et la proposer si elle est plus récente).
- **Moteur de simulation Pico et Pico W mis à jour** (rp2040js 1.4.1) : un programme qui lit ou écrit tout au bout de la mémoire ne fait plus planter la simulation.
- **Console de la Pico simulée, comme le terminal d'une vraie carte** : pendant un programme MicroPython, on tape directement dans la console, touche par touche, plus dans un champ séparé. `input()` lit ce qu'on tape, Ctrl-C arrête le programme et rend l'invite `>>>`. Ce qui est tapé pendant le démarrage n'est plus perdu.
- **Bannière MicroPython en couleur** : chaque lancement affiche la ligne de version de la carte puis l'invite `>>>`, comme une vraie carte. La ligne « Type "help()"… » n'apparaît plus.
- **Plus de ligne « Envoyer au microcontrôleur » sur les Pico** : on tape toujours dans la console.

**Robot araignée**

- **Câblage des servomoteurs** : l'aide de la section précise que la coxa (violet) balaie la patte au sol et que la patella (vert) la lève et la baisse.
- **Champs colorés** : dans les propriétés de la patte et du robot araignée, les zones de saisie et les cases à cocher des servos sont violettes pour la coxa et vertes pour la patella, aux couleurs du connecteur, texte blanc gras.

### Correction

**Pico réelle et simulée**

- **Caractères accentués** : le moniteur série affiche correctement les accents et symboles (é, à, €…) envoyés par un programme MicroPython ; ils sortaient déformés (« Ã© »).
- **Mise à jour du firmware** : la vérification ne trouvait jamais de version plus récente sur micropython.org et répondait toujours « à jour ». Elle propose maintenant la dernière version stable (les préversions sont ignorées).
- **Système de fichiers en simulation** : la Pico simulée démarre avec sa mémoire flash formatée, comme la vraie carte. `open('fichier', 'w')` ne lève plus ENODEV, `os.statvfs('/')` annonce la place libre, et un fichier écrit est toujours là après `machine.soft_reset()` ou Ctrl-D. `rp2.Flash()` relit ce qu'on y a écrit.
- **Pico 2 : redémarrage logiciel** : `machine.soft_reset()` ou Ctrl-D dans le REPL ne figent plus la simulation.
- **Fin de programme** : un « > » isolé ne s'affiche plus avant l'invite `>>>`, et la bannière MicroPython n'est plus avalée.

## 2026.10.3 (16 octobre 2026)

### Nouveauté

**Alimentation**

- **Régulateur de tension L78SxxCV**, dans la bibliothèque de composants : 5, 6, 8, 8,5, 9, 12, 15, 18 ou 24 V au choix dans les propriétés, avec un courant maximal. Il lui faut 2 V de marge à l'entrée. Si l'entrée est inférieure à la tension réglée + 2 V, le composant s'encadre en rouge avec un avertissement (la sortie suit alors l'entrée au lieu de tenir sa tension). ; au-delà du courant maximal, la tension de sortie s'effondre. Une diode ou une résistance en série à l'entrée fait chuter la tension, et le courant débité est reporté sur la source qui l'alimente. Il tire aussi 5 mA de courant de repos, et il chauffe : puissance dissipée, alerte « trop chaud » au-dessus de 125 °C, coupure de la sortie à 150 °C. Une propriété « Radiateur » (°C/W) le refroidit. 
- **Propriété « Label »** sur l'alimentation de laboratoire, la batterie externe USB et le générateur BF : le texte s'affiche dans le bandeau du composant, comme sur le multimètre.

**Capteurs**

- **Capteur de température LM35A**, dans la bibliothèque de composants : sortie analogique de 10 mV par °C, curseur de −55 à +150 °C. Il lui faut 4 V : en dessous (3V3 d'une Pico, Vs non câblé, chute dans une diode), la sortie reste à 0 V et le composant s'encadre en rouge avec l'explication. Avec un rail −Vs relié à Vout par une résistance, la sortie devient négative : un multimètre ou l'oscilloscope lit la tension négative (l'entrée de la carte lit 0 V).

**Ruban de LED**

- **Ruban de LED extensible**, Nombre de LED au choix (1 au minimum, pas de maximum) et protocole au choix : un fil WS2811 (ordre RVB), un fil WS2812(B) / SK6812 (ordre VRB), SPI APA102 ou SPI WS2801, avec 3 ou 4 broches selon le cas. Les quatre sont simulés ; le SPI est lu sur le bus SPI matériel de la carte. Pause de 300 µs en fin de trame pour le un fil, pause d'horloge de 500 µs pour le WS2801. Le WS2801 a une propriété « Ordre des couleurs » (RVB, BRV, VRB).

**Schéma**

- **Connecteur sur les textes libres** : propriété « Connecteur » dans l'inspecteur. Le trait prend la couleur de fond de l'étiquette, sans transparence. 
- **Les textes libres tournent** : touches + et − (pas de 45°) ou boutons ↺ ↻ de l'inspecteur (quart de tour), seuls ou en sélection multiple.

**Grove Shield Pico**

- **Brochage complet avec le bouton ꓘ** : le schéma des connecteurs Grove et des GPIO s'affiche en surimpression du shield, comme sur les cartes Arduino et Pico.

### Modification

**Pico réelle**

- **Envoi d'un programme** : à la fin du transfert, la carte redémarre toute seule et lance `main.py`. Plus besoin de la réinitialiser à la main.

**Code du projet**

- **Choix d'un fichier `.ino`** : si le fichier n'a pas le nom de son dossier, un message d'erreur bloquant l'explique et le fichier n'est pas associé (Arduino refuse de compiler un croquis dans ce cas).

**Instruments**

- **Multimètre** : la valeur affichée est un peu plus petite, pour que « -49,9 mA » tienne dans l'écran avec une marge à droite.

### Correction

**Schéma**

- **Nouveau projet avec un seul texte libre** : à la fermeture de VS Code, il est désormais proposé à l'enregistrement (il était considéré comme vide et perdu sans question).
- **Nouveau projet enregistré sous le nom du code** : fermer VS Code ne réclame plus l'enregistrement d'un « Nouveau projet » déjà enregistré.

**Alimentation**

- **Deux alimentations en série** (montage symétrique ±5 V) ne déclenchent plus un faux « courant limite ».
- **Alimentation ou régulateur sur une entrée analogique** : la sortie d'un 78xx branchée sur A0 (ou sur GP27 par un pont diviseur) est enfin lue par le programme, au lieu de toujours donner 0 V.

## 2026.10.2 (11 octobre 2026)

### Nouveauté

**Analyseur logique**

- **Un seul bouton de capture, au centre des flèches** : ■ tant que la capture tourne, ↻ une fois arrêtée ou pleine, sans texte. ■ arrête la capture seule, pas la simulation : la mesure reste telle quelle et un déclenchement réglé après coup se cherche dans ce qui est capturé. ↻ repart d'une capture vide.
- **Flèches de trame « différente »** : de part et d'autre, ⏮ ⏭ dans une autre couleur du thème, qui ne s'arrêtent que sur une trame différente de sa voisine. Si toutes les trames sont identiques, elles ne bougent pas et un bandeau en gras annonce « Toutes les trames sont identiques ».
- **Boutons ⇤ ⇥** aux deux bouts des flèches : amènent le début ou la fin de la capture au bord de la vue, zoom inchangé.
- **Case « Ouvrir l'analyseur dans une nouvelle fenêtre »** dans les propriétés des sondes logiques : la même pour toutes les sondes, posées ou à venir, enregistrée dans les réglages globaux de l'utilisateur.

**Mise au point**

- **Points d'arrêt complets, sur Arduino comme sur Pico** : les trois variantes de VS Code (clic droit dans la gouttière) sont prises en compte. *Expression* : arrêt seulement si elle est vraie, en C sur Arduino (variables globales, cases de tableau, champs de structure) et en Python sur Pico (variables globales et locales de la fonction). *Nombre d'accès* : `5` arrête au 5ᵉ passage, `>5`, `<=5`, `%3`… *Message de journal* : la simulation ne s'arrête pas, le message (`compteur = {compteur}`) s'écrit dans la sortie « Kablix — Logpoints ». Une expression erronée est signalée une fois dans cette même sortie au lieu d'arrêter.

### Modification

**Analyseur logique**

- **Les flèches ⏮ ⏭ du milieu parcourent toutes les trames**, répétitions identiques comprises (DHT, DS18B20, I²C relu…). Le saut des répétitions passe aux flèches de couleur, remplies du bleu du bouton « Noms » de la barre d'outils quand une de ses cases est cochée. ⇤ ⇥ ⇼ ⤓ sont plus gros et en gras.
- **DHT : les flèches ⏮ ⏭ se calent sur la PRESENCE** du capteur et sur les ~5 ms utiles de la trame, au lieu de garder un zoom que les 18 ms du départ rendent illisible. Le déclenchement « début de trame » s'y arrête aussi.
- **« Toute la capture » et « Suivre en direct » deviennent ⇼ et ⤓**, après un séparateur ; les listes Échantillonnage et Profondeur gardent une largeur fixe.
- **Une sonde branchée sur un fil prend la couleur de ce fil**, ou la plus proche encore libre : posée sur une patte déjà câblée ou reliée par un cordon, elle devient ambre sur un fil jaune, orange sur un fil orange, bleue sur un fil bleu. Noir, blanc et gris n'ayant pas d'équivalent, elle prend alors la première couleur libre.
- **Décodage I²C plus clair** : côté SDA, la liste SCL propose les numéros de GPIO, la broche voisine par défaut. Côté SCL, le panneau ne montre plus que le bus et de quoi ôter le décodage. La case « Bits » devient « Bit ».

**Mise au point**

- **Pico : le panneau Variables ne montre plus les objets** (bus I²C, PWM, objets de bibliothèque), qui n'apprenaient rien. Une broche reste affichée par son état, 0 ou 1.

**Multimètre**

- **L'unité (V, A) de l'écran ne touche plus le bord droit**, elle est décalée de 2 px vers la gauche.

### Correction

**Générateur BF**

- **Une LED + une résistance branchées sur un GBF ne s'allumaient jamais.** La LED est maintenant alimentée par l'onde du générateur (sa résistance de sortie de 50 Ω comprise). À partir de 5 Hz elle brille de son courant moyen sur une période ; en dessous elle clignote. Une crête sous le seuil de la LED (1,8 V pour une rouge) la laisse éteinte, un courant de crête de plus de 35 mA la grille, et montée à l'envers elle ne conduit que sur l'alternance négative. Au réglage d'usine (sinus 1 kHz, 5 Vpp, sans décalage) elle brille donc faiblement : ajouter un décalage positif pour l'éclairer pleinement.

**Analyseur logique**

- **Le bus I²C restait plat** : SDA et SCL ne bougeaient pas, l'analyseur attendait son front de déclenchement pour toujours. Les échanges s'affichent et se décodent maintenant sur Arduino comme sur Pico.
- **À l'arrêt de la simulation, les sondes reliées par un fil redevenaient grises.** Elles gardent leur couleur.
- **Un décodage I²C posé depuis la voie SCL ne décodait rien** : elle était prise pour SDA. Posé depuis SDA ou SCL, le décodage range maintenant chaque ligne à sa place et trouve l'autre tout seul ; la voie SDA n'est plus proposée comme horloge.

**Mise au point**

- **Arduino : un point d'arrêt conditionnel s'arrêtait à chaque passage**, la condition étant ignorée. Elle est maintenant évaluée.
- **Un point de journalisation (« Message de journal ») arrêtait la simulation** comme un point d'arrêt ordinaire, sur Arduino comme sur Pico.

**Projets**

- **Revenir sur un projet déjà ouvert ne montrait pas son programme.** Un clic sur le .projix, dans l'explorateur ou sur son onglet, ramène maintenant aussi son code au premier plan, et le rouvre s'il avait été fermé.

**Code MicroPython**

- **`machine` et `time` restaient soulignés dans un programme Pico.** Un réglage refusé par VS Code interrompait la mise au point automatique de l'analyse de code : elle va maintenant jusqu'au bout.

## 2026.10.1 (5 octobre 2026)

### Nouveauté

**Succès (badges)**

- **16 badges** dans un panneau 🏅 (entrée « Succès » du menu hamburger, qui ne liste que les badges obtenus), en deux familles. *Preuve de maîtrise* : Loi d'Ohm, Niveau logique (capteur 5 V lu par une carte 3,3 V à travers un pont diviseur), Bus maîtrisé (trame I²C décodée), Sans attendre (pas de `delay()`), Interruption, Économe (moins de 1 mA), Le bon calibre (moteur par transistor), Trois protocoles. *Effort et processus* : Premier nuage de fumée, Deux fois, Chercheur de panne, Au pas à pas, À l'instrument, Persévérant, Au propre, Documenté. Chacun dit ce qu'il atteste ; une annonce s'affiche à l'obtention, puis disparaît au bout de 5 secondes ou au premier clic.

**Linter électronique**

- **Le code est relu face au schéma** à chaque ▶ : `analogWrite` sur une broche sans PWM, broche lue sans `pinMode`, broche lue ou pilotée alors que rien n'y est branché, composant câblé sur une broche que le code n'utilise jamais. Fonctionne en Arduino et en MicroPython. Le constat entoure en rouge la carte (ou le composant), avec une étiquette qui explique, et la console cite la ligne. La simulation n'est jamais bloquée. En cas de doute (numéro de broche calculé, bibliothèque tierce, shield, platine), Kablix se tait.
- **Réglage `kablix.lintCode`** : coupe la relecture (activée par défaut).
- **Broche en l'air visible** : une entrée lue sans rien de branché oscille au hasard pendant la simulation, comme une vraie broche flottante. L'élève voit le défaut au lieu de le lire.
- **Boucle bloquante signalée** : `while (digitalRead(2) == LOW);` (ou `while b.value() == 0: pass`) dont la broche reste 3 secondes simulées au niveau qui retient la boucle, sans rien d'autre qui bouge, entoure la carte en rouge et renvoie vers les interruptions. Seules les boucles à corps vide sont examinées.

**Résistances**

- **La résistance rougit avant de griller** : dès que la puissance dissipée dépasse la moitié de ce que son boîtier admet, le corps se colore et se pare d'un halo, de plus en plus fort jusqu'à la limite. Le seuil suit la propriété puissance (une ¼ W à 0,2 W est rouge, une 10 W dans le même montage reste froide). Indicateur « puissance dissipée / admissible », pas une thermique détaillée.

### Modification

**Linter électronique**

- Une broche analogique est nommée par son numéro puis son nom : « broche 14 (A0) » au lieu de « broche A0 » seul (« 54 (A0) » sur un Mega).

**Interface**

- **Les boutons de Kablix sont sur fond blanc**, quel que soit le thème de VS Code : barre d'outils, nom du fichier de code, commandes du schéma et bouton de vitesse de simulation (lapin, aigle…).

### Correction

**Linter électronique**

- **La broche en cause est signalée** : une pastille rouge pulse sur la broche de la carte visée par le constat (y compris la boucle bloquante), même quand le cadre rouge entoure le composant câblé. Une **flèche** la désigne, et l'étiquette d'explication se range contre elle, au bout de la flèche, au lieu du bord de la carte.
- **Les messages de défaut quittent la barre d'état** : erreurs du code (linter, boucle bloquante) et défauts de simulation (capteur Hall non alimenté, ampèremètre en court-circuit, diode de roue libre, moteur, relais, puce mal alimentée, batterie faible, lecteur UART sur Pico, câblage…) s'affichent dans la partie basse du panneau Variables, qui se déplie si besoin. Placés tout en haut du panneau, en rectangles aux coins arrondis bleu clair ; seuls les messages **destructeurs** (composant ou carte grillés) sont en jaune sur rouge. Il en va de même pour les étiquettes posées sur le schéma et pour la flèche de broche. Les raisons d'arrêt (alimentation refusée, batterie vide) restent dans la barre d'état.

**Simulation**

- Un petit pavé jaune vide n'apparaît plus au démarrage (zone d'annonce des badges).
- L'explication d'un défaut ne recouvre plus la broche en cause : elle se replace une fois le schéma affiché.

**Compilation**

- Le résumé de la première erreur du compilateur affiche le bon nom de fichier quel que soit le style du chemin (Windows ou Linux).

## 2026.10.0 (3 octobre 2026)

### Nouveauté

**Piles, batteries et autonomie**

- **Piles dans la bibliothèque** : 4 × AA, 9 V, CR2032 et LiPo 1S, à installer depuis **⚙ Gérer les composants**. Capacité réglable, tension qui baisse avec la charge (courbe au traceur). Elles ont leur propre catégorie dans la palette, **Piles / Batteries**, avec le Power bank. Elles sont validées : plus de statut expérimental.
- **Le Power bank a une capacité et se vide** : il alimente la carte par 5V, VSYS ou VBUS, sa jauge suit la charge, le traceur montre sa charge et son autonomie. Vide, il éteint la carte et la barre d'état dit au bout de combien de temps. Sa capacité par défaut est de 5000 mAh (une vraie batterie externe Li-ion 5 V / 2,1 A), et il se vide un peu plus vite que le courant délivré ne le laisse penser : la conversion de tension a une perte.
- **Le robot araignée a sa propre batterie** : elle se vide de sa consommation (Pico W, PCA9685, servos), comme un Power bank. Rien à câbler, elle n'alimente que le robot.
- **Alerte de charge basse** : sous 15 % de charge restante, le Power bank ou la batterie du robot araignée le signale dans la barre d'état.
- **Une alimentation inadaptée est refusée** : hors de la plage de l'entrée (VIN 6,2 à 20 V, 5V 4,5 à 5,5 V, VSYS et VBUS 1,8 à 5,5 V), la carte ne démarre pas et la barre d'état dit pourquoi. Une CR2032 ne fait pas tourner une Uno, une LiPo ne passe pas le régulateur de VIN. Une pile qui s'use sous le seuil éteint la carte en route.
- **Une pile 9 V grille la Pico** : VSYS et VBUS n'ont pas de régulateur protecteur, contrairement à VIN et 5V. Une pile 9 V dessus détruit la carte pour de bon au lieu de simplement refuser de démarrer.
- **Pile ou batterie en court-circuit : elle explose, et une mise en garde s'ouvre** : la simulation s'arrête, la pile (ou le Power bank) explose sur le montage, et une page de mise en garde sur les piles et batteries recouvre l'écran à chaque fois ; elle ne se ferme qu'après 15 secondes de lecture.

**Consommation et veille**

- **Consommation de la carte au traceur** : deux courbes à chaque lancement, sans une ligne de code : le courant de la carte (mA) et la charge consommée (mAh). C'est la carte réelle qui est mesurée : une Uno endormie garde 31 mA, une Pico en `lightsleep()` descend à 1,3 mA.
- **La mise en veille d'un µc est prise en compte** : `sleep_cpu()` ou *LowPower* sur Arduino (power-down, power-save, standby), `machine.lightsleep()` sur Pico. `delay()` et `time.sleep()` laissent la puce éveillée, comme en vrai.
- **Tests `consommation-uno` et `consommation-pico**` : une carte qui alterne veille et réveil, sur une batterie d'1 mAh.

**Traceur**

- **Fenêtre et vitesse libres** : la fenêtre se tape en heures, minutes, secondes (`1h30`), la vitesse de simulation se tape en % (jusqu'à 10 000 %), et les graduations de temps du traceur suivent le temps simulé du montage, accélération comprise. De quoi suivre une pile qui se vide.

**Simulation**

- **Simulation sans code** : ▶ lance le montage même sans fichier de code ni éditeur ouvert. Le microcontrôleur tourne à vide, le reste (alimentations, piles, multimètre, composants passifs) se simule. Sans carte posée sur le schéma, la simulation démarre aussi.

**Composants**

- **Trois MOSFET « niveau logique »** : IRL540N (100 V, 0,044 Ω, 30 A), IRLZ34N (55 V, 0,035 Ω, 30 A) et IRL1004 (40 V, 0,0065 Ω, 130 A), en TO-220, Vgs(th) maximal 2 V. Ils s'ouvrent sous les 3,3 V d'une sortie de Pico, là où l'IRF530 (3,5 V) reste bloqué.

### Modification

**Transistors**

- **Vgs(th) max et puissance maximale** : la liste du sélecteur et la ligne du modèle posé donnent la tension de seuil de grille maximale (MOSFET) et la puissance maximale dissipée (tous), avec une propriété « Puissance max » à régler. Le BS170 passe à 3 V et l'IRF530 à 4 V, valeurs maximales de leurs fiches.

**Gestionnaire de composants**

- **« Béta » remplace « expérimental »** sur la pastille des composants pas encore validés.

**Chargement**

- **L'atelier et l'analyseur logique s'ouvrent plus légers** : seules les traductions de la langue de VS Code sont chargées, et non plus celles des quatre langues.

### Correction

**Affichage et analyseur logique**

- **Symétrie horizontale** : les écritures gravées sur un composant (noms de broches, touches…) restaient inversées après un retournement, même quand le composant lui-même redevenait lisible.
- **Analyseur logique : la bulle de survol revient** : un décodage replié (`0xF0` pour `0xF0 SEARCH ROM`, `0x48` pour `adr 0x48 W`) ou sans place pour s'écrire donne son texte entier au survol, pour tous les protocoles.

**Pico 2**

- **Un programme chargé en mémoire vive ne plante plus la Pico 2**, programme de démonstration compris.

## 2026.9.7 (29 septembre 2026)

### Nouveauté

- **Kablix parle espagnol et chinois simplifié** : interface, messages, réglages, aide des composants, guide d'utilisation et README. La langue suit celle de VS Code. Les composants de la bibliothèque sont traduits aussi : mettez-les à jour depuis **⚙ Gérer les composants**.
- **Signal des composants au démarrage** : une notification prévient quand un composant installé a une version plus récente dans le dépôt, ou quand de nouveaux composants y sont apparus.
- **Le projecteur DMX PAR 38 lit son quatrième canal**.
- **Bouton Analyseur dans la barre de simulation** : il rouvre l'onglet de l'analyseur logique après une fermeture, avec sa dernière mesure. Il n'apparaît que si une pince est posée sur le schéma et que l'onglet est fermé.
- **Tensions dans la marge de l'analyseur logique** : face aux deux niveaux de chaque courbe.
- **Marqueurs M1 et M2 dans l'analyseur logique** : ils attendent à gauche de la barre de temps. Glissés sur les courbes, ils se collent au front le plus proche et tracent un trait de leur couleur. Posés tous les deux, une flèche donne la durée qui les sépare.
- **Bouton de rappel des marqueurs M1 et M2** : une flèche tout à gauche de leur marge les ramène à leur place de départ, quand un zoom les a fait sortir de la vue.
- **Marqueurs de fenêtre F1 et F2 dans l'analyseur logique** : Sous M1 et M2, avec leur flèche de rappel. Posés, ils tracent entre eux un cadre vide qui couvre toutes les courbes. Le cadre se règle par rapport au déclenchement : ⏮ ⏭ le posent au même endroit de la trame atteinte, même après avoir fait glisser la courbe. On vérifie ainsi le même endroit d'une trame à l'autre.
- **Les commandes 1-Wire ont leur couleur dans l'analyseur logique** : la commande ROM (`MATCH ROM`, `SKIP ROM`…) et la commande de fonction (`CONVERT T`, `READ SCRATCHPAD`…) s'écrivent sur fond rose, à part des octets d'adresse et de données, en bleu.
- **Bulles d'aide dans la marge de l'analyseur logique** : la pastille, les boutons T et P et les marqueurs disent ce qu'ils font au survol. T et P disent aussi leur réglage.
- **Courbes de l'analyseur en image SVG** : le menu ☰ de l'onglet les copie au presse-papier en image, à coller dans Word comme dans Inkscape (« Copie SVG »), ou les enregistre dans un fichier (« Exporter SVG »), au zoom affiché. M1 et M2 posés, l'image va de l'un à l'autre.
- **Flèches ⏮ ⏭ dans l'analyseur logique** : elles amènent le début de la trame décodée précédente ou suivante au bord gauche, sans changer le zoom. Les trames répétées à l'identique sont sautées.
- **Profondeur de capture réglable dans l'analyseur logique** : 5 k, 15 k, 60 k, 250 k ou 1 M fronts par voie, avec la durée couverte estimée à côté de chaque choix. Le projet garde le réglage.
- **Bouton ↻ Relancer la capture dans l'analyseur logique** : il efface la mesure et repart à zéro sans arrêter la simulation, déclenchement réarmé.
- **Déclenchement sur début de trame pour tous les protocoles** : sur une voie décodée, le menu T propose `Frame start`.
- **Octets en hexadécimal ou en décimal** : le panneau de décodage de l'analyseur propose le choix, pour tous les protocoles. L'hexadécimal reste le défaut.
- **Affichage binaire dans l'analyseur logique** : la case `Bits` du panneau de décodage écrit chaque bit (`0` ou `1`) sous le créneau qui le porte, séparé du suivant par un trait pointillé posé sur les fronts. Elle vaut pour tous les protocoles.
- **Le décodage DMX512 détaille chaque trame** : `BREAK`, `MAB`, `START code`, puis pour chaque canal son `Start`, sa valeur en hexadécimal (`c1=0xC8`) et son `STOP`, avec les `PAUSE` et le `MBB` entre les créneaux.

### Modification

- **Grove DMX512 (composant 2026.9.2) : une pince posée sur `−` montre le signal inversé**. Cocher « Inverser » sur cette voie la remet à l'endroit pour la décoder.
- **Grove DMX512 (composant 2026.9.3) : les voies `+` et `−` de l'analyseur affichent `3,7 V` et `1,1 V**`, les tensions de sortie de l'émetteur de ligne SN75176A. La voie `SIG` garde celles de la carte.
- **L'export CSV de l'analyseur passe dans le menu ☰ de l'onglet**, à côté de la copie et de l'export SVG. M1 et M2 posés, il ne garde que la mesure comprise entre eux, encadrée par le niveau de chaque voie à M1 et à M2.
- **L'export CSV donne une colonne par voie**, toutes les pinces comprises, lues comme à l'écran. Chaque front tient sur deux lignes au même instant : un tableur trace des créneaux droits.
- **Le panneau Variables se replie au lancement quand un analyseur logique s'ouvre**, se déplie à chaque pause du débogage, et se rouvre à l'arrêt.
- **« Repos haut » devient « Inverser »** dans le menu d'une voie de l'analyseur.
- **Capture pleine : l'analyseur dit la durée gardée**, avec la profondeur, et non plus l'heure de la simulation. Une capture relancée plus tard annonce la même durée.
- **Analyseur logique : sans déclenchement, un décodage pose la vue sur la première trame.** Elle n'en bouge plus pendant la capture, au lieu de courir après la fin d'un bus qui parle sans arrêt (DS18B20 lu en boucle). Rien n'est enregistré dans le projet : régler un déclenchement reprend la main.
- **L'infobulle « Échantillonnage » précise** qu'il ne change pas la durée de la capture.
- **Les niveaux 0 et 1 à gauche des courbes de l'analyseur logique sont en gras**, 0 en rouge et 1 en vert (le vert des départs de décodage).
- **Le message gris sur les courbes passe à la ligne** quand l'onglet est étroit.
- **Le texte sous les courbes de l'analyseur est plus grand et en gras.**
- **Le départ est en vert et l'arrêt en rouge sous les courbes de l'analyseur**, pour tous les protocoles. Les données passent au bleu et les erreurs au magenta.
- **Un caractère UART se découpe comme sur le fil** : `Start`, valeur, `STOP`. Une erreur de parité ou de cadrage se pose sur le bit fautif, et la valeur reste affichée.
- **Le décodage DHT11/DHT22 s'écrit sur deux lignes** : les cinq octets, chacun dans sa case, puis l'humidité, la température et la somme cochée sous leurs octets. La température du DHT11 s'écrit au dixième (`22,0 °C`).
- **Les bits 1-Wire de l'analyseur vont d'un créneau au suivant** : avec la case `Bits`, chaque bit occupe tout son slot, jusqu'au creux du bit suivant, sans trou entre deux bits. Le dernier bit d'une salve garde les 60 µs de la norme.
- **Simulation du Pico : moteur rp2040js 1.4.0.** Les horloges du processeur et des périphériques suivent les réglages du programme.

### Correction

- **L'icône des fichiers `.projix` n'a plus de fond vert** dans l'Explorateur Windows. Une icône déjà installée est remplacée au lancement suivant de Kablix.
- **Les variables Arduino sont de nouveau visibles en pause de débogage.**
- **Le pas à pas Arduino ne saute plus de lignes.** Au début de `loop()`, tout le corps de la fonction passait d'un coup. Une pause pendant un `delay()` montre la ligne qui l'appelle.
- **Pico : `machine.freq()` ne dérègle plus la PWM.** Un servomoteur réglé après un changement de fréquence prenait une mauvaise position.
- **L'UART du Pico tourne à la vitesse réglée par le programme MicroPython.** Les octets partaient plus de deux fois trop vite.
- **Pico 2 : les créneaux 1-Wire gardent leur durée.** Pendant l'écriture d'un octet, certains « 1 » du programme duraient 22 à 50 µs au lieu de 10 : le capteur les lisait « 0 ». La capture de l'analyseur logique montre maintenant les mêmes créneaux que sur le Pico 1.
- **Les propriétés d'une sonde logique ne s'affichent plus en plusieurs exemplaires** quand on la pose sur une patte. Même correction pour l'interrupteur 3V3/5V du Grove Shield et les bascules dessinées sur les composants.
- **Plusieurs pinces sur un même signal tracent toutes.** Sur une carte DMX, les pinces posées sur `SIG`, `+` et `−` remontent à la même broche : seule la dernière montrait la trame, les autres restaient plates.
- **Pico : une trame DMX s'affiche avec ses vrais canaux.** Sous plusieurs pinces reliées à la même broche, chaque octet était compté plusieurs fois : 4 canaux devenaient 17, dans le désordre.
- **Le DMX de la bibliothèque DmxSimple se décode trame par trame.** Son `BREAK`, plus court que la norme, n'était pas reconnu et toutes les trames se fondaient en une seule. Il est lu et l'étiquette donne sa durée (`BREAK 76,6 µs < 88 µs`).
- **Le DMX d'un Pico programmé sans bibliothèque se décode canal par canal.** L'analyseur n'y voyait que des pauses et des erreurs de cadrage.
- **Le décodage 1-Wire nomme la réponse du capteur au `RESET` (`PRÉSENT`).** Elle s'affichait en erreur « 1 bits » juste après le `RESET`.
- **Le décodage 1-Wire lit juste la réponse du DS18B20.** Ses bits à 0 passaient pour des 1 : la température lue était fausse et le CRC en erreur.
- **Le décodage 1-Wire nomme les commandes après `SKIP ROM` ou `MATCH ROM**` : `CONVERT T`, `READ SCRATCHPAD`…
- **Le décodage 1-Wire ne change plus quand on fait glisser la courbe.** Dès que le début d'une transaction sortait à gauche, les octets devenaient faux et `READ SCRATCHPAD` disparaissait.
- **Changer le déclenchement de l'analyseur ne fait plus disparaître la courbe**.
- **La vue de l'analyseur ne saute plus pendant la capture** quand son onglet s'ouvre avec la simulation : elle se pose sur le déclenchement et y reste.
- **Le déclenchement tombe sur un front affiché** quand l'analyseur échantillonne. Il était posé sur le front réel, parfois plusieurs millisecondes avant le front dessiné, et « montant » ou « descendant » semblait sans effet.
- **Déplacer l'onglet de l'analyseur vers une autre fenêtre (un second écran) ne fait plus disparaître les courbes.**
- **L'analyseur garde son zoom** quand on déplace son onglet ou qu'on change un réglage (déclenchement, protocole…).
- **L'analyseur logique ne se fige plus** sur une longue capture décodée vue en entier : zoom, marqueurs et déclenchement restaient bloqués jusqu'à la réouverture de l'onglet.
- **L'instant lu au curseur de l'analyseur reste lisible sur la barre de temps**.
- **La barre de temps de l'analyseur suit le zoom.** Zoomé loin dans une longue capture, toutes les graduations s'écrivaient `12,346 s`. Elles passent en millisecondes ou en microsecondes ; la première donne l'instant entier, les suivantes leur écart (`+50 µs`). L'instant lu au réticule garde tous ses chiffres utiles.
- **Rouvrir un projet avec l'analyseur ouvert ne double plus sa capture.**
- **Ouvrir une deuxième fenêtre de VS Code n'efface plus la mesure de l'analyseur logique en cours dans la première.** L'export CSV restait incomplet.

## 2026.9.5 (24 septembre 2026)

### Nouveauté

- **Un analyseur logique.** Une nouvelle **sonde logique** — un petit grip-fil — se **pose** sur la pastille d'une broche, éventuellement sans aucun fil, ou s'y relie par un cordon. L'analyseur **décode l'I²C (TWI), le SPI, l'UART, le 1-Wire, les capteurs DHT11/DHT22 et le DMX512** — octets et repères de trame s'écrivent sous les créneaux. L'analyseur logique est pour l'instant **expérimental** : son interface et ses décodages peuvent encore changer.
- **La mesure de l'analyseur logique s'exporte en CSV.** Le bouton « Export CSV » de l'onglet enregistre tous les fronts mesurés depuis le lancement : temps, voie, broche, nom et niveau. Il marche aussi en pleine simulation.
- **Une ligne « Paramètres » dans le menu hamburger** : elle ouvre les réglages de Kablix.
- **L'aide a un sommaire** et **un moteur de recherche**. **Les sections de l'aide se replient**.
- **La bibliothèque et le panneau Propriétés/Variables se replient** par la petite flèche de leur bord.
- **La bibliothèque se replie au démarrage de la simulation** et se rouvre à l'arrêt. Un réglage désactive ce comportement.
- **Un générateur BF.** Il sort un **sinus**, un **triangle** ou un **carré**, de **1 Hz à 1 MHz**, jusqu'à **10 V** de crête, avec **décalage continu** de −5 à +5 V et **rapport cyclique** de 0 à 100 %. Le rapport cyclique déforme le carré **et** le triangle, jusqu'à la dent de scie.
- **La platine d'essai montre ses liaisons internes.** Le bouton « K » d'une platine dévoile les lamelles de cuivre cachées sous les trous.
- **Un capteur de température DS18B20**, à télécharger dans la bibliothèque de composants, en deux versions : le boîtier TO-92 et la sonde étanche sur câble. Un curseur règle la température de −55 à +125 °C, et le capteur répond pour de bon en 1-Wire : plusieurs capteurs se branchent sur le même fil, chacun avec son adresse.
- **La valeur d'un curseur de simulation se tape au clavier.** Un double-clic sur le curseur, ou sur le nombre affiché à côté, ouvre un champ : le point et la virgule y valent pareil. Un curseur de 44 px ne permettait pas de viser 25,5 °C sur une course de 180 degrés.
- **L'analyseur logique se parcourt aux flèches.** Les boutons ◀ ▶ de la barre, ou les touches ← →, reculent ou avancent d'une demi-fenêtre sans changer le zoom.
- **Une voie masquée de l'analyseur se réaffiche.** Un bouton de la barre, avec le nombre de voies masquées, les fait toutes revenir.

### Modification

- **Le gestionnaire de composants montre les images en entier**.
- **Kablix retrouve l'arduino-cli installé par l'extension Arduino VS Code IDE**.
- **Une commande « Kablix : Détecter à nouveau arduino-cli »** relance la recherche sans redémarrer l'éditeur. Quand rien n'est trouvé, le message liste les emplacements consultés.
- **Le panneau Variables montre les tableaux, les structures et les pointeurs** en C/Arduino. Chaque case et chaque champ a sa ligne, nommée comme on l'écrit (`notes[0]`, `p1.x`). Seules les variables simples apparaissaient jusqu'ici.
- **Le panneau Variables montre aussi les variables `static` déclarées dans une fonction**, sous le nom `loop::memo`. Elles n'apparaissaient pas du tout auparavant.
- **Les variables qu'on ne peut pas suivre sont nommées** sous le panneau, avec la raison et le remède, au lieu d'être simplement absentes. Elles s'écrivent maintenant **une par ligne**, la variable d'abord et sa fonction ensuite (`valeurCtn -> loop()`), suivies du remède en clair.
- **Un segment de fil se déplace au glisser**, perpendiculairement à sa direction. Les segments voisins suivent, le reste du tracé ne bouge pas.
- **L'aide d'un fil sélectionné détaille le glissement d'un segment** et ce que Ctrl y change.
- **Le tableau des composants du README suit les catégories de la palette**.
- **La liste des composants téléchargeables est illustrée**.
- **Le projecteur DMX PAR 38 montre son bloc de LED éteint.** La face était transparente et ses LED presque invisibles ; elle reçoit un fond blanc grisé et les LED s'y dessinent en gris clair bombé. Allumées, elles prennent toujours la couleur reçue.
- **Une voie de l'analyseur posée sur une broche Arduino numérotée s'appelle « Broche 9 »**, et non plus « 9 ».
- **Le choix de couleur des voies de l'analyseur est retiré.** Chaque voie garde la couleur de sa pince.
- **L'analyseur logique est en français** : barre d'outils, menus des voies, messages et noms de voie. La sonde logique et ses couleurs aussi.
- **Les annotations des décodeurs suivent la langue de VS Code.** Elles restaient en français pour tout le monde. Les mesures du DHT22 s'écrivent avec une virgule en français (`56,7 %HR`).

### Correction

- **Les composants de la bibliothèque officielle ne demandent plus votre autorisation.** La question « ce composant exécute du code d'une source distante » était posée pour les composants publiés avec Kablix, au même titre que ceux d'un dépôt inconnu. Elle reste posée, elle, pour toute autre source.
- **Un composant posé depuis la bibliothèque en pose un seul.** Un clic un peu vif, ou deux clics de suite, en déposait parfois deux ou trois exactement l'un sur l'autre : on n'en voyait qu'un, mais les propriétés affichées étaient celles d'un autre. Deux composants posés sans bouger la souris se rangent maintenant en escalier.
- **Une carte attaquée au-dessus de sa tension d'entrée grille**, explosion et explication à l'appui : 3,6 V pour un Pico, dont les GPIO ne tolèrent pas le 5 V, 5,5 V pour un Arduino. Le sommet **et** le creux du signal comptent. Un pont diviseur, lui, ne grille rien — c'est justement la bonne façon d'attaquer un Pico en 5 V.
- **Un projet rouvert utilise la version installée de ses composants de bibliothèque**, et non plus la copie, parfois ancienne, enregistrée avec lui.

## 2026.9.4 (13 septembre 2026)

### Nouveauté

- **Deux résistances de puissance.** Un **boîtier aluminium à ailettes** et un **boîtier céramique**, 10 W chacun, se choisissent dans les propriétés de la résistance. À cette taille la valeur est **écrite** dessus, puissance en tête : `10W 4R7`.
- **Une résistance peut partir en fumée.** Nouvelle propriété **puissance** — ¼ W pour la petite, 10 W pour les deux boîtiers. Au-delà, elle explose et l'étiquette dit quoi corriger.

### Modification

- **Un double-clic sur une étiquette la rouvre en écriture**, sans passer par la barre d'outils.
- **Les étiquettes se sélectionnent au rectangle**, comme les composants, et tout ce qui est pris se déplace ensemble.
- **Un clic droit quitte l'outil étiquette.**
- **Les schémas internes de cinq composants corigés** : photodiode, LED, les trois afficheurs 7 segments, la barre de LED et le potentiomètre à glissière.

### Correction

- **Copier depuis une étiquette de texte fonctionne.** Ctrl+C copie la sélection, ou toute la ligne si rien n'est sélectionné ; Ctrl+X copie et efface.
- **Une résistance qui grille montre son explosion**, dimensionnée selon le boîtier.

## 2026.9.3 (10 septembre 2026)

### Modification

- **Le montage entier se mesure enfin au voltmètre.** Plusieurs composants existaient à l'écran sans exister dans le circuit : posez un voltmètre dessus, il lisait zéro. C'est fini pour le **potentiomètre** (les trois modèles : rotatif, glissière, ajustable — un pont de 10 kΩ sur 5 V donne 0 V, 1,25 V, 2,5 V, 5 V selon la position), le **ventilateur** et le **moteur à courant continu**. Un même modèle sert désormais la mesure et l'animation : la vitesse affichée et la tension mesurée ne peuvent plus se contredire.
- **Un transistor passant n'est plus un fil.** Ce qui reste à ses bornes dépend maintenant de sa nature : **chute fixe** pour un bipolaire saturé (nouvelle propriété **Vce(sat)**, de 0,2 à 0,7 V selon la référence, 0,9 V pour un darlington), **résistance** pour un canal MOSFET ouvert (**Rds(on)**, la chute suit donc le courant). Les 26 références du catalogue portent leur valeur de fiche technique.
- **La grille d'un MOSFET se juge en tension, plus en niveau logique** (nouvelle propriété **Vgs(th)**). Un pont diviseur ou une sortie 3,3 V donnent un « 1 » logique franc **sans** ouvrir un MOSFET de puissance — le piège que Kablix ignorait. Un IRF530 dont la grille est sur le curseur d'un potentiomètre s'allume désormais au bon endroit de la course, et pas avant.
- **Un variateur PWM à transistor donne enfin ses vraies mesures.** Jusqu'ici le rapport cyclique se perdait dès qu'un transistor s'interposait entre la broche et la charge — c'est-à-dire dans le seul montage réaliste. Le voltmètre lit maintenant la **valeur moyenne** exacte (0 %, 25 %, 50 %, 75 %, 100 % → 0 V, 1,11 V, 2,22 V, 3,33 V, 4,44 V), l'ampèremètre ne perd plus la mesure, et l'oscilloscope garde toute la hauteur du créneau : le multimètre moyenne, l'oscilloscope montre. Le **hachage d'un PNP par le haut** est traité aussi, commande active basse comprise.
- **Une carte n'a pas un seul rail** : un Pico donne 3,3 V sur 3V3 et 5 V sur VBUS, chaque broche d'alimentation porte la sienne. Et la **masse vaut zéro** — elle flottait de quelques millivolts, ce qui produisait des Vce négatifs et des tensions fausses un peu partout. Les appareils lisent maintenant juste : 5,000 V sur une alimentation de 5 V, 0,200 V de Vce sur un bipolaire, 3,300 V sur un rail 3,3 V.
- **Un moteur qui cale le dit.** Le seuil de démarrage descend à 15 % de la tension nominale, et sous ce seuil le moteur s'arrête en annonçant pourquoi — sauf en commande hachée, où passer par le bas de l'échelle est normal. Surtout, **le message accuse la bonne pièce** : un transistor qui sature (il ne transmet que gain × courant de base) n'est plus rangé avec « l'alimentation ne fournit pas assez ». Le moteur continue de tourner au ralenti sur ce courant plafonné, comme sur un vrai banc.
- **Un défaut corrigé s'efface de l'écran.** Un cadre rouge posé sur un moteur y restait à vie, même après que la cause avait disparu : remontez le bouton de l'alimentation, le message part maintenant avec le défaut. Un composant grillé, lui, garde bien son cadre.
- **Écrire sur la feuille : le mode texte.** Nouveau bouton « **T** » dans la barre : un clic sur la feuille pose une **étiquette** libre — titre de montage, remarque, nom d'une zone —, sur plusieurs lignes, déplaçable comme un composant, avec un curseur en T pour rappeler le mode actif. Une étiquette sélectionnée se règle dans l'inspecteur : **couleur du texte**, **couleur du fond**, **transparence du fond** (jusqu'à zéro, le texte reste seul sur la feuille), **taille** et **police**. Copier / coller acceptés, le texte arrivant toujours en clair. La simulation les ignore ; l'export SVG les emporte, réglages compris.
- **Ctrl + clic sur le bouton d'autoroutage = retracé complet** : les coudes sont effacés et le tracé repart de zéro. Le clic simple continue de **préserver** un fil déjà propre.
- **Une étiquette libre sur le multimètre et l'oscilloscope** (comme l'adhésif qu'on colle sur un appareil de banc) : elle s'affiche seule, sans passer par le menu Noms, et **reste visible pendant la simulation** — c'est justement là qu'on lit les mesures.
- **Le multimètre devient vert en ampèremètre** (bleu en voltmètre) : le calibre se lit à la couleur de la coque, sans regarder l'écran ni le levier.
- **Le bandeau de nom se cale sur le dessin, plus sur sa boîte** : il ne flotte plus au-dessus du vide sur un ventilateur ou une carte Uno, et il prend la largeur de son texte au lieu de celle du composant.
- **Un projet rouvert ne vire plus au gris** : l'atelier lu sur le disque n'est plus recouvert par un état plus ancien resté en mémoire.
- **Un projet n'emporte plus la bibliothèque entière** : un `.projix` ne grave que les composants qu'il pose. Les fichiers de mesure passent ainsi de 94 ko à 4 ko, à contenu identique.

## 2026.9.2 (6 septembre 2026)

- **Le poster de brochage de l'Uno retouché** : il devient cohérent avec ceux des autres cartes Arduino (source Arduino).
- **L'ouverture intempestive de la fenêtre de sortie** à l'ouverture d'une carte Arduino est corrigée (nécessite une mise à jour de l'extension Arduino pour VS Code).

## 2026.9.1 (3 septembre 2026)

- **Les LED comptent dans les calculs électriques** : une LED n'est plus un simple interrupteur pour le reste du montage, sa chute de tension et son courant entrent dans le calcul.
- **L'ampèremètre n'est plus un fil parfait** : il insère sa **résistance interne de 0,1 Ω**, comme un vrai appareil avec son shunt. La chute à ses bornes existe donc et se mesure au voltmètre, sans changer le courant du montage de façon visible. Posé en travers d'une alimentation, il reste détecté comme court-circuit.
- **Un bouton se câble dans les deux sens** : branché vers le plus ou vers la masse, il appuie dans les deux cas.
- **Plus rien n'est souligné en rouge dans le code.** Kablix déclare le croquis ouvert à l'extension Arduino et montre à Pylance les déclarations MicroPython de MicroPico. Nouvelle commande dans la palette — **Kablix : réparer l'analyse du code pour cette carte** — qui refait le travail à la demande et **dit ce qui manque** (extension à installer, croquis `.ino` à ouvrir, ou fenêtre à recharger).
- **Deux fils ne peuvent plus se recouvrir.**
- **Un quart de tour par clic** sur les deux boutons de rotation : quatre clics font le tour. Le pas fin de 45° reste sous les touches **+** et **−**.
- **Plus de point jaune sous la poignée d'un fil sélectionné** : on ne voit plus que le point blanc qu'on vient attraper. Le repère reste allumé pendant un câblage en cours, là où il sert.
- **Un atelier vierge ne réclame plus d'enregistrement.** 
- **Dessin de la carte Uno retouché** (décalages de texte repris à la main) et **`avr8js` en 0.21.1**.

## 2026.9.0 (2 septembre 2026)

- **Deux cartes de plus : Raspberry Pi Pico 2 et Pico 2 W.** Elles se choisissent dans la barre d'outils, se posent, se simulent et s'enregistrent comme les autres, avec leur dessin officiel et leur poster de brochage. Un **troisième moteur** est embarqué pour elles (`rp2350js`, cœurs Cortex-M33), à côté d'`avr8js` et de `rp2040js`.
- **Le Pico W fait serveur web** : la carte se déclare en point d'accès, sert une page ALLUMER/ÉTEINDRE, et **un téléphone du réseau allume la LED**. Le pont réseau accepte désormais les connexions entrantes, sans jamais interpréter ce qui passe : c'est le programme qui parle HTTP, exactement comme sur le matériel réel.
- **Un multimètre de table**, à brancher comme le vrai : deux prises banane, un levier pour choisir **tension continue** (en parallèle) ou **courant continu** (en série). Un ampèremètre posé en parallèle d'une alimentation est un court-circuit — Kablix le dit au lieu de le simuler en silence. Sur un signal haché, l'écran donne la **valeur moyenne**, comme un vrai appareil.
- **Un oscilloscope de table** qui dessine ce que le multimètre chiffre. Base de temps, volts par division, **déclenchement** sur front montant ou descendant avec son curseur de niveau.
- **Quatre composants de plus au catalogue** : **photodiode** et **phototransistor** (curseur de luminosité, et Kablix prévient quand la résistance de charge manque), plus les deux appareils de mesure — nouvelle famille **Appareils de mesure** dans la palette. La palette passe à **74 composants**.
- **Cinq composants de plus dans la bibliothèque téléchargeable** : **barrière optique infrarouge**, **carte fille Grove pour Uno** (seize prises, interrupteur 3,3 V / 5 V, emboîtement automatique sur la carte), **capteur d'humidité du sol**, **capteur de lumière Grove** (curseur en lux, pleine échelle réglable) et **lecteur de badges RFID 125 kHz** (cavalier UART ou Wiegand, badge qui entre et sort de la boucle d'antenne).

## 2026.8.99 (2026-08-21)

- **Les composants se téléchargent** : nouveau bouton **⚙ Gérer les composants** en bas de la palette. Il liste ce que proposent les dépôts (**Nouveaux**), ce qui est réellement installé (**Installés**) ou **Tous**, installe d'un clic et désinstalle avec confirmation. Un composant installé quitte aussitôt la palette ET les schémas ouverts. Le dossier est **partagé par tous les projets** de la machine, et le réglage *Kablix › Components Folder* affiche enfin son chemin par défaut.
- **Un composant tient dans UN fichier `.kompix**` : dessin externe, schéma interne, brochage, vignette, code de simulation et **fiche d'aide illustrée** voyagent ensemble dans le paquet. Déposé dans le dossier du projet, il est reconnu tout seul. Le bouton **❔ Aide du composant** ouvre la fiche embarquée — en français, en anglais, ou dans la première langue disponible.
- **Éclairage DMX512** : deux composants publiés dans la bibliothèque publique, la carte **Grove DMX512** (embase XLR 3 points) et le **projecteur PAR 38** à LED. L'univers est décodé depuis l'**UART matériel** (`SERIAL_8N2` à 250 kbit/s) **ou** depuis une broche **pilotée en logiciel** — un croquis `DmxSimple` fonctionne sans être modifié. L'adresse DMX se règle dans l'inspecteur, plusieurs projecteurs partagent la même paire, et les LED s'allument bombées, avec leur halo. Le trafic DMX n'inonde pas le moniteur série.
- **Envoyer le programme sur une vraie carte Pico** : bouton **⬆** dans la barre d'onglet d'un fichier `.py`. La carte est détectée toute seule sur l'USB, le programme part **renommé `main.py**` (il redémarre donc à chaque mise sous tension), et **seuls les modules réellement importés** l'accompagnent — la même liste que celle du simulateur. Un fichier inchangé n'est pas réécrit (comparaison sur l'empreinte, pas sur la date). Pour **Arduino**, la même fonction existe à condition d'installer mon extension Arduino-VsCode-IDE.
- **Un croquis inchangé ne se recompile plus** : le résultat d'une compilation est gardé sur le disque, classé sur l'empreinte du **contenu** des sources. Relancer un croquis inchangé dure donc quelques dizaines de millisecondes au lieu de plusieurs secondes.
- **« Enregistrer sous » ne perd plus rien** : les composants de bibliothèque sont regravés dans la nouvelle archive (le montage s'ouvre entier sur une machine qui ne les a pas installés) et le programme adopté est celui qui porte le nom du projet, à côté de lui.
- **Correctif `machine.UART` (Pico)** : la classe était inutilisable en MicroPython simulé. Corrigé dans le moteur — tout programme Pico qui ouvre un port série en bénéficie, pas seulement le DMX.
- **Un composant à comportement distant demande confiance** avant de s'exécuter, et un composant fraîchement téléchargé n'est plus considéré comme « local, donc approuvé d'office ».

## 2026.8.74 (2026-08-16)

- **Catégorie systéme fonctionnelle** avec une patte et un **robot araignée** : quadrupède à 8 servomoteurs, avec sa **Pico W, son PCA9685 et sa batterie embarqués** — rien à câbler, c'est LUI qu'on programme. Chaque servo se règle comme sur le vrai modèle : canal PCA9685 où il est branché, sens de montage, calage du zéro, largeur d'impulsion.
- Ajout d'**outil de dessin de systéme 3D** (en réalité 2d isométrique) : Dessin 2 D d'assemblages (svg) et viewer 3D iso.
- **Simulation en arrière-plan, activée par défaut** : déplacement, zoom et édition restent fluides pendant qu'un programme tourne, et une page chargée ne fait plus prendre de retard à l'horloge simulée. 
- **Deux nouveaux composants** : **potentiomètre ajustable** (la vis se tourne, la valeur s'écrit toute seule) et **capteur à effet Hall** (l'aimant se fait glisser). La bibliothèque passe à **73 composants**, toujours en 10 catégories, chacun avec sa fiche d'aide illustrée (FR + EN).
- **Résistance montée debout**, comme sur une vraie platine.
- **Démarrage deux fois plus rapide** : la bibliothèque de compression n'est chargée qu'à l'ouverture d'un projet.
- **Atelier** : la feuille a des bords des quatre côtés, la molette et le bouton *ajuster la vue* cadrent le **dessin** et non les cadres invisibles des composants, les trous de la platine s'allument avant la pose, la bibliothèque se cherche, et les composants très réglables rangent leurs propriétés en tiroirs repliables (en accordéon).
- **Corrections** : le bouton ferme éléctriquement le circuit, le REPL ne prend plus le firmware du Pico W quelle que soit la carte, `rp2040js` 1.3.3 (correction DMA).
- **Interface et aide entièrement traduites** en français et en anglais.

## 2026.8.22 (2026-08-08)

- **Bibliothèque de 71 composants** en 10 catégories, chacun avec sa fiche d'aide illustrée (FR + EN) et ses deux montages de test (Arduino et Pico disponibles uniquement su github).
- Nouvelle catégorie **Système** (en cours de développement) : ensembles déjà assemblés — patte articulée et robot araignée quadrupède, dessinés en volume.
- **Pico à l'heure** : émulateur ARM accéléré de 30 %, temps perdu rattrapé, chronomètre et vitesse réelle affichés sur le canvas.
- Simulation physique (résistance série des LED, courant débité, démarrage des servomoteurs), traceur de courbes avec sondes de tension, moniteur série bidirectionnel.
- Autoroutage des fils avec barre d'avancement et annulation, export SVG, import/export Wokwi.
- Créateur de composants intégré et format ouvert `.kablix-part.json`.

## 2026.7.226 (2026-07-30)

- publication initiale
