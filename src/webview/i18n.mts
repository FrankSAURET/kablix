// Internationalisation de la webview. Les chaînes sources (clés) sont en
// anglais ; chaque langue fournit un dictionnaire clé → traduction. La langue
// vient de vscode.env.language, injectée par l'extension dans window.KABLIX_LANG.
// t() remplace les marqueurs {0}, {1}… par ses arguments.

import { ES } from './i18n-es.mjs';
import { ZH } from './i18n-zh.mjs';

const FR: Record<string, string> = {
  // Barre d'état / simulation
  'Ready': 'Prêt',
  'Stopped': 'Arrêté',
  'Running…': 'En cours…',
  'Compiling…': 'Compilation…',
  'Compilation stopped': 'Compilation arrêtée',
  'Kablix is not responding: reload the window (Ctrl+Shift+P, then “Reload Window”).':
    'Kablix ne répond pas : rechargez la fenêtre (Ctrl+Maj+P, puis « Recharger la fenêtre »).',
  '⚠ Kablix is no longer responding to this workshop: reload the window (Ctrl+Shift+P, then “Reload Window”).':
    '⚠ Kablix ne répond plus à cet atelier : rechargez la fenêtre (Ctrl+Maj+P, puis « Recharger la fenêtre »).',
  'Starting MicroPython… (a few seconds)': 'Démarrage MicroPython… (quelques secondes)',
  'Starting REPL…': 'Démarrage du REPL…',
  'Restarting in debug mode…': 'Redémarrage en mode débogage…',
  'REPL ready — type your commands in the console':
    'REPL prêt — tapez vos commandes dans la console',
  'Board: {0}': 'Carte : {0}',
  'Error: {0}': 'Erreur : {0}',
  'Wokwi project loaded': 'Projet Wokwi chargé',
  'Wokwi project loaded ({0} unsupported part(s) ignored)':
    'Projet Wokwi chargé ({0} composant(s) non pris en charge ignoré(s))',
  'Project loaded ({0} unknown component(s) ignored: {1})':
    'Projet chargé ({0} composant(s) inconnu(s) ignoré(s) : {1})',
  'Paused': 'En pause',
  'Pause': 'Pause',
  'Pause - resume the simulation': 'Mettre en pause / reprendre la simulation',
  'Resume': 'Reprendre',
  'Reset': 'Réinitialisé',
  'Line {0}': 'Ligne {0}',
  'Slowed down: {0}× real time': 'Ralentie : {0}× le temps réel',
  'The page cannot keep up with the simulation.':
    'La page n\'arrive plus à suivre la simulation.',
  'The emulated processor is at its limit: this program computes without ever pausing.':
    'Le processeur émulé est à sa limite : ce programme calcule sans jamais faire de pause.',
  // Relais : défauts de câblage signalés pendant la simulation.
  'Flyback diode is reversed': 'Diode à l\'envers',
  'A flyback diode is required': 'Une diode de roue libre est obligatoire',
  'Coil voltage too low: the relay does not pull in':
    'Tension de commande insuffisante : le relais ne colle pas',
  'The supply cannot deliver the coil current':
    'L\'alimentation ne peut pas fournir le courant de la bobine',
  // Moteur à courant continu : c'est une inductance, comme la bobine d'un
  // relais — mêmes règles de roue libre, plus la surtension qui le grille.
  'The supply cannot deliver the motor current':
    'L\'alimentation ne peut pas fournir le courant du moteur',
  'A board pin cannot power a motor': 'Une broche de carte ne peut pas alimenter un moteur',
  'A board pin cannot power a relay coil': 'Une broche de carte ne peut pas alimenter la bobine d\'un relais',
  // Défauts de courant : courant demandé et courant fourni, en gras (Frank, 13/12/2026).
  ': **{0} mA** drawn, **{1} mA** available': ' : **{0} mA** demandés, **{1} mA** disponibles',
  'A board pin delivers **{1} mA** at most, far too little for this motor, which draws **{0} mA**: it does not turn. Power it from a power supply, switched by a transistor.':
    'Une broche de carte fournit **{1} mA** au plus, bien trop peu pour ce moteur qui demande **{0} mA** : il ne tourne pas. Alimentez-le par une alimentation, commandée par un transistor.',
  'The supply delivers **{1} mA** at most, but this motor draws **{0} mA**: it does not turn. Use a power supply able to deliver it.':
    'L\'alimentation fournit **{1} mA** au plus, mais ce moteur demande **{0} mA** : il ne tourne pas. Prenez une alimentation capable de les fournir.',
  'A board pin delivers **{1} mA** at most, far too little for this relay coil, which draws **{0} mA**: the relay does not pull in. Drive the coil through a transistor.':
    'Une broche de carte fournit **{1} mA** au plus, bien trop peu pour cette bobine de relais qui demande **{0} mA** : le relais ne colle pas. Commandez la bobine par un transistor.',
  'Motor overvoltage: it burned out': 'Surtension : le moteur a grillé',
  // Ventilateur : même règle, une broche ne fournit que 40 mA.
  'A board pin cannot power a fan': 'Une broche de carte ne peut pas alimenter un ventilateur',
  'The supply cannot deliver the fan current': 'L\'alimentation ne peut pas fournir le courant du ventilateur',
  'A board pin delivers **{1} mA** at most, far too little for this fan, which draws **{0} mA**: it does not turn. Power it from a power supply, switched by a transistor.':
    'Une broche de carte fournit **{1} mA** au plus, bien trop peu pour ce ventilateur qui demande **{0} mA** : il ne tourne pas. Alimentez-le par une alimentation, commandée par un transistor.',
  'The supply delivers **{1} mA** at most, but this fan draws **{0} mA**: it does not turn. Use a power supply able to deliver it.':
    'L\'alimentation fournit **{1} mA** au plus, mais ce ventilateur demande **{0} mA** : il ne tourne pas. Prenez une alimentation capable de les fournir.',
  'Motor voltage too low: it does not turn':
    'Tension trop faible : le moteur ne tourne pas',
  // Étiquette posée à côté du composant encadré : elle EXPLIQUE le défaut, là
  // où la barre d'état se contente de le nommer.
  'Diode reversed': 'Diode à l\'envers',
  'A relay coil is an inductor: when the current is cut it sends back a surge that destroys the driving transistor. The flyback diode absorbs it — it is not optional.':
    'La commande d\'un relais est une bobine : à la coupure elle renvoie une surtension qui détruit le transistor de commande. La diode de roue libre l\'absorbe — elle n\'est pas facultative.',
  'Coil voltage too low: this relay does not pull in. Supply the coil at its rated voltage.':
    'Tension de bobine trop faible : ce relais ne colle pas. Alimentez la bobine sous sa tension nominale.',
  'Too little voltage to overcome the motor friction: the rotor stays stalled and the winding heats up. Supply it at its rated voltage, or cut the losses in series with it.':
    "Trop peu de tension pour vaincre les frottements du moteur : le rotor reste calé et l'enroulement chauffe. Alimentez-le sous sa tension nominale, ou réduisez les pertes en série avec lui.",
  'The supply cannot deliver the coil current: it delivers **{1} mA** at most, the coil draws **{0} mA**. Raise its maximum current, or share fewer coils on the same source.':
    'L\'alimentation ne fournit pas le courant de la bobine : elle donne **{1} mA** au plus, la bobine demande **{0} mA**. Augmentez son courant maximal, ou mettez moins de bobines sur la même source.',
  // Même étiquette pour les composants qui viennent d'exploser : l'explosion dit
  // qui est mort, le texte dit pourquoi.
  'This resistor burned out: it turned more power into heat than its package can shed. Fit a higher wattage one, or raise the resistance.':
    'Cette résistance a grillé : elle transformait en chaleur plus de puissance que son boîtier ne peut en évacuer. Prenez-en une de plus forte puissance, ou augmentez sa valeur.',
  'This LED burned out: with no series resistor (or far too small a one) the current goes past what the junction can take.':
    'Cette LED a grillé : sans résistance série (ou avec une trop faible), le courant dépasse ce que la jonction supporte.',
  'This capacitor broke down: the voltage across it went past its rated working voltage. Pick one rated well above the supply voltage.':
    'Ce condensateur a claqué : la tension à ses bornes a dépassé sa tension de service. Prenez-en un dont la tension nominale est bien supérieure à celle du montage.',
  'This board burned out: the V+ servo terminal takes 5 V, no more. Beyond 5.5 V the chip is destroyed.':
    'Cette carte a grillé : le bornier V+ des servos accepte 5 V, pas plus. Au-delà de 5,5 V la puce est détruite.',
  'Pump voltage too low: it does not start': 'Tension de pompe trop faible : elle ne démarre pas',
  'This pump does not start at {0} V or below: no water flows. Supply it above {0} V, up to {1} V for the full flow.':
    "Cette pompe ne démarre pas à {0} V ou moins : l'eau ne circule pas. Alimentez-la au-dessus de {0} V, jusqu'à {1} V pour le débit maximal.",
  'Pump overvoltage: it exploded': 'Surtension sur la pompe : elle a explosé',
  'This pump exploded: it was fed more than {0} V. Lower the supply voltage.':
    "Cette pompe a explosé : elle a reçu plus de {0} V. Baissez la tension d'alimentation.",
  'Length (m)': 'Longueur (m)',
  'LED strip voltage too low: it stays off': 'Tension du ruban LED trop faible : il reste éteint',
  'This LED strip stays off below {0} V. Supply it with {1} V.':
    'Ce ruban LED reste éteint sous {0} V. Alimentez-le en {1} V.',
  'LED strip overvoltage: it burned out': 'Surtension sur le ruban LED : il a grillé',
  'This LED strip burned out: it was fed more than {0} V. Lower the supply voltage.':
    "Ce ruban LED a grillé : il a reçu plus de {0} V. Baissez la tension d'alimentation.",
  'A board pin cannot power a LED strip': 'Une broche de carte ne peut pas alimenter un ruban LED',
  'The supply cannot deliver the LED strip current': "L'alimentation ne peut pas fournir le courant du ruban LED",
  'A board pin delivers **{1} mA** at most, far too little for this LED strip, which draws **{0} mA**: it stays off. Power it from a power supply, switched by a transistor.':
    'Une broche de carte fournit **{1} mA** au maximum, bien trop peu pour ce ruban LED qui demande **{0} mA** : il reste éteint. Alimentez-le par une alimentation, commandée par un transistor.',
  'The supply delivers **{1} mA** at most, but this LED strip draws **{0} mA**: it stays off. Use a power supply able to deliver it, or a shorter strip.':
    "L'alimentation fournit **{1} mA** au maximum, mais ce ruban LED demande **{0} mA** : il reste éteint. Prenez une alimentation capable de les fournir, ou un ruban plus court.",
  'This transistor saturates: it only passes gain × base current, **{1} mA**, while the LED strip draws **{0} mA**, so it stays off. Lower the base resistor to drive more base current, or use a transistor with more gain.':
    'Ce transistor plafonne : il ne laisse passer que gain × courant de base, **{1} mA**, alors que le ruban LED demande **{0} mA** : il reste éteint. Diminuez la résistance de base pour augmenter son courant, ou prenez un transistor de plus grand gain.',
  'This motor burned out: it was fed more than 1.5 times its rated voltage. Its windings do not take that.':
    'Ce moteur a grillé : il a reçu plus de 1,5 fois sa tension nominale. Ses bobinages ne le supportent pas.',
  'This transistor was destroyed: a motor is a coil, and cutting its current sends back a surge. A flyback diode across the motor absorbs it — it is not optional.':
    'Ce transistor a été détruit : un moteur est une bobine, et couper son courant renvoie une surtension. Une diode de roue libre aux bornes du moteur l\'absorbe — elle n\'est pas facultative.',
  // Capteur à effet Hall : sortie à drain ouvert, inutilisable sans rappel au plus.
  'Hall sensor is not powered': 'Le capteur à effet Hall n\'est pas alimenté',
  'This sensor is not powered: V+ must reach a supply rail (5 V / 3V3 / V+ of a supply) and GND a ground.':
    'Ce capteur n\'est pas alimenté : V+ doit rejoindre un rail d\'alimentation (5 V / 3V3 / V+ d\'une alim) et GND une masse.',
  'Hall sensor output is shorted to the supply':
    'Sortie du capteur à effet Hall en court-circuit sur l\'alimentation',
  'The output is wired straight to the supply rail: when the sensor switches it would short the supply. Put a pull-up resistor (10 kΩ) in between.':
    'La sortie est reliée directement au rail d\'alimentation : à la commutation, le capteur mettrait l\'alimentation en court-circuit. Intercalez une résistance de rappel (10 kΩ).',
  'The Hall sensor output needs a pull-up':
    'La sortie du capteur à effet Hall demande une résistance de rappel',
  'The output is open drain: it can only pull down to ground, never up. Add a pull-up resistor to VCC, or turn on the internal pull-up of the board pin (INPUT_PULLUP / Pin.PULL_UP).':
    'La sortie est à drain ouvert : elle sait seulement tirer à la masse, jamais vers le haut. Ajoutez une résistance de rappel vers VCC, ou activez le rappel interne de la broche de la carte (INPUT_PULLUP / Pin.PULL_UP).',
  // Circuit intégré logique : la famille (LS, HC…) fixe la plage d'alimentation.
  // Sous le minimum le boîtier reste muet, au-dessus il est détruit — même
  // message dans les deux cas, la tension mesurée départage.
  'Incompatible supply voltage': 'Tensions d\'alimentation incompatibles',
  'Incompatible supply voltage: this chip is fed below the minimum of its family, so it does nothing. Check the supply against the family printed on the package.':
    'Tensions d\'alimentation incompatibles : ce circuit est alimenté sous le minimum de sa famille, il ne fait donc rien. Comparez l\'alimentation à la famille inscrite sur le boîtier.',
  'This chip was destroyed: it was fed above the maximum supply voltage of its family. The family printed on the package sets that limit.':
    'Ce circuit a été détruit : il a été alimenté au-dessus de la tension maximale de sa famille. C\'est la famille inscrite sur le boîtier qui fixe cette limite.',
  // Répartition du temps réel, dans l'infobulle du badge « ralentie ».
  'Engine': 'Moteur',
  'Rendering': 'Rendu',
  'Browser': 'Navigateur',

  // Palette
  'Components': 'Composants',
  'Search a component…': 'Rechercher un composant…',
  'No component matches this search.': 'Aucun composant ne correspond à cette recherche.',
  'Recently used': 'Derniers utilisés',
  'Show recently used': 'Afficher les derniers utilisés',
  'Hide recently used': 'Masquer les derniers utilisés',
  // Clavier matriciel : lettre des lignes (Row → Ligne).
  'R': 'L',
  'Component help': 'Aide composant',
  'Open the help for this part': 'Ouvrir l\'aide de ce composant',
  'Expand all categories': 'Tout déplier',
  'Collapse all categories': 'Tout replier',
  // Repli des panneaux latéraux (flèche posée sur leur bord)
  'Show the component library': 'Afficher la bibliothèque de composants',
  'Collapse the component library': 'Replier la bibliothèque de composants',
  'Show the properties panel': 'Afficher le panneau des propriétés',
  'Collapse the properties panel': 'Replier le panneau des propriétés',
  'Auto (accordion)': 'Auto (accordéon)',
  'Folding mode': 'Mode de pliage',
  'All components': 'Tous les composants',
  'Alphabetical': 'Ordre alphabétique',
  'By category': 'Par catégorie',
  'Boards': 'Cartes & platines',
  'Displays & LEDs': 'Afficheurs',
  'Controls': 'Commandes',
  'Sensors': 'Capteurs',
  'Actuators': 'Actionneurs',
  'Systems': 'Systèmes',
  'Instruments': 'Appareils de mesure',
  'Misc': 'Divers',
  'Discretes': 'Discrets',
  'Batteries': 'Piles / Batteries',
  'Custom parts': 'Composants personnalisés',
  '+ Create a part': '+ Créer un composant',
  '⇪ Import (.json)': '⇪ Importer (.json)',
  'Click: place on canvas — double-click: edit the model':
    'Clic : poser sur le canvas — double-clic : modifier le modèle',
  'Export this part (.json)': 'Exporter ce composant (.json)',
  'Export this part (.kompix)': 'Exporter ce composant (.kompix)',
  'Delete this part model': 'Supprimer ce modèle de composant',
  'Import failed: {0}': 'Import impossible : {0}',
  'invalid JSON.': 'JSON invalide.',
  'missing "label" field.': 'champ « label » manquant.',
  'missing or invalid "svg" field.': 'champ « svg » manquant ou invalide.',
  'missing "pins" field.': 'champ « pins » manquant.',
  'each pin needs name, x and y.': 'chaque broche doit avoir name, x et y.',

  // Composants posés
  'Delete': 'Supprimer',
  'Right-click drag to move': 'Glisser avec le clic droit pour déplacer',
  '⚠ Simulation running: wiring is locked.': '⚠ Simulation en cours : le câblage est verrouillé.',
  '⚠ Simulation running: editing is disabled.': '⚠ Simulation en cours : édition désactivée',
  '⚠ Simulation running (speed {0} %): editing is disabled.':
    '⚠ Simulation en cours (vitesse à {0} %) : édition désactivée',
  // Le moteur tournait dans un worker et il est tombé : on repart sur le fil principal.
  'Simulation thread stopped — restarting on the main thread…':
    'Le fil de simulation s’est arrêté — reprise sur le fil principal…',
  'Drag to move — Ctrl: H/V alignment': 'Glisser pour déplacer — Ctrl : alignement H/V',
  '+ or − to rotate the part': '+ ou − pour faire tourner le composant',
  '+ or − to rotate the parts': '+ ou − pour faire tourner les composants',
  'Drag a part to move the whole selection.': 'Glisser un composant déplace toute la sélection.',
  'Ctrl+C / Ctrl+V: copy / paste, from one project to another too — Ctrl+D: duplicate.':
    'Ctrl+C / Ctrl+V : copier / coller, d’un projet à l’autre aussi — Ctrl+D : dupliquer.',
  '{0} parts selected': '{0} composants sélectionnés',
  '{0} × {1} — shared properties': '{0} × {1} — propriétés communes',
  'Changing a property applies to the whole selection.': 'Modifier une propriété l’applique à toute la sélection.',
  'Delete the selection': 'Supprimer la sélection',
  'Right-click to move it.': 'Clic droit pour déplacer.',
  'Reset the view (zoom 100%)': 'Réinitialiser la vue (zoom 100 %)',
  'Flip': 'Retourner',
  'Orientation': 'Orientation',
  'Rotate left (−90°)': 'Tourner à gauche (−90°)',
  'Rotate right (+90°)': 'Tourner à droite (+90°)',
  'Flip horizontally': "Retourner sur l'axe horizontal",
  'Flip vertically': "Retourner sur l'axe vertical",
  'Show/hide the internal wiring': 'Afficher/masquer le câblage interne',
  'Show/hide the full pinout': 'Afficher/masquer le brochage complet',
  'Cross handle: move a corner.': 'La croix pour déplacer un angle.',
  'Ctrl: horizontal/vertical alignment.': 'CTRL pour alignement horizontal et vertical.',
  'Double-click the wire: add a corner.': 'Double clic sur le fil pour en rajouter un.',
  'Click a corner then Del: remove it.': 'Cliquer un coude puis Suppr pour le supprimer.',
  'Cross handle: move a corner (hold Ctrl to align it with its neighbours).':
    'La croix déplace un coude (Ctrl maintenu : aligné sur ses voisins).',
  'Drag a straight segment: it moves sideways, the neighbouring segments follow.':
    'Glisser un segment droit le décale sur le côté ; les segments voisins suivent.',
  'Segment move snaps to the grid; hold Ctrl to move it freely.':
    'Le segment suit la grille ; Ctrl maintenu, il se déplace librement.',
  'Drag to move — Ctrl: H/V alignment — Del: remove this corner':
    'Glisser pour déplacer — Ctrl : alignement H/V — Suppr : supprimer ce coude',
  'No file': 'Pas de code associé',
  'Code file to run / debug — click to change, double-click to open':
    'Fichier de code à exécuter / déboguer — cliquer pour changer, double-cliquer pour ouvrir',
  'Code file: {0} — click to change, double-click to open':
    'Fichier de code : {0} — cliquer pour changer, double-cliquer pour ouvrir',
  'Code file {0} not found on this computer — click to choose the file to run':
    'Fichier de code {0} introuvable sur ce poste — cliquer pour choisir le fichier à exécuter',
  'Code file {0} has been deleted — click to choose the file to run':
    'Fichier de code {0} supprimé — cliquer pour choisir le fichier à exécuter',
  'Current project': 'Projet courant',
  'Current project: {0}': 'Projet courant : {0}',
  'Project {0} has been deleted from disk — save it again to keep it':
    'Projet {0} supprimé du disque — l\'enregistrer à nouveau pour le conserver',
  'Unsaved changes': 'Modifications non enregistrées',

  // Inspecteur
  'Properties': 'Propriétés',
  'Click a part or a wire to edit it. Wiring: click a pin, add corners by clicking the background, finish on a pin (Esc: cancel).':
    'Cliquez un composant ou un fil pour le modifier. Câblage : cliquez une broche, posez des coudes en cliquant le fond, terminez sur une broche (Échap : annuler).',
  'Wire {0} → {1}': 'Fil {0} → {1}',
  'Node {0}': 'Nœud {0}',
  'Select every wire of this node': 'Sélectionner tous les fils de ce nœud',
  'Color (Dupont cables)': 'Couleur (câbles Dupont)',
  'Delete the wire': 'Supprimer le fil',
  'Delete the part': 'Supprimer le composant',
  'No editable property for this part.': 'Aucune propriété modifiable pour ce composant.',
  'Suffixes allowed: p n µ m k M G (e.g. 2.2k)': 'Suffixes autorisés : p n µ m k M G (ex. 2.2k)',
  'no': 'non',
  'yes': 'oui',
  'Wokwi help': 'Aide Wokwi',
  'Open the online Wokwi documentation for this part':
    'Ouvrir la documentation Wokwi en ligne de ce composant',
  'Available online only': 'Fonction disponible uniquement en ligne',

  // Créateur de composants
  'Create a part': 'Créer un composant',
  'Edit the part': 'Modifier le composant',
  'Name': 'Nom',
  'My sensor': 'Mon capteur',
  'Simulation model': 'Modèle de simulation',
  'SVG drawing': 'Dessin SVG',
  'Click the preview to add a connection point.': "Cliquez l'aperçu pour poser un point de connexion.",
  'Preview': 'Aperçu',
  'External view': 'Vue externe',
  'Internal view': 'Vue interne',
  'Load an SVG…': 'Charger un SVG…',
  'Overlay': 'Superposer',
  'Remove the internal view': 'Retirer la vue interne',
  'Same scale as the external drawing; the green anchor aligns both views.':
    "Même échelle que le dessin externe ; l'ancre verte cale les deux vues.",
  'Fit the drawing in the view': 'Ajuster le dessin à la zone',
  'Import simulation models (.json)': 'Importer des modèles de simulation (.json)',
  'Imported models': 'Modèles importés',
  'Original model ({0})': "Modèle d'origine ({0})",
  '{0} model(s) available.': '{0} modèle(s) disponible(s).',
  'Markers: red circle (opacity 0.8) = pin, green circle (0.5) = alignment anchor, red text = pin name. They are removed from the final part.':
    'Marqueurs : cercle rouge (opacité 0,8) = broche, cercle vert (0,5) = ancre de calage, texte rouge = nom de la broche. Ils sont retirés du composant final.',
  'invalid SVG file.': 'fichier SVG invalide.',
  '{0} pin(s) detected.': '{0} broche(s) détectée(s).',
  'No red circle found — click the preview to place the pins.':
    "Aucun cercle rouge trouvé — cliquez l'aperçu pour poser les broches.",
  'Green anchor missing in one of the two views — top-left corners aligned.':
    "Ancre verte absente dans l'une des deux vues — coins haut-gauche alignés.",
  'Internal view aligned on the green anchor.': "Vue interne calée sur l'ancre verte.",
  'Alignment anchor': 'Ancre de calage',
  'No internal view — load an SVG (optional).': 'Aucune vue interne — chargez un SVG (facultatif).',
  'Part parameters': 'Paramètres du composant',
  'Add a parameter (usable in the characteristic)': 'Ajouter un paramètre (utilisable dans la caractéristique)',
  'Delete this parameter': 'Supprimer ce paramètre',
  'name': 'nom',
  'label': 'libellé',
  'value': 'valeur',
  'Simulation control': 'Contrôle de simulation',
  'Add a simulation control (slider, switch)': 'Ajouter un contrôle de simulation (curseur, interrupteur)',
  'Remove the simulation control': 'Retirer le contrôle de simulation',
  'None': 'Aucun',
  'Slider (analog output)': 'Curseur (sortie analogique)',
  'Switch (digital output)': 'Interrupteur (sortie numérique)',
  'Control label': 'Libellé du contrôle',
  'Unit': 'Unité',
  'Min': 'Min',
  'Max': 'Max',
  'Step': 'Pas',
  'Characteristic (V)': 'Caractéristique (V)',
  'linear (min→max)': 'linéaire (min→max)',
  'Output voltage in volts — empty = linear ramp. Variables: x{0}.':
    'Tension de sortie en volts — vide = rampe linéaire. Variables : x{0}.',
  'Valid expression. Variables: x{0}.': 'Expression valide. Variables : x{0}.',
  'Invalid expression: {0}': 'Expression invalide : {0}',
  'Connection points': 'Points de connexion',
  'No point — click the preview.': "Aucun point — cliquez l'aperçu.",
  'Delete this point': 'Supprimer ce point',
  'Pin for role "{0}"': 'Broche pour le rôle « {0} »',
  'Maximum collector-emitter voltage': 'Tension collecteur-émetteur maximale',
  'Current gain: Ic = β × Ib once saturated': 'Gain en courant : Ic = β × Ib à saturation',
  'Maximum collector current': 'Courant de collecteur maximal',
  'Free drawing': 'Dessin libre',
  'Draws the package in the external view, pins included':
    'Dessine le boîtier dans la vue externe, pattes comprises',
  'Package “{0}” drawn — {1} pin(s).': 'Boîtier « {0} » dessiné — {1} patte(s).',
  'Symbol': 'Symbole',
  'Draws the symbol in the internal view': 'Dessine le symbole dans la vue interne',
  'Open in the SVG editor…': "Ouvrir dans l'éditeur SVG…",
  'Opens the drawing in the SVG editor of your choice (asked once, then remembered); it is reloaded here at every save.':
    "Ouvre le dessin dans l'éditeur SVG de votre choix (demandé une fois, puis retenu) ; il est rechargé ici à chaque enregistrement.",
  'Drawing opened in your editor — it is reloaded at every save.':
    'Dessin ouvert dans votre éditeur — il est rechargé à chaque enregistrement.',
  'Drawing updated from the external editor.': "Dessin actualisé depuis l'éditeur externe.",
  'Drag to resize': 'Glisser pour redimensionner',
  'Cancel': 'Annuler',
  'Save': 'Enregistrer',

  // Libellés du catalogue
  // Les noms qui ne CHANGENT PAS en français (marques, sigles) sont écrits ici
  // quand même : `verify:i18n` exige une entrée pour chaque libellé du catalogue,
  // et l'identité assumée vaut mieux qu'un oubli silencieux (cf. « Capacitor »,
  // resté en anglais de la v2026.7.232 à la v2026.7.235).
  'Arduino Uno': 'Arduino Uno',
  'Arduino Nano': 'Arduino Nano',
  'Arduino Mega 2560': 'Arduino Mega 2560',
  'Raspberry Pi Pico': 'Raspberry Pi Pico',
  'Raspberry Pi Pico W': 'Raspberry Pi Pico W',
  'Raspberry Pi Pico 2': 'Raspberry Pi Pico 2',
  'Raspberry Pi Pico 2 W': 'Raspberry Pi Pico 2 W',
  'LED': 'LED',
  'Buzzer': 'Buzzer',
  'NeoPixel': 'NeoPixel',
  'DIP switch ×8': 'Interrupteur DIP ×8',
  'TFT display (ILI9341, SPI)': 'Écran TFT (ILI9341, SPI)',
  'microSD card (SPI)': 'Carte microSD (SPI)',
  'Breadboard': "Platine d'essai",
  'Grove Shield (Pico)': 'Grove Shield (Pico)',
  'Grove VCC rail': 'Alimentation des ports Grove (VCC)',
  '3.3 V': '3,3 V',
  '5 V (VBUS)': '5 V (VBUS)',
  'RGB LED': 'LED RGB',
  'Pushbutton': 'Bouton',
  'Resistor': 'Résistance',
  // Pose de la résistance (couchée / debout) : l'accord suit « résistance ».
  'Mounting': 'Pose',
  'Horizontal': 'Horizontale',
  'Vertical': 'Verticale',
  'Diode': 'Diode',
  'Threshold voltage (V)': 'Tension de seuil (V)',
  // Les trois condensateurs se suivent dans la palette : leur libellé commence
  // par le même mot dans les deux langues (la liste est triée alphabétiquement).
  // Seul « Capacitor » est encore dans la bibliothèque (les polarisés sont des
  // variantes), mais les trois libellés servent encore : inspecteur, projets
  // enregistrés, import Wokwi.
  'Capacitor': 'Condensateur',
  'Capacitor (film)': 'Condensateur (film)',
  'Capacitor (tantalum)': 'Condensateur (tantale)',
  'Capacitor (electrolytic)': 'Condensateur (chimique)',
  'Non-polarized': 'Non polarisé',
  'Polarized': 'Polarisé',
  'Plastic': 'Plastique',
  'Tantalum': 'Tantale',
  'Electrolytic': 'Chimique',
  'Nominal value (F)': 'Valeur nominale (F)',
  'Max voltage (V)': 'Tension max (V)',
  'Nominal value (Ω)': 'Valeur nominale (Ω)',
  'Power rating (W)': 'Puissance admissible (W)',
  'Film (¼ W)': 'Couche (¼ W)',
  'Power, finned aluminium': 'Puissance, aluminium à ailettes',
  'Power, ceramic': 'Puissance, céramique',
  'Potentiometer': 'Potentiomètre',
  'Slide potentiometer': 'Potentiomètre glissière',
  'Trimmer potentiometer': 'Potentiomètre ajustable',
  '7-segment display': 'Afficheur 7 segments',
  'LED bar graph': 'Barre de LED',
  'Slide switch': 'Interrupteur glissière',
  'Analog joystick': 'Joystick analogique',
  'Light sensor': 'Capteur de lumière',
  'Sensitivity (%)': 'Sensibilité (%)',
  'PIR motion sensor': 'Détecteur de mouvement (PIR)',
  'Tilt sensor': "Capteur d'inclinaison",
  // Capteur à effet Hall : boîtier partagé TO92S, brochage réglable patte par patte.
  'Hall effect sensor': 'Capteur à effet Hall',
  'V+ pin': 'Patte V+',
  'GND pin': 'Patte GND',
  'S (output) pin': 'Patte S (sortie)',
  'Trigger distance (mm)': 'Distance de déclenchement (mm)',
  'Servo motor': 'Servomoteur',
  'Spider leg': "Patte d'araignée",
  // Robot araignée complet : châssis + 4 pattes, PCA9685 et batterie embarqués.
  'Spider robot': 'Robot araignée',
  'Pulse at 0° (µs)': 'Impulsion à 0° (µs)',
  'Pulse at 180° (µs)': 'Impulsion à 180° (µs)',
  'Rotation time (s/turn)': 'Temps de rotation (s/tour)',
  // Titres des sections repliables de l'inspecteur du robot (33 réglages).
  'Configure the 16-servo board': 'Paramétrer la carte 16 servomoteurs',
  'Wire the servos': 'Câbler les servomoteurs',
  'Reverse the servos': 'Inverser les servomoteurs',
  'Set the servo zeros': 'Régler le 0 des servomoteurs',
  'Servo parameters': 'Paramètres des servomoteurs',
  // Note affichée sous le titre de la section « Câbler les servomoteurs ».
  'Type the output each servo is plugged into: 0 to 15, marked 1 to 16 on the board. The coxa servo (purple) sweeps the leg along the ground; the patella servo (green) lifts and lowers it. The same channel cannot be used twice, and a servo left empty does not move.':
    'Indiquez la sortie où chaque servo est branché : 0 à 15, marquées 1 à 16 sur la carte. Le servo de coxa (violet) balaie la patte au sol ; le servo de patella (vert) la lève et la baisse. Un même canal ne peut pas servir deux fois, et un servo laissé vide ne bouge pas.',
  // Petite case de canal : infobulle, refus d'un doublon, bilan au lancement.
  'Channel {0} to {1} (marked {2} to {3} on the board).': 'Canal {0} à {1} (marqués {2} à {3} sur la carte).',
  'Channel {0} is already used by another servo.': 'Le canal {0} est déjà pris par un autre servomoteur.',
  '{0} servo(s) have no channel: fill in the "Wire the servos" drawer — 0 to 15, marked 1 to 16 on the board. Without it, these joints do not move.':
    '{0} servomoteur(s) sans canal : remplissez la section « Câbler les servomoteurs » — 0 à 15, marqués 1 à 16 sur la carte. Sans ça, ces articulations ne bougent pas.',
  'Channel {0} is wired to two servos at once.': 'Le canal {0} est branché sur deux servomoteurs à la fois.',
  // Canal PCA9685 de chaque articulation (une case de deux caractères, 0..15).
  'Front-left coxa channel': 'Canal de la coxa avant-gauche',
  'Front-left patella channel': 'Canal de la patella avant-gauche',
  'Front-right coxa channel': 'Canal de la coxa avant-droite',
  'Front-right patella channel': 'Canal de la patella avant-droite',
  'Rear-left coxa channel': 'Canal de la coxa arrière-gauche',
  'Rear-left patella channel': 'Canal de la patella arrière-gauche',
  'Rear-right coxa channel': 'Canal de la coxa arrière-droite',
  'Rear-right patella channel': 'Canal de la patella arrière-droite',
  // Sens de montage des servos : un servo vissé à l'envers part dans l'autre
  // sens pour la même consigne (le programme, lui, ne change pas).
  'Reverse the coxa servo': 'Inverser le servo de coxa',
  'Reverse the patella servo': 'Inverser le servo de patella',
  'Reverse the front-left coxa': 'Inverser la coxa avant-gauche',
  'Reverse the front-left patella': 'Inverser la patella avant-gauche',
  'Reverse the front-right coxa': 'Inverser la coxa avant-droite',
  'Reverse the front-right patella': 'Inverser la patella avant-droite',
  'Reverse the rear-left coxa': 'Inverser la coxa arrière-gauche',
  'Reverse the rear-left patella': 'Inverser la patella arrière-gauche',
  'Reverse the rear-right coxa': 'Inverser la coxa arrière-droite',
  'Reverse the rear-right patella': 'Inverser la patella arrière-droite',
  // Calage du palonnier (« horn » = le bras du servo, déjà traduit « Bras ») :
  // l'angle que la pièce DESSINE quand le programme envoie 0°.
  'Coxa angle at 0° (horn offset)': 'Angle de la coxa à 0° (calage du bras)',
  'Patella angle at 0° (horn offset)': 'Angle de la patella à 0° (calage du bras)',
  'Front-left coxa angle at 0°': 'Angle à 0° de la coxa avant-gauche',
  'Front-left patella angle at 0°': 'Angle à 0° de la patella avant-gauche',
  'Front-right coxa angle at 0°': 'Angle à 0° de la coxa avant-droite',
  'Front-right patella angle at 0°': 'Angle à 0° de la patella avant-droite',
  'Rear-left coxa angle at 0°': 'Angle à 0° de la coxa arrière-gauche',
  'Rear-left patella angle at 0°': 'Angle à 0° de la patella arrière-gauche',
  'Rear-right coxa angle at 0°': 'Angle à 0° de la coxa arrière-droite',
  'Rear-right patella angle at 0°': 'Angle à 0° de la patella arrière-droite',
  // PCA9685 : adresse réglée par les six pads AD0..AD5 de la carte.
  'I²C address': 'Adresse I²C',
  'I²C address (color)': 'Adresse I²C (couleur)',
  'Hexadecimal, 0x08 to 0x7F. Must match the address used in the program.':
    'En hexadécimal, de 0x08 à 0x7F. Doit être celle du programme.',
  'AD0 (bit 0)': 'AD0 (bit 0)',
  'AD1 (bit 1)': 'AD1 (bit 1)',
  'AD2 (bit 2)': 'AD2 (bit 2)',
  'AD3 (bit 3)': 'AD3 (bit 3)',
  'AD4 (bit 4)': 'AD4 (bit 4)',
  'AD5 (bit 5)': 'AD5 (bit 5)',
  'Ultrasonic sensor': 'Capteur à ultrason',
  'Min distance (cm)': 'Distance min (cm)',
  'Max distance (cm)': 'Distance max (cm)',
  'Air temperature (°C)': 'Température de l’air (°C)',
  'Temp/humidity sensor (DHT22)': 'Capteur temp/humidité (DHT22)',
  'Temp/humidity sensor (DHT11)': 'Capteur temp/humidité (DHT11)',
  'Fan': 'Ventilateur',
  'Rated voltage (V)': 'Tension nominale (V)',
  'Current draw (A)': 'Courant consommé (A)',
  'DC motor': 'Moteur à courant continu',
  'No-load current (A)': 'Courant à vide (A)',
  // Transistors : un seul item de bibliothèque, la référence se choisit dans les
  // propriétés (sélecteur à critères). Les trois entrées d'origine restent des
  // types valides pour les projets déjà enregistrés, mais sortent de la palette.
  'Transistor': 'Transistor',
  'Max Ic at least': 'Ic max d’au moins',
  'Max Vce at least': 'Vce max d’au moins',
  'Gain at least': 'Gain d’au moins',
  'Any': 'Peu importe',
  'TO-92': 'TO-92',
  'TO-220': 'TO-220',
  'Matching models': 'Modèles correspondants',
  'No model matches these criteria.': 'Aucun modèle ne répond à ces critères.',
  'Custom NPN': 'NPN personnalisé',
  'Custom PNP': 'PNP personnalisé',
  // Familles : le nom du prototype personnalisé se compose à partir du libellé
  // de la famille (« MOSFET canal N » → « MOSFET canal N personnalisé »).
  'Custom {0}': '{0} personnalisé',
  'NPN Darlington': 'Darlington NPN',
  'PNP Darlington': 'Darlington PNP',
  'N-channel MOSFET': 'MOSFET canal N',
  'Max Id at least': 'Id max d’au moins',
  'Max Vds at least': 'Vds max d’au moins',
  'Rds(on) at most': 'Rds(on) d’au plus',
  'Every characteristic stays editable': 'Toutes les caractéristiques restent réglables',
  'Change transistor…': 'Changer de transistor…',
  'Save to my parts…': 'Enregistrer dans mes composants…',
  'Add this transistor to the library, under “Custom parts”':
    'Ajoute ce transistor à la bibliothèque, dans « Composants personnalisés »',
  '“{0}” saved: you will find it in the library, under “Custom parts”.':
    '« {0} » enregistré : tu le retrouveras dans la bibliothèque, dans « Composants personnalisés ».',
  '“{0}” updated in the library, under “Custom parts”.':
    '« {0} » mis à jour dans la bibliothèque, dans « Composants personnalisés ».',
  'Pinout (flat face)': 'Brochage (face plate)',
  'Pick a model, or a custom NPN/PNP to set everything yourself.':
    'Choisis un modèle, ou un NPN/PNP personnalisé pour tout régler toi-même.',
  'Transistor PN2222A (NPN)': 'Transistor PN2222A (NPN)',
  'Transistor NPN (generic)': 'Transistor NPN (générique)',
  'Transistor PNP (generic)': 'Transistor PNP (générique)',
  'Package': 'Boîtier',
  'Emitter on pin': 'Émetteur sur la patte',
  'Base on pin': 'Base sur la patte',
  'Collector on pin': 'Collecteur sur la patte',
  'Gate on pin': 'Grille sur la patte',
  'Drain on pin': 'Drain sur la patte',
  'Source on pin': 'Source sur la patte',
  'Current gain (β)': 'Gain en courant (β)',
  // Vce(sat) et Vgs(th) sont des notations normalisées : elles s'écrivent de la
  // même façon en français, seule l'unité entre parenthèses reste à sa place.
  'Vce(sat) (V)': 'Vce(sat) (V)',
  'Rds(on) (Ω)': 'Rds(on) (Ω)',
  'Vgs(th) max (V)': 'Vgs(th) max (V)',
  'Max power (W)': 'Puissance max (W)',
  'Marking': 'Inscription',
  'Max Vce (V)': 'Vce max (V)',
  'Max Ic (A)': 'Ic max (A)',
  'Max Vds (V)': 'Vds max (V)',
  'Max Id (A)': 'Id max (A)',
  // Circuits intégrés logiques : une entrée de bibliothèque par référence, le
  // libellé porte la référence ET la fonction (c'est ainsi qu'on cherche un CI).
  'Integrated circuits': 'Circuits intégrés',
  'Model': 'Modèle',
  '74 series family': 'Famille (série 74)',
  'CD4081 quad 2-input AND gate': 'CD4081 4 portes ET à 2 entrées',
  'CD4071 quad 2-input OR gate': 'CD4071 4 portes OU à 2 entrées',
  'CD4070 quad 2-input XOR gate': 'CD4070 4 portes OU exclusif à 2 entrées',
  'CD4011 quad 2-input NAND gate': 'CD4011 4 portes NON-ET à 2 entrées',
  'CD4001 quad 2-input NOR gate': 'CD4001 4 portes NON-OU à 2 entrées',
  'CD40106 hex Schmitt-trigger inverter': 'CD40106 6 inverseurs à trigger de Schmitt',
  '74xx08 quad 2-input AND gate': '74xx08 4 portes ET à 2 entrées',
  '74xx32 quad 2-input OR gate': '74xx32 4 portes OU à 2 entrées',
  '74xx86 quad 2-input XOR gate': '74xx86 4 portes OU exclusif à 2 entrées',
  '74xx00 quad 2-input NAND gate': '74xx00 4 portes NON-ET à 2 entrées',
  '74xx02 quad 2-input NOR gate': '74xx02 4 portes NON-OU à 2 entrées',
  '74xx14 hex Schmitt-trigger inverter': '74xx14 6 inverseurs à trigger de Schmitt',
  // Relais
  'Relay OMRON G5V': 'Relais OMRON G5V',
  'Coil voltage (V)': 'Tension de commande (V)',
  'Membrane keypad': 'Clavier matriciel',
  'Text LCD': 'LCD Texte',
  'Interface': 'Interface',
  'I²C (4 wires)': 'I²C (4 fils)',
  'Grove LCD RGB (16×2, I²C) — Beta': 'Grove LCD RGB (16×2, I²C) — Béta',
  'I²C (SDA/SCL)': 'I²C (SDA/SCL)',
  'SPI (4 wires)': 'SPI (4 fils)',
  'Parallel (HD44780)': 'Parallèle (HD44780)',
  '16 × 2': '16 × 2',
  '20 × 4': '20 × 4',
  'OLED display (SSD1306)': 'Écran OLED (SSD1306)',
  'NeoPixel matrix': 'Matrice NeoPixel',
  'NeoPixel ring': 'Anneau NeoPixel',
  'Pushbutton (6mm)': 'Bouton poussoir (6 mm)',
  'NTC temperature sensor': 'Capteur de température (NTC)',
  'LDR (photoresistor)': 'Photorésistance (LDR)',
  'NTC thermistor': 'Thermistance CTN',
  'PTC thermistor': 'Thermistance CTP',
  'Reference illuminance L0 (lx)': 'Éclairement de référence L0 (lx)',
  'Resistance at L0, RL0 (Ω)': 'Résistance à L0, RL0 (Ω)',
  'Sensitivity coefficient (γ)': 'Coefficient de sensibilité (γ)',
  'Resistance at 25 °C (Ω)': 'Résistance à 25 °C (Ω)',
  'Beta coefficient (K)': 'Coefficient B (K)',
  'Slider Tmin (°C)': 'Tmin du curseur (°C)',
  'Slider Tmax (°C)': 'Tmax du curseur (°C)',
  'Temp. coefficient (%/°C)': 'Coefficient de température (%/°C)',
  'Gas sensor (MQ)': 'Capteur de gaz (MQ)',
  'Heart-beat sensor': 'Capteur de pouls',
  'Flame sensor': 'Capteur de flamme',
  'Sound sensor': 'Capteur de son',
  '16-channel PWM driver (PCA9685)': 'Pilote PWM 16 canaux (PCA9685)',
  // Alimentation de laboratoire (les deux derniers sont dessinés SUR le composant)
  'Bench power supply': 'Alimentation de laboratoire',
  'Voltage (V)': 'Tension (V)',
  'Max current supplied (A)': 'Courant max fourni (A)',
  'Output voltage (V)': 'Tension de sortie (V)',
  'Heatsink (°C/W, 0 = none)': 'Radiateur (°C/W, 0 = aucun)',
  'Reader mode (jumper)': 'Mode du lecteur (cavalier)',
  'Move the tag in or out of the antenna loop': 'Approcher ou éloigner le badge de la boucle d\'antenne',
  'Tag away': 'Badge éloigné',
  'Tag in the loop': 'Badge dans la boucle',
  '5 V': '5 V',
  'UART': 'UART',
  'Wiegand': 'Wiegand',
  'Power bank': 'Batterie externe',
  'Voltage': 'Tension',
  'Current limit': 'Courant limite',

  // Photodiode et phototransistor : mêmes trois réglages (le modèle est le même,
  // seul le gain change).
  'Photodiode': 'Photodiode',
  'Phototransistor': 'Phototransistor',
  'Max irradiance (mW/cm²)': 'Éclairement max (mW/cm²)',
  'Resistance at max irradiance (Ω)': 'Résistance à l\'éclairement max (Ω)',
  'Dark resistance (Ω)': 'Résistance à l\'obscurité (Ω)',

  // Appareils de mesure : multimètre et oscilloscope
  'Multimeter': 'Multimètre',
  'Measurement': 'Mesure',
  'DC voltage': 'Tension continue',
  'DC current': 'Courant continu',
  'Current': 'Courant',
  'Oscilloscope': 'Oscilloscope',
  'Volts/div': 'Volts/div',
  'Seconds/div': 'Secondes/div',
  'Trigger edge': 'Front de déclenchement',
  'Rising edge': 'Front montant',
  'Falling edge': 'Front descendant',
  'Label': 'Étiquette',
  'The ammeter is short-circuiting the supply':
    'L\'ampèremètre met l\'alimentation en court-circuit',
  'In current mode the multimeter is a plain wire: put it IN SERIES, inside the branch whose current you want. Straight across the supply it shorts it out.':
    'En mode courant, le multimètre est un simple fil : placez-le EN SÉRIE, dans la branche dont vous voulez connaître le courant. Posé en travers de l\'alimentation, il la met en court-circuit.',
  // Générateur BF (propriétés, formes d'onde, infobulle en minuscules)
  'Function generator': 'Générateur BF',
  'Waveform': 'Forme d\'onde',
  'Frequency (Hz)': 'Fréquence (Hz)',
  'Amplitude, peak-to-peak (V)': 'Amplitude crête-à-crête (V)',
  'DC offset (V)': 'Décalage continu (V)',
  'Duty cycle (%)': 'Rapport cyclique (%)',
  'Sine': 'Sinus',
  'Triangle': 'Triangle',
  'Square': 'Carré',
  'sine': 'sinus',
  'triangle': 'triangle',
  'square': 'carré',

  // Messages de simulation (mises en garde de la barre d'état)
  'Simulation speed cannot be measured (engine clock)':
    'Vitesse de simulation non mesurable (horloge du moteur)',
  '{0}: this board cannot hear a UART reader — set the jumper to the other mode.':
    '{0} : cette carte n\'entend pas un lecteur en liaison série — mettez le cavalier sur l\'autre mode.',
  'Wiring error': 'Erreur de câblage',

  // Nomenclature exportée en CSV (en-tête du tableau)
  'Ref.': 'Repère',
  'Part': 'Composant',
  'Characteristics': 'Caractéristiques',
  'Value': 'Valeur',
  'Comment': 'Commentaire',

  // Propriétés du catalogue
  'Color': 'Couleur',
  'Type': 'Type',
  'Size': 'Taille',
  'Mini': 'Mini',
  'Medium': 'Moyenne',
  'Large': 'Grande',
  'Flipped': 'Retournée',
  'Value (Ω)': 'Valeur (Ω)',
  'Position (%)': 'Position (%)',
  'Brightness (%)': 'Luminosité (%)',
  'Motion detected': 'Mouvement détecté',
  'Tilted': 'Incliné',
  'Temperature (%)': 'Température (%)',
  'Gas level (%)': 'Niveau de gaz (%)',
  'Pulse (%)': 'Pouls (%)',
  'Flame detected': 'Flamme détectée',
  'Sound detected': 'Son détecté',
  'Horn': 'Bras',
  'Single horn': 'Bras simple',
  'Double horn': 'Bras double',
  'Cross horn': 'Bras en croix',
  'State (0/1)': 'État (0/1)',
  'Common pin': 'Broche commune',
  'New project': 'Nouveau projet',
  'Project saved': 'Projet sauvegardé',
  'Category': 'Catégorie',
  'Submit to Kablix…': 'Soumettre à Kablix…',
  'Share your component': 'Partagez votre composant',
  'Export the component as .json (⇩ button next to it in the palette), then send it:':
    'Exportez le composant en .json (bouton ⇩ à côté de lui dans la bibliothèque), puis envoyez-le :',
  'open a GitHub issue with the “Submit new component” template and attach the .json;':
    'ouvrez une issue GitHub avec le modèle « Submit new component » et joignez le .json ;',
  'or propose a pull request on the Kablix repository.':
    'ou proposez une pull request sur le dépôt Kablix.',
  'Open the GitHub form': 'Ouvrir le formulaire GitHub',
  'Close': 'Fermer',
  'Hard keys (instead of membrane)': 'Touches dures (au lieu de membrane)',
  'All names': 'Tous les noms',
  'Selected parts only': 'Uniquement les composants sélectionnés',
  'Show part ids': 'Afficher l\'id des composants',
  'Ctrl+click to lock the position': 'Ctrl + clic pour verrouiller la position',
  '{0} wire(s) selected': '{0} câble(s) sélectionné(s)',
  'Delete these wires': 'Supprimer ces câbles',
  '{0} label(s) selected': '{0} étiquette(s) sélectionnée(s)',
  '{0} item(s) selected — Ctrl+C copies them as a picture, curves included.':
    '{0} élément(s) sélectionné(s) — Ctrl+C les copie en image, courbes comprises.',
  'Delete these labels': 'Supprimer ces étiquettes',
  'Common cathode (K)': 'Cathode commune (K)',
  'Common anode (A)': 'Anode commune (A)',
  'Digits': 'Chiffres',
  '1 digit': '1 chiffre',
  '2 digits': '2 chiffres',
  '4 digits': '4 chiffres',
  'Colon (clock)': 'Deux-points (horloge)',
  'Clock colon (:)': 'Deux-points horloge (:)',
  'Distance (cm)': 'Distance (cm)',
  'Temperature (°C)': 'Température (°C)',
  'Humidity (%)': 'Humidité (%)',
  'Columns': 'Colonnes',
  '3 columns (3×4)': '3 colonnes (3×4)',
  '4 columns (4×4)': '4 colonnes (4×4)',

  // Modèles du créateur
  'LED (lit when A=high and K=low)': 'LED (allumée si A=haut et K=bas)',
  'Pushbutton (pulls the pin to GND)': 'Bouton poussoir (tire la broche à GND)',
  'Resistor (joins its two pins)': 'Résistance (relie ses deux broches)',
  'Buzzer (active when voltage across 1 and 2)': 'Buzzer (actif si tension entre 1 et 2)',
  'Bipolar transistor (saturated switch C→E)': 'Transistor bipolaire (interrupteur saturé C→E)',
  'Relay (coil B1/B2 switches Com from NF to NO)': 'Relais (la bobine B1/B2 fait passer Com de NF à NO)',
  'Digital source (state set in Properties)': 'Source numérique (état piloté dans Propriétés)',
  'Analog source (value set in Properties)': 'Source analogique (valeur pilotée dans Propriétés)',
  'Decorative (no behavior)': 'Décoratif (aucun comportement)',

  // Couleurs Dupont
  'Red': 'Rouge',
  'Yellow': 'Jaune',
  'Green': 'Vert',
  'Blue': 'Bleu',
  'Purple': 'Violet',
  'Gray': 'Gris',
  'Fuchsia': 'Fuchsia',
  'Black': 'Noir',
  'Brown': 'Marron',
  'Orange': 'Orange',
  'White': 'Blanc',
  'GYR': 'VJR',

  // Sonde logique : composant, couleurs de voie (voies-couleurs.mts) et nom de
  // voie affiché dans l'analyseur.
  'Logic probe': 'Sonde logique',
  'Colour': 'Couleur',
  'Amber': 'Ambre',
  'Dark green': 'Vert foncé',
  'Teal': 'Bleu canard',
  'Pink': 'Rose',
  '{0} — already used by another probe': '{0} — déjà prise par une autre sonde',
  'Pin {0}': 'Broche {0}',
  'unclipped': 'décrochée', // « non accrochée » déborde de la colonne des noms

  // Analyseur logique : messages du tracé, état de capture, menus « T » et « P »
  // sous le nom de chaque voie, et réglages de la voie.
  'No logic probe on the board — clip one onto a pin.':
    'Aucune sonde logique sur le montage — accrochez-en une sur une broche.',
  'No edge captured yet.': 'Aucun front capturé pour l\'instant.',
  'Probe not clipped: drop its tip right onto a pad.':
    'Sonde décrochée : posez sa pointe pile sur une pastille.',
  'Nothing to listen to here: this point never reaches a board pin. Clip onto the signal pad.':
    'Rien à écouter ici : ce point ne rejoint aucune broche de la carte. Accrochez la sonde sur la pastille du signal.',
  'Power pad (VCC/GND): a steady level, no edge. Clip onto the signal pad.':
    'Pastille d\'alimentation (VCC/GND) : un niveau fixe, aucun front. Accrochez la sonde sur la pastille du signal.',
  'analog-capable pin: only 0/1 shown': 'broche analogique : seuls les 0/1 sont montrés',
  'Waiting for the trigger edge…': 'En attente du front de déclenchement…',
  'Show hidden channels ({0})': 'Réafficher les voies masquées ({0})',
  'Capturing… {0} (waiting for the trigger edge)':
    'Capture en cours… {0} (en attente du front de déclenchement)',
  'Capturing… {0}': 'Capture en cours… {0}',
  'Last capture: {0} ms': 'Dernière capture : {0} ms',
  'No trigger': 'Sans déclenchement',
  'No decoding': 'Sans décodage',
  'Bus': 'Bus',
  'none': 'aucune',
  'Mode': 'Mode',
  'Format': 'Format',
  'Sensor': 'Capteur',
  'Remove': 'Retirer',
  'Remove this decoding': 'Retirer ce décodage',
  'Active-low line: read the channel upside down (idle high).':
    'Ligne active à l\'état bas : lire la voie à l\'envers (repos à l\'état haut).',
  'Hide this channel: it keeps its capture, it just leaves the screen.':
    'Masquer cette voie : elle garde sa capture, elle quitte seulement l\'écran.',
  'Hide': 'Masquer',
  'Baud': 'Bauds',
  'auto': 'auto',
  'Tolerance %': 'Tolérance %',
  // Analyseur logique (v2026.9.6) : état de capture, bulles de la marge, marqueurs, décodage.
  'Capture full: {0} kept ({1} edges per channel). Click Restart capture to capture anew.':
    'Capture pleine : {0} de mesure ({1} fronts par voie). Cliquez sur Relancer la capture pour capturer à nouveau.',
  'Frame start':
    'Début de trame',
  'Values':
    'Valeurs',
  'Write each bit under the signal, with a marker between bits.':
    'Écrire chaque bit sous le signal, avec un repère entre deux bits.',
  'Bits':
    'Bits',
  'Invert':
    'Inverser',
  'Channel settings: name, invert, hide, baud rate, tolerance':
    'Réglages de la voie : nom, inversion, masquage, débit en bauds, tolérance',
  'Trigger: wait for an edge on this channel, then freeze the capture on it':
    'Déclenchement : attendre un front sur cette voie, puis figer la capture dessus',
  'Trigger on this channel: {0}. Click to change or remove it.':
    'Déclenchement sur cette voie : {0}. Cliquez pour le changer ou le retirer.',
  'Decoding: read a bus on this channel (I²C, SPI, UART, 1-Wire, DHT, DMX512)':
    'Décodage : lire un bus sur cette voie (I²C, SPI, UART, 1-Wire, DHT, DMX512)',
  'Decoding: {0}. Click for its settings or to remove it.':
    'Décodage : {0}. Cliquez pour ses réglages ou pour le retirer.',
  'Marker {0}: drag it along the curves; drop it back in the names column to park it.':
    'Marqueur {0} : faites-le glisser le long des courbes ; lâchez-le dans la colonne des noms pour le ranger.',
  'Marker {0}: drag it onto the curves. With M1 and M2 placed, the time between them is shown and the exports keep only that span.':
    'Marqueur {0} : faites-le glisser sur les courbes. M1 et M2 posés, l\'écart entre eux s\'affiche et les exports ne gardent que cette plage.',
  'Window marker {0}: drag it onto the curves. F1 and F2 frame a span set relative to the trigger: ⏮ ⏭ carry it to the same place in the frame they reach, so the same spot can be checked frame after frame.':
    'Marqueur de fenêtre {0} : faites-le glisser sur les courbes. F1 et F2 encadrent une plage réglée par rapport au déclenchement : ⏮ ⏭ la portent au même endroit de la trame atteinte, pour vérifier le même passage d\'une trame à l\'autre.',
  'Bring M1 and M2 back to their starting place':
    'Ramener M1 et M2 à leur place de départ',
  'Bring F1 and F2 back to their starting place':
    'Ramener F1 et F2 à leur place de départ',
  // Analyseur logique : annotations des décodeurs (analyseur-decodage.mts). Les
  // termes des normes (START, STOP, ACK, BREAK, RESET) ne se traduisent pas.
  'START rep.': 'START rép.',
  'truncated': 'tronqué',
  'addr {0} {1}': 'adr {0} {1}',
  'framing': 'cadrage',
  'parity': 'parité',
  'checksum ✓': 'somme ✓',
  'CHECKSUM ✗': 'SOMME ✗',
  'REQUEST': 'DÉPART',
  'PRESENCE': 'PRÉSENT',
  '{0} %RH': '{0} %HR',

  // Aide
  'In simulation: Ctrl+click keeps it pressed.': 'En simulation : Ctrl+clic le maintient enfoncé.',
  'Ctrl+click to lock the unstable state': 'Ctrl+clic pour verrouiller l’état instable',
  'No readable variable here (C: global variables only).':
    'Aucune variable lisible ici (en C : variables globales seulement).',
  'ℹ Only global variables are shown': 'ℹ Seules les variables globales sont affichées',
  'In C/Arduino, declare a variable outside setup() and loop() (global) to inspect it here.':
    'En C/Arduino, déclarez une variable hors de setup() et loop() (globale) pour la voir ici.',
  'No readable variable (define module-level variables to inspect them).':
    'Aucune variable lisible (définissez des variables au niveau du module pour les inspecter).',
  'No readable variable here.': 'Aucune variable lisible ici.',
  'ℹ Only global and static variables are shown': 'ℹ Seules les variables globales et static sont affichées',
  'In C/Arduino, a variable declared inside setup() or loop() has no fixed address. Declare it outside any function (global), or add “static” before its type, to inspect it here.':
    'En C/Arduino, une variable déclarée dans setup() ou loop() n’a pas d’adresse fixe. Déclarez-la hors de toute fonction (globale), ou ajoutez « static » devant son type, pour la voir ici.',
  'Variables not readable here:': 'Variables illisibles ici :',
  'and {0} more': 'et {0} autres',
  'To be seen, declare variables outside any function, or add the word static in front (e.g. static int myVar = analogRead(A0);).':
    'Pour les voir, déclarez les variables hors de toute fonction, ou ajoutez le mot static devant (ex. static int maVar = analogRead(A0);).',
  // Masquage des variables du panneau (œil de chaque ligne / liste du titre)
  'Show the hidden variables': 'Afficher les variables masquées',
  'Click to hide': 'Cliquer pour masquer',
  'Show this variable again': 'Réafficher cette variable',
  'Show all again': 'Tout réafficher',
  'No hidden variable — click the 👁 of a variable to hide it.':
    'Aucune variable masquée — cliquez sur le 👁 d’une variable pour la masquer.',
  'All variables are hidden (click “Variables” to show them again).':
    'Toutes les variables sont masquées (cliquez sur « Variables » pour les réafficher).',

  // Base d'affichage d'une variable (menu au clic sur son nom ou sa valeur)
  'Display of “{0}”': 'Affichage de « {0} »',
  'Click to change the display base': 'Cliquer pour changer la base d’affichage',
  'Binary': 'Binaire',
  'Hexadecimal': 'Hexadécimal',
  'Decimal': 'Décimal',
  'Character': 'Caractère',

  // Moniteur série / console
  'Serial monitor': 'Moniteur série',
  'Console': 'Console',

  // Traceur de courbes
  'Click to hide/show this curve': 'Cliquer pour masquer/afficher cette courbe',
  'Freeze the display (data keeps being collected)':
    "Figer l'affichage (les mesures continuent d'être collectées)",
  'Resume the display (data keeps being collected)':
    "Reprendre l'affichage (les mesures continuent d'être collectées)",

  // Palette de composants
  '⚙ Manage components': '⚙ Gérer les composants',

  // Barre d'outils du canvas
  'Auto-route the wires (right angles)': 'Autoroutage des fils (angles droits)',
  'Auto-routing the wires…': 'Autoroutage des fils…',
  'Re-routing the wires from scratch…': 'Retracé complet des fils…',
  'Auto-routing stopped: {0} of {1} wires routed':
    'Autoroutage interrompu : {0} fils routés sur {1}',
  'Zoom in': 'Zoom avant',
  'Zoom out': 'Zoom arrière',
  'Drag a pin endpoint onto another pin to reconnect it.':
    'Glissez l’extrémité d’un fil sur une autre broche pour la reconnecter.',

  // Étiquettes de texte libre (mode « T »). « Workshop » désigne le réglage de
  // l'atelier — la valeur héritée quand la propriété n'est pas forcée.
  'Free text label. Drag it to move it; with the text mode (T) on, click it to edit it.':
    'Étiquette de texte libre. Glissez-la pour la déplacer ; en mode texte (T), cliquez-la pour la modifier.',
  'Text color': 'Couleur du texte',
  'Background color': 'Couleur du fond',
  'Background opacity': 'Transparence du fond',
  'Text size': 'Taille du texte',
  'Workshop size': "Taille de l'atelier",
  'Font': 'Police',
  'Workshop font': "Police de l'atelier",
  'Sans serif': 'Sans empattement',
  'Serif': 'Avec empattement',
  'Monospace': 'Chasse fixe',
  'Handwriting': 'Écriture manuscrite',
  'Delete this label': 'Supprimer cette étiquette',

  // Défaut de commande : le transistor sature avant de passer le courant demandé.
  'The driving transistor cannot pass enough current':
    'Le transistor de commande ne peut pas passer assez de courant',
  'This transistor saturates: it only passes gain × base current, **{1} mA**, while the motor draws **{0} mA**, so the motor stays stalled. Lower the base resistor to drive more base current, or use a transistor with more gain.':
    'Ce transistor sature : il ne passe que gain × courant de base, **{1} mA**, alors que le moteur demande **{0} mA** ; le moteur reste bloqué. Baissez la résistance de base pour envoyer plus de courant de base, ou prenez un transistor de plus grand gain.',
  // Lot de traduction avant publication 2026.10.0
  'Capacity (mAh)':
    'Capacité (mAh)',
  'Custom…':
    'Personnalisé…',
  'Time window, for example 1h30 or 45 min or 90 s':
    'Fenêtre de temps, par exemple 1h30, 45 min ou 90 s',
  'Code check':
    'Relecture du code',
  'Line {0}: analogWrite on pin {1}, which has no PWM':
    'Ligne {0} : analogWrite sur la broche {1}, qui n\'a pas de PWM',
  'analogWrite only works on the PWM pins (2 to 13 and 44 to 46). Elsewhere the pin only goes fully high or fully low, never in between.':
    'analogWrite ne marche que sur les broches PWM (2 à 13 et 44 à 46). Ailleurs, la broche passe seulement tout en haut ou tout en bas, jamais entre les deux.',
  'analogWrite only works on the PWM pins (3, 5, 6, 9, 10, 11 on this board). Elsewhere the pin only goes fully high or fully low, never in between.':
    'analogWrite ne marche que sur les broches PWM (3, 5, 6, 9, 10, 11 sur cette carte). Ailleurs, la broche passe seulement tout en haut ou tout en bas, jamais entre les deux.',
  'Line {0}: pin {1} is read but pinMode() is never called on it':
    'Ligne {0} : la broche {1} est lue mais pinMode() n\'est jamais appelé dessus',
  'This pin is read but never declared: add pinMode(pin, INPUT) or INPUT_PULLUP in setup(). It works by luck on an AVR board, not on every board.':
    'Cette broche est lue mais jamais déclarée : ajoutez pinMode(broche, INPUT) ou INPUT_PULLUP dans setup(). Cela marche par chance sur une carte AVR, pas sur toutes.',
  'Line {0}: pin {1} is read but nothing is wired to it':
    'Ligne {0} : la broche {1} est lue mais rien n\'y est branché',
  'The code reads this pin but nothing is connected to it: it floats and reads random values. Wire a sensor or a button to it, or enable the internal pull-up.':
    'Le code lit cette broche mais rien n\'y est connecté : elle flotte et lit des valeurs au hasard. Branchez un capteur ou un bouton, ou activez la résistance de rappel interne.',
  'Line {0}: pin {1} is driven but nothing is wired to it':
    'Ligne {0} : la broche {1} est pilotée mais rien n\'y est branché',
  'The code drives this pin but nothing is connected to it, so nothing will react. Wire the component to this pin, or fix the pin number in the code.':
    'Le code pilote cette broche mais rien n\'y est connecté : rien ne réagira. Branchez le composant sur cette broche, ou corrigez le numéro de broche dans le code.',
  'Pin {0} is wired to this component but the code never uses it':
    'La broche {0} est câblée sur ce composant mais le code ne l\'utilise jamais',
  'This component is wired to a pin that the code never uses, so it will do nothing. Use the pin in the code, or move the wire.':
    'Ce composant est câblé sur une broche que le code n\'emploie jamais : il ne fera rien. Utilisez la broche dans le code, ou déplacez le fil.',
  'Line {0}: the code drives {1} LEDs but the strip has {2}':
    'Ligne {0} : le code pilote {1} LED mais le ruban en compte {2}',
  'The code drives fewer LEDs than the strip has. The LED right after the last one driven receives the end frame (0xFF bytes) and lights up white. Set the same number of LEDs in the code and on the strip, or end the frame with 0x00 bytes.':
    'Le code pilote moins de LED que le ruban n\'en compte. La LED qui suit la dernière pilotée reçoit la trame de fin (octets 0xFF) et s\'allume en blanc. Réglez le même nombre de LED dans le code et sur le ruban, ou terminez la trame par des octets 0x00.',
  'Line {0}: the program is stuck waiting for pin {1}':
    'Ligne {0} : le programme reste bloqué à attendre la broche {1}',
  'This loop does nothing but wait for the pin to change: while it lasts, the program can do nothing else. Use an interrupt (attachInterrupt / pin.irq) so the program stays free.':
    'Cette boucle ne fait qu\'attendre que la broche change : tant qu\'elle dure, le programme ne peut rien faire d\'autre. Utilisez une interruption (attachInterrupt / pin.irq) pour laisser le programme libre.',
  'Badge earned':
    'Badge obtenu',
  'Achievements':
    'Succès',
  'Proof of mastery':
    'Preuve de maîtrise',
  'Effort and process':
    'Effort et processus',
  'Ohm\'s law':
    'Loi d\'Ohm',
  'You lit an LED with the right series resistor on your first run, without destroying anything.':
    'Vous avez allumé une LED avec la bonne résistance en série dès le premier lancement, sans rien détruire.',
  'Logic level':
    'Niveau logique',
  'A 5 V sensor is read by a 3.3 V board through a voltage divider: the pin gets a safe level and the board survives.':
    'Un capteur 5 V est lu par une carte 3,3 V à travers un pont diviseur : la broche reçoit un niveau sûr et la carte survit.',
  'No badge yet':
    'Aucun badge pour l\'instant',
  'Bus mastered':
    'Bus maîtrisé',
  'You decoded a real I²C frame with the logic analyzer: the address and the acknowledge are readable.':
    'Vous avez décodé une vraie trame I²C avec l\'analyseur logique : l\'adresse et l\'accusé de réception sont lisibles.',
  'No waiting':
    'Sans attendre',
  'Your circuit blinks without a single delay(): you keep time with millis() or with a timer, so the microcontroller stays free.':
    'Votre montage clignote sans un seul delay() : vous comptez le temps avec millis() ou avec un timer, le microcontrôleur reste libre.',
  'Interrupt':
    'Interruption',
  'An input was handled by an interrupt (attachInterrupt, pin.irq) instead of a waiting loop.':
    'Une entrée a été traitée par une interruption (attachInterrupt, pin.irq) au lieu d\'une boucle d\'attente.',
  'Frugal':
    'Économe',
  'Your circuit averages less than 1 mA: sleeping between two jobs is how a coin cell lasts years.':
    'Votre montage consomme moins de 1 mA en moyenne : dormir entre deux tâches, c\'est ainsi qu\'une pile bouton dure des années.',
  'The right rating':
    'Le bon calibre',
  'A motor runs, driven by a transistor, with nothing burning or collapsing: you sized the power stage.':
    'Un moteur tourne, commandé par un transistor sans que rien ne brûle ni ne s\'effondre : vous avez bien dimensionné l\'étage de puissance.',
  'Three protocols':
    'Trois protocoles',
  'You ran I²C, SPI and a serial link, each in a different project.':
    'Vous avez fait tourner I²C, SPI et une liaison série, chacun dans un projet différent.',
  'First puff of smoke':
    'Premier nuage de fumée',
  'Your first burned component. Everybody gets one: the mistake helps you progress.':
    'Votre premier composant grillé. Tout le monde en a un : l\'erreur vous aide à progresser.',
  'Twice':
    'Deux fois',
  'A circuit burned, then the same project ran cleanly: you fixed it.':
    'Un montage a grillé, puis le même projet a tourné sans problème : vous l\'avez corrigé.',
  'Fault hunter':
    'Chercheur de panne',
  'Three different faults fixed in the same session.':
    'Trois défauts différents corrigés dans la même séance.',
  'Step by step':
    'Au pas à pas',
  'A breakpoint set and ten steps executed: you read your program instead of guessing.':
    'Un point d\'arrêt posé et dix pas exécutés : vous avez lu votre programme au lieu de deviner.',
  'With the instrument':
    'À l\'instrument',
  'You measured with a multimeter or an oscilloscope before changing the circuit.':
    'Vous avez mesuré au multimètre ou à l\'oscilloscope avant de modifier le montage.',
  'Persevering':
    'Persévérant',
  'Five simulation runs of the same project in one day.':
    'Cinq lancements de simulation du même projet dans la journée.',
  'Neatly done':
    'Au propre',
  'A diagram of more than ten components where every wire is clean: right angles, nothing crossing a part.':
    'Un schéma de plus de dix composants dont tous les fils sont propres : angles droits, rien qui traverse une pièce.',
  'Documented':
    'Documenté',
  'A project carrying at least three text labels: whoever opens it understands it.':
    'Un projet portant au moins trois étiquettes de texte : celui qui l\'ouvre le comprend.',
  'Board current':
    'Courant de la carte',
  'Charge used':
    'Charge consommée',
  'The board does not start: {0} gives {1} V on {2}, which needs {3} to {4} V.':
    'La carte ne démarre pas : {0} donne {1} V sur {2}, qui demande de {3} à {4} V.',
  '{0} was short-circuited: its + is wired straight to its −.':
    '{0} est en court-circuit : son + est relié directement à son −.',
  'Please read ({0} s)':
    'Lisez attentivement ({0} s)',
  'I have read this':
    'J\'ai lu',
  '{0}: charge':
    '{0} : charge',
  '{0}: voltage':
    '{0} : tension',
  '{0}: battery life':
    '{0} : autonomie',
  '{0}: battery is running low ({1} %)':
    '{0} : charge faible ({1} %)',
  '{0} is empty: the board switched off after {1} of program.':
    '{0} est vide : la carte s\'est éteinte après {1} de programme.',
  '{0} dropped to {1} V: the board switched off after {2} of program ({3} needs at least {4} V).':
    '{0} est tombée à {1} V : la carte s\'est éteinte après {2} de programme ({3} demande au moins {4} V).',
  'Running without a program…':
    'Exécution sans programme…',
  'This board was destroyed: one of its pins was fed above {0} V. A Pico runs on 3.3 V and its GPIOs are NOT 5 V tolerant — a 5 V sensor or a generator wired straight to a pin destroys it. Use a voltage divider or a level shifter.':
    'Cette carte a été détruite : une de ses broches a reçu plus de {0} V. Une Pico fonctionne en 3,3 V et ses GPIO ne tolèrent PAS le 5 V : un capteur 5 V ou un générateur relié directement à une broche la détruit. Utilisez un pont diviseur ou un adaptateur de niveau.',
  'This battery was destroyed: its + is wired straight to its − (short circuit). A real one would have heated up in seconds, then caught fire or exploded.':
    'Cette pile a été détruite : son + est relié directement à son − (court-circuit). Une vraie pile aurait chauffé en quelques secondes, puis pris feu ou explosé.',
  'This board was destroyed: {0} gave {1} V on {2}, which takes at most {3} V. A 9 V battery on VSYS/VBUS has no regulator to protect it.':
    'Cette carte a été détruite : {0} a donné {1} V sur {2}, qui accepte {3} V au plus. Une pile 9 V sur VSYS/VBUS n\'a aucun régulateur pour la protéger.',
  'Open the analyzer in a new window': "Ouvrir l'analyseur dans une nouvelle fenêtre",
  'Capture stopped: {0} kept. Click Restart capture to capture anew.':
    'Capture arrêtée : {0} de mesure conservés. Cliquez sur Relancer la capture pour capturer à nouveau.',
  'All frames are identical.':
    'Toutes les trames sont identiques.',
  'Clock of the I²C decoding: settings are on the SDA channel.':
    'Horloge du décodage I²C : les réglages sont sur la voie SDA.',
  'Bit':
    'Bit',
  'LED strip':
    'Ruban de LED',
  'LED count':
    'Nombre de LED',
  'Protocol':
    'Protocole',
  'Color order':
    'Ordre des couleurs',
  'WS2811':
    'WS2811',
  'WS2812(B) / SK6812':
    'WS2812(B) / SK6812',
  'APA102':
    'APA102',
  'WS2801':
    'WS2801',
  'RGB':
    'RVB',
  'BRG':
    'BRV',
  'GRB':
    'VRB',
  'Connector':
    'Connecteur',
  'No connector':
    'Aucun connecteur',
  'End':
    'Extrémité',
  'Dot':
    'Point',
  'Arrow':
    'Flèche',
  'This part is not powered':
    'Ce composant n\'est pas alimenté',
  'Supply too low: {0} V, {1} V minimum':
    'Alimentation trop basse : {0} V, {1} V minimum',
  'This part is not powered: its supply pin must reach a supply rail and its GND a ground.':
    'Ce composant n\'est pas alimenté : sa broche d\'alimentation doit atteindre un rail d\'alimentation et sa broche GND une masse.',
  'The supply is below the {0} V the chip needs, so its output stays at 0 V. Raise the supply (on a Pico use VSYS, not 3V3).':
    'L\'alimentation est sous les {0} V qu\'il faut à la puce : sa sortie reste à 0 V. Relever l\'alimentation (sur une Pico, utiliser VSYS et non 3V3).',
  'Input too low: {0} V, {1} V needed to regulate':
    'Entrée trop basse : {0} V, {1} V nécessaires pour réguler',
  'The regulator needs its input at least {0} V above its output setting. Below that the output drops with the input. Raise the input voltage or lower the Voltage property.':
    'Le régulateur veut une entrée d\'au moins {0} V au-dessus de la tension réglée. En dessous, la sortie baisse avec l\'entrée. Relever la tension d\'entrée ou baisser la propriété Tension.',
  'Thermal shutdown: {0} W dissipated, junction at {1} °C':
    'Coupure thermique : {0} W dissipés, jonction à {1} °C',
  'The regulator dissipates (Vin − Vout) × I as heat and its protection cut the output. Lower the input voltage or the current, or add a heatsink (Heatsink property).':
    'Le régulateur dissipe (Ventrée − Vsortie) × I en chaleur et sa protection a coupé la sortie. Baisser la tension d\'entrée ou le courant, ou ajouter un radiateur (propriété Radiateur).',
  'Regulator too hot: {0} W dissipated, junction at {1} °C':
    'Régulateur trop chaud : {0} W dissipés, jonction à {1} °C',
  'The regulator dissipates (Vin − Vout) × I as heat. Lower the input voltage or the current, or add a heatsink (Heatsink property).':
    'Le régulateur dissipe (Ventrée − Vsortie) × I en chaleur. Baisser la tension d\'entrée ou le courant, ou ajouter un radiateur (propriété Radiateur).',
  // Environnement programmé
  'A colon is missing between the time and the event: “5s : temperature = 20”.':
    'Il manque « : » entre l\'instant et l\'événement : « 5s : température = 20 ».',
  'Time not understood: write “5s”, “200ms”, “1min30” or a range “5s-15s”.':
    'Instant incompris : écrire « 5s », « 200ms », « 1min30 » ou un intervalle « 5s-15s ».',
  'The end of the range must come after its start.': 'La fin de l\'intervalle doit venir après son début.',
  'Nothing after the colon: write “temperature = 20”.': 'Rien après « : » : écrire « température = 20 ».',
  '“repeat” takes a single time, after 0s: “40s : repeat”.':
    '« répéter » demande un seul instant, après 0s : « 40s : répéter ».',
  '“repeat” can be written only once.': '« répéter » ne s\'écrit qu\'une fois.',
  'An equals sign is missing: write “temperature = 20”.': 'Il manque « = » : écrire « température = 20 ».',
  '“{0}” belongs to one component: write “{1}.{0}”.': '« {0} » appartient à un seul composant : écrire « {1}.{0} ».',
  'Unknown quantity “{0}”. For the whole board: {1}.': 'Grandeur inconnue « {0} ». Pour toute la carte : {1}.',
  'No component “{0}” in this project.': 'Aucun composant « {0} » dans ce projet.',
  '“{0}” has nothing to set.': '« {0} » n\'a rien à régler.',
  '“{0}” does not have “{1}”. Possible: {2}.': '« {0} » n\'a pas de « {1} ». Possible : {2}.',
  'Write “yes” or “no”.': 'Écrire « oui » ou « non ».',
  '“{0}” is yes or no: give a single time, not a range.':
    '« {0} » vaut oui ou non : donner un seul instant, pas un intervalle.',
  'A number is expected.': 'Un nombre est attendu.',
  'Unit expected: {0} (it can be left out).': 'Unité attendue : {0} (elle est facultative).',
  'No unit here: a number alone.': 'Pas d\'unité ici : un nombre seul.',
  'Never reached: everything starts again before this time.': 'Jamais atteint : tout recommence avant cet instant.',
};

// `zh` : chinois simplifié (VS Code : zh-cn). zh-tw retombe aussi dessus.
const DICTS: Record<string, Record<string, string>> = { fr: FR, es: ES, zh: ZH };

let dict: Record<string, string> = {};
let current = 'en';

/** Initialise la langue ('fr', 'fr-FR', 'en'…). Anglais par défaut. */
export function initLocale(language: string | undefined): void {
  const base = (language ?? 'en').toLowerCase().split(/[-_]/)[0];
  current = base;
  dict = DICTS[base] ?? {};
}

/** Langue active ('fr', 'en'…) — pour les tables qui ne passent pas par t(),
 *  comme les préfixes de repère (R1, BP2…), trop courts pour servir de clé. */
export function locale(): string {
  return current;
}

/** Traduit une chaîne source et remplace {0}, {1}… par les arguments. */
export function t(source: string, ...args: Array<string | number>): string {
  let text = dict[source] ?? source;
  args.forEach((arg, i) => {
    text = text.replaceAll(`{${i}}`, String(arg));
  });
  return text;
}
