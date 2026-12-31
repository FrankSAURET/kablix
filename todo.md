# À faire — piste mécatronique (Kablix + Kompix Editor)

**Légende du todo** (le travail de Claude ; Frank répond dans la [recette](Recette%20mécatronique.md), pas ici) :

| Symbole | Sens |
| --- | --- |
| 🔧 | Pas encore fait, à faire par Claude |
| ✅ | Fait par Claude (l'essai par Frank se suit dans la recette) |
| ⏳ | En attente ou reporté, raison à côté |
| ℹ️ | Information, rien à faire |
| *sans symbole* | Point neuf écrit par Frank, pas encore pris |

1. ✅ (P31.1, v2026.10.0.189 Kompix Editor, recette K43.5, K43.10 et K43.11) — La marquage sur la arduino (sur les connecteurs doit être des 2 cotés et la barre qui contient Digital (PWM~) doit aller de 13 à 0. Entre 7 et 8 un connecteur plein doit être mis et pareil entre Vin et A0
2. ![image](./images/pasted_20261231-134317.png)

   Dans un cas comme celui-ci un seul curseur et une seule ligne de propriété. Si possible sur l'élément en mouvement
3. Dans kompix editor, tu passe les infos du menu hamburger (nouveau, ouvrir, récent, enregistrer enregistre sous, dans la barre d'outil tout à gauche avec les même icones que kablix. Ressere les bouton de cette barre. 
4. Dans le menu hamburger, aide disparait et ces items + associer les fichier .kompix apparaisse dans une rubrique sans titre
5. aperçu STEP dans Kompix Editor
6. Rajoute recent aussi dans le panneau kompix editor
7. Déplier bib, piece ou propriété doit l'agrandir pour le voir en  entier si possible
8. coloriser bib, piece ou propriété dans des teintes différentes (en  respectant le thème)
9. Pour tous les composant la boule de placement doit permettre d'enficher le composant dns une carte ou une platine d'essais et donc afleurer à sa carte
10. Couleur des boitier métal des composant = inox pour tous sauf spécifié
11. Rajouter un export de la vue à l'écran en svg ou webp
12. ✅ (P30.1, v2026.11.5.528, recette A14) — Modifie l'icône explication. Le fond du bouton tout rouge (celui actuel), le sumbole jaune par dessus. Pas de contour et pas de blanc de bouton autour
13. ✅ (P30.2, v2026.11.5.529, recette A15) — Je t'ai fais un bouton 3D dans ![C:\- VS Code\Extensions\Kablix-mecatronique\media\icones](./media/icones.svg)pour remplacer le 3D texte
14. ✅ (P30.10, v2026.11.5.534, recette K10 à K62) — Reprend les k non traité de la recette pour les mettre à jour avec les modifications et complèter le texte avec les liens, les détails
15. ✅ (P30.3, v2026.10.0.178 Kompix Editor, recette K57 ; v2026.11.5.530 Kablix, recette A16) — Traduit horn pour les servo
16. ✅ (P30.4, v2026.11.5.531, recette R.26 à R.29) — Fais en sorte que je puisse coller des images dans la recette. Si possible dans la zone de texte.
17. ✅ (P30.5, v2026.10.0.179 Kompix Editor, recette K58) — Tes nouveaux composants 3D sont super. Je fais comment pour les récupérer. Je voudrais un export par piece  et  assemblage au format freecad.
18. ✅ (P30.6, v2026.10.0.180 Kompix Editor, recette K59 ; v2026.11.5.530 Kablix, recette A16) — Lisse les textes des cartes et des composants. en zoomant on voit les traits avec les angles qui débordent. Au besoin utilise des polices existantes ou fabrique les. Tu trouvera le logo raspberry sur wikipedia en svg
19. ✅ (P30.7, v2026.10.0.181 Kompix Editor, recette K60 ; rien à changer dans Kablix) — Inutilie que ses cartes apparaissent sou forme d'arborescence dans kompix editor ou kablix.
20. ✅ (P30.8, v2026.10.0.182 Kompix Editor, recette K61 ; v2026.11.5.532 Kablix, recette A17) — On doit pouvoir rajouter le broches aux pico (pico W)
21. ✅ (P30.9, v2026.11.5.533, recette A18) — L'icone recadrer de kompix editor est mieu que celle de kablix. met la meme pour kablix 
22. 
23. ✅ (P29.1, v2026.10.0.174 Kompix Editor, recette K54) — Faire gérer une liste de récent à kompix editor
24. ✅ (P29.2, v2026.10.0.173 Kompix Editor, recette K53) — La bibliothèque de kompix editor doit avoir un fonctionnement en accordeao (seule une catégorie est dépliée à la fois
25. ⏳ (P29.6, à faire de jour) — Fais le ménage dans les fichiers que j'ai créé ou modifié pour faire la recette (supprime tout ce qui ne  sert à rien et remet en état ce qui doit servir).

## Suite du 31/12/2026 (points neufs 1 à 11 ci-dessus, puis réponses de la recette du 31/12) — AVANT tout le reste

Ordre de Frank (31/12/2026) : travail en continu, fin **vendredi 01/01/2027 à 9 h au plus tard**, 70 % du crédit de la semaine au maximum, `.vsix` construits par le lanceur juste avant la fin. Le todo d'abord (P31.1 à P31.8), la recette ensuite (P31.9 et suivants). Un point = un lot, à couper s'il est trop gros (P31.3a, P31.3b…).

- **Fin de nuit** : un lot commencé après 7 h doit être livré (ou coupé proprement et livré en partie) avant **8 h 40**. Rien de moitié fait dans le dossier à cette heure-là, le `.vsix` se construit dessus.
- Chaque point a sa consigne dans `C:/Users/Frank/.claude/nuit/a-lancer/` (numéros 41 et suivants, projet dans le nom). Le lanceur les prend dans l'ordre. Consignes épuisées : reprise ordinaire du todo par une session Kablix.
- Point livré = ✅ ici avec son numéro de version, ✅ sur le point neuf correspondant quand tous ses lots sont faits, lignes ajoutées à la recette. Ligne ❌ ou ❓ de Frank corrigée : remise à ⬜ (sans jeton de priorité) avec l'étape à refaire, sa réponse gardée mot pour mot.
- Réponse ✅ suivie d'une demande ou d'une lettre [B] : la demande se fait, la ligne reste ✅ et l'essai va dans une ligne neuve.
- Texte exact des réponses et des questions : dans la recette, à la ligne citée. La relire avant de commencer, avec ses images (`recette-images/`).
- **Fichiers modifiés par Frank et cités par un point** (`led`, `relais`, `relais-srd`, `pico`, `phototransistor`, `rgb-led`, `araignee`, `essai-chassis`…) : avant d'y toucher, copier sa version dans `A Examiner/` du même dépôt (arborescence gardée), lire ce qu'il a changé, garder ses réglages voulus. Fichiers non cités par le point : ne pas y toucher.
- Un paquet 3D changé dans Kompix Editor et embarqué dans Kablix (`media/paquets3d/`) se ré-embarque au point P31.24, pas à chaque lot. L'inscrire dans la liste de ce point.

### Le todo

1. ✅ v2026.10.0.189, recette K43.5, K43.10 et K43.11 — **P31.1, Kompix Editor** — volume 3D de l'Uno (point neuf 1, recette K43.5 ❌) : marquage des connecteurs des **deux** côtés des barrettes ; la barre qui porte « DIGITAL (PWM~) » va de 13 à 0 ; entre 7 et 8, et entre Vin et A0, l'intervalle est comblé par du connecteur plein (sans trou). La Mega si elle a le même défaut.
2. 🔧 **P31.2, Kompix Editor** — une liaison = **un seul curseur et une seule ligne de propriétés** (point neuf 2, image `images/pasted_20261231-134317.png` : la liaison moteur-dc ↔ roue apparaît sous les deux pièces). Si possible sous la pièce qui bouge (ici la roue) ; l'autre pièce garde au plus un renvoi discret, sans réglage.
3. 🔧 **P31.3, Kompix Editor** — barre d'outils et menu ☰ (points neufs 3, 4 et 6) : Nouveau, Ouvrir, Récents, Enregistrer, Enregistrer sous passent du menu ☰ à la barre, tout à gauche, avec les **mêmes icônes que Kablix** ; boutons de la barre resserrés. Dans le menu ☰, la rubrique « Aide » disparaît : ses lignes et « Associer les fichiers .kompix » vont dans une rubrique sans titre. « Récents » ajouté aussi dans le panneau Kompix Editor.
4. 🔧 **P31.4, Kompix Editor** — panneau de gauche (points neufs 7 et 8, recette K24.21 ❌, K24.22 B, K53.6 B) : déplier Bibliothèque, Pièces ou Propriétés l'agrandit pour la voir en entier si possible ; une teinte de fond différente par zone, tirée du thème (clair, sombre, contraste élevé) ; clic sur la bille d'un axe dans la vue = seule la branche de la pièce est dépliée ; la flèche d'une pièce cache aussi les pièces qu'elle porte ; bibliothèque toute repliée à la toute première ouverture.
5. 🔧 **P31.5, Kompix Editor** — aperçu STEP (point neuf 5) : voir un fichier `.step` / `.stp` en 3D dans Kompix Editor sans l'importer ni créer de fichier. Compris ainsi, à dire dans la recette avec une ligne « Question : » : lecture seule, ouverture par « Ouvrir avec » et clic droit dans l'Explorateur, bouton « Importer ». Regarder d'abord ce qui existe déjà.
6. 🔧 **P31.6, Kompix Editor** — boule de placement (point neuf 9, recette K37.8 B, K38.5, K39.6 ❌, K42.4 ❌) : pour **tous** les composants, le point d'ancrage se place à la base des broches, au ras de la carte, pour que le composant s'enfiche dans une carte ou une platine d'essai et affleure. Axes de la PCA9685 : retirés pour l'instant. Ajouter un essai qui parcourt toute la bibliothèque.
7. 🔧 **P31.7, Kompix Editor** — couleurs (point neuf 10, recette K43.3) : boîtiers métalliques couleur inox pour tous les composants, sauf couleur demandée à part ; soudures de tous les composants couleur étain-plomb brillant. Une couleur partagée, pas une valeur par fichier.
8. 🔧 **P31.8, Kompix Editor** — export de la vue à l'écran en SVG ou en WebP (point neuf 11). WebP : fond transparent au choix. SVG : vrais traits et faces si c'est faisable proprement, sinon le dire dans la recette plutôt que glisser une image dans un SVG.

### La recette

9. 🔧 **P31.9, Kompix Editor** — fichiers d'essai remis d'aplomb, à faire **avant P31.10** (K36.11 B) : remettre les anciennes valeurs de la LED (rouge), de l'araignée et du châssis, changées par l'enregistrement « tests » (`d54a91f`) puis par les essais de Frank ; version de Frank copiée d'abord dans `A Examiner/`. Les 8 échecs connus de `npm test` doivent disparaître, ainsi que les autres relevés au lot v2026.10.0.189 (36 lignes en tout, item 7 du journal).
10. 🔧 **P31.10, Kompix Editor** — défauts de mouvement et d'assemblage : K31.4 ❌ (châssis, choisir la plaque : rien n'apparaît), K31.8 B (bague B affichée libre), K32.1 (« Volume 3D invalide : an extruded piece needs at least 3 points », image à la ligne), K48.5 ❌ (le décalage ne marche pas), K48.3 (impossible de changer l'épaisseur du moteur), K55.1 (ajouter des éléments dans le fichier fait bouger les pattes toutes seules).
11. 🔧 **P31.11, Kompix Editor** — vue et sélection : K18.7 ❓ (texte d'avertissement en haut à gauche de la zone de visualisation, qui suit la barre quand elle passe sur deux lignes), K36.2 ❌ (Ctrl+Z après Suppr rend la pièce décochée donc invisible), K36.10 B (déplacer ensemble les pièces choisies par Ctrl+A), K29.6 ❌ (Maj + glisser un fichier depuis l'Explorateur vers Kompix Editor l'importe).
12. 🔧 **P31.12, Kompix Editor** — « Signaler un problème » (K30.5 ❓, K30.12 B) : même panneau et même destinataire que le « Signaler » de Kablix (`src/signaler.ts`), plus le formulaire de VS Code. Aucun envoi réel pendant les essais.
13. 🔧 **P31.13, Kompix Editor** — HC-SR04 et DHT22 : K37.1 ❓ (textes Vcc, Trig, Echo, Gnd à la taille de ceux du dos ; T en bas à gauche, R en bas à droite), K37.5 ❓ (transducteurs alu, grille noire plus fine laissant voir l'intérieur, quartz inox ou nickel), K37.7 (U1 `EM78P153S`, U2 `LM324`, U3 `MAX232`), K38.1 ❌ (DHT22 plus blanc, fentes non traversantes).
14. 🔧 **P31.14, Kompix Editor puis Kablix** — PIR refait d'après le modèle Seeed Studio donné par Frank (K38.3, K38.4, K38.6, K38.7, K38.8, tous ❌) : https://www.gotronic.fr/art-detecteur-infrarouge-pir-101020060-21995.htm ; dôme plus blanc, laiteux, sans voir au travers ; dessin à plat refait pour correspondre ; ordre des broches de ce module. Partie Kablix (dessin, pattes, schémas de test et exemples existants qui doivent rester bien câblés) : P31.23.
15. 🔧 **P31.15, Kompix Editor** — capteurs : pouls (K40.2 ❌, émetteur et récepteur face à face avec la place d'un doigt entre les deux, https://www.amazon.es/-/en/Fielect-KY-039-Heartbeat-Sensor-Arduino/dp/B08HGRCZNZ ; K40.5 ❌), cartes noires pour température, pouls et inclinaison (K40.9 B), gaz avec AOUT et DOUT échangés (K39.10 B). Dessins à plat aux proportions des vrais modules (K39.8 B, K40.8 B). Partie Kablix : P31.23.
16. 🔧 **P31.16, Kompix Editor** — relais (K41.1, K41.8 C, K41.10 B, K41.11) : OMRON avec encoche cylindrique au coin supérieur, près du O d'« Omron » ; « Relais SANYOU SRD » renommé « Relais SRD », marque SONGLE gardée ; bobine de l'OMRON à 150 mW ; NF en haut et NO en bas, à confirmer sur la notice (https://omronfs.omron.com/en_US/ecb/products/pdf/en-g5v_1.pdf), en disant dans la recette ce que montre la notice et de quel côté elle est vue.
17. 🔧 **P31.17, Kompix Editor** — PCA9685, Hall, Nano : K42.1 ❌ (bouton orange deux fois moins haut, creux de la croix deux fois moins profond), K42.3 ❌ (les pontages du dos suivent les bits ADx cochés), K42.10 B (capteur Hall en boîtier plat), K44.9 B (Nano : propriété « Barrettes de broches », comme les Pico).
18. 🔧 **P31.18, Kompix Editor** — platine d'essai avec ses barrettes de cuivre visibles dessous (K45.7) ; Grove Shield pour Pico à la taille réelle en 3D, vue 2D gardée (K45.8 ❌ « b : mas on garde la vue 2d »).
19. 🔧 **P31.19, Kompix Editor** — roue : réglage « Jeu de l'essieu », 0,2 au départ (K52.9 B) ; la largeur ne grandit que vers l'extérieur (K52.10 B). Roue folle qui pivote et roule avec le robot (K47.8 B).
20. 🔧 **P31.20, Kompix Editor** — deux pièces mécaniques neuves (K49.1) : entretoise en plastique (diamètres intérieur et extérieur, hauteur réglables) et boulon, vis et écrou (tête au choix, inox ou plastique blanc, place de l'écrou réglable). Naissent en Béta (`"experimental": true`).
21. 🔧 **P31.21, Kablix et Kompix Editor** — cube de la vue 3D : bouton de recadrage avec les quatre coins et l'œil dans les deux logiciels (A18.3 B) ; tour complet dans la vue 3D de Kablix, sans butée en haut ni en bas (K31.10 A). La partie Kompix Editor du bouton : consigne à déposer par cette session.
22. 🔧 **P31.22, Kompix Editor** — commande « passer ce volume monté dans un projet Kablix » en un clic (K51.9 A « a a retoucher comme déjà dis » : relire K49 à K51 pour les retouches déjà demandées).
23. 🔧 **P31.23, Kablix** — dessins à plat et pattes : PIR (P31.14), gaz AOUT et DOUT, tailles des capteurs (P31.15), nom « Relais SRD » et 150 mW (P31.16), LED dont le dessin à plat suit la teinte (K34.10 B). Aucun schéma de test ni exemple ne doit se retrouver mal câblé : fils suivis par nom de patte, emplacements gardés. À couper par composant si besoin.
24. 🔧 **P31.24, Kablix** — PCA9685 embarquée dans Kablix (K50.8 B), puis ré-embarquer les paquets changés par cette série (`node scripts/embarquer-paquets3d.mjs`). Liste à compléter par chaque lot : …
25. 🔧 **P31.25, Kompix Editor** — bras robot réel, fabricable (K49.9, **P8**, donc en dernier) : fixations plus avancées que l'assemblage en bout de servo, reprises de l'assemblage de l'araignée de Frank dans FreeCAD ; pince à mors à déplacement parallèle. Commencer par une proposition courte et la première partie livrable, à découper.

## Suite du 30/12/2026 (points neufs 1 à 10 de l'époque, puis réponses de la recette) — livrée

Ordre de Frank (30/12/2026) : travail en continu jusqu'au **jeudi 31/12/2026 8 h 30**, le todo d'abord (P30.1 à P30.10), la recette ensuite (P30.11 et suivants). Un point = un lot, à couper s'il est trop gros (P30.6a, P30.6b…).

- **Points Kablix** : une session Kablix les prend dans l'ordre de la liste.
- **Points Kompix Editor** : ceux du todo ont déjà leur consigne dans `C:/Users/Frank/.claude/nuit/a-lancer/` (`kompix_editor.30.md` à `kompix_editor.34.md`). Ceux de la recette n'en ont pas : quand il ne reste plus de point 🔧 du todo, la session Kablix dépose la consigne suivante (`kompix_editor.35.md`…) avec le premier point **Kompix Editor** à faire, puis prend son propre lot.
- Point livré = ✅ ici avec son numéro de version, ✅ sur le point neuf correspondant quand tous ses lots sont faits, lignes ajoutées à la recette. Ligne ❌ ou ❓ de Frank corrigée : remise à ⬜ avec l'étape à refaire.
- Texte exact des réponses de Frank : dans la recette, à la ligne citée. La relire avant de commencer.
- `media/icones.svg` et `components/relais-srd.kompix` portent des retouches de Frank : les lire, ne pas les écraser.

### Le todo

1. ✅ v2026.11.5.528, recette A14 — **P30.1, Kablix** — icône d'explication : fond du bouton entièrement rouge (le rouge actuel), symbole jaune par-dessus, sans contour ni blanc de bouton autour.
2. ✅ v2026.11.5.529, recette A15 — **P30.2, Kablix** — bouton « 3D » : le dessin de Frank (groupe « 3D » de `media/icones.svg`) remplace le texte.
3. ✅ v2026.10.0.178 (Kompix Editor), recette K57 — **P30.3, Kablix puis Kompix Editor** — « horn » des servos traduit par « palonnier » partout où l'utilisateur le lit (propriétés, aide, noms d'axes). Le nom interne `horn` reste dans les fichiers, sinon les montages existants cassent. Partie Kompix Editor : `kompix_editor.30.md`.
   - ✅ v2026.11.5.530, recette A16 — **Kablix** : propriétés et aide traduites, paquet `servo` `2026.12.1` ré-embarqué. La vue 3D n'écrit aucun nom d'axe : rien à y traduire.
4. ✅ v2026.11.5.531, recette R.26 à R.29 — **P30.4, Kablix** — coller une image dans la page de la recette, si possible dans la zone de texte. La page n'écrit que la case Résultat : image enregistrée dans un dossier à côté, lien dans la case, vignette affichée. Collage à prouver par `npm run verify:recette`.
5. ✅ v2026.10.0.179 (Kompix Editor), recette K58 — **P30.5, Kompix Editor** — récupérer les composants 3D : export au format FreeCAD, d'une pièce et d'un assemblage. Répondre aussi à sa question « comment les récupérer » dans la recette. Consigne : `kompix_editor.31.md`.
6. ✅ v2026.10.0.180 (Kompix Editor), recette K59 — **P30.6, Kompix Editor** — textes des cartes et des composants lissés : au zoom, on voit les traits dont les angles débordent. Polices existantes ou fabriquées, logo Raspberry Pi vectoriel (Wikipédia). Consigne : `kompix_editor.32.md`.
   - ✅ v2026.11.5.530, recette A16 — **Kablix** : `hcsr04` `2026.12.3` et `hall` `2026.12.2` ré-embarqués, les deux seuls paquets embarqués changés par ce point.
7. ✅ v2026.10.0.181 (Kompix Editor), recette K60 — **P30.7, Kompix Editor et Kablix** — une carte apparaît comme une seule pièce, sans l'arborescence de ses morceaux, dans les deux logiciels. Consigne : `kompix_editor.33.md`.
   - ✅ **Kablix** : rien à faire. Constat du 30/12/2026, par lecture du code (Kablix non lancé, non modifié) : la vue 3D n'a ni liste ni arborescence de pièces. Chaque composant y est un seul groupe, et tous ses maillages portent l'identifiant du composant (`src/webview/mecanique/scene3d.mts`, `userData.piece`) : la carte y est déjà une seule pièce.
8. ✅ v2026.10.0.182 (Kompix Editor), recette K61 — **P30.8, Kompix Editor et Kablix** — ajouter ou retirer les broches (barrettes) du Pico et du Pico W. Consigne : `kompix_editor.34.md`.
   - ✅ v2026.11.5.532, recette A17 — **Kablix** : `pico`, `picow`, `pico2` et `pico2w` `2026.12.3` embarqués, propriété `headers` « Barrettes de broches » (`none` au départ, ou `soldered`), exemple `picow-3d`.
9. ✅ v2026.11.5.533, recette A18 — **P30.9, Kablix** — icône « Recadrer » : reprendre celle de Kompix Editor (`src/webview/mecanique/navcube.mts`, et le bouton de la feuille `media/recentrer.svg` si c'est lui que Frank voit).
10. ✅ v2026.11.5.534, recette K10 à K62 — **P30.10, Kablix** — recette, parties K non traitées : les remettre à jour avec tout ce qui a changé, liens et détails complétés. À faire en dernier dans cette liste, une fois P30.1 à P30.9 livrés. Lire le code de Kompix Editor, sans le modifier. K27.1 et K27.2 sont des explications à lire.

### La recette

11. ✅ v2026.10.0.183 (Kompix Editor), recette K17.2, K24.9, K24.12 — **P30.11, Kompix Editor** — bibliothèque : le groupe **Mécanique** a disparu (K17.2, K24.9, K24.12 ; reste « Ma bibliothèque », cartes, électronique). Cause trouvée : le réglage `kompixEditor.libraryFolders` de Frank pointe sur `components\meca`, « Ma bibliothèque » masque donc tous les paquets mécaniques livrés. Le remettre, ajouter un essai. Consigne : `kompix_editor.35.md`.
12. ✅ v2026.10.0.184 (Kompix Editor), recette K15.4, K18.7 — **P30.12, Kompix Editor** — vues : aperçu de la contrainte fait « que de blocs gris » (K15.4) ; vue éclatée qui ne fait que monter et descendre l'ensemble (K18.7) ; vue Kablix sans les roues avec `components/meca/essai-liaison.model3d.json` (K18.7). Consigne : `kompix_editor.36.md`.
13. ✅ v2026.10.0.185 (Kompix Editor), recette K21, K41 — **P30.13, Kompix Editor** — relais OMRON et SRD (K21.1, K21.2, K21.5) : pattes droites en 3D, carrées de 0,5 mm de côté ; textes dans des polices proches ; **NO au nord, NF au sud** ; la vue 2D garde ses pattes écartées. Garder la tension de 5 V mise par Frank dans `relais-srd.kompix`. Consigne : `kompix_editor.37.md`.
    - ✅ v2026.11.5.535, recette A19 — **Kablix** : copie du SRD remplacée dans `relais-srd-uno` et `relais-srd-pico` (`2026.12.4`, NO au nord), composants à leur place. La simulation suit NO et NF. Aucun des deux relais n'est embarqué dans `media/paquets3d/` : rien à y ré-embarquer.
14. ✅ v2026.10.0.186 (Kompix Editor), recette K24.7, K24.17 à K24.22 — **P30.14, Kompix Editor** — panneau de gauche (K24.7, K24.11, K24.15) : choisir une pièce dans la vue ne déplie que sa branche ; pièces repliées par défaut ; boutons à bascule dans la zone du titre pour montrer ou cacher Bibliothèque, Pièces et Propriétés ; titre « Propriétés » repliable ; une zone dépliée s'agrandit au maximum. Consigne : `kompix_editor.38.md`.
15. ✅ v2026.10.0.187 (Kompix Editor), recette K22.2, K23.13, K25.17, K25.18, K26.5, K26.10, K26.11 — **P30.15, Kompix Editor** — petits points : bulle d'aide sur le cercle jaune de l'outil Tourner (K23.5) ; « pas de grille » et « pas d'angle » dans un clic droit du bouton Aimanter, annoncé dans sa bulle (K25.1) ; Espace propose aussi le cercle intérieur du trou (K26.5), le bout d'arête plus tôt au coin (K26.8) et les deux autres faces du coin (K26.9) ; K22.2 réécrite, Frank ne l'a pas comprise ; K25.14 oui. Consigne : `kompix_editor.39.md`.
16. ✅ v2026.10.0.188 (Kompix Editor), recette K62 — **P30.16, Kompix Editor** — écrire le format 3MF, par défaut pour l'impression (K25.12). Consigne : `kompix_editor.40.md`.
17. ✅ v2026.11.5.536, recette A10.9, A10.9a, A20 (rien à changer dans Kompix Editor) — **P30.17, Kablix et Kompix Editor** — LED (A10.9, A10.9a) : le projet d'essai ne permet pas d'atteindre la LED ; longueur des pattes réglable par composant et non pour tous ; LED RVB : transparent ou diffusant ne change rien dans le projet, alors que le paquet est bon.
18. ✅ v2026.11.5.537, recette A21, A8.3 — **P30.18, Kablix** — fin de course (A10.7d) : le bouton rouge ne doit pas traverser la tige. A10.7f : réponse A. A13.4 : réponse A, laisser sans lien. A8.3 : Frank demande quoi faire de cette ligne, lui répondre dans la recette.
19. ✅ v2026.11.5.538, recette R.30 — **P30.19, Kablix** — page de la recette : par moments, un rechargement laisse la page sur l'accueil au lieu de rouvrir le dernier fichier (`demarrer` dans `Recette mécatronique.html` avale l'erreur). Vu dans `npm run verify:recette`, partie « Images collées ». Trouver la cause, dans la page ou dans le banc.

## Suite du 29/12/2026 (points neufs 1 à 3 ci-dessus et réponses de la recette)

Mêmes règles que la section du 28/12. Consigne des points **Kompix Editor** : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.26.md`.

1. ✅ v2026.10.0.174 **P29.1, Kompix Editor** — liste des fichiers récents : vue de la barre d'activité, menu ☰ et palette. Essais : K54.
2. ✅ v2026.10.0.173 **P29.2, Kompix Editor** — bibliothèque en accordéon : une seule catégorie dépliée à la fois. Essais : K53.
3. ✅ v2026.10.0.172 **P29.3, Kompix Editor** — roue (recette K12.5) : diamètre et largeur (bande de roulement) séparés, diamètre d'essieu avec 0, 1 ou 2 méplats, dessin 2D = vue de droite, imprimable en une pièce ou en deux (pneu et jante). Remplace la règle « même forme à tout diamètre » de P28.13. Essais : K52.
   - ✅ v2026.11.5.521 **Kablix** : ré-embarquer `roue` (`node scripts/embarquer-paquets3d.mjs`), puis vérifier `robot-deux-roues` (la vue 3D a déjà été regardée avec le paquet neuf, sans défaut).
4. ✅ v2026.11.5.521 **P29.4, Kablix** — fin de course (A10.7d) : le levier doit être poussé par le bras. Son angle se calcule d'après la position réelle du palonnier (contact du bras sur le galet), au lieu de basculer d'un coup de 5° ; le contact électrique se ferme à un angle donné. Essais : recette A10.7d, A10.7f.
5. ✅ v2026.11.5.522 **P29.5, Kablix** — contact calculé aussi quand la vue 3D est fermée (A10.7e, réponse B). Essais : recette A10.7g, A10.7h.
6. ⏳ **P29.6, Kablix et Kompix Editor** — ménage des fichiers d'essai (point neuf 3). Pas fait la nuit : la consigne de nuit interdit de toucher aux fichiers de Frank. À faire de jour. Liste :
   - Kablix, racine, non suivis : `aimant`, `chassis-2-roues`, `engrenage`, `femur`, `fin-de-course`, `hall`, `hcsr04`, `moteur-dc`, `plaque-corps`, `relais-srd`, `roue`, `roulement`, `servo`, `tibia` (`.kompix`), `nouveau-volume.model3d.json`.
   - Kablix, modifiés : `docs/exemples/recette/essai-montage.model3d.json` (ne sert plus à K15, K16 ni K48, qui prennent `essai-montage-neuf.model3d.json` ; encore cité en B7.5, traitée), `.vscode/arduino.yaml`.
   - Kompix Editor, non suivis : `meshes/`, `sources/`, `nouveau-volume.model3d3.model3d.json`, `nouveau-volume.model3d3.stl`, `nouveau-volume2.model3d.json`. `components/meca/roue.kompix` : réglé avec P29.3, la version de Frank est gardée dans `A Examiner/components/meca/`.
7. ✅ v2026.10.0.175 **P29.7, Kompix Editor** — trouver la cause des 10 échecs connus du banc de la visionneuse (`npm run bench`), les régler, et faire jouer le banc jusqu'au bout (il s'arrêtait au dixième). Essais : K55. Vient du point 7 du journal v2026.10.0.162. Les 9 échecs de `npm test` restent en attente de K36.11. Consigne déposée le 30/12/2026 : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.27.md`.
8. ✅ v2026.10.0.177 **P29.8, Kompix Editor** — aide française des paquets `.kompix` recalée sur les fiches corrigées en v2026.11.5.524. Relevé du 30/12/2026 : 22 paquets en retard (`alim`, `button`, `button-6mm`, `dht11`, `dht22`, `gbf`, `heartbeat`, `keypad`, `ldr`, `led`, `led-ring`, `multimetre`, `neopixel-matrix`, `ntc-temp`, `oled-ssd1306`, `oscillo`, `photodiode`, `phototransistor`, `powerbank`, `rgb-led`, `sonde-logique`, `transistor`), et un essai qui signalera ce retard à l'avenir. Vient du point 6 du journal v2026.11.5.524. Consigne déposée le 30/12/2026 : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.29.md`.
   - ✅ v2026.11.5.525 **Kablix** : ré-embarquer `led`, `rgb-led`, `photodiode` et `phototransistor` (`node scripts/embarquer-paquets3d.mjs`), puis `npm run verify:paquets3d`.

## Priorité du 28/12/2026 (points neufs 1 à 12 ci-dessous et réponses de la recette du 28/12) — AVANT tout le reste

Ordre de Frank (28/12) : travail en continu jusqu'au **mercredi 30/12/2026 12 h**, le todo d'abord, la recette ensuite. Un point P28.N = un lot (à couper en plusieurs s'il est trop gros : P28.5a, P28.5b…). Les points **Kompix Editor** ont leur consigne dans `C:/Users/Frank/.claude/nuit/a-lancer/` (`kompix_editor.NN.md`) ; une session Kablix prend les points **Kablix**. Point livré = ✅ ici avec son numéro de version, ✅ sur le point neuf correspondant quand tous ses lots sont faits, lignes ajoutées à la recette, et la ligne ❌ / ❓ de Frank remise à ⬜ avec l'étape à refaire.

Règles communes à tous les lots de composants 3D (points neufs 1, 4 et 5) :

- **Réaliste** = ressemble à la photo du vrai module : couleurs vraies (circuits intégrés **noirs ou gris foncé**, jamais gris clair), proportions et cotes de la fiche du constructeur, reliefs visibles (barrettes, borniers, réglages, soudures, sérigraphie). Regarder des photos en ligne comme référence, sans copier d'image dans le dépôt.
- **Cartes hybrides** = assemblage de **sous-composants réutilisables** (P28.3 : catalogue dans [briques.md](../Kablix/kompix_editor/docs/briques.md)), jamais redessinés carte par carte.
- **Point d'ancrage sur la patte 1** de tout circuit intégré et de toute carte hybride ; pas de patte 1 → sur une masse.
- **Contrôle à l'œil obligatoire** : rendre le volume en image (trois quarts, dessus, face), la REGARDER, la comparer à la photo, recommencer tant que ça ne ressemble pas. Des tests verts ne prouvent pas la ressemblance (« non ce n'est pas un dome », K34.1).
- Pattes, noms, ordre et positions inchangés (les schémas existants restent câblés) ; paquets toujours **Béta**.
- Vérifier aussi le rendu dans la vue 3D de **Kablix**, qui lit les mêmes paquets.

1. ✅ v2026.10.0.154 (Kompix Editor), recette K36 — **Kompix Editor** — petits points d'interface : Ctrl+A sélectionne tous les éléments du canevas et pas le texte de la page (6) ; bulles des menus qui commencent par le nom du bouton, « Contraindre : … » (8) ; « 0 degré de liberté » sur un rectangle arrondi contrasté (9) ; composant posé sur un autre indenté sous lui dans l'arborescence (10) ; bulle x, y ou z au survol d'une flèche de déplacement (2).
2. ✅ v2026.10.0.155 (Kompix Editor), recette K34 ; suite côté Kablix au point 19 — **Kompix Editor** — LED (recette K34.1, K34.2, K34.4, K34.5, K34.7, K34.8) : **vrai dôme lisse** (demi-sphère, pas des tranches empilées), propriété pour **raccourcir les pattes** (LED et LED RVB), propriété **transparent / diffusant** pour la LED RVB, **intérieur** dessiné (réponse [A]) et plus réaliste pour photodiode et phototransistor, boîtier de ces deux-là réglable **du transparent au noir en passant par le bleu**.
3. ✅ v2026.10.0.156 (Kompix Editor), recette K37 ; suite côté Kablix au point 19 — **Kompix Editor** — lot de **sous-composants réutilisables** (boîtiers de CI DIP / SOIC / SSOP / QFP, résistances et condensateurs CMS et traversants, quartz, potentiomètre de réglage, borniers, barrettes mâles et femelles, LED CMS, boutons, prises USB et jack, régulateur, trous de fixation, dôme) ; première application : **HC-SR04**, CI noirs (4), ancrage patte 1 ou masse (5).
4. ✅ v2026.10.0.157 (Kompix Editor), recette K38 — **Kompix Editor** — DHT22 (B2.10) et PIR avec un vrai dôme à facettes (B2.11).
5. ✅ **Kompix Editor** — en deux lots :
   - ✅ P28.5, v2026.10.0.158 (Kompix Editor), recette K39 — flame, gas-sensor, sound, photoresistor (B2.12).
   - ✅ P28.5b, v2026.10.0.159 (Kompix Editor), recette K40 — ntc-temp, heartbeat, tilt (B2.13) ; et, au passage, inscriptions du `pir` et du `hcsr04` peintes en bleu clair au lieu de blanc (point 6 du journal v2026.10.0.158).
6. ✅ v2026.10.0.160 (Kompix Editor), recette K41 — **Kompix Editor** — relais (B2.14) et relais SRD, marquage visible sur le volume aussi (K35.5).
7. ✅ v2026.10.0.161 (Kompix Editor), recette K42 — **Kompix Editor** — pca9685 (B2.15) et capteur Hall (B1.9), puis tout autre composant encore marqué « à refaire » dans la recette.
8. ✅ v2026.10.0.162 (Kompix Editor), recette K43 — **Kompix Editor** — cartes Arduino **Uno et Mega** (B7.6).
9. ✅ v2026.10.0.163 (Kompix Editor), recette K44 — **Kompix Editor** — cartes Arduino **Nano**, **Pico** et Pico W (B7.6).
10. ✅ **Kompix Editor** — en deux lots :
    - ✅ P28.10, v2026.10.0.164 (Kompix Editor), recette K45 — **Grove Shield pour Pico** et **platine d'essai** (trois tailles).
    - ✅ P28.10b, v2026.10.0.165 (Kompix Editor), recette K46 — **Grove Shield pour Uno** (`grove-uno`, Base Shield V2) : paquet créé, volume réaliste, à enficher sur l'Uno.
11. ⏳ **Kablix** — bulle x, y ou z au survol d'une flèche de déplacement dans la vue 3D (2). Rien où poser la bulle : la vue 3D de Kablix n'a aucune flèche de déplacement, on déplace sur la feuille. En attente du choix de Frank, recette C.6.
12. ✅ v2026.10.0.166 (Kompix Editor), recette K47 — **Kompix Editor** — **roue folle** en 3D sur le modèle de la photo donnée au point 7 (platine, chape, roue ou bille selon la photo), pièce mécanique avec ses axes de liaison.
13. ✅ v2026.10.0.167 (Kompix Editor), recette K12.5, K13.1 et K48 — **Kompix Editor** — roue (K12.5) : garder la forme de la roue de 65 mm quand on l'agrandit ; « épaisseur » renommée **« largeur »**, distincte du diamètre. Contraindre (K13.1) : la pièce ne doit **pas se retourner toute seule**.
14. ✅ v2026.11.5.518, recette A10.6c, A10.7c à A10.7e, A10.8a, A10.8b — **Kablix** — fin de course **sans volume 3D dans Kablix** alors qu'il est validé dans Kompix Editor (A10.6c, A10.7c) ; **barre-led-3d** qui ne s'allume pas en 3D (A10.8a) ; bras du servo qui ne touche jamais le galet (A10.6b, point 2.2.29, débloqué : Frank a enregistré ses projets, garder ses retouches). Refaire l'essai de Frank dans les mêmes conditions que lui (extension installée, bibliothèque installée), pas seulement au banc.
15. ✅ v2026.10.0.168 (Kompix Editor), recette L — **Kompix Editor** — après les points 2 à 10 : un **fichier 3D qui contient tous les composants avec leur nom**, et une rubrique de la recette par composant pour les valider (3).
16. ✅ **Kompix Editor** — deux exemples complets (ligne 6 de la partie K10), en trois lots :
    - ✅ P28.16, v2026.10.0.169 (Kompix Editor), recette K49 — exemple (a), partie mécanique : import des dessins SVG dans l'éditeur, bras robot monté (plaques SVG faites par Claude, pièces 3D en couleurs, servos, Pico et PCA9685 de la bibliothèque), guide pas à pas.
    - ✅ P28.16b, v2026.10.0.170 (Kompix Editor), recette K50 — exemple (a), partie électronique : le même bras dans un projet Kablix (`.projix`) avec le schéma câblé et un programme qui fait bouger les quatre servos.
    - ✅ P28.16c, v2026.10.0.171 (Kompix Editor), recette K51 — exemple (b) : assemblage 3D en couleurs importé d'un coup, auquel on n'ajoute que l'électronique ; couleurs d'un STEP gardées dans Kablix.
17. ✅ v2026.11.5.519 — **Kablix** — recette : détailler pas à pas les étapes K non validées, avec les liens vers fichiers et dossiers (11), en retirer ce qui est redondant (12). Réécrire toutes les lignes ❓ : B7.5, K6.15 à K6.20 (tutoriel), K12.8 et K12.9, K15.4 à K15.7, C.1, C.2, C.4, C.5, D1.4, D2.1, D2.2. Partie C, D : la question en une phrase simple, les choix [A] / [B], ce que chacun change. Entourer des marqueurs les sections toutes ✅.
18. ⏳ C.3 : paquets de composants dans le dépôt officiel, **oui mais à la fin** (réponse de Frank).
19. ✅ v2026.11.5.520, recette A10.9 et A10.9a ; reste ⏳ le remplacement de `grove-uno.kompix`, qui attend la validation de Frank (recette K46) — **Kablix** — suite de P28.2, P28.3, P28.7 et P28.13 : ré-embarquer les paquets `roue` `2026.12.1` (même forme à tout diamètre), `led` `2026.12.1`, `hcsr04` `2026.12.2` et `hall` `2026.12.1` (`node scripts/embarquer-paquets3d.mjs` ; `verify:paquets3d` signale `led`, `hcsr04`, `hall` et `chassis-2-roues` en retard) ; regarder si `rgb-led`, `photodiode` et `phototransistor` doivent aussi être embarqués ; donner accès depuis la feuille aux propriétés `legLength`, `finish` et `tint` (la vue 3D les applique déjà quand le composant les porte, sous `<nom>` ou `prm_<nom>`). Suite de P28.10b : remplacer le paquet plat `kablix_components/grove-uno.kompix` par celui de Kompix Editor (même dessin, mêmes 95 pattes, volume en plus) une fois validé par Frank ; vérifier alors l'interrupteur sur la feuille, dont le curseur s'appelle désormais `grove-uno-switch-button`.
20. ✅ v2026.11.5.520 (constat inexact, voir le journal : l'exemple livré avait déjà ses couleurs) — **Kablix** — suite de P28.16c : `scripts/_exemple-step.mjs` (ligne 61) pose la couleur au mauvais endroit, l'exemple `robot-step` s'affiche donc sans elle. Écrire `p.extra = { ...p.extra, extra: { ...p.extra?.extra, couleur: COULEURS[p.id] } }`, puis regénérer `robot-step` et regarder la vue 3D.
21. **Kompix Editor** — P28.16d, suite de P28.16c, en deux parties :
    - ⏳ (a) commande qui passe un volume monté dans un projet Kablix : attend la réponse K51.9.
    - ✅ v2026.10.0.176, recette K56 — (b) collisions exactes entre deux pièces importées ; coude du bras importé remis à −60°.

## Points neufs de Frank

1. ✅ (P28.2 ✅ v2026.10.0.155 (Kompix Editor), recette K34 ; P28.3 ✅ v2026.10.0.156 (Kompix Editor), recette K37 ; P28.4 ✅ v2026.10.0.157 (Kompix Editor), recette K38 ; P28.5 ✅ v2026.10.0.158 (Kompix Editor), recette K39 ; P28.5b ✅ v2026.10.0.159 (Kompix Editor), recette K40 ; P28.6 ✅ v2026.10.0.160 (Kompix Editor), recette K41 ; P28.7 ✅ v2026.10.0.161 (Kompix Editor), recette K42 ; P28.8 ✅ v2026.10.0.162 (Kompix Editor), recette K43 ; P28.9 ✅ v2026.10.0.163 (Kompix Editor), recette K44 ; P28.10 ✅ v2026.10.0.164 (Kompix Editor), recette K45 ; P28.10b ✅ v2026.10.0.165 (Kompix Editor), recette K46) — Pour les composants, tu refais tous ceux marqués à refaire. Ils doivent être réaliste. Pour les cvomposants hybride (carte avec plusieurs composants) tu fais un lot de composants réutilisable que tu assemble ensuite. Ils doivent ressembler à leur photos. Les cartes **Arduino Uno, Mega, nano, Pico, grove son également à retoucher. La platibe d'essais aussi**
2. ⏳ (P28.1 ✅ v2026.10.0.154 (Kompix Editor), recette K36 ; P28.11 pour Kablix en attente, recette C.6) — Dans toutes les vues 3D, une bulle avec la lettre x, y ou z soit apparaitre si on s'arrête sur une fleche de déplacement
3. ✅ v2026.10.0.168 (Kompix Editor), recette L (P28.15) — Un fois tous les composant redessinés, tu fais un fichier 3 d qui els contient tous avec leur nom, et une rubrique de la recette par composant qui permet des les vvalider.
4. ✅ v2026.10.0.156 (Kompix Editor), recette K37 (P28.3) — LES CI du hcsr04 doivent être noire ou gris foncé par gris clair
5. ✅ (HC-SR04 ✅ v2026.10.0.156 (Kompix Editor), recette K37 ; DHT22 et PIR ✅ v2026.10.0.157 (Kompix Editor), recette K38 ; flamme, lumière, gaz et son ✅ v2026.10.0.158 (Kompix Editor), recette K39 ; thermistance, pouls et inclinaison ✅ v2026.10.0.159 (Kompix Editor), recette K40 ; relais OMRON et SRD ✅ v2026.10.0.160 (Kompix Editor), recette K41 ; PCA9685 et Hall ✅ v2026.10.0.161 (Kompix Editor), recette K42 ; Arduino Uno et Mega ✅ v2026.10.0.162 (Kompix Editor), recette K43 ; Arduino Nano et les quatre Pico ✅ v2026.10.0.163 (Kompix Editor), recette K44 ; Grove Shield pour Pico et platine d'essai ✅ v2026.10.0.164 (Kompix Editor), recette K45 ; Grove Shield pour Uno ✅ v2026.10.0.165 (Kompix Editor), recette K46) — Il faut un point d'ancrage sur la patte 1 de tous les CI et hybrides si pas de patte 1, une masse.
6. ✅ v2026.10.0.154 (Kompix Editor), recette K36 (P28.1) — Dans kompix editor CTRL+A sélectionne tous les éléments du canva pas le texte de la page
7. ✅ v2026.10.0.166 (Kompix Editor), recette K47 (P28.12) — Fais moi une roue folle de ce type [https://es-online.tn/produit/roue-libre-pour-smart-car-piece-de-rechange-essentielle-electronic-shop?srsltid=AY6E96272m_-k2J6p7P_hoDjcff3cV7dF2F2mRlvywMHRc42YUYYw0kA](https://es-online.tn/produit/roue-libre-pour-smart-car-piece-de-rechange-essentielle-electronic-shop?srsltid=AY6E96272m_-k2J6p7P_hoDjcff3cV7dF2F2mRlvywMHRc42YUYYw0kA) en 3d
8. ✅ v2026.10.0.154 (Kompix Editor), recette K36 (P28.1) — Les bulles des menu de kompix editor doivent commencer par leur nom par exemple "Contraindre : ...)
9. ✅ v2026.10.0.154 (Kompix Editor), recette K36 (P28.1) — 0 degrés de liberté doit apparaitre sur un fond contrasté. (rectangle arrondi)
10. ✅ v2026.10.0.154 (Kompix Editor), recette K36 (P28.1) — Dans l'arborescence de kompix, un composant placé sur un autre doit être indenté
11. ✅ v2026.11.5.519, recette K6, K12, K15 à K17 (P28.17) — Détaille les items K non encore validés cvomme précédemment avec les liens pour ouvrir les fichiers et dossiers concernés et du pas à pas.
12. ✅ v2026.11.5.519 (P28.17) — Dans ce qui n'est pas encvore traité dans la recette retire ce qui est redondant
13. ✅ v2026.11.5.494, recette R.20 à R.23 — Reprend la recette quand je dois ouvir un fichier tu me mets un lien directe qui l'ouvre (dans vscode ou avec l'outil par défaut)
14. ✅ v2026.11.5.492, recette A5.7 — Faire en sorte qu'un déplacement dans kablix soit reproduit dans 3D. Par exemple bouger l'aimant.
15. ✅ v2026.10.0.138 (Kompix Editor), recette K34 — Améliorer les composant 3D 
    1. ✅ v2026.10.0.138 (Kompix Editor), recette K34 — **Kompix Editor** (paquets `led.kompix`, `rgb-led.kompix`, générés par `packages/kompix-core/scripts/convert-*.ts`) — faire un dome aux led et ajouter l'intérieur
16. ✅ v2026.11.5.488, recette R.16 à R.19 — Ajoute une liste de récents en plusieurs Colonnes. 20 max. sur la page d'accueil de la recette. Chacun ayant une crois pour le supprimer de cette liste.
17. ✅ v2026.11.5.483, recette R.14 et R.15 — Rajoute à la recette un bouton recharger. Si tu modifie et enregistre, tu le mets en rouge. Quand je clic dessusn tu actualise en faisant un mix de tes modi et des miennes pas encore enregistrées. Si c'est moi qui enregistre (bouton, ccac ou perte de focus) tu actualise proprement mes modif au milieu des tiennes. Si conflit tu rajoute un item tout en haut pour que je le regle
18. ✅ v2026.11.5.473, recette R — le format md pour la recette est merdique pour un humain. Change-le. je veux des cases à cocher (ou une liste déroulante) pour les 3 possibilitées de réponse et une zone de saisie libre. Un repliement facile avec une fleche à chaque titre. des lignes colorisée en alterné? Je te laisse libre du format facile pour toi comme pour moi. Quand tu bosse, tu replie ce qui est finit et ty déplie ce qui est à revoir. Il faut que ça s'ouvre en wysiwyg dans vscode ou en dehors.

Le carré ⬜ n'existe que dans la recette : dans le journal ci-dessous, « remise à ⬜ » parle d'une case de la recette.

1. ✅ v2026.10.0.130 (Kompix Editor) — Les fond des boutons de kompix editordoivent tjs être clair. Blanc si desactivé et bleu clair (E6FBFD) si activé. Le contour (1px) est de la couleur du theme. L'icone est à l'interieur de taille max saons toucher le contour.
2. ✅ v2026.10.0.131 (Kompix Editor) — Pas moyen de faire faire un tour complet (haut bas) avec le glissé gauche. Seul moyen le cube et ses flèeches.
3. ✅ v2026.10.0.130 (Kompix Editor) — Comme dans kablix ou vscode arduino ide, Ajoute parametres dans le  menu hamburger qui ouvre les parametres de kompix et le bouton signaler.
4. ✅ v2026.10.0.131 (Kompix Editor) — En dessous de l'afficheur des degrés de libertées, une légende x degrés de liberté. Mes rtonds et flèche dans les couleur des axes. si 0 il est aussi affiché mais sans le dessin. 
5. ✅ v2026.10.0.131 (Kompix Editor) — La plaque du chassis 2 roue (C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-2-roues.kompix) affiche que 3 translations et 3 rotations sont possibles, l'icone ne montre que 2 translations et la légende e n bas  à droite indique que la pièce est contraite
6. ✅ v2026.10.0.130 (Kompix Editor) — Dans kompix editor on doit aussi pouvoir régler la hauteur de chaque zone du panneau de gauche

1. ✅ v2026.10.0.123 (Kompix Editor) — Lors du déplacement d'un objet, les points d'ancrages ne suivent pas (sphere bleu et trait de liaison) elle suivent uniquement aprés le relachement de la souris
2. ✅ v2026.10.0.124 (Kompix Editor) — Déplace les liaisons en dessous de chaque objet et adopte une structure arborescente (avec items repliables) avec indentation (assemblage, objet, liaisons)
3. ✅ v2026.10.0.122 (Kompix Editor) — supprimer un ensemble ne marche pas s'il est tout seul (C:- VS Code\Extensions\Kablix\kompix_editor\components\SuppressionAssemblage.model3d.json)
4. ✅ v2026.10.0.123 (Kompix Editor) — Quand je fais clic sur l'aimant par exemple, un outil apparait. Il sert à quoi ?
5. ✅ v2026.11.5.464 — Il n'y a pas de halo sur les led 3D.
6. ✅ v2026.11.5.460 — J'ai l'impression que led ring et et neopixel ring utilise les mêmes composants et dons qu'un seul fichier de test suffit et pareil pour les autre néopixel? Garde le nom de LED comme prefix.
7. ✅ v2026.10.0.124 (Kompix Editor) — LA bibliothque et la liste des pièces doivent être repliable. Les catégories dans la bib aussi
8. ✅ v2026.10.0.124 (Kompix Editor) — Le panneau qui les contients doit être ajustable et repliable exac tement de la même façon que kablix
9. ✅ v2026.10.0.122 (Kompix Editor) — Dans les fenetre nouveau et enregister pour un nouveau modele 3d, si on met un nom il doit tout seul ajouter model3d.json
10. ✅ v2026.10.0.123 (Kompix Editor) — Au survol des billes et des axes, le nom doit apparaitre dans une bulle
11. ✅ v2026.10.0.123 (Kompix Editor) — Le symbol qui indique les degrés de liberté, est supperposé au flèches de déplacement et les rends invisibles. De plus il grossit avec la taille de la pièce. Tu le met plutot en dessous du cube de rotation avec une taille fixe.
12. ✅ v2026.10.0.125 (Kompix Editor) — le fichier "![C:\- VS Code\Extensions\Kablix\kompix_editor\media\icones](./images/icones-6.svg)" qui contient les icônes pour remplacer les boutons texte actuel. Le contour sera dans la la couleur du theme (celle qui est actuellement celle du texte des boutons. Le nom de chaque groupe est le nom du bouton à remplacer. une bulle doit rester pour expliquer son rôle. les cases à cocher remplacées par des bouton bascule.Le bouton menu hamburger sera tout à droite et reprend l'icone de kablix. Importer va dans ce menu. de même que toutes les autres fonctionnalités trié par catégories.

Allégé le 16/12/2026 : les points et les lots sans rien en attente sont retirés, d'où les trous dans la numérotation (numéros gardés, les renvois « point N » restent justes). Version complète : [todo 16-12-2026.md](todo%2016-12-2026.md) ; une section citée et absente ici s'y trouve.

Todo **unique** des deux projets, qui avancent ensemble (fusion du 06/12/2026). Recette commune : [Recette mécatronique.md](Recette%20mécatronique.md) (parties A et B pour la piste, partie K pour l'éditeur Kompix Editor).

- **Kablix** : branche `mecatronique`, dossier `C:\- VS Code\Extensions\Kablix-mecatronique`, numéros `2026.11.5.N`.
- **Kompix Editor** : dépôt à part `C:\- VS Code\Extensions\Kablix\kompix_editor` (branche `main`), numéros `2026.10.0.N`. Une session Kompix Editor tient CE fichier (pas de `todo.md` chez elle) : sa partie « Kompix Editor » ci-dessous, et son lot dans le journal, titre `# v2026.10.0.N (Kompix Editor) — …`, enregistré et envoyé dans le dépôt Kablix (branche `mecatronique`).
- Les renvois « point N du `todo.md` de Kompix Editor » désignent le point N de la partie « Kompix Editor » ci-dessous (numéros gardés).
- Journal : un seul, les lots des deux projets mêlés, le plus récent en haut. Avant la fusion, chaque projet avait le sien : le journal Kompix Editor (v2026.10.0.2 à .77) suit celui de Kablix.

## Priorité (Frank, 17/12/2026) — EN PREMIER, avant toute autre priorité

Ordre voulu par Frank : « priorité le todo (les 12 points que j'ai ajoutés) puis les modifs de la recette puis on continue le todo ». Il remplace l'ordre écrit dans les sections du 16/12 et du 15/12. Session Kablix : prendre le premier 🔧 de cette liste.

1. 🔧 **Les 12 points de Frank en tête de ce fichier.** Point livré = ✅ devant sa ligne avec le numéro du lot, texte de Frank gardé, et ses étapes à tester dans la recette.
   1. ✅ **Kompix Editor** — points 3 et 9 (consigne `kompix_editor.90.md`) : fait en v2026.10.0.122, essai dans la recette K22.
   2. ✅ **Kompix Editor** — points 1, 10, 11, et réponse à la question du point 4 (`kompix_editor.91.md`) : fait en v2026.10.0.123, essai et réponse dans la recette K23.
   3. ✅ **Kompix Editor** — points 2, 7 et 8 (`kompix_editor.92.md`) : fait en v2026.10.0.124, essai dans la recette K24.
   4. ✅ **Kompix Editor** — point 12 (`kompix_editor.93.md`) : fait en v2026.10.0.125, essai et questions dans la recette K25. Les deux restes sont faits : trait du laser en v2026.10.0.133, 3MF en v2026.10.0.188 (journal v2026.10.0.125, points 7 et 8).
   5. ✅ **Kablix** — point 5 : halo des LED en 3D. Fait en v2026.11.5.464 (travail du 17/12 enregistré par Frank le 21/12, mesuré et livré), recette A10.4. Solde aussi le point 8 de la priorité du 15/12.
   6. ✅ **Kablix** — point 6 : fait en v2026.11.5.460, recette A9. Vérifier dans le code si LED Ring et NeoPixel Ring (et les autres NeoPixel) partagent le même élément ; si oui, un seul fichier de test par élément, préfixe `LED` gardé. Fichiers de test en trop : déplacés dans `A Examiner/`, jamais effacés, liste dans la recette.
2. 🔧 **Les modifications de la recette.**
   1. ✅ La séparation todo / recette : point 1 de la priorité du 16/12 ci-dessous, fait en v2026.11.5.461.
   2. Puis les réponses de Frank dans la recette (`git diff bf9a72e -- "Recette mécatronique.md"` montre ses dernières saisies) : chaque ❌ / `nok`, chaque ❓ / `??` et chaque demande glissée dans un « ok mais… » (B1.7a, B1.7f, B1.7g, B1.7h…) devient un point 🔧 ici, puis se traite, un lot par sujet. « On le refera plus tard » = ⏳, ne pas traiter. ✅ Relevé fait en v2026.11.5.462 : les points 1 à 5 ci-dessous. Déjà soldés, renvoi écrit dans la recette : B1.7f (bulle avec le nom de la pièce, v2026.10.0.123), B1.7h (menu ☰ et nom par défaut, v2026.10.0.125 ; 3MF et trait du laser ⏳, journal v2026.10.0.125 points 7 et 8), B7.1 (réponse : les autres fichiers du dossier ne sont pas des volumes). Rien de neuf : B1.7 et B1.7a (même sujet, point 2), B4.4 et B7.5 (déjà réécrites, ⬜), A10.2 à A10.6 (priorité du 15/12, points 5 à 11), B1.9 et B2.10 à B2.15 (« plus tard »).
      1. ✅ v2026.11.5.467, recette A8.2 — cause : servo 2026.11.0 resté dans la bibliothèque de Frank (palonnier à l'envers), le démonstrateur était juste ; la vue 3D signale désormais un paquet plus ancien que celui du projet. **Kablix** — A8.2 : radar à ultrasons, le capteur ne vise jamais le mur (le retourner avec le mur en v457 n'a rien changé). Revoir la place du mur pour qu'il soit dans le balayage 0-180° du palonnier, puis régénérer l'exemple et refaire l'attendu chiffré. Ancien blocage levé : Frank a enregistré le `.projix` le 21/12 (072a977). Mais il contient sa feuille : le régénérer avec le script actuel l'écraserait. À faire **après le point 12 de la priorité du 15/12** (script qui garde la feuille et ne réécrit que la 3D), donc 🔧 à son rang. Point 12 fait en v2026.11.5.466 : `node scripts/_exemples-meca.mjs radar-ultrason` garde désormais sa feuille, ce point est faisable.
      2. ✅ **Kompix Editor** — B1.7a : en « Contraindre » (et « Ajouter un axe »), plusieurs repères candidats sous la souris (coin = trois arêtes, bout d'arête, face, trou) : **Espace** passe au candidat suivant, la bulle et le repère jaune suivent. Banc à vraie souris et vrai clavier. Fait en v2026.10.0.126 (Kompix Editor), essai et deux questions dans la recette K26.
      3. ✅ v2026.10.0.127 (Kompix Editor), essai en recette K27 — **Kompix Editor** — B1.7g : (a) réponse dans la recette : comment sont posées les billes (axes du paquet, « Ajouter un axe », pose par la liaison) ; (b) examiner les 2 collisions de l'assemblage châssis + moteur TT + roue monté selon B1.7d à B1.7g : défaut du montage, du paquet ou des collisions par boîte englobante (⏳ maillages, point 7 de la partie Kompix Editor) ; corriger ou expliquer dans la recette. Consigne déposée le 20/12 (`a-lancer/kompix_editor.md`).
      4. ✅ (v2026.10.0.128, Kompix Editor, recette K28 : non reproduit sur le code actuel, déjà couvert par la v.104 ; tests de non-régression) **Kompix Editor** — B7.3 ❌ : supprimer une carte (Uno, Mega, Pico) dans un `.model3d.json` laisse ses axes et ses billes dans la vue. Supprimer avec la pièce ses billes, pointillés et entrées de la liste des axes (et les contraintes ou liaisons qui la citent, comme pour toute pièce) ; vérifier aussi une pièce de bibliothèque quelconque. Banc à vraie souris, contre-épreuve. Consigne déposée le 20/12 (`a-lancer/kompix_editor.md`).
      5. ✅ (v2026.10.0.129, Kompix Editor, essai en recette K29) **Kompix Editor** — K6.13 ❌ : clic droit sur un `.step` (ou `.stl`, `.3mf`, `.scad`) dans l'explorateur → « Importer dans l'éditeur Kompix ouvert » doit importer CE fichier dans l'onglet Kompix actif, sans ouvrir de sélecteur de fichier. Consigne déposée le 20/12 (`a-lancer/kompix_editor.md`).
      6. ✅ v2026.11.5.474, recette A10.3c — **Kablix** — A10.3a ❓ : les halos en dégradé sont coupés net au bord du composant (anneau surtout), sans agrandir les composants.
      7. ✅ v2026.11.5.487, recette A5.1, A5.5, A5.6 — cause : servo 2026.11.0 resté dans la bibliothèque de Frank, comme A8.2 ; le projet était juste. **Kablix** — A5.1 ❓ et A5.5 ❓ (saisies du 21/12) : aimant mal placé et collision (image `docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.png`) ; position initiale et sens de rotation du bras différents entre feuille et 3D (image `bras-servo-aimant initial.png`).
      8. ✅ v2026.11.5.476 — B3.4, B3.5, B3.7, B4.2 ❓ et B4.5 (saisies du 21/12) : étapes réécrites dans la recette.
      9. ✅ v2026.10.0.133 (Kompix Editor), recette B3.8 à B3.11 — **Kompix Editor** — B3.7 (décision de Frank : demander la largeur du trait de coupe, 0,1 mm par défaut) : compensation du trait à l'export laser. Consigne déposée le 22/12 (`a-lancer/kompix_editor.md`), essai en recette B3.8 à écrire par ce lot.
      10. ✅ v2026.11.5.477 — **Kablix** — R.1 ❓ (« priorité N°1 », saisie du 22/12) et R.5 ❌ : page de recette ouverte sans sélecteur et dans VS Code (`npm run recette`), enregistrement au clic ou à la sortie de la zone sans perte du focus ; « Rouvrir » en un seul clic.
      11. ✅ v2026.11.5.478, recette R.1, R.5, R.7 à R.9 — **Kablix** — lignes de la recette du lot v2026.11.5.477, non écrites : `Recette mécatronique.md` était en cours de saisie par Frank (modifié au départ du lot). Réécrire R.1 (remise à ⬜) et R.5 (⬜, « corrigé v477 ») ; ajouter R.7 (`npm run recette` ou tâche VS Code « Recette mécatronique », puis Ctrl+Maj+P → « Simple Browser: Show » → `http://127.0.0.1:9420/` : la recette s'affiche sans sélecteur, dans VS Code), R.8 (écrire dans une zone, attendre : rien ne bouge, le curseur reste ; cliquer ailleurs : « Enregistré », `git diff` ne montre que cette ligne), R.9 (clic ok/nok/?? : enregistré aussitôt, focus et défilement gardés).
      12. ✅ v2026.11.5.478, recette R.6, R.10 à R.12 (gras demandé dans la même réponse, fait aussi) — **Kablix** — R.6 ❓ (saisie du 22/12) : « rajoute une case (liste) pour mettre une priorité de 1 à 10. 1 le plus prio et 10 le moins. 5 par défaut. » Liste par ligne dans la page ; à stocker dans la case Résultat (jeton du type `P2` après le statut, rien écrit pour 5) pour ne pas toucher aux tableaux ; Claude traite les ❌/❓ par priorité croissante. Règle à inscrire dans `CLAUDE.md`.
      13. ✅ v2026.11.5.479, recette 0.4 à 0.6 — **Kablix** — 0.4 et 0.5 ❓ (saisies du 22/12) : « je pense que ce n'est plus d'actualité » — relancer les tests cités, mettre les chiffres à jour ou retirer les lignes.
      14. ✅ v2026.10.0.134 (Kompix Editor) **Kompix Editor** — `npm test` à 10 échecs depuis les enregistrements « essais » de Frank du 21/12 (`led-bar.kompix` revenu en 2026.11.0 sans volume réel, `meca/chassis-2-roues.kompix` modifié) : remettre les paquets ou recaler les tests selon sa réponse, recette 0.6. Réponse de Frank (22/12) : **[A]**, remettre les deux paquets d'avant le 21/12. Consigne déposée en v2026.11.5.480 (`a-lancer/kompix_editor.md`).
      15. ✅ v2026.11.5.480, recette R.7 et R.13 — **Kablix** — R.7 ❓ « Permission refusée » (saisie du 22/12) : page ouverte comme fichier (double-clic, aperçu de VS Code) au lieu de l'adresse du serveur ; elle passe désormais par le serveur s'il tourne, sinon dit comment le lancer.
      16. ✅ v2026.11.5.483, recette R.11, R.13 à R.15 — **Kablix** — page de recette, trois demandes (saisies du 22/12) : point 1 en tête du fichier (bouton « ↻ Recharger », rouge quand Claude a enregistré le `.md`, fusion des saisies non enregistrées, conflit = ligne tout en haut) ; R.11 ❓ P1 (le gras ne s'enlève pas ; écrire directement ✅ ❌ ❓ ⬜ dans le `.md` au lieu de `ok` / `nok` / `??` / `NN`) ; R.13 ❌ P2 (retirer le chargement par le serveur et `npm run recette`, Frank lance la page par un raccourci du navigateur ; icône d'onglet : gros R jaune à contour orange).
      17. ✅ v2026.11.5.481, recette A9.4 — **Kablix** — A9.3 ✅ P2 « renommer » : tests `neopixel-*` renommés `led-neopixel-*`.
      18. ✅ v2026.11.5.482, recette A10.4c à A10.4e — **Kablix** — A10.4 ❌ P1 (saisie du 22/12, cadres rouges dans la vue 3D de `led-3d`) : « Ouvrir la bibliothèque de composants » ouvrait le dossier parent, `led.kompix` n'était donc pas installé. Corrigé ; les paquets égarés restent à déplacer par Frank (A10.4d).
      19. ✅ v2026.11.5.501, recette A10.8 — **Kablix** — A10.4e, réponse de Frank : **[A]** (« ✅ A » dans la recette, présente depuis le 23/12 et manquée par les relances ; n'attend plus Frank). Kablix embarque les paquets 3D (`led`, `servo`, `hcsr04`, `hall`, `aimant`, `roue`…) et s'en sert quand la bibliothèque de l'utilisateur ne les a pas : rien à copier, exemples 3D prêts à l'emploi.
      20. ✅ v2026.10.0.135 (Kompix Editor), recette A10.6b et A10.6g — **Kompix Editor** — A10.6b ❌ P8 : « vue Kablix » du fin de course, galet déplacé, dessous invisible. Cause réelle : l'empilement des pièces du dessin à plat iso3d (le paquet n'a aucun `rot`) et l'œil fixe. Vue refaite sur le montage de la vue 3D de Kablix, avec élévation réglable et glisser ; paquet non retouché (Frank le redessine, point 21).
      21. ⏳ **Kompix Editor** — A10.6d et A10.6f : boîtier calé sur le dessin 2D de Frank, volume redessiné par Frank ; le paquet reste Béta. Attend son dessin.
      22. ✅ réponse de Frank le 23/12 : [B], les tests restent en 2D ; sa question « comment ajouter une vue 3D à un projet ? » a sa réponse en recette A10.6e — **Kablix** — A10.6c ❌ (pas de bouton 3D : le test n'a pas de montage 3D) et A10.6e réécrite : montage 3D dans les tests [A] ou exemple à part [B]. [B] fait en v2026.11.5.484 (recette A10.7) ; [A] attend la réponse de Frank à A10.6e.
      23. ✅ v2026.10.0.136 (Kompix Editor), recette K32 — **Kompix Editor** — rôle `fdc` à ajouter à `roles.ts` de kompix-core, comme dans Kablix (v2026.11.5.484) : type `fin-de-course`, sorte « propre ». Consigne déposée le 22/12 (`a-lancer/kompix_editor.md`), lot v2026.10.0.136 attendu, essai en recette K32.
      24. ✅ v2026.11.5.485 — **Kablix** — mettre à jour commentaire et spécification après le rôle `fdc` de kompix-core (v2026.10.0.136) : `src/systeme.ts`, commentaire « Pas encore dans `roles.ts` de kompix-core » de l'entrée `fdc` ; `docs/systeme_specification.md` ligne 89, phrase « Le fin de course (D7c) ajoutera son rôle à ce tableau le moment venu ». Les deux sont désormais faux.
      26. ✅ v2026.10.0.137 (Kompix Editor), recette K33 — **Kompix Editor** — B1.7a ❓ (fin de la saisie du 21/12, jamais relevée) : « Impossible sur le modele en cours. Il dit que la contrainte (milieur d'arrête) demande une rotation d'un quart de tours. Ca doit s'applique qqs l'angle initial des plaques. » Le solveur (`kompix-core/src/constraints.ts`) ne tourne la pièce que des 24 rotations du cube : contrainte à appliquer quel que soit l'angle de départ. Consigne déposée le 23/12 (`a-lancer/kompix_editor.md`), lot v2026.10.0.137 attendu, essai en recette K33.
      25. ✅ v2026.11.5.486 — **Kablix** — `npm run verify:fdc3d` instable (constaté au lot v2026.11.5.485, code du fin de course inchangé) : 2 puis 3 échecs sur 14 en deux passages. En échec : « clic maintenu : actionné et tenu » (`[true, 90.0056]` : le servo arrivé à 90° fait croire à une action de la came), « clic relâché : au repos », et une fois « vue rouverte en simulation : la came agit de nouveau ». Probablement l'ordre dans le temps (le clic tombe pendant le balayage du servo) : caler le banc sur un angle du servo fixé, ou dire si c'est la logique du contact (clic et came mêlés) qui a tort.
      27. ✅ v2026.11.5.489, recette 0.7 à 0.9 — **Kablix** — 0.7 P3 (saisie du 23/12) : « pour faire ton attendu, j'ai ouvert `testkablix\led-bar-pico.projix` et je n'ai pas de vue 3d. Pour le chassis je ne sais pas quoi ouvrir ». Aucun projet ne montrait la barre de LED en 3D : exemple neuf `barre-led-3d`, étapes réécrites.
      28. ✅ v2026.11.5.497, recette A10.7c — **Kablix** — A10.7b, réponse de Frank (saisie du 23/12) : « faire aussi basculer le levier en 3D quand le palonnier du servo le touche ». Le levier (et son galet) du fin de course pivote dans la vue 3D de Kablix quand la came le pousse, revient au repos quand elle s'en va. Exemple `docs/exemples/mecanique/fin-de-course-3d/` (modifié par Frank au départ du lot du 23/12 : ne pas l'écraser).
      29. ✅ v2026.11.5.518 (avec P28.14), recette A10.7d — **Kablix** — A10.6b ❓ (saisie du 23/12) : « Le galet est bien peint devant mais le bras du servo ne le touche jamais. En 2 D aucune détection en 3d dtection mais galet non actionné ». Dans l'exemple du fin de course, le palonnier doit réellement venir toucher le galet ; feuille 2D et vue 3D doivent dire la même chose (actionné ou non). À traiter avec le point 28. Point 28 fait seul en v2026.11.5.497 : ce point touche à l'exemple, dont le `.projix` est encore modifié chez Frank (non enregistré au 23/12 au soir) ; à reprendre quand il l'aura enregistré, sans écraser ses retouches.
      30. ✅ v2026.11.5.493, recette A11.6 — **Kablix** — A11.5, réponse de Frank (saisie du 23/12) : « oui on fait suivre ». Sur le dessin du relais SRD (`relais-srd`), l'inscription « 5VDC » suit la tension de bobine choisie (3, 5, 6, 9, 12, 24 V), comme dans Kompix Editor (K21.3). Tests `relais-srd-uno` / `relais-srd-pico` : ne pas écraser leurs `.projix` (modifiés chez Frank au 23/12).
      31. ✅ v2026.10.0.139 (Kompix Editor), recette K35 — Consigne déposée le 23/12 (v2026.11.5.498, `a-lancer/kompix_editor.md`, avec 34 et 35). **Kompix Editor** — liste des tensions de bobine du relais SRD élargie : 3, 5, 6, 9, 12, 15, 18, 24, 48, 60 V (réponse de Frank en X.1, 23/12, reportée en A11.5). À changer : `choices` du paramètre `voltage` dans le paquet `relais-srd` (script `convert-relais-srd.ts`). Côté Kablix, l'inscription suit déjà n'importe quelle valeur.
      32. ⏳ **Kablix / Kompix Editor** — B2.16, réponse de Frank : « On refera les composants pas beaux plus tard ». Rien à faire maintenant.
      33. ✅ v2026.11.5.494 — **Kablix** — `npm run verify:recette` : 5 échecs sur 59 (scénarios de conflit) dès que la vraie recette porte une section « ⚠ Conflits à régler » (X.1, au 23/12). Le banc part maintenant d'une copie de la recette sans cette section.
      34. ✅ v2026.10.0.139 (Kompix Editor), recette K35 — Consigne déposée le 23/12 (v2026.11.5.498, avec 31 et 35). **Kompix Editor** — B3.4, demande de Frank (saisie du 23/12) : nom proposé à l'export STL. Ensemble entier = le nom de l'ensemble (`chassis-2-roues.stl`) ; une pièce seule = nom de l'ensemble, tiret, nom de la pièce (`chassis-2-roues-plaque.stl`).
      35. ✅ v2026.10.0.139 (Kompix Editor), recette K35 — Consigne déposée le 23/12 (v2026.11.5.498, avec 31 et 34). **Kompix Editor** — B3.8, constat de Frank (saisie du 23/12) : à l'export laser, le nom proposé ne porte pas la largeur du trait de coupe. Proposer le suffixe `-kerf-01` pour 0,1 mm, `-kerf-0` pour 0, après le nom de l'ensemble et de la pièce (même règle que le point 34).
      36. ✅ v2026.11.5.500, recette A5.8 — **Kablix** — A5.1, constat de Frank (saisie du 23/12, ligne ✅) : l'aimant du bras servo est détecté à l'aller, pas au retour, ni sur la feuille ni en 3D. Piste, non vérifiée : `loop()` fait 0, 90, 180 puis revient d'un trait à 0, et ne lit le capteur qu'à l'arrêt ; le passage à 90° au retour n'est donc jamais lu. Vérifier que le capteur lui-même réagit pendant ce passage, puis ajouter un arrêt à 90° au retour dans l'exemple `bras-servo-aimant` (`.projix` modifié chez Frank : ne pas l'écraser).
      37. ✅ v2026.11.5.499, recette B5.1 et B5.2 — **Kablix** — B5.1 ❓ (saisie du 23/12) : « Mets un lien sur le fichier à ouvrir ». Projet d'essai fixe `docs/exemples/mecanique/import-step/import-step.projix` (feuille S1, A1, U3 sans 3D, remis à neuf par `node scripts/_exemple-step.mjs --avant-import`), étapes réécrites avec liens.
   3. ✅ **Points neufs de Frank du 21/12** (première liste en tête du fichier, sans symbole), tous **Kompix Editor**, pris avant le reste (les plus récents) :
      1. ✅ Points 1 (fond clair des boutons), 3 (☰ → Paramètres et Signaler un problème) et 6 (hauteur des zones du panneau de gauche) : fait en v2026.10.0.130 (Kompix Editor), essai dans la recette K30.
      2. ✅ Points 2 (tour complet au glissé gauche), 4 (légende des degrés de liberté) et 5 (plaque du châssis 2 roues : degrés de liberté faux) : fait en v2026.10.0.131 (Kompix Editor), essai dans la recette K31.
   4. ✅ v2026.11.5.463 — Reste du point 1.1 de la priorité du 16/12 : les anciennes sections « Kablix » et « Kompix Editor » ci-dessous portent encore environ 275 « à vérifier par Frank » et des questions. Les retirer ; chaque essai ou question encore utile doit avoir sa ligne dans la recette (la créer si elle manque), le point du todo garde au plus le renvoi « recette X.n ». Lot sans code, à part entière.
3. 🔧 **La suite du todo** : priorité du 15/12, puis les parties « Kablix » et « Kompix Editor ».
   - 🔧 **C6 / D9 autorisés jour et nuit jusqu'au 28/12/2026 8 h (accord de Frank, 25/12/2026)** : la suspension du 06/12 et la règle « seulement le dossier import » sont levées pour cette série, partout où ce fichier les cite. Après les points 1 et 2 : un composant par lot, consigne dans `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md`, en commençant par le `transistor` générique (D9ao, point 40 de D9). Paquets neufs en Béta. D9ao : consigne déposée en v2026.11.5.502, lot Kompix Editor v2026.10.0.140 livré, relu côté Kablix en v2026.11.5.503. Point 429 (préréglages [A] ou références figées [B]) en attente de Frank : pris à la place la carte microSD (C6ap), consigne déposée en v2026.11.5.504, lot Kompix Editor v2026.10.0.141 livré, relu côté Kablix en v2026.11.5.505. Puis batterie externe `powerbank` (C6aq), consigne déposée en v2026.11.5.505, lot Kompix Editor v2026.10.0.142 livré, relu côté Kablix en v2026.11.5.506. Puis Pico W `picow` (C6ar, première variante de la Pico), consigne déposée en v2026.11.5.506, lot Kompix Editor v2026.10.0.143 livré, relu côté Kablix en v2026.11.5.507 (type exact toujours avant la table `PAQUET_DE_CARTE`, repli sur `pico`). Puis Pico 2 `pico2` (C6as), consigne déposée en v2026.11.5.507, lot Kompix Editor v2026.10.0.144 livré, relu côté Kablix en v2026.11.5.508. Puis Pico 2 W `pico2w` (C6at, dernière variante de la Pico), consigne déposée en v2026.11.5.508, lot Kompix Editor v2026.10.0.145 livré, relu côté Kablix en v2026.11.5.509. Suivant : Arduino Nano `arduino-nano` (C6au), consigne déposée en v2026.11.5.509, lot Kompix Editor v2026.10.0.146 livré, relu côté Kablix en v2026.11.5.510. Puis alimentation de laboratoire `alim` (C6av), consigne déposée en v2026.11.5.510, lot Kompix Editor v2026.10.0.147 livré, relu côté Kablix en v2026.11.5.511. Puis générateur BF `gbf` (C6aw), consigne déposée en v2026.11.5.511, lot Kompix Editor v2026.10.0.148 livré, relu côté Kablix en v2026.11.5.512. Puis multimètre `multimetre` (C6ax), consigne déposée en v2026.11.5.512, lot Kompix Editor v2026.10.0.149 livré, relu côté Kablix en v2026.11.5.513. Puis oscilloscope `oscillo` (C6ay), consigne déposée en v2026.11.5.513, lot Kompix Editor v2026.10.0.150 livré, relu côté Kablix en v2026.11.5.514. Puis sonde logique `sonde-logique` (C6az), consigne déposée en v2026.11.5.514, lot Kompix Editor v2026.10.0.151 livré, relu côté Kablix en v2026.11.5.515. Puis Grove Shield pour Pico `grove-pico` (C6ba), consigne déposée en v2026.11.5.515, lot Kompix Editor v2026.10.0.152 livré, relu côté Kablix en v2026.11.5.516. Puis platine d'essai `breadboard` (C6bb), consigne déposée en v2026.11.5.516, lot Kompix Editor v2026.10.0.153 livré, relu côté Kablix en v2026.11.5.517. ⏳ Fin de la série : plus aucun type du catalogue sans paquet, suivant à choisir par Frank (point 429 aussi).

## Priorité de nuit (Frank, 16/12/2026) — à son rang dans la priorité du 17/12 (point 2)

1. ✅ **Kablix** — **séparer todo et recette** (lot sans code) : fait en v2026.11.5.461 (journal), sauf le nettoyage des anciennes sections, reporté au point 2. Demande de Frank : « dans le todo, ce qu'il y a à faire et dans la recette un tableau Faire, Attendu, Résultat. Je ne répondrai plus dans le todo mais dans la recette uniquement. »
   1. `todo.md` = seulement ce que **Claude** a à faire (🔧, ou ⏳ avec ce qui bloque), plus le journal. Plus aucune question à Frank ni « à vérifier par Frank » : tout essai, choix ou validation attendu de lui devient une ligne de la recette. Le point du todo garde au plus un renvoi (« recette K18.2 »).
   2. `Recette mécatronique.md` = **uniquement des tableaux** `# | Faire | Attendu | Résultat`. Convertir les listes K14 à K21 et la partie C ; vérifier K11 à K13 et toutes les autres. « Faire » = gestes exacts, fichier à ouvrir avec son chemin complet depuis la racine du dépôt ; « Attendu » = ce qu'on doit voir. Une question à Frank est une ligne aussi (Faire = la question et les options, Résultat = sa réponse). Numéros d'étapes gardés ; résultats et constats de Frank gardés mot pour mot.
   3. Reporter dans la recette les réponses que Frank a écrites dans le todo le 16/12 (priorité du 15/12, points 1 à 10, en gras ou en OK / NOK / ??), puis les retirer du todo :
      - Points 1 à 3 « Explique et comment tester » : en tête de K18, K19 et K20, deux ou trois phrases simples (à quoi ça sert, où c'est dans l'interface), puis des étapes faisables sans deviner, assemblage de départ compris (fichier d'exemple fourni, à créer dans `docs/exemples/` s'il n'existe pas).
      - Point 4 (relais SRD) : pas encore fait côté Kablix. Même explication à écrire dans la recette quand il sera livré ; d'ici là, seul K21 se teste.
      - Points 5 à 10 (halos 2D et 3D, fin de course) : **pas encore faits au 16/12**, Frank a testé l'état d'avant, d'où « pas de halo », « pas trouvé ». Les remettre à 🔧 ; le « OK » du point 5 ne vaut pas validation. Ses constats servent d'état de départ (7 segments et bargraphe sans halo). Réponse au point 7 (dégradé ou flou ?) à vérifier dans le code et à donner.
   4. Renvois à corriger : Frank a retiré l'ancien point 4 de la priorité du 15/12, la liste est décalée d'un rang à partir de là (ancien point 5 → 4, … ancien 14 → 13), mais les textes citent encore les anciens numéros.
   5. Les six points neufs de Frank en tête de fichier restent à faire, juste après ce lot : les garder, en 🔧, avec leur projet (Kompix Editor ou Kablix). Le point 4 (l'outil qui apparaît au clic sur l'aimant) est une question : réponse dans la recette.
   6. Inscrire la règle dans `CLAUDE.md` (section « Piste mécatronique ») : Frank répond uniquement dans la recette. Chaque session lit d'abord les résultats remplis : ❌ → point 🔧 dans le todo ; ❓ → étape réécrite et remise à ⬜ ; ✅ → rien d'autre à faire. Tout lot livré ajoute ses lignes de tableau à la recette.
   7. **Sections traitées repliables** (accord de Frank, 16/12). Toute section de la recette dont TOUTES les lignes sont à ✅ est entourée de `<!-- #region ✅ K18. Titre : traité -->` (ligne juste avant le titre) et `<!-- #endregion -->` (après le tableau), lignes vides autour pour que le tableau s'affiche bien. Une ligne qui repasse à ⬜, ❌ ou ❓ : marqueurs retirés. Les régions ne s'imbriquent pas. Dans la légende de la recette, ajouter : `Ctrl+K` puis `Ctrl+8` replie les sections traitées, `Ctrl+K` puis `Ctrl+9` les déplie. Règle à inscrire aussi dans `CLAUDE.md` (point 6) : chaque session met les marqueurs à jour après lecture des résultats.
   8. Avant de commencer : si la recette contient des saisies de Frank non enregistrées, ce lot a le droit de la modifier, en les gardant toutes. Version complète des deux fichiers d'abord copiée dans `A Examiner/`.

## Priorité de nuit (Frank, 15/12/2026) — juste après celle du 16/12

Réponses de Frank du 15/12 aux points bloqués. Un point = un lot. Les points 1 à 3 ont leur consigne dans `C:/Users/Frank/.claude/nuit/a-lancer/` (`kompix_editor.80.md` à `.82.md` ; `.83.md` était l'ancien point 4, le SRD côté Kompix Editor, fait en v2026.10.0.121). Une session Kablix commence par le point 12, puis le point 4 et la suite. Point livré = ✅ ici + étapes dans la recette (renvoi « recette X.n »). Les réponses de Frank du 16/12 sont passées dans la recette (A10, K18 à K21) le 18/12.

1. ✅ **Kompix Editor** — contraintes d'assemblage, proposition 6 : afficher les mouvements restants (`kompix_editor.80.md`) — fait en v2026.10.0.118 (Kompix Editor), recette K18 (explication et montage de départ ajoutés le 18/12).
2. ✅ **Kompix Editor** — proposition 7 : butées min / max sur pivot et glissière (`kompix_editor.81.md`) — fait en v2026.10.0.119 (Kompix Editor), recette K19 (explication ajoutée le 18/12).
3. ✅ **Kompix Editor** — proposition 8 : animer une liaison (`kompix_editor.82.md`) — fait en v2026.10.0.120 (Kompix Editor), recette K20 (explication ajoutée le 18/12).
4. ✅ v2026.11.5.468, recette A11 — **Kablix** — relais SRD simulable à côté de l'OMRON : composant `relais-srd` (Béta), avec tests `testkablix` Uno et Pico et fiche d'aide FR. Le paquet Kompix Editor est fait (v2026.10.0.121, recette K21). Ce que Kablix doit changer (explication et étapes de test à écrire dans la recette avec le lot) :
   1. Lire `manifest.sim` du paquet : `watts` (0,36) et `pullIn` (0,75), facultatifs. Aujourd'hui `COIL_WATTS` 0,2 et `PULL_IN_RATIO` 0,8 sont fixes dans `model.mts` (`coilOhms`, `relayStates`). Les faire passer par `CustomPartData` / `kompixLibrary.ts` → `catalog.mts` (`custom`), repli sur 0,2 / 0,8 sans eux. Sans ce changement, le SRD est simulé comme l'OMRON : 125 Ω et 0,8 au lieu de 69,4 Ω et 0,75 à 5 V.
   2. Champ `com` du paquet (`'Com'`) : un seul commun, pas de Com.1/Com.2. `relayPins` trouve déjà la patte `Com` par `rolePin` : rien à changer, juste le vérifier par un test.
   3. Tests `testkablix` `relais-srd-uno` et `relais-srd-pico` via `_spec.mjs` + `_generate.mjs`, ligne dans `testkablix/README.md` ; essai à 5 V : collage au-dessus de 3,75 V.
   4. Si le SRD entre au catalogue Kablix : fiche `docs/fr/composants/relais-srd.md` et image par `node scripts/_capture-part.mjs relais-srd`.
5. ✅ v2026.11.5.469, recette A10.1 — **Kablix** — halos des LED en **dégradé** (choix de Frank, [étude](docs/etude-halos-led.md)), lot 1 : propositions 1 et 3. Dégradé radial à la place du flou SVG dans `externe/led.svg` et `led-element.mts`, aspect le plus proche possible de l'actuel ; luminosité arrondie au 1/32 dans `sim.mts`, sans qu'une LED faiblement allumée passe à 0. Images avant / après pour Frank, mesure refaite avec `scripts/bench-halos-led.mjs`. Recette A10.1.
6. ✅ v2026.11.5.470, recette A10.2 et A10.2a — **Kablix** — halos, lot 2 : proposition 2, le même dégradé pour le bargraphe et l'afficheur 7 segments, qui n'ont pas de halo (constaté par Frank le 16/12 sur `7seg-pico`, `7seg-pico-grove`, `led-bar-pico`). Recette A10.2.
7. ✅ v2026.11.5.471, recette A10.3, A10.3a et A10.3b — **Kablix** — halos, lot 3 : proposition 4, dégradé pour la LED RGB, la NeoPixel, la matrice, l'anneau et le bandeau. Aujourd'hui ce sont des flous (réponse dans la recette A10.3).
8. ✅ v2026.11.5.464 (mesures et décision dans le journal), recette A10.4 — **Kablix** — **halo dans la vue 3D** : « voir pour le halo 3D. Si peu coûteux, le mettre ». Mesurer d'abord (1, 10, 60 et 300 LED, vue 3D ouverte, avec et sans halo) : matière qui s'éclaire + image de halo en dégradé face à la caméra (`Sprite` three.js, texture partagée, mélange additif), ni source de lumière par LED ni post-traitement. Règle de décision : 60 LED sans perte visible d'images/s et vitesse de simulation inchangée → le livrer ; sinon noter les mesures et laisser ⏳. Vérifier d'abord que les LED du schéma ont une pièce dans la scène 3D et que leur état y arrive ; ce qui manque fait partie du lot. Recette A10.4 (étapes à écrire avec le lot). Même sujet que le point 5 de la priorité du 17/12.
9. ✅ v2026.11.5.472, recette A10.5 — **Kablix** — **fin de course**, lot 1 (D7c, 2D) : nouveau composant `fin-de-course` (Béta), dessin 2D **sommaire** fait par Claude à la demande de Frank (boîtier, levier à galet, deux pattes sur la grille ; levier enfoncé quand il est actionné). Ne pas toucher à `Composants2D.svg`. Simulation = **un interrupteur**, avec une propriété de contact **NO / NF** (normalement ouvert / normalement fermé) : NO conduit quand il est actionné, NF conduit au repos. Commande à la souris comme le bouton-poussoir (Ctrl+clic = maintenu). Tests `testkablix` Uno et Pico, fiche d'aide FR avec image. Puis déposer la consigne du point 10. Recette A10.5.
10. ✅ v2026.10.0.132 (Kompix Editor), recette A10.6 — **Kompix Editor** — fin de course, lot 2 : paquet 3D **sommaire** `fin-de-course` (boîtier, levier, galet, pattes, trous de fixation), même type, mêmes pattes et même propriété que le point 9.
11. ✅ v2026.11.5.484, recette A10.7 — **Kablix** — fin de course, lot 3 (D7c, 3D) : dans la vue 3D, une pièce qui touche le levier actionne le contact, sur le modèle du capteur à effet Hall (`src/webview/mecanique/capteurs.mts`).
12. ✅ v2026.11.5.466, recette A5.1 et A5.5 — **Kablix** — **démonstrateurs** (`_exemples-meca.mjs`), à prendre **avant le point 4** (petit lot). Choix de Frank le 15/12 : **[A] le script garde la feuille de Frank et ne met à jour que la 3D**. Si le `.projix` existe déjà, reprendre à l'identique `diagram.json` et toutes les autres entrées, ne réécrire que `system.json` et `system/` ; fabrication complète seulement pour un projet absent. Même règle pour `_exemple-step.mjs`. Puis régénérer `bras-servo-aimant` (aimant mal placé et capteur à effet Hall absent en 3D dans la version enregistrée) : Frank l'autorise par ce choix, sauf si `git status` montre le fichier modifié au départ. Programme `.ino` de Frank gardé lui aussi. Adapter `verify:exemples-meca`, en échec le 15/12 : accepter `codeFile` avec préfixe de dossier seulement si Kablix retrouve bien le programme, sinon corriger la cause ; ajouter un contrôle « feuille déplacée puis script relancé : feuille inchangée, 3D à jour ». Refaire l'image A5.1 si elle change, remettre A5.1 à ⬜ dans la recette.
13. ✅ v2026.11.5.475, recette B6.1 — **Kablix** — relire les **butées des liaisons** (proposition 7, Kompix Editor v2026.10.0.119). `cinematique.mts` lit déjà `params.min`, `params.max` et `params.zero`, mais `src/webview/mecanique/assemblage3d.mts:102` recopie chaque liaison sans `params` (`liaisons.push({ id: l.id, type, a: { ...a }, b: { ...b } })`) : les butées sont perdues. À faire : poser `params` = `{ min, max }` quand la liaison en porte, plus `zero` = valeur actuelle (`angle` pour un pivot ou pivot glissant ; pour une glissière, position calculée = produit scalaire (point de `a` − point de `b`) · direction de `b`, en repère monde), sur le modèle d'`assemblySystem` et `linkPosition` (`kompix-core/src/constraints.ts`). Test : pivot borné 0..90 saturé à 90 dans la vue 3D ; glissière bornée arrêtée à sa butée. Recette K19.9 le signale à Frank.
14. ✅ v2026.11.5.465, recette A4.8 — **Kablix** — `verify:vue3d` rouge depuis Kompix Editor v2026.10.0.131 : le test `kompix_editor/packages/kompix-editor/test/navcube.test.ts` importe `dragOrbit`, absent de la copie Kablix `src/webview/mecanique/navcube.mts`. Recopier le navcube de Kompix Editor v.131 (tour complet au glissé gauche) dans Kablix, puis relancer `verify:vue3d`. Relevé en v2026.11.5.464.

## Kablix

1. ✅ **Retouches de Frank sur le cube de la vue 3D** (04/12) : fait en v437 (lot Kompix Editor `v2026.10.0.63` recopié, voir la section v437). ⏳ Essai F5 (Kompix Editor ET Kablix) : recette D1.1 ; écarts restants à FreeCAD : point 374 du `todo.md` de Kompix Editor.
   4. ✅ Les flèches de rotation doivent tourner de 90° (vers la gauche pour antihoraire et vers la droite pour horaire) : pas de 90° gardé, pointes à gauche / à droite. ⏳ Pas de 90° et pointes à gauche / à droite : choix fait sans Frank, recette D1.2.
2. ✅ **PRIORITÉ 1 (ordre de Frank, 02/12) : cube de navigation façon FreeCAD, deux lots, AVANT la recette et avant toute suite de D9.** Détail : l'item « Orientation rapide de la vue 3D » du point 2. ⏳ Recette F5 (Kompix Editor ET Kablix) : recette D1.1 ; trois choix faits sans Frank, côté Kompix Editor (points 339-340 de son todo) : pas de 90° des flèches courbes (recette D1.2), rotation à la souris autour du nouveau haut après un roulis (recette D1.3).
3. ✅ (périmé, constaté en v2026.11.5.490 : A3.3 à A7.2 tous ✅ dans la recette, A5.1 réécrite en v487) **Recette mécatronique — PRIORITÉ 2, juste après le point 0** (ordre de Frank, 02/12). Nouvelles remarques de Frank du 02/12 dans [Recette mécatronique.md](Recette%20mécatronique.md), parties A3 à A7 (❌ A4.1 panneau non flottant, A4.5 paquet retiré mais pièce encore là, A4.6 vue restée ouverte au changement de projet, A5.1 aimant qui ne suit pas le palonnier en 3D, A7.2 robot STEP : programme faux, rien en 3D ; ❓ A3.3 Ctrl+Z inactif, A3.4 « champs inconnus », A5.3 « encart du bas », A6.1 zone grise, A7.1 image `.webp` de l'attendu demandée ; question en tête de recette : saisie simple des symboles ✅❌❓). À traiter défaut par défaut après les points ci-dessous. **Défauts relevés par Frank le 29/11 : À TRAITER avant toute suite de D9** (cases remplies dans [Recette mécatronique.md](Recette%20mécatronique.md), parties 0, A1 et début de A2 ; le reste n'est pas encore déroulé). Un lot par défaut, banc à vraie souris pour les gestes (`verify:souris`, contre-épreuve `git stash`). Après correction : remettre la case de la recette à ⬜ avec « corrigé vN, à revérifier » (ne jamais cocher ✅ à la place de Frank).
   1. ✅ **A1.7 — l'aimant ne suit pas le palonnier** : corrigé en v388 (voir la section v388), **validé par Frank le 04/12**. ⏳ recette A2.3 et A2.4.
   2. ✅ **A2.1 ❌ — `hall-uno`** : traité en v389 (voir la section v389). Au banc, le fichier d'origine marche ; celui enregistré par Frank porte un aimant `A1` qui masque l'aimant de démonstration. Doublons de la palette corrigés. ⏳ recette A2.1 (réécrite : supprimer `A1` d'abord).
   3. ✅ **A1.2 — placement libre de l'aimant** : fait en v390 (aimant au pixel, Alt = sans contrainte ; voir la section v390). ⏳ recette A1.2 (réécrite).
   4. ✅ **A1.4 — ordre d'affichage** : corrigé en v391 (aimant à z=4 et en fin de DOM ; voir la section v391). ⏳ recette A1.4.
   5. ✅ **A1.12 ❓ — renommer le servo** : Frank a répondu **oui** (recette, 02/12) ; champ « Repère » de l'inspecteur fait en v438 (voir la section v438). ⏳ recette A1.12 (réécrite).
   7. ✅ **A4.1 ❌ — panneau 3D non flottant** : corrigé en v422 (déplaçable par le titre, redimensionnable par le coin ; voir la section v422). ⏳ recette A4.1 et A4.3.
   8. ✅ **A4.5 ❌ — paquet de la roue retiré, pièce encore dans la vue 3D** : pas un défaut de Kablix, la roue avait été retirée du dossier source de Kompix Editor et non de la bibliothèque ; étape réécrite en v423 (voir la section v423). ⏳ recette A4.5.
   9. ✅ **A4.6 ❌ — vue 3D restée ouverte au changement de projet** : pas un défaut, chaque projet s'ouvre dans son propre onglet avec sa vue ; étape réécrite en v424 (voir la section v424). ⏳ recette A4.6 ; si l'onglet du NOUVEAU projet montre la vue ouverte sans clic, c'est un vrai défaut.
   10. ✅ **A5.1 ❌ — bras servo + aimant : l'aimant ne suit pas le palonnier en 3D** : corrigé en v425 (palonnier qui tourne, aimant reposé sur le bras ; voir la section v425). ⏳ Copie modifiée de `bras-servo-aimant.projix` à abandonner puis `node scripts/_exemples-meca.mjs bras-servo-aimant` (non fait par le lot : fichier modifié avant lui) : recette A5.1 (étape « Avant »).
   11. ✅ **A7.2 ❌ — robot STEP : programme faux, rien en 3D** : programme corrigé en v426 (balayage continu ; rien en 3D = voulu, un STEP n'a pas de liaison ; voir la section v426). ⏳ recette A7.2 (réécrite : régler U3 à 20 mm pour voir « AIMANT »).
   12. ✅ **❓ répondus dans la recette** en v427 (voir la section v427) : A3.3, A3.4, A5.3, A6.1, A7.1, saisie des symboles. ⏳ Réponses à relire, A3.4 à refaire et A7.1 à juger : recette A3.4 et A7.1.
   14. ✅ **Image `.webp` de l'attendu (demande de Frank, A7.1)** : fait en v429 — outil `scripts/_capture-vue3d.mjs`, images A4.1, A5.1 (servo à 90°), A7.1 dans `docs/img/recette/`, liées dans la colonne Attendu de la recette (voir la section v429). ⏳ recette A7.1 (jugée avec l'image).
   15. ✅ **Pièce méca qui suit son porteur hors simulation + catégorie Mécanique** (demande de Frank, 04/12) : fait en v436 (voir la section v436). ⏳ recette A1.13 et A1.14.
   16. ✅ **A5.1 (recette du 04/12) — rotation 3D trop instantanée** : corrigé en v439, le palonnier 3D suit la vitesse du servo de la feuille (voir la section v439). ⏳ recette A5.1 (case remise à ⬜ à la mise à jour du 09/12).
   17. ✅ **A5.1, suite** — recopie faite en v444 (axe `inverse`, palonnier dans le sens de la feuille, pièce `hall:Capt1` au générateur, image A5.1 refaite ; voir la section v444). ⏳ Copie de `bras-servo-aimant.projix` à abandonner puis `node scripts/_exemples-meca.mjs bras-servo-aimant` : recette A5.1. Historique : position du servo différente entre la feuille et la 3D ; capteur à effet Hall absent de la 3D (le montage de l'exemple n'a pas de pièce `hall:`). L'exemple `bras-servo-aimant.projix` est modifié chez Frank (non enregistré) : à régénérer par `scripts/_exemples-meca.mjs` une fois sa copie abandonnée. Examiné en v443 (voir la section v443) : repos et sens du palonnier diffèrent ; ⏳ **consigne Kompix Editor déposée** (`nuit/a-lancer/kompix_editor.md` : axe `inverse`, palonnier vers +Y), puis lot Kablix de recopie (point 5 de v443).
   18. ✅ **A5.3 et A7.2 — aucun encart** pendant la simulation (Frank, 04/12) : corrigé en v440, l'encart reste affiché en simulation (« aucun défaut » quand tout va bien ; voir la section v440). ⏳ recette A5.3 et A7.2.
   19. ✅ **A7.3 et A8.1 — robot STEP** : traité en v445 — pièces colorées (le STEP n'en porte aucune, d'où le « truc gris »), explication du Hall fixe à 17 mm dans la fiche 3D, image A7.1 refaite (voir la section v445). ⏳ Copie de `robot-step.projix` à abandonner puis `node scripts/_exemple-step.mjs` : recette A7.1 ; liaison ajoutée au démonstrateur : en attente de la décision de Frank, recette D1.4 (l'aimant du STEP est posé sur le châssis, pas sur le palonnier : le faire bouger serait une invention) ; recette A7.3 et A8.1.
   20. ✅ **A8.2** : démonstrateur HC-SR04 3D fait en v442, `docs/exemples/mecanique/radar-ultrason/` (voir la section v442). ⏳ recette A8.2.
   21. ✅ **A4.5** : retirer `roue.kompix` marche, mais le RENOMMER ne la fait pas disparaître de la vue 3D (Frank, 04/12) : examiné en v441, pas un défaut — un paquet est reconnu par le type de son manifeste, pas par le nom du fichier (voir la section v441). ⏳ recette A4.5.
   22. ✅ **Recette du 11/12 (Frank), partie A** : A8.2 ❌ « le capteur ne pointe jamais vers le mur, faire un 180° » corrigé en v457 (capteur retourné, boîte et mur de l'autre côté : le mur est derrière le servo, face à la caméra) ; A8.1 ❓ réécrite ; saisies `ok`/`nok`/`??` remplacées par ✅/❌/❓ (voir la section v457). ⏳ recette A8.1 et A8.2.
   23. ✅ **B5.1 ❌ (recette du 11/12)** — `.projix` de l'import STEP (B4) ouvert dans Kablix : « Rien si ce n'est une carte Arduino que j'ai posée dessus ». Corrigé en v458 : l'onglet resté ouvert ne relisait pas le fichier réécrit par Kompix Editor (voir la section v458). ⏳ recette B5.1 (remise à ⬜).
   24. ✅ **Recette du 11/12, partie B (Kompix Editor)** : B1.7 ❓, B2.1-B2.3 (hublot des LED), B2.4 ❌ (ruban en spirale), B4.4 ❓, B7.1 (filtre `.model3d.json`), B7.2 (bouton Supprimer peu visible), B7.5 ❓ — consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` déposée en v457. B7.1 fait (Kompix Editor v2026.10.0.109, recette B7.1) ; B7.2 fait (Kompix Editor v2026.10.0.110, recette B7.2) ; B2.1-B2.3 faits (hublot des LED, Kompix Editor v2026.10.0.111, recette B2.1 à B2.3) ; B1.7, B4.4, B7.5 réécrites (Kompix Editor v2026.10.0.112, recette B1.7, B4.4 et B7.5). ✅ **B2.4 (ruban en spirale) débloqué le 12/12** (`led-strip.kompix` n'est plus modifié chez Frank) : consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.74.md` déposée. ✅ B2.4 fait (ruban continu en spirale, NeoPixel avec hublot par LED, Kompix Editor v2026.10.0.113, recette B2.4). ⏳ B2.10-B2.16 « on le refera plus tard » (Frank, recette B2.16) ; B1.9 ⏳ (allures).
4. transformer kompix editor en créateur de projet info meca (typiquement robotique) en 3D. 
   - des composants existants (carte et composants electronique, moteur, servo, roue, engrenage, aimants...)
   - Construction de modèles découpé laser, imprimé en  3D et assemblage
   - import de modeles assemblés (solidworks, freecad ...)
   - une dénomination standard des éléments permet de leur attribuer un rôle de simulation
   - Une fois le systeme monté, il doit être simulable dans kablix
   - ✅ **D0** — piste 7 (servo + aimant + Hall : lien de montage, suivi de l'angle simulé, champ binaire), en 2D dans Kablix, branche `mecatronique` (v328). ⏳ validation du composant Béta : recette C.1 ; suites en ⏳ dans la section v328.
   - ✅ **D1, partie Kompix Editor** — `packages/kompix-core/src/system.ts` (lecture tolérante, regravure, `.projix` réécrit sans toucher aux autres entrées), Kompix Editor `v2026.10.0.14` relu et envoyé (v331). Ses ⏳ (commande d'export, `systemFromAssembly`) attendent Frank, dans son `todo.md`.
   - ✅ **D2** — solveur cinématique en arbre `kompix-core/src/kinematics.ts`, Kompix Editor `v2026.10.0.15` relu (97/97 rejoué), écarts au contrat reportés dans [systeme_specification.md](docs/systeme_specification.md) (v332). Animation dans sa visionneuse : ⏳ sur demande de Frank (point 30 de son `todo.md`).
   - ✅ **D3** — bibliothèque mécanique de départ (sept paquets 3D Béta), projet **Kompix Editor** : consigne (v339), lot `v2026.10.0.17` relu (126/126 rejoué), écarts reportés dans [systeme_specification.md](docs/systeme_specification.md) (v340). ⏳ Validation des sept composants et de leurs dimensions : recette C.1 et B1.
   - ✅ **D4** — fabrication : export SVG/DXF des pièces extrudées, export STL, import `.scad`, projet **Kompix Editor** : consigne (v341), lot `v2026.10.0.18` relu (136/136 et 37/38 rejoués), reporté dans [systeme_specification.md](docs/systeme_specification.md) (v342). ⏳ Convention de trait laser et essai F5 : recette B3.7 et B3 (points 40-41 du `todo.md` de Kompix Editor).
   - ✅ **D6** — vue 3D de simulation dans Kablix (three.js), pilotée par servo, moteur DC et le solveur de D2 ; affichage du rôle. Découpé le 23/11 (v343) en cinq lots, tous Kablix, branche `mecatronique` :
     2. ✅ **D6b** — volume et axes nommés de chaque pièce : `src/systemeVolumes.ts` (extension : paquets `.kompix`, `shape.mjs` en `node:vm`, maillages de `system/`), `src/webview/mecanique/volumes.mts` (paquet > élément intégré, miroir, `montageCinematique`), banc `verify:volumes` sur le robot deux roues (v344). ⏳ Convention du miroir (plan X = 0 de la pièce) : recette C.2.  
       2b. ✅ **D6b′ — défaut du solveur** — voie de la conduite différentielle = écart des roues (147 mm) et non des points d'axe du châssis (90 mm) : corrigé dans kompix-core (Kompix Editor `v2026.10.0.19`, consigne v345), relu et recopié dans `cinematique.mts`, `verify:volumes` contrôle le virage (v346).
     3. ✅ **D6c** — vue 3D fixe : three.js 0.186.1 dans `dist/vue3d.js` chargé au premier clic ; bouton « 3D » de la barre (projet avec `system.json`), panneau flottant, caméra orbitale, bulle au survol (rôle, repère, défauts), pièces en défaut en rouge ; banc `verify:vue3d` (dérive des copies, scène sous Node, Chrome à vraie souris) (v347). ⏳ Textes ES/ZH avant publication.
     4. ✅ **D6d** — pilotage pendant la simulation : `src/webview/mecanique/pilotage.mts` (rôles `servo`/`moteur`/`roue` → pivots, vitesse intégrée, `rollStep`), branché dans `renderTick` de `sim.mts`, encart des butées et problèmes, retour à la pose à l'arrêt ; banc `verify:vue3d` 50/50 (v348). ⏳ Régime nominal 200 tr/min : recette C.2.
     5. ✅ **D6e** — démonstrateurs et aide : `docs/exemples/mecanique/` (bras servo + aimant, robot deux roues, fabriqués par `scripts/_exemples-meca.mjs`), banc `verify:exemples-meca`, fiche [docs/fr/3D-view.md](docs/fr/3D-view.md), CHANGELOG (v349). ⏳ Où les utilisateurs trouvent les paquets mécaniques (dépôt officiel) : en attente de la décision de Frank, recette C.3.
     - ℹ️ Pourquoi une copie du solveur : Kompix Editor est un dépôt séparé, Kablix n'en dépend pas (même choix que `controlerRoles` pour D5). Corriger dans kompix-core puis recopier ; le banc tombe si la copie dérive.
   - ✅ **D7** — capteurs dans la scène 3D (trois lots faits, coché la nuit du 23/12). Découpé le 24/11 (v350) en trois lots :
     1. ✅ **D7a** — capteur à effet Hall : `src/webview/mecanique/capteurs.mts` (écart des boîtes monde `hall:`/`aimant:`), lu par `vue3d.mts` à chaque image, comparé au seuil `trigger` du capteur dans `sim.mts` ; banc `verify:vue3d` 60/60 (v350). ⏳ Règle de l'écart des boîtes et paquet 3D `hall` absent de la bibliothèque : voir v350.
     2. ✅ **D7b** — HC-SR04 : lancer de rayon depuis la pièce jusqu'au premier obstacle de la scène → distance lue par le moteur ultrason. Deux temps :
        - ✅ **D7b-2, partie Kablix** — rôle `ultrason` dans `src/systeme.ts`, rayon dans `capteurs.mts` + `vue3d.mts`, distance posée sur le curseur du HC-SR04 dans `sim.mts` ; banc `verify:vue3d` 77/77 (v352). ⏳ Choix faits sans Frank : voir v352.
     3. ✅ **D7c** — fin de course (contact), fait en v2026.11.5.472 (2D), v2026.10.0.132 (paquet, Kompix Editor) et v2026.11.5.484 (3D, recette A10.7). Au départ, **aucun composant fin de course dans Kablix** ; sa simulation (et s'il faut un nouveau composant ou un bouton-poussoir) a été précisée par Frank (**oui il faut l'ensemble en 2d et 3d**). Débloqué par Frank le 15/12 (interrupteur, contact NO / NF, dessins sommaires par Claude) : points 10 à 12 de la « Priorité de nuit (Frank, 15/12/2026) » ; recette A10.5, A10.6 et A8.3.
   - 🔧 **D9** — composants électroniques en 3D (décision 7 de Frank ; lot C6 du `roadmap.md` de Kompix Editor), projet **Kompix Editor**, un composant par lot :
     1. ✅ **D9a** — anneau de LED (`led-ring.kompix`, Béta) : consigne (v356), lot Kompix Editor `v2026.10.0.23` relu (159/159 et 57/58 rejoués) en v358. ⏳ Validation, cotes et nombre de LED réglable : recette B2.1 et B2.16 (points 58-59 du `todo.md` de Kompix Editor).
     2. ✅ **D9b** — matrice NeoPixel 8 × 8 (`neopixel-matrix.kompix`, Béta) + essai des LED d'un dessin à LED en groupes (`g.pixel`) : consigne (v358), lot Kompix Editor `v2026.10.0.24` relu (159/159 et 64/65 rejoués) en v359. ⏳ Validation, cotes, taille réglable et serpentin : recette B2.2 et B2.16 (points 62-63 du `todo.md` de Kompix Editor).
     3. ✅ **D9c** — afficheur 7 segments 1, 2 ou 4 chiffres (`7seg.kompix`, Béta, forme calculée `shape.mjs` + modèle nommé `7segment`) : consigne (v359), lot Kompix Editor `v2026.10.0.25` relu (161/161 et 69/70 rejoués) en v360. ⏳ Validation, cotes, N chiffres quelconque, essai des segments : recette B2.5 et B2.16 (points 66-68 du `todo.md` de Kompix Editor).
     4. ✅ **D9d** — afficheur LCD texte 16 × 2 / 20 × 4, I²C / parallèle (`lcd.kompix`, Béta, forme calculée + modèle nommé `lcd`) : consigne (v360), lot Kompix Editor `v2026.10.0.26` relu (163/163 et 74/75 rejoués) en v361. ⏳ Validation, cotes, bord des broches parallèles, texte dans le volume : recette B2.6 et B2.16 (points 71-72 du `todo.md` de Kompix Editor).
     5. ✅ **D9e** — barre de 10 LED (`led-bar.kompix`, Béta, forme calculée + modèle nommé `led-bar`) : consigne (v361), lot Kompix Editor `v2026.10.0.27` relu (167/167 et 79/80 rejoués) en v362. ⏳ Validation, cotes, repli de couleur, palette `BCYR` : recette B2.7 et B2.16 (points 75-76 du `todo.md` de Kompix Editor).
     6. ✅ **D9f** — écran OLED SSD1306 128 × 64, I²C / SPI (`oled-ssd1306.kompix`, Béta, forme calculée + modèle nommé `ssd1306`) : consigne (v362), lot Kompix Editor `v2026.10.0.28` relu (170/170 et 84/85 rejoués) en v363. ⏳ Validation, cotes (module du commerce plus petit), image dans le volume : recette B2.8 et B2.16 (points 79-80 du `todo.md` de Kompix Editor).
     7. ✅ **D9g** — écran TFT ILI9341 240 × 320, SPI (`ili9341.kompix`, Béta, volume fixe + modèle nommé `ili9341`) : consigne (v363), lot Kompix Editor `v2026.10.0.29` relu (172/172 et 89/90 rejoués) en v364. ⏳ Validation, cotes, image dans le volume : recette B2.9 et B2.16 (points 83-84 du `todo.md` de Kompix Editor).
     8. ✅ **D9h** — LED NeoPixel seule, WS2812 5050 (`neopixel.kompix`, Béta, volume fixe, `sim` `led-chain` à 1 LED) : consigne (v364), lot Kompix Editor `v2026.10.0.30` relu (172/172 et 96/97 rejoués) en v365. ⏳ Validation, cotes, forme marquée `pixel`, module ou LED 5 mm : recette B2.3 et B2.16 (points 87-89 du `todo.md` de Kompix Editor).
     9. ✅ **D9i** — capteurs DHT22 et DHT11 (`dht22.kompix`, `dht11.kompix`, Béta, volume fixe, nouveau modèle nommé `dht`) : consigne (v365), lot Kompix Editor `v2026.10.0.31` relu (174/174 et 106/107 rejoués) en v366. ⏳ Validation, cotes, deux paquets, face ajourée : recette B2.10 et B2.16 (points 92-93 du `todo.md` de Kompix Editor).
     10. ✅ **D9j** — détecteur de mouvement PIR (`pir.kompix`, Béta, volume fixe, nouveau modèle nommé `pir`) : consigne (v366), lot Kompix Editor `v2026.10.0.32` relu (176/176 et 111/112 rejoués) en v367. ⏳ Validation, cotes, dôme en disques, potentiomètres absents : recette B2.11 et B2.16 (points 96-97 du `todo.md` de Kompix Editor).
     11. ✅ **D9k** — capteur de flamme (`flame.kompix`, Béta, volume fixe + propriété `sensitivity`, nouveau modèle nommé générique `ao-do-sensor`) : consigne (v367), lot Kompix Editor `v2026.10.0.33` relu (179/179 et 116/117 rejoués) en v368. ⏳ Validation, cotes, CMS, traitement du `pinScale` : recette B2.12 et B2.16 (points 100-102 du `todo.md` de Kompix Editor).
     12. ✅ **D9l** — capteur de gaz MQ (`gas-sensor.kompix`, Béta, volume fixe + `sensitivity`, réemploi du modèle `ao-do-sensor`) : consigne (v368), lot Kompix Editor `v2026.10.0.34` relu (179/179 et 121/122 rejoués) en v369. ⏳ Validation, cotes, hauteur du MQ, potentiomètre absent, LED CMS : recette B2.12 et B2.16 (points 106-109 du `todo.md` de Kompix Editor).
     13. ✅ **D9m** — capteur de son (`sound.kompix`, Béta, volume fixe + `sensitivity`, réemploi du modèle `ao-do-sensor`) : consigne (v369), lot Kompix Editor `v2026.10.0.35` relu (179/179 et 126/127 rejoués) en v370. ⏳ Validation, cotes, place du micro, hauteurs, CMS : recette B2.12 et B2.16 (points 112-115 du `todo.md` de Kompix Editor).
     14. ✅ **D9n** — capteur de lumière (`photoresistor.kompix`, Béta, volume fixe + `sensitivity`, réemploi du modèle `ao-do-sensor` avec pattes `AO`/`DO`) : consigne (v371), lot Kompix Editor `v2026.10.0.36` relu (179/179 et 131/132 rejoués) en v372. ⏳ Validation, cotes, pose de la photorésistance, hauteurs, CMS : recette B2.12 et B2.16 (points 118-121 du `todo.md` de Kompix Editor). Famille `ao-do-sensor` complète.
     15. ✅ **D9o** — capteur de température NTC (`ntc-temp.kompix`, Béta, volume fixe, sans propriété, nouveau modèle nommé `ntc-temp`) : consigne (v373), lot Kompix Editor `v2026.10.0.37` relu (182/182 et 136/137 rejoués) en v374. ⏳ Validation, cotes, pose de la perle, pattes droites, CMS, choix de `ntc-temp` sans Frank : recette B2.13 et B2.16, points 124-128 du `todo.md` de Kompix Editor.
     16. ✅ **D9p** — capteur de pouls (`heartbeat.kompix`, Béta, volume fixe, sans propriété, nouveau modèle nommé `heartbeat`) : consigne (v375), lot Kompix Editor `v2026.10.0.38` relu (185/185 et 141/142 rejoués) en v376 ; modèles `ntc-temp` et `heartbeat` reportés dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, pose de la LED, nature de l'élément sud, CMS : recette B2.13 et B2.16, points 131-134 du `todo.md` de Kompix Editor.
     17. ✅ **D9q** — capteur d'inclinaison (`tilt.kompix`, Béta, volume fixe, sans propriété, nouveau modèle nommé `tilt` actif haut) : consigne (v377), lot Kompix Editor `v2026.10.0.39` relu (187/187 et 146/147 rejoués) en v378 ; modèle `tilt` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, prisme, petits trous non percés, CMS : recette B2.13 et B2.16, points 138-141 du `todo.md` de Kompix Editor.
     18. ✅ **D9r** — relais OMRON G5V (`relais.kompix`, Béta, forme calculée pour l'inscription « &lt;volts>VDC », propriété `voltage`, nouveau modèle nommé `relais` : bobine U²/0,2 W, seuil 0,8, diode de roue libre obligatoire, Com.1/Com.2 réunis) : consigne (v379), lot Kompix Editor `v2026.10.0.40` relu (191/191 et 152/153 rejoués) en v380 ; modèle `relais` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, hauteur 9,6, pattes couchées, inscription absente du volume : recette B2.14 et B2.16, points 146-149 du `todo.md` de Kompix Editor.
     19. ✅ **D9s** — pilote PWM 16 canaux PCA9685 (`pca9685.kompix`, Béta, volume fixe, six propriétés `bool` `ad0`…`ad5`, 54 pattes, nouveau modèle nommé `pca9685` : adresse par pads, pistes internes portées par le modèle, fenêtre 4,5-5,5 V) : consigne (v381), lot Kompix Editor `v2026.10.0.41` relu (195/195 et 158/159 rejoués) en v383 ; modèle `pca9685` et type `bool` reportés dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, volume simplifié, désaccord case à cocher / `bool`, pistes en `rails` : recette B2.15 et B2.16 et C.5, points 156-165 du `todo.md` de Kompix Editor. Dernier composant avant la recette (ordre de Frank, 28/11).
     20. ✅ **D9t** — clavier matriciel 3 ou 4 colonnes, membrane ou touches dures (`keypad.kompix`, Béta, forme calculée à quatre dessins, nouveau modèle nommé `keypad`) : consigne (v385), lot Kompix Editor `v2026.10.0.42` relu (200/200 et 163/164 rejoués) en v386 ; modèle `keypad` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, état enfoncé non porté, fiche FR sans `hardkeys`, désaccord case / chaîne de `hardkeys` : recette B2.16, points 166-173 du `todo.md` de Kompix Editor.
     21. ✅ **D9u** — LED 5 mm (`led.kompix`, Béta, forme calculée `color`, `flip` = miroir de pose, nouveau modèle nommé `led` aux règles de `ledElectrical`, volume aux cotes réelles d'une LED 5 mm), premier composant nu : consigne (v387), lot Kompix Editor `v2026.10.0.43` relu (204/204 et 169/170 rejoués) en v393 ; modèle `led` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, états allumé/grillé non portés, `flip` en miroir de pose : recette B2.16, points 174-179 du `todo.md` de Kompix Editor.
     22. ✅ **D9v** — résistance (`resistor.kompix`, Béta, forme calculée sur `value` continue : trois anneaux, trois boîtiers `film`/`rp1`/`rp2`, pose `h`/`v`, nouveau modèle nommé `resistor`) : consigne (v394), lot Kompix Editor `v2026.10.0.44` relu (208/208 et 176/177 rejoués) en v395 ; modèle `resistor` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, `rp2` raccourci à 22 mm, défaut des anneaux à 995 Ω, échauffement/grillage non portés, suffixes SI et défaut de puissance par boîtier : recette B2.16, points 180-187 du `todo.md` de Kompix Editor.
     23. ✅ **D9w** — boutons-poussoirs 12 mm et 6 mm (`button.kompix`, `button-6mm.kompix`, Béta, forme calculée sur `color`, nouveau modèle nommé `pushbutton` : paires `1.l`/`1.r` et `2.l`/`2.r` réunies, contact `1.l`↔`2.l` à l'appui, sans rebond) : consigne (v396), lot Kompix Editor `v2026.10.0.45` relu (211/211 et 187/188 rejoués) en v397 ; modèle `pushbutton` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, état enfoncé non porté, vis `#1b1b1`, libellés FR, aide citant `label`/`key` : recette B2.16, points 188-195 du `todo.md` de Kompix Editor.
     24. ✅ **D9x** — potentiomètre rotatif (`pot.kompix`, Béta, forme calculée sur `value` continue, axe à méplat qui suit la position, nouveau modèle nommé `potentiometer` : diviseur VCC→SIG→GND) : consigne (v398), lot Kompix Editor `v2026.10.0.46` relu (216/216 et 192/193 rejoués) en v399 ; modèle `potentiometer` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, pattes au pas de 2,54, axe tournant, repères et défauts incohérents de Kablix, suffixes SI : recette B2.16, points 196-204 du `todo.md` de Kompix Editor.
     25. ✅ **D9y** — potentiomètre ajustable (`pot-rot2.kompix`, Béta, forme calculée sur `value` (vis) et `ohms` (code EIA imprimé), réemploi du modèle `potentiometer`) : consigne (v400), lot Kompix Editor `v2026.10.0.47` relu (217/217 et 197/198 rejoués) en v401 ; réemploi reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (Bourns 3362), vis tournante, code EIA absent du volume, repères de Kablix, suffixes SI : recette B2.16, points 205-213 du `todo.md` de Kompix Editor.
     26. ✅ **D9z** — potentiomètre à glissière (`slide-pot.kompix`, Béta, forme calculée sur `value` (curseur), modèle `potentiometer` étendu d'un champ `invert` : fraction = 1 − value/100) : consigne (v402), lot Kompix Editor `v2026.10.0.48` relu (218/218 et 202/203 rejoués) en v403 ; option `invert` reportée dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (échelle du dessin), manette mobile, `invert` plutôt qu'un modèle à part, incohérences de Kablix, image d'aide ancienne : recette B2.16, points 214-225 du `todo.md` de Kompix Editor.
     27. ✅ **D9aa** — buzzer (`buzzer.kompix`, Béta, nouveau modèle nommé `buzzer` : actif si les deux pattes sont à des niveaux différents, sans polarité, 25 mA, 2000 Hz par défaut) : consigne (v404), lot Kompix Editor `v2026.10.0.49` relu (223/223 et 207/208 rejoués) en v405 ; modèle `buzzer` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (Ø 12 × 9), pas réel 7,6 mm hors des pastilles, note et son non portés, aide et couleurs des pattes contraires à la simulation : recette B2.16, points 226-235 du `todo.md` de Kompix Editor.
     28. ✅ **D9ab** — LED RVB (`rgb-led.kompix`, Béta, volume fixe + propriété `common`, nouveau modèle nommé `rgb-led` : physique de `led` par canal, cathode/anode commune, PWM inversé en anode, un canal grillé éteint les trois) : consigne (v406), lot Kompix Editor `v2026.10.0.50` relu (233/233 et 212/213 rejoués) en v407 ; modèle `rgb-led` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, pas des pattes (2,54 du dessin ou ≈ 1,27 réel), halo et repères K/A non portés : recette B2.16, points 236-245 du `todo.md` de Kompix Editor.
     29. ✅ **D9ac** — interrupteur à glissière (`slide-switch.kompix`, Béta, volume fixe sans propriété, nouveau modèle nommé `slide-switch` : inverseur SPDT idéal, position 0 → `2`↔`1`, 1 → `2`↔`3`, trois sens de câblage de `slideSwitchBindings`) : consigne déposée le 30/11 (sans enregistrement Kablix), lot Kompix Editor `v2026.10.0.51` relu (241/241 et 217/218 rejoués) en v408 ; modèle `slide-switch` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes SS12D00, état basculé non porté, course du curseur de Kablix (`translate(2px)`), pas de test `slide-switch-uno` : recette B2.16, points 247-255 du `todo.md` de Kompix Editor.
     30. ✅ **D9ad** — interrupteurs DIP ×8 (`dip-switch.kompix`, Béta, volume fixe sans propriété, nouveau modèle nommé `dip-switch` : huit contacts `na`↔`nb`, lecture seulement côté masse, fermé = bas) : consigne (v409), lot Kompix Editor `v2026.10.0.52` relu (247/247 et 222/223 rejoués) en v410 ; modèle `dip-switch` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, rangées à 12,7, état basculé et textes non portés : recette B2.16, points 256-266 du `todo.md` de Kompix Editor.
     31. ✅ **D9ae** — joystick analogique (`joystick.kompix`, Béta, volume fixe sans propriété, nouveau modèle nommé `joystick` : fraction imposée `(y+1)/2` / `(x+1)/2` sans diviseur, x = 1 à gauche, `SEL` actif bas) : consigne (v411), lot Kompix Editor `v2026.10.0.53` relu (257/257 et 227/228 rejoués) en v412 ; modèle `joystick` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes KY-023, fraction sans alimentation, sens X, manette inclinée non portée : recette B2.16, points 267-274 du `todo.md` de Kompix Editor.
     32. ✅ **D9af** — ventilateur (`ventilo.kompix`, Béta, volume fixe + propriétés `voltage`/`current`, nouveau modèle nommé `fan` : R = U/I, plafonds 40 mA / 0,5 A / alim, arrêt `starved`, seuil 30 %, PWM, polarité ; hélice en pièce séparée non pilotée) : consigne (v413), lot Kompix Editor `v2026.10.0.54` relu (266/266 et 232/233 rejoués) en v414 ; modèle `fan` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes 40 mm, hélice non pilotée : recette B2.16, points 275-283 du `todo.md` de Kompix Editor. ℹ️ « Aide citant `angle` » et « tests `ventilo-pico` absents » : deux faux constats, corrigés en v415.
     33. ✅ **D9ag** — diode (`diode.kompix`, Béta, volume fixe + propriété `vf`, nouveau modèle nommé `diode` : A→K seulement, 0 Ω, chute `vf` (repli 0,6), niveaux orientés, reconnue par la roue libre) : consigne (v415), lot Kompix Editor `v2026.10.0.55` relu (274/274 et 237/238 rejoués) en v416 ; modèle `diode` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (Ø 2,436 × 6,137 contre DO-41 réel Ø 2,7 × 5,2), vue interne non portée : recette B2.16, points 288-296 du `todo.md` de Kompix Editor.
     34. ✅ **D9ah** — photodiode (`photodiode.kompix`, Béta, volume fixe de la LED 5 mm + propriétés `eemax`/`ron`/`rdark` + curseur `control`, nouveau modèle nommé générique `photo-device` : R = clamp(ron·eemax/ee, ron, rdark), non polarisé, pont diviseur obligatoire, replis photodiode et phototransistor) : consigne (v417), lot Kompix Editor `v2026.10.0.56` relu (282/282 et 242/243 rejoués) en v418 ; modèle `photo-device` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes de la LED 5 mm, polarité non contrôlée contre l'aide « cathode vers le plus », curseur porté par `control` : recette B2.16, points 297-310 du `todo.md` de Kompix Editor.
     35. ✅ **D9ai** — phototransistor (`phototransistor.kompix`, Béta, volume fixe de la LED 5 mm + propriétés `eemax`/`ron`/`rdark` + curseur `control`, réemploi du modèle `photo-device` sans modification, pattes `c`/`e`) : consigne (v419), lot Kompix Editor `v2026.10.0.57` relu (283/283 et 247/248 rejoués) en v420 ; réemploi reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, polarité non contrôlée contre l'aide, 10 kΩ conseillé contre 1 kΩ au banc : recette B2.16, points 312-324 du `todo.md` de Kompix Editor.
     36. ✅ **D9aj** — photorésistance (`ldr.kompix`, Béta, volume fixe + propriétés `l0`/`rl0`/`gamma` + curseur `control` 0-1000 lx, nouveau modèle nommé `ldr` : R = clamp(RL0 · (L0/lux)^γ, 1, 1e7), non polarisée, ancien format `r1lx`, aucun contrôle de montage) : lot Kompix Editor `v2026.10.0.58` (pris par le lanceur sans consigne Kablix enregistrée) relu (289/289 et 262/263 rejoués) en v430 ; modèle `ldr` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes GL5528, modèle neuf plutôt que `photo-device` étendu, incohérences de l'aide de Kablix : recette B2.16, points 325-334 du `todo.md` de Kompix Editor.
     37. ✅ **D9ak** — thermistance CTN nue (`ntc.kompix`, Béta, volume fixe + propriétés `r25`/`beta`/`tmin`/`tmax` + curseur de température à bornes tirées de `tmin`/`tmax` (nouveau champ `minParam`), nouveau modèle nommé `ntc` : R = max(1, R25 · e^(B·(1/T − 1/298,15))), sans borne haute, non polarisée, aucun contrôle de montage) : consigne (v431), lot Kompix Editor `v2026.10.0.60` relu (295/295 et 267/268 rejoués) en v432 ; modèle `ntc` et champ `minParam` reportés dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (perle Ø 2,5 × 3,5, MF52), `Infinity` au zéro absolu, dessin de 222 ko non allégé, `minParam` non lu par Kablix : recette B2.16, points 343-352 du `todo.md` de Kompix Editor.
     38. ✅ **D9al** — thermistance CTP nue (`ptc.kompix`, Béta, jumelle de la CTN : volume fixe + propriétés `r25`/`tc`/`tmin`/`tmax` + curseur `minParam`/`maxParam`, nouveau modèle nommé `ptc` : R = max(1, R25 · (1 + tc/100 · (T − 25))), `tc` > 0 sinon repli 0,79, 1 Ω sous −101,58 °C) : consigne (v433), lot Kompix Editor `v2026.10.0.61` relu (302/302 et 272/273 rejoués) en v434 ; modèle `ptc` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes (goutte de la CTN, KTY réelle en TO-92/SOD-80), loi sous −101,58 °C, aide de Kablix inversée, fusible réarmable non simulé : recette B2.16, points 353-361 du `todo.md` de Kompix Editor.
     39. ✅ **D9am** — condensateur (`condo-np.kompix`, Béta, un paquet à trois habillages `ctype` film / tantale / chimique, forme calculée avec la valeur inscrite, nouveau modèle nommé `capacitor` : τ = max(Rth, 1 Ω)·C, pas exact, hystérésis 0,6/0,3·Vcc, claquage verrouillé au-dessus de `vmax`, polarité affichée seulement) : consigne (v435), lot Kompix Editor `v2026.10.0.62` relu (313/313 et 298/299 rejoués) en v446 ; modèle `capacitor` reporté dans [systeme_specification.md](docs/systeme_specification.md). ⏳ Validation, cotes, un paquet plutôt que trois, chutes de diode absentes de `capacitorThevenin`, lien `vmax`/`ctype` de l'inspecteur non porté : recette B2.16, points 362-372 du `todo.md` de Kompix Editor.
     40. 🔧 Suivants (C6) : **reprise possible, la recette (point 2) est écrite (v384)** — ordre de Frank (28/11) : D9s, puis la recette, puis la fin des composants. Le reste de la bibliothèque. Proposition de Kompix Editor (point 124 de son `todo.md`, choix de Frank attendu mais non bloquant, comme pour D9a-n) : modules sur carte (tous faits, jusqu'à `keypad`), puis les composants nus : `led` (fait, D9u), puis résistance (faite, D9v), boutons-poussoirs (faits, D9w), potentiomètre (fait, D9x), ajustable `pot-rot2` (fait, D9y), glissière `slide-pot` (faite, D9z), buzzer (fait, D9aa), LED RVB (faite, D9ab), interrupteur à glissière (fait, D9ac), interrupteurs DIP (faits, D9ad), joystick analogique (fait, D9ae), ventilateur (fait, D9af), diode (faite, D9ag), photodiode (faite, D9ah), phototransistor (fait, D9ai), photorésistance `ldr` (faite, D9aj), puis thermistance nue `ntc` (faite, D9ak), puis thermistance CTP `ptc` (faite, D9al : composants nus à deux pattes simples finis), puis condensateur `condo-np` (**D9am**, proposé par Kompix Editor, point 359 de son `todo.md` : consigne écrite en v435, un paquet à trois habillages film/tantale/chimique comme `<kablix-capacitor>`, modèle neuf `capacitor` ; relu en v446), puis transistor `pn2222a` (**D9an**, proposé par Kompix Editor, point 370 de son `todo.md` : boîtier TO-92 partagé, `npn`/`pnp`/`transistor` en habillages du même paquet ou non, tranché dans la consigne : référence figée `pn2222a` seule, volume TO-92 et inscription en module partagé pour `npn`/`pnp`/`transistor` ensuite ; consigne écrite en v447, lot Kompix Editor v2026.10.0.71, relu en v490), puis le `transistor` générique (**D9ao**, proposé en v490 : la palette de Kablix n'a plus qu'une entrée `transistor`, `npn`/`pnp` sont des `variant` ; ✅ côté Kablix fait en v491 : `transistorStates` lit `symbol`, `gain`, `vcesat`, `icmax`, `rdson` et `vgsth` dans `custom.sim` d'un paquet (écart 5 de v490) ; 🔧 reste la consigne Kompix Editor, autorisée jusqu'au 28/12 8 h, accord de Frank du 25/12, point 5 de la partie Kompix Editor). Remplacement des éléments intégrés de Kablix par les paquets : sur demande de Frank seulement.
   - ℹ️ **Suite de la piste 7** (avant l'ordre de Frank, la nuit prenait les ⏳ faisables sans lui). Suivi du renommage : fait au collage (v333), le seul cas réel. Geste de fixation par glisser : fait (v334). Emplacements de `aimant-uno`/`aimant-pico` mesurés et corrigés (v335). Servo supprimé → aimants détachés (v336). ⏳ **Champ progressif bloqué** (⏳ 15 de v328) : il ne sert qu'à un capteur analogique ou polarisé qui n'existe pas ; sa simulation est à préciser : en attente de la décision de Frank, recette C.4. Les autres ⏳ de la piste 7 attendent la recette (validation, dessin, essai F5) ou la publication (traductions).
   - ⏳ **Nuit du 21/11 arrêtée (22/11)** : plus aucun lot faisable sans Frank, raison écrite dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-11-21.bloque`. Pour relancer : fixer l'ordre de D3–D8 (question 6 de [roadmap.md](roadmap.md)) ou préciser le capteur du champ progressif.
   - ⏳ **Nuit du 22/11 arrêtée dès le départ** : rien de neuf depuis le 21/11 (question 6 sans réponse, `main` déjà fusionné). Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-11-22.bloque`.
   - ⏳ **Nuit du 22/12 arrêtée le 23/12 à 10 h, après v2026.11.5.491** : plus aucun lot faisable sans Frank. En attente de ses réponses : points 2.2.19 (recette A10.4e), 2.2.21 (A10.6d et A10.6f, son dessin du fin de course), 2.2.22 (A10.6e) ; suite de C6 (paquet `transistor` générique) suspendue la nuit, dossier `imports/` épuisé. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-22.bloque`. Pour relancer : répondre à l'un de ces points, ou autoriser la suite de C6.
   - ⏳ **Nuit du 22/12, arrêtée de nouveau le 23/12 au soir, après v2026.11.5.500** : les saisies de Frank du 23/12 sont toutes traitées (lots v492 à v500) ; plus aucun lot faisable sans lui. En attente : 2.2.19 (A10.4e), 2.2.21 (A10.6d, A10.6f), 2.2.29 (A10.6b : `fin-de-course-3d.projix` encore modifié chez Frank, non enregistré), A10.6e [A], fusion de `main` (choix du fin de course, ci-dessous), C6 suspendu la nuit ; K35 et A5.8 attendent son essai. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-22.bloque`. Relance de 22 h 27 : recette inchangée depuis 20 h 23, rien sur `origin/mecatronique`, `main` sans neuf depuis v2026.12.3.380 (déjà vu) ; même raison, fichier réécrit. Relances du 24/12 à 0 h 28, 2 h 29, 4 h 31, 6 h 31, 8 h 34, 10 h 35, 12 h 36, 14 h 37, 16 h 39, 18 h 40, 20 h 40 et 22 h 42, puis du 25/12 à 0 h 45, 2 h 45, 4 h 46, 6 h 47 et 8 h 50 : toujours rien de neuf (recette, `origin/mecatronique`, `main`) ; même raison, fichier réécrit (depuis 8 h 50 : `Kablix.2026-12-24.bloque`, nom attendu par le lanceur).
   - ⏳ **Nuit du 25/12, arrêtée le 26/12 après v2026.11.5.517** : série C6 finie (plus aucun type du catalogue sans paquet), recette inchangée depuis v2026.11.5.503, rien sur `origin/mecatronique`, `components/imports/` de Kompix Editor épuisé. En attente de Frank : composant suivant de C6 et point 429, plus 2.2.21, 2.2.29, A10.6e [A], fusion de `main`. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-24.bloque`. Relances du 26/12 (3 h 17, 5 h 19, 7 h 21, 9 h 24, 11 h 26, 13 h 30, 15 h 30, 17 h 33, 19 h 35, 21 h 37 et 23 h 39), puis du 27/12 (1 h 41, 3 h 43, 5 h 46, 7 h 48, 9 h 50, 11 h 52, 13 h 55, 15 h 57, 17 h 59 et 20 h 02) : toujours rien de neuf (recette du 25/12 15 h 08, `origin/mecatronique`, `main` à v2026.12.3.380, Kompix Editor à v2026.10.0.153) ; même raison, fichier réécrit. Relance du 27/12 vers 21 h : seule saisie neuve, la décision de Frank sur la fusion (point suivant : pas de fusion avant validation de toute la recette) ; elle retire la fusion des lots possibles, rien d'autre de faisable ; fichier réécrit. Relances du 28/12 à 0 h 01, 2 h 03, 4 h 05 et 6 h 07 : toujours rien de neuf (recette, `origin/mecatronique`, `main`, Kompix Editor) ; même raison, fichier réécrit.
   - ⏳ **Travail continu arrêté le 30/12/2026 vers 5 h 15, après v2026.11.5.527 et v2026.10.0.177 (Kompix Editor)** : plus aucun lot faisable sans Frank. Points P28 et P29 livrés, sauf P29.6 (ménage des fichiers de Frank, à faire de jour avec lui), P28.11 (recette C.6), P28.16d (a) (recette K51.9), le remplacement de `grove-uno.kompix` (recette K46) et P28.18 (à la fin, selon Frank). Attendent aussi : les 9 échecs de `npm test` (K36.11), les liens d'aide (A13.4), son dessin du fin de course (point 2.2.21), le composant suivant de C6 et le point 429 (série C6 finie, autorisation échue le 28/12). Fusion de `main` : pas avant la validation de toute la recette. Aucune saisie neuve dans la recette, rien de neuf sur `origin/mecatronique`. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-27.bloque`. Pour relancer : répondre à l'une de ces lignes de la recette, ou ajouter un point neuf en tête de ce fichier.
   - ⏳ **Fusion de `main` dans `mecatronique`** (règle du 22/11, en retard depuis la publication 2026.12.0) : essai à blanc du 23/12 (relance de l'après-midi), 62 enregistrements de `main` à reprendre, **27 conflits**, dont un fin de course né des deux côtés (`main` v2026.12.3.379-380 : `fin-de-course.kompix` de bibliothèque, dessin dans `Composants2D.svg`, `verify-fin-de-course` ; branche : D7c) avec tests `testkablix/…/fin-de-course-*` en double, plus `editor.mts`, `sim.mts`, `model.mts`, `catalog.mts`, `kompixLibrary.ts`, `CLAUDE.md`, `todo.md`, `package.json`. Fusion annulée, rien d'enregistré. **Décisions de Frank (27/12/2026)** : (a) **PAS DE FUSION tant qu'il n'a pas validé TOUTE la recette** : aucun lot ne la lance, même si plus rien d'autre n'est faisable ; (b) le moment venu, garder le fin de course de **`main`** (son dessin, groupe « FinDeCourse » de `Composants2D.svg`, pattes NO, COM, NC).
   - ℹ️ Lots enchaînés la nuit par le lanceur `C:\Users\Frank\.claude\nuit\nuit.mjs` (v324). **Règle de Frank (21/11)** : travail de 19 h à 9 h ; PC utilisé → nouvel essai une heure plus tard ; on enchaîne les lots **tant que le plafond hebdo fixé pour la nuit n'est pas atteint** — un point qui attend Frank se note ⏳ et on prend le lot faisable suivant, on ne s'arrête que si plus rien n'est faisable.
   - ℹ️ Nuit du 20/11 perdue : `claude` global (npm) en 2.1.117, refusé par l'API pour Opus 5.5 ; mis à jour en 2.1.330 le 21/11. Un lot en erreur est désormais relancé une fois avant de bloquer la nuit.
   - ℹ️ **Numéros (22/11)** : `main` fusionné dans `mecatronique` ; les lots de la branche, nés en `2026.11.4.325` à `.333` (doublons de `main` en 325-327), sont renumérotés `2026.11.5.328` à `.336` (les messages des enregistrements gardent l'ancien numéro). **Règle** : le `buildNumber` d'un lot = le plus grand des deux branches (`git show main:package.json`) + 1 ; fusionner `main` dans `mecatronique` après chaque publication.
5. ✅ **Recette de test** (Frank, 24/11 ; ordre du 28/11 : D9s, puis la recette, puis la fin des composants) : [Recette mécatronique.md](Recette%20mécatronique.md) écrite (v384), Kablix ET Kompix Editor, une case Résultat par étape. ⏳ Recette à dérouler (voir le fichier lui-même) ; ses ❌/❓ deviennent les lots suivants.

## Kompix Editor

4. ✅ Liaisons cachées avec leurs pièces, case dans la liste pour les montrer ou les cacher ; visibles par défaut avec une pièce visible (v2026.10.0.77). Recette K4.9 à K4.14.

### Priorité de nuit (Frank, 07/12/2026) — recette puis assemblage, AVANT les composants importés

Ordre de Frank : « mets devant de fixer ce qui pose problème sur la recette mécatronique. L'urgence, c'est de pouvoir assembler des éléments prédessinés : une bibliothèque de composants assemblables avec des contraintes sur les liaisons ou sur les arêtes. » Plan commun : `C:/Users/Frank/.claude/nuit/plan-assemblage.md`. Consignes : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.10.md` à `.14.md`, puis la série `.50` (composants importés) reprend.

2. ✅ Recette B1.7 : châssis `chassis-2-roues` avec repères justes, 18 axes sur ses vrais trous et ses arêtes, moteur et roue posés à 0,05 mm près — fait en v2026.10.0.84 (Kompix Editor), ✅ rien à recopier : Kablix lit les paquets directement dans `kompix_editor\components\meca\` (constat du 14/12) ; ⏳ démonstrateur `robot-deux-roues` à revoir avec les équerres, attend la décision de Frank sur `_exemples-meca.mjs` (point 6 de v454), recette D2.1.
3. ✅ Bibliothèque de composants assemblables : panneau dans l'éditeur, insertion par glisser ou double-clic, pièce qui référence son paquet avec ses axes nommés — fait en v2026.10.0.85 (Kompix Editor) ; ✅ recette K reportée (K12), ✅ recopie Kablix du champ `kompix` (passage ensemble → système simulable, v2026.11.5.455), ⏳ export STL des composants.
5. ✅ Cartes Arduino Uno, Mega et Pico en 3D : cartes sommaires, retouche par Frank en attente, recette B7 (aucun modèle de licence libre utilisable) ; axes `fixation-N`, `usb` et `dessous`, insérables depuis le groupe « Cartes » de la bibliothèque — fait en v2026.10.0.87 (Kompix Editor) ; ⏳ recette B à reporter, ✅ recopie Kablix (carte du schéma → paquet 3D, v2026.11.5.456).
7. ⏳ Recette B1.9 (hall à refaire) : « on verra plus tard pour les allures » (Frank).
8. ℹ️ Recette A5.3, A7.2, A7.3, A8.1 (Kablix) : déjà traités (v2026.11.5.440 et .445) ; `bras-servo-aimant` et `robot-step` à régénérer après abandon de ses copies, puis recette A5.3, A7.2, A7.3, A8.1.

### Servo aligné sur la feuille Kablix — livré en v2026.10.0.70 (recette mécatronique A5.1, Frank 04/12/2026) : à recopier dans Kablix

À recopier À L'IDENTIQUE par la session Kablix (branche `mecatronique`, lot suivant ; le banc de dérive compare `cinematique.mts` à `kinematics.ts`) :

8. ✅ (recopie faite en v2026.11.5.444, constaté la nuit du 22/12 ; régénération de `bras-servo-aimant` : point 2.2.7 de la priorité du 17/12) Côté Kablix (lot de recopie, pas fait ici) : `src/webview/mecanique/cinematique.mts`, `socle.mts`, `modele3d.mts`, palonnier de `vue3d.mts`, démonstrateurs `bras-servo-aimant` et `radar-ultrason` (pose des pièces fixées au bout du palonnier, désormais vers +Y au repos), bancs ; plus la pièce `hall:` absente du montage d'exemple.

### Priorité de nuit (Frank, 06/12/2026) — modèles importés, APRÈS la priorité du 07/12 ci-dessus

Plan commun : `C:/Users/Frank/.claude/nuit/plan-imports.md`. Consignes déposées dans `C:/Users/Frank/.claude/nuit/a-lancer/` (`kompix_editor.1.md` à `.4.md`, puis `.50.md` répétable). Règle de Frank : « on ne fait que les composants du dossier import à l'exclusion de ceux qui sont dans le dossier 0-Réserve » — suite C6 (`npn`/`pnp`) suspendue. Frank va ajouter dans `components/imports/` des composants dessinés par lui : chaque lot composant relit le dossier.

1. ✅ STEP découpé par solide, couleurs gardées (« oui on garde les couleurs », point 8 du lot v2026.10.0.79) : fait en v2026.10.0.80, découpe par couleur (variante choisie, recette K6.18).
5. ⏳ Composants du dossier `imports/` (hors `0-Réserve`), en cours, un par lot, volume réel importé à la place du volume dessiné :
   9. ℹ️ `led-strip` — sauté au lot v2026.10.0.97 (`led-strip.kompix` modifié chez Frank, point 29). Dépassé (constat de la nuit du 22/12) : le volume a été refait en v2026.10.0.113 (ruban continu en spirale calculé, recette B2.4) ; le STEP du dossier (`1376 NeoPixel Strip.step`) est un ruban droit, inutilisable pour la spirale. Plus rien à importer hors `0-Réserve`.
   10. ✅ `7seg` — paquet `2026.12.0`, lot v2026.10.0.97 (Kompix Editor) : 1 chiffre réel « Display 7 segmentos » (FreeCAD-library, altenife, CC-BY 3.0), broches recalées au pas de 2,54. ⏳ 2 et 4 chiffres : volume calculé gardé (le fichier Adafruit 1,2″ du dossier ne correspond pas).
   11. ✅ `lcd` — paquet `2026.12.0`, lot v2026.10.0.98 (Kompix Editor) : 16 × 2 réel « WC1602A » (bibliothèque 3D KiCad, CC-BY-SA 4.0, maillage dérivé sous la même licence), 20 × 4 réel « lcd-4x20-backlight » (FreeCAD-library, Juan González-Gómez, CC-BY 3.0), retournés nord-sud ; broches et module PCF8574 calculés. ⏳ Orientation (miroir) : recette B2.16.
   12. ✅ `led-bar` — paquet `2026.12.0`, lot v2026.10.0.99 (Kompix Editor) : barre réelle « bargraph » (FreeCAD-library, DiegoLale / Lalebots, CC-BY 3.0), quart de tour, broches et segments à 0,00 mm. ⏳ Couleurs du fichier (côtés blancs) : recette B2.16.
   13. ✅ `oled-ssd1306` — paquet `2026.12.0`, lot v2026.10.0.100 (Kompix Editor) : module réel « Adafruit_SSD1306 » (bibliothèque 3D KiCad, CC-BY-SA 4.0, maillage dérivé sous la même licence), déplacé pour que ses 8 trous tombent sur les pastilles (0,00 mm), broches calculées. ⏳ Carte de 35,05 mm de large au lieu de 48,26 (cadre du dessin) : recette B2.16.
   14. ✅ `ili9341` — paquet `2026.12.0`, lot v2026.10.0.101 (Kompix Editor) : module rouge 2,4″ réel « 2-4_tft_spi_240x320 » (FreeCAD-library, CC-BY 3.0), retourné et colorié par le script, 9 broches du modèle à 0,00 mm, tactile et entretoises en connecteur décor. ⏳ Carte 43 de large décalée de 6,36 vers l'est (dépasse le cadre du dessin) : recette B2.16.
   15. ✅ `dht11` — paquet `2026.12.0`, lot v2026.10.0.102 (Kompix Editor) : capteur réel « Aosong_DHT11_5.5x12.0_P2.54mm » (bibliothèque 3D KiCad, CC-BY-SA 4.0, maillage dérivé sous la même licence), couché face ajourée vers le haut, 4 broches à 0,00 mm des pastilles en X. ⏳ Boîtier 15,5 de long au lieu de 14,7 dessiné (dépasse de 0,8 au nord) : recette B2.16.
   16. ✅ `photoresistor` → `ldr` — paquet `2026.12.1`, lot v2026.10.0.103 (Kompix Editor) : LDR réelle « Photoresistor » (FreeCAD-library, joseluis / Printbot, CC-BY 3.0), soulevée de 5 mm sur ses pattes réelles (décor), rallonges calculées jusqu'aux broches (jonction 0,00 mm). ⏳ Corps soulevé au lieu de posé au sol, rallonges calculées : recette B2.16.
   17. ✅ `relais` : Frank veut les deux (15/12), SANYOU SRD en plus de l'OMRON G5V — point 4 de la « Priorité de nuit (Frank, 15/12/2026) », fait en v2026.10.0.121 (Kompix Editor), recette K21.

### Priorité de nuit (Frank, 04/12/2026) — terminée

Consigne : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.4.md` (import de maillage fait en v2026.10.0.65 ; ordre des couleurs, ligne Simulation, note d'éclaté en v2026.10.0.66 ; cible de contrainte, sauvegarde de secours, deux onglets en v2026.10.0.67 ; billes d'axe en v2026.10.0.68 ; partie C en v2026.10.0.69). Priorité de nuit terminée.

1. ✅ Retours de la recette [Recette mécatronique.md](Recette%20mécatronique.md) (partie K) : tous les ❌ corrigés (v2026.10.0.65 à .67), étapes incomprises réécrites et association `.kompix` dans l'Explorateur Windows (v2026.10.0.69). Les ⬜ marqués « Corrigé » ou « réécrite » sont dans la recette (partie K).

### Suite

Ordre de la feuille de route ([roadmap.md](../Kablix/kompix_editor/roadmap.md), « Ordre proposé »). Kablix n'est pas touché tant que Frank ne l'a pas demandé.

1. ⏳ Araignée et patte converties : restent Béta, tranché par Frank (recette K10.4). Rotation en miroir confirmée (recette § K3.7 ✅).
4. ⏳ Ruban de LED converti (`components/led-strip.kompix`) : reste Béta, tranché par Frank (recette K10.5).
5. 🔧 C6 — Conversion du reste en 3D. Anneau de LED fait (C6a, v2026.10.0.23), matrice NeoPixel faite (C6b, v2026.10.0.24), afficheur 7 segments fait (C6c, v2026.10.0.25), afficheur LCD texte fait (C6d, v2026.10.0.26), barre de 10 LED faite (C6e, v2026.10.0.27), écran OLED SSD1306 fait (C6f, v2026.10.0.28), écran TFT ILI9341 fait (C6g, v2026.10.0.29), LED NeoPixel seule faite (C6h, v2026.10.0.30), capteurs DHT22 et DHT11 faits (C6i, v2026.10.0.31), détecteur de mouvement PIR fait (C6j, v2026.10.0.32), capteur de flamme fait (C6k, v2026.10.0.33), capteur de gaz fait (C6l, v2026.10.0.34), capteur de son fait (C6m, v2026.10.0.35), capteur de lumière fait (C6n, v2026.10.0.36 : famille `ao-do-sensor` complète), capteur de température NTC fait (C6o, v2026.10.0.37), capteur de pouls fait (C6p, v2026.10.0.38), capteur d'inclinaison fait (C6q, v2026.10.0.39), relais OMRON G5V fait (C6r, v2026.10.0.40), pilote PWM PCA9685 fait (C6s, v2026.10.0.41), clavier matriciel fait (C6t, v2026.10.0.42), LED 5 mm faite (C6u, v2026.10.0.43 : premier composant nu), résistance faite (C6v, v2026.10.0.44), boutons-poussoirs 12 mm et 6 mm faits (C6w, v2026.10.0.45), potentiomètre rotatif fait (C6x, v2026.10.0.46), potentiomètre ajustable fait (C6y, v2026.10.0.47), potentiomètre à glissière fait (C6z, v2026.10.0.48), buzzer fait (C6aa, v2026.10.0.49), LED RVB faite (C6ab, v2026.10.0.50), interrupteur à glissière fait (C6ac, v2026.10.0.51), interrupteurs DIP ×8 faits (C6ad, v2026.10.0.52), joystick analogique fait (C6ae, v2026.10.0.53), ventilateur fait (C6af, v2026.10.0.54), diode faite (C6ag, v2026.10.0.55), photodiode faite (C6ah, v2026.10.0.56), phototransistor fait (C6ai, v2026.10.0.57), photorésistance faite (C6aj, v2026.10.0.58), thermistance CTN faite (C6ak, v2026.10.0.60), thermistance CTP faite (C6al, v2026.10.0.61 : composants nus à deux pattes simples finis), condensateur fait (C6am, v2026.10.0.62 : trois habillages film / tantale / chimique), transistor PN2222A fait (C6an, v2026.10.0.71 : boîtier TO-92 partagé, modèle `bjt`), transistor générique fait (C6ao, v2026.10.0.140 : TO-92 et TO-220, NPN, PNP, Darlington et MOSFET canal N, boîtier TO-220 partagé ; `npn` / `pnp` couverts), carte microSD faite (C6ap, v2026.10.0.141 : volume construit, modèle de simulation nommé `microsd`), batterie externe faite (C6aq, v2026.10.0.142 : volume construit, modèle de simulation nommé `powerbank`), carte Pico W faite (C6ar, v2026.10.0.143 : dérivée de `pico` dans `build-cartes.ts`), carte Pico 2 faite (C6as, v2026.10.0.144 : dérivée de `pico`, puce `rp2350`), carte Pico 2 W faite (C6at, v2026.10.0.145 : dérivée de `picow`, puce `rp2350` ; variantes de la Pico finies), carte Arduino Nano faite (C6au, v2026.10.0.146 : `arduino-nano` dans `build-cartes.ts` ; toutes les cartes microcontrôleur ont leur paquet), alimentation de laboratoire faite (C6av, v2026.10.0.147 : volume construit aux cotes du dessin, premier appareil de mesure), générateur BF fait (C6aw, v2026.10.0.148 : volume construit aux cotes du dessin, quatre boutons, signal laissé au moteur de Kablix), multimètre fait (C6ax, v2026.10.0.149 : volume construit aux cotes du dessin, écran et inter en décor, mesure laissée au moteur de Kablix), oscilloscope fait (C6ay, v2026.10.0.150 : volume construit aux cotes du dessin, écran et trois boutons en décor, trace laissée au moteur de Kablix), sonde logique faite (C6az, v2026.10.0.151 : pince à plat aux cotes du dessin, couleur fixe en 3D, capture laissée à l'analyseur de Kablix) ; Grove Shield pour Pico fait (C6ba, v2026.10.0.152 : carte à plat aux cotes du dessin, socle de la Pico, dix ports Grove, SPI, 126 pattes de Kablix, propriété `pwr`) ; platine d'essai faite (C6bb, v2026.10.0.153 : forme calculée selon `size`, mini / moyenne / grande, 170 / 396 / 834 trous de Kablix dans leur ordre, corps blanc percé, rainure, bandes des rails) ; reste : aucun type du catalogue de Kablix sans paquet (`uno`/`nano`/`mega` couverts par les cartes `arduino-*`, `npn`/`pnp` par `transistor`, `condo-p-1`/`condo-p-2` par `ctype`) ; suivant : à choisir par Frank ; le point 429 (références du transistor) attend Frank. **Autorisé jusqu'au 28/12/2026 8 h** (accord de Frank, 25/12/2026), en commençant par le `transistor` générique (D9ao). Ensuite, sauf nouvel accord, la suspension du 06/12 reprend : la nuit ne fait que les composants de `components/imports/` (priorité de nuit ci-dessus).
6. ⏳ B6 — STEP (OpenCascade WASM) : demandé par Frank (piste 11, D8). Conversion faite au lot D8a (v2026.10.0.21, [docs/step.md](../Kablix/kompix_editor/docs/step.md)) ; téléchargement du WASM à la demande et commande d'import faits au lot D8b (v2026.10.0.22) ; démonstrateur côté Kablix = D8c (point 57).
7. ⏳ Maillages : textures perdues (couleur de base des matériaux seulement) ; .gltf à fichiers séparés refusé (utiliser .glb), et `.gltf` hors du sélecteur d'import (seul le `.glb` y est revenu en v2026.10.0.81) ; ✅ v2026.10.0.176 collision par la vraie forme (la boîte ne sert que tant que le maillage n'est pas lu). Le reste est toujours vrai après le passage au GLB.
8. ⏳ Maillages : pas encore de suppression de pièce dans l'éditeur ; un import annulé APRÈS un enregistrement laisse son fichier dans le paquet (inutilisé, sans effet) ; la sauvegarde de secours d'un `.model3d.json` n'emporte pas ses maillages non enregistrés.
9. ⏳ Vue Kablix : les pièces maillées n'y paraissent pas (iso3d ne sait que les plaques) ; à traiter côté Kablix, sur demande de Frank.
10. ⏳ Contraintes durables (solveur qui les retient et les rejoue) : pas prévu, les contraintes restent des gestes ponctuels ; à rouvrir si Frank le demande. Voir aussi le solveur cinématique du montage (v2026.10.0.15, [docs/cinematique.md](../Kablix/kompix_editor/docs/cinematique.md)).
11. ⏳ Vue Kablix : iso3d ne tourne pas les pièces (`rot`) ; à traiter côté Kablix, sur demande de Frank.
12. ⏳ Visionneuse : image plaquée (`img`, photo d'une carte) et profils seuls (`profils.mts`) pas encore affichés.
13. ⏳ Traductions EN/ES/ZH de la visionneuse : avant publication (base anglaise et FR faits).
14. ⏳ Étape 1.2 — Kablix utilise `kompix-core` : sur demande de Frank seulement (voir [docs/inventaire-imports.md](../Kablix/kompix_editor/docs/inventaire-imports.md)).
15. ⏳ Défaut des paquets `ds18b20` / `ds18b20-etanche` (`pinRoles` vers des pattes inexistantes) : à corriger dans Kablix, sur demande de Frank.
16. ⏳ Araignée et patte : propriétés et simulation restent celles de Kablix (C1/C3) ; leur dessin 2D est une capture figée du rendu Kablix.
17. ⏳ Hôte de l'éditeur (historique, enregistrement, relecture) testé hors VS Code (`PoseDocument`) ; le passage par VS Code lui-même se vérifie dans la recette (partie K).
18. ⏳ C1 côté Kablix : son inspecteur et son créateur de composants ne lisent pas encore les propriétés typées (`type`, `choices`, `showIf`) ; à faire dans Kablix, sur demande de Frank.
19. ⏳ C2 côté Kablix : son chargeur de paquets ne lance pas encore `shape.mjs` et ne garde pas l'ancre en place ; à faire dans Kablix, sur demande de Frank.
20. ⏳ Bac à sable du script de forme : `node:vm` arrête un script maladroit (boucle, `eval`, `require`), pas un paquet hostile. À durcir (fil d'exécution séparé) avant d'ouvrir des paquets de tiers.
21. ⏳ C3 côté Kablix : ses moteurs gardent leurs propres décodeurs (`ws2812.mts`, `spi-led-strip.mts`) et leurs branchements écrits en dur (`neopixelBindings`, `spiStripBindings`) ; les remplacer par `kompix-core` (`led-chain`, `resolveSim`) se fait dans Kablix, sur demande de Frank.
22. ⏳ C4 côté Kablix : ses éléments (ruban, anneau, matrice) peignent leurs LED eux-mêmes ; un paquet `.kompix` à LED (`.pixel`, pièce `pixel`) s'allumera dans Kablix quand son chargeur appellera `pixelStyle`, sur demande de Frank.
23. ⏳ C5 côté Kablix : copier `led-strip.kompix` dans `kablix_components/`, lancer les `testkablix` ruban (uno/pico/pico2 × WS2812/APA102/WS2801) avant et après, puis retirer `<kablix-led-strip>` ; dépend des points 18, 19, 21, 22. Sur demande de Frank.
24. ⏳ Recette [Recette mécatronique.md](Recette%20mécatronique.md) (partie K) ; elle regroupe aussi les points 1 à 4. Retours de Frank (04/12/2026) traités : import de maillage corrigé (v2026.10.0.65), section 6 ; § K3.8, 7.1, 7.7, 7.8 corrigés (v2026.10.0.66) ; § K3.13, 3.14, 4.5, 4.6 corrigés (v2026.10.0.67) — § K3.13 avec l'extension installée, pas en F5 ; § K1.3, 7.10, 9.1, 9.2 réécrites (fichiers fournis dans `recette/`) et § K1.8 (association Windows) ajoutée (v2026.10.0.69).
25. ⏳ Paquet `.vsix` : README d'extension en anglais avant publication.
26. ✅ `kompix-editor.ico` sert d'icône aux `.kompix` associés dans l'Explorateur Windows, comme `.projix` dans Kablix (v2026.10.0.69, sur accord de l'utilisateur seulement) ; recette K1.8.
27. ⏳ D1 : commande « exporter le montage vers un .projix » dans l'éditeur, sur demande de Frank (le module `system.ts` est prêt).
28. ⏳ D1 : `systemFromAssembly(model, assembly)` (ensemble `model3d.json` → pièces `kompix` posées) existe dans `kompix-core/src/insert.ts`, mais aucune commande ne l'appelle et les plaques dessinées y sont ignorées ; sort des plaques en attente de la décision de Frank, recette D2.2.
29. ⏳ `components/led-strip.kompix` modifié hors lot (10 → 12 LED par défaut) fait échouer le test `led-strip.kompix : v2 valide…` (attend 10) ; garder la modification et corriger le test, ou revenir à 10 : en attente de la décision de Frank, recette B2.4.
30. ⏳ D2 : animer les liaisons du montage dans la visionneuse (curseurs par variable, roulage), sur demande de Frank (le module `kinematics.ts` est prêt).
32. ⏳ D5 : `checkRoles` (contrôles sur tout le montage : doublons, type de `source`) pas encore affiché : il attend l'éditeur du document système (point 27) ; l'inspecteur n'affiche que `parseRole`.
34. ⏳ D5 : chaînes de l'inspecteur (« Role: {0} of {1} »…) en EN/ES/ZH avant publication (base anglaise et FR faits).
35. ⏳ Sept composants Béta de `components/meca/` et leurs dimensions (choisies sans Frank, d'après les pièces du commerce : voir [docs/bibliotheque.md](../Kablix/kompix_editor/docs/bibliotheque.md)) : validation en attente, recette B1.10.
37. ⏳ D3 : `roue` et `engrenage` sont des formes calculées : pas de volume dans Kablix avant le point 19.
38. ⏳ D3 : aucune fiche d'aide (`help/fr.md`) dans les paquets méca ; le document système ne porte pas les propriétés d'une pièce (diamètre de roue, nombre de dents) : rayon et dents se recopient à la main dans les liaisons.
39. ⏳ D3 : libellés et descriptions des paquets méca en ES/ZH avant publication (EN et FR faits).
40. ⏳ Convention de trait laser (rouge `#ff0000`, 0,1 mm, sans remplissage ; couleur 1 en DXF) : validation en attente selon la découpeuse et le logiciel de Frank, recette B3.7. Largeur du trait de coupe : décision de Frank du 21/12 (demandée à l'export, 0,1 mm par défaut), lot Kompix Editor déposé le 22/12 (priorité du 17/12, point 2.2.9).
41. ⏳ D4 : recette B3 — export laser d'une pièce et d'une planche (SVG puis DXF, ouverts dans Inkscape/LightBurn à la bonne taille), export STL d'une pièce et de l'ensemble (ouverts dans Bambu Studio), import d'un `.scad` (avec et sans OpenSCAD trouvé).
42. ⏳ D4 : ~~pièces maillées absentes du STL de l'ensemble~~ (fait en v2026.10.0.81) ; ~~le `.scad` source n'est pas gardé dans le paquet~~ (gardé sous `sources/` depuis v2026.10.0.82, sans ses `include`) ; la pièce à exporter se choisit dans une liste, pas par la sélection de la visionneuse.
43. ⏳ D4 : chaînes des commandes de fabrication en ES/ZH avant publication (base anglaise et FR faites).
44. ✅ (fait en v2026.11.5.346, constaté la nuit du 22/12) D6b′ : la session Kablix recopie `kinematics.ts` dans `src/webview/mecanique/cinematique.mts` (imports exceptés), rejoue `verify:cinematique` et `verify:volumes` (rotation sur place du robot deux roues à recaler sur la voie de 147 mm) et coche D6b′ dans le `todo.md` de Kablix-mecatronique.
45. ⏳ Deux paquets Béta `hcsr04` et `hall` de `components/meca/` et leurs dimensions (HC-SR04 : carte 45 × 20 × 1,6, transducteurs Ø 16 × 12 à entraxe 26 ; Hall : TO-92 aplati 4,5 × 3,5 × 1,6), choisies sans Frank : validation en attente, recette B1.10.
46. ⏳ Nom du rôle `ultrason` et convention du faisceau (axe nommé `faisceau`, point = départ du rayon, rayon dans le sens POSITIF de `dir`, `hcsr04` sans `faisceau` = capteur inerte) : confirmation en attente, recette D2.3.
47. ✅ (fait en v2026.11.5.352, constaté la nuit du 22/12) D7b : la session Kablix recopie le rôle `ultrason` dans `src/systeme.ts` (table `ROLES`, contrôle `role-type`), écrit le lancer de rayon (`capteurs.mts` : axe `faisceau` → premier obstacle → distance en cm au moteur ultrason de `sim.mts`) et coche D7b dans le `todo.md` de Kablix-mecatronique.
48. ⏳ D7b : `sim.model` `hcsr04` et `hall` nouveaux dans kompix-core (pattes de rôle), ✅ reportés dans `docs/systeme_specification.md` de Kablix (paragraphe D7, constaté la nuit du 22/12) ; le brochage réglable du Hall (`vplus`/`gnd`/`s`) n'est pas suivi par `resolveSim` (pattes par défaut V+, GND, S).
49. ⏳ D7b : libellés et descriptions des paquets `hcsr04` et `hall` en ES/ZH avant publication (EN et FR faits).
50. ⏳ Règles de conversion STEP de D8a, prises sans Frank ([docs/step.md](../Kablix/kompix_editor/docs/step.md)) : confirmation en attente, recette D2.4 — une pièce par nœud porteur, rôle sur un sous-assemblage = sous-arborescence fusionnée, maillage à rôle dans un nœud sans rôle = sa propre pièce (ajout : OCCT aplatit les sous-assemblages), id dérivé du nom, pose nulle en coordonnées globales, `recentrer` = centre de la boîte, couleur dans `extra.couleur`.
52. ⏳ `package-lock.json` : lignes `occt-import-js` (devDependency de kompix-core, +10 lignes) à enregistrer avec les modifications de Frank (lock déjà modifié hors lot, non enregistré).
53. ✅ (fait en v2026.11.5.354, constaté la nuit du 22/12) D8a : la session Kablix reporte les règles de conversion dans `docs/systeme_specification.md` de Kablix et écrit la consigne de D8b (D8c ensuite côté Kablix).
54. ⏳ Choix de D8b pris sans Frank (confirmation en attente, recette D2.5) — jsDelivr puis unpkg, empreintes en dur, cache `globalStorage/occt/0.0.23/` (colle rangée en `.cjs`), accord modal avant le téléchargement, `.projix` cible existant seulement, modale « Remplacer » si un montage existe (même illisible), pose sans `recentrer`, problèmes dans le canal de sortie « Kompix », pas de repli sur unpkg quand l'empreinte de jsDelivr est fausse.
55. ⏳ Essai de « Importer un assemblage STEP… » (palette et clic droit sur un `.step`, premier usage avec téléchargement, refus, hors ligne, projet avec montage existant, puis ouverture du `.projix` dans Kablix) : recette B4.
56. ⏳ D8b : chaînes de la commande d'import STEP en ES/ZH avant publication (base anglaise et FR faites).
57. ✅ (fait en v2026.11.5.355, constaté la nuit du 22/12) D8b : la session Kablix relit le lot, reporte le téléchargement et la commande dans `docs/systeme_specification.md` de Kablix, puis fait D8c (démonstrateur et banc d'un projet issu d'un STEP dans la vue 3D).
58. ⏳ Anneau de LED converti (`components/led-ring.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes, choisies sans lui (couronne Ø 68 / Ø 52 × 1,6, LED 5050 sur Ø 60, pastilles 2 × 2,5 au dos, au sud) : recette B2.16.
59. ⏳ Nombre de LED de l'anneau réglable (12, 16, 24… comme les anneaux du commerce) : en attente de la décision de Frank, recette D2.6. Kablix n'en expose pas : le paquet garde 16 LED fixes. Si oui, l'anneau passe en forme calculée (`shape.mjs`).
60. ⏳ C6a côté Kablix : remplacer `<kablix-led-ring>` par `led-ring.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
61. ⏳ C6a : libellé et description du paquet `led-ring` en ES/ZH avant publication (EN et FR faits).
62. ⏳ Matrice NeoPixel convertie (`components/neopixel-matrix.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes, choisies sans lui (carte 65 × 65 × 1,6, LED 5050 au pas de 8, pastilles 2 × 2,5 au dos, bord sud) : recette B2.16.
63. ⏳ Taille de la matrice réglable (lignes, colonnes) et câblage en serpentin : en attente de la décision de Frank, recette D2.7. Kablix n'en expose pas : le paquet garde 8 × 8 fixes, ligne par ligne comme `sim.mts`. La fiche d'aide de Kablix parle pourtant de « serpentin selon le câblage » (écart de la fiche, copiée telle quelle).
64. ⏳ C6b côté Kablix : remplacer `<kablix-neopixel-matrix>` par `neopixel-matrix.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
65. ⏳ C6b : libellé et description du paquet `neopixel-matrix` en ES/ZH avant publication (EN et FR faits).
66. ⏳ Afficheur 7 segments converti (`components/7seg.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes, choisies sans lui (0,56″ : boîtier 12,6 par chiffre × 19 × 7,6, segments en relief de 0,2, broches 0,5 × 0,5 × 6 en deux rangées à ± 7,62 au pas de 2,54) : recette B2.16.
67. ⏳ Nombre de chiffres quelconque (3, 6, 8…) : en attente de la décision de Frank, recette D2.8. Kablix n'a que 1, 2 et 4 (`VARIANTS`) ; le paquet suit, toute autre valeur → 1 chiffre.
68. ⏳ Essai des segments dans l'éditeur (allumer A…G, DP comme l'essai des LED) : en attente de la décision de Frank, recette D2.9. Pas fait : les segments ne sont pas des `pixel`.
69. ⏳ C6c côté Kablix : remplacer `<kablix-7segment>` par `7seg.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
70. ⏳ C6c : libellé, description, propriétés et choix du paquet `7seg` en ES/ZH avant publication (EN et FR faits).
71. ⏳ Afficheur LCD texte converti (`components/lcd.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (carte 80 × 36 ou 98 × 60 × 1,6, trous Ø 3,2 à 2,5 des bords, cadre 71 × 24 × 7 ou 97 × 40 × 9,5, vitre 64,5 × 16 ou 76 × 25,2, broches 0,64 × 0,64 × 6 au pas de 2,54, module PCF8574 42 × 19 × 1,6 au dos) ; broches parallèles au bord SUD comme le dessin de Kablix, alors que la consigne les voulait au bord haut (modules du commerce) : en attente de la décision de Frank, recette D2.10.
72. ⏳ Texte affiché dans le volume 3D du LCD (rien aujourd'hui : la vitre est unie ; le dessin 2D garde la zone de caractères pour l'hôte) : en attente de la décision de Frank, recette D2.11.
73. ⏳ C6d côté Kablix : remplacer `<kablix-lcd1602>` par `lcd.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (le format n'a pas de propriété dérivée : `cols`/`rows` viennent du modèle nommé `lcd`, pas des `attrs`).
74. ⏳ C6d : libellé, description, propriétés et choix du paquet `lcd` en ES/ZH avant publication (EN et FR faits).
75. ⏳ Barre de 10 LED convertie (`components/led-bar.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (DIP-20 type KYX-B10BGYR : boîtier 10,1 × 25,4 × 7,9, segments 6,8 × 1,8 en relief de 0,2 au pas de 2,54, broches 0,5 × 0,5 × 6 en deux rangées à ± 3,81, anodes à l'ouest) ; repli d'une couleur inconnue sur `GYR` (défaut du catalogue) et couleurs unies prises en CSS (`green` = `#008000`, sombre) : recette B2.16.
76. ⏳ Palette `BCYR` présente dans `<kablix-led-bar-graph>` mais absente du catalogue de Kablix ; le paquet suit le catalogue (le modèle nommé `led-bar` la connaît). L'ajouter aux choix : en attente de la décision de Frank, recette D2.12.
77. ⏳ C6e côté Kablix : remplacer `<kablix-led-bar-graph>` par `led-bar.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
78. ⏳ C6e : libellé, description, propriété et choix du paquet `led-bar` en ES/ZH avant publication (EN et FR faits).
79. ⏳ Écran OLED converti (`components/oled-ssd1306.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin : carte 48,26 × 35,56 × 1,6 = cadre 190 × 140, alors que le contour dessiné ferait 43,9 × 32,4 ; coins arrondis de 3,81 ; dalle 31,202 × 17,461 × 1,5 ; broches 0,64 × 0,64 × 6). Un module 0,96″ du commerce est plus petit (≈ 27 × 27) : recette B2.16.
80. ⏳ Image de l'écran dans le volume 3D de l'OLED (rien aujourd'hui : dalle noire unie ; le dessin 2D garde le rectangle de l'écran pour l'hôte) : en attente de la décision de Frank, recette D2.11.
81. ⏳ C6f côté Kablix : remplacer `<kablix-ssd1306>` par `oled-ssd1306.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
82. ⏳ C6f : libellé, description, propriété et choix du paquet `oled-ssd1306` en ES/ZH avant publication (EN et FR faits).
83. ⏳ Écran TFT converti (`components/ili9341.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin : carte 49,4 × 77,6 × 1,6 au contour de `path9`, 4 trous Ø 3,58 ; dalle 43,3 × 61,9 × 2 ; broches 0,64 × 0,64 × 6). Un module 2,8″ du commerce mesure ≈ 50 × 86 (proche).
84. ⏳ Image de l'écran dans le volume 3D du TFT (rien aujourd'hui : dalle noire unie ; le dessin 2D garde `rect60` pour l'hôte) : en attente de la décision de Frank, recette D2.11.
85. ⏳ C6g côté Kablix : remplacer `<kablix-ili9341>` par `ili9341.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
86. ⏳ C6g : libellé et description du paquet `ili9341` en ES/ZH avant publication (EN et FR faits).
87. ⏳ LED NeoPixel seule convertie (`components/neopixel.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (LED 5050 nue à l'échelle propre du dessin, 3,7795 px/mm : boîtier blanc 5 × 5 × 1,6 sous `rect14` ; 4 pattes 0,9 de long, 0,3 d'épaisseur, au ras du dessous, réduites à leur partie hors du boîtier, 0,333 à l'ouest et 0,317 à l'est, au lieu de 0,35, pour ne pas heurter le boîtier ; pas de carte).
88. ⏳ Forme marquée `pixel` dans le dessin de la NeoPixel — les quatre cercles R, V, B, halo (`ellipse23` à `ellipse26`) regroupés en `<g class="pixel">`, et non le halo `ellipse26` seul (son `opacity="0"` serait resté avec `pixelStyle`) : recette B2.16.
89. ⏳ NeoPixel : sur une plaque d'essai, on emploie plutôt un module (carte à LED 5050) ou une LED traversante de 5 mm (type PL9823) ; ni l'un ni l'autre n'est fait.
90. ⏳ C6h côté Kablix : remplacer `<kablix-neopixel>` par `neopixel.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
91. ⏳ C6h : libellé et description du paquet `neopixel` en ES/ZH avant publication (EN et FR faits).
92. ⏳ Capteurs DHT22 et DHT11 convertis (`components/dht22.kompix`, `components/dht11.kompix`, Béta tant que Frank ne l'a pas dit) et leurs cotes (recette B2.16), choisies sans lui (à l'échelle du dessin, couchés face avant vers le haut : DHT22 boîtier blanc 15 × 24,1 × 7,7, DHT11 bleu 12,1 × 14,7 × 5,5 ; broches 0,5 × 0,25 au ras du dessous, du bas du boîtier jusqu'à la pastille, 6,24 ou 5,09 de long) ; choix de deux paquets plutôt qu'un à propriété `model` (deux types au catalogue de Kablix).
93. ⏳ Rendu de la face ajourée des DHT — plaque `grille` de 0,1 posée sur la face avant, à la couleur du fond des ouvertures (`rect35` gris du DHT22, cases de `rect4672` en `#343434` pour le DHT11), sans trous réels : recette B2.16 (ouvertures réelles possibles à la place).
94. ⏳ C6i côté Kablix : remplacer `<kablix-dht22>` / `<kablix-dht11>` par `dht22.kompix` / `dht11.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseurs de simulation : deux plages par paquet, portées par `sim.ranges` du modèle `dht`, le format n'a qu'un `control`).
95. ⏳ C6i : libellés et descriptions des paquets `dht22` et `dht11` en ES/ZH avant publication (EN et FR faits) ; fiche d'aide EN du DHT22 copiée de Kablix avec l'ancien nom de patte `SDA` (à corriger dans Kablix, puis paquet refait).
96. ⏳ Détecteur de mouvement PIR converti (`components/pir.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin : carte bleue 24 × 19,66 × 1,6 au contour de `path31` et non au carré `rect31` comme le proposait la consigne ; socle `rect31` 17,33 × 17,33 × 1 ; dôme en demi-sphère Ø 16,41 approchée par 6 disques `dome-1`…`dome-6` au lieu d'une pièce `dome` unique, le format n'extrudant que des contours plans ; broches 0,64 × 0,64 couchées sous la carte, 7,4 de long). Le module réel HC-SR501 mesure 32 × 24 : le dessin est plus petit.
97. ⏳ Potentiomètres (sensibilité, temporisation) et cavalier du module réel absents du dessin de Kablix, donc du volume du PIR : recette B2.16.
98. ⏳ C6j côté Kablix : remplacer `<kablix-pir-motion-sensor>` par `pir.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (déclenchement au survol de la souris et Ctrl+clic restent dans l'élément de Kablix).
99. ⏳ C6j : libellé et description du paquet `pir` en ES/ZH avant publication (EN et FR faits).
100. ⏳ Capteur de flamme converti (`components/flame.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin EFFECTIF, pas Wokwi × 10/9,6 : carte `#1c2546` 35,98 × 16,27 × 1,6 percée de ses 3 trous ; photodiode `capteur` couchée hors de la carte, à l'ouest, comme sur le dessin, épaisseur = diamètre dessiné 5,26, au niveau du dessus de la carte ; potentiomètre 8,49 × 8,49 × 5 ; broches 0,64 × 0,64 couchées SUR la carte, 7,26 de long, du début des barres grises jusqu'au droit des pastilles).
101. ⏳ Composants CMS du capteur de flamme — comparateur (SOIC-8, 4,26 × 6,16 × 1,5) gardé, résistances et LED CMS (moins de 0,6 de haut) omises : recette B2.16.
102. ⏳ `pinScale` du capteur de flamme traité dans le paquet (positions effectives + groupe `scale(10/9,6)`, cadre et viewBox 208,3333 × 64,0625) plutôt que par un facteur d'échelle dans le format (il n'en a pas) : recette B2.16.
103. ⏳ C6k côté Kablix : remplacer `<kablix-flame-sensor>` par `flame.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur d'intensité de flamme en simulation : reste dans l'élément de Kablix).
104. ⏳ C6k : libellé, description et libellé de propriété du paquet `flame` en ES/ZH avant publication (EN et FR faits).
105. ✅ C6k : `sim.model` `ao-do-sensor` est décrit dans `docs/systeme_specification.md` (depuis v2026.10.0.33 ; vérifié en v2026.11.5.524).
106. ⏳ Capteur de gaz converti (`components/gas-sensor.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin : carte `#0664af` 28,74 × 15,53 × 1,6 percée de 4 trous ; capteur MQ cylindre Ø 16,29, couleur du boîtier `#dedede` ; embases 1,8 × 1,8 × 2,5 ; tiges 0,64 × 0,64 de 6,15 de long à mi-hauteur des embases).
107. ⏳ Hauteur du capteur MQ du capteur de gaz fixée à 10 mm (le MQ-2 réel fait environ 20 × 15 avec son socle) : recette B2.16.
108. ⏳ Potentiomètre de sensibilité du module MQ réel absent du dessin de Kablix, donc du volume du capteur de gaz : recette B2.16.
109. ⏳ LED CMS du capteur de gaz gardées en plaques 2,23 × 1 × 0,8 (`led-alim`, `led-dout` : les deux LED que Kablix allume en simulation), contrairement au capteur de flamme où elles sont omises : recette B2.16.
110. ⏳ C6l côté Kablix : remplacer `<kablix-gas-sensor>` par `gas-sensor.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur d'intensité `Gaz` en simulation : reste dans l'élément de Kablix).
111. ⏳ C6l : libellé, description et libellé de propriété du paquet `gas-sensor` en ES/ZH avant publication (EN et FR faits).
112. ⏳ Capteur de son converti (`components/sound.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin : carte `#931917` 28,72 × 12,81 × 1,6 au contour de `path32`, encoche est et trou de fixation Ø 4,28 compris ; micro cylindre Ø 5,74 ; embases 1,66 × 1,66 × 2,5 ; tiges 0,64 × 0,64 de 5,94 de long à mi-hauteur des embases).
113. ⏳ Micro du capteur de son placé au cercle `circle73` (côté est, au-dessus de l'encoche, centre dessiné (132,07 ; 33,21)) et NON à l'anneau `path39` prévu par la consigne : `path39` entoure le trou de la carte, c'est la pastille du trou de fixation (l'image d'aide de Kablix montre le micro à l'est, le trou au milieu) : recette B2.16.
114. ⏳ Hauteurs du capteur de son fixées sans Frank — micro 5 mm, potentiomètre 5 mm (vis en disque de 0,3 dessus), comparateur SOIC 1,5 mm : recette B2.16.
115. ⏳ Petits composants CMS du capteur de son gardés en plaques de 0,6 (LED `led-alim`, `led-dout` et six résistances `resistance-1…6`) ; pastilles traversantes et pastille du trou omises (plates) : recette B2.16.
116. ⏳ C6m côté Kablix : remplacer `<kablix-small-sound-sensor>` par `sound.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur d'intensité `Son` en simulation : reste dans l'élément de Kablix).
117. ⏳ C6m : libellé, description et libellé de propriété du paquet `sound` en ES/ZH avant publication (EN et FR faits).
118. ⏳ Capteur de lumière converti (`components/photoresistor.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin : carte `#1c2546` 35,40 × 16,01 × 1,6 au contour de `path33`, trois trous Ø 1,79 / 1,79 / 3,93 ; embases 1,71 × 1,71 × 2,5 ; tiges 0,64 × 0,64 de 5,67 de long à mi-hauteur des embases).
119. ⏳ Pose et taille de la photorésistance du capteur de lumière — pavé arrondi au rectangle `path36` (1,95 × 4,73), hauteur 4,73 (disque Ø 4,73 vu de chant, face vers l'ouest), base au niveau de la face de la carte comme la photodiode de la flamme, hors de la carte ; pattes `patte-ldr-1/2` 0,39 × 0,39 sur la face de la carte jusqu'au centre des pastilles. La géométrie fixe n'extrude qu'à la verticale : pas de vrai disque couché : recette B2.16.
120. ⏳ Hauteurs du capteur de lumière fixées sans Frank — potentiomètre 5 mm (vis en disque de 0,3 dessus), comparateur SOIC 1,5 mm : recette B2.16.
121. ⏳ Petits composants CMS du capteur de lumière gardés en plaques de 0,6 (six corps `cms-1…6`, LED `led-alim`, `led-do`) ; plages, 8 pattes du comparateur, pastilles et anneaux (`path64` décalé de 0,72 px du trou, `ellipse37`/`ellipse38`) omis, plats : recette B2.16.
122. ⏳ C6n côté Kablix : remplacer `<kablix-photoresistor-sensor>` par `photoresistor.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur d'intensité `Lumière` en simulation : reste dans l'élément de Kablix).
123. ⏳ C6n : libellé, description et libellé de propriété du paquet `photoresistor` en ES/ZH avant publication (EN et FR faits).
124. ⏳ Prochain lot de C6 — `ntc-temp` (C6o, v2026.10.0.37), `heartbeat` (C6p, v2026.10.0.38), `tilt` (C6q, v2026.10.0.39) `relais` (C6r, v2026.10.0.40), `pca9685` (C6s, v2026.10.0.41) et `keypad` (C6t, v2026.10.0.42) pris de nuit sans lui, dans l'ordre de la proposition, puis `led` (C6u, v2026.10.0.43), premier des composants nus, `resistor` (C6v, v2026.10.0.44) et les boutons-poussoirs `button` / `button-6mm` (C6w, v2026.10.0.45) et le potentiomètre `pot` (C6x, v2026.10.0.46), puis l'ajustable `pot-rot2` (C6y, v2026.10.0.47), puis la glissière `slide-pot` (C6z, v2026.10.0.48), puis le buzzer `buzzer` (C6aa, v2026.10.0.49), puis la LED RVB `rgb-led` (C6ab, v2026.10.0.50), puis l'interrupteur à glissière `slide-switch` (C6ac, v2026.10.0.51), puis les interrupteurs DIP `dip-switch` (C6ad, v2026.10.0.52), puis le joystick analogique `joystick` (C6ae, v2026.10.0.53), puis le ventilateur `ventilo` (C6af, v2026.10.0.54), puis la diode `diode` (C6ag, v2026.10.0.55), puis la photodiode `photodiode` (C6ah, v2026.10.0.56), puis le phototransistor `phototransistor` (C6ai, v2026.10.0.57), puis la photorésistance `ldr` (C6aj, v2026.10.0.58), puis la thermistance CTN `ntc` (C6ak, v2026.10.0.60), puis la thermistance CTP `ptc` (C6al, v2026.10.0.61), puis le condensateur `condo-np` (C6am, v2026.10.0.62), puis le transistor `pn2222a` (C6an, v2026.10.0.71), puis le transistor générique `transistor` (C6ao, v2026.10.0.140), puis la carte microSD `microsd` (C6ap, v2026.10.0.141), puis la batterie externe `powerbank` (C6aq, v2026.10.0.142), puis la carte Pico W `picow` (C6ar, v2026.10.0.143) ; suivant proposé : `pico2`, puis `pico2w`, ou alimentation de laboratoire `alim` ; point 429 à Frank. Rien de commencé.
125. ⏳ Capteur de température NTC converti (`components/ntc-temp.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin : carte 23,92 × 18,99 × 1,6 au contour de `path32`, 12 trous — 4 de Ø 3,135 dont le trou en goutte, 2 de Ø 2,196, 6 de Ø 1,957 ; embases 1,734 × 1,734 × 2,5 ; tiges 0,64 × 0,64 de 6,106 de long).
126. ⏳ Pose et taille de la perle de la thermistance — pavé au rectangle englobant de `path52` (4,03 × 2,79), hauteur 4,03, base au niveau de la face de la carte, hors de la carte côté ouest : recette B2.16.
127. ⏳ Pattes de la thermistance en segments DROITS (≈ 9,0 et 8,6 mm, section 0,4) au lieu des courbes du dessin : recette B2.16.
128. ⏳ Résistance série CMS en plaques de 0,6 (corps 1,355 × 1,936, bornes 1,267 × 0,950) ; anneaux `circle41…48`, ovales et cadres de sérigraphie omis, plats : recette B2.16.
129. ⏳ C6o côté Kablix : remplacer `<kablix-ntc-temperature-sensor>` par `ntc-temp.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur `temperature` en simulation : reste dans l'élément de Kablix).
130. ⏳ C6o : libellé et description du paquet `ntc-temp` en ES/ZH avant publication (EN et FR faits).
131. ⏳ Capteur de pouls converti (`components/heartbeat.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin : carte `#19365e` 18,5 × 14,4 × 1,6 au contour de `path26`, deux trous de fixation ; embases 2,5 de haut ; broches 0,64 × 0,64 coudées vers l'est jusqu'au droit des pastilles).
132. ⏳ Pose de la LED du capteur de pouls — LED couchée sur la carte (pavé au contour de `path51`, bout arrondi au sud, hauteur = diamètre dessiné 4,93, axe au milieu de la collerette), collerette `rect61` posée sur la carte (hauteur = sa largeur 5,53), pattes `patte-led-1/2` 0,4 d'épaisseur droites jusqu'aux pastilles. La géométrie fixe n'extrude qu'à la verticale : pas de vrai cylindre couché : recette B2.16.
133. ⏳ Nature et pose de l'élément sud du capteur de pouls (`rect40`, gris clair, hors de la carte au sud, sous le voile `rect64`) — rendu en pavé posé au niveau du dessus de la carte, hauteur = sa plus petite cote (≈ 4,26), pattes `patte-sud-1/2` 0,4 réduites à leur partie hors du rectangle. Nature (capteur optique, bouton, autre) : recette B2.16.
134. ⏳ Petits composants CMS du capteur de pouls gardés en plaques de 0,6 (deux résistances `resistance-1/2` et leurs bornes) ; pastilles et sérigraphie omises, plates : recette B2.16.
135. ⏳ C6p côté Kablix : remplacer `<kablix-heart-beat-sensor>` par `heartbeat.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (curseur `bpm` et courbe à l'horloge réelle en simulation : restent dans l'élément de Kablix).
136. ⏳ C6p : libellé et description du paquet `heartbeat` en ES/ZH avant publication (EN et FR faits).
137. ✅ C6p : `sim.model` `heartbeat` est décrit dans `docs/systeme_specification.md` (depuis v2026.10.0.38 ; vérifié en v2026.11.5.524).
138. ⏳ Capteur d'inclinaison converti (`components/tilt.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin, cadre non entier 105,82864 × 60 : carte `#19365e` 18,67 × 14,58 × 1,6 au contour de `path24`, 4 trous ; embases 1,72 × 1,72 × 2,5 ; tiges 0,64 × 0,64 de 6,15 coudées vers l'est jusqu'au droit des pastilles).
139. ⏳ Corps du capteur d'inclinaison en PRISME diagonal (contour de `path66`, hauteur = petit côté 4,56, base à 2,2 : posé sur les CMS, car il passe au-dessus de la résistance nord) au lieu d'un vrai cylindre couché, que la géométrie fixe ne sait pas faire (extrusion verticale seulement). Pattes `patte-capteur-1/2` en barres de 0,6 sous le corps : recette B2.16.
140. ⏳ Petits trous de fixation du capteur d'inclinaison (`g59`, `g63`, 4 disques de Ø 3,0 dessinés) NON percés — la patte nord-est du capteur passe sur l'un d'eux ; les 4 trous de `path24` le sont : recette B2.16.
141. ⏳ CMS du capteur d'inclinaison en plaques de 0,6 (deux résistances et leurs bornes) ; pastilles `g29`, anneaux et sérigraphie omis, plats : recette B2.16.
142. ⏳ Aide EN du tilt à refaire côté Kablix avant publication : `docs/en/composants/tilt.md` parle encore d'une propriété `state` qui n'existe plus ; recopiée telle quelle dans le paquet (l'aide FR, corrigée le 27/11, est à jour).
143. ⏳ C6q côté Kablix : remplacer `<kablix-tilt-switch>` par `tilt.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (commande à la souris et déformation en trapèze en simulation : restent dans l'élément de Kablix).
144. ⏳ Idée seulement (rien de fait) : l'état incliné du `tilt` pourrait venir un jour de l'orientation de la pièce dans la scène 3D de Kablix (rôle mécanique) : en attente de la décision de Frank, recette D2.13.
145. ⏳ C6q : libellé et description du paquet `tilt` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `tilt` décrit dans la spécification de Kablix.
146. ⏳ Relais converti (`components/relais.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin, cadre non entier 80,0002 × 60,0003 : boîtier `#252525` 12,06 × 7,28 au contour arrondi de `rect300-8` ; pattes 0,508 de section).
147. ⏳ Hauteur du boîtier du relais fixée à 9,6 mm sans Frank (G5V du commerce : 10 mm environ) : recette B2.16.
148. ⏳ Pattes du relais en barres plates COUCHÉES au sol (z 0 à 0,508), de la pastille à la face du boîtier, au lieu de broches traversantes verticales, que la géométrie fixe ne sait pas plier : recette B2.16.
149. ⏳ Relais : l'inscription (OMRON, G5V-1, « <volts>VDC ») n'existe que dans le 2D, pas dans le volume (aucun texte 3D dans le format).
150. ⏳ Relais : le schéma interne de Kablix (bobine et contact, vue interne) n'est pas porté par le format `.kompix` ; reste dans l'élément de Kablix.
151. ⏳ C6r côté Kablix : remplacer `<kablix-relais>` par `relais.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (forme calculée, état du contact en simulation : restent dans l'élément de Kablix).
152. ⏳ Idée seulement (rien de fait) : le relais pourrait animer la scène 3D de Kablix (contact qui bascule, rôle mécanique piloté par la bobine) : en attente de la décision de Frank, recette D2.13.
153. ⏳ C6r : libellé, description et libellé de propriété du paquet `relais` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `relais` décrit dans la spécification de Kablix.
154. ⏳ `relais` choisi comme lot suivant sans Frank (point 124).
155. ⏳ `tools/capture-kablix.mjs` relève maintenant le style calculé des textes (`texts` dans la capture) : les captures antérieures n'ont pas ce champ ; à refaire seulement si un composant à textes le demande.
156. ⏳ Pilote PWM PCA9685 converti (`components/pca9685.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin, cadre 300 × 200 : carte `#044b7f` 68,47 × 48,16 × 1,6 au contour de `path114`, 5 trous ; Grove 8,21 × 13,01 × 6,3 ; bornier 9,92 × 10,84 × 10 et vis Ø 2,28 ; puce 9,53 × 4,50 × 1,2 ; embases 2,54 × 7,62 × 2,5 ; broches 0,64 de section, 6 mm au-dessus des embases).
157. ⏳ Volume du PCA9685 simplifié — condensateurs, quartz, petits CMS, pattes de la puce et sérigraphie omis (plats) ; broches Grove et bornier couchées au lieu de coudées : recette B2.16.
158. ⏳ PCA9685 : désaccord case à cocher / chaîne — Kablix juge un pad par sa chaîne (non vide = haut : « 0 » est haut), le paquet par un booléen ; `pca9685Sim` suit Kablix pour les chaînes. Décision de Frank en attente si Kablix passe aux propriétés typées (point 18), recette C.5.
159. ⏳ PCA9685 : pistes internes de la carte (`PCA9685_STRIPS`) portées par le modèle (`rails`), faute de champ du format hors `shield` ; Kablix devra les lire là au remplacement.
160. ⏳ PCA9685 : effet « Boum » (fumée à la surtension) non porté ; reste dans l'élément de Kablix.
161. ⏳ C6s côté Kablix : remplacer `<kablix-pca9685>` par `pca9685.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (adresse par pads, sorties servo et effet de surtension : restent dans l'élément de Kablix).
162. ⏳ Idée seulement (rien de fait) : un servo 3D de la scène de Kablix piloté par un canal du PCA9685 (rôle mécanique) : en attente de la décision de Frank, recette D2.13.
163. ⏳ C6s : libellé, description et libellés de propriétés du paquet `pca9685` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `pca9685` et le champ `bool` décrits dans la spécification de Kablix.
164. ⏳ `pca9685` choisi comme lot suivant sans Frank (point 124).
165. ⏳ Consigne C6s : comptes annoncés différents du dessin réel — 267 `<use>` (et non 347, tous dans `<defs>`) ; un seul `<text>` (vide, hors cadre), inscriptions en tracés. Le test vérifie les comptes réels.
166. ⏳ Clavier matriciel converti (`components/keypad.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui (à l'échelle du dessin : membrane 3 col 53,12 × 80,01 × 2,5, 4 col 67,52 × 80,01 ; support 0,8, touches 0,2, nappe 0,2, connecteur 2,5 ; touches dures 3 col 53,15 × 71,48 × 10,6, 4 col 67,18 × 71,48, carte 1,6, touches 3 mm, broches 6 mm sous la carte).
167. ⏳ Clavier : état enfoncé des touches et interaction (clic qui appuie, raccourcis clavier de `wireKeys`) non portés par le format ; restent dans l'élément de Kablix.
168. ⏳ Clavier : fiche FR de Kablix complétée (`hardkeys`, `columns`) en v2026.11.5.524, reprise dans `keypad.kompix` `2026.12.0` en v2026.10.0.177 (P29.8) ; reste la fiche EN, avant publication.
169. ⏳ C6t côté Kablix : remplacer `<kablix-membrane-keypad>` par `keypad.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (appui des touches en simulation : reste dans l'élément de Kablix).
170. ⏳ Idée seulement (rien de fait) : touches mobiles dans la scène 3D de Kablix (touche qui s'enfonce à l'appui) : en attente de la décision de Frank, recette D2.13.
171. ⏳ C6t : libellé, description et libellés de propriétés du paquet `keypad` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `keypad` décrit dans la spécification de Kablix.
172. ⏳ `keypad` choisi comme lot suivant sans Frank (point 124).
173. ⏳ Clavier : `hardkeys` est une case à cocher (booléen) dans le paquet, une chaîne dans Kablix (non vide et différente de « false » = touches dures) ; même désaccord case / chaîne que le point 158, recette C.5.
174. ⏳ LED 5 mm convertie (`components/led.kompix`, Béta tant que Frank ne l'a pas dit) et ses cotes (recette B2.16), choisies sans lui : collerette Ø 5,8 × 1 à méplat côté cathode, corps Ø 5 de Z = 1 à 5,8, dôme demi-ellipsoïde 2,5 × 2,8 en 4 tranches (sommet à 8,6), pattes 27 (A) et 25 (C) de section 0,5, corps translucide `#rrggbbb3`. La consigne donnait 5,8 + 2,5 + 1 ≠ 8,6 : partie droite comptée depuis le sol (collerette incluse), dôme de 2,8 pour tenir 8,6.
175. ⏳ LED : états allumé (halo `#g30` visible, couleur de lumière) et grillé (`#3a3a3a`, éclat) non portés par le format ; l'essai des LED de l'éditeur ne sert que `led-chain`. Restent dans l'élément de Kablix.
176. ⏳ LED : `flip` laissé au miroir de pose (`flipH`), pas une propriété (absent du catalogue et des projets ; capture retournée = miroir exact) ; `label` hors dessin, non porté. Choix en attente de la décision de Frank, recette B2.16.
177. ⏳ `led` choisie sans Frank comme premier composant nu (point 124) — recette B2.16.
178. ⏳ C6u côté Kablix : remplacer `<kablix-led>` par `led.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (éclat, halo et grillage en simulation : restent dans l'élément de Kablix).
179. ⏳ C6u : libellé, description, libellé de propriété et choix du paquet `led` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `led` décrit dans la spécification de Kablix.
180. ⏳ Résistance convertie (`components/resistor.kompix`, Béta tant que Frank ne l'a pas dit), cotes choisies sans lui : couche `corps` Ø 2,5 × 6,5, anneaux Ø 2,6 en habillage (4e or), pattes de section 0,6 repliées à 15,24 mm (couchée) ou patte 2 repliée par-dessus le corps à 5,08 mm (debout) ; `rp1` profil aluminium à 3 ailettes par côté 30 × 16 × 9 (`#dca11d`) ; `rp2` céramique 22 × 10 × 9 ; cosses 0,8 à mi-hauteur ; pattes 6 mm sous les pastilles — recette B2.16.
181. ⏳ Résistance : défaut des anneaux hérité de Kablix (`breakValue` : 995 Ω → noir-noir-brun, figé par un test de `resistor.test.ts`). À corriger dans Kablix ET dans le paquet si Frank le veut (refaire `shape-logic.mjs` puis le paquet, retoucher le test).
182. ⏳ Résistance : échauffement (teinte) et grillage (dessin grillé) non portés par le format ; états de simulation, restent dans l'élément de Kablix. Le modèle `resistor` les décrit (seuil 50 %, grillage définitif).
183. ⏳ Résistance : `showIf` porté (`orientation` montrée seulement pour la couche) ; suffixes SI de la saisie (4k7, 1M) et défaut de puissance selon le boîtier (`resistorDefaultPower`) non portés par le format, le défaut reste ¼ W. Champ de format : en attente de la décision de Frank, recette D3.1.
184. ⏳ `resistor` choisie sans Frank comme deuxième composant nu (point 124) — recette B2.16.
185. ⏳ C6v côté Kablix : remplacer `<kablix-resistor>` par `resistor.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
186. ⏳ C6v : libellé, description, libellés de propriété et choix du paquet `resistor` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `resistor` décrit dans la spécification de Kablix.
187. ⏳ `rp2` ramené à 22 mm de long au lieu des 48 de la fiche (corps dessiné de 21,3 mm, pastilles à 27,94 mm : un corps de 48 ne tient pas entre elles ; format 5 W du commerce). Cote en attente de la décision de Frank, recette B2.16.
188. ⏳ Boutons-poussoirs convertis (`components/button.kompix` et `components/button-6mm.kompix`, Béta tant que Frank ne l'a pas dit), cotes choisies sans lui : 12 mm `corps` 12 × 12 × 3,5 et `capuchon` Ø 11,5 × 4 ; 6 mm `corps` 6 × 6 × 3,5 et poussoir `capuchon` Ø 3,5 × 1,5 ; pattes en L section 0,6 sorties du flanc à 0,5 du sol, 3,5 sous le sol ; corps `#464646`, pattes `#999999` (12 mm) et `#b3b3b3` (6 mm) — recette B2.16.
189. ⏳ Boutons : état enfoncé (`pressed`, cercle `.button-active-circle` visible) non porté par le format ; état de simulation, reste à l'hôte. `label` hors dessin, non porté.
190. ⏳ Boutons : vis du 12 mm en `fill="#1b1b1"` dans le dessin de Kablix, valeur INVALIDE (rendue noire) ; gardée telle quelle dans le paquet. À corriger dans Kablix ET dans le paquet si Frank le veut (refaire la capture puis le paquet).
191. ⏳ Boutons : libellés FR incohérents repris de Kablix, « Bouton » (12 mm) et « Bouton poussoir (6 mm) » ; à harmoniser dans Kablix et dans le paquet si Frank le veut.
192. ⏳ Boutons : fiches FR de Kablix corrigées en v2026.11.5.524 (plus de `label` ni de `key`), reprises dans `button.kompix` et `button-6mm.kompix` `2026.12.0` en v2026.10.0.177 (P29.8) ; restent les fiches EN, avant publication.
193. ⏳ Bouton-poussoir choisi sans Frank comme troisième composant nu (point 124) — recette B2.16.
194. ⏳ C6w côté Kablix : remplacer `<kablix-pushbutton>` et `<kablix-pushbutton-6mm>` par `button.kompix` et `button-6mm.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
195. ⏳ C6w : libellés, descriptions et libellé de propriété des paquets `button` et `button-6mm` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `pushbutton` décrit dans la spécification de Kablix.
196. ⏳ Potentiomètre converti (`components/pot.kompix`, Béta tant que Frank ne l'a pas dit), cotes choisies sans lui : `corps` Ø 16 × 7, `canon` Ø 7 × 5, `axe` Ø 6 × 15 à méplat (à 1,5 du centre), pattes en L section 0,8 sorties à 1 du sol, 3,5 sous le sol, au pas du dessin (2,54 mm) et non au pas de 5 mm d'un vrai 16 mm — recette B2.16.
197. ⏳ Axe du potentiomètre TOURNANT (méplat qui suit la position, calculé par la forme) plutôt que fixe ; aucun rôle mécanique : en attente de la décision de Frank, recette D3.2.
198. ⏳ Potentiomètre : repères de pattes affichés par l'éditeur de Kablix (GND « 1 », VCC « 2 », SIG « V ») différents des numéros de `pinInfo` (1, 2, 3), et fiche d'aide FR qui liste VCC/SIG/GND (ordre inverse) ; non portés, à harmoniser côté Kablix si Frank le veut.
199. ⏳ Potentiomètre : défauts du constructeur de l'élément (max 1023, value 0) différents du catalogue (max 100, value 50) ; le paquet suit le catalogue, `min`/`max` restent des attributs fixes. En attente de la décision de Frank, recette D3.3.
200. ⏳ Potentiomètre : suffixes SI de la saisie (4k7, 10k) non portés, `ohms` est un nombre (même manque que la résistance, point 183).
201. ⏳ Potentiomètre choisi sans Frank comme quatrième composant nu (point 124) — recette B2.16.
202. ⏳ Suivants proposés, rien de commencé : potentiomètre ajustable `pot-rot2`, potentiomètre à glissière `slide-pot`, puis buzzer, LED RVB. Soldé depuis : `pot-rot2`, `slide-pot`, buzzer et LED RVB sont faits (lots C6y à C6ab).
203. ⏳ C6x côté Kablix : remplacer `<kablix-potentiometer>` par `pot.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (molette et glisser de la position en simulation : restent dans l'élément de Kablix).
204. ⏳ C6x : libellé, description et libellés de propriétés du paquet `pot` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `potentiometer` décrit dans la spécification de Kablix.
205. ⏳ Potentiomètre ajustable converti (`components/pot-rot2.kompix`, Béta tant que Frank ne l'a pas dit), cotes choisies sans lui (Bourns 3362) : `boitier` 6,8 × 6,8 × 4,5, vis Ø 3 (disque 0,5 + 4 secteurs 0,3 autour d'une fente de 0,5), pattes en L section 0,5 sorties à 1 du sol, 3,5 sous le sol, SIG à l'arrière, GND et VCC à l'avant au pas du dessin — recette B2.16.
206. ⏳ Vis de l'ajustable TOURNANTE (empreinte en 4 secteurs qui suit la position, calculée par la forme) plutôt que fixe ; aucun rôle mécanique : en attente de la décision de Frank, recette D3.2.
207. ⏳ Ajustable : code EIA (« 103 ») imprimé sur le dessin mais pas sur le volume (le format n'a pas de texte en 3D).
208. ⏳ Ajustable : repères de pattes affichés par l'éditeur de Kablix (GND « 1 », VCC « 2 », SIG « V ») absents du dessin, non portés ; à harmoniser côté Kablix si Frank le veut.
209. ⏳ Ajustable : suffixes SI de la saisie (4k7, 10k) non portés, `ohms` est un nombre (même manque que les points 183 et 200).
210. ⏳ Ajustable choisi sans Frank comme cinquième composant nu (point 124) — recette B2.16.
211. ⏳ Suivants proposés, rien de commencé : potentiomètre à glissière `slide-pot`, puis buzzer, LED RVB. Soldé depuis : `slide-pot`, buzzer et LED RVB sont faits (lots C6z à C6ab).
212. ⏳ C6y côté Kablix : remplacer `<kablix-pot-rot2>` par `pot-rot2.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22.
213. ⏳ C6y : libellé, description et libellés de propriétés du paquet `pot-rot2` en ES/ZH avant publication (EN et FR faits).
214. ⏳ Potentiomètre à glissière converti (`components/slide-pot.kompix`, Béta tant que Frank ne l'a pas dit), cotes prises à l'échelle du dessin (1 unité du viewBox = 0,96 mm), ni mesurées ni choisies par lui : `boitier` 53,338 × 6,994 × 7, `manette` 8,233 × 4,371 × 8, course 28,8 mm (30 unités), pattes droites 0,8 × 0,8 × 3,5 sous les pastilles — recette B2.16.
215. ⏳ Manette de la glissière MOBILE (suit la position, calculée par la forme) plutôt que fixe ; aucun rôle mécanique : en attente de la décision de Frank, recette D3.2.
216. ⏳ Inversion de la glissière portée par une option `invert` (booléen) du modèle `potentiometer`, plutôt qu'un modèle à part ; `pot` et `pot-rot2` inchangés. En attente de la décision de Frank, recette D3.5 ; déjà décrite dans la spécification de Kablix.
217. ⏳ Glissière : commentaires de `slide-potentiometer-element.mts` contraires à la formule de `potFraction` (le paquet suit la formule : 0 % → SIG sur VCC) ; à corriger côté Kablix si Frank le veut.
218. ⏳ Glissière : défaut `value` de l'élément (0) différent du catalogue (50) ; le paquet suit le catalogue. En attente de la décision de Frank, recette D3.3.
219. ⏳ Glissière : repères de pattes affichés par l'éditeur de Kablix (GND « 1 », VCC « 2 », SIG « V ») inverses des numéros de `pinInfo`, non portés ; à harmoniser côté Kablix si Frank le veut.
220. ⏳ Glissière : suffixes SI de la saisie (4k7, 10k) non portés, `ohms` est un nombre (même manque que les points 183, 200 et 209) ; `travelLength`, `min` et `max` restent des constantes.
221. ⏳ Glissière : image de l'aide (`slide-pot.webp`, 612 octets) montre un ancien dessin, curseur à gauche ; reprise telle quelle, à refaire côté Kablix si Frank le veut.
222. ⏳ Glissière choisie sans Frank comme sixième composant nu (point 124) — recette B2.16.
223. ⏳ Suivants proposés, rien de commencé : buzzer, puis LED RVB. Soldé depuis : buzzer et LED RVB sont faits (lots C6aa et C6ab).
224. ⏳ C6z côté Kablix : remplacer `<kablix-slide-potentiometer>` par `slide-pot.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (glisser de la position en simulation : reste dans l'élément de Kablix).
225. ⏳ C6z : libellé, description et libellés de propriétés du paquet `slide-pot` en ES/ZH avant publication (EN et FR faits).
226. ⏳ Buzzer converti (`components/buzzer.kompix`, Béta tant que Frank ne l'a pas dit), cotes choisies sans lui (buzzer 12 mm du commerce) : `boitier` Ø 12 × 9 noir, `boitier-face` Ø 12 × 0,5 percée d'un trou de son Ø 2, pattes rondes Ø 0,6 de 16 (patte 1) et 13 (patte 2) — recette B2.16.
227. ⏳ Pas des pattes du buzzer RÉEL (7,6 mm) en volume, alors que le dessin de Kablix les met à 10 px (2,54 mm) ; les pattes du volume ne tombent donc pas sous les pastilles du dessin : en attente de la décision de Frank, recette D3.6.
228. ⏳ Buzzer : note de musique animée (`.music-note`, visible pendant qu'il sonne) non portée par le format ; état de simulation, reste dans l'élément de Kablix.
229. ⏳ Buzzer : le son lui-même (oscillateur Web Audio de Kablix) non porté ; seul le modèle `buzzer` (activation, fréquence, courant) l'est.
230. ⏳ Buzzer : la fiche d'aide de Kablix (FR et EN) parle de polarité (patte 1 = +) alors que la simulation n'en a pas (`buzzerOn()` : actif dans les deux sens) ; fiche reprise telle quelle, à harmoniser côté Kablix si Frank le veut.
231. ⏳ Buzzer : couleurs des traits de pattes du dessin (patte 1 noire, patte 2 rouge) contraires à l'aide (patte 1 = +) ; gardées telles que capturées, à corriger côté Kablix si Frank le veut.
232. ⏳ Buzzer choisi sans Frank comme septième composant nu (point 124) — recette B2.16.
233. ⏳ Suivant proposé, rien de commencé : LED RVB. Soldé depuis : la LED RVB est faite (lot C6ab).
234. ⏳ C6aa côté Kablix : remplacer `<kablix-buzzer>` par `buzzer.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (son et note de musique en simulation : restent dans l'élément de Kablix).
235. ⏳ C6aa : libellé et description du paquet `buzzer` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `buzzer` décrit dans la spécification de Kablix.
236. ⏳ LED RVB convertie (`components/rgb-led.kompix`, Béta tant que Frank ne l'a pas dit), cotes choisies sans lui (comme la LED 5 mm de C6u) : collerette Ø 5,8 × 1 à méplat, corps Ø 5 et dôme translucides jusqu'à 8,6, pattes carrées de 0,5 de 25 (R, G, B) et 28 (COM) — recette B2.16.
237. ⏳ Pas des pattes de la LED RVB = pas du dessin (2,54 mm, pattes sous les pastilles, x = −3,81 à 3,81) : les pattes extrêmes sortent de la collerette Ø 5,8 ; une vraie LED RVB 5 mm a souvent un pas plus serré (≈ 1,27). Pas réel ou pas du dessin : en attente de la décision de Frank, recette D3.7.
238. ⏳ LED RVB : halo (5 cercles, 3 flous) gardé ÉTEINT et non piloté par le paquet ; `rgbLedHalo()` le calcule, l'hôte ne l'applique pas encore. Filtres gardés tels quels pour un hôte futur.
239. ⏳ LED RVB : pas de vue éclatée (« explosion ») portée ; le format n'en a pas.
240. ⏳ LED RVB : repères K/A (broche commune) et R/V/B des pattes affichés par Kablix sur la pose non portés.
241. ⏳ LED RVB : ids des 4 filtres préfixés `rgb-led-ledFilter…` dans le paquet (id `ledFilter` déjà pris par flamme, son et lumière) ; à garder en tête si Kablix les cherche par leur nom d'origine.
242. ⏳ LED RVB choisie sans Frank comme huitième composant nu (point 124) — recette B2.16.
244. ⏳ C6ab côté Kablix : remplacer `<kablix-rgb-led>` par `rgb-led.kompix`, sur demande de Frank seulement ; dépend des points 18 à 22 (halo et repères en simulation : restent dans l'élément de Kablix).
245. ⏳ C6ab : libellés, description, libellé de propriété et choix du paquet `rgb-led` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `rgb-led` décrit dans la spécification de Kablix.
246. ⏳ `flame.kompix` à reconstruire un jour : la fiche d'aide `docs/fr/composants/flame.md` de Kablix a changé (DOUT/AOUT/sensibilité) ; le paquet garde l'ancienne aide (non reconstruit dans ce lot).
247. ⏳ Interrupteur à glissière converti (`components/slide-switch.kompix`, Béta tant que Frank ne l'a pas dit), cotes SS12D00 choisies sans lui : corps 8,6 × 3,6 × 2,7 aluminium sur deux semelles de 0,8, manette noire 1,5 × 1,5 × 4, pattes plates 0,5 × 0,3 de 4,3 au pas de 2,54 — recette B2.16.
248. ⏳ Interrupteur à glissière : état basculé non porté. Kablix décale le curseur par CSS (`translate(2px)` sur `#handle`), le SVG capturé est identique aux deux positions ; le paquet montre le curseur au repos (côté patte 1), la manette 3D ne suit pas la position.
249. ⏳ Défaut dans Kablix (non corrigé, lecture seule) : `translate(2px)` du curseur de `<kablix-slide-switch>` = 2 unités du viewBox, soit 0,5 mm, alors que la course réelle d'un SS12D00 est d'environ 2 mm. À corriger côté Kablix, sur demande de Frank.
250. ⏳ Kablix n'a aucun test `slide-switch-uno` (seulement `slide-switch-pico` et `slide-switch-pico2`) : à ajouter côté Kablix, sur demande de Frank.
251. ⏳ Interrupteur à glissière : id du dégradé `a` préfixé `slide-switch-a` dans le paquet ; à garder en tête si Kablix le cherche par son nom d'origine.
252. ⏳ Interrupteur à glissière choisi sans Frank comme neuvième composant nu (point 124) — recette B2.16.
254. ⏳ C6ac côté Kablix : remplacer `<kablix-slide-switch>` par `slide-switch.kompix`, sur demande de Frank seulement.
255. ⏳ C6ac : libellés et description du paquet `slide-switch` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `slide-switch` décrit dans la spécification de Kablix.
256. ⏳ Paquet `dip-switch` (Béta), cotes en attente de la décision de Frank (DIP 8 positions traversant : corps 21,844 × 10,16 × 5, leviers 1,5 × 1,5 saillants de 1, pattes plates 0,5 × 0,25) — recette B2.16.
257. ⏳ Interrupteurs DIP : état basculé non porté (leviers toujours ouverts dans le dessin et le volume ; Kablix pose `y = -7.2` sur un levier fermé, course 1,905 mm).
258. ⏳ Interrupteurs DIP : textes « 1 2 3 4 5 6 7 8 » et « ON » absents du volume (gardés en 2D).
259. ⏳ Interrupteurs DIP : rangées de pastilles de Kablix à 12,7 mm l'une de l'autre (7,62 sur un vrai DIP), gardées ; à revoir si le dessin change.
260. ⏳ Interrupteurs DIP : Kablix ne lit pas le montage côté au plus (`dipSwitchBindings` exige la masse en face) ; le modèle ne l'invente pas.
261. ⏳ Interrupteurs DIP : id `switch` préfixé `dip-switch-switch` et `xlink:href` des huit `use` converti en `href` ; à garder en tête si Kablix cherche le levier par son nom d'origine.
262. ⏳ Interrupteurs DIP choisis sans Frank comme dixième composant nu (point 124) — recette B2.16.
264. ⏳ C6ad côté Kablix : remplacer `<kablix-dip-switch-8>` par `dip-switch.kompix`, sur demande de Frank seulement.
265. ⏳ C6ad : libellés et description du paquet `dip-switch` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `dip-switch` décrit dans la spécification de Kablix.
266. ⏳ C6ad : la consigne situait `dipSwitchBindings` en `diagram/model.mts` l.3950-3966 ; il est en réalité l.3947-3962 (commentaire l.3947, fonction l.3948). Références du code corrigées.
267. ⏳ Joystick converti (`components/joystick.kompix`, Béta tant que Frank ne l'a pas dit), cotes KY-023 (carte 25,5 × 31,7, boîtier 16 × 16 × 11, capuchon Ø 21,2 × 6) — recette B2.16.
268. ⏳ Joystick choisi sans Frank comme onzième composant nu (point 124) — recette B2.16.
269. ⏳ Joystick : VERT et HORZ sont une fraction imposée de la plage analogique, même sans alimentation (VCC et GND ignorés, comme Kablix) ; à revoir si Frank veut un vrai diviseur.
270. ⏳ Joystick : sens X repris de Kablix (flèche gauche = x = 1, HORZ monte vers la gauche) : en attente de la décision de Frank, recette D3.8.
271. ⏳ Joystick : manette au repos seulement en 2D comme en 3D (inclinaison et appui non dessinés) ; filtre `noise` gardé en 2D, absent du volume ; carte dessinée rouge mais volume noir (KY-023) ; base `ellipse39` plus large que la carte, non modelée ; pattes droites (coudées sur le vrai module), trous des pattes non percés.
273. ⏳ C6ae côté Kablix : remplacer `<kablix-analog-joystick>` par `joystick.kompix`, sur demande de Frank seulement.
274. ⏳ C6ae : libellés et description du paquet `joystick` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `joystick` décrit dans la spécification de Kablix.
275. ⏳ Ventilateur `ventilo` (Béta), cotes choisies sans lui (ventilateur 40 mm type : cadre 48,768 × 10, ouverture Ø 46,6, trous Ø 1,65, moteur Ø 16,874, hélice de 1,5 à 9, pales à r 22,5) — recette B2.16.
276. ⏳ Ventilateur choisi sans Frank comme douzième composant nu (point 124) — recette B2.16.
277. ⏳ Ventilateur : physique de Kablix non portée dans kompix-core, laissée à l'hôte : recherche de la source dans la netlist, chute des diodes en série, commande par transistor (Gain × Ib, `chopped`, `limitPartId`).
278. ⏳ Ventilateur : hélice en pièce séparée mais non pilotée (aucun axe cinématique ni rôle) ; rotation en 3D à brancher avec D6.
279. ⏳ Ventilateur : `current` affiché avec suffixes SI dans Kablix (`suffixes: true`, sans pas) ; le format `.kompix` n'a pas de suffixes SI pour un nombre.
280. ℹ️ Ventilateur (corrigé au lot C6ag) : l'`angle` cité par l'aide de Kablix est la rotation générique de l'éditeur (`editor.mts` l.7121-7128), pas une propriété du catalogue : pas de contradiction. L'aide annonce 7 pales (mesure réelle 7, repli du code 8, `SPOKES_FALLBACK`).
281. ℹ️ Ventilateur (corrigé au lot C6ag) : les tests `ventilo-pico.projix`, `ventilo-pico.py` et `ventilo-pico2.projix` existent dans Kablix, à la racine de `testkablix/` (pas dans un sous-dossier) ; le point qui les disait absents était faux.
282. ⏳ Ventilateur : dégradés renommés `ventilo-…` et `xlink:href` → `href` dans le paquet ; à garder en tête si Kablix cherche un dégradé par son nom d'origine.
283. ⏳ Ventilateur : volume simplifié — pales en secteurs plats (ni vrillées ni inclinées), restant dans l'ouverture alors que le dessin 2D les fait déborder ; pas de bras de maintien du moteur ; fils courts arrêtés au cadre.
284. ⏳ C6af côté Kablix : remplacer `<kablix-ventilo>` par `ventilo.kompix`, sur demande de Frank seulement.
286. ⏳ C6af : libellés, description et propriétés du paquet `ventilo` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `fan` décrit dans la spécification de Kablix.
287. ℹ️ `tools/capture-kablix.mjs` complété : relève l'axe de l'enveloppe `.spin` et le nombre de pales d'une pièce tournante.
288. ⏳ Diode `diode` (Béta), cotes choisies sans lui à l'échelle de la bibliothèque (corps Ø 2,436 × 6,137, bague Ø 2,536 côté K, pattes 0,508 repliées à ±5,08 jusqu'à −6 ; DO-41 réel : Ø 2,7 × 5,2, fils Ø 0,8) — recette B2.16.
289. ⏳ Diode choisie sans Frank comme treizième composant nu (point 124) ; nom de lot `C6ag` dans la suite de la convention du `roadmap.md` — recette B2.16.
290. ⏳ Diode : physique de Kablix non portée par le format, laissée à l'hôte : recherche de chemin dans la netlist (`resistiveGraph`), addition des chutes le long du chemin, niveau des nets pilotés, appel de `flybackFault` sur les nœuds de la bobine ; kompix-core en donne les règles (`diodeEdges`, `diodeEdgeCrossable`, `voltsAfterDiodes`, `diodeNetLevel`, `diodeFlybackFault`).
291. ⏳ Diode : vue interne de Kablix (`diode-interne.svg`, triangle et barre) non portée par le format v2 ; fichier gardé dans `components/source/diode/`.
292. ⏳ Diode : dégradés renommés `diode-…`, `xlink:href` → `href`, `enable-background` retirés dans le paquet ; à garder en tête si Kablix cherche un dégradé par son nom d'origine.
293. ⏳ C6ag côté Kablix : remplacer `<kablix-diode>` par `diode.kompix`, sur demande de Frank seulement.
294. ⏳ C6ag : libellés, description et propriété du paquet `diode` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `diode` décrit dans la spécification de Kablix.
295. ⏳ Diode : relevé de la consigne vérifié dans Kablix-mecatronique ; écarts de lignes seulement : `oneWayLinks` poussés l.775-786 (relevé 773-779), `diodeForwardV` l.1523, `flybackFault` l.3486 (relevé 3482).
297. ⏳ Photodiode `photodiode` (Béta), cotes choisies sans lui : celles de la LED 5 mm dupliquées (collerette Ø 5,8 × 1 à méplat côté K, corps Ø 5 jusqu'à 5,8, dôme jusqu'à 8,6, pattes 0,5 de 25 (K) et 27 (A)), teinte gris clair translucide `#e6e6e6b3` — recette B2.16.
298. ⏳ Photodiode choisie sans Frank comme quatorzième composant nu (point 124) ; nom de lot `C6ah` dans la suite de la convention du `roadmap.md` — recette B2.16.
299. ⏳ Photodiode : modèle `photo-device` générique (photodiode et phototransistor), choisi sans Frank plutôt qu'un modèle par composant ; replis du phototransistor (200 Ω / 1e7 Ω / 5, pattes `c`/`e`, 10 kΩ conseillés) relevés dans Kablix mais pas encore servis par un paquet.
300. ⏳ Photodiode : physique de Kablix laissée à l'hôte : recherche des boucles rail haut → composant → masse dans la netlist (`photoDeviceBindings`), entrées ADC, textes de `reportPhotoFault` ; kompix-core en donne les règles (`photoDeviceOhms`, `photoDeviceDividerLevel`, `photoDeviceSeriesOhms`, `photoDeviceFault`).
301. ⏳ Photodiode : curseur d'éclairement porté par `control` (premier paquet de la bibliothèque à le faire), choix fait sans Frank ; écarts au curseur de `<kablix-photodiode>` : pas fixe 0,05 (Kablix : `eemax` / 100), départ au milieu de la course (2,5) au lieu de `ee` = 1, affichage de l'hôte au lieu de 2 décimales. Le moteur de Kablix doit encore relier `controlValue` au modèle `photo-device` pour une pièce de bibliothèque.
302. ⏳ Photodiode : vue interne de Kablix (`photodiode-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/photodiode/`.
303. ⏳ Photodiode : `#ff0000` de `path412` gardé tel quel (attribut `fill` masqué par `style` `fill:#000000`, silhouette noire, pas une pastille) ; à nettoyer dans `externe/photodiode.svg` côté Kablix si Frank le souhaite.
304. ⏳ Photodiode : polarité non contrôlée par Kablix (les deux sens de branchement sont essayés), alors que le commentaire de l'élément (l.38) et l'aide disent « cathode vers le plus » ; le modèle reprend Kablix (non polarisé). En attente de la décision de Frank, recette D3.9.
305. ⏳ Photodiode : suffixes SI de `ron` et `rdark` (affichage de Kablix) non portés par le format, comme pour `resistor` et `ventilo`.
306. ⏳ C6ah côté Kablix : remplacer `<kablix-photodiode>` par `photodiode.kompix`, sur demande de Frank seulement.
307. ⏳ C6ah : libellés, description, propriétés et curseur du paquet `photodiode` en ES/ZH avant publication (EN et FR faits) ; `sim.model` `photo-device` décrit dans la spécification de Kablix.
308. ℹ️ Photodiode : repère R et catégorie Discretes dans Kablix (`kind` `resistor`, aucune entrée dans `refnames.mts`) ; le paquet n'a pas de champ `category` (aucun paquet n'en a).
309. ℹ️ Photodiode : volume identique à celui de la LED 5 mm, cotes dupliquées dans `convert-photodiode.ts` (aucun code mis en commun, `led.kompix` inchangé au même octet).
312. ⏳ Phototransistor `phototransistor` (Béta), cotes choisies sans lui : celles de la LED 5 mm et de la photodiode dupliquées (méplat côté c, pattes 0,5 de 25 (c) et 27 (e)), teinte gris clair translucide `#e6e6e6b3` — recette B2.16.
313. ⏳ Phototransistor choisi sans Frank comme quinzième composant nu (point 124) ; nom de lot `C6ai` dans la suite de la convention du `roadmap.md` — recette B2.16.
314. ⏳ Phototransistor : polarité non contrôlée par Kablix (les deux sens essayés), alors que l'aide (l.5) le dit polarisé ; le modèle reprend Kablix (non polarisé). En attente de la décision de Frank, avec le point 304, recette D3.9.
315. ⏳ Phototransistor : l'aide (l.36) et les textes de défaut de Kablix conseillent 10 kΩ ; le banc de Kablix (README testkablix l.90) et le paquet prennent 1 kΩ (50 % / 83 %). Avec 10 kΩ, l'écart de lecture reste de l'ordre de 9 %. Laissé tel quel, en attente de la décision de Frank, recette D3.10.
316. ⏳ Phototransistor : vue interne de Kablix (`phototransistor-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/phototransistor/`.
317. ⏳ Phototransistor : curseur d'éclairement porté par `control` comme la photodiode ; mêmes écarts que le point 301 (pas 0,05 au lieu de `eemax` / 100, départ, affichage de l'hôte).
318. ⏳ Phototransistor : suffixes SI de `ron` et `rdark` non portés par le format (comme point 305).
319. ⏳ C6ai côté Kablix : remplacer `<kablix-phototransistor>` par `phototransistor.kompix`, sur demande de Frank seulement.
320. ⏳ C6ai : libellés, description, propriétés et curseur du paquet `phototransistor` en ES/ZH avant publication (EN et FR faits).
321. ℹ️ Phototransistor : repère R et catégorie Discretes dans Kablix (`kind` `resistor`, aucune entrée dans `refnames.mts`) ; pas de champ `category` dans le paquet.
322. ℹ️ Phototransistor : volume identique à celui de la LED 5 mm et de la photodiode, cotes dupliquées dans `convert-phototransistor.ts` (aucun code mis en commun).
323. ℹ️ Phototransistor : ids d'Inkscape gardés (règle de C6ah), aucun référencé.
325. ⏳ Photorésistance `ldr` (Béta), cotes choisies sans lui — LDR 5 mm type GL5528, disque Ø 5 × 2, serpentin de CdS (5 barreaux, 4 coudes, 0,3), pattes 0,5 au pas de 3,4 écartées à 1,5 sous le sol jusqu'à ±10,16, 6 mm sous le sol — recette B2.16.
326. ⏳ Photorésistance — NOUVEAU modèle `ldr` plutôt que `photo-device` étendu (Kablix ne contrôle pas le montage d'une LDR : ni `no-resistor` ni `shorted`). En attente de la décision de Frank, recette D3.11.
327. ⏳ Aide de la LDR dans Kablix — curseur annoncé « de l'obscurité au plein soleil » mais borné à 1000 lx ; `lux` rangé au tableau des Propriétés alors que c'est l'état du curseur ; courbe nommée `CourbeLED.svg` (et non LDR), différente en FR et en EN ; 10 kΩ conseillés contre 50 kΩ au banc `rv-pico` ; lien vers `photoresistor.md` mort hors de Kablix ; commentaire de tête de `ldr-element.mts` sur l'ancienne loi « R1lx · E^(-γ) ». Repris tels quels.
328. ⏳ Photorésistance : formules LaTeX de l'aide (`$$…$$`) laissées telles quelles, rendues seulement si l'hôte lit LaTeX ; courbe R(L) embarquée par langue (`help/CourbeLED-fr.svg`, `help/CourbeLED-en.svg`), liens réécrits.
329. ⏳ Photorésistance : vue interne de Kablix (`ldr-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/ldr/`.
330. ⏳ Photorésistance : banc `rv-pico` de Kablix à l'ancien format (`r1lx` 50 000, γ 0,7) : lu par le modèle (`legacy`), la migration du catalogue de Kablix n'est pas recréée dans le format. Suffixes SI de `rl0` non portés (comme point 305).
331. ⏳ `ldr` choisi comme lot sans Frank (point 124) — recette B2.16.
333. ⏳ C6aj côté Kablix : remplacer `<kablix-ldr>` par `ldr.kompix`, sur demande de Frank seulement.
334. ⏳ C6aj : libellés, description, propriétés et curseur du paquet `ldr` en ES/ZH avant publication (EN et FR faits).
335. ℹ️ Photorésistance : repère R et catégorie Discretes dans Kablix (`kind` `resistor`, aucune entrée dans `refnames.mts`) ; pas de champ `category` ni de `pinRoles` dans le paquet.
336. ℹ️ Photorésistance : 17 `clipPath` du dessin référencés nulle part, gardés (rendu et nombre d'éléments identiques à Kablix) ; ids de Kablix gardés ; 6 `xlink:href` → `href`.
337. ℹ️ Photorésistance : la consigne annonçait 645,3 Ω pour l'ancien format à 500 lx ; la loi donne 645,195 → 645,2 (test à 645,2).
338. ⏳ Recette F5 du cube de navigation (v2026.10.0.59, redessiné en v2026.10.0.63) — voir point 373, recette D3.12.
340. ⏳ Comportement après une rotation par flèche courbe — la rotation à la souris tourne autour du nouveau haut de l'écran (pas de saut), jusqu'au prochain clic sur le cube ou à la vue d'ensemble qui remettent Z en haut. Inchangé en v2026.10.0.63. En attente de la décision de Frank, recette D1.3.
341. ⏳ Cube de navigation : textes (faces, infobulles des flèches et du bouton Recadrer) en ES/ZH avant publication (EN et FR faits).
342. ⏳ Cube de navigation côté Kablix : recopie de `navcube.ts` dans `src/webview/mecanique/navcube.mts`, faite par la session Kablix.
343. ⏳ Thermistance CTN (`components/ntc.kompix`, Béta tant que Frank ne l'a pas dit), cotes choisies sans lui (perle Ø 2,5 × 3,5 à 1 mm du sol, pattes 0,4 écartées à 1,5 sous le sol, matière `abs` faute d'époxy dans `MATIERES`) — recette B2.16.
344. ⏳ `ntc` choisi comme lot sans Frank (point 124) ; modèle NEUF `ntc` plutôt que `ldr` généralisé (lois et curseurs différents). Mise en commun éventuelle `ldr` / `ntc` / `ptc` en un modèle « résistance variable » : proposée dans `roadmap.md`, non faite — recette B2.16.
345. ⏳ Loi de la CTN reprise telle quelle — aucune borne haute, `Infinity` au zéro absolu (−273,15 °C) et aussi à −273 et −272 °C par débordement de `exp` ; le curseur peut y aller (`tmin` admis jusqu'à −273). Correction côté Kablix en attente de la décision de Frank, recette D3.13.
346. ⏳ Thermistance CTN : aide FR/EN de Kablix reprise telle quelle ; lien vers `ptc.md` mort hors de Kablix tant que la CTP n'a pas de paquet ; l'aide FR dit « Coefficient Beta (K) », `i18n.mts` « Coefficient B (K) » (paquet : celui d'`i18n.mts`).
347. ⏳ Thermistance CTN : vue interne de Kablix (`ntc-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/ntc/`.
348. ⏳ Thermistance CTN : paquet de 25 055 octets — dessin de 222 ko (413 dégradés hérités, vestige d'un maillage Inkscape) gardé sans allègement ; à alléger dans Kablix si Frank le veut. Suffixes SI de `r25` non portés (comme point 330).
349. ⏳ `minParam` : nouveau champ de `control` (borne basse tirée d'une propriété, pendant de `maxParam`) ; l'hôte doit l'appliquer et ramener la borne sous la haute (le modèle `ntc` rend déjà `input.min`/`max` assainis). Kablix et l'éditeur ne le lisent pas encore.
351. ⏳ C6ak côté Kablix : remplacer `<kablix-ntc>` par `ntc.kompix`, sur demande de Frank seulement.
352. ⏳ C6ak : libellés, description, propriétés et curseur du paquet `ntc` en ES/ZH avant publication (EN et FR faits).
353. ⏳ Thermistance CTP (`components/ptc.kompix`, Béta tant que Frank ne l'a pas dit), cotes choisies sans lui : volume de la CTN pièce pour pièce, perle `#b45c32ff` (teinte de `ptc-ntcGradient` à mi-course). Une sonde KTY réelle est plutôt en TO-92 ou SOD-80 : goutte gardée en attendant — recette B2.16.
354. ⏳ `ptc` choisi comme lot sans Frank (point 124) ; modèle NEUF `ptc` plutôt que `ntc` généralisé (loi linéaire contre exponentielle). Mise en commun `ldr` / `ntc` / `ptc` toujours proposée dans `roadmap.md`, non faite — recette B2.16.
355. ⏳ Loi de la CTP reprise telle quelle — 1 Ω sous 25 − 100/tc (−101,58 °C avec les replis ; atteint au curseur si `tmin` < −101), aucune borne haute, `tc` ≤ 0 retombe sur 0,79 (pas de CTP à coefficient négatif). Correction côté Kablix en attente de la décision de Frank, recette D3.13.
356. ⏳ Thermistance CTP : aide FR/EN de Kablix reprise telle quelle, trois écarts notés sans correction — (a) titre « Thermistance PTC » contre le libellé « Thermistance CTP » ; (b) l'aide dit que la lecture AUGMENTE quand la CTP est côté haut du pont, alors qu'elle BAISSE (banc `rv-pico` : 0,5 → 0,41076 de 25 à 80 °C) ; (c) la protection auto-rétablissable (fusible réarmable) est évoquée mais non simulée, ni dans Kablix ni dans le paquet. Lien vers `ntc.md` mort hors de Kablix (pas de lien entre paquets).
357. ⏳ Thermistance CTP : vue interne de Kablix (`ptc-interne.svg`) non portée par le format v2 ; fichier gardé dans `components/source/ptc/`. Suffixes SI de `r25` non portés.
358. ⏳ Thermistance CTP : paquet de 25 919 octets — dessin de 222 ko (413 dégradés hérités de `ptc-linearGradient235-1`, vestige Inkscape) gardé sans allègement ; à alléger dans Kablix si Frank le veut.
360. ⏳ C6al côté Kablix : remplacer `<kablix-ptc>` par `ptc.kompix`, sur demande de Frank seulement.
361. ⏳ C6al : libellés, description, propriétés et curseur du paquet `ptc` en ES/ZH avant publication (EN et FR faits).
362. ⏳ Condensateur (`components/condo-np.kompix`, Béta tant que Frank ne l'a pas dit), cotes choisies sans lui : film pavé arrondi 4,3 × 2,5 × 3,9 `#165696`, tantale goutte 5,7 × 3,5 × 8,7 `#ea9821`, chimique Ø 5 × 11 `#0d0033` avec bande `#d2eeff` côté − et couvercle `#b2b2b2`, pattes droites 0,5 jusqu'à 6 sous le sol — recette B2.16.
363. ⏳ Structure choisie sans Frank — UN paquet `condo-np` à trois habillages (`ctype`), comme l'élément unique de Kablix ; pas de paquets `condo-p-1` / `condo-p-2` (types cachés `variant: true` de Kablix pour les anciens projets, couverts par `ctype` p / chem). Un hôte qui lit un ancien projet doit traduire `condo-p-1` → `condo-np` + `ctype: 'p'` (10 µF / 16 V), `condo-p-2` → `ctype: 'chem'` (100 µF / 16 V). La nomenclature de Kablix écrit le vrai type d'après `ctype` (`capacitorDefOf`) : non porté — recette D3.14.
364. ⏳ Modèle `capacitor` : briques seulement (τ, pas exact, Thévenin/Millman, armature chaude, hystérésis, claquage). Le calcul du réseau (sources, pull-up 65 kΩ, sortie de microcontrôleur 25 Ω, nœuds) reste à l'hôte ; ni Kablix ni l'éditeur ne lisent encore ce modèle.
365. ⏳ Inscription : largeur calculée aux chasses d'Arial (police « sans-serif » de Chrome sous Windows) au lieu de la mesure navigateur de Kablix ; 47 captures sur 48 au centième exact, `1.23µ` chimique 5,95 px contre 5,94 (test toléré à 0,011). Une autre police « sans-serif » (Linux, macOS) donnerait d'autres largeurs dans Kablix, pas dans le paquet.
366. ⏳ Lien `vmax` / `ctype` de l'inspecteur de Kablix (16 V proposé en passant sur un polarisé, 400 V sur le film) non porté : le paquet garde la valeur saisie. Suffixes `m µ n p` à la saisie non portés (le format n'en a pas).
367. ⏳ Condensateur : aide FR/EN de Kablix (`condo-np.md`) reprise telle quelle avec deux écarts notés sans correction — suffixes de saisie et propriété `angle` cités, absents du paquet ; les fiches `condo-p-1` / `condo-p-2` ne sont pas reprises.
368. ⏳ Condensateur : vues internes de Kablix (`condo-np-interne.svg`, `condo-p-interne.svg`) non portées par le format v2 ; fichiers gardés dans `components/source/condo-np/`.
369. ⏳ `condo-np` choisi comme lot sans Frank (point 124), modèle NEUF `capacitor` — recette B2.16.
370. ⏳ Proposition `npn` / `pnp` DÉPASSÉE côté Kablix : la palette n'a plus qu'UNE entrée `transistor` ; `npn`, `pnp` et `pn2222a` y sont des types cachés (`variant: true`). Fait à la place (C6ao, v2026.10.0.140) : le prototype générique `transistor.kompix` (TO-92 et TO-220, NPN, PNP, Darlington, MOSFET canal N), qui couvre `npn` / `pnp` ; boîtier TO-220 partagé fait. Reste le sélecteur de références (point 429). Recette D3.4.
371. ⏳ C6am côté Kablix : remplacer `<kablix-capacitor>` par `condo-np.kompix`, sur demande de Frank seulement.
372. ⏳ C6am : libellés, choix de `ctype` et propriétés du paquet `condo-np` en ES/ZH avant publication (EN et FR faits).
373. ⏳ Recette F5 du cube façon FreeCAD (v2026.10.0.63) — dessin, taille, survol bleu, opacité 50 % au repos, flèches courbes, bouton cible, en thème clair et sombre (couleurs fixes de FreeCAD, sans suivre le thème) — recette D3.12.
374. ⏳ Écarts restants à FreeCAD, en attente de la décision de Frank, recette D3.15 — pas des flèches 90° (FreeCAD : 45°, réglable) ; pas de rond « retourner de 180° » (DotBackside) ; trièdre avec lettres X/Y/Z et nos couleurs de poignées ; traits de 1 px (FreeCAD 1,1) ; police Arial du navigateur ; bouton cible au lieu du menu ; libellés en majuscules traduits (FreeCAD : TOP/FRONT…).
375. ⏳ Choix faits sans Frank — couleurs fixes de FreeCAD (plus de suivi du thème VS Code) ; bloc de 132 px en haut à droite à 6 px du bord ; `setProjection()` gardé dans l'API sans bouton (plus de bascule orthographique / perspective à la souris) — recette D3.16.
376. ⏳ Cube façon FreeCAD : nouvelles chaînes « Rotate counterclockwise » / « Rotate clockwise » en ES/ZH avant publication ; « Orthographic », « Perspective », « View menu » retirées.
377. ⏳ Cube façon FreeCAD côté Kablix : recopie de `navcube.ts` (voir point 342), par la session Kablix.
415. ⏳ Transistor `pn2222a` (Béta, v2026.10.0.71) et cotes du TO-92 choisies sans lui (corps Ø 4,8 × 3,8 de profondeur × 5 de haut, pattes carrées 0,45 au pas de 1,27 écartées jusqu'aux broches à 2,54, longueur 12,7) — recette B2.16.
416. ⏳ C6an ne livre que la référence figée `pn2222a` ; `npn`, `pnp` et `transistor` restent sans paquet. Le boîtier TO-92 est mis en commun dans `packages/kompix-core/scripts/lib/to92.ts` (`to92Drawing`, `packageText`, `to92Volume`, `to92PinGaps`) pour les références suivantes.
417. ⏳ Nouveau modèle `bjt` (β, Vbe, Vce(sat), base plafonnée à 0,1 A, Ic max = β · Ib) en fonctions pures ; le graphe du circuit (Thévenin, sources) reste à l'hôte, comme pour `capacitor`.
418. ⏳ Écart Vce(sat) — le paquet prend 0,2 V (valeur de simulation de Kablix), la table des références de Kablix (`transistors.mts` l. 98) dit 0,3 V. En attente de la décision de Frank, recette D3.17.
419. ⏳ Rien ne grille (vcemax 40 V, icmax 0,6 A, pmax 0,625 W portés en information seulement, comme dans Kablix) ; règle de roue libre et PWM laissées à l'hôte.
420. ⏳ Inscription « PN 2222A » absente du volume (seulement sur le dessin 2D) : en attente de la décision de Frank (gravure, décalque), recette D3.18.
421. ⏳ Aide FR/EN reprise telle quelle avec son image, écarts gardés : rien sur Vce(sat) ni Pmax, `angle` cité alors que le paquet ne l'a pas, « référence figée » alors que le type est `variant` dans Kablix.
422. ⏳ Vue interne (`npn-generique-interne.svg`) gardée dans les sources, non portée dans le paquet.
423. ⏳ Choix du `pn2222a` comme vingtième composant nu fait de nuit, sans Frank — recette B2.16.
424. ⏳ C6an côté Kablix : remplacer `<kablix-transistor>` (référence `pn2222a`) par `pn2222a.kompix`, sur demande de Frank seulement.
425. ⏳ C6an : libellés et description du paquet `pn2222a` en ES/ZH avant publication (EN et FR faits).
426. ✅ `C:\- VS Code\Extensions\Kablix\kompix_editor\docs\img\icone kompix editor.png` — Tu utilises cette image pour Kompix Editor dans la barre d'activité et à chaque fois qu'on a besoin d'une icône réduite — fait en v2026.10.0.114 (Kompix Editor), ⏳ vérification de l'icône en attente, recette D3.19 (voir la section v2026.10.0.114).
427. ⏳ Transistor générique `transistor` (Béta, v2026.10.0.140) : validation par Frank, et cotes du TO-220 choisies sans lui (JEDEC TO-220AB : corps 10 × 4,5 × 9, languette alu 10 × 1,3 × 6,5 au dos et au-dessus, trou Ø 3,6 à 2,8 du haut, pattes droites 0,8 × 0,5 × 13 au pas de 2,54).
428. ⏳ Choix faits sans Frank pour C6ao : prototype en forme calculée (un seul paquet, deux boîtiers par `pkg`), noms de pattes = lettres des électrodes (`pinNames` de Kablix, `patte-<nom>` dans le volume), modèle MOSFET rangé dans le modèle `bjt` (champ `mos`), ordre et libellés des propriétés, inscription par défaut `?` (celle du catalogue de Kablix ; l'aide dit `NPN`).
429. ⏳ Sélecteur de références absent du paquet `transistor` (les 29 modèles de `transistors.mts`, le format n'a pas de préréglages). Proposition : [A] préréglages dans le format v2 (liste de jeux de valeurs pour les propriétés), ou [B] une référence figée par ligne de la table, par lots, sur les modules TO-92 et TO-220 (comme `pn2222a`). Décision de Frank.
430. ⏳ MOSFET : seul le verdict est porté (`mosGateByPin`, `mosPasses`, `mosMaxDrain`, model.mts l.3283-3319) ; la tension de grille (Thévenin), le canal Rds(on) dans le graphe résistif et le rail logique restent à l'hôte.
431. ⏳ Écart Darlington : Kablix prend Vce(sat) 0,9 V quand l'instance n'a pas d'attribut `vcesat` (défaut de famille, model.mts l.3248-3253) ; le paquet prend toujours la valeur du champ, 0,2 V par défaut. À trancher (défaut 0,9 quand `symbol` est darlington, ou laisser).
432. ⏳ Écarts côté Kablix relevés pour un paquet `transistor` posé dans Kablix (rien modifié) : `transistorAttr` lit `part.attrs.symbol ?? def.attrs.symbol ?? simAttr` et reçoit la chaîne brute `"$symbol"` d'un paquet → un MOSFET serait traité en NPN et ses pattes cherchées en E/B/C (il faudrait lire `prm_symbol` ou résoudre les `$`) ; le paramètre texte `text` s'afficherait en champ nombre ; un seul libellé vcemax/icmax (Vce / Vds max, Ic / Id max) dans le paquet contre deux dans l'inspecteur de Kablix.
433. ⏳ Aide FR/EN de Kablix (`transistor.md`) reprise telle quelle avec son image, écarts gardés : sélecteur de référence et liste des 29 modèles décrits, propriétés `ref` et `angle` citées alors que le paquet ne les a pas, inscription par défaut `NPN`. Aide EN à revoir avant publication si besoin.
434. ⏳ Vues internes de Kablix (`npn-generique-interne.svg`, `pnp-generique-interne.svg`, `darlington-npn-interne.svg`, `darlington-pnp-interne.svg`, `nmos-d-interne.svg`) gardées dans `components/source/transistor/`, non portées dans le paquet.
435. ⏳ Inscription absente du volume (seulement sur le dessin 2D), comme pour `pn2222a` (point 420).
436. ⏳ C6ao côté Kablix : remplacer `<kablix-transistor>` (type `transistor`) par `transistor.kompix`, sur demande de Frank seulement.
437. ⏳ C6ao : libellés, choix et description du paquet `transistor` en ES/ZH avant publication (EN et FR faits).
438. ⏳ C6ap : validation Béta de `microsd.kompix` par Frank, et cotes du volume construit à vérifier (carte 21,598 × 20,414 × 1,6, support métal 10,7 × 17,8 × 1,8, carte microSD 13,606 × 15,359 × 0,8 à Z 2,0, broches 0,64 × 11 de Z −8,5 à 2,5, connecteur 2,54 × 17,78 × 2,5 ; boîtes du dessin, épaisseurs choisies sans Frank : aucun modèle libre au même brochage, le module Adafruit 4682 a un autre brochage).
439. ⏳ C6ap : composant `microsd` choisi sans Frank (seul module sur carte du catalogue encore sans paquet, le point 429 étant bloqué). À confirmer.
440. ⏳ C6ap : simulation laissée à l'hôte. Le paquet ne porte que le modèle nommé `microsd` (SPI, SDHC, blocs de 512 o, rôles cd/miso/gnd/sck/vcc/mosi/cs) ; le répondeur SPI (CMD0, CMD8, CMD55/ACMD41, CMD58, CMD17/24, CMD18/25) et la carte FAT16 en mémoire restent dans `SdCardSpiDevice` de Kablix ; `CD` sans signal.
441. ⏳ C6ap : aide FR/EN de Kablix (`microsd.md`) reprise telle quelle avec son image, écarts gardés : `CD` présentée comme « Détection de carte » alors que Kablix ne la simule pas ; bibliothèque `SD` et `sdcard.py` citées (code de l'hôte). Libellé FR « Carte microSD (SPI) » pris dans `i18n.mts` (aucune entrée dans `l10n/bundle.l10n.fr.json`).
442. ⏳ C6ap côté Kablix : remplacer `<kablix-microsd-card>` (type `microsd`) par `microsd.kompix`, sur demande de Frank seulement.
443. ⏳ C6ap : libellé et description du paquet `microsd` en ES/ZH avant publication (EN et FR faits).
444. ⏳ C6aq : validation Béta de `powerbank.kompix` par Frank, et cotes du volume construit à vérifier (choisies sans Frank, prises aux boîtes du dessin) : boîtier 90,677 × 60,452 × 22 aux coins de 7,62, face 88,645 × 58,42 × 0,2, LED de jauge Ø 0,762 × 0,2, prise USB-A 7,631 × 7,458 × 4,5, fiche 10,915 × 9,017 × 6, fils 0,5 × 0,5, bornes 1 × 1 × 1 sous les pattes ; boîte 104,642 × 60,452 × 22,4. Aucun modèle réel libre trouvé.
445. ⏳ C6aq : composant `powerbank` choisi sans Frank (dernier module simple du catalogue sans paquet, le point 429 étant bloqué). À confirmer.
446. ⏳ C6aq : simulation. Porté dans `kompix-core/src/sim.ts` : modèle nommé `powerbank` (capacité utile = capacity / 1000 × 3,7 × 0,85 / U, 5 V tenus jusqu'à vide puis 0, décharge au courant tiré, jauge d'une LED par quart entamé, plafond `maxcurrent` plancher 0,05 A, au-delà « sous-alimenté »). Pas de champ `battery` (la tension ne baisse pas avec la charge). Restent à l'hôte : solveur du circuit, courant de la carte alimentée, court-circuit (batterie grillée, mise en garde), alerte charge basse, traceur, allumage de la jauge.
447. ⏳ C6aq : jauge 3D en décor (`led-1`..`led-4`, `habillage`) : le format n'allume une pièce que pour `led-chain`. Le modèle donne à l'hôte les ids du dessin (`powerbank-LED1`..`powerbank-LED4`, LED1 en bas) et les noms des pièces (`gauge.svg`, `gauge.pieces`). Allumage en 3D à décider par Frank.
448. ⏳ C6aq : aide FR/EN de Kablix (`powerbank.md`) reprise telle quelle avec son image, écarts gardés : catégorie « Divers » dans l'aide (Batteries au catalogue), défauts `2` et `10000` dans l'aide (2,1 et 5000 au catalogue), liens vers `alim.md`, `pca9685.md` et `../USAGE.md` absents du paquet. À corriger côté Kablix si Frank le veut.
449. ⏳ C6aq côté Kablix : remplacer `<kablix-powerbank>` (type `powerbank`) par `powerbank.kompix`, sur demande de Frank seulement.
450. ⏳ C6aq : libellé et description du paquet `powerbank` en ES/ZH avant publication (EN et FR faits).
451. ⏳ C6ar : validation Béta de `picow.kompix` par Frank, et cotes à vérifier sur le plan mécanique officiel (« Raspberry Pi Pico W Datasheet », non relevé) : capot `wifi` 10 × 10 × 1,3 de 31,5 à 41,5 mm du bout USB (5,5 à 15,5 en hauteur), zone d'antenne `antenne` de 44,5 à 51 × 6 à 15 mm, trois points SWD au pas de 2,54 en x = 30 (entre RP2040 et capot), LED en (5,6–7,0 ; 4,6–6,0). Circuit, trous et axes : ceux de `pico` (fiche technique).
452. ⏳ C6ar : `picow` choisi sans Frank pour commencer les variantes de la Pico (la plus différente : module Wi-Fi, antenne). À confirmer ; `pico2` et `pico2w` suivront, un par lot.
453. ⏳ C6ar : la description de `pico.kompix` dit encore « Même gabarit que les Pico W, Pico 2 et Pico 2 W » ; laissée telle quelle pour ne pas changer ses octets. À revoir avec Frank (bump du paquet `pico`).
454. ⏳ C6ar : libellé et description du paquet `picow` en ES/ZH avant publication (EN et FR faits).
455. ⏳ C6as : validation Béta de `pico2.kompix` par Frank, et cotes à vérifier sur le plan mécanique officiel (« Raspberry Pi Pico 2 Datasheet », non relevé) : puce `rp2350` 7 × 7 à la place du RP2040 (22 à 29 mm du bout USB, 7 à 14 en hauteur), LED de 5,6 à 7,0 mm (4,6 à 6,0), trois points SWD de 49,4 à 50,6 mm au pas de 2,54 (7,36 à 13,64), entre les deux trous du bout opposé à l'USB.
456. ⏳ C6as : `pico2` choisi sans Frank comme variante suivante de la Pico, avant `pico2w`. À confirmer.
457. ⏳ C6as : libellé et description du paquet `pico2` en ES/ZH avant publication (EN et FR faits).
458. ⏳ C6at : validation Béta de `pico2w.kompix` par Frank, et cotes à vérifier sur le plan mécanique officiel (« Raspberry Pi Pico 2 W Datasheet », non relevé) : toutes reprises de `picow` (capot `wifi`, zone `antenne`, points SWD en 30 mm, LED), puce `rp2350` à la place du RP2040. Choisies sans Frank.
459. ⏳ C6at : `pico2w` choisi sans Frank comme dernière variante de la Pico (suivant proposé en C6as). À confirmer.
460. ⏳ C6at : libellé et description du paquet `pico2w` en ES/ZH avant publication (EN et FR faits).
461. ⏳ C6au : validation Béta de `arduino-nano.kompix` par Frank, et cotes choisies sans Frank à vérifier sur le plan officiel « Arduino Nano » (docs.arduino.cc, non relevé) : trous Ø 1,78 à 0,05" des bords, première pastille à 0,15" du bout USB, prise mini-USB 9,2 × 7,7 × 4 dépassant de 1,5 mm, `usb-serie` 6 × 6 (posée dessus, dessous sur la vraie carte), `reset` 3,6 × 3 au centre, `atmega328p` 7 × 7 de 26,5 à 33,5 mm, `icsp` 2 × 3 colonnes en 1,5" et 1,6".
462. ⏳ C6au : `arduino-nano` choisi sans Frank (dernière carte du catalogue sans volume, devant `alim`). À confirmer.
463. ⏳ C6au : libellé et description du paquet `arduino-nano` en ES/ZH avant publication (EN et FR faits).
464. ⏳ C6av : validation Béta de `alim.kompix` par Frank, et cotes choisies sans Frank à vérifier : profondeur du boîtier 60 mm, bouton en saillie de 6 mm, prises banane de 8 mm ; échelle du dessin de Kablix 1 px = 0,2646 mm (viewBox 74,083382 mm pour 280 px), et non 0,254 mm de la grille : face de 74,1 × 29,1 mm au lieu de 71,1 × 27,9.
465. ⏳ C6av : `alim` choisi sans Frank (suivant proposé en C6au). À confirmer.
466. ⏳ C6av : libellé et description du paquet `alim` en ES/ZH avant publication (EN et FR faits).
467. ⏳ C6aw : validation Béta de `gbf.kompix` par Frank, et cotes choisies sans Frank à vérifier : profondeur du boîtier 60 mm, boutons en saillie de 6 mm, curseur de 1,5 mm, prises banane de 8 mm ; échelle lue dans le dessin de Kablix : viewBox 160 × 140 px, dessin posé en mm par `matrix(3.7795,…)`, soit 1 px = 0,2646 mm (96 ppp, comme `alim`) ; cadre de 42,33 × 37,04 mm, mais face dessinée (`rect3120`) de 39,16 × 35,19 mm : le boîtier prend la face (+ trait), 39,42 × 35,45 mm, et non le cadre.
468. ⏳ C6aw : `gbf` choisi sans Frank (suivant proposé en C6av). À confirmer.
469. ⏳ C6aw : libellé, description et propriétés du paquet `gbf` en ES/ZH avant publication (EN et FR faits).
470. ⏳ C6ax : validation Béta de `multimetre.kompix` par Frank, et cotes choisies sans Frank à vérifier : profondeur du boîtier 60 mm (comme `alim` et `gbf`), inter en saillie de 5 mm (bague Ø 4,1 de la bascule, levier en décor, non piloté), prises banane Ø 3,767 × 8 mm (grand axe de l'ellipse du dessin) ; échelle lue dans le dessin de Kablix : viewBox 270 × 90 px, dessin posé en mm par `matrix(3.7795,…)` (1 px = 0,2646 mm, 96 ppp) ; le boîtier prend la coque dessinée `rect118-7` + trait, 67,02 × 22,19 mm, et non le cadre de 71,44 × 23,81 mm ; face bleue (teinte du voltmètre : Kablix la passe au vert en ampèremètre, pas le volume).
471. ⏳ C6ax : `multimetre` choisi sans Frank (suivant proposé en C6aw). À confirmer.
472. ⏳ C6ax : libellé, description et propriété du paquet `multimetre` en ES/ZH avant publication (EN et FR faits).
473. ⏳ C6ay : validation Béta de `oscillo.kompix` par Frank, et cotes choisies sans Frank à vérifier : profondeur du boîtier 60 mm (comme `alim`, `gbf` et `multimetre`), boutons Volts/div et s/div en saillie de 6 mm (Ø 5,962, disque du dessin), bouton de déclenchement de 3 mm (2,778 × 6,35), prises banane Ø 3,767 × 8 mm (grand axe de l'ellipse du dessin) ; échelle lue dans le dessin de Kablix : viewBox 230 × 300 px, dessin posé en mm par `matrix(3.7795,…)` (1 px = 0,2646 mm, 96 ppp) ; le boîtier prend la coque dessinée `rect48` + trait, 58,21 × 77,26 mm, et non le cadre de 60,85 × 79,38 mm ; face grise (`#a2a2a2`, teinte claire du dégradé du dessin).
474. ⏳ C6ay : `oscillo` choisi sans Frank (suivant proposé en C6ax). À confirmer.
475. ⏳ C6ay : libellé, description et propriétés du paquet `oscillo` en ES/ZH avant publication (EN et FR faits).
476. ⏳ C6az : validation Béta de `sonde-logique.kompix` par Frank, et épaisseurs choisies sans Frank à vérifier : corps et embase 7 mm, mâchoire 3 mm (z 0,529 à 3,529, au-dessus de la pointe), levier 1 mm sur le dessus (décor) ; pointe métallique de 0,529 mm (largeur du trait de la tige `path944`) ; échelle lue dans le dessin de Kablix : viewBox 80 × 80 px, dessin posé en mm par `matrix(3.7795,…)` (1 px = 0,2646 mm, 96 ppp).
477. ⏳ C6az : volume d'une seule teinte (`#a4de63`, vert du dessin) quelle que soit la voie ; Kablix reteint la pince selon sa voie (gris si elle n'est posée nulle part). Reteinte du volume par voie à décider par Frank.
478. ⏳ C6az : `sonde-logique` choisi sans Frank (suivant proposé en C6ay). À confirmer.
479. ⏳ C6az : libellé, description et propriété du paquet `sonde-logique` en ES/ZH avant publication (EN et FR faits).
480. ⏳ C6az : choix vide « Attribuée à la pose » (EN « Assigned when dropped ») ajouté à la propriété `voie`, en plus des huit couleurs : le format exige que le défaut (vide, comme le catalogue) soit un des choix. À confirmer.
481. ⏳ C6az : aucun `pinRoles` : le vocabulaire existant n'a pas de rôle d'entrée de mesure seule (la patte `G` écoute), aucun rôle inventé. Rôle à créer si Frank le veut.
482. ⏳ C6az : pas de câble dans le volume, faute de câble dans le dessin `grip-fil.svg`. À ajouter si Frank le dessine.
483. ⏳ C6az : écarts voulus avec l'affichage de Kablix : décalage `RECALAGE` de (0,5 ; 0) px non repris (la pointe de la mâchoire dessinée tombe en (10,73 ; 69,25)), tige redessinée en crochet par `remonterTige()` non reprise ; le paquet garde le dessin tel quel, bout de la tige à 0,155 px de la patte (tolérance du script 0,2 px). À trancher si l'éditeur doit reproduire le recalage.
484. ⏳ C6ba : validation Béta de `grove-pico.kompix` par Frank, et hauteurs choisies sans Frank à vérifier : barrettes femelles du socle 8,5 mm, ports Grove 6 mm (boîte du dessin, 4,517 × 11,85), SPI 2,5 mm (broches dressées jusqu'à 8,5 au-dessus de la carte), interrupteur 3,5 mm, curseur 2 mm.
485. ⏳ C6ba : curseur de l'interrupteur placé en position 3V3 (défaut de `pwr`) dans le volume, fixe ; Kablix le déplace selon `pwr`, le dessin du paquet le garde où il est dessiné (côté 5V). À trancher si le volume doit suivre `pwr`.
486. ⏳ C6ba : liaisons internes (socle ↔ ports Grove, rail VCC selon `pwr`) hors du paquet : elles restent calculées par la netlist de Kablix (`grove-shield.mts`). À porter dans le format si un jour le paquet doit les décrire.
487. ⏳ C6ba : aucun `pinRoles` : rien d'applicable dans le vocabulaire existant (rôles de simulation `V+`, `GND`, `Vs`…), aucun rôle inventé. Rôle à créer par Frank si besoin.
488. ⏳ C6ba : `grove-pico` choisi sans Frank (suivant proposé en C6az). À confirmer.
489. ⏳ C6ba : libellé, description et propriété `pwr` du paquet `grove-pico` en ES/ZH avant publication (EN et FR faits).
490. ⏳ C6ba : les quatre trous du port D20 (`gvp-connector116pin` à `119pin`) sont dessinés environ 1 px à gauche de leurs pattes (x ≈ 179 au lieu de 180) ; le script les accepte à 1,1 px (0,3 px pour les autres). À retoucher dans `grove-pico.svg` de Kablix si Frank le souhaite.
491. ⏳ C6ba : la barrette 2 × 3 de droite (trous `gvp-connector120pin` à `122pin` et `129pin` à `131pin`, sans patte dans Kablix) n'est pas construite en 3D. À ajouter si Frank lui donne des pattes.
492. ⏳ C6ba : six références `url(#gvp-clippath…)` du dessin pointent vers des clip-path absents, déjà orphelines dans Kablix ; gardées telles quelles (le script le contrôle).
493. ⏳ C6bb : validation Béta de `breadboard.kompix` par Frank, et hauteur du corps choisie sans Frank à vérifier : 8,5 mm au total (socle plein 5,5 + plateau percé 3, profondeur des trous), trous carrés de 1,016 mm (4 px du dessin), coins droits (le dessin arrondit de 4 px).
494. ⏳ C6bb : bandes internes (colonnes de 5 trous a-e / f-j, rails) hors du paquet : elles restent calculées par la netlist de Kablix (`breadboardStrips`). À porter dans le format si un jour le paquet doit les décrire.
495. ⏳ C6bb : `breadboard` choisi sans Frank (suivant proposé en C6ba). À confirmer. Après lui, plus aucun type du catalogue de Kablix sans paquet : suite de C6 à choisir par Frank.
496. ⏳ C6bb : libellé, description et propriété `size` du paquet `breadboard` en ES/ZH avant publication (EN et FR faits).

## ne pas faire pour l'instant

# v2026.10.0.189 (Kompix Editor) — P31.1 : connecteurs des cartes Arduino Uno et Mega (31/12/2026)

1. ✅ **Marquage des deux côtés** : le nom des broches est écrit sur les deux flancs de chaque connecteur de bord, lisible à l'endroit de chaque côté.
2. ✅ **Bande « DIGITAL (PWM~) »** : de 13 à 0 sur l'Uno.
3. ✅ **Intervalles pleins** : entre 7 et 8, et entre VIN et A0, un pavé de connecteur sans trou.
4. ✅ **Mega** : même défaut, même correction ; deux intervalles de plus (0/14 et A7/A8). Sa bande « PWM » va de 13 à 2, seules broches PWM de ce connecteur : question posée en K43.11.
5. ✅ **Paquets** `arduino-uno` et `arduino-mega` en `2026.12.3`, 274 et 355 ko (246 et 320 avant). Les autres cartes n'ont pas été réécrites. Aucun des deux n'est embarqué dans Kablix : rien à ajouter à P31.24.
6. ✅ **Contrôles** : typage, construction et banc verts ; rendus regardés des deux côtés. Deux essais neufs, en échec sur les anciens paquets.
7. ℹ️ **`npm test` : 36 lignes en échec, pas 8.** Même liste avant et après ce lot (13 dans `kompix-core`, 23 dans `kompix-editor`). Elles touchent l'araignée, `chassis-2-roues`, `led`, mais aussi le bras robot, le bras importé, la planche des composants, l'aide, la photodiode et le phototransistor. Cause probable, non vérifiée : les fichiers modifiés par Frank dans le dossier de travail. À reprendre en P31.9.
8. ℹ️ CHANGELOG et `docs/bibliotheque.md` à jour. Aucun texte d'interface neuf, donc rien à traduire. Pas de `.vsix` : le lanceur de nuit le construit.

# v2026.11.5.539 — Bancs de l'analyseur rouges par moments dans `verify:all` (31/12/2026)

1. ✅ **Choix du lot** : tous les points P30 livrés au départ de la session ; restaient les vieux 🔧 du journal sur `verify:analyseur-sans-declenchement` et `verify:analyseur-zoom`.
2. ✅ **Cause 1, port fixe** : un Chrome tué garde parfois son port. Le suivant écoute alors sur `[::1]`, le banc le cherche 30 s sur `127.0.0.1`, puis « Cannot read properties of null (reading 'find') ». Vu en relançant le même banc coup sur coup.
3. ✅ **Cause 2, page lente** : machine chargée, la page met plus de temps à charger que l'attente prévue. Le banc continuait sans elle ; explication la plus probable de « sessionStorage : Access is denied », non prise sur le fait.
4. ✅ **Correctif** : `scripts/_chrome-banc.mjs`, ouverture et rechargement communs. Port libre choisi par Chrome, attente du document chargé (240 s au plus), message clair sinon. Les deux bancs s'en servent.
5. ✅ **Mesures, `sans-declenchement`** sous 30 processus de charge : 3/6 et 6/9 verts avant, 9/9 après.
6. ℹ️ **Mesures, `zoom`** : son échec d'origine n'a pas été reproduit. Avec un premier délai de 90 s il a échoué dans `verify:all` (page chargée juste après) ; délai porté à 240 s, vert dans le `verify:all` suivant (109 s, contre 18 s seul). Attente de « prêt » allongée ensuite : 3/3 sous charge.
7. ✅ **Contrôles** : typage et construction verts. `verify:all` joué deux fois, 186/193 puis 185/193, les deux bancs du lot verts au second. Rouges du second : `verify:i18n` et `verify:help-bars` (traductions d'avant publication) ; `verify:analyseur-onewire-glisse`, `verify:vue3d`, `verify:exemples-meca`, `verify:paquets3d`, verts rejoués seuls ; `verify:fdc3d` et `verify:relais-marquage`, point suivant.
8. ℹ️ **`verify:fdc3d` et `verify:relais-marquage` rouges dans le dossier de travail** : Frank a enregistré `fin-de-course-3d.projix` et les deux `relais-srd-*.projix` en jouant la recette (09:01 à 09:09). Sur les versions enregistrées dans git : 33/33 et vert. Ses fichiers ne sont pas touchés ; leur remise en état relève de P29.6.
9. 🔧 **Autres bancs à passer sur `_chrome-banc.mjs`** : `analyseur-bits` et `analyseur-onewire-glisse` d'abord (mêmes erreurs vues dans ce lot), puis `-bouton`, `-dht-vue`, `-export`, `-fenetre`, `-marqueurs`, `-profondeur`, `-regle`, `-trames`, `-voies-partagees` et `dictionnaires`.
10. 🔧 **Rouges seulement sous charge, cause à traiter** : `verify:exemples-meca` et `verify:paquets3d` (« Script execution timed out after 1000ms » à la lecture d'un paquet), `verify:vue3d` (« consigne 180° : 300 ms après », mesure en temps réel), `verify:fdc3d` (relevés manquants, au premier `verify:all`).
11. ℹ️ CHANGELOG et recette inchangés : rien de visible pour l'utilisateur. Pas de `.vsix` : le lanceur de nuit le construit.
12. ℹ️ **Lot suivant** : point 1 de Frank en tête de ce fichier (marquage de la carte Arduino) et ses réponses neuves dans la recette, arrivés pendant ce lot.

---

# v2026.11.5.538 — P30.19, page de la recette : réouverture du dernier fichier (31/12/2026)

1. ✅ **Cause** : pas d'erreur avalée. Quatre Chrome rechargés en boucle, chaque étape datée : sur une machine chargée, la relecture (stockage, droits, fichier) prend jusqu'à 9 s. La page restait sur l'accueil sans rien dire, et le banc abandonnait trop tôt (5 à 10 s).
2. ✅ **Vrai défaut trouvé à côté** : la page rouvrait une connexion au stockage à chaque écriture. Un F5 avant la fin faisait oublier le fichier tout juste ouvert. Une seule connexion est gardée, et l'écriture est validée aussitôt.
3. ✅ **Page** : « Réouverture de « … »… » dans la barre pendant la lecture ; un échec affiche sa raison, avec le bouton « Rouvrir ». Ouvrir un autre fichier pendant une lecture lente : c'est lui qui reste, texte et poignée changés ensemble. Essai : recette R.30.
4. ✅ **Banc** : attentes fondées sur l'état de la page (60 s au plus), cinq contrôles neufs avec une lenteur fabriquée.
5. ✅ **Contrôles** : typage et construction verts, `verify:recette` 93/93 ; partie « Images collées » 19/19 six fois, trois bancs à la fois. Contre-épreuve sur la page v537 : quatre des cinq contrôles neufs échouent ; « autre fichier ouvert pendant la lecture » passe aussi sur l'ancienne page, il ne prouve donc pas ce point. `verify:all` non rejoué : le code de l'extension n'est pas touché.
6. ℹ️ CHANGELOG inchangé : la page de recette n'est pas livrée aux utilisateurs. Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.537 — P30.18, Kablix : fin de course en 3D, le bouton rouge suit le levier (31/12/2026)

1. ✅ **Bouton rouge (A10.7d)** : il était fixe, seul le levier tournait et le traversait (jusqu'à 0,81 mm à 90°). Il s'enfonce maintenant dans le boîtier, au contact du levier, et ressort avec lui (`coursePoussoir` dans `src/webview/mecanique/levier.mts`, posé par `calcul3d.mts`). Regardé en capture au repos et à 90°. Essai : recette A21.1.
2. ℹ️ **Paquet `fin-de-course`** : dans son dessin, le poussoir mord de 0,12 mm dans le levier au repos. Kablix le rattrape à l'ouverture ; le paquet n'est pas changé.
3. ✅ **Réponses de Frank** : A10.7f (A, contact à 3° et butée à 6,5° gardés) et A13.4 (A, aide sans lien) notées, rien à changer. A8.3 : ligne dépassée, réponse écrite dans la recette. Sections A8 et A13 traitées, repliées.
4. ✅ **Outil** `scripts/_capture-vue3d.mjs` : option `--camera=x,y,z,cx,cy,cz` pour un gros plan.
5. ✅ **Contrôles** : typage et construction verts, `verify:vue3d` 158 (trois contrôles neufs), `verify:fdc3d` 33, `verify:recette` 88/88 deux fois. Contre-épreuve, course du poussoir forcée à 0 : deux des trois contrôles neufs échouent ; le troisième (« reste au contact ») ne détecte pas ce défaut-là. `verify:all` : 190/193. `verify:i18n` et `verify:help-bars` attendent les traductions d'avant publication ; `verify:analyseur-sans-declenchement` : échec dans le passage groupé, vert rejoué seul.
6. ℹ️ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.536 — P30.17, Kablix : atteindre une LED depuis la vue 3D, boîtier de la LED RVB sur la feuille (31/12/2026)

1. ✅ **LED hors d'atteinte (A10.9)** : la caméra enregistrée dans `led-3d.projix` met les deux LED en haut à droite, là où s'ouvrait le panneau 3D. Cause déduite des coordonnées et des captures, pas reproduite dans la vraie page.
2. ✅ **Panneau 3D** : il s'ouvre dans le coin qui cache le moins les composants reliés au montage (`placerSansCacher`). Déplacé ou redimensionné à la main, il ne bouge plus.
3. ✅ **Clic sur une pièce 3D** : sélectionne son composant sur la feuille. Un glisser (4 px ou plus) tourne la vue sans toucher à la sélection ; rien si la simulation tourne.
4. ℹ️ **Pattes par composant** : le réglage était déjà propre à chaque composant du projet. Frank avait ouvert `led.kompix`, qui change le composant pour tous ; recette A10.9 réécrite. Un montage de Kompix Editor règle lui aussi pièce par pièce : aucune consigne à y déposer.
5. ✅ **LED RVB (A10.9a)** : `finish` n'agissait qu'en 3D. Le dessin de la feuille suit maintenant ; le diffusant garde le dessin d'origine.
6. ✅ **Exemple neuf** `docs/exemples/mecanique/led-rvb-3d` : deux LED RVB, diffusante et transparente à pattes courtes. Feuille et vue 3D regardées en capture.
7. ✅ **Outil** `scripts/_capture-schema.mjs` : dessine aussi la LED RVB.
8. ✅ **Contrôles** : typage et construction verts ; bancs `verify:vue3d` (155), `verify:souris` (78), `verify:proprietes` (81), `verify:exemples-meca` (125) complétés. Contre-épreuve sur l'ancien code : `vue3d` et `proprietes` échouent ; non concluante pour `souris`. `verify:all` : 188/193. `verify:i18n` et `verify:help-bars` attendent les traductions d'avant publication. `verify:vue3d`, `verify:fdc3d` et `verify:realtime` ont échoué dans le passage groupé, puis réussi rejoués seuls. `verify:recette` est instable : 85/86 puis 83/88 sur deux passages, 88/88 sur les autres, dont les quatre derniers sans rien changer. Lignes en échec non relevées ; sans doute le défaut déjà suivi en P30.19.
9. ℹ️ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.535 — P30.13, Kablix : relais SRD, NO au nord et NF au sud (31/12/2026)

1. ✅ **Projets d'essai** `relais-srd-uno` et `relais-srd-pico` : copie du SRD remplacée par celle du paquet `2026.12.4` (pattes, dessin, tensions de 3 à 60 V). Composants, caméra et autres fils inchangés ; seul le fil NO → R2 est retracé, à la hauteur de la nouvelle patte. Les deux schémas ont été regardés en capture.
2. ✅ **Simulation** : rien à changer, elle suit le nom des pattes. Vérifié sur les deux projets : au repos Com–NF, collé Com–NO.
3. ✅ **OMRON (`relais` `2026.12.2`)** : dessin 2D et pattes identiques à la copie des projets, rien à remplacer. NF reste au nord sur l'OMRON (question K41.11).
4. ℹ️ **Paquets 3D embarqués** : ni `relais` ni `relais-srd` ne sont dans la liste nommée par Frank (`scripts/embarquer-paquets3d.mjs`). Rien à y ré-embarquer.
5. ℹ️ **Bibliothèque Kablix de Frank** : elle contient encore le SRD `2026.12.2`, qui passe avant la copie du projet. Pas touchée ; mise à jour demandée en recette A19.1.
6. ✅ **Banc** `verify:relais-marquage` complété (13 contrôles : copies égales au paquet, fil de NO, contacts au repos et collé). Contre-épreuve sur les anciens projets : 7 échecs.
7. ✅ **Outil** `scripts/_capture-schema.mjs` : il écartait en silence les composants de bibliothèque et leurs fils. Il les dessine maintenant, ainsi que transistor, diode, alimentation et relais.
8. ✅ **Contrôles** : typage et construction verts, `verify:recette` 88/88, `verify:paquets3d` 129/129. `verify:all` : 188/193. `verify:i18n` et `verify:help-bars` attendent les traductions d'avant publication. `verify:fdc3d`, `verify:analyseur-sans-declenchement` et `verify:debugvars-e2e` ont échoué dans le passage groupé, puis réussi rejoués seuls. `testkablix/_verify.mjs` : 8 échecs, autant qu'avant le lot, aucun sur ces deux projets.
9. ℹ️ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.534 — P30.10 : parties K non traitées de la recette remises à jour (31/12/2026)

1. ✅ **Relues ligne par ligne** : toutes les parties K non traitées (K10 à K62), comparées au code de Kompix Editor v2026.10.0.188 (lu, pas modifié). Titres, numéros et cases Résultat inchangés, sauf K27 (point 6).
2. ✅ **Noms de l'interface** : « Contraintes » de l'inspecteur → la ligne du lien dans l'arbre ; inspecteur → zone « Propriétés » ; « Cocher Axes » → bouton déjà enfoncé au départ ; `voltage` → « Tension de commande (V) » ; « .kompix vide » → « Nouveau volume 3D ».
3. ✅ **Détails** : étapes numérotées et noms des pièces en K29, K31, K32, K33 ; questions de K29 à K33 et K50.8 en **[A]** / **[B]** ; fichiers précis avec liens en K29 ; version à installer identique partout (v2026.10.0.188 ou plus).
4. ✅ **Deux fichiers d'essai neufs** dans `docs/exemples/recette/` : `essai-montage-neuf.model3d.json` (K15, K16, K48 : rien de lié, celui de Frank a la carte déjà posée et reste intact) et `essai-role-fdc.model3d.json` (K32). Contrôlés avec kompix-core : 4 et 3 pièces placées, trois rôles lus comme annoncé.
5. ✅ **K32 était infaisable** : elle demandait de renommer une pièce, ce que l'éditeur ne sait pas faire. Réécrite sur le fichier fourni ; question neuve K32.3.
6. ✅ **K27.1 et K27.2** : Frank les avait déjà validées. Une case vide en trop en fin de ligne les faisait passer pour non traitées ; retirée, K27 entourée de ses marqueurs « traité ».
7. ✅ **Périmé retiré** : images de l'ancien dôme en K34 (fichiers gardés), « viendront ensuite » en K49, volumes des Pico absents de Kablix en K50.8, relais SRD en K36.11.
8. ℹ️ Les gestes réécrits viennent de la lecture du code : ils n'ont pas été joués à la souris dans Kompix Editor.
9. ✅ **Contrôles** : typage et construction verts. Aucun titre ni aucun numéro perdu, aucune case Résultat changée. `verify:recette` : 88 / 88 dans la plupart des passages, 85 / 86 dans les autres (point 11).
10. ℹ️ CHANGELOG non touché : rien ne change pour l'utilisateur. Pas de `.vsix` : le lanceur de nuit le construit.
11. 🔧 `verify:recette` échoue par moments, partie « Images collées » : après rechargement, la page reste sur l'accueil au lieu de rouvrir la recette. Défaut d'avant ce lot : il se produit aussi avec la recette et le banc de la v2026.11.5.533. Cause non trouvée ; le banc donne maintenant un message clair. Suite en P30.19.

---

# v2026.10.0.188 (Kompix Editor) — P30.16 : le 3MF, format par défaut de l'impression 3D (31/12/2026)

1. ✅ **Export 3MF** (`three-mf.ts` de kompix-core) : une pièce à plat, un bloc de tranches, ou l'ensemble monté. Mêmes triangles que le STL, en millimètres.
2. ✅ **Ensemble** : un objet nommé par pièce, réunis en un seul sur le plateau. Un bloc de tranches (`pneu`, `jante`) reste un seul objet. Un maillage illisible est laissé de côté, et nommé.
3. ✅ **Couleurs** : celle de chaque pièce, et celle de chaque face des pièces importées. Seules les couleurs montrées sont déclarées, pour ne pas réclamer un filament pour rien. Forme choisie en lisant la source de Bambu Studio.
4. ✅ **Boîte d'enregistrement** : 3MF en premier, STL en second, nom en `.3mf` ; l'extension choisie décide.
5. ✅ **Commande et menu ☰** : « Exporter pour l'impression 3D (3MF, STL) ». Identifiant `kompixEditor.exportStl` inchangé.
6. ✅ **Relu par Bambu Studio** 02.09.02.65, en ligne de commande, sans fenêtre : `chassis-2-roues-plaque`, `roue`, `fin-de-course`, `hcsr04` et `servo`. Mêmes triangles, mêmes tailles, aucune réparation.
7. ⏳ **Couleurs dans Bambu Studio** : la ligne de commande ne les applique pas. À voir par Frank à l'écran, recette K62.5 à K62.7.
8. ℹ️ **Limite** : dans un ensemble, Bambu Studio numérote les parties (`roue_2`) au lieu de reprendre leurs noms, pourtant dans le fichier. Choix laissé à Frank, K62.8.
9. ✅ **Essais neufs** : 6 pour le 3MF, 2 pour les noms et les filtres. Contre-épreuve sur une copie de la v2026.10.0.187 : les deux fichiers d'essais échouent, faute des fonctions neuves. Script `verif-3mf.ts` : toute la bibliothèque mécanique exportée, relue et comparée au STL, sans écart. La boîte d'enregistrement elle-même n'a pas été ouverte : essai K62.1.
10. ✅ **Contrôles** : typage, construction et banc verts. `npm test` : 8 échecs, les mêmes qu'au lot précédent (araignée ×5, `chassis-2-roues`, `led` ×2).
11. ✅ **Recette** : K62 neuve ; K52.6 et K52.7 passées au nouveau nom de la commande.
12. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.533 — P30.9 : icône « Recadrer » de Kompix Editor (31/12/2026)

1. ✅ Bouton qui recadre la vue, dans la barre de dessin de la feuille : le dessin de Kompix Editor (quatre coins et un œil) remplace la cible rouge. Fichier neuf `media/recadrer.svg`, tiré du groupe `recadrer` de `media/icones.svg` (lu, pas modifié).
2. ✅ Aide : image `media/BarreDessin.webp` mise à jour avec la nouvelle icône (elle sert à toutes les langues), icône décrite dans `docs/fr/USAGE.md`.
3. ℹ️ Le cube de la vue 3D garde sa cible : `navcube.mts` est identique dans les deux logiciels, il n'y avait rien à reprendre. Choix laissé à Frank, recette A18.3.
4. ℹ️ `media/recentrer.svg` ne sert plus : déplacé dans `A Examiner/media/recentrer.svg`. À Frank de trancher.
5. ✅ Contrôle neuf dans `verify:fdc3d` : le dessin du bouton est chargé et a la taille de l'icône voisine. Contre-épreuve avec un nom d'icône inexistant : il échoue. Il ne reconnaît pas le dessin lui-même, regardé sur une capture.
6. ✅ `verify:all` : 191 bancs verts sur 193. Les deux échecs sont ceux d'avant : `verify:i18n` et `verify:help-bars`, traductions qui attendent la publication.
7. ✅ Consigne P30.16 (écrire le 3MF) déposée pour Kompix Editor : `kompix_editor.40.md`.
8. ⏳ `docs/en/USAGE.md` et les autres langues : décrire l'icône avant publication.
9. ⏳ Pas de `.vsix` : le lanceur en construit un seul en fin de nuit.

---

# v2026.10.0.187 (Kompix Editor) — P30.15 : bulles de Tourner, clic droit d'Aimanter, touche Espace au trou et au coin (31/12/2026)

1. ✅ **Cercle jaune de « Tourner »** : une bulle dit qu'il tourne la pièce dans le plan de l'écran, autour de la direction du regard.
2. ℹ️ **Écart avec la consigne** : les anneaux rouge, vert et bleu n'avaient pas de bulle, seulement les flèches de « Déplacer ». Ils disent maintenant x, y, z.
3. ✅ **Pas de grille et pas d'angle** : sortis de la barre, dans un petit panneau au clic droit sur Aimanter (ou touche Menu, ou Maj+F10). Échap, Entrée ou un clic ailleurs le ferme. La bulle donne les deux valeurs et annonce le clic droit.
4. ✅ **Bord d'un trou** : Espace propose aussi l'autre bout du trou, et les cercles intermédiaires (épaulement, chanfrein). Chaque bulle dit où est le cercle. « Celui du centre » vu par Frank était le cylindre de la paroi.
5. ✅ **Coin d'une pièce** : bouts d'arête d'abord, puis milieux, puis les trois faces, celle sous la souris en tête. Loin du coin, le milieu de l'arête reste premier.
6. ✅ **Défaut trouvé au passage** : basculer Aimanter ou changer le pas d'angle faisait disparaître les poignées jusqu'au prochain mouvement de souris. Corrigé.
7. ✅ **Essais neufs** : cercles d'un trou simple, étagé, chanfreiné, plaque percée ; coin et arête courte ; clic droit, clavier, survol et Espace au banc à vraie souris. Contre-épreuve : les deux essais d'ancrage échouent avec l'ancien `anchor.ts`. Pas de contre-épreuve du banc sur l'ancien code pour le panneau et les bulles, ni d'essai propre au point 6 (vu sur la capture).
8. ✅ **Contrôles** : typage, construction et banc verts. `npm test` : 8 échecs, les mêmes qu'au lot précédent (araignée ×5, `chassis-2-roues`, `led` ×2). Panneau regardé dans les deux thèmes.
9. ✅ **Recette** : K22.2 réécrite et K26.5 remises à ⬜ ; K23.13, K25.17, K25.18, K26.10 et K26.11 neuves ; K3, K25.1, K26.1, K26.2, K26.4 et K26.6 mises à jour.
10. ⏳ Textes neufs traduits en français seulement ; les autres langues attendent.
11. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.532 — P30.8, partie Kablix : barrettes de broches des Pico en 3D (31/12/2026)

1. ✅ **Propriété « Barrettes de broches »** (`headers`) sur Pico, Pico W, Pico 2 et Pico 2 W, section « Aspect en 3D » : « Sans barrettes » au départ, ou « Barrettes soudées, broches vers le bas ». Le dessin et les pattes de la feuille ne changent pas.
2. ✅ **Paquets** `pico`, `picow`, `pico2`, `pico2w` `2026.12.3` embarqués. Ils ne l'étaient pas du tout : sans la bibliothèque, ces cartes n'avaient pas de volume.
3. ℹ️ Ces quatre paquets ajoutent environ 0,9 Mo à l'extension.
4. ✅ **Exemple neuf** `docs/exemples/mecanique/picow-3d/` : une Pico W et une LED qui clignote. C'est le premier exemple 3D à carte Pico ; le générateur sait maintenant en faire (`board`, programme `.py`).
5. ✅ **Vue 3D regardée**, sans puis avec barrettes : deux barrettes noires, broches dorées vers le bas, la carte ne bouge pas.
6. ✅ **Bancs complétés** : `verify:paquets3d` (volume changé par le réglage, pour les quatre cartes), `verify:proprietes` (16 contrôles neufs), `verify:exemples-meca` (exemple neuf). Pas de contre-épreuve sur l'ancien code.
7. ✅ **Contrôles** : typage et construction verts. `verify:all` : 189/193. `verify:clipboard` et `verify:analyseur-sans-declenchement` ont échoué dans ce passage, verts rejoués seuls. `verify:i18n` et `verify:help-bars` : traductions qui attendent la publication, comme avant. `verify:recette` 88/88 et `verify:docs` verts, rejoués seuls.
8. ✅ **Aide et recette** : fiches FR des quatre cartes, `docs/fr/3D-view.md`, CHANGELOG ; recette A17 neuve, introduction de K61 à jour.
9. ⏳ ES, ZH et `docs/en/` : trois textes neufs et les fiches, avant la publication.
10. ✅ **Consigne P30.15 déposée** pour Kompix Editor : `kompix_editor.39.md` (petits points : bulle de Tourner, pas dans Aimanter, touche Espace).
11. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.10.0.186 (Kompix Editor) — P30.14 : panneau de gauche allégé, pièces repliées à l'ouverture (31/12/2026)

1. ✅ **Pièce choisie dans la vue** : son ensemble s'ouvre, sa ligne est choisie et visible, aucune pièce ne se déplie. Axe choisi par sa bille : seule la pièce qui le porte se déplie.
2. ✅ **Pièces repliées à la première ouverture**, et quand une pièce arrive dans le document. L'état changé par l'utilisateur est gardé.
3. ✅ **Fichier déjà ouvert avant ce lot** : l'ancien état ne notait que les branches repliées. Ces replis sont gardés, les autres pièces se replient une fois. L'état neuf va sous une autre clé (`kompixEditor.uiTree2`), l'ancienne n'est plus que lue.
4. ✅ **Trois boutons** à côté du nom « Kompix Editor » : Bibliothèque, Pièces, Propriétés. Zone cachée titre compris, état retenu, `aria-pressed`. Bibliothèque grisé sur un document en lecture seule.
5. ✅ **Titre « Propriétés » repliable**, souris et clavier. Il réunit les réglages de la pièce ou de l'axe, les propriétés du composant et sa forme. Rien de choisi : un message court, la disposition ne bouge pas.
6. ✅ **Hauteurs** : une zone dépliée prend tout le reste, plusieurs se le partagent à parts égales. Les poignées restent, entre deux zones dépliées.
7. ℹ️ **Choix fait sans Frank, qui remplace celui du lot P28.1** : replier une pièce cache ses axes et ses liens, plus les pièces qu'elle porte. Sinon l'araignée repliée ne montrerait que `corps`. Question en K24.22.
8. ✅ **Essais neufs** : arbre d'ouverture, en-tête et zones, partie 36 du banc à vraie souris (choix dans la vue, bille, boutons, titre, hauteurs, fenêtre basse, panneau de 90 px). Contre-épreuve sur l'ancien code : ils échouent.
9. ✅ **Contrôles** : typage, construction et banc verts. `npm test` : 8 échecs, les mêmes qu'au lot précédent (araignée ×5, `chassis-2-roues`, `led` ×2). Rendus regardés dans les deux thèmes, trois zones puis une seule.
10. ✅ **Recette** : K24.7 remise à ⬜, K24.17 à K24.22 neuves, étapes qui supposaient des pièces dépliées mises à jour (K24, K30, K36 et suivantes).
11. ⏳ Quatre textes neufs traduits en français seulement ; les autres langues attendent.
12. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.531 — P30.4 : coller des images dans la recette (30/12/2026)

1. ✅ **Ctrl+V dans une zone de texte** : l'image est écrite dans `recette-images/`, à côté du `.md`, nommée d'après la ligne, la date et l'heure (`K24-7-20261230-231205.png`), jamais par-dessus une autre. La case Résultat reçoit `![…](recette-images/…)`.
2. ✅ **Vignette dans la zone**, posée au curseur ; la frappe continue derrière. Double-clic : image en grand dans un onglet. Retour arrière ou Suppr : retirée de la case, fichier gardé.
3. ✅ **Dossier demandé une seule fois** : le navigateur ne donne pas accès au dossier d'un fichier ouvert. Le choix est retenu avec le fichier récent. Un dossier qui ne contient pas la recette est refusé, rien n'y est écrit.
4. ℹ️ Texte et image ensemble au presse-papiers (tableur) : le texte l'emporte, comme avant. Chrome ou Edge seulement ; ailleurs, un message le dit.
5. ✅ **Banc, partie `images`** : 14 contrôles, vrai Ctrl+V et vrai double-clic, vraies poignées de fichier. Seule la fenêtre de choix du dossier est simulée. Le presse-papiers de Windows n'est pas touché. Contre-épreuve sur l'ancienne page : tous les contrôles échouent.
6. ✅ **Défaut trouvé par ce banc** et corrigé avant livraison : deux collages rapprochés arrivaient dans l'ordre inverse.
7. ✅ **Contrôles** : typage et construction verts, `verify:recette` 88/88, `verify:all` 191/193. Les 2 échecs sont connus : `verify:i18n` et `verify:help-bars`, traductions qui attendent la publication.
8. ✅ **Recette** : R.26 à R.29 neuves, mode d'emploi complété. `recette-images/` versionné, exclu de l'extension. Règle ajoutée à `CLAUDE.md` : ouvrir ces images en lisant les réponses.
9. ℹ️ Rien au CHANGELOG : la recette est un outil interne, l'utilisateur de Kablix n'y voit aucun changement.
10. ✅ **Consigne P30.14 déposée** pour Kompix Editor : `kompix_editor.38.md` (panneau de gauche).
11. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.10.0.185 (Kompix Editor) — P30.13 : relais OMRON et SRD, pattes droites, NO et NF, polices (30/12/2026)

1. ✅ **Pattes droites en 3D** : six pattes de l'OMRON et cinq broches du SRD carrées de 0,5 mm, droites, à leur vraie place, bout au sol, haut entré dans le boîtier. Plus de pli ni de rallonge. L'axe `patte-1` est au bout de B1. Les pastilles du dessin ne bougent pas.
2. ✅ **SRD : NO au nord, NF au sud**, dans le dessin, les pattes, le volume, l'aide et la doc. La simulation suit le nom des pattes : au repos Com touche NF, bobine alimentée il touche NO.
3. ✅ **Tension du SRD** : 5 V par défaut, le choix de Frank ; le script donnait 60.
4. ✅ **Polices** : « OMRON » en Montserrat, « SONGLE » en Tinos italique, licence SIL OFL 1.1, textes dans `docs/licences/`, sources notées dans les deux `SOURCE.md`. Contours extraits par `tools/extraire-marques.py`.
5. ℹ️ **Arimo gardée pour les autres textes** des deux relais : c'est déjà la plus proche des photos. Sur le SRD, elle passe en graisse normale.
6. ✅ **Emblème UL du SRD** : le R à l'envers avait ses faces retournées, corrigé ; il penche maintenant comme sur la photo.
7. ℹ️ **OMRON, NF au nord** : inchangé. La fiche du G5V-1 (vue de dessous, 1 = NF, 10 = NO) donne l'inverse vu de dessus. Question en K41.11.
8. ✅ **Essais neufs** : section et verticalité des pattes, aucune rallonge, NO au nord, `patte-1` au bout de B1, polices de marque, lettre en miroir. Contre-épreuve avec les anciens paquets : les essais des deux relais échouent.
9. ✅ **Paquets** : `relais` `2026.12.2`, `relais-srd` `2026.12.4`, Béta. Planche `recette/tous-les-composants` refaite. Rendus regardés, dessus et dessous.
10. ✅ **Contrôles** : typage, construction et banc verts. `npm test` : 8 échecs, les mêmes qu'au lot précédent (araignée ×5, `chassis-2-roues`, `led` ×2).
11. ✅ **Recette** : K21.1, K21.2, K21.4 et K21.5 remises à ⬜ ; K41.2, K41.6, L6.12 et L6.13 mises à jour ; K41.9 a sa réponse ; K41.11 neuve.
12. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.530 — P30.3 et P30.6, partie Kablix : « palonnier », inscriptions nettes en 3D (30/12/2026)

1. ✅ **« Palonnier »** : la propriété du servo et ses trois valeurs ne s'appellent plus « Bras » ; même mot pour les deux calages du robot araignée. Aide française corrigée (`USAGE.md`, `3D-view.md`). Le nom interne `horn` ne change pas.
2. ℹ️ **Vue 3D de Kablix** : elle n'écrit aucun nom d'axe, rien à y traduire.
3. ✅ **Paquets ré-embarqués** : `servo` `2026.12.1`, `hall` `2026.12.2`, `hcsr04` `2026.12.3`. Rendu non regardé à l'œil : recette A16.
4. ✅ **Retouches en cours de Frank protégées** : `embarquer-paquets3d.mjs` prend la version enregistrée dans git de Kompix Editor, plus le fichier du disque. Sinon la retouche de `led.kompix` partait dans Kablix.
5. ✅ **`montage3d.mts` recopié de Kompix Editor** : P30.12 avait changé l'original (branche « éclaté »), `verify:vue3d` était rouge. Le journal du lot v2026.10.0.184 disait « rien à reprendre » : faux, la copie doit rester identique. Aucun effet visible dans Kablix.
6. ✅ **Essai neuf** dans `verify:servo` : aucun libellé « horn » du catalogue sans « palonnier ». Contre-épreuve : il échoue avec l'ancien dictionnaire.
7. ✅ **P30.13 préparé** : consigne `kompix_editor.37.md` déposée (relais).
8. ✅ **Contrôles** : typage et construction verts, `verify:recette` 74/74. `verify:all` : 188/193, avant la correction du point 5. Rejoués seuls ensuite, verts : `verify:vue3d`, `verify:analyseur-zoom`, `verify:analyseur-sans-declenchement`. Restent `verify:i18n` et `verify:help-bars` (avant publication).
9. ✅ (v2026.11.5.539) **`verify:analyseur-zoom` et `verify:analyseur-sans-declenchement`** : échouaient par moments pendant `verify:all`, verts seuls.
10. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.10.0.184 (Kompix Editor) — P30.12 : blocs gris, vue éclatée, roues de la vue Kablix (30/12/2026)

1. ✅ **Blocs gris (K15.4)** : défaut trouvé et corrigé. Un onglet déplacé dans un autre groupe ou une autre fenêtre repart d'une page vide ; l'extension croyait lui avoir déjà donné les volumes des composants et ne les renvoyait pas : tout restait en boîtes grises, sans message. Elle renvoie maintenant tout.
2. ℹ️ **Ce qui n'est pas prouvé** : que Frank ait vu ce défaut-là. Son fichier `essai-montage.model3d.json` se lit en entier (aucun composant introuvable). Au banc, un montage équivalent (châssis, roues, Uno) reste en couleur à l'ouverture et pendant l'aperçu de « Contraindre ». Si le gris revient, K15.4 demande de noter à quelle étape.
3. ✅ **Vue éclatée (K18.7)** : dans un ensemble fait surtout de composants ou de pièces importées, les pièces s'écartent autour de la pièce punaisée, à défaut autour du centre. La plus lointaine s'écarte de la valeur du curseur, les autres en proportion. Ensembles de plaques : inchangés. Pièces importées incluses : choix de Claude, même cause.
4. ✅ **Vue Kablix (K18.7)** : cause = limite de 20 000 triangles pour toute la scène, une roue en compte 19 076. La limite reste, elle est partagée : les pièces trop lourdes sont simplifiées, couleurs gardées ; sans maillage lisible, la pièce est montrée par sa boîte. Les cartes, absentes elles aussi, sont maintenant dessinées. Deux messages, EN et FR faits.
5. ℹ️ **Copie de `placements()` dans Kablix** : signature et résultat à 0 inchangés, rien à reprendre. Seule la branche « éclaté » diffère désormais.
6. ✅ **Essais neufs** : `rechargement.test.ts` (vrai code de l'extension, VS Code simulé), éclaté de composants dans `montage.test.ts`, pièces trop détaillées dans `kablix-view.test.ts`. Contre-épreuve : ils échouent sur l'ancien code. Section 35 ajoutée au banc (montage réel, vraie souris).
7. ✅ **Contrôles** : typage, construction et banc verts. `npm test` : 8 échecs, les mêmes qu'au lot précédent (araignée ×5, `chassis-2-roues`, `led` ×2).
8. ✅ **Recette** : K15.4 et K18.7 remises à ⬜, étapes réécrites.
9. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.529 — P30.2 : dessin de Frank sur le bouton de la vue 3D (30/12/2026)

1. ✅ **Bouton « 3D » de la barre** : le cube bleu entre deux flèches jaunes remplace le texte, à la taille des icônes voisines. Rendu regardé sur fond sombre et clair. Toujours absent quand le projet n'a pas de montage.
2. ✅ **`media/vue3d.svg`** : extrait de `media/icones.svg`, qui n'est ni modifié ni enregistré (retouches de Frank en cours).
3. ✅ **Aide française** : le bouton est décrit par son dessin (`USAGE.md`, `3D-view.md`).
4. ✅ **Essais neufs** dans `verify:fdc3d` (32/32) : bouton absent sans montage, dessin chargé, bonne taille. Contre-épreuve : ils échouent avec l'ancien bouton texte et sans la règle de masquage.
5. ✅ **P30.12 préparé** : consigne `kompix_editor.36.md` déposée. Cause de la vue éclatée lue dans le code ; pour les blocs gris et les roues absentes, seulement des pistes.
6. ✅ **Contrôles** : typage et construction verts, `verify:recette` 74/74. `verify:all` : 190/193. `verify:ascenseur` échoue pendant `verify:all`, vert rejoué seul ; restent `verify:i18n` et `verify:help-bars` (avant publication).
7. ✅ (v2026.11.5.526) **`verify:ascenseur`** : échec sur machine chargée. `verify:fdc3d` et `verify:analyseur-sans-declenchement`, en échec au lot précédent, sont passés cette fois.
8. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.10.0.183 (Kompix Editor) — P30.11 : la catégorie « Mécanique » est revenue dans la bibliothèque (30/12/2026)

1. ✅ **Rangement** : un paquet d'un dossier de Frank qui remplace un paquet livré prend la catégorie de celui-ci (Mécanique, Cartes, Électronique). C'est toujours le paquet de Frank qui est lu. « Ma bibliothèque » ne garde que les types que l'extension ne livre pas ; vide, elle ne s'affiche pas. Réglages VS Code non touchés.
2. ✅ **Bulle** : dernière ligne « Votre version, lue dans vos dossiers de bibliothèque ». Texte EN et FR faits, description du réglage `kompixEditor.libraryFolders` mise à jour.
3. ✅ **Second défaut trouvé et corrigé** : un paquet de l'utilisateur sans volume faisait disparaître le paquet livré du même type.
4. ✅ **Essais neufs** dans `library.test.ts` : dossier qui double tous les paquets de `components/meca`, paquet illisible, paquets sans volume. Contre-épreuve : ils échouent sur l'ancien code. Le banc joue maintenant le cas de Frank (dossier en double) et lit la bulle.
5. ✅ **Contrôles** : typage, construction et banc verts. `npm test` : 8 échecs, les mêmes avant et après le lot (araignée ×5, `chassis-2-roues`, `led` ×2).
6. ✅ **Recette** : K17.2, K24.9 et K24.12 remises à ⬜, étapes réécrites.
7. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.528 — P30.1 : bouton des explications de défaut tout rouge (30/12/2026)

1. ✅ **Bouton ⚠ de la barre de simulation** : fond rouge `#e01b24` (celui du dessin de Frank), triangle jaune, plus de contour ni de blanc autour. L'icône remplit le bouton : le triangle est un peu plus grand. Coupé, le bouton s'assombrit comme avant. Rendu regardé en thèmes sombre et clair.
2. ✅ **`media/erreur.svg`** : contour dégradé du carré retiré. `media/icones.svg` (retouches de Frank) non touché : une nouvelle extraction ramènerait le contour, c'est noté dans le fichier.
3. ✅ **Essai neuf** dans `verify:selection` ; contre-épreuve : il échoue sur l'ancien style.
4. ✅ **`verify:volumes`** recalé sur P30.8 : le volume des quatre Pico de Kompix Editor est maintenant calculé, le banc attendait encore un volume fixe (4 échecs). Kablix lit ces paquets sans changement.
5. ✅ **P30.11 préparé** : cause trouvée (réglage de bibliothèque de Frank qui masque les paquets livrés), consigne `kompix_editor.35.md` déposée.
6. ✅ **Contrôles** : typage et construction verts, `verify:selection` 208, `verify:recette` 74/74. `verify:all` : 188/193. Rejoués seuls, `verify:fdc3d` et `verify:analyseur-sans-declenchement` sont verts, `verify:volumes` aussi une fois recalé ; restent `verify:i18n` et `verify:help-bars` (avant publication).
7. ✅ **`verify:fdc3d` et `verify:analyseur-sans-declenchement`** : échec pendant `verify:all`, verts seuls. Le second corrigé en v2026.11.5.539 ; `verify:fdc3d` suivi au point 10 de ce lot-là.
8. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.10.0.182 (Kompix Editor) — P30.8 : barrettes de broches au choix sur les Pico (30/12/2026)

1. ✅ **Réglage « Barrettes de broches »** (`headers`) sur `pico`, `picow`, `pico2` et `pico2w` (paquets `2026.12.3`) : « Sans barrettes » (départ, volume identique à avant) ou « Barrettes soudées, broches vers le bas ». Libellés EN et FR faits.
2. ✅ **Barrettes du catalogue de briques** (`barretteMale`) : 2 × 20 broches au pas de 2,54, plastique contre le dessous de la carte, bouts à 8,5 mm dessous, 40 soudures dessus. Pattes, noms et axes d'origine inchangés.
3. ✅ **Axe de plus avec barrettes, `enfichage`** : dessous du plastique. Niveau contrôlé sur la platine d'essai (axe `dessus`) et sur le Grove Shield pour Pico (axe `socle`) : plastique posé, bouts des broches sans toucher le fond.
4. ℹ️ **Platine d'essai : décalage de 1,016 mm en Y.** Sur la moyenne et la grande, la rainure n'est pas au milieu du dessin. Après la liaison, le niveau et les colonnes sont justes, mais les broches tombent entre deux rangées ; décalée de 1,016 mm, chaque broche est dans un trou. Écrit dans la description des paquets. Question posée en K61 : ajouter un axe à la platine. Mini non contrôlée (décalage calculé : 0,508 mm).
5. ℹ️ **Grove Shield pour Pico** : son dessin est au pas de 2,646 et non 2,54. Hauteur juste, mais les broches ne tombent pas toutes en face des trous du shield. Rien changé.
6. ℹ️ **Conséquence** : le volume de ces quatre paquets est maintenant calculé, comme le relais et la platine. Ouvert seul, il n'est plus modifiable à la main ; seul le réglage change.
7. ✅ **Choix fait sans Frank** : réglage posé aussi sur Pico 2 et Pico 2 W, qui partagent le même dessin de carte.
8. ✅ **Essais neufs** : `pico-barrettes.test.ts` (12). Contre-épreuve sur les paquets d'avant : les 12 échouent. Uno, Mega et Nano reconstruits à l'octet près.
9. ✅ **Contrôles** : typage, construction et banc verts. `npm test` : 8 échecs, les mêmes qu'au lot .181. Images regardées : Pico et Pico W sans et avec barrettes, dessus et dessous, Pico W sur la platine et sur le Grove Shield.
10. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.10.0.181 (Kompix Editor) — P30.7 : une carte = une seule ligne dans l'arbre des pièces (30/12/2026)

1. ✅ **Carte ou module posé** : une seule ligne, sans ses axes. Leurs billes restent cliquables dans la vue (bouton Axes). Les composants posés sur la carte restent indentés sous elle.
2. ✅ **Liaisons et contraintes d'une carte** : rangées sous l'AUTRE pièce. Elles restent sous la carte si l'autre pièce est aussi une carte, ou n'existe plus : rien ne disparaît.
3. ✅ **Paquet d'une carte ouvert seul** : ensemble replié à l'ouverture, la flèche montre tous les morceaux. Le choix (replié ou déplié) est retenu pour ce fichier. Un paquet dont l'arbre a déjà été replié en partie garde son état.
4. ✅ **Choisir la carte dans la vue** : elle était déjà une seule pièce, un clic la prend en entier. Prouvé à la vraie souris.
5. ℹ️ **Choix fait sans Frank, la liste des « cartes »** (`isCard`, `library.ts`) : Uno, Mega, Nano, les quatre Pico, Grove Shield Uno et Pico, platine d'essai, PCA9685, et les modules HC-SR04, PIR, inclinaison, flamme, gaz, lumière, son, battement, NTC, joystick, LCD, OLED, ILI9341, microSD. Pas les autres (LED, relais, servo, roue, châssis, instruments) : ils gardent leurs axes. Question posée en K60.
6. ℹ️ **Conséquence** : un axe de carte ne se choisit plus par la liste, seulement par sa bille.
7. ✅ **Kablix** : aucune arborescence dans la vue 3D, rien à changer (constat sous P30.7).
8. ✅ **Essais neufs** : `tree.test.ts` (2), `library.test.ts` (1), banc section 34 (7 contrôles). Contre-épreuve, règle neutralisée : 4 de ces 7 contrôles échouent. Les 3 autres (composant posé, roue, clic dans la vue) passaient déjà : ils gardent l'existant.
9. ✅ **Contrôles** : typage, construction et banc verts. `npm test` : 8 échecs, les mêmes qu'au lot .180. Images de l'arbre regardées.
10. ⏳ La réouverture d'un paquet dans un vrai VS Code (état retenu) n'est pas essayée : à voir en K60, étape 5.
11. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.10.0.180 (Kompix Editor) — P30.6 : inscriptions en vraies lettres pleines, logo Raspberry Pi vectoriel (30/12/2026)

1. ✅ **Cause** : chaque lettre était faite de traits posés bout à bout, prolongés à leurs bouts ; les angles débordaient. Une lettre est maintenant une seule surface, percée de ses trous.
2. ✅ **Police Arimo** (SIL Open Font License 1.1), normale et grasse, aux largeurs d'Arial. Licence dans `docs/licences/Arimo-OFL.txt`. Contours extraits par `tools/extraire-contours.py`.
3. ✅ **Vrai logo Raspberry Pi** sur les quatre Pico, d'après le tracé de Wikipédia, en une couleur. Source notée dans `docs/briques.md`.
4. ⏳ **Logo, à trancher par Frank avant publication** : il n'est PAS libre. La page de Wikipédia dit « Copyright – utilisation restreinte », marque déposée, et conseille de ne pas le réutiliser sans précaution. Le garder (avec la mention écrite) ou revenir à un dessin neutre : question posée en K59.
5. ✅ **23 paquets refaits**, tous Béta : Uno, Mega, Nano, quatre Pico, Grove Shield Uno, platine d'essai, PCA9685, relais OMRON et SRD (même police, le reste attend P30.13), DHT22, PIR, flamme, lumière, gaz, son, NTC, battement, inclinaison, HC-SR04, Hall. Ne changent que les maillages d'inscription et la version : pattes, axes, aide et simulation contrôlés identiques. Planche `recette/` et projets des deux bras robots refaits avec.
6. ℹ️ **Poids des paquets** (Ko, avant → après) : Uno 178 → 246, Mega 214 → 320, Nano 86 → 111, Pico 145 → 200, Pico W 151 → 213, Pico 2 143 → 196, Pico 2 W 148 → 205, Grove Uno 203 → 260, PCA9685 326 → 364, relais SRD 104 → 149, relais OMRON 43 → 52, platine d'essai 45 → 64, HC-SR04 497 → 508 ; les autres, de 1 à 12 Ko de plus.
7. ℹ️ **Temps de chargement** (Chrome sans carte graphique, mesure à ± 10 % environ) : Uno 773 → 767 ms, Mega 731 → 886, Nano 436 → 406, Pico 690 → 677, Pico 2 W 647 → 647. Seule la Mega ralentit (92 000 → 126 000 triangles). Une image : moins de 0,5 ms, comme avant. Les autres composants n'ont pas été mesurés avant.
8. ✅ **Images regardées**, en gros plan : Uno, Mega, Nano, Pico, Pico 2 W, DHT22, son, gaz, PCA9685, Grove Uno, les deux relais, platine d'essai, lumière. Lettres nettes, rien ne déborde. Reste une petite jointure au croisement du signe infini d'Arduino : ce n'est pas du texte, pas traitée.
9. ✅ **Essais neufs** : `lettres.test.ts` (aucun point de l'encre couvert deux fois) et un essai dans `briques.test.ts`. Contre-épreuve sur le code d'avant : échec, 922 points sur 3 471 couverts deux fois pour le seul « A ».
10. ✅ **Contrôles** : typage, construction et banc de la visionneuse verts. `npm test` : 8 échecs, tous connus (araignée ×5, `chassis-2-roues`, `led` ×2). Les deux de la planche des composants sont réparés.
11. ℹ️ **`components/relais-srd.kompix`, retouché par Frank** : inscriptions neuves dans son fichier, sa bobine 5 V gardée. L'enregistrement git contient la version du script (60 V) : la retouche de Frank reste à lui, non enregistrée. `led.kompix` pas touché.
12. ℹ️ **Erreur de ma part, réparée au mieux** : un script lancé avec un mauvais dossier a écrasé `Kablix-mecatronique/relais-srd.kompix` (racine, non suivi par git). Remis depuis git, enregistrement `2d095b2` de Kompix Editor, la version en vigueur à l'heure où ce fichier avait été écrit. Sans doute identique, mais l'original n'existe plus : impossible à prouver. Si Frank y avait fait une retouche, elle est perdue.
13. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.10.0.179 (Kompix Editor) — P30.5 : export FreeCAD d'une pièce et de l'ensemble (30/12/2026)

1. ✅ **Commande « Exporter vers FreeCAD (.FCStd) »** : menu ☰, à côté des exports laser et STL, et palette de commandes. Elle propose l'ensemble entier, un bloc fait de tranches (`jante`, `pneu`), ou une pièce seule. FreeCAD n'a pas besoin d'être installé.
2. ✅ **Ensemble** : un objet par pièce, avec son nom, sa couleur, sa transparence et sa position. Un composant de bibliothèque arrive en groupe, avec ses pièces dedans. Deux pièces de même nom sont numérotées.
3. ✅ **Vrais solides** pour les pièces calculées ; un trou rond est un vrai cylindre. **Maillage** pour les pièces importées (GLB, STL, STEP…). C'est dit dans `docs/fabrication.md`.
4. ✅ **Contrôle avec FreeCAD 1.1.4** (`scripts/verif-freecad.ts`) : 81 documents (78 composants de la bibliothèque, l'araignée et les deux bras), 637 solides. Aucune faute : formes valides, nombre d'objets, volumes à 5 % près, positions à 0,3 mm près. Images de l'araignée, d'un bras robot, du châssis, de la roue et de l'Arduino Uno regardées.
5. ✅ **Défaut trouvé en route** : la carte du `grove-pico` a un aller-retour d'un micron dans son contour, FreeCAD la refusait. L'export nettoie ces contours ; le paquet n'est pas changé.
6. ✅ **Essais neufs** : `freecad.test.ts` (7), `freecad-export.test.ts` (2), et la commande dans l'essai du menu. Contre-épreuve sur le code d'avant : l'essai du menu échoue faute de commande ; les deux fichiers neufs ne se chargent pas, leur module n'existant pas encore.
7. ✅ **Contrôles** : typage, construction et banc de la visionneuse verts. `npm test` : les 10 mêmes échecs qu'au lot précédent, aucun de plus.
8. ℹ️ **Limites** : un arrondi reste fait de petits côtés droits. Contraintes, liaisons et axes ne sont pas exportés : les pièces sont à leur place, sans lien entre elles. FreeCAD signale des défauts sur certains maillages importés (surfaces pas fermées) ; ils s'affichent quand même.
9. ⏳ **Pas essayé** : les fenêtres de choix et d'enregistrement dans VS Code même. C'est l'objet de K58.
10. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.10.0.178 (Kompix Editor) — P30.3 : « horn » des servos affiché « palonnier » (30/12/2026)

1. ✅ **Affichage** : en français, l'axe `horn` se lit « palonnier » dans la liste des axes, la bulle des billes, l'inspecteur (titre, nom, noms proposés, « Emboîter sur », cibles d'alignement), les contraintes, les étapes de « Liaison », la légende des degrés de liberté et la « Vue Kablix ». `horn_2` donne `palonnier_2`. Passe par la table de traduction : « horn » en anglais.
2. ✅ **Nom interne inchangé** : fichiers, montages et simulation gardent `horn`. « palonnier » tapé dans le champ Nom enregistre `horn`. Si l'ensemble a déjà un axe `horn`, le mot tapé est gardé tel quel.
3. ✅ **Paquet `servo` en `2026.12.1`** : sa description française dit « palonnier ». Rien d'autre ne change dedans, il reste Béta. Aucun autre paquet ne montrait « horn » en français. `led` et `relais-srd`, retouchés par Frank, n'ont pas été touchés.
4. ✅ **Guides des deux bras robots** : « axe `palonnier` du servo ».
5. ℹ️ **Deux « palonnier » possibles** : le fémur et le tibia du robot araignée ont déjà un axe qui s'appelle vraiment `palonnier`. Quand deux lignes d'une liste de choix seraient identiques, la pièce qui porte l'axe est ajoutée.
6. ℹ️ **Autres noms d'axes, montrés tels quels, non traités** : `pose`, `faisceau`, `pivot`, `arbre`, `alesage`, `moyeu`, `roue-g`, `roue-d`, `roue-folle`, `moteur-gauche`, `moteur-droit`, `fixation-1`, `hanche-…`, `genou`, `pointe`, `patte-1`. Ils sont déjà en français ; c'est en anglais qu'ils ne sont pas traduits.
7. ✅ **Essais neufs** : `axis-label.test.ts` (5) et section 33 du banc (9, vraie souris sur la bille). Contre-épreuve sur le code d'avant : 2 et 7 échecs. Image du servo regardée.
8. ✅ **Contrôles** : typage, construction et banc de la visionneuse verts. `npm test` : 10 échecs, exactement les mêmes 10 qu'avant toute modification (araignée ×4, `araignee.kompix`, `chassis-2-roues`, `led` ×2, planche des composants ×2). La consigne en annonçait 9.
9. ℹ️ **Piège relevé** : `build-meca.ts` refait tous les paquets mécaniques et retire l'axe `axe1` que Frank a ajouté à `chassis-2-roues.kompix`. C'est arrivé pendant ce lot ; le fichier a été remis aussitôt, identique à la version enregistrée. À savoir avant de relancer ce script.
10. ⏳ Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.527 — Trois bancs instables fiabilisés : analyseur I²C, netcache, recette (30/12/2026)

1. ✅ **`verify:analyseur-i2c-pose`** : banc figé au démarrage, avant même l'ouverture de Chrome, deux fois sur les trois premiers lancements du lot (43 s la troisième fois, puis 5 à 8 s). Cause très probable : ses fichiers étaient dans `V:\Temp`, et esbuild liste tous les dossiers parents de ce qu'il lit (relevé : « Read 26282 entries for directory V:\Temp »), sur un disque dur lent. Blocage à froid non reproduit à volonté. Le banc travaille maintenant dans `node_modules/.cache-i2c-pose/` (plus aucune lecture de `V:`), sur un port libre, ferme Chrome proprement et le tue s'il se fige. 12 lancements simultanés : 12 réussites (l'ancien banc y arrivait aussi : la charge seule n'était pas en cause).
2. ✅ **`verify:netcache`** : les deux vitesses étaient mesurées l'une après l'autre, donc pas sous la même charge. Tranches courtes et alternées, la meilleure de chaque côté. Sous charge, sur 18 lancements : rapport de 2,3 à 8,2 avant, de 4,1 à 7,3 après (seuil 2, inchangé). Contre-épreuve sans le cache : 0,9, le banc échoue bien.
3. ✅ **`verify:recette`** : Chrome était lancé sans délai limite ; un exemplaire du banc attendait depuis 00:11. Délai de 120 s, un second essai avec un profil neuf, puis échec franc. Éprouvé avec `DELAI_CHROME=300` : échec en 2 s.
4. ✅ **Vieux 🔧 du journal soldés** après vérification : aimant au retour (fait en v2026.11.5.500), paquet réenregistré sans volume 3D (fait en v2026.11.5.428), deux ménages de la recette (faits à la cinquième relance du 23/12).
5. ✅ **Contrôles** : typage et construction verts, `verify:recette` 74/74. `verify:all` : 190/193 ; ne restent que les rouges connus `verify:relais-marquage` (recette K36.11), `verify:i18n` et `verify:help-bars` (avant publication).
6. ℹ️ Processus restés ouverts depuis 00:06, pas lancés par ce lot et pas touchés : le `verify:recette` bloqué (node 95900, 93356, 89036) et son Chrome sans fenêtre (84060). Ils peuvent être arrêtés.
7. ℹ️ Une trentaine d'autres bancs placent encore leur faux module `vscode` dans `V:\Temp` : verts, mais ralentis à froid. Vider `V:\Temp` (26 000 entrées) les accélérerait sans doute tous. Sous forte charge, quelques dossiers `essai-*` peuvent rester dans `node_modules/.cache-i2c-pose/` ; le banc les efface au lancement suivant, passé une heure.
8. ℹ️ Rien de visible pour l'utilisateur : rien au CHANGELOG, pas d'essai à faire.
9. ⏳ Pas de `.vsix` : le lanceur de nuit le construit en fin de nuit.

---

# v2026.11.5.526 — Bancs intermittents fiabilisés, modèles de simulation dans la spécification (30/12/2026)

1. ✅ **`verify:picow-led`** : la contre-épreuve s'arrêtait après quatre bascules de GP25. Or GP25 est aussi la broche de sélection de la puce Wi-Fi : le pilote l'agite avant la première ligne du programme. Elle s'arrête maintenant sur le journal série. La LED n'avait jamais été vue allumée, le logiciel est hors de cause. Machine chargée (14 bancs en parallèle) : 14 échecs sur 14 avant, 14 réussites sur 14 après.
2. ✅ **`verify:ascenseur`** : trois causes. Profil de Chrome réutilisé d'un lancement à l'autre, encore verrouillé par le précédent (Chrome sort, code 21, ou reste muet) : profil neuf et port libre à chaque ouverture. Première lecture après 500 ms fixes : le banc attend la page. Flèche maintenue « 800 ms », bien plus en charge : relâchée sur la position atteinte. Dernière version, sous la même charge : 10 réussites sur 10 (25 sur 25 juste avant le déplacement des profils dans `node_modules/.cache-ascenseur/`).
3. ✅ **Spécification, modèles de simulation de Kompix Editor** (`docs/systeme_specification.md`) : une puce par modèle au lieu d'un seul paragraphe. Ajoutés : `microsd`, `powerbank`, le `nmos` de `bjt`, et les champs `watts`, `pullIn`, `com` et les tensions du SRD pour `relais`. Les 17 points « à reporter dans la spécification » de la liste sont soldés.
4. ✅ **`verify:docs`** : contrôle neuf, tout modèle de `SIM_MODELS` doit être cité dans la spécification (sauté sans le dépôt voisin). Contre-épreuve sur l'ancienne spécification : il échoue et nomme `microsd` et `powerbank`.
5. ✅ **Contrôles** : typage et construction verts, `verify:docs` 42, `verify:recette` 74. `verify:all` : 188/193 ; rouges connus `verify:relais-marquage` (recette K36.11), `verify:i18n` et `verify:help-bars` (avant publication) ; `verify:analyseur-i2c-pose` (banc figé au démarrage) et `verify:netcache` (mesure de vitesse) rouges dans la passe complète, verts rejoués seuls. Les profils de `verify:ascenseur` ont été déplacés après cette passe, le banc rejoué ensuite.
6. ℹ️ Rien de visible pour l'utilisateur : rien au CHANGELOG, pas d'essai à faire.
7. ℹ️ Restent dans `V:\Temp` environ 100 dossiers `kablix-ascenseur-*`, laissés par les essais de ce lot. Ils peuvent être effacés ; le banc n'écrit plus à cet endroit.
8. ⏳ Pas de `.vsix` : le lanceur de nuit le construit en fin de nuit.

---

# v2026.11.5.525 — P29.8, suite : quatre paquets 3D ré-embarqués (30/12/2026)

1. ✅ **`led`, `rgb-led`, `photodiode` et `phototransistor`** remplacés dans `media/paquets3d/` (`2026.12.2` pour les deux premiers, `2026.12.3` pour les deux autres). Comparés entrée par entrée aux anciens : seuls l'aide française et le numéro de version changent, le volume est identique. Les dix autres étaient à jour.
2. ℹ️ Rien de visible pour l'utilisateur : Kablix ne lit que le volume de ces paquets, l'aide affichée vient de `docs/`. Donc rien au CHANGELOG et pas d'essai à faire.
3. ✅ Point 3 du journal v2026.10.0.177 (liens entre fiches retirés de neuf aides) porté dans la recette, question A13.4 : il n'était écrit que dans le todo.
4. ✅ **Contrôles** : typage et construction verts, `verify:paquets3d` 97 et plus aucune copie en retard, `verify:vue3d` 152, `verify:volumes` 146, `verify:proprietes` 58, `verify:docs` 41, `verify:recette` 74. `verify:all` non rejoué (aucun code modifié).
5. ⏳ Pas de `.vsix` : le lanceur de nuit le construit en fin de nuit.

---

# v2026.10.0.177 (Kompix Editor) — P29.8 : aide française des paquets recalée sur les fiches de Kablix (30/12/2026)

1. ✅ **22 paquets refaits par leur script de conversion**, avec les fiches de `Kablix-mecatronique`. Comparés entrée par entrée aux anciens : seuls `help/fr.md` et la version changent, `led` compris. Versions : `2026.12.0` pour `keypad`, `button` et `button-6mm` ; `2026.12.1` pour `alim`, `dht11`, `dht22`, `gbf`, `heartbeat`, `multimetre`, `ntc-temp`, `oled-ssd1306`, `oscillo`, `powerbank`, `sonde-logique` et `transistor` ; `2026.12.2` pour `ldr`, `led`, `led-ring`, `neopixel-matrix` et `rgb-led` ; `2026.12.3` pour `photodiode` et `phototransistor`. Béta gardé partout.
2. ✅ **Liens de ces 22 aides** : images et courbe de `ldr` présentes dans le paquet, aucun chemin vers `docs/img/`. Les renvois vers une autre page (`alim.md`, `../USAGE.md`…) gardent leur texte et perdent leur lien (`packages/kompix-core/scripts/lib/aide.ts`), dans `alim`, `dht11`, `gbf`, `ldr`, `oscillo`, `photodiode`, `phototransistor`, `powerbank` et `sonde-logique`.
3. ✅ **Confirmé par Frank** (recette A13.4, réponse A : laisser sans lien) : dans Kablix, un renvoi entre fiches (`[alimentation](alim.md)`) ouvrait bien l'autre fiche depuis l'aide d'un paquet ; seul `../USAGE.md` y était mort. La consigne (aucun lien vers une page absente du paquet) retire donc une navigation utile dans ces neuf aides. L'aide EN de tous les paquets et l'aide FR de `araignee`, `ntc`, `patte`, `pca9685`, `pot-rot2` et `ptc` (hors lot) gardent leurs liens. Retour possible : ne plus appeler `liensAide` et refaire les neuf paquets.
4. ✅ **Essai neuf `aide-fiches.test.ts`** : aide française de tous les paquets comparée aux fiches, et chaque image citée présente dans le paquet. Sauté si le dépôt voisin est absent. Contre-épreuve sur les paquets d'avant le lot : il échoue et nomme les 22.
5. ℹ️ **Cités dans l'aide, absents du paquet** (rien ajouté) : `etiquette` (`alim`, `gbf`, `multimetre`, `oscillo`, `powerbank`, `sonde-logique`), `fenetre` (`sonde-logique`), `angle` (`dht11`, `transistor`), `ref` (`transistor`).
6. ℹ️ **Dans le paquet, absents de l'aide** : `symbol` (`transistor`) est un réglage du paquet, donc visible dans l'inspecteur de Kompix Editor. `pixels` (`led-ring`), `cols` et `rows` (`neopixel-matrix`) n'y sont pas : ce sont des attributs fixes, que l'inspecteur n'affiche pas (il ne lit que `params`). Même cas pour `model` (`dht11`, `dht22`), `bpm` (`heartbeat`), `temperature` (`ntc-temp`), `voltage` (`powerbank`) et `accroche` (`sonde-logique`). Constat fait en lisant le code, pas à l'écran.
7. ✅ `docs/bibliotheque.md` : versions à jour, et la ligne « aucun paquet n'embarque de fiche » limitée aux paquets mécaniques. `recette/tous-les-composants.model3d.json` refait : seules les 22 versions changent.
8. ✅ **Contrôles** : typage, construction et banc de la visionneuse verts ; `npm test` : les 9 échecs connus (K36.11), pas un de plus.
9. ℹ️ Pas de section dans la recette : Kompix Editor n'affiche l'aide nulle part. Elle se lit dans Kablix.
10. ⏳ Aide EN des paquets : avant publication, avec les fiches EN. Pas de `.vsix` : le lanceur de nuit le construit.

---

# v2026.11.5.524 — Fiches d'aide françaises : propriétés exactes (30/12/2026)

1. ✅ **25 fiches de `docs/fr/composants/` recalées sur le catalogue** : propriétés inexistantes retirées (`led`, `button`, `button-6mm`, `neopixel-matrix`, `led-ring`, `ntc-temp`, `heartbeat`), réglages oubliés ajoutés (`servo`, `transistor`, `npn`, `pnp`, `keypad`, `sonde-logique`, `alim`, `gbf`, `multimetre`, `oscillo`, `powerbank`), valeurs de départ de `powerbank` rectifiées. Ce qui se règle au curseur ou à la souris en simulation est dit dans la ligne (`dht11`, `dht22`, `hcsr04`, `ldr`, `photodiode`, `phototransistor`, `oscillo`). Essais : recette A13.2 et A13.3.
2. ✅ **Fiche `oled-ssd1306` réécrite** : broches I²C et SPI, propriété `pins`. Elle ne décrivait que le SPI. Essai : recette A13.1.
3. ✅ **`verify:docs` compare les fiches au catalogue** (`scripts/verify-docs.mjs`) : propriété inexistante, réglage oublié, valeur par défaut numérique fausse. Contre-épreuve sur les fiches d'avant le lot (`--fiches=<dossier>`) : les trois contrôles échouent.
4. ✅ Points 105 et 137 soldés : les deux modèles étaient déjà dans la spécification.
5. ⏳ Fiches EN, ES et ZH à recaler de la même façon avant publication ; le contrôle ne porte que sur le français.
6. ✅ Aide des paquets de Kompix Editor reprise des anciennes fiches (points 168 et 192 pour le clavier et les boutons, et les autres composants de l'item 1) : faite en v2026.10.0.177 (P29.8, « Suite du 29/12/2026 », point 8).
7. ✅ **Contrôles** : typage et construction verts, `verify:docs` 41 contrôles, `verify:all` 188/193 (aucun code du logiciel modifié dans ce lot). `verify:i18n` (ES/ZH) et `verify:help-bars` (aide EN de la 3D) attendent la publication ; `verify:relais-marquage` : question K36.11.
8. ✅ Deux bancs intermittents, rouges dans `verify:all`, verts deux fois sur deux rejoués seuls : `verify:picow-led` (sa contre-épreuve a vu la LED allumée) et `verify:ascenseur` (exception dans la page, ligne 145). Causes trouvées et corrigées en v2026.11.5.526 ; les explications entre parenthèses étaient fausses.

---

# v2026.11.5.523 — Trois bancs rouges repris : linter, volumes, sonde-fil (30/12/2026)

1. ✅ **`verify:linter`, vrai défaut du logiciel** (`src/webview/linter.mts`) : dans un programme MicroPython aux fins de ligne Windows, deux contrôles ne voyaient rien : le ruban APA102 plus long que piloté, et la boucle qui attend une broche avec `pass` à la ligne. Le retour chariot est remplacé par une espace, les numéros de ligne restent exacts. Quatre contrôles neufs ; contre-épreuve sur l'ancien code : les deux contrôles Pico en fins de ligne Windows échouent. Essai : recette A12.1.
2. ✅ **`verify:volumes`, banc en retard** : attentes recalées sur les paquets de P28.8 à P28.10 (Nano 16 pièces, Grove Shield 19, Pico W et Pico 2 W 17, Pico 2 16). Platines moyenne et grande : trous comptés sur leurs quatre blocs. Variantes de la Pico comparées par les noms de pièces, plus par leur nombre (Pico et Pico 2 en ont autant). 146/146.
3. ✅ **`verify:sonde-fil`, défaut du banc** : il posait la pince hors grille alors que le recollage sur la grille, lancé par l'ouverture du schéma, n'était pas toujours fini ; la pince était alors décrochée. Le banc coupe ce recollage avant de la poser. Vert 12 fois sur 12 ; recollage forcé exprès : les 2 échecs reviennent. Le produit n'est pas en cause.
4. ✅ **Contrôles** : typage et construction verts, `verify:recette` 74/74. `verify:all` : 189/193. `verify:analyseur-i2c-pose` vert rejoué seul (machine chargée). `verify:i18n` (ES/ZH) et `verify:help-bars` (aide EN de la 3D) attendent la publication. `verify:relais-marquage` : 60 V au départ, question K36.11.
5. ⏳ Pas de `.vsix` : le lanceur de nuit le construit en fin de nuit.

---

# v2026.11.5.522 — P29.5 : le fin de course suit le bras, vue 3D fermée comprise (29/12/2026)

1. ✅ **Calcul sans affichage** (`src/webview/mecanique/calcul3d.mts`, module neuf) : le montage piloté, ses leviers et ses capteurs, sortis de `vue3d.mts`. La vue ouverte et la vue fermée se servent du même calcul.
2. ✅ **Vue fermée** (`vue3d-page.mts`) : au lancement, la page demande le montage à l'extension sans rien afficher, une seule fois. Seulement si le projet a un montage et la feuille un fin de course : les autres projets ne chargent rien de plus.
3. ✅ **Ouvrir ou fermer en pleine simulation** : le mouvement continue où il en était (moteurs et robot qui roule compris), le contact ne saute pas. Tout est oublié à l'arrêt.
4. ℹ️ **Vue fermée, seul le fin de course est lu.** Le capteur à effet Hall revient à la feuille et le télémètre garde sa dernière distance, comme avant. Le contact arrive un court instant après le lancement, le temps de charger le montage.
5. ✅ **Contrôles** : typage et construction verts. `verify:fdc3d` 30/30 ; contre-épreuve `COUPE=fermee` (sans le calcul vue fermée) : 7 échecs. `verify:vue3d` 152, `verify:systeme` 84 (quatre contrôles neufs sur la réponse de l'extension), `verify:recette` 74/74, `verify:docs` 38. Pas essayé dans VS Code, seulement au banc.
6. ℹ️ **`verify:all` : 187/193.** `verify:analyseur-sans-declenchement` vert rejoué seul. `verify:i18n` (ES/ZH) et `verify:help-bars` (aide EN de la 3D) attendent la publication. `verify:relais-marquage`, `verify:linter` et `verify:volumes` : déjà rouges au lot précédent. `verify:sonde-fil` vert cette fois, toujours instable (point 8 de v2026.11.5.521).
7. ⏳ `docs/en` : avant publication. Pas de `.vsix` : le lanceur de nuit le construit en fin de nuit.

---

# v2026.11.5.521 — P29.4 : le bras pousse vraiment le levier du fin de course (29/12/2026)

1. ✅ **Angle calculé** (`src/webview/mecanique/levier.mts`, module neuf sans three.js) : le levier prend le plus petit angle pour lequel aucune autre pièce n'entre dans la lame ni dans le galet. Il s'enfonce peu à peu avec le bras, puis revient avec lui. La bascule d'un coup de 5° a disparu.
2. ✅ **Contact** : fermé quand la pièce pousse le levier d'au moins 3°, et non plus quand une pièce passe à moins de 0,5 mm. Dans l'exemple `fin-de-course-3d`, il se ferme quand le bras est entre 79° et 102° ; le levier est à 5,3° quand le bras est à 90°.
3. ✅ **Choix confirmés par Frank** (recette A10.7f, réponse A) : contact à 3° (environ 1 mm de course au galet), butée à 6,5° (galet contre le boîtier).
4. ℹ️ **Limites** : le poussoir du boîtier ne descend pas avec le levier (corrigé en v2026.11.5.537). Sur la feuille, le levier n'a que deux positions et s'abaisse au moment du contact.
5. ✅ **Roue de P29.3** ré-embarquée : `media/paquets3d/roue.kompix` passe de 1 052 705 à 8 110 octets. Les autres paquets étaient déjà à jour. Vue du robot deux roues regardée : roues en place.
6. ✅ **Contrôles** : typage et construction verts. `verify:vue3d` 151/151, balayage du bras de 60° à 120° compris ; contre-épreuve sur l'ancien code : 5 échecs. `verify:fdc3d`, `verify:paquets3d`, `verify:exemples-meca`, `verify:systeme`, `verify:assemblage-systeme`, `verify:halo3d` et `verify:docs` verts. Images du bras à 77° et à 90° regardées.
7. ℹ️ **`verify:all` : 186/193.** `verify:analyseur-bouton` vert rejoué seul. `verify:sonde-fil` instable même seul : rouge deux fois, vert une fois (déjà noté plus bas dans ce journal, « la pince s'y accroche »). `verify:i18n` (ES/ZH) et `verify:help-bars` (aide EN de la 3D) attendent la publication. `verify:relais-marquage` (60 V par défaut, question K36.11), `verify:linter` et `verify:volumes` : bancs déjà rouges au lot v2026.11.5.520, non rejoués cette fois sur l'ancien code.
8. ✅ (v2026.11.5.523) **Kablix, banc à reprendre** : `verify:sonde-fil`, chercher pourquoi la pince ne s'accroche pas une fois sur deux. S'ajoute à `verify:volumes` et `verify:linter` (point 9 de v2026.11.5.520).

---

# v2026.10.0.176 (Kompix Editor) — P28.16d (b) : collisions exactes entre deux pièces importées (30/12/2026)

1. ✅ **Vraies formes** : deux maillages lus se comparent triangle à triangle (nouveau fichier `mesh-collision.ts`, sans dépendance ajoutée). Un maillage pas encore lu compte toujours par sa boîte.
2. ✅ **Mesure** : profondeur du point de peau le plus enfoncé dans l'autre volume. Cubes enfoncés de 0,05 à 3 mm : valeur retrouvée à 1 % près, ou à 0,01 mm près. Tolérance de 0,02 mm inchangée. Faces jointives et triangles très fins essayés.
3. ✅ **Pièce enfermée** dans un volume plein : vue, que la pièce enfermée soit importée ou dessinée. Dans une cavité ou un trou : rien.
4. ✅ **Coude du bras importé à −60°** : exemple, programme et projet Kablix refaits par leur script. L'ancien contrôle y annonçait deux contacts, tous deux faux.
5. ✅ **Ce que les montages annoncent maintenant** : aucune collision neuve, ni dans les montages ni dans les composants du dépôt. Des contacts faux disparaissent : roue folle 5 → 0, Arduino Mega 16 → 1, Uno 19 → 4, Nano 6 → 0, Pico 8 → 1, HC-SR04 7 → 2, `essai` 1 → 0. Vérifié par un second calcul indépendant (grille de points cherchés dans les deux volumes à la fois) sur toutes les paires concernées : aucun vrai contact perdu. Limite de ce second calcul : une grille au pas de 0,04 à 0,8 mm ne voit pas un contact plus fin que son pas.
6. ℹ️ **Contacts qui restent dans les composants** : entre 0,03 et 0,08 mm pour les prises et le quartz contre les petits composants de la carte et les grilles du HC-SR04 ; sur l'Uno, 0,25 mm (condensateur contre support) et 1,39 mm (puce dans son support). Les deux de l'Uno sont confirmés par la grille, les plus petits sont trop fins pour elle. Ils viennent du dessin et ne se voient qu'en ouvrant le composant seul. Rien n'a été retouché.
7. ✅ **Temps de calcul** (avant → après) : bras importé 22 → 12 ms, `tous-les-composants` 127 → 132 ms, bras à plaques 95 → 87 ms. Le premier calcul est plus long, le temps de préparer les maillages : 57 ms sur le bras importé, 164 ms sur `tous-les-composants`, 0,9 s au pire (`essai`). Une paire qui n'a pas bougé n'est pas recalculée. Rien à alléger pendant un glisser : le contrôle ne tourne qu'au relâchement.
8. ✅ **Contrôles** : `npm test` avec les 9 échecs connus et pas un de plus, banc 621 essais verts, typage et construction verts. Contre-épreuve : 7 des 10 essais neufs échouent sur l'ancien code ; les 3 autres (cubes enfoncés, faces jointives, sphère) gardent un résultat déjà bon. Aucun paquet `.kompix` changé. Pas de `.vsix` (nuit).
9. ⏳ **Choix faits sans Frank** : (a) un arbre importé plus gros que son trou de plus de 0,02 mm est annoncé, même lié par un pivot (l'exception de l'arbre ne vaut que pour un arbre dessiné) ; (b) une surface ouverte n'a pas d'intérieur, donc ce qui est posé dedans sans la traverser n'est pas annoncé. Question en K56.5.
10. ⏳ **Limites** : deux surfaces ouvertes exactement confondues ne sont pas vues (la boîte les annonçait). Cas possible avec certains modèles de la bibliothèque dont les maillages ne sont pas fermés : DHT11, afficheur LCD, écran ILI9341, afficheur 7 segments. Deux volumes pleins exactement confondus sont vus, mais la profondeur affichée est un minimum.

---

# v2026.10.0.175 (Kompix Editor) — P29.7 : banc de la visionneuse vert, joué jusqu'au bout (30/12/2026)

1. ✅ **Défaut du logiciel, 2 échecs** (liaison d'une pièce cachée) : les pièces porteuses d'une liaison étaient cherchées dans une boîte qui grossit quand la patte est tournée. Selon l'orientation, la liaison restait visible sur certaines pattes. Corrigé (`scene.ts`) : calcul dans le repère de l'ensemble ; à défaut de pièce touchée, celles que l'axe traverse. Essais : K55.
2. ✅ **Boîte de l'araignée, 1 échec** : la référence de Kablix est celle de l'araignée nue, le fichier porte maintenant trois cartes (enregistrement « tests » du 28/12). Le banc ôte les cartes en mémoire et garde la même référence.
3. ✅ **Cube d'orientation, 2 échecs** : la vue ne bougeait pas du tout. Le calcul d'angle du banc trouvait 1,2 millionième de degré entre deux directions identiques, pour un seuil de 1 millionième. Formule remplacée, seuil gardé.
4. ✅ **Corps glissé, 5 échecs** (dont celui qui arrêtait le banc) : le corps est « pièce fixe » dans `araignee-assemblee.model3d.json` depuis l'enregistrement « tests », donc sans poignées. Le banc le libère en mémoire ; le fichier n'est pas touché.
5. ✅ **Un 11e échec, caché derrière l'arrêt** (plaque du châssis, section 31) : le paquet n'a plus de contraintes depuis la v2026.10.0.134, et sans aucun lien l'éditeur ne compte pas les mouvements restants. Le banc remet en mémoire les deux contraintes de l'essai d'origine.
6. ✅ **Arrêt du banc** : les sections 16 bis, 19 bis, 19 ter et 21 à 32 sont isolées. Une erreur y compte pour un échec et la suite est jouée ; vérifié avec une erreur provoquée en section 21.
7. ✅ **Contrôles** : banc 621 essais verts, aucun échec ; vert aussi avec les fichiers d'avant l'enregistrement « tests ». Contre-épreuve : avec l'ancien `scene.ts`, 3 échecs au banc et 1 essai neuf rouge. Typage et construction verts. Aucun paquet `.kompix` changé. Pas de `.vsix` (nuit).
8. ⏳ **`npm test` : les 9 échecs connus**, en attente de K36.11. Le banc, lui, ne dépend plus de cette réponse.
9. ℹ️ **Limite** : les sections 0 à 20 partagent leurs variables et ne sont pas isolées (sauf 16 bis, 19 bis et 19 ter). Une erreur qui les interrompt arrête encore le banc ; un simple échec, non.

---

# v2026.10.0.174 (Kompix Editor) — P29.1 : fichiers récents (29/12/2026)

1. ✅ **Liste** (`recent.ts`, `recent-files.ts`) : les 15 derniers volumes et paquets ouverts, le plus récent en tête, chacun une seule fois. Gardée par VS Code d'une séance à l'autre.
2. ✅ **Deux accès** : vue « Fichiers récents » de la barre d'activité, sous « Démarrer » ; commande « Ouvrir un fichier récent… » (menu ☰ › Fichier, palette), avec une liste au clavier.
3. ✅ **Retirer** : une croix par ligne ; un bouton vide toute la liste, après une question. Les fichiers eux-mêmes ne sont pas touchés.
4. ✅ **Fichier disparu** : marqué « introuvable », sans erreur. Le choisir propose de le retirer.
5. ✅ **Contrôles** : typage et construction verts. `npm test` : les 9 échecs connus (question K36.11), 11 essais neufs verts. Banc à vraie souris : les 10 échecs connus, clic sur la ligne du menu ☰ vert. Contre-épreuve sur l'ancien code : l'essai du raccordement et celui du menu échouent ; les autres essais neufs portent sur des fichiers qui n'existaient pas.
6. ⏳ **Choix faits sans Frank** : (a) deux accès, vue et commande (question K54.8) ; (b) un fichier disparu reste dans la liste (question K54.9) ; (c) 15 fichiers au plus ; (d) les composants livrés avec l'extension n'entrent pas dans la liste, leur dossier change à chaque mise à jour.
7. ℹ️ La vue et la liste au clavier appartiennent à VS Code : le banc ne les montre pas. Essayées avec un faux VS Code seulement, à voir en vrai (K54). Pas de `.vsix` (nuit).

---

# v2026.10.0.173 (Kompix Editor) — P29.2 : bibliothèque en accordéon (29/12/2026)

1. ✅ **Accordéon** (`library-panel.ts`) : déplier une catégorie replie les autres. Recliquer la catégorie dépliée replie tout. Le titre cliqué et sa première ligne restent visibles, même quand la liste était défilée.
2. ✅ **Recherche** : inchangée, elle montre ses résultats dans toutes les catégories, même repliées. Effacée, elle rend l'état d'avant.
3. ✅ **Réouverture** : la catégorie dépliée est retrouvée. Un état gardé d'avant ce lot, avec plusieurs catégories dépliées, n'en garde que la première.
4. ✅ **Contrôles** : typage et construction verts. `npm test` : les 9 échecs connus (question K36.11). Banc à vraie souris : les 10 échecs connus, essais de l'accordéon verts ; contre-épreuve sur l'ancien code : 13 échecs de plus. Images regardées.
5. ℹ️ **Le banc s'arrête à son 10e échec connu** (araignée) : la suite n'est pas jouée d'habitude. Jouée cette fois avec une copie temporaire, elle montre un 11e échec, présent aussi sur l'ancien code : plaque du châssis 2 roues, 6 degrés de liberté attendus (section 31 de `bench.ts`). Cause non cherchée.
6. ⏳ **Choix fait sans Frank** : au premier lancement, la première catégorie est dépliée (question K53.6).
7. ℹ️ Pas de `.vsix` (nuit). Pas essayé dans VS Code, seulement au banc.

---

# v2026.10.0.172 (Kompix Editor) — P29.3 : roue réglable cote par cote, imprimable en une ou deux pièces (29/12/2026)

1. ✅ **Roue** (K12.5), paquet `roue` `2026.12.2` : diamètre, largeur de la bande de roulement, diamètre d'essieu, méplats (0, 1 ou 2) et leur profondeur se règlent chacun à part. Le diamètre ne change que le diamètre. Roue redessinée en volume calculé aux cotes de la vraie roue : le maillage importé ne pouvait que grandir d'un bloc. Par défaut, la roue de 65 mm du motoréducteur TT ; axe `moyeu` inchangé.
2. ✅ **Impression** : deux pièces (pneu et jante, 0,2 mm de jeu) ou une seule. L'export STL propose `jante`, `pneu` ou `roue`, chacun d'un bloc, posé à plat. Vaut pour toute pièce faite de tranches empilées de même nom.
3. ✅ **Dessin 2D** : la roue vue de droite.
4. ✅ **« La roue dans le modele 3d.json ne marche pas »** : cause trouvée. Un `.model3d.json` prend la roue dans l'extension installée ; celle du poste de Frank contient encore le paquet `2026.12.0`, d'avant v2026.10.0.167. Il faut installer un `.vsix` à jour.
5. ℹ️ **`roue.kompix` de Frank** : seule différence, le diamètre par défaut passé de 65 à 91. Pris pour un essai, non repris. Copie dans `A Examiner/components/meca/roue.kompix`.
6. ✅ **Contrôles** : typage et construction verts. `npm test` : 9 échecs, tous connus (question K36.11) ; les 10 dus à la roue de Frank ont disparu. Banc : les 10 échecs connus. Contre-épreuve : les tests neufs échouent sur l'ancien code. Paquets non concernés inchangés ; planche `tous-les-composants` refaite, seule la roue y change. Images regardées : paquet, fichiers STL, éditeur, vue 3D de `robot-deux-roues`.
7. ℹ️ `chassis-2-roues.kompix` contient un axe `axe1` enregistré par Frank (enregistrement d54a91f) : non reconstruit, pour ne pas le perdre. C'est l'un des 9 échecs connus.
8. ⏳ **Choix faits sans Frank** : (a) trou à la cote exacte de l'essieu, sans jeu (question K52.9) ; (b) la roue s'élargit des deux côtés de son axe (question K52.10) ; (c) jante à deux rebords, donc pneu souple (question K52.11) ; (d) essieu rond et profondeur du méplat ajoutés aux réglages ; (e) deux pièces par défaut ; (f) hauteur du pneu proportionnelle au diamètre. La question K48.8 n'a plus d'objet : ligne remplacée par un essai.
9. ℹ️ Roue jamais imprimée en vrai. Pas de `.vsix` (nuit).

---

# v2026.11.5.520 — P28.19 et P28.20 : paquets 3D ré-embarqués, aspect 3D réglable sur la feuille (29/12/2026)

1. ✅ **Paquets 3D embarqués** : `led`, `hall`, `hcsr04`, `roue` et `chassis-2-roues` remplacés ; `photodiode`, `phototransistor` et `rgb-led` ajoutés.
2. ✅ **Réglages 3D sur la feuille** : rubrique « Aspect 3D » dans les propriétés de ces composants. La vue 3D suit les valeurs de la feuille.
3. ✅ **`robot-step` en couleurs** : projet régénéré par `scripts/_exemple-step.mjs`, qui écrit maintenant le système par `writeSystem`. Le constat de P28.20 était inexact : la version enregistrée avait déjà `extra.couleur` au bon endroit, c'est la régénération qui le perdait. Feuille et programme inchangés.
4. ✅ **Outil de capture** `scripts/_capture-vue3d.mjs` : cherche aussi les paquets dans `media/paquets3d/` et applique les propriétés de la feuille. Images regardées : LED à pattes courtes et longues, rouge et verte ; `robot-step`. `docs/img/recette/A7.1.webp` non refaite.
5. ✅ **Fiches d'aide FR** des quatre composants optiques, recette A10.9 et A10.9a.
6. ✅ **Saisies de Frank relevées** : points P29.1 à P29.6. P29.1 à P29.3 relèvent de Kompix Editor : consigne déposée dans `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.24.md`.
7. ✅ **Contrôles** : typage et construction verts, `verify:paquets3d` 97, `verify:proprietes` 58, `verify:recette` 74/74. Contre-épreuve : les deux premiers échouent sur l'ancien code.
8. ℹ️ **`verify:all` : 183/193.** Cinq bancs de l'analyseur (`-sans-declenchement`, `-voies-partagees`, `-marqueurs`, `-i2c-pose`, `-dht-vue`) rouges sous charge, verts rejoués seuls. `verify:i18n` (ES/ZH) et `verify:help-bars` (aide EN) attendent la publication. `verify:linter` (ruban Pico) et `verify:volumes` : mêmes échecs sur l'ancien code. `verify:relais-marquage` : même échec que celui noté en v2026.11.5.519 (60 V par défaut, question K36.11) ; non reproduit sur l'ancien code, la copie d'essai ne trouvait pas le paquet.
9. ✅ (v2026.11.5.523) **Kablix, bancs à reprendre** : `verify:volumes` semble attendre les volumes d'avant P28.8 à P28.10 (Nano, Pico W, grove-pico, platines) : à confirmer puis recaler. Chercher la cause de `verify:linter` (ruban : 30 LED pilotées, 60 dessinées).
10. ⏳ Traductions ES, ZH et `docs/en` des nouveaux réglages : avant publication. Remplacement de `grove-uno.kompix` : attend la validation de Frank (recette K46).
11. ℹ️ Pas de `.vsix` : le lanceur de nuit le construit en fin de nuit.

---

# v2026.10.0.171 (Kompix Editor) — P28.16c : bras robot importé d'un coup, en couleurs (29/12/2026)

1. ✅ **Exemple** `kompix_editor/docs/exemples/bras-robot-importe/` : toute la mécanique (huit pièces en couleurs) dans un seul fichier, `imports/bras-complet.glb`. On n'ajoute que quatre servos, un Pico et une carte PCA9685 de la bibliothèque. Volume monté, projet `bras-importe.projix` câblé, programme `bras-importe.py`.
2. ✅ **Guide** `README.md` du même dossier : import, contraintes, servos, pivots, simulation, et conseils pour partir de son propre modèle. Exemple refait par `packages/kompix-core/scripts/build-bras-importe.ts`.
3. ✅ **Couleur des pièces STEP** : écrite là où Kablix la lit (`extra.couleur` du fichier). Un projet déjà fait se relit sans perte ; réimporter le STEP pour retrouver ses couleurs. Test neuf, en échec sur l'ancien code.
4. ✅ **Contrôles** : typage et construction verts, neuf tests neufs. Projet lu sans défaut par le code de Kablix ; neuf poses à moins de 0,05 mm de celles de l'éditeur ; programme joué sur Pico et Pico 2. Aucune collision au départ, aux butées ni pendant le programme. Images de l'éditeur, de la vue 3D et du schéma regardées.
5. ℹ️ **`npm test` : 19 échecs, dont 9 connus** (question K36.11). Les 10 autres viennent de `components/meca/roue.kompix`, modifié par Frank et non enregistré : avec la roue d'origine, il n'en reste que 9. Fichier laissé tel quel ; voir le point neuf 3 (ménage). Banc de la visionneuse non relancé : l'éditeur n'a pas changé.
6. ℹ️ **Coude limité à −55°** (−60° sur le premier bras) : entre deux pièces importées, l'éditeur compare des boîtes et annonce une fausse collision à −60°, alors qu'il reste 7,5 mm. Suite : P28.16d.
7. ℹ️ **Limites** : montage à la souris non essayé dans VS Code ; pièces jamais fabriquées en vrai.
8. ⏳ **Choix faits sans Frank** : (a) fichier GLB plutôt que STEP, il garde plusieurs couleurs par pièce ; (b) allure de robot du commerce, blanc, orange et graphite ; (c) plots des cartes moulés dans le socle ; (d) mêmes cotes, schéma et programme que le premier bras. Question K51.9.
9. ℹ️ Pas de `.vsix` (nuit).

---

# v2026.10.0.170 (Kompix Editor) — P28.16b : bras robot en projet Kablix, câblé et programmé (29/12/2026)

1. ✅ **Projet** `kompix_editor/docs/exemples/bras-robot/bras-robot.projix` : le montage de 31 pièces, le schéma câblé (Pico, PCA9685 en I2C à l'adresse 0x7F, quatre servos sur P1 à P4, alimentation 5 V / 3 A à part, masse commune) et le lien vers le programme.
2. ✅ **Programme** `bras-robot.py`, sans bibliothèque à installer : neuf étapes en boucle (ouvrir, descendre, serrer, lever, tourner, poser, lâcher, relever, revenir). Chaque angle est borné aux butées du montage.
3. ✅ **Conversion** neuve `modelToSystem` (`packages/kompix-core/src/model-system.ts`) : montage d'un `.model3d.json` → montage d'un `.projix`. Projet refait par `build-bras-robot-projix.ts`, qui garde la feuille et le programme déjà là ; `--complet` refait tout.
4. ✅ **Guide** complété : ouverture, câblage avec image du schéma, angles et sens de chaque servo, changer le mouvement, lier une pièce à un servo.
5. ✅ **Contrôles avec le code de Kablix** : projet lu sans défaut avec les seuls paquets embarqués ; positions comparées à celles de l'éditeur dans neuf poses, écart sous 0,05 mm ; programme joué sur le cœur Pico et le cœur Pico 2, avec la PCA9685 simulée. Images de la vue 3D et du schéma regardées.
6. ✅ **Collisions du programme** : aucune, contrôlée tous les quarts de trajet ; la pince reste à plus de 2 mm de la table. Typage et construction verts. Contre-épreuves : quatre erreurs mises exprès, chacune fait échouer un test.
7. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, 9 comme avant (question K36.11). Banc de la visionneuse non relancé : l'éditeur n'a pas changé.
8. ℹ️ **Écarts trouvés dans le code** : (a) Kablix n'embarque pas les paquets 3D `pico` et `pca9685` : les deux cartes sont donc gravées en fichiers 3D dans le projet ; (b) Kompix Editor écrit la couleur d'une pièce STEP à un endroit que Kablix ne lit pas : un STEP importé dans un `.projix` y perd sa couleur unie. À corriger dans P28.16c.
9. ℹ️ **Limites** : projet non essayé à la souris dans VS Code. Épaule et coude tous deux près de 30° font entrer la pince dans le socle : les butées protègent une articulation à la fois, le guide le dit. Aucun objet n'est saisi : le bras fait les gestes à vide.
10. ⏳ **Choix faits sans Frank** : (a) les cartes ne sont pas liées à la feuille, les déplacer ne bouge rien en 3D ; (b) canaux 0 à 3 dans l'ordre base, épaule, coude, pince ; (c) réglage d'usine de la carte Grove, 0x7F ; (d) programme sans bibliothèque. Question K50.8.
11. ℹ️ Pas de `.vsix` (nuit).

---

# v2026.10.0.169 (Kompix Editor) — P28.16 : import des dessins SVG, exemple de bras robot monté (29/12/2026)

1. ✅ **Import SVG** : « Importer un fichier (maillage, STEP, SVG)… », dépôt avec Maj et clic droit dans l'Explorateur acceptent un `.svg`. Une plaque de 3 mm par contour fermé, à la taille réelle, avec couleur, nom et trous. Contour blanc, sans remplissage ou de la couleur de la plaque = trou ; autre couleur = décor posé dessus. Autre épaisseur : `data-ep` dans le dessin. Textes, images, clones et traits ouverts : non importés, et l'éditeur le dit.
2. ✅ **Exemple** `kompix_editor/docs/exemples/bras-robot/` : 31 pièces. Dix plaques et décors venus de trois dessins SVG, quinze pièces 3D en couleurs (pieds, entretoises, pince), quatre servos, un Pico, une carte PCA9685. 35 contraintes, 8 liaisons, quatre pivots bornés : base ±90°, épaule ±60°, coude ±60°, pince 0 à 45°.
3. ✅ **Guide** `README.md` du même dossier, pour refaire le montage étape par étape. Exemple refait par `packages/kompix-core/scripts/build-bras-robot.ts` ; les dessins SVG, eux, sont faits à la main.
4. ✅ **Contrôles** : typage et construction verts. Tests neufs en échec sur l'ancien code, verts sur le nouveau. Aucune collision à la pose de départ ni aux butées de chaque pivot, les autres à 0 ; le bras enfoncé exprès dans la joue est bien vu. Images regardées dans le rendu de l'éditeur et dans celui de Kablix. Aucun paquet modifié.
5. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (question K36.11). Banc de la visionneuse : les 10 mêmes, vérifié en le relançant sur la v2026.10.0.168.
6. ℹ️ **Écarts trouvés dans le code** : Kompix Editor n'importait pas de SVG ; rien ne passe un `.model3d.json` dans un `.projix`, d'où le lot P28.16b à part.
7. ℹ️ **Limites** : l'import SVG et le montage du guide n'ont pas été essayés à la souris dans VS Code. Le contrôle des collisions compare deux pièces importées par leurs boîtes : la pince est donc en trois pièces, et la vis des entretoises s'arrête dans l'épaisseur de la carte, pour ne pas annoncer de fausses collisions. Le palonnier dessiné sur un servo ne tourne pas avec la pièce qu'il porte.
8. ⏳ **Choix faits sans Frank** : (a) exemple coupé en trois lots, mécanique d'abord ; (b) plaques de 3 mm, servos SG90, pilotage par Pico et PCA9685 ; (c) l'exemple n'est pas livré dans l'extension, il est dans `docs/` ; (d) entraxes et découpes calculés sur les volumes de la bibliothèque, aucune pièce réelle découpée ni imprimée : question K49.9.
9. ℹ️ Rien à suivre côté Kablix. Pas de `.vsix` (nuit).

---

# v2026.10.0.168 (Kompix Editor) — P28.15 : planche 3D de tous les composants, une rubrique de recette par composant (29/12/2026)

1. ✅ **Planche** `kompix_editor/recette/tous-les-composants.model3d.json` : les 78 composants en volume, rangés en 7 familles, chacun avec son nom et son type écrits devant lui. Elle renvoie aux paquets de `components/` : un composant redessiné y change tout seul. Refaite par `packages/kompix-core/scripts/build-tous-composants.ts` ; un test signale un composant oublié.
2. ✅ **Recette, partie L** : L0 pour la planche, puis une rubrique par composant (L1.1, L1.2…) : ouvrir et regarder, essayer la propriété qui change le volume, répondre A (validé) ou B (à reprendre). Question C.1 raccordée à cette partie.
3. ✅ **Ouverture d'un gros assemblage** : la planche bloquait l'éditeur plus de 80 s. Les arêtes déjà calculées sont gardées, et les rechargements rapprochés n'en font plus qu'un. Environ 4 s ensuite.
4. ✅ **Écriture en volume** : lettres accentuées, `'`, `,` et `×` ajoutés, toujours tracés en capitales.
5. ✅ **Contrôles** : typage et construction verts. Cinq tests neufs rouges sur l'ancien code, verts sur le nouveau. Images des 7 familles et de l'ensemble regardées : tout est là, noms lisibles. Aucun paquet modifié.
6. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (question K36.11). Banc de la visionneuse : les 10 mêmes ; il s'arrête au dernier, la fin du banc n'est donc pas jouée.
7. ℹ️ **Limites** : planche non essayée à la souris. En vue oblique, la roue cache un bout du titre de sa famille et la patte un bout du nom du motoréducteur ; vus de dessus, ils se lisent en entier.
8. ⏳ **Choix faits sans Frank** : (a) les composants réglables sont montrés à leurs valeurs par défaut, une seule fois ; (b) rangement en 7 familles ; (c) les axes de liaison restent dans les paquets, pas sur la planche ; (d) la planche sert à la recette, elle n'est pas livrée dans l'extension ; (e) tous les composants gardent « Béta » jusqu'à la réponse de Frank, recette C.1.
9. ℹ️ Rien à suivre côté Kablix. Pas de `.vsix` (nuit).

---

# v2026.10.0.167 (Kompix Editor) — P28.13 : roue de même forme à tout diamètre, pièce qui ne se retourne plus (29/12/2026)

1. ✅ **Roue** (K12.5), paquet `roue` `2026.12.1` : la vraie roue de 65 mm est agrandie ou réduite d'un seul bloc. Avant, tout autre diamètre montrait une roue dessinée, différente. Maillages inchangés, seule leur échelle varie.
2. ✅ **« Largeur »** : pour la roue, le champ « Épaisseur » de l'inspecteur s'appelle « Largeur » et donne 29,116 mm à Ø 65, 35,834 à Ø 80. Il donnait le diamètre. Les autres pièces gardent « Épaisseur ».
3. ✅ **« Contraindre »** (K13.1), « Trou sur trou » et « Face sur face » : deux éléments qui regardent du même côté ne provoquent plus de demi-tour, la pièce s'aligne dans le même plan. ⇅ ou F la retourne. Deux éléments face à face : plaqués comme avant.
4. ℹ️ **Cause** : la règle « deux faces se plaquent toujours l'une contre l'autre » était appliquée même quand Frank montrait deux trous vus du même côté. Le format ne change pas, les montages enregistrés gardent leur pose.
5. ✅ **Contrôles** : typage et construction verts. Tests neufs rouges sur l'ancien code, verts sur le nouveau. Roues de 65 et de 80 photographiées du même point de vue dans la visionneuse et comparées : même forme. Cas moteur et équerre de K13.1 calculé avec le code de l'éditeur, non essayé à la souris. Les autres paquets inchangés.
6. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc de la visionneuse : les 10 mêmes (boîte de l'araignée, liaison cachée, cube, corps glissé) ; il s'arrête au dernier, la fin du banc n'est donc pas jouée.
7. ⏳ **Choix faits sans Frank** : (a) la largeur et l'alésage suivent le diamètre, donc l'alésage n'est à la cote de l'arbre TT qu'à Ø 65 ; « Largeur » se lit mais ne se règle pas. La régler à part demande une échelle par axe, que ni le format ni Kablix ne lisent : question K48.8 ; (b) deux trous vus du même côté : le moteur entre dans les 3 mm de l'équerre ; Décalage `-3` le met à sa place, rien n'est proposé d'office : question K48.9.
8. ℹ️ Kablix garde l'ancienne roue embarquée tant que le point 19 de la priorité n'est pas fait. Pas de `.vsix` (nuit).

---

# v2026.10.0.166 (Kompix Editor) — P28.12 : roue folle en 3D (29/12/2026)

1. ✅ **Roue folle**, paquet neuf `roue-folle` `2026.12.0`, Béta, dans la bibliothèque mécanique : platine zinguée à quatre oreilles percées, chape emboutie sur son rivet, galet de nylon blanc Ø 30 × 14, essieu creux riveté. Dessinée d'après la photo du point neuf 7.
2. ✅ **Axes** : `pose` (dessus de la platine, point d'ancrage), `fixation-1` à `fixation-4` (les trous), `pivot` (axe de pivotement), `moyeu` (essieu du galet).
3. ✅ **Montage** : elle se fixe sous le châssis 2 roues, sur ses deux trous, et le met à l'horizontale avec des roues de 65 mm. Calculé avec le code de l'éditeur : liaison pivot puis angle −45, trous en face, aucune collision. Non essayé à la souris.
4. ✅ **Contrôles** : typage et construction verts. Tests neufs rouges sans le paquet et sur six versions faussées, verts sur la bonne. Les 77 autres paquets inchangés. Volume regardé dans le rendu de Kompix Editor et celui de la vue 3D de Kablix, comparé à la photo.
5. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc de la visionneuse (`npm run bench`) non relancé.
6. ⏳ **Choix faits sans Frank** : (a) le vendeur ne donne aucune cote : proportions prises sur la photo, question K47.7 ; (b) hauteur 43,75 mm et trous à 30 mm en diagonale, choisis pour aller sur le châssis 2 roues ; (c) platine posée tournée de 45°, elle dépasse d'environ 1 mm derrière le châssis ; (d) pièce d'un seul bloc : ni la chape ni le galet ne tournent en simulation, question K47.8.
7. ℹ️ `build-meca.ts` lancé vers un dossier temporaire, puis seule la roue folle copiée : relancé sur `components/meca`, il effacerait l'axe `axe1` que Frank a ajouté au châssis 2 roues. Pas de `.vsix` (nuit).

---

# v2026.11.5.519 — P28.17 : recette détaillée pas à pas, redondances retirées (29/12/2026)

1. ⏳ **P28.11, demandé d'abord, non fait** : la vue 3D de Kablix n'a aucune flèche de déplacement, donc rien où mettre une bulle x, y ou z. Choix posé en recette C.6. Le lot faisable suivant a été pris : P28.17.
2. ✅ **Lignes ❓ réécrites**, constats gardés : B7.5, K6.15 à K6.20, K12.8, K12.9, K15.4 à K15.7 (gestes numérotés, fichiers en lien, résultat attendu étape par étape). K16.4 à K16.7 et K17 détaillées aussi. Lignes neuves : K6.19b, K6.20b, K6.20c, K15.5b, K15.5c. K18 à K46 étaient déjà pas à pas : relues par sondage, laissées.
3. ✅ **Questions reformulées**, une phrase simple et des choix [A] / [B] : C.1, C.2 (coupée en C.2, C.2b, C.2c), C.4, C.5, D1.4, D2.1, D2.2. A10.7b passée à ✅ ℹ️ : la réponse est appliquée depuis la v2026.11.5.497.
4. ✅ **Trois volumes d'essai** dans `docs/exemples/recette/` (hors du `.vsix`) : `essai-montage` (châssis, Uno, moteur, roue), `essai-introuvable` (paquet inexistant), `essai-stl` (roulement en STL). Frank n'a plus rien à préparer ni à modifier à la main.
5. ✅ **12 lignes redondantes retirées** : B1.9, B2.10 à B2.16, B7.6, K16.1 à K16.3. Copie mot pour mot, constats compris, dans `A Examiner/recette-lignes-redondantes-v519.md`. Partout où ce todo dit « recette B2.16 », lire : cotes jugées composant par composant en K34 à K46.
6. ✅ **Marqueurs « traité »** posés sur 14 sections toutes ✅ : R, A5, A9, A11, B1, « B1.7 en détail », B2, B3, B4, B5, B6, K4, K11, K14. Deux chemins abîmés de K35 (lignes 1 et 5) réparés.
7. ℹ️ **Contrôles** : résultats attendus calculés avec le code de Kompix Editor (poses, inversions, boucle refusée, collisions, nombre de pièces des STEP), pas essayés à la souris dans la vraie fenêtre. Non calculés : les libellés et messages, lus dans le code, et l'aspect à l'écran.
8. ℹ️ Partie « GLB à plusieurs pièces » retirée de K6.19 : aucun fichier de ce genre dans les dépôts. Cas « axe sans direction » et « axe déjà typé » retirés de K16 : couverts par les tests automatiques.
9. ℹ️ CHANGELOG inchangé : rien ne change pour l'utilisateur. Pas de `.vsix` (nuit, lot sans code).

---

# v2026.10.0.165 (Kompix Editor) — P28.10b : Grove Shield pour Uno réaliste (29/12/2026)

1. ✅ **Grove Shield pour Uno** (Seeed Grove Base Shield V2), paquet neuf `grove-uno` `2026.12.1`, Béta : carte noire, barrettes bleues empilables et leurs longues broches, quatre prises coudées (A0 à A3), douze prises droites, interrupteur, reset, LED verte, prise ICSP dessous, inscriptions et soudures des deux côtés. Dessin, 95 pattes, liaisons internes et réglage d'alimentation : ceux du paquet plat de Kablix, qui n'est pas modifié.
2. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` sur la première broche du connecteur d'alimentation, comme sur l'Uno. Axe `uno` en plus : joint au `patte-1` de l'Uno, il enfiche le shield.
3. ✅ **Briques neuves** : `brochesLongues`, `priseGroveCoudee`, `boutonCoude`, et teinte réglable de `barretteFemelle`. Mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md).
4. ✅ **Contrôles** : typage et construction verts. Tests neufs rouges sans le paquet et sur sept versions faussées, verts sur la bonne. Un test enfiche le shield sur l'Uno : les 32 broches tombent dans les trous, rien ne se touche ; il a fait passer l'écart de 12 à 12,5 mm (les soudures entraient de 0,3 mm dans le jack). Les 76 autres paquets inchangés ; Uno, Mega, Nano, les quatre Pico, Grove Shield Pico et PCA9685 régénérés, identiques au même octet. Volumes regardés dans le rendu de Kompix Editor et celui de la vue 3D de Kablix, comparés aux photos.
5. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc de la visionneuse (`npm run bench`) non relancé.
6. ⏳ **Choix faits sans Frank** : (a) volume aux cotes réelles (68,6 × 53,3 mm), pas à la taille du dessin, sinon il ne s'enfiche pas sur l'Uno ; les prises du volume ne sont donc pas pile sous les pattes du dessin ; (b) écart de 12,5 mm entre les deux cartes : question K46.8 ; (c) curseur toujours sur 5 V dans le volume, quel que soit le réglage ; (d) teinte du bleu et hauteur des prises droites (8 mm) prises sur photo ; (e) inscription UART écrite DX et RX, comme sur la vraie carte ; (f) broches et prise ICSP hors collisions, car elles entrent dans l'Uno.
7. ℹ️ Paquet de 203 ko. Pas de `.vsix` (nuit). La planche `briques.png` n'a pas les briques neuves ; la doc le dit. Suite côté Kablix : point 19.

---

# v2026.10.0.164 (Kompix Editor) — P28.10 : Grove Shield pour Pico et platine d'essai réalistes (29/12/2026)

1. ✅ **Grove Shield pour Pico**, paquet `grove-pico` `2026.12.1` : la vraie carte au lieu de blocs. Dix prises Grove blanches avec leurs contacts, deux barrettes femelles 2 × 20, barrette SPI, prise DEBUG, interrupteur à capot métallique, inscriptions du dessin ; soudures au dos.
2. ✅ **Platine d'essai**, paquet `breadboard` `2026.12.1`, trois tailles. Moyenne et grande crème : trous à fond sombre, numéros, lettres, + et −, traits rouges et bleus, rainure ouverte, tenons d'assemblage. Mini blanche à bord chanfreiné. Mousse collante dessous.
3. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` sur le contact GP0 du shield, sur le trou a1 de la platine. Autres axes, pattes et noms inchangés.
4. ✅ **Briques neuves** : `priseGroveDroite`, `interrupteurGlissiere`, et pas réglable sur les barrettes droites. Mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md).
5. ✅ **Contrôles** : typage et construction verts. Tests des deux composants rouges sur l'ancien code, verts sur le neuf. Tous les autres paquets identiques au même octet ; Uno, Mega, Nano, les quatre Pico, PCA9685, PIR, flamme, gaz et son régénérés pour le vérifier. Volumes regardés avec le rendu de Kompix Editor et celui de la vue 3D de Kablix, comparés à des photos.
6. ℹ️ **Écart constaté** : « toutes les versions » du Grove Shield, c'est la Pico et l'Uno. Celui de l'Uno n'existe que dans la bibliothèque de Kablix, à plat, sans paquet dans Kompix Editor : c'est un composant à créer, noté P28.10b.
7. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc de la visionneuse (`npm run bench`) non relancé.
8. ⏳ **Choix faits sans Frank** : (a) shield gardé à la taille du dessin (57,8 × 62,8 mm) alors que la vraie carte fait environ 56 × 56 : question K45.8 ; (b) prises Grove de 8 mm de haut ; (c) prise DEBUG ajoutée au volume, sans patte dans Kablix ; (d) platine crème en moyenne et grande, blanche en mini ; (e) tenons hors du cadre du dessin et hors collisions ; (f) rainure de la mini fermée aux deux bouts, comme sur les vraies, alors que le dessin la montre ouverte ; (g) mousse collante comprise dans les 8,5 mm de haut ; (h) curseur du shield toujours sur 3,3 V dans le volume.
9. ℹ️ Les paquets passent de 111 à 224 ko (shield) et de 15 à 45 ko (platine). Aucun des deux n'est embarqué dans l'extension Kablix : rien à y faire suivre. Pas de `.vsix` (nuit). La planche `briques.png` n'a pas les briques neuves ; la doc le dit.

---

# v2026.10.0.163 (Kompix Editor) — P28.9 : cartes Arduino Nano et Raspberry Pi Pico réalistes (29/12/2026)

1. ✅ **Arduino Nano** (B7.6), paquet `arduino-nano` `2026.12.1` : la vraie carte au lieu de blocs. Prise mini-USB, ATmega328P en losange, reset, LED, ICSP ; puce USB, régulateur et petits composants au dos ; barrettes soudées.
2. ✅ **Pico, Pico W, Pico 2 et Pico 2 W** (B7.6), paquets `2026.12.1` : bord crénelé, 40 pastilles dorées percées, micro-USB, BOOTSEL, microcontrôleur marqué, mémoire, quartz ; capot métallique et zone d'antenne sur les modèles W ; noms des broches au dos. La Pico 2 et la Pico 2 W n'étaient pas nommées dans le point : faites avec, car elles partagent le même dessin.
3. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` au bout de la broche 1 (Nano), sur la pastille 1 (Pico). Positions des autres axes inchangées ; les quatre Pico restent interchangeables.
4. ✅ **Briques neuves** : `boutonOvale`, `boutonCapot`, `quartzCMS`, `diodePlate`, `boitierPlat`, `blindage`, `pastilleCrenelee`, `trouDore`, `plageCarree`, `pointMesure`, `framboise`. Mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md).
5. ✅ **Contrôles** : typage et construction verts. Tests rouges sur les anciens paquets. Uno, Mega, PCA9685, PIR et les capteurs de gaz, son et flamme régénérés : identiques au même octet. Volumes regardés avec le rendu de Kompix Editor et celui de la vue 3D de Kablix, comparés à des photos.
6. ✅ **Défaut trouvé et corrigé pendant le lot** : la Pico réaliste touchait la plaque de l'araignée assemblée (plages de 0,03 mm sous le circuit). Elles sont maintenant hors collisions ; un test le garde.
7. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc de la visionneuse (`npm run bench`) : 10 échecs, les mêmes qu'avant le lot.
8. ⏳ **Choix faits sans Frank** : (a) barrettes du Nano soudées vers le bas : question K44.9 ; (b) Pico sans barrettes, comme elles sont vendues ; (c) trous du Nano passés de Ø 1,78 à 1,65, cote du plan officiel ; (d) inscriptions du dos du Nano faites sans photo ; (e) place des composants des Pico relevée sur photos, à 0,2 mm près ; (f) framboise simplifiée, textes tout en capitales ; (g) pistes de cuivre non dessinées, même question que K43.9 ; (h) vignettes de la bibliothèque inchangées, avec les blocs d'avant.
9. ℹ️ Les paquets passent de 4 à 86 ko (Nano) et 143 à 151 ko (Pico). Pas de `.vsix` (nuit). La planche `briques.png` n'a pas les briques neuves ; la doc le dit.

---

# v2026.10.0.162 (Kompix Editor) — P28.8 : cartes Arduino Uno et Mega réalistes (29/12/2026)

1. ✅ **Arduino Uno R3** (B7.6), paquet `arduino-uno` `2026.12.1` : la vraie carte au lieu de blocs. ATmega328P sur son support, ATmega16U2, prise USB, jack, connecteurs avec le nom des broches, quartz, régulateur, condensateurs, LED, bouton reset ; soudures et inscriptions au dos.
2. ✅ **Arduino Mega 2560 R3** (B7.6), paquet `arduino-mega` `2026.12.1` : même travail, avec l'ATmega2560 et la double barrette 22-53. Le circuit était un rectangle ; il a maintenant son vrai décrochement.
3. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` sur la première broche du connecteur d'alimentation. Trous de fixation et autres axes inchangés : les montages existants restent en place.
4. ✅ **Briques neuves** : `supportDIP`, `boitierQFN`, `boitierSOT235`, `reseauResistances`, `fusibleCMS`, `resonateurCMS`, `boutonCMS`, `diodeSMB`, `signeInfini` et le boîtier `MSOP`. Mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md).
5. ✅ **Contrôles** : typage et construction verts ; seuls les deux paquets du lot changent, les autres sont identiques au même octet. Tests rouges sur les anciens paquets et l'ancien code. Volumes regardés dans Kompix Editor et dans la vue 3D de Kablix, comparés à des photos des vraies cartes.
6. ℹ️ **Échecs déjà là avant ce lot**, vérifiés sur une copie de l'ancien code : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc de la visionneuse relancé : 10 échecs, les mêmes avant et après (boîte de l'araignée, case d'une liaison cachée, cube d'orientation, glisser du corps).
7. ✅ (v2026.10.0.175) **Kompix Editor** — cause de ces 10 échecs du banc de la visionneuse (`npm run bench`) trouvée, banc vert : P29.7. Les 9 de `npm test` : une fois K36.11 tranchée.
8. ⏳ **Choix faits sans Frank** : (a) pistes de cuivre non dessinées : question K43.9 ; (b) cale de plastique transparent, vendue avec la carte, non dessinée ; (c) condensateurs de la Mega marqués comme ceux de l'Uno ; (d) la vignette de la bibliothèque garde les blocs d'avant, donc un contour rectangulaire.
9. ℹ️ **Inscriptions de la Mega** : A6 s'écrit « 6 » sur le circuit, car le trou de fixation mange le A, comme sur la vraie carte ; A6 est entier sur la barrette. Les numéros impairs 23 à 29 n'ont pas la place d'être écrits sur le circuit.
10. ℹ️ Les paquets passent de 4 à 178 et 214 ko. Pas de `.vsix` (nuit). La planche `briques.png` n'a pas les briques neuves ; la doc le dit.

---

# v2026.10.0.161 (Kompix Editor) — P28.7 : vraie carte Grove PCA9685, capteur Hall marqué (29/12/2026)

1. ✅ **Pilote PCA9685** (B2.15), paquet `pca9685` `2026.12.0` : la vraie carte Grove au lieu de blocs. Huit barrettes 2 × 3, prise Grove, bornier à leviers, circuit noir marqué, oscillateur 25 MHz, deux condensateurs de 220 µF, petits composants, soudures et plages d'adresse au dos. Dessin 2D, 54 pattes et simulation inchangés.
2. ✅ **Capteur à effet Hall** (B1.9), paquet `hall` `2026.12.1`. Écart constaté : la ligne B1.9 parlait encore d'un « TO-92 aplati », alors que le vrai boîtier rond est en place depuis v2026.10.0.93. Ajout de l'inscription « A3144 » et de l'axe d'ancrage.
3. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` sur le contact GND de la prise Grove du PCA9685, et au bout de la patte V+ du Hall.
4. ✅ **Briques neuves** : `condensateurChimiqueCMS`, `oscillateurCMS`, `bobinePuce`, `boitierDFN`, `bornierPoussoirs`, `priseGrove`, et les boîtiers `TSSOP`, `SOT-23` à six pattes, `SOT-363`, `SOT-323`. Mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md).
5. ✅ **Contrôles** : typage et construction verts ; seuls les deux paquets du lot changent. Tests de volume rouges sur les anciens paquets. Volumes regardés dans Kompix Editor et dans la vue 3D de Kablix ; la carte comparée aux photos du constructeur.
6. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc à vraie souris non relancé : aucun geste touché.
7. ⏳ **Choix faits sans Frank** : (a) la carte garde la taille du dessin, 68,5 × 48,1 mm, et les positions du constructeur sont étirées à cette taille (6 % en largeur, 9 % en hauteur) : question K42.8 ; (b) le dessin a des pastilles I²C et d'alimentation hors de la carte, le volume n'a pas de broche à ces endroits : question K42.9 ; (c) les emplacements vides du vrai module (D1, D2…) restent vides ; (d) ancrage sur la masse de la prise Grove, faute de patte 1 sur la carte ; (e) le Hall garde le boîtier rond choisi par Frank, le vrai A3144 est souvent plus plat : question K42.10.
8. ℹ️ La ligne B2.16 ❌ regroupe les composants encore à refaire : la suite est en P28.8 à P28.10. Les autres lignes ❌ et ❓ de la recette sont déjà rangées dans leurs points P28.
9. ℹ️ Pas de `.vsix` (nuit). La planche `briques.png` n'a pas les briques neuves ; la doc le dit.

---

# v2026.10.0.160 (Kompix Editor) — P28.6 : relais OMRON et SRD refaits, marquage sur le volume (28/12/2026)

1. ✅ **Relais OMRON G5V-1** (B2.14), paquet `relais` `2026.12.0` : vrai boîtier noir de 12,3 × 7,3 × 9,9 mm à arêtes arrondies, porté par six pattes étamées pliées jusqu'aux pastilles du dessin. Inscription du vrai relais sur le dessus, trait blanc côté bobine.
2. ✅ **Relais SRD** (K35.5), paquet `relais-srd` `2026.12.2` : boîtier bleu redessiné aux mêmes cotes, avec logo, homologations, pouvoirs de coupure, référence, creux ronds, embase blanche et résine noire dessous. Broches réelles KiCad et rallonges inchangées.
3. ✅ **Marquage qui suit la tension** : « 24VDC » sur l'OMRON, « SRD-48VDC-SL-C » sur le SRD. Un maillage par tension dans le paquet. Kablix les lit déjà : rien à y changer.
4. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` au bout de la patte B1 des deux relais. Dessins 2D, pattes et simulation inchangés.
5. ✅ **Briques neuves** : `pattePliee`, `boitierCreux` et `inscription`. Mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md).
6. ✅ **Contrôles** : typage et construction verts ; seuls les deux paquets du lot changent. Tests de volume et de marquage rouges sur les anciens paquets. Volumes regardés dans Kompix Editor et dans la vue 3D de Kablix, comparés à des photos.
7. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc à vraie souris non relancé : aucun geste touché.
8. ℹ️ **Écarts constatés** : l'aide du SRD annonçait des tensions jusqu'à 24 V et 5 V par défaut ; elle dit maintenant 60 V aux deux endroits, comme le paquet. Si K36.11 ramène le défaut à 5 V, l'aide devra suivre.
9. ⏳ **Choix faits sans Frank** : (a) le SRD porte « SONGLE », la marque la plus courante sur les modules, alors que le paquet s'appelle SANYOU : question K41.8 ; (b) pattes de l'OMRON pliées vers les pastilles, car le dessin est plus large que le vrai relais : question K41.9 ; (c) « MADE IN CHINA » sur l'OMRON, comme sur les photos ; (d) la fiche OMRON donne une bobine de 150 mW, Kablix en simule 200 : question K41.10.
10. ℹ️ Pas de `.vsix` (nuit). La planche `briques.png` n'a pas les briques neuves ; la doc le dit.

---

# v2026.10.0.159 (Kompix Editor) — P28.5b : capteurs de température, de pouls et d'inclinaison refaits (28/12/2026)

Suite et fin de P28.5 (B2.13).

1. ✅ **Capteur de température**, paquet `ntc-temp` `2026.12.0` : module de type KY-013, carte bleu nuit de 19 × 15 mm criblée de trous étamés, perle noire au bout de deux fils cintrés, résistance CMS, soudures, inscriptions.
2. ✅ **Capteur de pouls**, paquet `heartbeat` `2026.12.0` : module de type KY-039, carte de 20 × 15 mm, LED 5 mm et récepteur plat à résine claire, métal visible à l'intérieur.
3. ✅ **Capteur d'inclinaison**, paquet `tilt` `2026.12.0` : module de type KY-020, carte de 19 × 15 mm, interrupteur à bille à gaine bleue et embouts blancs, couché en diagonale.
4. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` au bout de la broche GND, première patte du dessin. Bouts de broches inchangés.
5. ✅ **Inscriptions blanches** sur `pir` `2026.12.1` et `hcsr04` `2026.12.2` : elles étaient peintes en bleu clair. Contrôle ajouté aux deux tests.
6. ✅ **Briques neuves** : `perleCTN`, `ledClaireCouchee`, `phototransistorPlat`, `interrupteurBille`, `plage`, et la fabrique de petits modules à trois broches (`lib/module-ky.ts`). Mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md).
7. ✅ **Contrôles** : typage et construction verts ; seuls les cinq paquets du lot changent. Tests de volume et de version rouges sur les anciens paquets. Trois modules neufs regardés sous six angles et comparés à des photos ; les cinq regardés dans la vue 3D de Kablix (dos du HC-SR04 : regardé dans Kompix Editor seulement).
8. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc à vraie souris non relancé : aucun geste touché.
9. ℹ️ **Écarts avec la consigne** : `dht22` n'avait pas le défaut de couleur, il n'a pas changé ; le volume du `hcsr04` sort de `build-meca.ts`, pas d'un `convert-hcsr04.ts`.
10. ⏳ **Choix faits sans Frank** : (a) taille des vrais modules ; le dessin du capteur de température est environ 26 % plus grand : question K40.8 ; (b) cartes bleu nuit comme les dessins, alors que les vraies sont souvent noires : question K40.9 ; (c) capteur de pouls : carte rectangulaire du dessin, d'autres marques vendent sous ce nom un modèle rond à câble : question K40.10 ; (d) petits composants placés à l'œil d'après photo, valeurs inscrites plausibles.
11. ℹ️ `chassis-2-roues` : le paquet en place contient un axe d'essai `axe1` de Frank, absent du script. Laissé tel quel.
12. ℹ️ Pas de `.vsix` (nuit). La planche `briques.png` n'a pas les briques neuves ; la doc le dit.

---

# v2026.10.0.158 (Kompix Editor) — P28.5 : capteurs de flamme, de lumière, de gaz et de son refaits (28/12/2026)

Première partie de P28.5 (B2.12). Le reste (ntc-temp, heartbeat, tilt, B2.13) est noté P28.5b.

1. ✅ **Capteur de flamme et capteur de lumière**, paquets `flame` et `photoresistor` `2026.12.0` : vraie carte LM393 du commerce (32 × 14 mm, bleu nuit), réglage bleu, circuit intégré **noir**, résistances, condensateurs, deux LED, soudures, inscriptions, barrette coudée. Au bout, photodiode infrarouge noire ou photorésistance à serpentin, couchée sur ses fils.
2. ✅ **Capteur de gaz**, paquet `gas-sensor` `2026.12.0` : module MQ-2 sur carte bleue de 40 × 21 mm, capteur Ø 19,9 à coiffe de toile métallique tressée ; au dos, circuits **noirs**, réglage, diode, bobine, condensateurs, inscriptions.
3. ✅ **Capteur de son**, paquet `sound` `2026.12.0` : carte rouge de 36 × 15 mm, micro à électret Ø 9,7 couché dans l'encoche, réglage multitours à vis laiton, circuit intégré **noir**.
4. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` au bout de la première broche du dessin (VCC pour la flamme et la lumière, AOUT pour le gaz et le son). Bouts de broches inchangés, sur les pastilles du dessin.
5. ✅ **Briques neuves** : capteurs couchés (`photodiodeIR`, `photoresistance`, `microElectret`), `capteurGaz`, `potentiometreMultitour`, `potentiometreCMS`, `diodeSMA`, `condensateurTantale`, `inductanceCMS`, `carteContour`, et la carte LM393 complète (`lib/module-lm393.ts`). Mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md).
6. ✅ **Défaut trouvé dans la vue 3D de Kablix** : une pièce maillée d'une seule couleur était peinte à la teinte de sa matière, donc photodiode noire et inscriptions blanches en **bleu clair**. Corrigé pour les quatre paquets : la pièce porte sa teinte. Test commun ajouté, rouge sur les paquets d'avant correction.
7. ✅ **Contrôles** : typage et construction verts ; seuls les quatre paquets du lot changent. Tests de volume et de version rouges sur les anciens paquets. Aucune collision interne. Images regardées sous six angles, comparées à des photos des vrais modules, puis les quatre regardés dans la vue 3D de Kablix.
8. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc à vraie souris non relancé : aucun geste touché.
9. ⏳ **Choix faits sans Frank** : (a) taille des vrais modules, différente du dessin à plat : question K39.8 ; (b) flamme et lumière partagent la même carte bleue, alors que le KY-026 est souvent noir avec un réglage multitours : question K39.9 ; (c) capteur de gaz : ordre AOUT, DOUT, GND, VCC du dessin gardé, la photo montre DOUT, AOUT, GND, VCC : question K39.10 ; (d) petits composants placés à l'œil d'après photo, valeurs inscrites plausibles, logo du fabricant non repris, LED éteintes en blanc.
10. ℹ️ La fiche d'aide FR embarquée dans `flame`, `gas-sensor` et `sound` a suivi celle de Kablix, modifiée depuis. La planche `briques.png` n'a pas les briques neuves ; la doc le dit. Côté Kablix, rien à changer : ces paquets ne sont pas embarqués, ils viennent de la bibliothèque.
11. ℹ️ Pas de `.vsix` (nuit).

---

# v2026.10.0.157 (Kompix Editor) — P28.4 : vrai DHT22, PIR à dôme de Fresnel (28/12/2026)

1. ✅ **DHT22** (B2.10), paquet `dht22` `2026.12.0` : vrai boîtier blanc de 15,1 × 25,1 × 7,7 mm, fentes réellement ouvertes avec le circuit et les capteurs au fond, patte de fixation percée, dos en résine, inscription, quatre broches. Plus de plaque grise posée sur une face pleine.
2. ✅ **PIR** (B2.11), paquet `pir` `2026.12.0` : vraie lentille de Fresnel d'un seul tenant, 51 facettes en couronnes, chacune avec son cadre et son creux. Carte bleue du module HC-SR501 (32,2 × 24,3 mm) ; au dos, circuit BISS0001 et régulateur **noirs**, réglages SENS et TIME, cavalier, quatre condensateurs chimiques, soudures, inscriptions.
3. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` au bout de la broche VCC, sur les deux.
4. ✅ **Briques neuves**, réutilisables pour P28.5 à P28.10 : `domeFresnel`, `potentiometreDebout`, `cavalier`, `diodeCMS`, boîtier SOT-89, et longueur de patte réglable (`perce`) sur la barrette mâle et le condensateur chimique. Mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md).
5. ✅ **Contrôles** : typage et construction verts ; seuls les deux paquets du lot changent. Tests neufs rouges sur les anciens paquets. Aucune collision interne. Images regardées sous six angles et comparées à des photos des vrais modules ; les deux composants regardés aussi dans la vue 3D de Kablix (PIR : avant un dernier raccourcissement de pattes cachées dans la carte).
6. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, les 9 mêmes (araignée, châssis 2 roues, LED, relais SRD : question K36.11). Banc à vraie souris non relancé : aucun geste touché.
7. ⏳ **Choix faits sans Frank** : (a) le PIR prend la taille du vrai module, plus grand que son dessin, et sa barrette descend sous la carte ; (b) ordre des broches VCC, OUT, GND gardé comme dans le dessin de Kablix, alors que la photo du module montre l'ordre inverse vu du même côté : question K38.8 ; (c) lentille opaque, blanc laiteux ; (d) petits composants du dos placés à l'œil d'après photo, résistances toutes marquées « 103 » ; (e) DHT22 couché, face à fentes vers le haut, inscription « AOSONG DHT22 / AM2302 ».
8. ℹ️ La planche `briques.png` n'a pas les briques neuves ; la doc le dit. Côté Kablix, rien à changer : `dht22` et `pir` ne sont pas embarqués, ils viennent de la bibliothèque.
9. ℹ️ Pas de `.vsix` (nuit).

---

# v2026.11.5.518 — P28.14 : fin de course et barre de LED dans la vue 3D (28/12/2026)

1. ✅ **Fin de course sans volume** (A10.7c) : la bibliothèque de Frank a le `fin-de-course` publié, `2026.12.1`, avec son seul dessin 2D. Plus récent que le paquet embarqué `2026.12.0`, il passait devant. Un paquet de bibliothèque sans volume cède maintenant la place au paquet embarqué ; un paquet au volume cassé reste en place, pour que l'erreur se voie. Constaté puis corrigé avec sa vraie bibliothèque.
2. ✅ **Barre de LED éteinte** (A10.8a) : la feuille n'envoyait rien pour `led-bar`, et la scène ignorait les pièces `segment-N`. Chaque segment a son point lumineux, son halo court et la couleur de la feuille (palettes communes dans `palettes-barre.mts`).
3. ✅ **Bras qui ne touche pas le galet** (A10.6b, point 2.2.29) : il passait 0,3 mm devant, et la tolérance de contact (0,5 mm) le comptait comme touché. Fin de course couché et rapproché : au repos, le galet est 1,8 mm en travers du bras ; à 90°, le levier bascule et le galet reste contre le bout du bras. Feuille et 3D disent la même chose. Seul le montage 3D du `.projix` change : feuille et réglages de Frank identiques octet à octet.
4. ✅ **Bancs** : `verify:paquets3d` (paquet 2D seul, paquet cassé), `verify:halo3d` (barre), `verify:vue3d` (bras sans came, galet en travers), `verify:fdc3d` de bout en bout avec une bibliothèque comme celle de Frank, plus la barre. Contre-épreuves rouges sur l'ancien comportement. Images regardées.
5. ✅ `verify:exemples-meca` était rouge avant ce lot : Frank a rapproché l'aimant de `bras-servo-aimant` (13 → 11,4 mm). Le banc lit la distance dans le projet ; la retouche reste.
6. ℹ️ **Extension installée** : au moment du lot, VS Code avait Kablix **2026.12.3** (branche `main`, sans vue 3D). Même identifiant que la nôtre : l'une remplace l'autre. La recette fait vérifier la version d'abord. L'essai a été refait dans la vraie page avec sa bibliothèque, pas dans son VS Code installé.
7. ⏳ Vue 3D fermée, le fin de course ne réagit qu'à la souris (choix de D7c) : question en A10.7e.
8. ℹ️ Pas de `.vsix` (nuit). Documentation EN de la vue 3D : avant publication.
9. ℹ️ Typecheck et construction OK, `verify:recette` 74/74, `verify:exemples-meca` 105/105 (compilation sautée, arduino-cli absent). `verify:all` : 186/193. `verify:analyseur-onewire-glisse`, `-sans-declenchement` et `-marqueurs` rouges sous charge, verts rejoués seuls. Rouges hors lot : `verify:linter` (ruban Pico), `verify:i18n` et `verify:help-bars` (ES/ZH/EN avant publication), `verify:relais-marquage` (`relais-srd.kompix` enregistré par Frank avec 60 V par défaut : question K36.11).

---

# v2026.10.0.156 (Kompix Editor) — P28.3 : briques de carte communes, HC-SR04 refait (28/12/2026)

1. ✅ **Briques réutilisables** : `packages/kompix-core/scripts/lib/briques.ts`, catalogue et mode d'emploi dans [briques.md](../Kablix/kompix_editor/docs/briques.md). Circuits intégrés DIP, SOIC, SSOP et QFP, régulateurs, résistances, condensateurs et LED CMS, résistances et condensateurs traversants, quartz, potentiomètre de réglage, bouton, barrettes mâles, coudées et femelles, borniers, prises USB (A, B, mini, micro, C) et jack, dôme, soudures, sérigraphie, carte percée et trous de fixation. **À utiliser pour les points P28.4 à P28.10.**
2. ✅ **HC-SR04** (point neuf 4), paquet `hcsr04` `2026.12.1` : trois circuits intégrés **noirs** au dos, douze résistances et condensateurs, soudures, inscriptions, barrette coudée à corps noir, quatre trous de fixation. Transducteurs, grilles, quartz et inscriptions de la face restent ceux du modèle coloré par Frank. Broches, axe `faisceau` et encombrement inchangés.
3. ✅ **Point d'ancrage** (point neuf 5) : axe `patte-1` au bout de la broche VCC. Fait pour le HC-SR04 seulement ; les autres cartes suivent dans leurs lots.
4. ✅ **Contrôles** : typage et construction verts, briques toutes fermées et aux cotes. Les tests neufs du HC-SR04 sont rouges sur l'ancien paquet. Images regardées : planche des briques, HC-SR04 sous plusieurs angles, comparé à une photo du module.
5. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, 9 échecs (araignée, châssis 2 roues, LED, relais SRD : question K36.11) ; banc à vraie souris, 10 échecs, les mêmes avec l'ancien paquet.
6. ℹ️ **Écarts constatés** : le modèle d'origine n'a que deux trous de fixation, le vrai module quatre. `chassis-2-roues.kompix` ne correspond plus à ce que produit son script, sans doute depuis l'enregistrement « tests » de Frank (non prouvé) ; laissé tel quel.
7. ⏳ **Choix faits sans Frank** : (a) circuits intégrés du HC-SR04 sans marquage ; (b) résistances toutes marquées « 103 » ; (c) emplacement des composants du dos relevé à l'œil sur une photo, boîtiers 0603 supposés ; (d) cotes courantes du commerce pour les briques sans norme (borniers, bouton, jack) ; (e) barrette et broches réunies en une seule pièce `broches`. Questions en K37.7 et K37.8.
8. ℹ️ Pas de `.vsix` (nuit). Suite côté Kablix : P28.19.

---

# v2026.10.0.155 (Kompix Editor) — P28.2 : LED en vrai dôme, intérieurs et teintes (28/12/2026)

1. ✅ **Vrai dôme** (K34.1, K34.4) : LED, LED RVB, photodiode et phototransistor ont un boîtier `corps` d'un seul tenant, maillage lissé `meshes/corps.glb` : collerette à méplat, cylindre Ø 5, demi-sphère de rayon 2,5, sommet à 8,6 mm. Plus aucune tranche empilée.
2. ✅ **Pattes raccourcies** (K34.2, K34.4) : propriété `legLength` « Longueur des pattes (mm) », de 2 à 27 pour la LED, de 2 à 28 pour la LED RVB. C'est une longueur maximale : à la valeur d'origine, les pattes gardent leurs longueurs différentes.
3. ✅ **LED RVB transparente ou diffusante** (K34.7) : propriété `finish` « Boîtier (3D) », diffusant par défaut.
4. ✅ **Photodiode et phototransistor** (K34.5, K34.8) : intérieur dessiné d'après des photos (plage plate, grande puce à surface sensible, plot, poteau, fil d'or) ; propriété `tint` « Teinte du boîtier (3D) » : transparent, bleu clair, bleu, bleu nuit, noir.
5. ✅ **Vue Kablix de l'éditeur** : elle ne dessinait pas les maillages, le boîtier y aurait disparu ; elle les dessine maintenant, pour tous les composants, jusqu'à 20 000 triangles par pièce. Au-delà, ou fichier non lu, un message le dit.
6. ✅ **Contrôles** : typage et construction verts ; seuls les quatre paquets du lot changent. Tests neufs rouges sur les anciens paquets et l'ancien code. Images regardées dans l'éditeur, dans la vue Kablix et dans la vraie vue 3D de Kablix (cinq teintes, pattes coupées, LED allumées avec leur halo) ; `verify:halo3d`, `verify:paquets3d` et `verify:volumes` de Kablix verts avec ces paquets.
7. ℹ️ **Échecs déjà là avant ce lot** : `npm test`, 9 échecs (araignée 5, châssis 2 roues, `led.kompix` couleur par défaut, relais SRD 2), venus des valeurs de l'enregistrement « tests » de Frank (question K36.11). La LED reste blanche par défaut, comme Frank l'a enregistrée. Banc à vraie souris : 10 échecs, les mêmes sur l'ancien code.
8. ⏳ **Choix faits sans Frank** : (a) cotes de l'intérieur de la photodiode et du phototransistor (plage 2,24 × 1,5 mm, surface sensible de 1,2 mm et de 0,8 mm) ; (b) cinq teintes fixes plutôt qu'une couleur libre, transparent par défaut (avant : gris clair) ; (c) `legLength`, `finish` et `tint` ne changent que le volume, pas le dessin à plat ; (d) pas de raccourcissement des pattes pour la photodiode et le phototransistor, non demandé. Questions en K34.9 et K34.10.
9. ℹ️ Limite : dans la vue Kablix de l'éditeur, un petit triangle de la surface sensible de la photodiode peut passer du mauvais côté selon l'angle (tri des facettes d'iso3d). La vraie vue 3D n'a pas ce défaut.
10. ℹ️ Pas de `.vsix` (nuit). Suite côté Kablix : P28.19.

---

# v2026.10.0.154 (Kompix Editor) — P28.1 : petits points d'interface (28/12/2026)

1. ✅ **Ctrl+A** (6) : toutes les pièces visibles choisies et teintées, dans la vue et dans l'arbre ; jamais le texte de la page (VS Code écoute `window`, la touche est arrêtée avant). Un champ de texte garde son Ctrl+A. Suppr retire la sélection en un envoi et un seul pas d'annulation (`removePieces`) ; Échap désélectionne ; une pièce cachée quitte la sélection.
2. ✅ **Bulles** (8) : bouton de barre ou ligne de menu = nom en tête, « Contraindre : … » (`tips.ts`, 19 commandes contrôlées).
3. ✅ **Légende des degrés de liberté** (9) : pastille arrondie aux couleurs du thème inversées, contraste mesuré 11,2 pour 1 en thème sombre.
4. ✅ **Arborescence** (10) : pièce liée ou contrainte à une autre, ou posée dessus, rangée en retrait sous elle (`tree.ts`) ; replier la porteuse cache aussi ce qu'elle porte. Panneau étroit : le bouton « Isoler » se tronque et les lignes de liaison passent sur plusieurs rangs, rien ne déborde.
5. ✅ **Flèches de déplacement** (2, côté Kompix Editor) : bulle x, y ou z au survol ; une bille d'axe sous la souris garde sa bulle. Côté Kablix : P28.11.
6. ✅ **Défaut trouvé en route** : Suppr ne faisait rien juste après un clic sur une case à cocher de l'arbre ; corrigé.
7. ✅ **Contrôles** : `npm run typecheck` et `npm run build` verts. Banc à vraie souris (section 32 neuve), avec les données d'avant l'enregistrement d54a91f : un seul échec, « châssis : plaque → inspecteur 3 + 3… », présent aussi sur l'ancien code ; le nouveau banc sur l'ancien code donne 10 échecs de plus. Trois fichiers de tests neufs ou complétés, rouges sur l'ancien code. Captures regardées.
8. ⏳ **`npm test` n'est pas vert sur `main`** : 9 échecs (araignée 5, châssis 2 roues, `led.kompix`, `relais-srd.kompix` 2). Ils viennent des fichiers modifiés par l'enregistrement « tests » de Frank (d54a91f : couleur blanche de la LED, relais à 60 V, araignée, châssis) ; avec les fichiers d'avant, 0 échec. Rien restauré. À trancher par Frank : garder ces valeurs (adapter les tests) ou revenir aux anciennes. Le banc, lancé avec ces fichiers, s'arrête aussi en route.
9. ⏳ **Choix faits sans Frank** : (a) pas de déplacement groupé après Ctrl+A, seulement Suppr ; (b) « posé dessus » = dessous à moins de 0,5 mm du dessus de l'autre et centre au-dessus d'elle, calculé sur les boîtes : un gros import STEP s'imbrique donc aussi ; (c) retrait de 9 px par niveau, quatre niveaux au plus ; (d) un nom trop long se tronque, il est complet dans sa bulle.
10. ℹ️ Pas de `.vsix` (nuit). Le code de Kablix n'a rien à suivre pour ce lot, hors P28.11 déjà prévu.

---

# v2026.11.5.517 — Relecture C6bb côté Kablix (platine d'essai : paquet `breadboard` contrôlé ; nuit du 26/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.153 (point 5 de v2026.11.5.516) ; rien sur `origin/mecatronique`, recette inchangée depuis v2026.11.5.503.
2. ✅ **Banc** `verify:volumes` 146/146 (+21) : contrôle du vrai `breadboard.kompix` — forme calculée, même `kind` `breadboard` ; tailles `mini` / `half` / `full` = `BREADBOARD_SIZES` ; attribut par défaut `size` `half` = catalogue ; pour chaque taille, `shape.mjs` lancé : trous = `breadboardPins()` (noms, place, ordre ; 170 / 396 / 834), cadre = `breadboardDims()`, un trou percé par patte dans le plateau plus la rainure, volume aux cotes du dessin (pas de 2,54 mm), bandes de rail seulement avec les rails ; deux platines mini et grande sur la même feuille : chacune son volume, aucun défaut ; axes `dessus` (z 8,5) et `dessous` vers le haut. Fonctions de Kablix regroupées dans le banc, pas de relevé par expression régulière. Aucun écart. Contre-épreuves : (a) rail + du haut de Kablix décalé de 1 px → 2 rouges ; (b) platine moyenne à 31 colonnes → 4 rouges ; rétabli → vert. `typecheck`, `build` verts.
3. ✅ **Code de Kablix** : rien à changer (les liaisons internes restent à la netlist, `breadboardStrips()`).
4. ⏳ **Suite de C6** : plus aucun type du catalogue de Kablix sans paquet ; le composant suivant est à choisir par Frank. Le point 429 (références du transistor) l'attend aussi. Aucune consigne Kompix Editor déposée.
5. ℹ️ CHANGELOG non touché : aucun changement visible (banc seul). Pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.153 (Kompix Editor) — C6bb : platine d'essai en 3D (nuit du 26/12/2026)

1. ✅ **Script** `packages/kompix-core/scripts/convert-breadboard.ts`, sur le modèle de `convert-led-strip.ts` (forme calculée) : `components/source/breadboard/shape.mjs` recopie `BREADBOARD_SIZES`, `breadboardDims()`, `breadboardPins()` (mêmes noms, mêmes positions px, même ordre) et `render()` de `<kablix-breadboard>` (Kablix n'a pas de fichier SVG). Capture `components/source/breadboard-capture.json` des trois tailles et du défaut ; `tools/capture-kablix.mjs` cherche maintenant la balise dans tous les `.mts` (ici `breadboard.mts`, sans suffixe `-element`). Le dessin n'a pas d'id (trous repérés par `data-pin`) : rien à préfixer. Trous hors grille de 10 px (marge de 16 px de Kablix) : avertissements attendus, comptés par le script.
2. ✅ **Paquet** `components/breadboard.kompix` : type `breadboard`, version `2026.12.0`, Béta, `kind` `breadboard`, catégorie `Boards` (celle que Kablix donne à ce `kind`), groupe électronique, 14 915 o. Attribut `size` `half`, propriété `size` (EN « Size » Mini / Medium / Large ; FR « Taille » Mini / Moyenne / Grande) ; libellés EN « Breadboard », FR « Platine d'essai » ; aide EN et FR reprises de Kablix. Volume calculé selon `size`, aux cotes du dessin : `corps` 5,5 et `plateau` 3 blancs (un trou carré par patte, rainure centrale), bandes `rail-*` rouge / bleue en décor (moyenne et grande) ; axes `dessus` (z = 8,5) et `dessous` ; aucun STEP. Mini 170 trous (48,768 × 34,036), moyenne 396 (81,788 × 50,292), grande 834 (165,608 × 50,292).
3. ✅ **Non-régression** : les 662 fichiers de `components/` d'avant le lot identiques au même octet (md5 avant/après) ; deux générations de `breadboard.kompix` identiques (md5 0bace220…).
4. ✅ **Tests** `packages/kompix-editor/test/breadboard.test.ts` (4 : dessin et pattes des trois tailles contre la capture, volume, paquet, éditeur) et `library.test.ts` (libellé FR, groupe, volume selon la taille). Contre-épreuves rouges : (a) un trou déplacé de 1 px → 2 rouges ; (b) deux pattes interverties → 2 rouges ; (c) `size` à `full` par défaut → 2 rouges ; rétabli → vert, paquet identique au même octet. `npm test` : kompix-core 553/553, kompix-editor 479/482 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank, non touchée). `npm run typecheck` et `npm run build` verts.
5. ✅ **Doc** : `docs/bibliotheque.md` (ligne au tableau, paragraphe platine d'essai), `roadmap.md` (C6bb, types sans paquet, suivant), `CHANGELOG.md` (Nouveauté, Composants, à la suite du Grove Shield pour Pico).
6. ⏳ Hauteur choisie sans Frank, bandes internes hors paquet, choix de `breadboard` fait sans Frank, ES/ZH avant publication — points 493 à 496.
7. ℹ️ Kablix en lecture seule (seul ce `todo.md` enregistré). Fichiers déjà modifiés chez Frank dans kompix_editor (`led.kompix`, `chassis-2-roues.*`, `Testeur.projix`, `toolbar-icons.ts`) non touchés. Suivant : plus aucun type du catalogue de Kablix sans paquet (`uno`/`nano`/`mega` → cartes `arduino-*`, `npn`/`pnp` → `transistor`, `condo-p-1`/`condo-p-2` → `ctype`) ; la suite de C6 est à choisir par Frank ; rien de commencé ; le point 429 reste à Frank. Pas de `.vsix` (nuit).

---

# v2026.11.5.516 — Relecture C6ba côté Kablix (Grove Shield pour Pico : paquet `grove-pico` contrôlé), puis consigne Kompix Editor de la platine d'essai (C6bb ; nuit du 26/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.152 (point 5 de v2026.11.5.515) ; rien sur `origin/mecatronique`, recette inchangée depuis v2026.11.5.503.
2. ✅ **Banc** `verify:volumes` 125/125 (+11) : contrôle du vrai `grove-pico.kompix` — volume fixe de 22 pièces, posé sur le rail 5 V : volume du paquet, aucun défaut, pas de copie par pièce ; 126 pattes, mêmes noms, même place, même ordre que `groveShieldPins()` (fonction de Kablix regroupée dans le banc, plus de relevé par expression régulière) ; attribut `pwr` `3v3` et choix `3v3` / `5v` = catalogue ; même `kind` `grove-shield` ; axes `dessous` et `socle` vers le haut ; axe `socle` au ras du dessus des deux barrettes femelles (10,1 mm) et centré entre elles ; Pico encastrée sur le shield (axe `dessous` → `socle`) : aucun défaut, et posée sur le socle elle suit le shield déplacé. Aucun écart. Contre-épreuves : (a) patte `SPI.CS` de Kablix décalée de 1 px → 1 rouge ; (b) `pwr` du catalogue à `5v` → 1 rouge ; rétabli → vert. `typecheck`, `build` verts.
3. ✅ **Pose de la Pico sur le socle** (point 5 de v2026.11.5.515) : rien à changer dans Kablix. L'encastrement garde la pose relative du document (le solveur, copie de kompix-core, n'aligne pas les axes) : c'est le montage 3D (Kompix Editor, « Contraindre » sur l'axe `socle`) qui pose la Pico à 10,1 mm, puis Kablix la garde sur le shield. La feuille ne décide pas de la hauteur (le suivi feuille → 3D de v2026.11.5.492 ne touche pas Z).
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6bb, `components/breadboard.kompix` par `convert-breadboard.ts`, forme calculée selon `size` (`mini` 17 colonnes sans rails, `half` 30, `full` 63 avec rails) : pattes de `breadboardPins()` dans leur ordre, dessin équivalent à `render()` (pas de SVG dans Kablix), volume : corps blanc, trous au pas de 2,54, rainure, bandes des rails ; axes `dessus` et `dessous` ; bandes internes hors paquet ; `kind` `breadboard`, Béta, `2026.12.0` ; trois contre-épreuves. Choix de `breadboard` fait sans Frank (suivant proposé en C6ba ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.153 attendue au lot Kablix suivant : contrôle du vrai `breadboard.kompix` dans `verify:volumes` (pattes des trois tailles contre `breadboardPins()`).
6. ℹ️ CHANGELOG non touché : aucun changement visible (banc seul). Pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.152 (Kompix Editor) — C6ba : Grove Shield pour Pico en 3D (nuit du 26/12/2026)

1. ✅ **Script** `packages/kompix-core/scripts/convert-grove-pico.ts`, sur le modèle de `convert-sonde-logique.ts` : dessin de Kablix (`externe/grove-pico.svg`) copié tel quel dans `components/source/grove-pico/grove-pico.svg`, 126 pattes `pins.json` dans l'ordre de `groveShieldPins()`, capture `components/source/grove-pico-capture.json` (boîtes de la carte, des rangées du socle, des dix ports, du SPI, de l'interrupteur et du curseur). Chaînes de matrices contrôlées, chaque patte sur un seul trou, seuls les six trous de la barrette 2 × 3 de droite libres, ids préfixés `grove-pico-`. `tools/capture-kablix.mjs` trouve maintenant l'élément défini dans un autre fichier (`grove-shield-element.mts`).
2. ✅ **Paquet** `components/grove-pico.kompix` : type `grove-pico`, version `2026.12.0`, Béta, `kind` `grove-shield`, sans catégorie (comme les cartes et modules), groupe électronique, 110 614 o. Volume À PLAT aux cotes du dessin, 22 pièces : `carte` 57,849 × 62,759 × 1,6 verte avec ses 4 trous de fixation, `socle-haut` / `socle-bas` (barrettes femelles 1 × 20, 8,5), dix `grove-*` blancs de 6, `spi` 2,5 et six broches dorées, `interrupteur` et `curseur` en décor (position 3V3) ; axes `dessous` et `socle` ; aucun STEP ; aucun `pinRoles` ; attribut `pwr` `3v3`, propriété `pwr` (EN « Grove VCC rail », 3.3 V / 5 V (VBUS) ; FR « Alimentation des ports Grove (VCC) », 3,3 V / 5 V (VBUS)) ; aide EN et FR reprises de Kablix.
3. ✅ **Non-régression** : les 658 fichiers de `components/` d'avant le lot identiques au même octet (md5 avant/après) ; deux générations de `grove-pico.kompix` identiques (md5 dd78f9d3…).
4. ✅ **Tests** `packages/kompix-editor/test/grove-pico.test.ts` (5) et `library.test.ts` (libellé FR, groupe). Contre-épreuves rouges : (a) trou du socle déplacé de 1 mm → génération refusée et 1 rouge ; (b) deux pattes permutées → génération refusée et 1 rouge ; (c) `pwr` à `5v` par défaut → 1 rouge ; rétabli → vert, paquet identique au même octet. `npm test` : kompix-core 553/553, kompix-editor 474/477 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank, non touchée). `npm run typecheck` et `npm run build` verts.
5. ✅ **Doc** : `docs/bibliotheque.md` (ligne au tableau, paragraphe Grove Shield pour Pico), `roadmap.md` (C6ba, types sans paquet, suivant proposé), `CHANGELOG.md` (Nouveauté, Composants, à la suite de la sonde logique).
6. ⏳ Hauteurs choisies sans Frank, curseur fixe en 3V3, liaisons internes hors paquet, aucun `pinRoles`, choix de `grove-pico` fait sans Frank, ES/ZH avant publication, trous du port D20 décalés de 1 px, barrette 2 × 3 de droite non construite, six clip-path orphelins — points 484 à 492.
7. ℹ️ Kablix en lecture seule (seul ce `todo.md` enregistré). Fichiers déjà modifiés chez Frank dans kompix_editor (`led.kompix`, `chassis-2-roues.*`, `Testeur.projix`, `toolbar-icons.ts`) non touchés. Suivant proposé : `breadboard` ; rien de commencé ; le point 429 reste à Frank. Pas de `.vsix` (nuit).

---

# v2026.11.5.515 — Relecture C6az côté Kablix (sonde logique : paquet `sonde-logique` contrôlé), puis consigne Kompix Editor du Grove Shield pour Pico (C6ba ; nuit du 26/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.151 (point 5 de v2026.11.5.514) ; rien sur `origin/mecatronique`, recette inchangée depuis v2026.11.5.503.
2. ✅ **Banc** `verify:volumes` 114/114 : contrôle du vrai `sonde-logique.kompix` sur le modèle de l'oscilloscope — volume fixe de 5 pièces, posé sur une autre voie (`voie` `3`, `accroche` `D13`) : volume du paquet, aucun défaut, pas de copie par pièce ; même patte `G` que `SONDE_PIN` de `kablix-sonde-logique` ; mêmes attributs que le catalogue (`voie`, `accroche`, vides) hors `etiquette` ; choix de couleur = choix vide + les huit voies de `NOMS_VOIES` (indices et noms) ; `fenetre` absente du paquet ; même `kind` `logic-probe`. Aucun écart. Contre-épreuves : (a) patte de Kablix décalée de 1 px → 1 rouge ; (b) nom de voie changé → 1 rouge ; rétabli → vert. `typecheck`, `build` verts.
3. ✅ **Code de Kablix** : rien à changer (la reteinte par voie reste sur la feuille, point 477).
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6ba, `components/grove-pico.kompix` par `convert-grove-pico.ts`, volume aux cotes de `grove-pico.svg` (220 × 251,64 px) : carte, barrettes femelles du socle, dix ports Grove, SPI 2×3, interrupteur en décor ; toutes les pattes de `groveShieldPins()` dans leur ordre ; attribut et propriété `pwr` (`3v3` / `5v`) ; axe `socle` où reposera la Pico ; liaisons internes hors paquet (netlist de Kablix) ; `kind` `grove-shield`, Béta, `2026.12.0` ; trois contre-épreuves. Choix de `grove-pico` fait sans Frank (suivant proposé en C6az ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.152 attendue au lot Kablix suivant : contrôle du vrai `grove-pico.kompix` dans `verify:volumes`, et pose de la Pico sur l'axe `socle` dans la vue 3D (aujourd'hui rien ne surélève une carte enfichée sur le shield).
6. ℹ️ CHANGELOG non touché : aucun changement visible (banc seul). Pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.151 (Kompix Editor) — C6az : sonde logique en 3D (nuit du 26/12/2026)

1. ✅ **Script** `packages/kompix-core/scripts/convert-sonde-logique.ts`, sur le modèle de `convert-oscillo.ts` : dessin de Kablix (`externe/grip-fil.svg`) copié tel quel dans `components/source/sonde-logique/sonde-logique.svg`, patte `pins.json` (`G` en (10 ; 70)), capture `components/source/sonde-logique-capture.json` (boîtes du corps, de l'embase, de la mâchoire, du levier, de la vis, de la tige et du groupe `g50`) ; contrôle des chaînes de matrices (racine, `g50`, rotation de la tige) et du bout de la tige sur la patte (0,155 px) ; ids préfixés `sonde-logique-`.
2. ✅ **Paquet** `components/sonde-logique.kompix` : type `sonde-logique`, version `2026.12.0`, Béta, `kind` `logic-probe`, catégorie Instruments, 25 785 o. Volume À PLAT aux cotes du dessin : `corps` 10,748 × 10,748 × 7 (tourné de 45°, coins arrondis), `embase` 4,844 × 4,844 × 7, `machoire` × 3, `levier` × 1 en décor, tous verts `#a4de63`, `pointe` métallique (tige, bout sur la patte G) ; 5 pièces, axes `dessous` et `pointe` ; aucun STEP, pas de câble. Attributs `voie` et `accroche` (vides, ordre du catalogue, sans `etiquette`), propriété `voie` « Couleur » (huit couleurs de `NOMS_VOIES` plus « Attribuée à la pose ») ; `fenetre` absente (réglage global) ; aucun `pinRoles`. Pas de simulation (capture par l'analyseur logique de Kablix). Libellés EN `Logic probe` et FR `Sonde logique`, aide EN et FR.
3. ✅ **Non-régression** : les 654 fichiers de `components/` d'avant le lot identiques au même octet (md5 avant/après) ; deux générations de `sonde-logique.kompix` identiques (md5 16b517a3…).
4. ✅ **Tests** `packages/kompix-editor/test/sonde-logique.test.ts` (5) et `library.test.ts` (libellé FR, groupe). Contre-épreuves rouges : (a) pointe déplacée de 1 mm → 1 rouge ; (b) patte renommée → 3 rouges ; (c) `voie` à `0` par défaut → 1 rouge ; rétabli → vert, paquet identique au même octet. `npm test` : kompix-core 553/553, kompix-editor 468/471 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank). `typecheck` et `build` verts.
5. ✅ **Doc** : `docs/bibliotheque.md` (ligne au tableau, paragraphe sonde logique), `roadmap.md` (C6az, types sans paquet, suivant proposé), `CHANGELOG.md` (Nouveauté, Composants, à la suite de l'oscilloscope).
6. ⏳ Épaisseurs choisies sans Frank, couleur fixe en 3D, choix de `sonde-logique` fait sans Frank, ES/ZH avant publication, choix « Attribuée à la pose », aucun `pinRoles`, pas de câble, écart du recalage — points 476 à 483.
7. ℹ️ Kablix en lecture seule (seul ce `todo.md` enregistré). Fichiers déjà modifiés chez Frank dans kompix_editor (`led.kompix`, `chassis-2-roues.*`, `Testeur.projix`, `toolbar-icons.ts`) non touchés. Suivant proposé : `grove-pico`, puis `breadboard` ; rien de commencé ; le point 429 reste à Frank. Pas de `.vsix` (nuit).

---

# v2026.11.5.514 — Relecture C6ay côté Kablix (oscilloscope : paquet `oscillo` contrôlé), puis consigne Kompix Editor de la sonde logique (C6az ; nuit du 26/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.150 (point 5 de v2026.11.5.513) ; rien sur `origin/mecatronique`, recette inchangée depuis v2026.11.5.503.
2. ✅ **Banc** `verify:volumes` 107/107 : contrôle du vrai `oscillo.kompix` sur le modèle du multimètre — volume fixe de 8 pièces, posé avec d'autres réglages (5 V/div, 1 ms/div, front descendant) : volume du paquet, aucun défaut, pas de copie par pièce ; mêmes pattes, même ordre que `kablix-oscillo` ; mêmes neuf attributs que le catalogue (valeurs et ordre) hors `etiquette` ; mêmes choix Volts/div ; même `kind` `scope`. Aucun écart. Contre-épreuves : (a) `etiquette` gardée dans la comparaison → 1 rouge ; (b) un choix Volts/div retiré côté Kablix → 1 rouge ; rétabli → vert. `typecheck`, `build` verts.
3. ✅ **Code de Kablix** : rien à changer (l'oscilloscope n'est pas une carte ; trace, curseurs et déclenchement restent sur la feuille).
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6az, `components/sonde-logique.kompix` par `convert-sonde-logique.ts`, volume simplifié de la pince aux cotes de `grip-fil.svg` (80 × 80 px), une patte `G` en (10 ; 70), attributs `voie` et `accroche` hors `etiquette`, propriété `voie` (huit couleurs), `fenetre` hors paquet (réglage global), `kind` `logic-probe`, couleur fixe en 3D, pas de simulation, Béta, `2026.12.0` ; trois contre-épreuves. Choix de `sonde-logique` fait sans Frank (suivant proposé en C6ay ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.151 attendue au lot Kablix suivant : contrôle du vrai `sonde-logique.kompix` dans `verify:volumes`.
6. ℹ️ CHANGELOG non touché : aucun changement visible (banc seul). Pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.150 (Kompix Editor) — C6ay : oscilloscope en 3D (nuit du 25/12/2026)

1. ✅ **Script** `packages/kompix-core/scripts/convert-oscillo.ts`, sur le modèle de `convert-multimetre.ts` : dessin de Kablix (`externe/oscillo.svg`) copié tel quel dans `components/source/oscillo/oscillo.svg`, pattes `pins.json` (`+`, `GND`), capture `components/source/oscillo-capture.json` (boîtes de la coque, de l'écran et de sa grille, des boutons, du bouton de déclenchement, du cadre des réglages, des prises) ; contrôle des chaînes du dessin (matrices de tous les groupes ancêtres : racine, `g2160`, `oscillo-ecran`, `oscillo-bouton-tension`, `oscillo-bouton-s_div`), des ids que cherche l'élément de Kablix, et des prises posées sur leurs pattes (à 0,02 px) ; ids préfixés `oscillo-` sans doubler le préfixe des ids déjà nommés `oscillo-…` par Frank (`oscille-cac-T`, faute de frappe d'origine, devient `oscillo-oscille-cac-T`).
2. ✅ **Paquet** `components/oscillo.kompix` : type `oscillo`, version `2026.12.0`, Béta, `kind` `scope`, catégorie Instruments, 30 244 o. Volume debout aux cotes du dessin : `boitier` 58,208 × 77,264 × 60, `face` grise, `ecran` 55,033 × 55,033, `bouton-volts` et `bouton-sdiv` Ø 5,962 × 6, `bouton-declenchement` 2,778 × 6,35 × 3 en décor (non pilotés), `banane-plus` (rouge) et `banane-gnd` (noire) Ø 3,767 × 8 centrées sur les pattes ; 8 pièces, axes `dessous`, `face`, `plus`, `gnd` ; aucun STEP. Rôles `+` → `+`, `-` → `GND`, neuf attributs du catalogue (valeurs et ordre, sans `etiquette`), propriétés `voltsdiv` (Volts/div), `sdiv` (Secondes/div), `triggeredge` (Front de déclenchement : Front montant / Front descendant). Pas de simulation (trace calculée par le moteur de Kablix). Libellés EN et FR `Oscilloscope`, aide EN et FR.
3. ✅ **Non-régression** : les 650 fichiers de `components/` d'avant le lot identiques au même octet (md5 avant/après) ; deux générations de `oscillo.kompix` identiques (md5 e5050263…).
4. ✅ **Tests** `packages/kompix-editor/test/oscillo.test.ts` (5) et `library.test.ts` (libellé FR, groupe électronique). Contre-épreuves rouges : (a) prise + déplacée de 1 mm → 1 rouge ; (b) ordre des pattes inversé → 3 rouges ; (c) `voltsdiv` à `2` par défaut → 1 rouge ; rétabli → vert, paquet identique au même octet. `npm test` : kompix-core 553/553, kompix-editor 462/465 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank). `typecheck` et `build` verts.
5. ✅ **Doc** : `docs/bibliotheque.md` (ligne au tableau, paragraphe oscilloscope), `roadmap.md` (C6ay, types sans paquet, suivant proposé), `CHANGELOG.md` (Nouveauté, Composants, à la suite du multimètre).
6. ⏳ Cotes et profondeur choisies sans Frank ; choix de `oscillo` fait sans Frank ; ES/ZH avant publication — points 473 à 475.
7. ℹ️ Relevé de Kablix vérifié (lecture seule) : catalogue, élément, pattes (50 ; 280) et (70 ; 280), centres des boutons (136,4 ; 259,59) et (175,1 ; 259,59), viewBox 230 × 300 conformes à la consigne. Au rendu, Kablix ajoute après le dessin la fenêtre de tracé, la trace, les curseurs, les flèches de déclenchement, les coches et les zones de clic, enveloppe les aiguilles dans des groupes tournants (`data-unwrap-export`) et pose `translate(0,0)` sur `trigger-button-mover` : le paquet garde le dessin, le test ignore ces ajouts. La boîte rendue d'un bouton est l'enveloppe du carré englobant tourné de 30° : seul son centre sert au contrôle, le diamètre vient du dessin. Rien modifié côté Kablix. Suivant proposé : sonde logique `sonde-logique`, puis `grove-pico`, `breadboard` ; rien de commencé ; le point 429 reste à Frank. Pas de `.vsix` (nuit).

---

# v2026.11.5.513 — Relecture C6ax côté Kablix (multimètre : paquet `multimetre` contrôlé), puis consigne Kompix Editor de l'oscilloscope (C6ay ; nuit du 25/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.149 (point 5 de v2026.11.5.512) ; rien sur `origin/mecatronique`, recette inchangée depuis v2026.11.5.503.
2. ✅ **Banc** `verify:volumes` 101/101 : contrôle du vrai `multimetre.kompix` sur le modèle du générateur BF — volume fixe de 6 pièces, posé en ampèremètre (`mode` `current`) : volume du paquet, aucun défaut, pas de copie par pièce ; mêmes pattes, même ordre que `kablix-multimetre` ; même attribut que le catalogue (`mode` `voltage`) hors `etiquette` ; même `kind` `meter`. Aucun écart. Contre-épreuves : (a) pattes de Kablix décalées de 1 px → 1 rouge ; (b) `etiquette` gardée dans la comparaison → 1 rouge ; rétabli → vert. `typecheck`, `build` verts.
3. ✅ **Code de Kablix** : rien à changer (le multimètre n'est pas une carte ; la teinte de la coque selon le mode reste sur la feuille).
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6ay, `components/oscillo.kompix` par `convert-oscillo.ts` sur le modèle de `convert-multimetre.ts`, volume aux cotes du dessin (`oscillo.svg` 230 × 300 px, échelle à lire dans le dessin), écran, boutons Volts/div, s/div et déclenchement en décor, pattes `+`, `GND`, neuf attributs du catalogue hors `etiquette` (valeurs et ordre), `kind` `scope`, pas de simulation (trace calculée par Kablix), Béta, `2026.12.0` ; trois contre-épreuves. Choix d'`oscillo` fait sans Frank (suivant proposé en C6ax ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.150 attendue au lot Kablix suivant : contrôle du vrai `oscillo.kompix` dans `verify:volumes`.
6. ℹ️ CHANGELOG non touché : aucun changement visible (banc seul). Pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.149 (Kompix Editor) — C6ax : multimètre en 3D (nuit du 25/12/2026)

1. ✅ **Script** `packages/kompix-core/scripts/convert-multimetre.ts`, sur le modèle de `convert-gbf.ts` : dessin de Kablix (`externe/multimetre.svg`) copié tel quel dans `components/source/multimetre/multimetre.svg`, pattes `pins.json` (`+`, `GND`), capture `components/source/multimetre-capture.json` (boîtes de la coque, de l'écran, de l'inter et de sa bague, des cadres bleus, des prises) ; contrôle des chaînes du dessin (matrices des groupes `g503`, `prise-plus`, `prise-gnd`, `inter-bascule` comprises) et des prises posées sur leurs pattes (à 0,01 px) ; ids préfixés `multimetre-`.
2. ✅ **Paquet** `components/multimetre.kompix` : type `multimetre`, version `2026.12.0`, Béta, `kind` `meter`, catégorie Instruments, 17 657 o. Volume debout aux cotes du dessin : `boitier` 67,018 × 22,191 × 60, `face` bleue, `ecran` 52,92 × 18,833 et `inter` Ø 4,1 × 5 en décor (levier non piloté), `banane-plus` (rouge) et `banane-gnd` (noire) Ø 3,767 × 8 centrées sur les pattes ; 6 pièces, axes `dessous`, `face`, `plus`, `gnd` ; aucun STEP. Rôles `+` → `+`, `-` → `GND`, attribut `mode` `voltage` (catalogue, sans `etiquette`), propriété `mode` (liste Tension continue / Courant continu, libellé Mesure). Pas de simulation (mesure calculée par le moteur de Kablix). Libellés EN `Multimeter`, FR `Multimètre`, aide EN et FR.
3. ✅ **Non-régression** : les 646 fichiers de `components/` d'avant le lot identiques au même octet (md5 avant/après) ; deux générations de `multimetre.kompix` identiques (md5 b1288099…).
4. ✅ **Tests** `packages/kompix-editor/test/multimetre.test.ts` (5) et `library.test.ts` (libellé FR, groupe électronique). Contre-épreuves rouges : (a) prise + déplacée de 1 mm → 1 rouge ; (b) ordre des pattes inversé → 3 rouges ; (c) `mode` à `current` par défaut → 1 rouge ; rétabli → vert, paquet identique au même octet. `npm test` : kompix-core 553/553, kompix-editor 456/459 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank). `typecheck` et `build` verts.
5. ✅ **Doc** : `docs/bibliotheque.md` (ligne au tableau, paragraphe multimètre), `roadmap.md` (C6ax, types sans paquet, suivant proposé), `CHANGELOG.md` (Nouveauté, Composants, à la suite du générateur BF).
6. ⏳ Cotes et profondeur choisies sans Frank ; choix de `multimetre` fait sans Frank ; ES/ZH avant publication — points 470 à 472.
7. ℹ️ Relevé de Kablix vérifié (lecture seule) : catalogue, élément, pattes (230 ; 70) et (250 ; 70), viewBox 270 × 90 conformes à la consigne. Au rendu, Kablix bascule le levier (groupe `data-unwrap-export`, en bas = tension), recale l'écran à droite, traduit les libellés Courant / Tension et teinte la coque selon le mode : le paquet garde le dessin. Prises Ø 3,767 (grand axe de l'ellipse) plutôt que 3,8 arrondi. Rien modifié côté Kablix. Suivant proposé : oscilloscope `oscillo`, puis `sonde-logique`, `grove-pico`, `breadboard` ; rien de commencé ; le point 429 reste à Frank. Pas de `.vsix` (nuit).

---

# v2026.11.5.512 — Relecture C6aw côté Kablix (générateur BF : paquet `gbf` contrôlé), puis consigne Kompix Editor du multimètre (C6ax ; nuit du 25/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.148 (point 5 de v2026.11.5.511) ; rien sur `origin/mecatronique`, recette inchangée depuis v2026.11.5.503.
2. ✅ **Banc** `verify:volumes` 96/96 : contrôle du vrai `gbf.kompix` sur le modèle de l'alimentation — volume fixe de 13 pièces, posé avec d'autres propriétés (carré 50 Hz) : volume du paquet, aucun défaut, pas de copie par pièce ; mêmes pattes, même ordre que `kablix-gbf` ; mêmes cinq attributs que le catalogue (valeurs et ordre) hors `etiquette` ; même `kind` `analog-source`. Aucun écart. Contre-épreuves : (a) `etiquette` gardée dans la comparaison → 1 rouge ; (b) pattes de Kablix décalées de 1 px → 1 rouge ; rétabli → vert. `typecheck`, `build` verts.
3. ✅ **Code de Kablix** : rien à changer (le générateur n'est pas une carte).
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6ax, `components/multimetre.kompix` par `convert-multimetre.ts` sur le modèle de `convert-gbf.ts`, volume aux cotes du dessin (`multimetre.svg` 270 × 90 px, cadre 66,52 × 21,69 mm), écran et inter à bascule en décor, pattes `+`, `GND`, attribut `mode` `voltage` (hors `etiquette`), `kind` `meter`, pas de simulation (mesure calculée par Kablix), Béta, `2026.12.0` ; trois contre-épreuves. Choix de `multimetre` fait sans Frank (suivant proposé en C6aw ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.149 attendue au lot Kablix suivant : contrôle du vrai `multimetre.kompix` dans `verify:volumes`.
6. ℹ️ CHANGELOG non touché : aucun changement visible (banc seul). Pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.148 (Kompix Editor) — C6aw : générateur BF en 3D (nuit du 25/12/2026)

1. ✅ **Script** `packages/kompix-core/scripts/convert-gbf.ts`, sur le modèle de `convert-alim.ts` : dessin de Kablix (`externe/GBF.svg`) copié tel quel dans `components/source/gbf/gbf.svg`, pattes `pins.json` (`Vs`, `GND`), capture `components/source/gbf-capture.json` (boîtes de la face, des boutons, des afficheurs, du curseur, des prises) ; contrôle des chaînes du dessin (matrices des groupes compris) et des prises posées sur leurs pattes ; ids préfixés `gbf-`, ids d'Inkscape gardés derrière (`gbf-bouton-fr__quence`).
2. ✅ **Paquet** `components/gbf.kompix` : type `gbf`, version `2026.12.0`, Béta, `kind` `analog-source` (celui de Kablix, admis tel quel), catégorie Instruments, 22 375 o. Volume debout aux cotes du dessin : `boitier` 39,423 × 35,454 × 60, `face` rouge, `bouton-amplitude`, `bouton-frequence`, `bouton-decalage`, `bouton-rapport-cyclique` Ø 6,5 × 6 centrés sur les boutons du dessin (et sur les centres de l'élément de Kablix), quatre `afficheur-*` et `curseur-forme` en décor, `banane-vs` (rouge) et `banane-gnd` (noire) Ø 3,8 × 8 centrées sur les pattes ; 13 pièces, axes `dessous`, `face`, `vs`, `gnd` ; aucun STEP. Rôles `signal` → `Vs`, `-` → `GND`, attributs `frequency`, `amplitude`, `offset`, `duty`, `waveform` (valeurs et ordre du catalogue), propriétés `waveform` (liste Sinus / Triangle / Carré), `frequency`, `amplitude`, `offset`, `duty` aux bornes et pas du catalogue (`suffixes` de Kablix sans équivalent dans le format). Pas de simulation (signal calculé par le moteur de Kablix). Libellés EN `Function generator`, FR `Générateur BF`, aide EN et FR.
3. ✅ **Non-régression** : les 642 fichiers de `components/` d'avant le lot identiques au même octet (md5 avant/après) ; deux générations de `gbf.kompix` identiques (md5 a9ffb7cb…).
4. ✅ **Tests** `packages/kompix-editor/test/gbf.test.ts` (5) et `library.test.ts` (libellé FR, groupe électronique). Contre-épreuves rouges : (a) prise Vs déplacée de 1 mm → 1 rouge ; (b) ordre des pattes inversé → 3 rouges ; (c) `amplitude` à 6 → 1 rouge ; rétabli → vert, paquet identique au même octet. `npm test` : kompix-core 553/553, kompix-editor 450/453 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank). `typecheck` et `build` verts.
5. ✅ **Doc** : `docs/bibliotheque.md` (ligne au tableau, paragraphe gbf), `roadmap.md` (C6aw, types sans paquet, suivant proposé), `CHANGELOG.md` (Nouveauté, Composants, à la suite de l'alimentation).
6. ⏳ Cotes et échelle choisies sans Frank ; choix de `gbf` fait sans Frank ; ES/ZH avant publication — points 467 à 469.
7. ℹ️ Relevé de Kablix vérifié (lecture seule) : catalogue l.1394, libellés FR l.616-624, pattes (70 ; 120) et (90 ; 120), viewBox 160 × 140 conformes à la consigne. Écart : l'échelle 42,33 × 37,04 mm est celle du CADRE ; la face dessinée fait 39,16 × 35,19 mm, prise pour le boîtier. Au rendu, Kablix place le curseur par son style (`translateY`) : le paquet garde le dessin. Rien modifié côté Kablix. Suivant proposé : multimètre `multimetre` ; rien de commencé ; le point 429 reste à Frank. Pas de `.vsix` (nuit).

---

# v2026.11.5.511 — Relecture C6av côté Kablix (alimentation de laboratoire : paquet `alim` contrôlé), puis consigne Kompix Editor du générateur BF (C6aw ; nuit du 25/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.147 (point 5 de v2026.11.5.510) ; rien sur `origin/mecatronique`, recette inchangée depuis v2026.11.5.503.
2. ✅ **Banc** `verify:volumes` 91/91 : contrôle du vrai `alim.kompix` sur le modèle de la batterie externe — volume fixe de 7 pièces, posé : volume du paquet, aucun défaut, pas de copie par pièce ; mêmes pattes, même ordre que `kablix-alim` (relevé des cotes décimales `95.65`, `92.87`, absent du contrôle de la batterie) ; mêmes attributs que le catalogue hors `etiquette`. Aucun écart. Contre-épreuves : (a) `etiquette` gardée dans la comparaison → 1 rouge ; (b) patte de Kablix décalée de 1 px → 1 rouge ; rétabli → vert. `typecheck`, `build` verts.
3. ✅ **Code de Kablix** : rien à changer (l'alimentation n'est pas une carte, pas de `PAQUET_DE_CARTE`).
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6aw, `components/gbf.kompix` par `convert-gbf.ts` sur le modèle de `convert-alim.ts`, volume aux cotes du dessin (`GBF.svg` 160 × 140 px, 42,33 × 37,04 mm à 96 ppp, échelle à confirmer), quatre boutons centrés sur le dessin, pattes `Vs`, `GND`, cinq attributs du catalogue hors `etiquette` (valeurs et ordre), pas de simulation (signal calculé par le moteur de Kablix), Béta, `2026.12.0` ; trois contre-épreuves. Choix de `gbf` fait sans Frank (suivant proposé en C6av ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.148 attendue au lot Kablix suivant : contrôle du vrai `gbf.kompix` dans `verify:volumes`.
6. ℹ️ CHANGELOG non touché : aucun changement visible (banc seul). Pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.147 (Kompix Editor) — C6av : alimentation de laboratoire en 3D (nuit du 25/12/2026)

1. ✅ **Script** `packages/kompix-core/scripts/convert-alim.ts`, sur le modèle de `convert-powerbank.ts` : dessin de Kablix (`externe/alim.svg`) copié tel quel dans `components/source/alim/`, pattes `pins.json` (`V+`, `GND`), capture `components/source/alim-capture.json` ; contrôle des chaînes et des prises posées sur leurs pattes.
2. ✅ **Paquet** `components/alim.kompix` : type `alim`, version `2026.12.0`, Béta, `kind` `psu`, catégorie Instruments, 14 114 o. Volume debout aux cotes du dessin : `boitier` 74,083 × 29,104 × 60, `face`, `ecran` et `led` (décor), `bouton` Ø 6,7 × 6, `banane-plus` (rouge) et `banane-moins` (noire) Ø 3,8 × 8 centrées sur les pattes ; 7 pièces, axes `dessous`, `face`, `v-plus`, `gnd` ; aucun STEP. Rôles `+` → `V+`, `-` → `GND`, attributs `voltage` 5 et `maxcurrent` 1, propriétés `voltage` et `maxcurrent`. Pas de simulation (le modèle `powerbank` ne convient pas). Libellés EN `Bench power supply`, FR `Alimentation de laboratoire`, aide EN et FR.
3. ✅ **Non-régression** : les 638 fichiers de `components/` d'avant le lot identiques au même octet (md5 avant/après) ; deux générations de `alim.kompix` identiques (md5 ed02151d…).
4. ✅ **Tests** `packages/kompix-editor/test/alim.test.ts` (5) et `library.test.ts` (libellé FR, groupe électronique). Contre-épreuves rouges : (a) prise V+ déplacée de 1 mm → 1 rouge ; (b) ordre des pattes inversé → 3 rouges ; (c) `maxcurrent` à 2 → 1 rouge ; rétabli → vert, paquet identique au même octet. `npm test` : kompix-core 553/553, kompix-editor 444/447 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank). `typecheck` et `build` verts.
5. ✅ **Doc** : `docs/bibliotheque.md` (ligne au tableau, paragraphe alim), `roadmap.md` (C6av, types sans paquet, suivant proposé), `CHANGELOG.md` (Nouveauté, Composants).
6. ⏳ Cotes et échelle choisies sans Frank ; choix de `alim` fait sans Frank ; ES/ZH avant publication — points 464 à 466.
7. ℹ️ Relevé de Kablix vérifié (lecture seule) : catalogue l.1374, pattes et dessin conformes à la consigne, bouton à (240,91 ; 68,9) ; aucun écart. Rien modifié côté Kablix. Suivant proposé : générateur BF `gbf`, ou multimètre `multimetre` ; rien de commencé ; le point 429 reste à Frank. Pas de `.vsix` (nuit).

---

# v2026.11.5.510 — Relecture C6au côté Kablix (Arduino Nano : son paquet `arduino-nano`), puis consigne Kompix Editor de l'alimentation de laboratoire (C6av ; nuit du 25/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.146 (point 5 de v2026.11.5.509) ; rien sur `origin/mecatronique`, recette inchangée depuis v2026.11.5.503.
2. ✅ **Code** : `nano: 'arduino-nano'` ajouté à `PAQUET_DE_CARTE` (`src/systeme.ts`), commentaire mis à jour ; `docs/systeme_specification.md` (cartes du schéma) : la Nano a son paquet.
3. ✅ **Banc** `verify:volumes` 87/87 : étage A2 charge aussi `arduino-nano.kompix` ; plus aucune carte sans volume ; Nano : type exact demandé puis `arduino-nano`, axes `fixation-1` à `fixation-4`, `usb`, `dessous`, 36 pièces dont `atmega328p`. Contre-épreuve (ligne `nano` retirée de la table) : 5 rouges ; rétabli → vert. `typecheck`, `build`, `verify:vue3d` 144 verts.
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6av, `components/alim.kompix` par `convert-alim.ts` sur le modèle de `convert-powerbank.ts` (même `kind` `psu`), volume aux cotes du dessin de Kablix (74,08 × 29,10 mm, profondeur 60 mm choisie sans Frank), pattes `V+`, `GND`, attributs du catalogue hors `etiquette`, Béta, `2026.12.0`, autres paquets identiques au même octet ; trois contre-épreuves. Choix de `alim` fait sans Frank (suivant proposé en C6au ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.147 attendue au lot Kablix suivant : contrôle du vrai `alim.kompix` dans `verify:volumes` (volume fixe, pattes et attributs comme `kablix-alim`, hors `etiquette`).
6. ✅ CHANGELOG : Nano et Pico 2 W ajoutés à la liste des cartes qui prennent leur volume 3D. Pas de ligne de recette (aucun paquet de carte embarqué : la Nano n'apparaît en 3D qu'avec le paquet dans la bibliothèque). Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.146 (Kompix Editor) — C6au : carte Arduino Nano en 3D (nuit du 25/12/2026)

1. ✅ **Script** `packages/kompix-core/scripts/build-cartes.ts` : carte `nano` ajoutée sur le modèle de l'Uno (même couleur, même `connecteur()` pour l'ICSP), boucle de fabrication étendue. Circuit rectangulaire 43,18 × 17,78 × 1,6, quatre trous Ø 1,78 aux coins, 2 × 15 pastilles au pas de 2,54 écartées de 15,24 mm (numérotation de la vraie carte : 1 = D1/TX au bout opposé à l'USB rangée haute, 16 = D13 côté USB rangée basse), prise mini-USB `usb` à −X, `usb-serie`, `reset` au centre, `atmega328p` (TQFP-32 7 × 7), `icsp` 2 × 3 au bout opposé. Aucune autre carte modifiée.
2. ✅ **Paquet** `components/arduino-nano.kompix` : type `arduino-nano`, version `2026.12.0`, Béta, `kind` `board` (groupe Cartes), 36 pièces, 6 axes (`fixation-1` à `fixation-4`, `usb` vers −X, `dessous`), 3 992 o. Libellés EN `Arduino Nano board`, FR `Carte Arduino Nano`, descriptions EN et FR. Aucune patte. Aucun STEP.
3. ✅ **Non-régression** : les 637 fichiers de `components/` d'avant le lot (dont 68 `.kompix`) identiques au même octet (md5 avant/après) ; deux générations de `arduino-nano.kompix` identiques.
4. ✅ **Tests** `packages/kompix-editor/test/arduino-nano.test.ts` (7) ; `cartes.test.ts` (5 tests de plus, dont trous retrouvés par `anchor.ts`) et `library.test.ts` (libellé FR dans le groupe Cartes) étendus. Contre-épreuves rouges : (a) trou décalé de 1 mm → 5 rouges ; (b) pastille 7 retirée → 1 rouge ; (c) axe `usb` déplacé de 1 mm → 2 rouges ; rétabli → vert, paquets identiques au même octet. `npm test` : kompix-core 553/553, kompix-editor 438/441 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank). `typecheck` et `build` verts.
5. ✅ **Doc** : `docs/bibliotheque.md` (ligne au tableau, paragraphe Nano), `roadmap.md` (C6au, types sans paquet, suivant proposé), `CHANGELOG.md` (Nouveauté, Composants).
6. ⏳ Cotes choisies sans Frank (plan officiel non relevé) ; choix de `arduino-nano` fait sans Frank ; ES/ZH avant publication — points 461 à 463.
7. ℹ️ Relevé de Kablix vérifié (lecture seule) : catalogue l.824 `nano` (`kablix-arduino-nano`), broches de `arduino-nano-element.mts` conformes à la consigne, ICSP en x = 170/180 (y 30 à 50) ; `PAQUET_DE_CARTE` sans `nano` ; aucun écart. Rien modifié côté Kablix. Suivant proposé : alimentation de laboratoire `alim`, rien de commencé ; le point 429 reste à Frank. Pas de `.vsix` (nuit).

---

# v2026.11.5.509 — Relecture C6at côté Kablix (Pico 2 W : son paquet, puce RP2350, capot Wi-Fi), puis consigne Kompix Editor de l'Arduino Nano (C6au ; nuit du 25/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.145 (point 5 de v2026.11.5.508) ; rien sur `origin/mecatronique`, recette inchangée depuis v2026.11.5.503.
2. ✅ **Relecture** : aucun écart. `pico2w.kompix` (51 pièces) passe avant le repli `PAQUET_DE_CARTE` sur `pico`, mêmes axes nommés que la Pico, aucun défaut une fois posé ; puce `rp2350`, pas de `rp2040` ; capot `wifi` présent. Rien modifié dans le code de Kablix.
3. ✅ **Banc** `verify:volumes` 84/84 : `pico2w` ajouté à la boucle des variantes (6 contrôles), plus un contrôle du capot `wifi` par variante (présent sur `picow` et `pico2w`, absent sur `pico2`). Contre-épreuve (puce attendue `rp2040`, capot attendu absent) : 2 rouges ; rétabli → vert.
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6au, `components/arduino-nano.kompix` (nom calé sur `arduino-uno` et `arduino-mega`) dans `build-cartes.ts`, circuit 43,18 × 17,78, 2 × 15 pastilles, mini-USB vers −X, ICSP au bout opposé, mêmes axes que le Uno, Béta, `2026.12.0`, autres paquets identiques au même octet ; trois contre-épreuves. Choix de la Nano fait sans Frank (l'un des deux suivants proposés en C6at, `alim` après ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.146 attendue au lot Kablix suivant : ajouter `nano: 'arduino-nano'` à `PAQUET_DE_CARTE` (`src/systeme.ts`) et le contrôle du vrai paquet à `verify:volumes`.
6. ℹ️ Rien de visible pour l'utilisateur (aucun paquet de carte embarqué) : pas d'entrée au CHANGELOG, pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.145 (Kompix Editor) — C6at : carte Pico 2 W en 3D (nuit du 24/12/2026)

1. ✅ **Script** `packages/kompix-core/scripts/build-cartes.ts` : carte `pico2w` dérivée de `picow` (circuit, trous, pastilles, prise, BOOTSEL, flash, LED, capot `wifi`, zone `antenne` nue, trois points SWD en 30 mm, axes nommés), puce `rp2040` renommée `rp2350` (même place, 7 × 7). Aucune autre carte touchée.
2. ✅ **Paquet** `components/pico2w.kompix` : type `pico2w`, version `2026.12.0`, Béta, `kind` `board` (groupe Cartes), 51 pièces, 6 axes, 4 591 o. Libellés EN `Raspberry Pi Pico 2 W board`, FR `Carte Raspberry Pi Pico 2 W`, descriptions EN et FR. Aucune patte. Aucun STEP.
3. ✅ **Non-régression** : les 54 autres paquets de `components/` identiques au même octet (md5 avant/après) ; deux générations de `pico2w.kompix` identiques.
4. ✅ **Tests** `packages/kompix-editor/test/pico2w.test.ts` (7) ; `cartes.test.ts` et `library.test.ts` étendus. Contre-épreuves rouges : trou décalé de 1 mm, puce remise en `rp2040`, capot `wifi` retiré, axe `usb` déplacé ; rétabli → vert, paquets identiques au même octet. `npm test` : kompix-core 548/548, kompix-editor 431/434 (3 rouges `led`, dus à la copie de travail de Frank `components/led.kompix`). `typecheck` et `build` verts.
5. ✅ **Doc** : `docs/bibliotheque.md` (ligne au tableau, paragraphe Pico 2 W), `roadmap.md` (C6at, types sans paquet, suivant proposé), `CHANGELOG.md` (Nouveauté, Composants).
6. ⏳ Cotes reprises de la Pico W, choisies sans Frank (plan officiel non relevé) ; choix de `pico2w` fait sans Frank ; ES/ZH avant publication — points 458 à 460.
7. ℹ️ Relevé de Kablix vérifié (lecture seule) : catalogue l.835 `pico2w` (`kablix-pico-board`, variante `pico2w`), RP2350 l.76, dessin `externe/pico2w.svg`, repli `pico2w: 'pico'` dans `src/systeme.ts` ; aucun écart. Rien modifié côté Kablix. Suivant proposé : alimentation de laboratoire `alim`, ou `nano` ; rien de commencé ; le point 429 reste à Frank.

---

# v2026.11.5.508 — Relecture C6as côté Kablix (Pico 2 : son paquet, puce RP2350), puis consigne Kompix Editor de la Pico 2 W (C6at ; nuit du 24/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.144 (point 10 de son journal, point 5 de v2026.11.5.507) ; rien sur `origin/mecatronique`.
2. ✅ **Relecture** : aucun écart. `pico2.kompix` (49 pièces, 4 334 o) passe avant le repli `PAQUET_DE_CARTE` sur `pico`, mêmes axes nommés que la Pico, aucun défaut une fois posé ; puce `rp2350` présente, pas de `rp2040`. Rien modifié dans le code de Kablix.
3. ✅ **Banc** `verify:volumes` 75/75 : le bloc Pico W devient une boucle sur les variantes (`picow`, `pico2`), 6 contrôles neufs pour la Pico 2 (dont la puce). Contre-épreuve (puce attendue `rp2040`) : 1 rouge ; rétabli → vert.
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6at, `components/pico2w.kompix` dérivé dans `build-cartes.ts` (disposition de la Pico W, puce `rp2350`), Béta, `2026.12.0`, mêmes axes, autres paquets identiques au même octet ; quatre contre-épreuves. Choix de `pico2w` fait sans Frank (suivant proposé en C6as ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.145 attendue au lot Kablix suivant : ajouter `pico2w` à la boucle de `verify:volumes`.
6. ℹ️ Rien de visible pour l'utilisateur (aucun paquet de carte embarqué dans `media/paquets3d/`) : pas d'entrée au CHANGELOG, pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.144 (Kompix Editor) — C6as : carte Pico 2 en 3D (nuit du 24/12/2026)

1. ✅ **Kablix relu** (lecture seule) : conforme au relevé — `catalog.mts` l.834 (`pico2`, `kablix-pico-board`, variante `pico2`), `pico-board.mts` (dessin `externe/pico2.svg` en portrait), `BoardId` et RP2350 pour `pico2`/`pico2w`. Rien à changer côté Kablix.
2. ✅ **Script** `packages/kompix-core/scripts/build-cartes.ts` : carte `pico2` dérivée de `pico` (circuit 51 × 21 × 1, 4 trous Ø 2,1, 40 pastilles, micro-USB, BOOTSEL, flash, axes) ; puce renommée `rp2350` (même place, 7 × 7) ; en plus LED et trois points SWD au bout opposé à l'USB. LED et SWD de `picow` mis en commun (`LED_PICO`, `pointsSwd(x)`), sans changer un octet de `picow.kompix`. `components/pico2.kompix` : version 2026.12.0, Béta, `kind` `board`, 49 pièces, 6 axes, 4 334 o.
3. ✅ **Cotes** : circuit et trous de la fiche technique (repris de `pico`) ; RP2350 QFN-60 7 × 7 ; LED et SWD approchés, choisis sans Frank (plan mécanique officiel de la Pico 2 non relevé). Aucun STEP recopié.
4. ✅ **Non-régression** : les 66 paquets existants de `components/` (`pico` et `picow` compris) identiques au même octet (md5 avant/après) ; deux générations de `pico2.kompix` identiques (md5 `16398e95…`).
5. ✅ **Tests** : `packages/kompix-editor/test/pico2.test.ts` (6 : manifeste, circuit et trous, axes identiques à `pico` et même encombrement, `rp2350` présent et pas de `rp2040` + LED et SWD, blocs sans chevauchement ni trou bouché et aucune collision, `PoseDocument`) ; `cartes.test.ts` étendu à `pico2` (5 tests communs) ; `library.test.ts` (libellé FR dans le groupe Cartes).
6. ✅ **Contre-épreuves** : trou 1 décalé de 1 mm → 4 rouges ; puce remise en `rp2040` → 1 rouge ; axe `usb` déplacé de 1 mm → 2 rouges ; rétabli → vert, tous les paquets identiques au même octet.
7. ✅ `npm test` : kompix-core 543/543, kompix-editor 424/427 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank, non touchée). `npm run typecheck` et `npm run build` verts. Pas de `.vsix` (nuit).
8. ✅ **Docs** : `docs/bibliotheque.md` (ligne au tableau et paragraphe Pico 2), `roadmap.md` (C6as, types sans paquet, suivant `pico2w`), CHANGELOG (Nouveauté, Composants).
9. ⏳ Points 455 à 457 de la partie Kompix Editor (validation et cotes, choix de `pico2`, ES/ZH).
10. ⏳ Relecture par la session Kablix. Suivant proposé : `pico2w` ; le point 429 reste à Frank.

---

# v2026.11.5.507 — Relecture C6ar côté Kablix (Pico W : son paquet avant celui du Pico), puis consigne Kompix Editor de la Pico 2 (C6as ; nuit du 24/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.143 (point 9 de son journal, point 5 de v2026.11.5.506) ; recette inchangée, rien sur `origin/mecatronique`.
2. ✅ **Relecture** : aucun écart sur le paquet (51 pièces, mêmes axes nommés que `pico`, aucun défaut une fois posé). `volumesDuSysteme` cherchait déjà le type exact avant `PAQUET_DE_CARTE` : la ligne `picow: 'pico'` reste, comme repli pour une bibliothèque sans `picow.kompix`. Défaut trouvé et corrigé (`src/systemeVolumes.ts`) : un paquet embarqué du type exact pouvait perdre contre le paquet de repli de la bibliothèque, s'il était plus récent. Le type exact, d'où qu'il vienne, passe désormais avant tout repli. Commentaire de `PAQUET_DE_CARTE` (`src/systeme.ts`) remis à jour.
3. ✅ **Banc** `verify:volumes` 69/69 (5 contrôles neufs sur les vrais `picow.kompix` et `pico.kompix`, sautés sans dépôt Kompix Editor : paquet propre, aucun défaut, mêmes axes, repli sur `pico`, Pico W embarquée gagnante). Contre-épreuve (ancien `systemeVolumes.ts`) : 1 rouge, le Pico de 45 pièces pris à la place. Voisins verts : `typecheck`, `build`, `verify:paquets3d` 53, `verify:assemblage-systeme` 39, `verify:systeme` 80, `verify:vue3d` 144. `verify:exemples-meca` 104/105 : le rouge (« bras : servo à 90° ») est le même avec l'ancien code, dû à `bras-servo-aimant.projix` modifié chez Frank, non touché.
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6as, `components/pico2.kompix` dérivé de `pico` dans `build-cartes.ts` (puce `rp2350` à la place de `rp2040`), Béta, `2026.12.0`, mêmes axes, autres paquets identiques au même octet ; trois contre-épreuves. Choix de `pico2` fait sans Frank (suivant proposé en C6ar ; `pico2w` au lot suivant ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.144 attendue au lot Kablix suivant.
6. ℹ️ Rien de visible pour l'utilisateur aujourd'hui (aucun paquet de carte embarqué dans `media/paquets3d/`) : pas d'entrée au CHANGELOG, pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.143 (Kompix Editor) — C6ar : carte Pico W en 3D (nuit du 24/12/2026)

1. ✅ **Kablix relu** (lecture seule) : conforme au relevé — `catalog.mts` l.831 (`picow`, `kablix-pico-board`, variante `picow`), `pico-board.mts` (`paysage()` 208,663 × 82,678, LED pilotée en (25,9 ; 64,08)), `systeme.ts` `PAQUET_DE_CARTE` : `picow: 'pico'`. Aucun écart.
2. ✅ **Script** `packages/kompix-core/scripts/build-cartes.ts` : carte `picow` dérivée de `pico` (circuit 51 × 21 × 1, 4 trous Ø 2,1, 40 pastilles, micro-USB, BOOTSEL, RP2040, flash, axe `usb`) ; en plus capot `wifi` (métal), zone d'antenne `antenne` (0,05 mm, couleur du circuit nu, entre les deux trous du bout opposé à l'USB, rien dessus), trois points SWD `swd-swclk`/`swd-gnd`/`swd-swdio`, LED `led`. `components/picow.kompix` : 4 511 o, 51 pièces, 6 axes, Béta, `2026.12.0`, `kind` `board` (groupe Cartes). Libellés EN/FR, descriptions EN/FR sur le modèle de `pico`.
3. ✅ **Cotes** : circuit et trous de la fiche technique (repris de `pico`) ; capot, antenne, SWD et LED approchés, choisis sans Frank (plan mécanique officiel de la Pico W non relevé). Aucun STEP recopié.
4. ✅ **Non-régression** : les 65 paquets de `components/` identiques au même octet (md5 avant/après) ; deux générations de `picow.kompix` identiques.
5. ✅ **Tests** : `packages/kompix-editor/test/picow.test.ts` (6 : manifeste, circuit et trous, axes identiques à `pico` et même encombrement, capot posé et antenne nue, blocs sans chevauchement ni trou bouché et aucune collision, chargement dans `PoseDocument`) ; `cartes.test.ts` étendu à `picow` (5 tests de plus, dont trous retrouvés par `anchor.ts`) ; `library.test.ts` : libellé FR dans le groupe Cartes. **Contre-épreuves** : (a) trou décalé de 1 mm → 2 rouges ; (b) capot retiré → rouge ; (c) bloc sur l'antenne → 2 rouges ; (d) axe `usb` déplacé → rouge ; rétabli → 6/6, même md5.
6. ✅ `npm test` : kompix-core 538/538, kompix-editor 418/421 — les 3 rouges sont ceux de `led.kompix` (copie de travail de Frank, non touchée). `npm run typecheck` et `npm run build` verts. Pas de `.vsix` (nuit).
7. ✅ **Docs** : `docs/bibliotheque.md` (ligne au tableau et paragraphe Pico W), `roadmap.md` (C6ar, types sans paquet, suivant `pico2`), CHANGELOG (Nouveauté, Composants).
8. ⏳ Points 451 à 454 de la partie Kompix Editor (validation et cotes, choix de `picow`, description de `pico`, ES/ZH).
9. ⏳ Relecture par la session Kablix : `PAQUET_DE_CARTE` `picow` → `picow` (repli sur `pico`). Suivant proposé : `pico2` ; le point 429 reste à Frank.

---

# v2026.11.5.506 — Relecture C6aq côté Kablix, puis consigne Kompix Editor de la Pico W (C6ar ; nuit du 24/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.142 (point 5 de v2026.11.5.505) ; recette inchangée depuis e347b79, rien sur `origin/mecatronique`.
2. ✅ **Relecture** : aucun écart. `powerbank` est un type intégré de Kablix (paquet non inscrit sur la feuille, comme C6ao et C6ap) ; vue 3D : volume fixe (12 pièces, boîte 104,6 × 60,5 × 22,4) monté tel quel, sans copie par pièce, aucun défaut. Pattes V+ (420, 190) et GND (420, 200) = `pinInfo` de `kablix-powerbank` ; attributs par défaut (`voltage` 5, `maxcurrent` 2.1, `capacity` 5000) = catalogue de Kablix, hors `etiquette` (propre aux instruments de mesure, non portée, voulu). Rien modifié dans le code de Kablix.
3. ✅ **Banc** `verify:volumes` 64/64 (4 contrôles neufs sur le vrai `powerbank.kompix`, sautés sans dépôt Kompix Editor). Contre-épreuve (patte GND de l'élément déplacée de y 200 à 210, puis rendue) : 1 rouge.
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6ar, `components/picow.kompix` ajouté à `build-cartes.ts` (dérivé de `pico` : même circuit, mêmes trous, mêmes axes nommés ; en plus capot du module Wi-Fi, zone d'antenne libre, SWD), Béta, `2026.12.0`, sans pattes, autres paquets identiques au même octet ; quatre contre-épreuves. Choix de `picow` fait sans Frank (suivant proposé en C6aq ; `pico2` et `pico2w` aux lots suivants ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.143 attendue au lot Kablix suivant : `PAQUET_DE_CARTE` de `src/systeme.ts` à faire passer `picow` → `picow`, avec repli sur `pico` quand la bibliothèque n'a pas le paquet.
6. ℹ️ Rien de visible pour l'utilisateur : pas d'entrée au CHANGELOG, pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit). Dossier de lecture `C:/Users/Frank/.claude/nuit/tmp-powerbank/` (paquet déballé) laissé en place.

---

# v2026.10.0.142 (Kompix Editor) — C6aq : batterie externe en 3D (nuit du 24/12/2026)

1. ✅ **Reprise** : lot commencé par une session précédente interrompue (fichiers non enregistrés du 25/12, 16 h 51–17 h 01 : sources, script, paquet, tests, `sim.ts`, docs). Relu, régénéré (mêmes octets), complété ; enregistrement Kompix Editor `27ec656`, envoyé sur `main`.
2. ✅ **Sources** `components/source/powerbank/` : `Powerbank.svg` et `bat-interne.svg` identiques octet pour octet à ceux de Kablix (`cmp`), `pins.json` = `pinInfo` (V+ 420,190 ; GND 420,200) ; capture `powerbank-capture.json`. Relevé de Kablix conforme à la consigne.
3. ✅ **Paquet** `components/powerbank.kompix` (11 703 o, 5 fichiers) : `powerbank` `2026.12.0`, Béta, `kind` `psu`, catégorie Batteries, rôles `+` → `V+`, `-` → `GND`, `attrs.voltage` 5, paramètres `maxcurrent` (2,1 ; 0,1–10 ; pas 0,1) et `capacity` (5000 ; 1–50 000), libellés FR (« Courant max fourni (A) », « Capacité (mAh) », de `i18n.mts` ; aucune clé dans `bundle.l10n.fr.json` de Kablix). Écart aux piles de `kablix_components` : pas de champ `battery` (sortie régulée, la tension ne baisse pas). Deux générations : mêmes octets.
4. ✅ **Dessin** : 79 ids préfixés `powerbank-` (`url()` et `href` suivis, aucun orphelin), `xlink:href` → `href`, aucun commentaire ni texte dans la source ; cadre 430 × 250 gardé ; jauge retrouvable par ids gardés préfixés `powerbank-LED1` (bas) … `powerbank-LED4` (haut), nommés aussi par le modèle (`gauge.svg`). Halos des LED (`data-glow-for`) : ajoutés par l'élément de Kablix, pas dans le paquet.
5. ✅ **Volume construit** (12 pièces, aucune collision, aucun axe) : `boitier`, `face`, `led-1`..`led-4`, `usb-a`, `fiche-usb`, fils et bornes V+/GND sous les pattes ; cotes au point 444.
6. ✅ **Simulation** : modèle nommé `powerbank` dans `kompix-core/src/sim.ts` (point 446).
7. ✅ **Tests** : `powerbank.test.ts` (5) et `sim-powerbank.test.ts` (5) verts ; `led-chain.test.ts` mis à la liste des modèles. Contre-épreuves, toutes rouges puis rétablies (paquet identique au même octet) : (a) patte V+ à x 430 → génération refusée et 1 rouge ; (b) préfixe retiré → 1 rouge ; (c) rendement 1 → 2 rouges ; (d) jauge « quart plein » → 1 rouge ; (e) V+/GND échangés → 1 rouge.
8. ✅ **Suite** : `npm run typecheck` vert, `npm run build` vert, `npm test` : kompix-core 533/533, kompix-editor 412/415 (3 rouges `led`, dus à la copie de travail de Frank de `led.kompix`, non touchée). Autres paquets : md5 identiques avant/après.
9. ✅ **Docs** : `docs/bibliotheque.md` (ligne et paragraphe), `docs/format-v2.md` (modèle `powerbank`, LED de jauge), `roadmap.md` (C6aq, types sans paquet, suivant proposé) ; CHANGELOG (Nouveauté, Composants) ; `buildNumber` 2026.10.0.142.
10. ⏳ Points 444 à 450 (validation et cotes, choix sans Frank, simulation, jauge 3D en décor, aide et ses écarts, remplacement côté Kablix, ES/ZH).
11. ℹ️ Suivant proposé : variantes de la Pico (`pico2`, `picow`, `pico2w`) ou alimentation `alim` ; rien de commencé ; point 429 à Frank. Pas de `.vsix` (nuit). Fichiers modifiés chez Frank non touchés.

---

# v2026.11.5.505 — Relecture C6ap côté Kablix, puis consigne Kompix Editor de la batterie externe (C6aq ; nuit du 24/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.141 (point 4 de v2026.11.5.504) ; recette inchangée depuis e347b79, rien sur `origin/mecatronique`.
2. ✅ **Relecture** : aucun écart. `microsd` est un type intégré de Kablix : `registerCustomPart` n'inscrit pas le paquet sur la feuille (même cas que C6ao). Dans la vue 3D, volume fixe (`model3d`, 11 pièces) monté tel quel, sans copie par pièce, aucun défaut ; pattes du paquet = `pinInfo` de `kablix-microsd-card` (CD, DO, GND, SCK, VCC, DI, CS en x 80, y 10 à 70). Rien modifié dans le code de Kablix.
3. ✅ **Banc** `verify:volumes` 60/60 (3 contrôles neufs sur le vrai `microsd.kompix`, sautés sans dépôt Kompix Editor). Contre-épreuve (patte DO de l'élément déplacée de y 20 à 30, puis rendue) : 1 rouge.
4. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6aq, `components/powerbank.kompix`, Béta, `2026.12.0`, `kind` `psu`, rôles `+`/`-` comme les piles de `kablix_components`, paramètres `maxcurrent` 2,1 et `capacity` 5000, volume fixe (≈ 109,2 × 63,5 mm), ids du dessin préfixés en gardant LED1..LED4 retrouvables, modèle `powerbank` porté dans `sim.ts` (capacité utile × 3,7 × 0,85 / 5 V, 5 V tenus jusqu'à vide, jauge au quart entamé, plafond de courant), court-circuit et mise en garde à l'hôte ; cinq contre-épreuves. Choix de `powerbank` fait sans Frank (suivant proposé en C6ap ; point 429 toujours à lui).
5. ⏳ Relecture du lot Kompix Editor v2026.10.0.142 attendue au lot Kablix suivant.
6. ℹ️ Rien de visible pour l'utilisateur : pas d'entrée au CHANGELOG, pas de ligne de recette. Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit). Dossier de lecture `C:/Users/Frank/.claude/nuit/tmp-microsd/` (paquet microSD déballé) laissé en place.

---

# v2026.10.0.141 (Kompix Editor) — C6ap : carte microSD en 3D (nuit du 24/12/2026)

1. ✅ **Paquet** `components/microsd.kompix` (Béta, `2026.12.0`, `kind` `spi-sd`, 9 544 octets, 5 fichiers, aide FR/EN avec image `microsd.webp`) : volume fixe, aucune propriété ; script `packages/kompix-core/scripts/convert-microsd.ts`, deux passes au même octet (md5 33469308…).
2. ✅ **Dessin** : `externe/microsd.svg` de Kablix copié octet pour octet dans `components/source/microsd/` ; dans le paquet, commentaire de retouche et lignes vides retirés, ids préfixés `microsd-` (aucune référence interne, aucun orphelin) ; cadre 87,062523 × 80,5448 gardé ; identique à Kablix élément par élément.
3. ✅ **Pattes** : 7 en x = 80, de CD (y 10) à CS (y 70), ordre de `pinInfo` ; capture Chrome `components/source/microsd-capture.json` (clé `microsd-card`) : anneaux centrés à 0,0008 px près ; trous de la carte (`path6`) contrôlés par le script (tolérance 0,01 px).
4. ✅ **Volume construit** (11 pièces, boîte 21,598 × 20,414 × 11,9) : `carte` rouge percée de 7 trous, `support-sd` métal, `carte-sd`, 7 `broche-<nom>` au pas de 2,54 et `connecteur` (décor) ; aucune collision.
5. ✅ **Simulation** : modèle nommé `microsd` dans `sim.ts` (`microsdSim`, bus SPI, SDHC, blocs de 512 o, rôles), au niveau de `ili9341` ; répondeur laissé à l'hôte (contre-épreuve (e) sans objet).
6. ✅ **Tests** `packages/kompix-editor/test/microsd.test.ts` (5) et `packages/kompix-core/test/sim-microsd.test.ts` (2) ; kompix-core 528/528, kompix-editor 407/410 (3 rouges led connus : copie de travail de Frank de `led.kompix`) ; typecheck et construction OK.
7. ✅ **Contre-épreuves** : (a) DO décalée de y 20 à 30 : fabrication refusée + 1 rouge ; (a') même chose sans contrôle des trous : 1 rouge ; (b) préfixe retiré : 1 rouge ; (c) pattes décalées d'un pas : 1 rouge ; (d) DI/DO permutées dans `sim.ts` : 2 rouges. Code rendu : tout vert, paquet au même octet.
8. ✅ **Non-régression** : les 63 autres paquets identiques au même octet (md5).
9. ✅ **Docs** : `docs/bibliotheque.md` (ligne et paragraphe), `docs/format-v2.md` (modèle `microsd`), `roadmap.md` (C6ap, types sans paquet, suivant proposé) ; CHANGELOG (Nouveauté, Composants).
10. ⏳ Points nouveaux 438 à 443 (validation et cotes, choix sans Frank, simulation à l'hôte, aide, remplacement côté Kablix, ES/ZH) ; points C6 (5) et 124 mis à jour. Suivant proposé : `powerbank` ou variantes de la Pico ; rien de commencé ; point 429 à Frank.
11. ℹ️ Rien modifié dans le code de Kablix ; copie de travail de Frank (`led.kompix`, châssis, `Testeur.projix`, `toolbar-icons.ts`) non touchée. Pas de `.vsix` (nuit).

---

# v2026.11.5.504 — C6ap : consigne Kompix Editor de la carte microSD (accord de Frank du 25/12 ; nuit du 24/12/2026)

1. ✅ **Choix du lot** : recette inchangée, rien sur `origin/mecatronique` ; suivant proposé en C6ao (point 429, sélecteur de références du transistor : [A] préréglages ou [B] références figées) bloqué par la décision de Frank, laissé ⏳. Pris à la place, sans Frank : le seul module sur carte du catalogue de Kablix encore sans paquet, la carte microSD `microsd` (`kind` `spi-sd`).
2. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6ap, `components/microsd.kompix`, Béta, version `2026.12.0`, volume fixe (aucune propriété, comme `ili9341`). Relevé de Kablix : catalogue l.1237, élément `microsd-card-element.mts` (7 pattes en x 80, y 10 à 70 : CD, DO, GND, SCK, VCC, DI, CS), dessin `externe/microsd.svg` (87,06 × 80,54, ids non préfixés, commentaire de retouche), répondeur `SdCardSpiDevice` (`engines/i2c-devices.mts` l.590) et `spiDeviceBindings` (`model.mts` l.5196) : simulation portée au même niveau que `ili9341` ou laissée à l'hôte ; volume réel libre cherché d'abord, sinon construit aux cotes du dessin ; cinq contre-épreuves ; autres paquets identiques octet pour octet.
3. ℹ️ Types du catalogue encore sans paquet après C6ap : `nano`, `pico2`/`picow`/`pico2w` (prennent `pico`), `grove-pico`, `breadboard`, instruments (`alim`, `gbf`, `multimetre`, `oscillo`, `sonde-logique`, `powerbank`).
4. ⏳ Relecture du lot Kompix Editor v2026.10.0.141 attendue au lot Kablix suivant, puis composant suivant de C6 (autorisé jusqu'au 28/12 8 h).
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas d'entrée au CHANGELOG (aucun changement visible). Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés.

---

# v2026.11.5.503 — Relecture C6ao côté Kablix : forme calculée en 3D avec les propriétés de la feuille (nuit du 24/12/2026)

1. ✅ **Choix du lot** : relecture du lot Kompix Editor v2026.10.0.140 (point 4 de v2026.11.5.502), recette inchangée depuis b38651b, rien sur `origin/mecatronique`.
2. ℹ️ **Relecture** : `transistor`, `pn2222a`, `npn` et `pnp` sont des types intégrés de Kablix ; `registerCustomPart` n'inscrit pas un paquet de même type (`catalog.mts`, garde A2.1). Sur la feuille, `transistor.kompix` est donc inatteignable : les écarts du point 432 (`"$symbol"` brut, champ texte en nombre, libellés vcemax/icmax) ne se produisent pas tant que l'élément intégré n'est pas remplacé (point 436, sur demande de Frank). Rien modifié dans `model.mts`.
3. ✅ **Écart réel trouvé** : la vue 3D lançait `shape.mjs` avec les valeurs PAR DÉFAUT du paquet ; un transistor posé en TO-220 sortait en TO-92. `src/systemeVolumes.ts` : `proprietesDePiece(params, attrs)` (défauts remplacés par `prm_<nom>` puis `<nom>` du composant de la feuille ; nombre illisible ou hors bornes, choix absent de la liste → défaut gardé ; `undefined` si rien ne change) ; `volumeDePaquet(octets, delai, attrs)` ; `volumesDuSysteme(…, attrsDe)` relance la forme pièce par pièce (repère effectif) et range le résultat dans `parPiece[id]` quand il diffère. `panel.ts` passe les attributs de la feuille par repère. Webview : `paquetDePiece` (`volumes.mts`) lu par `volumeDePiece`, `problemesVolumes` et les maillages de `vue3d-donnees.mts`.
4. ✅ **Banc** `verify:volumes` 57/57 (étage B2, 7 contrôles neufs : `prm_` repris, hors bornes refusé, choix hors liste refusé, choix repris, pas de copie sans changement, sans feuille, paquet `model3d` jamais copié ; plus le vrai `transistor.kompix` : TO-92 5,53 × 3,8 × 17,7 ≠ TO-220). Contre-épreuve (propriétés de la feuille ignorées) : 6 rouges.
5. ✅ Typecheck et construction OK ; `verify:paquets3d` 53/53, `verify:assemblage-systeme` 39/39, `verify:fdc3d` 17/17, `verify:halo3d` 22/22, `verify:vue3d` 144/144, `verify:systeme` 80/80, `verify:cinematique` 12/12, `verify:recette` 74/74. `verify:exemples-meca` 104/105 : échec connu du bras (aimant à 11,4 mm, `.projix` modifié chez Frank).
6. ✅ CHANGELOG (Modification, Vue 3D) ; recette B6.2 (information).
7. ⏳ Points 429 (sélecteur de références : [A] préréglages ou [B] références figées), 431 (défaut Darlington) et 436 (remplacer l'élément intégré) : décisions de Frank, recette D3.4 pour l'ordre. `transistor.kompix` pas ajouté à `media/paquets3d/` (liste de A10.4c fixée par Frank).
8. ℹ️ Fichiers modifiés chez Frank (`.projix` d'exemples et de tests, `arduino.yaml`) non touchés. Pas de `.vsix` (nuit).

---

# v2026.10.0.140 (Kompix Editor) — C6ao : transistor générique en 3D (TO-92 et TO-220, bipolaire et MOSFET ; nuit du 24/12/2026)

1. ✅ **Paquet** `components/transistor.kompix` (Béta, `2026.12.0`, `kind` `transistor`, 19 343 octets, aide FR/EN avec image) : forme calculée, propriétés `symbol` (NPN, PNP, Darlington NPN/PNP, MOSFET canal N), `pkg` (TO-92, TO-220), électrodes `e`/`b`/`c` ou `g`/`d`/`s` sur les pattes 1 à 3 (montrées selon le type par `showIf`), `gain`, `vcesat`, `rdson`, `vgsth`, `text`, `vcemax`, `icmax`, `pmax` ; libellés FR. Script `packages/kompix-core/scripts/convert-transistor.ts`, sources `components/source/transistor/` (pattes des deux boîtiers, `shape-logic.mjs` → `shape.mjs` généré, cinq vues internes de Kablix), capture `components/source/transistor-capture.json` (cinq cas).
2. ✅ **Boîtier TO-220 partagé** `packages/kompix-core/scripts/lib/to220.ts` : `TO220` (cadre 60 × 90, pattes 20/30/40 ; 80, face de l'inscription), `packageArt` générique, `to220Art` (41 ids préfixés `to220-`, `xlink:href` → `href`, aucun orphelin), `to220PinGaps`, `to220Volume` ; `to220.svg` copié octet pour octet de Kablix dans `components/source/to220/`. `to92.ts` inchangé.
3. ✅ **Pattes** : noms = `pinNames` de Kablix (EBC par défaut, CBE, ECB, GDS, DGS…), identiques au px aux cinq captures ; écart au bout des pattes dessinées ≤ 0,003 en TO-92 (B : 0,149 en y), ≤ 0,006 en TO-220. Pattes du volume `patte-<nom>`, chacune sous son point.
4. ✅ **Modèle `bjt` étendu au MOSFET canal N** (`sim.ts`) : `TRANSISTOR_SYMBOLS`, `MOS_DEFAULTS`, `mosGateByPin`, `mosPasses` (seuil atteint = passant), `mosMaxDrain`, champ `mos` du modèle réglé (Rds(on) 0,5, Vgs(th) 2,1, drain = `icmax`), rôles S/G/D, aucune chute fixe ; champs `rdson`, `vgsth`, `g`, `d`, `s`. Tests `sim-bjt.test.ts` 10/10.
5. ✅ **Tests** `packages/kompix-editor/test/transistor.test.ts` (9) : paquet valide et Béta, propriétés et `showIf`, FR, cadres et pattes des deux boîtiers, noms selon e/b/c et g/d/s, inscription = `packageText` et nombres de Kablix, module TO-220 (ids, orphelins, écarts), volumes sans collision, simulation NPN/PNP/Darlington/MOSFET, chargement dans `PoseDocument`.
6. ✅ **Contre-épreuves** (code altéré puis rendu) : (a) seuil MOSFET `>=` → `>` : 1 rouge ; (b) repli Rds(on) 0,5 → 1 : 1 rouge ; (c) pattes TO-220 décalées de 10 px : générateur refuse + 1 rouge ; (d) préfixe `to220-` retiré : 1 rouge ; (e) rôles e/c permutés : 2 rouges ; (f) Darlington lu comme simple : 3 rouges. Code rendu : tout vert, `transistor.kompix` régénéré au même octet (md5 a64afdd5…).
7. ✅ **Non-régression** : les 62 autres paquets identiques au même octet (md5), `pn2222a.kompix` régénéré identique.
8. ✅ **Docs** : `docs/bibliotheque.md` (ligne et paragraphe), `docs/format-v2.md` (MOSFET dans `bjt`, boîtiers partagés TO-92 et TO-220), `roadmap.md` (C6ao, types sans paquet, suivant proposé) ; CHANGELOG (Nouveauté, Composants).
9. ⏳ Points nouveaux 427 à 437 (validation, cotes, sélecteur de références, MOSFET à l'hôte, écart Darlington, écarts côté Kablix, aide, vues internes, ES/ZH) ; points C6 (5), 124 et 370 mis à jour.
10. ℹ️ Rien modifié dans le code de Kablix ; copie de travail de Frank (`led.kompix`, châssis, `Testeur.projix`, `toolbar-icons.ts`) non touchée. Pas de `.vsix` (nuit).

---

# v2026.11.5.502 — D9ao : consigne Kompix Editor du transistor générique (accord de Frank du 25/12 ; nuit du 24/12/2026)

1. ✅ **Choix du lot** : priorités du 17/12 (points 1 et 2) soldées, restes ⏳ en attente de Frank (2.2.21 son dessin, 2.2.29 `fin-de-course-3d.projix` toujours modifié chez lui, 2.2.32 « plus tard ») ; recette inchangée depuis b38651b. Point 3 pris : C6 / D9 autorisés jusqu'au 28/12 8 h, en commençant par le `transistor` générique (D9ao).
2. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : lot C6ao, `components/transistor.kompix`, Béta, version `2026.12.0`. Prototype générique (UNE entrée palette dans Kablix, `npn`/`pnp`/`pn2222a` en `variant`) : propriété `symbol` (NPN, PNP, Darlington NPN/PNP, MOSFET canal N) en tête, puis `TRANSISTOR_PROPS` de Kablix avec leurs `showIf` bipolaire / MOS ; forme calculée selon `pkg` (TO-92 40 × 50 déjà partagé, **TO-220 60 × 90 à mettre en commun** : `to220.svg` à ids préfixés, pattes (20/30/40 ; 80), volume TO-220AB) ; modèle `bjt` complété du MOSFET (seuil `vgsth` 2,1, `rdson` 0,5, Ic max 0,5 de repli, Vgs et graphe à l'hôte) ; six contre-épreuves ; `pn2222a.kompix` et les autres paquets identiques octet pour octet. Relevé de Kablix fait par sous-agent (catalogue l.1147, `TRANSISTOR_PROPS` l.676-709, 29 références de `transistors.mts`, `PACKAGES`, constantes et loi MOS de `model.mts`).
3. ⏳ Sélecteur des 29 références hors lot (le format n'a pas de préréglages) : la consigne demande une proposition à Kompix Editor (préréglages dans le format v2, ou une référence figée par ligne de la table).
4. ⏳ Relecture du lot Kompix Editor v2026.10.0.140 attendue au lot Kablix suivant, puis composant suivant de C6 (autorisé jusqu'au 28/12 8 h).
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests rejoués, pas d'entrée au CHANGELOG (aucun changement visible).

---

# v2026.11.5.501 — Paquets 3D embarqués dans Kablix (point 2.2.19, réponse [A] à A10.4e ; nuit du 24/12/2026)

1. ✅ `media/paquets3d/` : copie des 11 paquets nommés en A10.4c (`aimant`, `chassis-2-roues`, `engrenage`, `fin-de-course`, `hall`, `hcsr04`, `led`, `led-bar`, `moteur-dc`, `roue`, `servo` ; 1,8 Mo), prise dans `components/` et `components/meca/` de Kompix Editor par `scripts/embarquer-paquets3d.mjs` (à relancer quand Kompix Editor change un de ces paquets). `palier` écarté : il n'existe plus chez Kompix Editor (son `A Examiner/`, remplacé par `roulement`). Livrés dans le `.vsix` (rien dans `.vscodeignore` ne les exclut).
2. ✅ `src/systemeVolumes.ts` : `volumesDuSysteme` prend un `secours(type)` ; `paquetEmbarque(dossier, type)` lit `media/paquets3d/<type>.kompix` (nom simple seulement, jamais un chemin). Règle : bibliothèque de l'utilisateur d'abord ; le paquet embarqué la remplace si elle n'a pas le type, ou si sa version est plus ancienne ; un paquet de bibliothèque sans version (fait par l'utilisateur) garde la main. `src/panel.ts` (`envoyerVue3D`) branche le secours.
3. ✅ Banc neuf `npm run verify:paquets3d` (53/53, dans `verify:all:serie`) : liste embarquée, chaque type des exemples 3D embarqué, bibliothèque vide → tous les exemples complets (contre-épreuve : sans secours, `paquet-absent`), priorité des versions (plus ancienne, plus récente, sans version), types en forme de chemin refusés, livraison dans le `.vsix`, copies à jour avec Kompix Editor (avis seul).
4. ✅ `verify-exemples-meca.mjs`, étage B : sans dépôt Kompix Editor (intégration continue), prend `media/paquets3d/` au lieu de sauter ; `KOMPIX_EDITOR=aucun` force ce cas. Avec les seuls paquets embarqués, étage B vert sur une copie des `.projix` enregistrés.
5. ℹ️ `verify:exemples-meca` sur le vrai dossier : toujours l'échec connu du bras (aimant à 11,4 mm, `.projix` modifié chez Frank, v2026.11.5.497 point 5). Sur une copie faite par `git archive`, un autre échec, `robot-step.ino = programme de _exemple-step.mjs`, propre à la copie (absent du vrai dossier).
6. ✅ Typecheck et construction OK, `verify:recette` 74/74. `verify:all` 188/193 : rouges connus `verify:linter` (ruban Pico), `verify:exemples-meca` (point 5), `verify:i18n` et `verify:help-bars` (ES/ZH/EN avant publication) ; `verify:vue3d` rouge sous charge (profil Chrome verrouillé par une passe précédente), 144/144 rejoué seul.
7. ⏳ Les paquets que Frank a copiés dans sa bibliothèque (A10.4d) restent prioritaires s'ils sont aussi récents : rien à retirer de son côté. Recette A10.8.

---

# v2026.11.5.500 — Bras servo + aimant : arrêt à 90° au retour (point 2.2.36, réponse A5.1 ; nuit du 23/12/2026)

1. ✅ Piste vérifiée. Le capteur réagit au passage : servo à 180°/s (vitesse par défaut de `<kablix-servo>`), retour 180 → 0 devant le Hall vu sur plusieurs images à 60/s (banc). Mais `loop()` ne lisait le capteur qu'à l'arrêt (0, 90, 180) et revenait d'un trait à 0 : l'aimant n'était jamais lu au retour.
2. ✅ `docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.ino` : `mesure(90)` ajouté au retour (0, 90, 180, 90). Même changement dans le modèle de `scripts/_exemples-meca.mjs`. Le `.projix` (modifié chez Frank) n'est pas touché : le programme est dans le `.ino`.
3. ✅ `scripts/verify-exemples-meca.mjs` : deux contrôles neufs (Hall vu au passage du retour ; `loop()` = 0, 90, 180, 90). Contre-épreuve : avant correction, le second échoue (`[0,90,180]`).
4. ✅ Tests : `verify:exemples-meca` 105/105 sur une copie avec les `.projix` enregistrés ; sur le vrai dossier, 1 échec déjà connu (aimant à 11,4 mm de l'axe dans le `.projix` modifié chez Frank, voir v2026.11.5.497 point 5). Recette A5.8.

---

# v2026.11.5.499 — Recette B5.1 : projet d'essai de l'import STEP, avec lien (point 2.2.37, réponse B5.1 ; nuit du 23/12/2026)

1. ✅ Choix du lot : B5.1 ❓ (« Mets un lien sur le fichier à ouvrir », saisie du 23/12, commit `a53d213`), la plus récente ; point 2.2.36 laissé pour la relance suivante.
2. ✅ `scripts/_exemple-step.mjs --avant-import` : remet à neuf `docs/exemples/mecanique/import-step/` (feuille de `robot-step` : Uno, servo `S1`, aimant `A1` sur le palonnier, capteur `U3`, résistance ; même programme ; `robot-mini.step` à côté), SANS montage 3D. Ne touche pas à `robot-step`. `ecrireDemonstrateur` (`_projix-demonstrateur.mjs`) accepte `system: null` (pas de `system.json` écrit).
3. ✅ Recette : en-tête de B4 (projet qui reçoit l'import = `import-step.projix`, remise à neuf par le script), B5.1 réécrite (onglet fermé pendant l'import, liens directs, 5 pièces attendues), B5.2 neuve (onglet ouvert, rechargement de v458). Constat de Frank gardé.
4. ✅ Tests : `verify:recette` 74/74. `verify:exemples-meca` 1 échec sur 103, déjà connu (bras, `bras-servo-aimant.projix` modifié chez Frank, voir v2026.11.5.497 point 5).

---

# v2026.10.0.139 (Kompix Editor) — Noms proposés à l'export (STL, laser avec largeur du trait) et tensions du relais SRD (points 2.2.31, 2.2.34, 2.2.35 ; nuit du 23/12/2026)

1. ✅ **Nom à l'export STL** (2.2.34) : `exportFileName` dans `packages/kompix-editor/src/file-names.ts`. Ensemble entier → `chassis-2-roues.stl` ; une pièce → `chassis-2-roues-plaque.stl`. Base = nom du document ; modèle à plusieurs ensembles : ensemble de la pièce choisie (ensemble entier = nom du document).
2. ✅ **Nom à l'export laser** (2.2.35) : même règle puis `-kerf-<largeur>`. Règle : chiffres de la largeur en mm, sans séparateur ni zéro de fin, arrondi au µm (0 → `0`, 0,1 → `01`, 0,15 → `015`, 0,2 → `02`, 1 → `1`, 1,5 → `15`). 1,5 et 0,15 restent distincts (`15` / `015`) ; seul cas ambigu possible : 1,05 et 10,5 (`105`), hors bornes (largeur ≤ 2 mm). La largeur était déjà demandée AVANT le choix du fichier : ordre inchangé. Extension proposée `.svg` ; le filtre DXF reste au choix dans le dialogue. Planche de même épaisseur : `<ensemble>-planche-3mm-kerf-01.svg`, ensemble commun s'il est unique, sinon nom du document.
3. ✅ **Noms sûrs** : caractères interdits des trois OS (`<>:"/|?*`, contrôles) retirés, blancs → `-`, tirets en série réduits, points et tirets de bord ôtés, accents et casse gardés ; nom vide → `piece`. **Pas de doublon** (choisi sans Frank, question K35.5) : une pièce qui égale le nom de l'ensemble ou commence par lui suivi d'un tiret n'est pas préfixée une seconde fois (`chassis-2-roues-plaque` → `chassis-2-roues-plaque.stl`).
4. ✅ **Tensions du relais SRD** (2.2.31) : `RELAIS_SRD_VOLTAGES` = 3, 5, 6, 9, 12, 15, 18, 24, 48, 60 dans `packages/kompix-core/src/sim.ts` ; le G5V garde `RELAIS_VOLTAGES` (`relais.kompix` intact à l'octet) ; le modèle `relais` admet en clair les deux séries réunies (`RELAIS_SIM_VOLTAGES`). `relais-srd.kompix` régénéré par `convert-relais-srd.ts`, version 2026.12.1, Béta gardé. « 48VDC », « 60VDC » au même endroit (5 signes de 9 px, ~25 px dans un boîtier de 77 px). Pull-in 75 % inchangé. Libellé « Tension de commande (V) » déjà en FR.
5. ℹ️ **Côté Kablix** : rien d'écrit en dur pour le SRD (lu dans le paquet, `editor:relais-srd`). `src/webview/diagram/catalog.mts` ligne 1197 porte la liste du G5V (`relais`), inchangée. Un projet qui embarque déjà une copie du SRD (`customParts` de `testkablix/Arduino/relais-srd-uno/relais-srd-uno.projix`, `testkablix/relais-srd-pico.projix`) garde l'ancienne liste tant que la copie n'est pas rafraîchie ; ces deux fichiers sont modifiés chez Frank, non touchés.
6. ✅ Tests : `export-names.test.ts` (6 : ensemble, pièce, plusieurs ensembles, doublon, caractères interdits, largeurs 0 / 0,1 / 0,15 / 0,2 / 1 / 1,5, branchement des commandes) ; `relais-srd.test.ts` (10 tensions, 2026.12.1, 15/18/48/60 V dessinés) ; `sim-relais.test.ts` (liste SRD, G5V inchangé, 48 V admis, 36 V refusé). Contre-épreuve sur l'ancien code (copies, pas de `git stash`) : rouges. `npm test` : cœur 523/523 ; éditeur 393/396, les 3 rouges sont les tests LED sur la copie de travail de Frank de `components/led.kompix` (ancien paquet), sans rapport avec le lot.
7. ✅ CHANGELOG (Fabrication : entrée de correction des noms réécrite ; Composants électroniques : relais SRD), `docs/bibliotheque.md`, buildNumber 2026.10.0.139. Recette K35. Pas de `.vsix` (mode nuit).

---

# v2026.11.5.498 — Consigne Kompix Editor : noms proposés à l'export et tensions du relais SRD (points 2.2.31, 2.2.34, 2.2.35 ; nuit du 23/12/2026)

1. ✅ Choix du lot : points 2.2.31, 2.2.34 et 2.2.35, les plus récents faisables, tous Kompix Editor, réunis en une consigne. 2.2.36 (A5.1, aimant au retour) et 2.2.29 attendent l'enregistrement par Frank de `bras-servo-aimant.projix` et `fin-de-course-3d.projix`.
2. ✅ Consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : nom `<ensemble>-<pièce>` à l'export STL et laser, suffixe `-kerf-<largeur>` (0 → `-kerf-0`, 0,1 → `-kerf-01`), liste SRD 3 à 60 V (10 valeurs), recette K35 à écrire par ce lot.
3. ℹ️ Relevé : `RELAIS_VOLTAGES` (`kompix-core/src/sim.ts`) est partagé par le SRD et le G5V ; la consigne demande une liste propre au SRD, le G5V garde la sienne (Kablix : `catalog.mts` l. 1197, G5V seulement).
4. ℹ️ Chez Frank, dans `kompix_editor` : `chassis-2-roues-kerf0.svg`, `-kerf00.svg`, `-kerf01.svg` neufs, non enregistrés ; laissés tels quels, signalés dans la consigne.

---

# v2026.11.5.497 — Vue 3D : le levier du fin de course bascule quand la came le touche (point 2.2.28, réponse A10.7b, recette A10.7c ; nuit du 23/12/2026)

1. ✅ `src/webview/vue3d.mts` : levier (maillages `levier…`) tourné de 5° autour de l'axe `levier` du paquet quand le contact est actionné, retour au repos sinon ; `inverse` sur l'axe change le sens. Fin de course sans axe `levier` : levier fixe, comme avant.
2. ✅ Contact toujours lu levier au repos, puis bascule appliquée et une seule image rendue : basculé, le levier quitterait la came et le contact battrait.
3. ✅ Angle de 5° choisi sans Frank : galet abaissé de 1,6 mm, poussoir enfoncé ; le bout du levier, à fleur du boîtier dans le volume sommaire du paquet, y entre d'autant (dessin à refaire par Frank, point 2.2.21).
4. ✅ `verify:vue3d` : 144/144, 3 contrôles neufs (levier basculé et contact stable à l'image suivante ; galet descendu de 1 à 2,5 mm ; démonstrateur : levier basculé à 90° seulement). Contre-épreuve, bascule neutralisée : 3 échecs. `verify:fdc3d` 17/17, `verify:halo3d` 22/22, `verify:servo`, `verify:aimant-suit` verts.
5. ℹ️ `verify:exemples-meca` : 1 échec sur 103 (« bras : servo à 90°, l'aimant a tourné d'un quart de tour… », x = 11,4 mm). Partie Node, sans lien avec ce lot : le banc lit `bras-servo-aimant.projix`, modifié chez Frank et non enregistré. À relancer une fois son fichier enregistré.
6. ⏳ Point 2.2.29 (le palonnier doit vraiment toucher le galet, feuille et 3D d'accord) : attend l'enregistrement par Frank de `fin-de-course-3d.projix`.

---

# v2026.11.5.496 — Recette : mise en forme lisible, dossiers à copier (demande de Frank, réponse R.21, recette R.21 et R.25 ; 23/12/2026)

1. ✅ Recette remise en forme : options [A] [B] [C] et étapes 1. 2. 3. une par ligne, textes longs coupés phrase par phrase, introductions en puces. Titres, numéros et saisies de Frank inchangés.
2. ✅ `scripts/recette-forme.mjs` (neuf) : fait cette mise en forme pour les lignes à venir. Rejouable, `--verifier` pour contrôler sans écrire. Règle ajoutée à `CLAUDE.md`.
3. ✅ Page : lignes d'une case espacées, options et étapes en retrait.
4. ✅ Réponse R.21 : dossier en bleu-vert avec ⧉, le clic copie son chemin au lieu d'ouvrir un onglet.
5. ✅ `verify:recette` : 74/74, dont 7 contrôles neufs (forme, saisies intactes, options et étapes en retrait, copie du chemin). Banc découpé en cinq parties jouées en même temps (`PARTIE=rendu` pour une seule).
6. ℹ️ Aucun code d'extension modifié : pas de `.vsix`, pas d'entrée au CHANGELOG.

---

# v2026.11.5.495 — Recette : alerte « page périmée » (retour de Frank sur A10.6e, recette R.24 ; 23/12/2026)

1. ✅ Retour de Frank : lien de A10.6e = onglet about:blank et téléchargement. Cause la plus probable : page HTML d'avant la v494 restée ouverte, avec le `.md` neuf relu par « ↻ Recharger » (qui ne recharge pas la page). La page v494 donne bien `vscode://file/…`, sans onglet. À confirmer par Frank : R.24.
2. ✅ Bouton rouge « ⚠ Page périmée : recharger (F5) » : le `.md` porte le lot attendu (`<!-- page-recette: N -->`), la page le sien (`PAGE`). Au clic, saisies enregistrées puis page rechargée. **À chaque changement de la page : monter les deux numéros ensemble** (`verify:recette` contrôle qu'ils sont égaux).
3. ✅ Ouverture réelle par `vscode://file/…` essayée depuis un terminal : `fin-de-course-uno.projix` s'ouvre dans VS Code (solde le point 6 de la v494, hors clic dans le navigateur).
4. ✅ Saisies relevées : X.1 tranché → A11.5 complétée, section de conflits retirée, point 2.2.31 débloqué ; A5.1 → point 2.2.36.
5. ℹ️ Aucun code d'extension modifié : pas de `.vsix`, pas d'entrée au CHANGELOG.

---

# v2026.11.5.494 — Recette : liens directs vers les fichiers à ouvrir, en couleur (point 1 de Frank en tête du fichier, recette R.20 à R.23 ; 23/12/2026)

1. ✅ `scripts/recette-liens.mjs` (neuf) : tout chemin existant entre accents graves dans la recette devient un lien Markdown (239 posés). Case Résultat et titres jamais touchés ; sous un titre qui cite des fichiers, une ligne « À ouvrir : ». Rejouable, `--verifier` pour contrôler sans écrire.
2. ✅ Page `Recette mécatronique.html` : clic = fichier ouvert par `vscode://file/…` (donc avec l'éditeur associé, `.projix` et `.kompix` compris) ; images, dossiers et pages web dans un nouvel onglet. Pas de question « Quitter le site ? » après un clic avec une saisie en cours.
3. ✅ Couleur (demande de Frank) : violet, gras, souligné, fond mauve, flèche ↗ ; variantes claire et sombre.
4. ℹ️ Six chemins sans lien, fichiers absents du disque : `neopixel-pico.projix`, `neopixel-matrix-pico.projix`, `kompix_editor\Tests.md`, `palier.kompix`, et les deux exports `chassis-kerf-*.svg` à créer pendant l'essai.
5. ✅ `verify:recette` : 65/65, dont 6 contrôles neufs (liens présents et vivants, titres et Résultat intacts, cibles, couleur). La section X.1 ne le fait plus échouer (point 2.2.33). Contre-épreuve sur l'ancienne page : 3 échecs.
6. ⏳ Ouverture réelle par `vscode://` dans VS Code non essayée (Chrome sans fenêtre ne lance pas d'application) : recette R.20.
7. ✅ Saisies relevées : B3.4 → point 2.2.34 ; B3.8 → point 2.2.35 ; B3.6 étape corrigée, remise à ⬜ ; A10.6e réponse écrite, point 2.2.22 soldé. B3.5, B3.7, B3.9 à B3.11 ✅, rien à faire.
8. ℹ️ Aucun code d'extension modifié : pas de `.vsix`, pas d'entrée au CHANGELOG (outil interne). Les `.projix` modifiés par Frank et `arduino.yaml` laissés hors enregistrement.

---

# v2026.11.5.493 — Relais SRD : l'inscription suit la tension de bobine (point 2.2.30, recette A11.6 ; nuit du 23/12/2026)

1. ✅ `src/webview/composants/custom-part.mts` : `setupRelayMarking`. Un composant de bibliothèque dont le bloc `sim` désigne sa tension par une propriété (`voltage: "$voltage"`) voit chaque `<text>` « <n>VDC » de son dessin suivre cette propriété (attribut `prm_voltage`, même ordre de priorité que `numAttr`). Observé par `MutationObserver` : le changement dans l'inspecteur se voit tout de suite.
2. ℹ️ Pourquoi côté webview : Kablix ne lance `shape.mjs` que pour la 3D ; la feuille 2D pose le `schema.svg` figé à « 5VDC ». Les tests embarquent aussi leur copie du composant (`diagram.customParts`) : la solution marche sans régénérer `relais-srd-uno` / `relais-srd-pico` (modifiés chez Frank, non touchés).
3. ✅ Banc neuf `npm run verify:relais-marquage` (dans `verify:all`) : paquet ET copie embarquée du test, 5 → 12 → 24 VDC, « SRD » intact, définition réaffectée, composant sans `sim.voltage` laissé tel quel. 12/12 verts.
4. ✅ Contre-épreuve sur l'ancien `custom-part.mts` : 6 échecs (12VDC, 24VDC, réaffectation, pour les deux sources).
5. ✅ typecheck, construction, `verify:kompix` (44/44), `verify:regulateur`, `verify:shield`, `verify:components` verts.
6. ⏳ Liste de tensions élargie (15, 18, 48, 60 V) : conflit X.1 de la recette, à trancher par Frank → point 2.2.31.
7. ✅ Saisies relevées : A5.7 ✅ ; B1.10 ✅ ℹ️ (dimensions en mm) ; B2.16 → ✅ ℹ️ « plus tard », noté ⏳ point 2.2.32.
8. ✅ Recette : ligne A11.6 ajoutée, marqueurs ✅ de A11 retirés. Saisie de Frank en cours (B3.4, B3.5) laissée dans le fichier, hors enregistrement. X.1 non touché.
9. ℹ️ `verify:recette` : 5 échecs, dus à la section de conflits X.1 présente dans la vraie recette (d'avant le lot) → point 2.2.33.

---

# v2026.10.0.138 (Kompix Editor) — LED 5 mm en 3D : dôme lisse et intérieur visible (point 2.1 de Frank en tête du fichier, recette K34 ; nuit du 23/12/2026)

1. ✅ **Dôme** : seize tranches à pas d'angle constant (demi-ellipsoïde 2,5 × 2,8, première tranche au rayon du corps, sommet 8,6), noms `corps-dome-1..16` gardés. Module partagé `packages/kompix-core/scripts/lib/led5mm.ts`, repris par `convert-led.ts`, `convert-rgb-led.ts`, `convert-photodiode.ts`, `convert-phototransistor.ts`.
2. ✅ **Intérieur de la LED** : pièces extrudées `interne-enclume` (cathode, coupelle ouverte sur 2 mm), `interne-poteau` (anode, bec vers la puce), `interne-puce` (0,3 × 0,3, couleur de lumière via `shape-logic.mjs`), `interne-fil` (fil d'or de 0,1). Électrodes et fil non teintés ; elles partent de z = 0 et prolongent les pattes. Pièces d'habillage (`habillage: true`) : hors collisions, puisqu'elles sont noyées dans le corps.
3. ✅ **LED RVB** : coupelle sur COM (2,4 mm), trois poteaux, trois puces rouge, verte, bleue et leurs fils ; R et B, hors du corps, rejoignent leur poteau par un coude sous la collerette (`interne-coude-R`, `interne-coude-B`).
4. ✅ **Photodiode, phototransistor** : dôme lisse seul, sans intérieur (non demandé ; question en K34.8).
5. ✅ **Paquets régénérés par leurs scripts** : `led` et `rgb-led` 2026.12.0, `photodiode` et `phototransistor` 2026.12.1 ; `"experimental": true` gardé. Aide (images 2D venues de Kablix) inchangée : aucune capture 3D à refaire dans les paquets.
6. ✅ **Tests** : `led-interieur.test.ts` (16 tranches, raccord au corps, tranches posées l'une sur l'autre, 4 pièces internes, métal sauf la puce pour les 7 couleurs, électrodes sur les pattes, RVB, photodiode et phototransistor sans intérieur). Contre-épreuve sur les anciens paquets : 4 rouges sur 4. Anciens tests mis aux seize tranches et aux nouvelles versions. `npm test` sur les paquets neufs (copie de travail d'essai) : 911/912, le seul rouge (`icones-barre`) venant des fins de ligne de cette copie, vert dans le dépôt ; typecheck vert.
7. ⏳ **`components/led.kompix`** : modifié par Frank avant le lot (couleur par défaut `purple`, non enregistrée), donc pas touché. Le paquet neuf est enregistré par l'index seulement : la copie de travail de Frank garde l'ancien volume et les tests `led` y sont rouges (3). `git checkout components/led.kompix` dans `kompix_editor` donne le neuf ; la modification « purple » est à refaire si Frank la veut.
8. ℹ️ **Vue Kablix (iso3d)** : une pièce translucide se peint d'un bloc, à sa profondeur moyenne ; les pièces opaques sont triées triangle par triangle. La moitié avant de l'intérieur passe donc par-dessus le boîtier (non teintée), la moitié arrière dessous. L'intérieur se voit, mais pas exactement ; volume laissé tel quel. Correction possible côté iso3d (découper le boîtier translucide en facettes triées comme les autres), à décider avec Frank (recette K34.3).
9. ℹ️ **Cotes choisies sans Frank** (coupelle, poteau, puce, fil) : question en K34.6. Opacité du blanc laiteux de la RVB inchangée, intérieur peu visible : question en K34.7.
10. ℹ️ **Vue three.js de Kompix Editor** non contrôlée par un banc dans ce lot : renvoyée à la recette K34.1 et K34.2.
11. ℹ️ **Incident pendant le lot, réparé** : la suppression d'un worktree d'essai (avec une jonction vers `node_modules`) a suivi les liens d'espace de travail et vidé `packages/` et `node_modules` de `kompix_editor`. Tout était enregistré : fichiers suivis remis par `git checkout -- packages`, dépendances par `npm ci`, construction refaite. Perte limitée aux fichiers ignorés de `packages/` (`dist/` reconstruit, `.vscode-test/` éventuel). Le `led.kompix` de Frank n'a pas été touché (vérifié octet par octet).
12. ℹ️ Pas de `.vsix` (mode nuit).

---

# Nuit du 23/12/2026 (huitième relance) : dôme et intérieur des LED confiés à Kompix Editor, A10.6b et A10.7b relevées (lot sans code)

1. ✅ **Point 2 de Frank en tête du fichier** (« faire un dome aux led et ajouter l'intérieur ») : relève des paquets de Kompix Editor (`led.kompix`, `rgb-led.kompix`, générés par `convert-led.ts` / `convert-rgb-led.ts`). Constat : dôme en 4 tranches de 0,7 mm (marches visibles), aucun intérieur. Consigne déposée (`C:\Users\Frank\.claude\nuit\a-lancer\kompix_editor.md`) : dôme en 12 à 16 tranches, enclume, poteau, puce et fil en pièces extrudées (Kablix n'affiche pas les maillages), essai en recette K34.
2. ✅ **Recette** : saisies du 23/12 relevées. A11.3 ✅ (rien à faire). A10.7b (réponse : faire basculer le levier en 3D) → point 2.2.28 ; A10.6b ❓ (palonnier qui ne touche jamais le galet, 2D et 3D en désaccord) → point 2.2.29. Saisies arrivées pendant le lot : A11.4 ✅, A11.5 (réponse : l'inscription du SRD suit la tension) → point 2.2.30 ; section A11 entièrement ✅, marquée traitée. Renvoi écrit dans les trois cases.
3. ✅ **Banc `verify:recette`** (56/59 après ces saisies) : le scénario de saisie prenait la 16e ligne libre, ici « 6 », numéro présent dans plusieurs sections ; relue par son seul numéro, la ligne trouvée était une autre. Lignes d'essai désormais choisies parmi les numéros uniques du fichier.

---

# v2026.11.5.492 — Déplacement sur la feuille reproduit en 3D (point 1 de Frank en tête du fichier, recette A5.7 ; nuit du 23/12/2026)

1. ✅ **Principe** : la feuille est la vue de dessus du montage. Un composant déplacé sur la feuille déplace sa pièce 3D (`rôle:repère` ou `ref`) du même écart : dx px → +X mm, écran vers le haut → +Y, 3,78 px/mm. Z et rotation de la pièce inchangés. Un composant tourné ou retourné (rotation/miroir changés) n'est pas un déplacement : l'aimant fixé au servo qui suit sa rotation sur la feuille ne glisse pas en 3D.
2. ✅ **Code** : `src/systeme.ts` — `positionsDuSchema` (place et orientation de chaque composant) et `suivreDeplacements` (applique les écarts à `system.json` brut, rend les pièces bougées). `src/panel.ts` — plan de référence posé à l'ouverture, au rechargement externe, à la restauration ; suivi à chaque `syncDiagram`/`docEdit` (Ctrl+Z compris), message `systemeDeplace` ; le montage modifié est enregistré avec le projet.
3. ✅ **Vue 3D** : `vue3d.mts` expose `cadrage()` et accepte `options.cadrage` ; `vue3d-page.mts` `rafraichir()` redemande la scène en gardant caméra, cible et haut ; `sim.mts` relaie `systemeDeplace`.
4. ✅ **Bancs** : `verify-systeme` 80/80 (déplacement, annulation, pièce sans `ref`, rotation et miroir ignorés, panneau → `systemeDeplace`, `.projix` enregistré) ; `verify-vue3d` + cadrage repris et contre-épreuve sans cadrage. Typecheck, construction, `verify:recette` 59/59 OK. `verify:all` 187/191 : rouges connus `verify:linter` (ruban Pico), `verify:i18n` et `verify:help-bars` (ES/ZH/EN avant publication) ; `verify:ascenseur` rouge sous charge, vert rejoué seul.
5. ✅ **Doc** : `docs/fr/3D-view.md` section « Déplacer une pièce depuis la feuille » ; CHANGELOG (Projets).
6. ⏳ `docs/en/3D-view.md` : avant publication.
7. ⏳ Rotation d'un composant sur la feuille non reportée en 3D (choix : ambigu pour une pièce portée par une liaison). À voir avec Frank si besoin.
8. ℹ️ `bras-servo-aimant.projix` : l'aimant déplacé par Frank avant ce lot (674,89 → 675,71) n'est pas rattrapé en 3D ; fichier non enregistré chez lui, pas touché. Refaire le déplacement après rechargement de la fenêtre.
9. ✅ (v2026.11.5.500, recette A5.8) Recette A5.1 ❓ de Frank : « l'aimant est détecté à l'aller mais pas au retour, ni dans Kablix ni dans la 3D ». À reprendre au prochain lot (Hall au passage retour 180° → 0°).
10. ℹ️ Pas de `.vsix` (mode nuit : le lanceur le construit en fin de nuit).

---

# Nuit du 23/12/2026 (septième relance) : section 0 de la recette traitée (lot sans code)

1. ✅ **Recette** : saisie neuve de Frank (53960d6) : 0.9 ✅ (châssis 2 roues avec son trou sous `roue-folle-1`, moteurs et roues en place). Jeton `ok` de 0.6 remplacé par ✅ ; section 0 entièrement ✅, entourée des marqueurs « traité ». `npm run verify:recette` 59/59.
2. ⏳ Toujours en attente de Frank : 2.2.19 (A10.4e), 2.2.21 (A10.6d/f), 2.2.22 (A10.6e), choix du fin de course pour la fusion de `main`, suite de C6. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-22.bloque`.

---

# Nuit du 23/12/2026 (sixième relance) : rien de faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : saisie neuve de Frank (93b2098) : recette 0.8 ✅ (barre de LED en 3D vue). Rien d'autre à faire : 0.9 reste ⬜, la section 0 ne se marque pas encore. `docs/exemples/mecanique/barre-led-3d/barre-led-3d.projix` modifié chez Frank, non enregistré, pas touché.
2. ⏳ Toujours en attente de Frank : recette 0.9, 2.2.19 (A10.4e), 2.2.21 (A10.6d/f), 2.2.22 (A10.6e), choix du fin de course pour la fusion de `main`, suite de C6. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-22.bloque`.

---

# Nuit du 23/12/2026 (cinquième relance) : ménage de la recette (lot sans code)

1. ℹ️ **Constat** : saisies neuves de Frank (4da8f3e, d362288) : R.19 ✅ et 0.7 ✅ enregistrées. Recette propre au départ du lot.
2. ✅ Section « ⚠ Conflits à régler » retirée (X.1 « ✅ page » déjà dans R.12). Section R (R.1 à R.19, toutes ✅) entourée de ses marqueurs ✅. Relevé de toutes les sections : aucune autre à marquer ni à démarquer. `npm run verify:recette` 59/59.
3. ⏳ Restent à Frank : recette 0.8 et 0.9 (⬜), et les attentes de la relance précédente (point 4 ci-dessous).

---

# Nuit du 23/12/2026 (quatrième relance) : rien de faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : saisies neuves de Frank (8de4304, 39ded4b) : R.16 à R.18 ✅ enregistrées ; copie de travail : R.19 ✅, non enregistrée. Recette modifiée chez Frank, pas touchée.
2. ✅ (cinquième relance) Ménage de la recette dès qu'elle est enregistrée : retirer « ⚠ Conflits à régler » (X.1 déjà reporté dans R.12), entourer la section R de ses marqueurs ✅ (R.1 à R.19 toutes ✅ une fois R.19 enregistrée).
3. ✅ Vieux 🔧 des lots v2026.11.1.292 et .293 (traces du .projix gris) : soldés, traces retirées en v2026.11.2.305, vérifié dans `src`.
4. ⏳ Toujours en attente de Frank : 2.2.19 (A10.4e), 2.2.21 (A10.6d/f), 2.2.22 (A10.6e), choix du fin de course pour la fusion de `main`, suite de C6. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-22.bloque`.

---

# Nuit du 23/12/2026 (troisième relance) : rien de faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : saisies neuves de Frank (532fbd8, 41754b7) : R.12 « ✅ page » et R.15 ✅ enregistrées ; copie de travail : R.16 ✅ (essai des récents en cours, non enregistré). Section « ⚠ Conflits à régler » (X.1) toujours en tête de la recette.
2. ✅ (cinquième relance) Ménage de la recette toujours à faire, une fois la recette enregistrée par Frank : retirer la section « ⚠ Conflits à régler » (X.1 déjà reporté dans R.12), entourer la section R de ses marqueurs ✅ quand R.17 à R.19 le seront. Pas fait : fichier modifié chez Frank, pas touché.
3. ⏳ Toujours en attente de Frank : 2.2.19 (A10.4e), 2.2.21 (A10.6d/f), 2.2.22 (A10.6e), choix du fin de course pour la fusion de `main`, suite de C6. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-22.bloque`.

---

# Nuit du 23/12/2026 (deuxième relance) : rien de faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : saisies neuves de Frank (bc7a769, 1ff0932) : essai R.15 réussi, la section « ⚠ Conflits à régler » est apparue avec X.1, et Frank y a répondu « ✅ page ». Dans la copie de travail (non enregistrée), R.12 vaut « ✅ page » et R.15 « ✅ ».
2. ✅ (cinquième relance) Reste à faire à la prochaine session, une fois la recette enregistrée : reporter X.1 dans R.12 (déjà fait par Frank dans la copie de travail), retirer la section « ⚠ Conflits à régler », remettre R.15 en ✅ propre. Pas fait cette nuit : la recette est modifiée chez Frank, non enregistrée, pas touchée.
3. ⏳ Toujours en attente de Frank : 2.2.19 (A10.4e), 2.2.21 (A10.6d/f), 2.2.22 (A10.6e), choix du fin de course pour la fusion de `main`, suite de C6. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-22.bloque`.

---

# Nuit du 23/12/2026 (relance) : toujours rien de faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : seule saisie neuve, R.12 ramenée à « ✅ » (e7d5132). Dans la copie de travail, la recette contient la section « ⚠ Conflits à régler » (X.1 sur R.12) : essai R.15 de Frank en cours, non enregistré, pas touché.
2. ⏳ Toujours en attente de Frank : 2.2.19 (A10.4e), 2.2.21 (son dessin du fin de course, A10.6d/f), 2.2.22 (A10.6e), choix du fin de course pour la fusion de `main`, suite de C6. Raison dans `C:\Users\Frank\.claude\nuit\etat\Kablix.2026-12-22.bloque`.

---

# v2026.11.5.491 — Paquet transistor : caractéristiques lues dans le bloc `sim` (D9ao côté Kablix, écart 5 de v490 ; 23/12/2026)

1. ✅ **Choix du lot** : point 40 de la partie Kablix (D9ao), seul 🔧 faisable sans Frank ; aucune saisie neuve dans la recette depuis 95f39ab.
2. ✅ `model.mts` : `simAttr`, `transistorAttr`, `transistorNum` — ordre de lecture instance → attributs du paquet → bloc `sim` → repli. Utilisés par `transistorPins` (famille, donc MOSFET ou non) et `transistorStates` (`symbol`, `vcesat`, `rdson`, `vgsth`, `icmax`, `gain`). Darlington : le Vce(sat) du paquet prime sur le 0,9 V par défaut. Types `CustomSim` (`catalog.mts`) et `KompixManifest.sim` (`kompixLibrary.ts`) complétés.
3. ✅ `verify:transistor` : 5 contrôles neufs (paquets fabriqués `essai-bjt-npn` gain 35 / Vce(sat) 0,3 et `essai-bjt-pnp`) : gain, Vce(sat), lecture du voltmètre, gain d'instance prioritaire, famille PNP. 198/198. Contre-épreuve sur l'ancien `model.mts` : 4 échecs (gain 100, 0,2 V, PNP lu NPN).
4. ✅ Typecheck et construction OK. `verify:all` 186/191 : rouges connus `verify:linter`, `verify:i18n`, `verify:help-bars` ; `verify:analyseur-sans-declenchement` et `verify:ascenseur` rouges sous charge, verts rejoués seuls.
5. ✅ Spécification (`docs/systeme_specification.md`, modèle `bjt`) et CHANGELOG (Relais et transistors).
6. ℹ️ Le type `pn2222a` reste pris par l'élément intégré (`partDef` le préfère) : rien ne change pour le paquet de Kompix Editor tant que Frank ne demande pas le remplacement. Pas de ligne de recette : rien à essayer sans paquet transistor de type neuf.
7. ⏳ Suite de D9ao (consigne Kompix Editor du `transistor` générique) : C6 suspendu la nuit par Frank (06/12). Mode nuit : pas de `.vsix`.

---

# v2026.11.5.490 — D9an relu (transistor PN2222A en 3D, Kompix Editor v2026.10.0.71 ; nuit du 23/12/2026)

1. ✅ **Ordre** : priorités du 17/12 et du 15/12 soldées (reste ⏳ en attente de Frank) ; recette relue, aucun ❌ ni ❓ sans point ici. Point 3 de la partie « Kablix » (recette du 02/12) périmé : A3.3 à A7.2 sont ✅, A5.1 réécrite en v487 ; coché. Lot suivant pris : la relecture de D9an, attendue depuis v447.
2. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.71` (enregistrement `e0b7d48`, 05/12) : `convert-pn2222a.ts`, `scripts/lib/to92.ts` (dessin, inscription, volume, écarts de pattes), `components/source/to92/to92.svg`, modèle neuf `bjt` de `sim.ts`, paquet `pn2222a.kompix` (10 766 o). Contrôlé dans Kablix : pattes `E`/`B`/`C` à (10/20/30 ; 40) = `PACKAGES.to92` (`pinX`, `pinY`) de `transistor-element.mts` avec `named` ; gain 35, vcemax 40, icmax 0,6 = entrée `pn2222a` de `catalog.mts` ; constantes Vbe 0,7 / 1,4, Vce(sat) 0,2 / 0,9, base directe 0,1 A = `model.mts` l. 3022-3037 (décalées depuis la consigne, valeurs inchangées) ; `numAttr` et loi de Ib = `transistorStates` (l. 3191-3330) ; `experimental: true`, version `2026.12.0`, `kind` `transistor`, aide EN + FR.
3. ✅ **Rejoué** sur la tête de Kompix Editor (`v2026.10.0.137`) : tests du lot (`sim-bjt`, `to92`, `pn2222a`) 17/17, kompix-core 522/522, éditeur 386/386.
4. ✅ **Spécification** : modèle `bjt` reporté dans [systeme_specification.md](docs/systeme_specification.md).
5. ✅ (corrigé en v2026.11.5.491) **Écart relevé à la relecture, côté Kablix** : un paquet `kind` `transistor` chargé dans Kablix passe par `transistorPins` (rôles `E`/`B`/`C`, juste), mais `transistorStates` lit `gain` et `symbol` dans les attributs (`numAttr`, `partAttr`), jamais dans `custom.sim` : `pn2222a.kompix` y simulerait gain 100 au lieu de 35, et un futur paquet PNP serait lu NPN. Sans effet tant que Kablix garde son élément (remplacement sur demande de Frank, point 424 de la partie Kompix Editor) ; à corriger avant tout paquet `npn`/`pnp`, comme `watts`/`pullIn` du relais SRD (v468).
6. ⏳ **Suivant de C6** : le « `npn` / `pnp` » proposé par Kompix Editor (point 124) est dépassé côté Kablix : la palette n'a plus qu'une entrée `transistor` (référence choisie dans les propriétés, table `transistors.mts`, TO-92 et TO-220, MOSFET compris), `npn`/`pnp`/`pn2222a` sont devenus des `variant` hors bibliothèque. Prochaine consigne : le paquet `transistor` générique (TO-220 à mettre en commun comme le TO-92), ou un autre composant si Frank préfère.
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG (aucun changement visible).

---

# v2026.11.5.489 — Exemple 3D de la barre de LED, recette 0.7 réécrite (point 2.2.27 de la priorité du 17/12, recette 0.7 à 0.9 ; nuit du 23/12/2026)

1. ✅ Relevé de la recette (saisies du 23/12, 95f39ab) : R.15 ❓ déjà reprise en v488 ; seule saisie neuve, 0.7 ⬜ P3 (constat sans statut, lu comme ❓) : `testkablix\led-bar-pico.projix` n'a pas de montage 3D, et rien ne disait quoi ouvrir pour le châssis.
2. ✅ `scripts/_exemples-meca.mjs` : projet neuf `barre-led-3d` (Uno, 10 résistances de 220 Ω sur D2 à D11, barre `Aff1` GYR, cathodes à GND ; pièce `led-bar` reliée par `ref: 'Aff1'`, version minimale 2026.12.0 pour que la vue 3D signale une barre 2026.11.0 restée dans la bibliothèque). Programme : la barre se remplit puis se vide. Fabriqué dans `docs/exemples/mecanique/barre-led-3d/` (aucun autre projet régénéré).
3. ✅ `verify:exemples-meca` : projet ajouté aux attendus (1 pièce, aucune commande) + contrôle de la version 2026.12.0 attendue et lue, et du défaut `paquet-ancien` sur une barre 2026.11.0. 103/103. Compilation sautée (arduino-cli absent de la machine de nuit).
4. ⏳ Segments de la barre non éclairés en 3D (`halo3d.mts` n'allume que les pièces `corps*`/`collerette` ou marquées `pixel`, les maillages du paquet s'appellent `segment-N`). Non demandé : écrit dans la fiche et la recette 0.8.
5. ✅ Recette : 0.7 réécrite (copie seule, constat de Frank gardé), 0.8 (barre en 3D) et 0.9 (châssis par `robot-deux-roues`) ajoutées. Fiche `docs/fr/3D-view.md` et CHANGELOG (sept exemples). ⏳ `docs/en/` avant publication. Mode nuit : pas de `.vsix`.

---

# v2026.11.5.488 — Page de recette : fichiers récents sur l'accueil, essai du conflit par script (point 1 du 23/12 en tête du fichier, recette R.15 à R.19 ; 23/12/2026)

1. ✅ Point 1 de Frank (en tête du fichier) : `Recette mécatronique.html`, partie « Récents » de la page d'accueil. Les 20 derniers fichiers ouverts, en grille de colonnes, le plus récent en tête, date et heure d'ouverture, croix × qui le retire de la liste (pas du disque). Un fichier rouvert remonte sans doublon (`isSameEntry`). Gardés dans IndexedDB (clé `recents`) ; l'ancien fichier unique (clé `fichier`) devient le premier récent. Bouton « ⌂ Accueil » neuf dans la barre : enregistre les saisies en cours puis revient à l'accueil.
2. ✅ R.15 ❓ (passer du navigateur à VS Code fait perdre le focus, donc enregistre) : script neuf `scripts/recette-conflit.mjs [ligne] [texte] [délai]`, qui écrit dans le `.md` après un délai comme le ferait Claude (noyau de la page, fins de ligne gardées). Étape réécrite et remise à ⬜, constat de Frank gardé.
3. ✅ `verify:recette` : 9 contrôles neufs (script du conflit sur une copie CRLF ; 22 ouvertures → 20 gardés ; remontée sans doublon ; grille en colonnes ; croix ; clic sur un récent ; retour par ⌂), 59/59. Contre-épreuve sur la page d'avant : 8 échecs. Capture de l'accueil vérifiée (4 colonnes à 1400 px).
4. ✅ Recette : R.15 réécrite, R.16 à R.19 ajoutées.
5. ℹ️ CHANGELOG non touché : la page de recette est un outil interne, exclu du paquet (`.vscodeignore`).

---

# v2026.10.0.137 (Kompix Editor) — Contraintes d'assemblage quel que soit l'angle de départ des pièces (point 2.2.26 de la priorité du 17/12, recette B1.7a et K33 ; nuit du 23/12/2026)

1. ✅ Reproduit : `Test assemblage.model3d.json` n'a aucune pièce tournée (Frank l'a fait en séance, non enregistré) ; modèle d'essai fabriqué dans `constraints.test.ts` (plaque 80 × 40 × 3 tournée de 17° autour de X et 30° autour de Z). Sur l'ancien solveur : refus `rotate-first` pour milieu d'arête sur milieu d'arête, face sur face, trou sur trou et arête sur face.
2. ✅ `packages/kompix-core/src/constraints.ts` : `bestRotation` / `bestRotationSided` remplacent `cubeRotation` / `cubeRotationSided`. D'abord la plus petite des 24 rotations du cube (résultat d'avant, tests existants inchangés) ; aucune → plus petite rotation quelconque (`minRot` par Rodrigues : direction mobile amenée sur la fixe ; `alignRot` pour le parallèle, `perpRot` pour l'arête dans un plan). Inversion ⇅ gardée : autre sens d'alignement, ou demi-tour autour de l'arête posée (corps de l'autre côté du plan) ou de l'arête fixe. Même chose pour `joinAxes`. Aucune contrainte ne fixe deux directions : pas de seconde rotation à chercher.
3. ✅ Format inchangé : la pose `rot` (degrés, au millième) porte la rotation quelconque, Kablix la lit déjà ; rejeu du solveur (`solveAssembly`) et relecture JSON tenus (test).
4. ⏳ **Limite restante** : les axes de l'ensemble (`dir` ∈ x/y/z±, lus par Kablix) portés par une pièce tournée hors quart de tour restent arrondis à la direction la plus proche (`carryAxes`, `nearestAxisDir` dans `anchor.ts`) ; l'arbre cinématique (`assemblySystem`) les lit arrondis. Seuls les repères locaux des liaisons (`repere`) restent exacts. Une liaison posée APRÈS une telle rotation part donc d'un axe arrondi. Question à Frank en recette K33.5 : [A] direction quelconque dans le format (lot format + recopie Kablix) ou [B] garder l'arrondi.
5. ✅ Refus `rotate-first` retiré. Seul refus géométrique restant : élément sans direction (arête de longueur nulle, normale nulle), code `no-feature-direction`, message EN « This element has no direction (zero-length edge or zero normal): pick another one. » + FR ; infobulle « Non tenue : impossible (élément absent, ou élément sans direction) » (n'évoque plus les quarts de tour). ⏳ ES/ZH de ces deux chaînes avant publication.
6. ✅ Commentaire d'en-tête de `constraints.ts`, `docs/format-v2.md` (règle de rotation et motif « impossible » du solveur) remis à jour.
7. ✅ Tests : 5 neufs ou réécrits dans `constraints.test.ts` (arête, face, trou, arête sur face avec ⇅, rejeu et relecture, quart de tour qui suffit) ; l'ancien test « direction hors des quarts de tour refusée » devient « élément sans direction refusé ». Contre-épreuve sur une copie de l'ancien `constraints.ts` : 5 rouges (16/21) ; nouveau : 21/21. Geste de l'éditeur inchangé : pas de banc à vraie souris.
8. ✅ `npm test` : 522 + 386 verts ; typecheck sans erreur. CHANGELOG (Modification, Contraintes d'assemblage). Mode nuit : pas de `.vsix`.
9. ✅ Recette : section K33 (5 lignes, dont la question K33.5) ; renvoi ajouté en fin de case B1.7a. Saisies de Frank non enregistrées dans la recette (section R) laissées hors de l'enregistrement.

---

# Nuit du 23/12/2026 : consigne Kompix Editor déposée (contraintes quel que soit l'angle, point 2.2.26 ; lot sans code)

1. ✅ Relevé de la recette : fin de la case B1.7a (saisie de Frank du 21/12, après « fait en v2026.10.0.126 ») jamais reprise. Refus « Tourner la pièce d'abord » dès qu'une plaque a un angle quelconque. Noté au point 2.2.26.
2. ✅ Consigne écrite : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` (reproduire sur `Test assemblage.model3d.json`, rotation quelconque au lieu des 24 du cube, quarts de tour inchangés quand ils suffisent, axes portés à examiner, recette K33).
3. ℹ️ Lot sans code côté Kablix : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.

---

# Nuit du 23/12/2026 : plus aucun lot faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : aucune saisie neuve dans la recette depuis ee211d5 ; rien de neuf sur `origin/mecatronique`. Seul 🔧 restant hors attente : 2.2.7 (`bras-servo-aimant.projix` toujours modifié chez Frank, non enregistré, pas touché). En attente de ses réponses : 2.2.19 (recette A10.4e), 2.2.21 (A10.6d, A10.6f : son dessin), 2.2.22 (A10.6e). D9 et C6 suspendus par Frank (06/12).
2. ✅ D7 de la partie Kablix coché ✅ : D7a, D7b et D7c sont faits.
3. ⏳ **Frank** : enregistrer ou abandonner sa copie de `bras-servo-aimant.projix` (débloque 2.2.7), répondre à A10.4e et A10.6e, fournir le dessin du fin de course (A10.6d), ou rouvrir C6.
4. ✅ Raison écrite dans `C:/Users/Frank/.claude/nuit/etat/Kablix.2026-12-21.bloque`.
5. ℹ️ Lot sans code : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.
6. ℹ️ Relance du lanceur après 02:38 : même constat (recette inchangée depuis le 22/12 23:27, rien sur `origin/mecatronique`), fichier `.bloque` réécrit.
7. ℹ️ Relance de 04:40 : même constat, fichier `.bloque` réécrit (il avait disparu).
8. ℹ️ Relance de 06:40 : même constat (recette inchangée, rien sur `origin/mecatronique`), fichier `.bloque` réécrit (disparu à nouveau).
9. ℹ️ Relance de l'après-midi (après v2026.11.5.491) : recette inchangée, rien sur `origin/mecatronique`. Seul candidat neuf, la fusion de `main` (règle du 22/11) : essai à blanc, 27 conflits dont deux fins de course nés séparément, fusion annulée, ⏳ dans la partie Kablix (après la nuit du 22/12). Fichier `Kablix.2026-12-22.bloque` réécrit (absent).

---

# v2026.11.5.487 — Vue 3D : l'encart dit la cause des pièces en rouge (point 2.2.7 de la priorité du 17/12, recette A5.1 et A5.5 ; 23/12/2026)

1. ✅ Cause d'A5.1 et A5.5 : `servo.kompix` 2026.11.0 dans la bibliothèque de Frank, le projet attend 2026.12.0. L'ancien palonnier part à l'opposé : l'aimant flotte, le sens paraît inversé. Reproduit par captures à 0° et 90° avec les deux paquets ; projet inchangé.
2. ✅ Défaut de Kablix corrigé (`src/webview/vue3d.mts`) : cadre rouge sur le servo, mais encart « aucun défaut ». L'encart donne maintenant les défauts du montage (texte et nom de la pièce) dès l'ouverture, pendant et après la simulation.
3. ✅ `verify:vue3d` : 4 contrôles neufs, 138/138 ; contre-épreuve sur l'ancien code : 4 échecs. `verify:exemples-meca` 91/91, `verify:halo3d`, `verify:fdc3d` 17/17.
4. ✅ `verify:proprietes` réparé : le champ « Référence », toujours visible, faussait le compte des contrôles affichés. 48/48.
5. ✅ Recette : A5.1, A5.5 et A8.2 réécrites (chemins complets de la copie des paquets) et remises à ⬜ ; A5.6 ajoutée. Fiche `docs/fr/3D-view.md` et CHANGELOG complétés.
6. ⏳ `docs/en/3D-view.md` : mêmes phrases, avant publication.
7. ⏳ `verify:linter` rouge à cause de `testkablix/led-strip-pico.py` (version de Frank, enregistrée le 23/12) : pas touché.

---

# v2026.11.5.486 — Banc `verify:fdc3d` stabilisé (point 2.2.25 de la priorité du 17/12 ; nuit du 23/12/2026)

1. ✅ Choix du lot : point 2.2.25, seul 🔧 faisable ; 2.2.7 toujours bloqué (`bras-servo-aimant.projix` modifié chez Frank, non enregistré, pas touché). Aucune saisie neuve dans la recette.
2. ✅ Cause mesurée (journal des événements du fin de course dans la page) : la logique du contact est juste, c'est le banc qui dépendait du temps. Rendu 3D logiciel (swiftshader) sur machine chargée : une commande CDP revenait 20 à 60 s plus tard. Le « clic maintenu 200 ms » durait en vrai 2,7 à 33 s ; la came repassait et relâchait le contact (seul un changement de la scène agit, comme voulu).
3. ✅ Banc réécrit sans dépendance au temps : attentes faites dans la page en une commande (`jusqua`, relancée si la réponse se perd au chargement), panneau 3D réduit dès chaque ouverture, clic souris testé avec un programme qui TIENT le servo à 0° (`programme([2000])`), fermeture de la vue et arrêt de la simulation déclenchés dans la page à l'instant où la came actionne le contact. 17 contrôles (14 avant).
4. ✅ Essais : `npm run verify:fdc3d` 17/17 trois fois de suite (405 s, 56 s, 65 s : charge de la machine), contre-épreuve `COUPE=1` 5 échecs ; `npm run build` sans erreur.
5. ℹ️ Banc seul, rien de visible : pas d'entrée au CHANGELOG, pas de ligne de recette.

---

# v2026.11.5.485 — Rôle `fdc` : commentaire et spécification remis à jour (point 2.2.24 de la priorité du 17/12 ; nuit du 22/12/2026)

1. ✅ `src/systeme.ts` : le commentaire de l'entrée `fdc` de `ROLES` disait « Pas encore dans `roles.ts` de kompix-core » ; il cite désormais Kompix Editor v2026.10.0.136. Tables comparées : mêmes types (`fin-de-course`), même sorte (`propre`).
2. ✅ `docs/systeme_specification.md`, « Convention de nommage » : ligne `fdc` ajoutée au tableau des rôles, `fdc` ajouté à la liste des rôles propres, phrase « Le fin de course (D7c) ajoutera son rôle à ce tableau le moment venu » retirée.
3. ℹ️ Commentaire et doc seuls, rien de visible : pas d'entrée au CHANGELOG, pas de ligne de recette.
4. ✅ Essais : `npm run typecheck` et `npm run build` sans erreur, `npm run verify:systeme` 68 contrôles bons. `npm run verify:fdc3d` instable (2 puis 3 échecs sur 14, sans lien avec un commentaire) : point 2.2.25 de la priorité du 17/12.

---

# v2026.10.0.136 (Kompix Editor) — Rôle `fdc` (fin de course) dans `roles.ts` de kompix-core (point 2.2.23 de la priorité du 17/12, recette K32 ; nuit du 22/12/2026)

1. ✅ `packages/kompix-core/src/roles.ts` : `fdc` ajouté à `RoleName` et à `ROLES` (sorte `propre`, type accepté `fin-de-course`), avant `roue`, même ordre que Kablix ; commentaire de tête mis à jour. Kompix Editor ne signale plus `fdc:S1` en rôle inconnu.
2. ✅ `roles.test.ts` : table du contrat ; `fdc:S1` sur un `fin-de-course` → aucun problème ; sur un `servo` → `role-type` ; `fdc:` → `role-sans-repere` ; doublon → `role-doublon`. Contre-épreuve sur une copie de l'ancien `roles.ts` : 5 rouges (22/27) ; nouveau : 27/27.
3. ✅ Autres listes de rôles : aucune dans l'interface (messages génériques par code de problème, sans liste) ; docs `nommage.md` et `step.md` complétées. Aucune chaîne neuve à traduire.
4. ✅ `components/meca/fin-de-course.kompix` porte bien le type `fin-de-course`.
5. ✅ `npm test` : 517 + 386 verts ; typecheck et construction sans erreur. CHANGELOG (Nouveauté, Projets Kablix).
6. ✅ Côté Kablix : commentaire de `src/systeme.ts` et phrase de `docs/systeme_specification.md` devenus faux, notés en 🔧 au point 2.2.24, non modifiés d'ici.

---

# v2026.11.5.484 — Fin de course actionné dans la vue 3D (D7c, point 11 de la priorité du 15/12, recette A10.7 ; 22/12/2026)

1. ✅ Travail entamé par la session de nuit (coupée par le quota), repris et fini.
2. ✅ Rôle `fdc` (`fdc:S1`) dans `src/systeme.ts`. `capteurs.mts` : levier touché = une boîte de sous-pièce `levier…` à 0,5 mm au plus d'un maillage d'une AUTRE pièce. `vue3d.mts` mesure les boîtes à chaque image.
3. ✅ `sim.mts` : la scène actionne le composant de la feuille par les mêmes événements que la souris, et seulement quand son état change ; la souris garde la main entre deux. Vue fermée ou simulation arrêtée : relâché.
4. ✅ Exemple `docs/exemples/mecanique/fin-de-course-3d/` (came sur un servo, contact à 90°), image de recette, fiches FR `3D-view` et `fin-de-course`, CHANGELOG.
5. ✅ Banc neuf `verify:fdc3d` : vraie page, vraie vue 3D, vrai simulateur AVR, vraie souris, 14/14 ; contre-épreuve `COUPE=1` : échoue bien. `verify:vue3d` complété.
6. ℹ️ Choix faits sans Frank : jeu de 0,5 mm, levier immobile en 3D (recette A10.7b). La boîte d'une pièce tournée est droite dans le repère du monde, donc un peu plus grande qu'elle.
7. ✅ Rôle `fdc` absent de `roles.ts` de kompix-core (**Kompix Editor**) : ajouté en v2026.10.0.136 (Kompix Editor).
8. ⏳ Fiches `3D-view` et `fin-de-course` en EN, ES, ZH : avant la publication.

---

# v2026.11.5.483 — Page de recette : bouton Recharger, conflits, symboles écrits, icône R, plus de serveur (point 1 en tête, recette R.11 et R.13 ; 22/12/2026)

1. ✅ Travail entamé par la session de nuit (coupée par le quota), repris et fini. Il n'était pas « à Frank » : les blocages notés dans les lots de nuit ci-dessous sont levés pour 2.2.16.
2. ✅ Bouton « ↻ Recharger » : le fichier est surveillé toutes les 2 s ; rouge s'il a changé ailleurs. Le clic relit le disque et garde les saisies non enregistrées. L'enregistrement fusionne de la même façon.
3. ✅ Conflit (même case changée des deux côtés, ou ligne disparue) : section « ⚠ Conflits à régler » en tête du `.md`, une ligne `X.n` avec les deux versions ; la case garde celle du fichier.
4. ✅ R.11 : le gras se retire après un double-clic (Windows sélectionne aussi l'espace qui suit) ; ✅ ❌ ❓ ⬜ écrits directement, `ok` / `nok` / `??` / `NN` toujours lus.
5. ✅ R.13 : serveur local, `npm run recette` et tâche VS Code retirés ; icône R jaune à contour orange ; réouverture sans clic si le navigateur garde l'accès. `scripts/recette-serveur.mjs` (6 Ko) **déplacé** dans `A Examiner/scripts/`, pas effacé.
6. ✅ Banc `verify:recette` adapté : 50/50 ; contre-épreuve sur l'ancienne page : échecs, puis arrêt. Un contrôle du banc lisait du HTML échappé, corrigé.
7. ✅ Recette : mode d'emploi, R.1 à R.3, R.5, R.7, R.10 ajustés ; R.11 et R.13 remises à ⬜ ; R.14 et R.15 ajoutées. Règle mise à jour dans `CLAUDE.md`.
8. ℹ️ Outil interne : rien au CHANGELOG. ⏳ « Autoriser à chaque visite » non essayé dans le vrai Chrome (le banc simule l'accès) : recette R.13.

---

# Nuit du 22/12/2026 (fin) : plus aucun lot faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : aucune saisie neuve dans la recette depuis v2026.10.0.135. Bloqués par des fichiers modifiés chez Frank, non enregistrés : 2.2.7 (`bras-servo-aimant`), 2.2.16 (`Recette mécatronique.html`), 3.11 (fin de course en 3D). En attente de ses réponses : 2.2.19 (recette A10.4e), 2.2.21 (A10.6d, A10.6f : son dessin), 2.2.22 (A10.6e).
2. ⏳ **Frank** : mêmes options qu'au lot « Nuit du 22/12 (suite) » ci-dessous, plus les réponses A10.4e et A10.6e.
3. ✅ Raison écrite dans `C:/Users/Frank/.claude/nuit/etat/Kablix.2026-12-21.bloque`.
4. ℹ️ Lot sans code : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.
5. ℹ️ Relance de 21:20 : rien de neuf (recette, distant, fichiers de Frank inchangés) ; fichier `.bloque` disparu, réécrit.

---

# v2026.10.0.135 (Kompix Editor) — vue Kablix : galet à sa place, vue par-dessous (recette A10.6b ; nuit du 22/12/2026)

1. ✅ Diagnostic : `fin-de-course.kompix` n'a aucune pièce tournée (`rot`) ; le galet passait derrière le levier à cause de l'empilement des pièces d'iso3d (dessin à plat de Kablix, `araignee-element.mts`), et l'œil était fixe. Kablix ne dessine les volumes `.kompix` que dans sa vue 3D three.js (`vue3d.mts`, `montage3d.mts`), qui applique `rot`. Code de Kablix non touché.
2. ✅ `kablix-view.ts` refait : pièces posées par le montage de kompix-core (celui de la vue 3D de Kablix, `rot` compris), facettes d'iso3d pièce par pièce (copie d'iso3d inchangée), tri global des faces ; lacet et élévation (−89° à 89°, 35° par défaut). Curseur « Élévation (°) » et glisser dans la vue (de côté = lacet, vers le haut = par-dessous). Avertissement « pièces tournées » retiré (elles sont posées tournées) ; texte des pièces maillées précisé. Paquet non retouché.
3. ✅ Tests : galet au bout du levier et peint devant (boîtes écran comparées au montage de kompix-core), dessous visible à −40°, glisser et butées, pièce tournée posée tournée. Contre-épreuve sur une copie de l'ancien fichier : galet et élévation échouent. `npm test` : kompix-core 513/513, kompix-editor 386/386 ; typecheck propre.
4. ✅ Banc (vraie souris, CDP) : curseur d'élévation, glisser vers le haut → élévation < 0, glisser de côté → lacet ; contre-épreuve sur l'ancien code : échec (pas de curseur d'élévation). Captures section 16 → image [a10-6b-vue-kablix.webp](docs/img/recette/a10-6b-vue-kablix.webp) (par-dessus 35°, par-dessous −40°).
5. ✅ Recette A10.6b remise à ⬜ (Attendu réécrit), A10.6g ajoutée (explication). Point 2.2.20 ✅. CHANGELOG de Kompix Editor complété (Nouveauté et Correction, « Aperçu Kablix »).
6. ℹ️ Banc : échec PRÉEXISTANT, sans rapport, aussi sur l'ancien code (HEAD) : « châssis : plaque → inspecteur 3 + 3, six flèches, « 6 degrees of freedom » » (inspecteur vide). Une fois aussi « animation : glissière, la bague suit » (instable, passé aux autres passages).
7. ℹ️ Limite du tri par faces : vue par-dessous, une patte coplanaire au dessous du boîtier peut se dessiner en « L ». Sans effet sur le galet.
8. ℹ️ Chaînes neuves : EN dans le code, FR fait. Pas de `.vsix` (mode nuit).

---

# Nuit du 22/12/2026 : consigne Kompix Editor pour A10.6b (lot sans code)

1. ✅ Choix du lot : point 2.2.20, seul 🔧 faisable (2.2.7, 2.2.16 et 3.11 bloqués par des fichiers modifiés chez Frank, non enregistrés) ; aucune saisie neuve dans la recette depuis v2026.11.5.482.
2. ✅ Piste relevée dans le code : la « vue Kablix » de Kompix Editor (`kablix-view.ts`, copie d'iso3d) dessine sans `rot` et à élévation fixe ; la vue 3D de Kablix (three.js, `modele3d.mts`) applique `rot`. D'où galet déplacé et dessous invisible.
3. ✅ Consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : diagnostic, correction de la vue (pas du paquet, que Frank redessine), banc avec contre-épreuve, A10.6b remise à ⬜ par ce lot.
4. ℹ️ Lot sans code : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.

---

# v2026.11.5.482 — « Ouvrir la bibliothèque de composants » ouvre enfin la bibliothèque (recette A10.4 ❌ P1 ; 22/12/2026)

1. ✅ Choix du lot : résultats saisis par Frank le 22/12 (30a3ec7) ; A10.4 ❌ P1 traité d'abord. A10.6b (P8, Kompix Editor), A10.6c à A10.6f relevés : points 2.2.19 à 2.2.22.
2. ✅ Cause des cadres rouges : `led.kompix` posé par Frank dans `globalStorage/electropol-fr.kablix/`, pas dans `kablix_components/`. `revealFileInOS` sur un dossier ouvre son PARENT (dossier sélectionné), sous Windows comme sous macOS et Linux. Douze paquets égarés là (les plus anciens du 24/11), jamais lus.
3. ✅ `src/dossierOs.ts` : `cibleRevelation(dossier)` rend un fichier du dossier (premier `.kompix`, sinon un autre fichier, sinon le dossier), dossier créé s'il manque. `kablix.openComponentsFolder` révèle ce fichier.
4. ✅ Banc `verify:ouvrir-dossier` (4 contrôles, dans `verify:all`) ; contre-épreuve (cible = dossier, ancien comportement) : 3 échecs.
5. ✅ Recette : A10.4 remise à ⬜ ; A10.4c (explication), A10.4d (déplacer les paquets égarés, Claude n'y touche pas : fichiers de Frank), A10.4e (question A/B/C sur les paquets 3D) ; A10.6c expliquée ; A10.6e réécrite (A/B) ; A10.6d et A10.6f notées.
6. ✅ Tests : `typecheck`, `build`, `verify:ouvrir-dossier`, `verify:hygiene`, `verify:kompix` OK ; `verify:all` : 183/190, rouges déjà connus `verify:proprietes` (accordéon du robot), `verify:linter` (ruban Pico, `led-strip-pico.py` modifié chez Frank), `verify:i18n` et `verify:help-bars` (ES/ZH/EN avant publication) ; `analyseur-sans-declenchement`, `analyseur-marqueurs`, `ascenseur` verts rejoués seuls (charge). `verify:recette` 33/46 : page `.html` modifiée hors lot (travail entamé du point 2.2.16), sans rapport.
7. ℹ️ Construction faite avec les fichiers non enregistrés du travail entamé (fin de course 3D), non enregistrés ici. Pas de `.vsix` (nuit).

---

# Nuit du 22/12/2026 (suite) : plus aucun lot faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : les trois points ouverts de la priorité sont bloqués par des fichiers modifiés chez Frank, non enregistrés : 2.2.7 (`bras-servo-aimant.projix`, `_exemples-meca.mjs`), 2.2.16 et point 1 en tête (`Recette mécatronique.html` : bouton Recharger, R.11, R.13), point 11 de la priorité du 15/12 (fin de course en 3D : `systeme.ts`, `capteurs.mts`, `sim.mts`, `vue3d.mts`, bancs, dossier `fin-de-course-3d/`). Recette : aucune saisie neuve depuis v2026.11.5.481. Priorité du 15/12 : tout ✅ sauf le point 11. Parties « Kablix » et « Kompix Editor » : imports finis (`led-strip` dépassé), C6 suspendu par Frank (06/12), le reste attend sa décision (« sur demande de Frank », recette) ou la publication (ES/ZH).
2. ✅ ⏳ périmés levés (recopies déjà faites, vérifiées dans le code) : Suite, points 44 (D6b′, v346), 47 (D7b, v352), 48 (report de `hcsr04`/`hall` dans la spécification), 53 (D8a, v354), 57 (D8c, v355) ; « Servo aligné », point 8 (v444) ; imports, point 9 `led-strip` (spirale calculée en v2026.10.0.113, STEP droit inutilisable).
3. ⏳ **Frank** : [A] enregistrer ou abandonner les fichiers du travail entamé (fin de course 3D, page de recette, `bras-servo-aimant`) pour que la nuit les reprenne / [B] relancer la suite C6 (`npn` / `pnp`) maintenant que `imports/` est fini / [C] dérouler les ⬜ de la recette.
4. ✅ Raison écrite dans `C:/Users/Frank/.claude/nuit/etat/Kablix.2026-12-21.bloque`.
5. ℹ️ Lot sans code : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.

---

# v2026.11.5.481 — Tests NeoPixel renommés `led-neopixel-*` (recette A9.3, réponse « renommer » ; 22/12/2026)

1. ✅ Choix du lot : lecture des résultats saisis par Frank le 22/12 ; point 1 en tête, R.11 (❓ P1) et R.13 (❌ P2) bloqués (point 2.2.16 : `Recette mécatronique.html` laissé non enregistré par la session de nuit coupée par le quota vers 15 h 50, elle visait déjà le numéro 481 ; son lot prendra le suivant) ; 2.2.7 et 3.11 toujours bloqués. Premier faisable : A9.3 (P2).
2. ✅ `git mv` de six tests, aucun schéma régénéré (emplacements de Frank gardés) : `neopixel-pico` (`.py`, `.projix`, jumeau `pico2`), `neopixel-matrix-pico` (idem), `Arduino/neopixel-uno/` et `Arduino/neopixel-matrix-uno/` (dossier, `.ino`, `.projix`) → préfixe `led-`. Dans chaque `.projix`, seul `kablix.json` est réécrit (`codeFile`, `codeFileAbs`) ; `diagram.json` intact.
3. ✅ Renvois mis à jour : noms dans `testkablix/_spec.mjs`, `testkablix/README.md`, clés de `testkablix/_routage.json`, chemins de `scripts/verify-npchain.mjs`, commentaire de `model.mts`. Le type de composant `neopixel-matrix` ne change pas.
4. ✅ Recette : A9.4 ajoutée (ouvrir et lancer les tests renommés) ; jetons convertis (R.7, R.9, R.10, R.12 → ✅ ; R.11 → ❓ P1 ; R.13 → ❌ P2).
5. ✅ Tests : `verify:npchain` (dont les deux `.projix` renommés), `verify:neopixel`, `verify:hygiene` OK ; `testkablix/_verify.mjs` : les `led-neopixel-*` passent, 8 échecs sans rapport et déjà là (`blink-uno`, `led-strip-uno` et `led-strip-pico` modifiés chez Frank, `patte-pico`, jumeaux `aimant-pico2` et `relais-srd-pico2` absents du dépôt). Typecheck et construction OK.
6. ℹ️ Pas d'entrée CHANGELOG : `testkablix/` n'est pas dans l'extension publiée.

---

# v2026.10.0.134 (Kompix Editor) — Barre de LED et châssis 2 roues remis dans leur état d'avant les essais du 21/12 (recette 0.6, réponse [A]) (22/12/2026)

1. ✅ `components/led-bar.kompix` et `components/meca/chassis-2-roues.kompix` réécrits depuis `5e67862^` (= `c7a21ed`, v2026.10.0.129, dernier état d'avant les essais) : barre de LED 2026.12.0 avec le vrai bargraphe (115 Ko), châssis 2026.12.0 (3,7 Ko). Aucun autre fichier des enregistrements « essais » touché (`.model3d.json`, `.stl`, `.dxf`, `.svg`, fixtures de Frank).
2. ✅ Fabrication du châssis rejouée hors dépôt (`build-meca.ts C:/tmp/meca-out`) : paquet identique à l'octet. ℹ️ `convert-led-bar.ts` non relancé : il réécrit `components/source/led-bar/shape.mjs` dans le dépôt ; la v2026.10.0.99 avait déjà vérifié deux fabrications identiques.
3. ✅ `npm test` : kompix-core 513/513, kompix-editor 383/383 (deux passes vertes). ℹ️ Une troisième passe a vu un échec isolé de « slide-pot : volume à l'échelle du dessin… » (1,2 s, vert seul et aux passes suivantes) : intermittent, sans lien avec les deux paquets.
4. ✅ Bibliothèque Kablix de Frank : seules des copies anciennes du châssis (2026.11.0) y sont, aucune barre de LED ; le châssis d'essai et le châssis remis portent tous deux 2026.12.0 → recette 0.7 (⬜) : recopier les deux paquets à la main.
5. ✅ Recette 0.4 (Attendu à jour, phrase « 10 échecs » retirée), 0.6 (« fait en v2026.10.0.134 »), 0.7 ajoutée ; marqueurs de région de la section 0 retirés (0.7 à ⬜). Point 2.2.14 de la priorité du 17/12 → ✅. CHANGELOG de Kompix Editor (Correction, Bibliothèque de composants).

# v2026.11.5.480 — Page de recette ouverte comme fichier : lecture et écriture par le serveur s'il tourne (recette R.7) ; réponse [A] de Frank à 0.6, consigne Kompix Editor (22/12/2026)

1. ✅ Lecture des saisies du 22/12 (`3807a1f`) : R.1 à R.6, R.8 et 0.4 `ok` → ✅ ; R.7 `??` « Permission refusée » → réécrite, ⬜ ; 0.6 `?? A` lue comme le choix [A] → ✅ avec renvoi à la consigne. Section 0 entièrement ✅ : marqueurs de région posés. Aucun ❌ ; aucun jeton de priorité (tout à P5).
2. ✅ Cause de R.7 : « Permission refusée » n'est écrit que par la page ouverte comme FICHIER (`file://`, bouton « Rouvrir » ou glisser-déposer), quand `requestPermission` est refusée ; l'aperçu de VS Code n'a pas de fenêtre d'accord et refuse d'office. Page servie par `http://127.0.0.1:9420/`, ce chemin n'existe pas.
3. ✅ `scripts/recette-serveur.mjs` : sonde `GET /ping` (`{ recette, dossier }`) ; en-têtes CORS (GET, PUT, pré-vol `OPTIONS`, `Access-Control-Allow-Private-Network`) accordés à la seule origine d'une page locale (`null`, ou `file://` quand Chrome est lancé avec `--allow-file-access-from-files`) : un site web n'obtient rien.
4. ✅ `Recette mécatronique.html` : ouverte en `file://` ou servie par un autre serveur, la page interroge `http://127.0.0.1:9420/ping` (`?port=N` pour le banc) ; même dossier → lecture ET écriture par le serveur, sans navigation ni permission (`urlServeur`). Sinon comportement d'avant. Refus d'accès : message qui dit comment lancer le serveur, à la place de « Permission refusée » seul. Sonde sans délai maximal : sous `--virtual-time-budget`, un `AbortSignal.timeout` compté en temps virtuel coupait la sonde (mesuré).
5. ✅ `npm run verify:recette` 46/46 (42 avant) : `/ping` depuis une page locale, pré-vol PUT accordé, aucun en-tête pour `https://exemple.com`, page `file://` lue par le serveur dans Chrome headless (482 zones). Contre-épreuve : ancien `.html` et ancien serveur remis le temps du banc → 42/43, rouge.
6. ✅ Recette : R.7 réécrite (adresse à taper dans « Simple Browser: Show », pas le fichier) et R.13 ajoutée (double-clic sur le `.html`, serveur lancé : chargement et enregistrement sans demande d'accès) ; en-tête de saisie complété.
7. ✅ Recette 0.6, réponse [A] : consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` (remettre `led-bar.kompix` et `meca/chassis-2-roues.kompix` d'après `5e67862^`, fichiers d'essai de Frank gardés, `npm test`, chiffres de 0.4). Point 2.2.14 de la priorité du 17/12 passé à 🔧.
8. ℹ️ Pas d'entrée au CHANGELOG (outil de suivi interne), pas de construction (`src/` intact). Points 2.2.7 et 3.11 toujours bloqués (fichiers modifiés chez Frank, non enregistrés, pas touchés).

---

# v2026.11.5.479 — Recette 0.4 et 0.5 : tests relancés, chiffres à jour ; question 0.6 sur deux paquets Kompix Editor (22/12/2026)

1. ✅ Choix du lot : point 2.13 de la priorité du 17/12, premier 🔧 faisable ; 2.7 et 3.11 toujours bloqués (fichiers modifiés chez Frank, non enregistrés, pas touchés).
2. ✅ Kablix (0.5) : `verify:vue3d` 135 contrôles, `verify:exemples-meca` 91/91 (compilation sautée, arduino-cli absent), `verify:volumes` 48/48, `verify:cinematique` 12/12 (+ 19/19 du solveur), tous verts. Relevé sur l'arbre de travail, qui porte le travail fin de course non enregistré (partie F2 de vue3d). Recette 0.5 passée à ✅ comme demandé, attendu réécrit en « tout vert ».
3. ✅ Kompix Editor (0.4), v2026.10.0.133 : kompix-core 511/513, kompix-editor 375/383. Le défaut `led-strip.kompix` cité n'existe plus. Les 10 échecs viennent des enregistrements « essais » de Frank (5e67862, ca56193, 21/12) : `led-bar.kompix` 115 Ko → 7 Ko, version 2026.11.0 au lieu de 2026.12.0 (3 tests barre de LED) ; `meca/chassis-2-roues.kompix` (2 tests `meca.test.ts`, 5 tests `montage-b17-collisions`). Rien touché dans `kompix_editor`. Recette 0.4 réécrite (⬜), question 0.6 [A] remettre / [B] recaler les tests / [C] un seul ; point 2.14 ⏳.
4. ℹ️ Pas d'entrée au CHANGELOG (outil de suivi interne), pas de construction (`src/` intact).

---

# v2026.11.5.478 — Page de recette : priorité 1 à 10 et gras dans la zone de saisie (recette R.6) ; lignes R du lot v477 écrites (22/12/2026)

1. ✅ Choix du lot : points 2.11 et 2.12 de la priorité du 17/12, même sujet (page de recette), premiers 🔧 faisables ; 2.7 et 3.11 toujours bloqués (fichiers modifiés chez Frank, non enregistrés, pas touchés).
2. ✅ Priorité (R.6) : liste 1 à 10 par ligne (5 par défaut, bleu gras dès qu'elle n'est plus à 5), enregistrée aussitôt. Stockée dans la case Résultat en jeton `P1`…`P10` juste après le statut, rien pour 5 : tableaux inchangés. Noyau (`lireResultat`, `composerCase`) partagé avec le serveur : `npm run recette` écrit la priorité aussi.
3. ✅ Gras (R.6, même réponse) : zone de saisie riche à la place du `<textarea>` ; `**…**` s'affiche en gras, bouton **G** ou Ctrl+B met la sélection en gras ou l'en retire. Bascule calculée sur le texte (pas `execCommand`, abandonné et resté sans effet en headless), sélection gardée. Entrée = `<br>`, collage en texte brut, rien de glissé. Le curseur est rendu à sa place quand la page se redessine.
4. ✅ Recette : R.1 réécrite pour `npm run recette` et remise à ⬜ (« corrigé v477 »), R.5 et R.6 à ⬜, R.7 à R.12 ajoutées ; en-tête (saisie, jeton `Pn`) à jour. Constats de Frank gardés mot pour mot.
5. ✅ `CLAUDE.md` : règle de priorité (jeton `Pn`, ❌ et ❓ traités P1 d'abord, `Pn` gardé au remplacement d'un jeton, retiré à la remise à ⬜).
6. ✅ `npm run verify:recette` 42/42 (32 avant) : lecture et écriture du jeton de priorité (P1 à P10, remise à 5, priorité du fichier gardée) ; liste et bouton G sur chaque ligne ; `**…**` affiché en gras ; dans Chrome : priorité 2 écrite aussitôt, G sur « deux » → `un **deux**`, second G → gras retiré, Entrée → `<br>`. Contre-épreuve sur la page d'avant : 15 échecs.
7. ℹ️ Pas d'entrée au CHANGELOG (outil de suivi interne), pas de construction (`src/` intact).

---

# v2026.11.5.477 — Page de recette : ouverture directe, aussi dans VS Code, et enregistrement sans perte du focus (recette R.1 et R.5 ; 22/12/2026)

1. ✅ Choix du lot : réponse R.1 de Frank, la plus récente et marquée « priorité N°1 ». Points 2.7 et 11 de la priorité toujours bloqués (fichiers modifiés chez Frank, non enregistrés).
2. ✅ Ouverture directe : nouveau serveur local `scripts/recette-serveur.mjs` (`npm run recette`, tâche VS Code « Recette mécatronique ») sur `http://127.0.0.1:9420/`, sans dépendance, n'écoute que la machine. Il sert la page, le `.md` et les images du dépôt (rien hors de la racine). Page servie : le `.md` se charge tout seul (bouton « ↻ Recharger ») et s'écrit par le serveur, qui relit le disque et replace les saisies avec le noyau de la page (même code, extrait entre `#core-debut` et `#core-fin`), fins de ligne CRLF gardées. Dans VS Code : Ctrl+Maj+P → « Simple Browser: Show » → l'adresse. Double-clic sur la page : sélecteur comme avant.
3. ✅ Enregistrement sans perte du focus : au clic ok / nok / ?? et à la sortie d'une zone de texte (« change »), plus jamais une seconde après la frappe ; après écriture la page est repeinte (états, compteurs) sans être reconstruite. Si le fichier a changé ailleurs entre-temps, elle est redessinée en rendant le focus, la sélection et le défilement. Enregistrements mis en file ; une saisie retouchée pendant l'écriture reste à enregistrer.
4. ✅ R.5 ❌ (« 2 fois pour que ça marche ») : « Rouvrir » demandait l'accès après un premier `await` (`queryPermission`), qui faisait perdre l'activation du clic ; `requestPermission` est désormais appelé directement. Non prouvé au banc (sélecteur et permission impossibles en headless) : recette R.5.
5. ✅ Banc `npm run verify:recette` 32/32 (19 avant) : scénario Chrome avec poignée de fichier factice (clic ok écrit aussitôt ; frappe puis 1,5 s : focus et texte gardés ; sortie de la zone avec le fichier modifié ailleurs : écrit, focus rendu à la ligne suivante) ; serveur (GET page et fichier tel quel, PUT d'une seule ligne, CRLF, ligne disparue signalée, images, rien hors du dépôt, page servie chargée sans sélecteur dans Chrome). Contre-épreuve sur la page d'avant (`RECETTE_HTML=<ancienne page>`) : 3 échecs (clic non écrit, focus perdu après la frappe, focus non rendu).
6. ✅ `CLAUDE.md` (piste mécatronique) : ouverture par `npm run recette` et règle d'enregistrement.
7. ⏳ Lignes de la recette non écrites (fichier en cours de saisie par Frank au départ) : point 2.11 de la priorité.
8. ℹ️ Pas d'entrée au CHANGELOG (outil de suivi interne), pas de construction (`src/` intact).

---

# v2026.10.0.133 (Kompix Editor) — Compensation du trait de coupe laser (recette B3.7 ; nuit du 22/12/2026)

1. ✅ Export laser (`packages/kompix-editor/src/fabrication-commands.ts`) : après le choix de la pièce, boîte « Largeur du trait de coupe du laser (mm) », virgule ou point, 0 à 2 mm (message clair si négatif ou trop grand), Échap = export annulé, 0 = cote exacte.
2. ✅ Réglage `kompixEditor.laserKerf` (nombre, défaut 0,1, 0 à 2) : la boîte propose la dernière valeur, retenue dans les réglages utilisateur. Descriptions EN (`package.nls.json`) et FR (`package.nls.fr.json`), textes de la boîte en FR dans `l10n/bundle.l10n.fr.json`.
3. ✅ `packages/kompix-core/src/fabrication.ts` : option `kerf` de `pieceSvg`, `pieceDxf`, `piecesSheet` ; `offsetRing` décale le contour extérieur de +kerf/2 et chaque trou de −kerf/2. Cercle facetté (12 sommets et plus, même rayon à 0,1 %) : rayon ± kerf/2, mêmes facettes. Autre polygone : côtés décalés, angles en onglet, abattus au-delà d'un rapport 4 (comme `stroke-miterlimit`). Trou plus petit que le trait : retiré. Planche : écart entre traits = écart + kerf (il reste 2 mm de matière).
4. ✅ Trait dessiné inchangé (rouge `#ff0000`, 0,1 mm, sans remplissage). Trace en tête : `<!-- kerf 0.1 mm -->` (SVG), code `999` (DXF) ; sans option `kerf`, fichier identique à avant.
5. ✅ Tests `packages/kompix-core/test/fabrication.test.ts` : carré 100 × 100 + trou Ø 10, kerf 0,2 → 100,2 × 100,2 et Ø 9,8 ; kerf 0 identique ; onglet, pointe abattue, trou disparu ; planche sans chevauchement ; châssis 2 roues avec 0,1. Contre-épreuve : 4 tests en échec sur l'ancien `fabrication.ts`. `npm test` : seuls échecs = les 10 déjà présents avant le lot (châssis 2 roues, barre de LED, B1.7 ; vérifié sur l'état d'avant).
6. ✅ Recette B3.7 réécrite (renvoi à B3.8, ⬜, question LightBurn gardée), B3.8 à B3.11 ajoutées.
7. ⏳ Textes EN de la boîte déjà dans le code ; autres langues avant publication.

---

# v2026.11.5.476 — Lecture des résultats de la recette : B3 et B4 réécrites, trait de coupe laser confié à Kompix Editor (nuit du 22/12/2026)

1. ✅ Choix du lot : les ❓ du 21/12 (commit `4308bb9`) restés sans suite — B3.4, B3.5, B3.7, B4.2, et la demande de B4.5 (« refait moi une recette pour B4.2 à 4.5 »). Points 11 de la priorité du 15/12 et 2.2.7 de celle du 17/12 toujours ⏳ (fichiers modifiés avant le lot).
2. ✅ Recette B3.4 : chemin complet du châssis, plaque seule puis ensemble entier ; constat de Frank gardé (araignée faite).
3. ✅ Recette B3.5 : il n'y a pas de `.scad` d'essai, n'importe lequel convient (`C:\- VS Code\3D paramétrique\Ratelier fil.scad`). OpenSCAD est installé chez Frank (`C:\Program Files\OpenSCAD (Nightly)`) et `findOpenscad` (`kompix-editor/src/scad.ts`) cherche ce dossier même si `KOMPIX_OPENSCAD` est faux : l'étape fait renommer le dossier le temps de l'essai.
4. ✅ Recette B3.7 : « point 40 » expliqué (partie Kablix, convention de trait) ; reste une question à Frank (son logiciel de découpe reconnaît-il le trait rouge de 0,1 mm ?).
5. ✅ Décision de Frank dans B3.7 : « demander la largeur du trait de coupe, 0,1 mm par défaut ». Elle débloque le point 8 du journal v2026.10.0.125 (compensation du trait). Lot **Kompix Editor** : consigne déposée dans `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` (boîte de saisie à l'export laser, réglage retenu, contour décalé vers l'extérieur et trous vers l'intérieur de la moitié du trait, trait dessiné inchangé, tests, recette B3.8).
6. ✅ Recette B4.2 à B4.5 refaites en une suite ordonnée : mise de côté du cache d'OpenCascade (`%APPDATA%\Code\User\globalStorage\electropol-fr.kompix-editor\occt\0.0.23` renommé en `0.0.23-copie`), téléchargement, refus, réseau coupé, puis remise en état. Constats de Frank gardés mot pour mot, résultats remis à ⬜.
7. ✅ Jetons bruts de la page de saisie convertis (21 cases : `ok` → ✅, `??` → ❓) ; A10.3a passée à ✅ (réglée par A10.3c, ✅ de Frank) ; sections A3 et A4 entièrement ✅ entourées de leurs marqueurs de région. `verify:recette` 19/19.
8. ℹ️ Lot sans code : ni construction, ni CHANGELOG (rien de visible pour l'utilisateur), ni `.vsix`.

---

# v2026.11.5.475 — Butées des liaisons relues dans le document système (priorité du 15/12, point 13 ; nuit du 22/12/2026)

1. ✅ Choix du lot : point 13 de la priorité du 15/12. Le point 11 (fin de course 3D) et le point 2.2.7 de la priorité du 17/12 (A5.1/A5.5) touchent des fichiers modifiés avant le lot : écartés, toujours ⏳.
2. ✅ `src/webview/mecanique/assemblage3d.mts` : chaque liaison porte `params` = `{ min, max }` quand elle a des butées, plus `zero` = valeur de la pose actuelle (`angle` pour un pivot ou pivot glissant, course de la glissière par `linkPosition`), même règle qu'`assemblySystem` de kompix-core. Liaison sans butée : pas de `params`.
3. ✅ Copies de `linkFrameWorld` et `linkPosition` (kompix-core v2026.10.0.132, `constraints.ts`) ajoutées au bloc des copies ; l'étage A de `verify:assemblage-systeme` les compare à l'original.
4. ✅ Banc `verify:assemblage-systeme`, étage B2 (+11 contrôles, 39/39) : params d'un pivot 0..90 posé à 30° et d'une glissière 0..40 posée à 12,5 mm, relus par `lireSysteme` ; solveur : pivot demandé à 120° saturé à 90, glissière demandée à 55 mm arrêtée à 40 (pièce à x = 140), pivot sans butée libre. Contre-épreuve sur l'ancien code : 7 échecs.
5. ℹ️ Constat : `systemeDeLAssemblage` n'a encore aucun appelant dans Kablix (ni `systemFromAssembly` dans Kompix Editor) : aucun chemin ne mène aujourd'hui un `.model3d.json` à la vue 3D de Kablix (la chaîne B5 passe par l'import STEP). Le test « dans la vue 3D » demandé par le point 13 est donc fait sur le solveur de la vue (`solve`, `cinematique.mts`) ; les butées serviront dès que la conversion sera branchée. `verify-vue3d.mjs` modifié avant le lot : non touché.
6. ✅ Typecheck, construction, `verify:assemblage-systeme`, `verify:cinematique`, `verify:systeme`, `verify:volumes` verts. Pas de `.vsix` (nuit).
7. ✅ Recette : B6.1 (tests automatiques seulement), note de K19.9 mise à jour.
8. ℹ️ Pas d'entrée au CHANGELOG : rien de visible pour l'utilisateur tant que la conversion n'est pas branchée.

---

# v2026.11.5.474 — Halos non coupés au bord du composant (recette A10.3a ; nuit du 22/12/2026)

1. ✅ Choix du lot : A10.3a ❓, saisie la plus récente de Frank faisable. Le point 11 de la priorité du 15/12 (fin de course 3D) et A5.1/A5.5 touchent des fichiers modifiés avant le lot : écartés (⏳ notés à leur place).
2. ✅ Cause : le navigateur coupe tout `<svg>` à son cadre (`overflow: hidden` par défaut), y compris le `<svg>` du dessin importé, IMBRIQUÉ dans celui du gabarit. Un attribut `overflow="visible"` sur le seul svg du gabarit ne suffisait pas (essayé, retiré).
3. ✅ `HALO_DEBORDE` (`svg { overflow: visible; }`) dans `utils/halo-pixels.mts`, posé en style des 8 éléments à halo : LED, LED RVB, NeoPixel, matrice, anneau, ruban, 7 segments, bargraphe. Taille des composants inchangée.
4. ✅ Banc `verify:halo-pixels` étendu (+17 contrôles) : tous les `<svg>` des 8 éléments en `overflow: visible`, halo d'une LED du bord de l'anneau hors du cadre, et, éteint, aucun dessin visible hors cadre (lueurs à opacité 0 écartées). Contre-épreuve sur l'ancien code : 8 échecs.
5. ✅ Planche `docs/img/halos-pixels/apres.webp` refaite (`_capture-halo-pixels.mjs`) : halos de l'anneau et de la LED RVB débordent sans coupure.
6. ✅ Typecheck, construction, `verify:led`, `verify:ledring`, `verify:ledstrip`, `verify:components`, `verify:diagram`, `verify:halo-pixels` verts. Pas de `.vsix` (nuit).
7. ✅ Recette A10.3c ; CHANGELOG : Correction, LED.
8. ⏳ A5.1 ❓ et A5.5 ❓ relevés (priorité du 17/12, point 2.2.7) : fichiers de l'exemple modifiés chez Frank, non traités.

---

# v2026.11.5.473 — Page de saisie de la recette (point neuf de Frank du 22/12 en tête du fichier ; nuit du 22/12/2026)

1. ✅ Choix du lot : le point sans symbole en tête de fichier, le plus récent de Frank (format de la recette).
2. ✅ Choix du format : le `.md` reste la source (règles de `CLAUDE.md`, outils et `git diff` inchangés) ; nouvelle page `Recette mécatronique.html` à la racine, autonome, ouverte par double-clic (Edge, Chrome). Elle lit le `.md` (sélecteur de fichier, poignée gardée dans IndexedDB pour « Rouvrir »), affiche chaque titre en section repliable à flèche, chaque tableau en lignes alternées avec bord gauche coloré par état, et remplace la case Résultat par trois boutons ✅ ok / ❌ nok / ❓ ?? et une zone de texte libre. Compteurs par section et en tête, « Tout replier », « Tout déplier », « À revoir seulement », « masquer les ✅ ». Thème clair et sombre.
3. ✅ Repli automatique : sections sans ⬜/❌/❓ repliées (dont les régions ✅), les autres dépliées ; « quand tu bosses, tu replies ce qui est fini » est donc fait par la page à chaque ouverture, plus les marqueurs `#region` toujours tenus dans le `.md`.
4. ✅ Écriture sûre : enregistrement automatique une seconde après la saisie (ou `Ctrl+S`) ; le fichier est RELU sur le disque, chaque saisie replacée par titre de section + numéro (+ rang si doublon), seule la case Résultat de la ligne est réécrite (largeur gardée si le texte tient) ; une ligne disparue entre-temps est signalée et non écrite. Jeton écrit : `ok` / `nok` / `??` / `NN` quand l'état change (lu par Claude comme d'habitude), jeton d'origine gardé sinon ; `|` → `\|`, saut de ligne → `<br>`. Firefox : téléchargement.
5. ✅ Banc `npm run verify:recette` (19/19) : noyau extrait de la page et joué sous node sur la vraie recette (469 lignes, clés uniques, relecture à l'identique, une seule ligne changée, échappements, fichier décalé, ligne disparue, jeton gardé) + rendu Chrome headless (61 sections, 469 zones et boutons, 12 sections traitées repliées, 45 sections à revoir dépliées). Pas de contre-épreuve au `git stash` : page neuve, rien d'avant à comparer.
6. ✅ `Recette mécatronique.md` : mode d'emploi en tête, section R (R.1 à R.6, dont la question R.6 sur le format). `CLAUDE.md` : règle de la page (numéros uniques par section, colonne « Résultat »). `.vscodeignore` : `Recette*.html` hors paquet.
7. ℹ️ Pas d'entrée au CHANGELOG : outil de suivi interne, rien ne change pour l'utilisateur de Kablix. Pas de construction (`src/` intact).
8. ⏳ Dans VS Code même : pas d'édition (l'aperçu Markdown n'a pas de cases cliquables, le navigateur intégré ne peut pas écrire le fichier) ; la page s'ouvre hors de VS Code. À revoir selon la réponse R.6.

---

# v2026.10.0.132 (Kompix Editor) — Fin de course en 3D, paquet sommaire (priorité du 15/12, point 10)

1. ✅ Paquet `C:/- VS Code/Extensions/Kablix/kompix_editor/components/meca/fin-de-course.kompix`, rangé avec les pièces de mécatronique (`aimant`, `hall`, `hcsr04`) et fabriqué par `packages/kompix-core/scripts/build-meca.ts` (jamais à la main) ; version `2026.12.0`, Béta (`experimental: true` dès la création).
2. ✅ Même composant que celui de Kablix : type `fin-de-course`, `kind` `pushbutton` et `pinRoles` du catalogue, pattes `1` (20, 40) et `2` (40, 40) et dessin 2D capturés dans Kablix (`tools/capture-kablix.mjs fin-de-course`, ajouté à `kablix-capture.json`), propriété `contact` `no` / `nc` (FR « NO (normalement ouvert) » / « NF (normalement fermé) »). Aucune simulation dans le paquet : le composant intégré de Kablix fait le contact.
3. ✅ Volume sommaire (mm, X depuis le milieu du dessin, dessous du boîtier à Z = 0) : boîtier noir 20 × 6,4 × 10 percé de deux trous Ø 2,3 traversants, poussoir rouge, levier gris (pièce `levier`) articulé à gauche et incliné vers la droite, galet Ø 4,8 (`levier-galet`), pattes 1 et 2 en décor aux pastilles (x = ∓2,54). Axes nommés : `levier` (articulation, selon Y) pour le lot 3, `fixation-1`, `fixation-2`.
4. ✅ Tests : `packages/kompix-editor/test/fin-de-course.test.ts` (3 : type, pattes, propriété, Béta, levier, pattes aux pastilles, chargement dans l'éditeur) ; banc section 16 : 6 pièces affichées + capture. `npm test` : seuls échecs = les 10 déjà présents avant le lot (châssis 2 roues, barre de LED, B1.7 ; contre-épreuve faite sur l'état d'avant). Banc : 1 échec hors lot (animation de la glissière, minutage). Les autres paquets méca refabriqués sont identiques octet pour octet, sauf `chassis-2-roues` (différait déjà : non recopié).
5. ✅ Doc `docs/bibliotheque.md` (ligne du tableau), CHANGELOG (Bibliothèque mécanique).
6. ✅ Recette A10.6 à A10.6f, image [a10-6-fin-de-course-3d.webp](docs/img/recette/a10-6-fin-de-course-3d.webp) (capture du banc).
7. ℹ️ Choix faits sans Frank, en question dans la recette : boîtier de 20 mm plus long que le dessin 2D (A10.6d) ; pose automatique dans la vue 3D d'un projet sans montage (A10.6e).
8. ℹ️ Le banc a réécrit `kompix_editor/docs/img/navcube-freecad.png` en passant : laissé hors de l'enregistrement, à examiner.
9. ⏳ Lot 3 (point 11) : une pièce qui touche le levier actionne le contact, côté Kablix.

---

# v2026.11.5.472 — Fin de course en 2D, lot 1 (priorité du 15/12, point 9 ; nuit du 22/12/2026)

1. ✅ Choix du lot : premier 🔧 de la priorité du 15/12 (points 5 à 7 faits) ; rien de neuf rempli par Frank dans la recette depuis la v.471.
2. ✅ Dessin 2D sommaire `src/webview/composants/externe/fin-de-course.svg` (60 × 50) : boîtier noir, poussoir rouge, levier à galet, pattes `1` et `2` sur la grille en (20, 40) et (40, 40), marquage NO/NF sur le boîtier. Deux poses du levier : repos et actionné (levier abaissé, galet jaune). `Composants2D.svg` non touché.
3. ✅ Élément `src/webview/composants/fin-de-course-element.mts` (`kablix-fin-de-course`) : propriété `contact` (`no` / `nc`), gestes copiés du bouton 6 mm (clic maintenu, Ctrl+clic = maintenu actionné même souris partie, Espace).
4. ✅ Catalogue : sorte `pushbutton`, `pinRoles` (rôles `1.l`/`1.r`/`2.l`/`2.r` ramenés sur les pattes `1`/`2`), propriété Contact en liste. Modèle : union de la netlist par `rolePin()`, nouvelle fonction `contactNF()`, `manualContacts()` ponte les pattes quand « actionné ≠ NF ». `sim.mts` : niveau de la broche inversé pour un NF (repos = contact fermé).
5. ✅ Tests `testkablix` : `fin-de-course-uno` (NO, D2 en pull-up, LED D13), `fin-de-course-pico` (NF, GP14 en pull-up, LED GP25) et son jumeau `fin-de-course-pico2`, générés par `_generate.mjs` pour ces seuls noms ; ligne dans `testkablix/README.md`.
6. ✅ Fiche d'aide `docs/fr/composants/fin-de-course.md` et image `docs/img/composants/fin-de-course.webp` par `_capture-part.mjs` (entrée ajoutée) ; ligne dans `docs/fr/USAGE.md`.
7. ✅ Traductions FR (table de `i18n.mts`) : Fin de course, Contact, NO / NF. Au passage, clé `Magnet` mise entre guillemets (`verify:i18n` ne la voyait pas).
8. ✅ Bancs : `verify:capacitor` +4 contrôles (ponts et liaison broche, NO et NF), `verify:button-latch` étendu au fin de course (16 contrôles, 49 au total), `verify:diagram` adapté au nouveau calcul du niveau. Typecheck, construction, `verify:components`, `verify:docs` OK ; `testkablix/_verify.mjs` : contrôles fin-de-course verts, 8 échecs antérieurs (blink-uno, led-strip ×4, patte-pico, aimant-pico2, relais-srd-pico2 absents). `verify:all` (1302 s) : 179/189 ; rouges déjà connus `verify:proprietes`, `verify:linter`, `verify:i18n` (ES/ZH), `verify:help-bars`, `verify:ascenseur`, `verify:picow-led` ; `verify:sonde-fil`, `verify:picoupload`, `verify:analyseur-regle` et `verify:rfid:e2e` rouges dans la suite parallèle, verts relancés seuls (machine chargée). Premier passage coupé à 10 min.
9. ⏳ Pas de contrôle à vraie souris (`verify:souris`) : le geste est celui du bouton 6 mm, aucun poussoir n'y est couvert aujourd'hui.
10. ⏳ Pas de pastille Béta dans la palette : le drapeau n'existe que pour les paquets de bibliothèque (comme l'aimant) ; Béta écrit dans la fiche, le CHANGELOG et le commentaire du catalogue. Validation par Frank : recette A10.5e.
11. ⏳ Pas de vue interne (aucun schéma interne demandé).
12. ⏳ Fiche EN, chaînes ES/ZH : avant publication.
13. ✅ Consigne du point 10 (paquet 3D, Kompix Editor) déposée : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md`.
14. ✅ Recette A10.5 à A10.5e.

---

# v2026.11.5.471 — Halos LED RVB, NeoPixel, matrice, anneau, ruban, lot 3 (priorité du 15/12, point 7 ; nuit du 22/12/2026)

1. ✅ Choix du lot : premier 🔧 de la priorité du 15/12 (points 5 et 6 faits) ; rien de neuf rempli par Frank dans la recette depuis la v.470.
2. ✅ Utilitaire commun `src/webview/composants/utils/halo-pixels.mts` : `DegradesPixels` (un dégradé par pixel, arrêts en `currentColor`, couleur posée par `style.color`), `HalosPixels` (cercle `kx-halo` sous le pixel, même `transform`, rayon et opacité réécrits au changement de palier 1/32, masqué à 0), profils calculés sur les flous d'avant (`PROFIL_NEOPIXEL`, `PROFIL_CARRE_5`, `PROFIL_CARRE_8`, `rayonCarre`).
3. ✅ LED RVB : filtres `ledFilter*` de `externe/rgb-led.svg` remplacés par `rgRgbR/G/B`, `rgRgbLueur` (couleur posée par l'élément) et `rgRgbCouronne`, zones de filtre d'avant prises en compte (puces rognées).
4. ✅ NeoPixel : filtres `light1/light2` de `externe/neopixel.svg` remplacés par `rgNeoR/G/B` et `rgNeoLueur` ; l'élément recalcule la taille et le pic des spots à la place de l'écart du flou (σ = max(0,1 ; luminosité), zone rognée à 0,54).
5. ✅ Anneau et ruban : plus de `drop-shadow` CSS, halo `kx-halo` en dégradé de la teinte pure sous chaque pixel. Mesure : Chrome prend la longueur d'un `drop-shadow` comme écart du flou (pas sa moitié) ; premier essai calé sur la moitié = halo du ruban presque invisible, corrigé.
6. ✅ Matrice : elle n'avait aucun flou (filtre `blurLight` jamais appliqué, retiré de `externe/neopixel-matrix.svg`), la recette A10.3 le disait à tort ; sa lueur pleine (disque r 2,2) devient un dégradé r 3,7 propre à chaque pixel.
7. ✅ Planches `docs/img/halos-pixels/avant.webp` et `apres.webp` par le nouveau `scripts/_capture-halo-pixels.mjs` (18 LED RVB, 18 NeoPixel, matrice 8×8, anneau 16, ruban 18 ; 6 teintes × 3 luminosités ; fonds sombre et clair). Suite écrite dans `docs/etude-halos-led.md`.
8. ✅ Banc neuf `verify:halo-pixels` (11 contrôles, dans `verify:all`) ; `verify-ledring.mjs` et `verify-ledstrip.mjs` réécrits pour le dégradé (plus de `drop-shadow`). Contre-épreuve sur l'ancien code des 8 fichiers : 9 échecs au banc neuf, 9 à l'anneau, 1 au ruban. Typecheck et construction OK. `verify:all` : 182/189 ; rouges déjà connus `verify:proprietes`, `verify:linter`, `verify:i18n`, `verify:help-bars` ; `verify:picow-led`, `verify:ascenseur` et `verify:vue3d` rouges dans la suite parallèle, verts relancés seuls (machine chargée). Premier passage coupé à 10 min (tâche de fond) : 131 bancs « code 3221225794 » (processus non démarré), sans rapport avec le lot.
9. ✅ Recette A10.3 corrigée (matrice), A10.3a (planches) et A10.3b (essai sur les 5 projets `testkablix` Pico).

---

# v2026.11.5.470 — Halos du bargraphe et de l'afficheur 7 segments, lot 2 (priorité du 15/12, point 6 ; nuit du 22/12/2026)

1. ✅ Choix du lot : premier 🔧 de la priorité du 15/12 (point 5 fait en v.469) ; rien de neuf rempli par Frank dans la recette depuis la v.469.
2. ✅ Utilitaire commun `src/webview/composants/utils/halo-segments.mts` (`HalosSegments`) : au premier allumage d'un segment, un `rect.kx-halo` posé sur lui dans son groupe (même inclinaison), débordant de 0,8 × son petit côté, rempli par un dégradé radial en unités de boîte (ellipse). Un dégradé par couleur, créé dans un `<defs>` ajouté au `<svg>` ; seule l'opacité suit le niveau, réécrite au changement de palier 1/32. Boîte lue dans les attributs (`rect`, `polygon`, `circle`, `ellipse`), sans mise en page. Aucun flou.
3. ✅ `7segment-element.mts` : halo sur les 7 segments, le point décimal et les deux-points d'horloge ; halos du DP masqués en mode horloge ; halos recréés au changement du nombre de chiffres (nouveau dessin).
4. ✅ `led-bar-graph-element.mts` : barres relevées une fois (sinon `#g53 rect` compterait les halos), halos posés dans le groupe parent de `#g53` (même repère), couleur de la palette (GYR, BCYR) ou couleur unique.
5. ✅ Planches avant / après : `docs/img/halos-segments/avant.webp` et `apres.webp`, par le nouveau `scripts/_capture-halo-segments.mjs` (1, 2 et 4 chiffres, 5 couleurs, 3 luminosités ; 3 bargraphes ; fonds sombre et clair). « Avant » tiré en remettant temporairement les deux éléments de HEAD. Suite écrite dans `docs/etude-halos-led.md`.
6. ✅ `verify-led.mjs` : 2 contrôles neufs (7 segments : 2 halos, opacité 1 et 0,4, dégradé rouge, aucun filtre ; barre : halo masqué quand la barre s'éteint, toujours 10 barres). Contre-épreuve sur l'ancien code des deux éléments : ces 2 contrôles échouent. Typecheck et construction OK. `verify:all` : 183/188 ; rouges déjà connus `verify:proprietes` (accordéon du robot), `verify:linter` (ruban Pico), `verify:i18n` et `verify:help-bars` (ES/ZH/EN avant publication), `verify:realtime` (⏳ v.468, ne charge pas ces éléments).
7. ✅ Recette A10.2 réécrite (vraies étapes sur `7seg-pico`, `7seg-pico-grove`, `led-bar-pico`) et A10.2a (planches).

---

# v2026.11.5.469 — Halos des LED en dégradé, lot 1 (priorité du 15/12, point 5 ; nuit du 22/12/2026)

1. ✅ Choix du lot : premier 🔧 de la priorité du 15/12 (points 12 et 4 faits) ; rien de neuf rempli par Frank dans la recette depuis la v.468.
2. ✅ `externe/led.svg` : les deux filtres `feGaussianBlur` remplacés par trois `radialGradient` (`#rg28`, `#rg29`, `#rg30`). Arrêts = profil calculé d'un disque flouté (disque r=13 écart 4 → dégradé r=25 ; r=3 écart 2 → r=9 ; r=4,5 écart 2 → r=10,5), donc même aspect. `led-element.mts` : couleur de la lueur posée sur les arrêts de `#rg28`, seulement quand elle change ; la luminosité ne touche que l'opacité des cercles.
3. ✅ `lumPalier` (`model.mts`) : luminosité arrondie au 1/32, au moins 1/32 si allumée ; appliquée aux trois poses de `sim.mts` (LED normale, LED sur générateur BF, voie PCA9685 → LED).
4. ✅ Planches avant / après : `docs/img/halos-led/avant.webp` et `apres.webp`, par le nouveau `scripts/_capture-halo-led.mjs` (vrai élément, 6 couleurs × 6 luminosités, fonds sombre et clair). Identiques à l'œil. PNG intermédiaires rangés dans `node_modules/.cache-bench/capture-halo/` (hors dépôt).
5. ✅ Mesure (`bench-halos-led.mjs`, rendu logiciel, Worker) : 300 LED tout-ou-rien 29 → 51 img/s, PWM 17 → 44 ; 60 LED inchangé (60). Écrite dans `docs/etude-halos-led.md` (section « Suite donnée »). En-tête du banc mis à jour : la variante « radial » est désormais à ignorer.
6. ✅ `verify-led.mjs` : 5 contrôles `lumPalier` + « halo sans flou SVG, lueur dans les arrêts ». Contre-épreuve : l'ancien dessin a 2 filtres et 3 attributs `filter`, le contrôle `haloFiltres === 0` tombe dessus. `verify-pwmled.mjs` : le contrôle textuel de `sim.mts` accepte `lumPalier(duty * lum)`. Typecheck et construction OK. `verify:all` : 177/188 ; rouges connus `verify:proprietes`, `verify:linter`, `verify:i18n`, `verify:help-bars` ; `analyseur-onewire-glisse`, `analyseur-sans-declenchement`, `clipboard`, `vue3d`, `ascenseur`, `rfid:e2e` verts rejoués seuls (charge du lancement parallèle) ; `pwmled` vert après adaptation.
7. ℹ️ Risque : réextraire `led` depuis la planche Inkscape réécrirait `externe/led.svg` avec les flous. Le dessin de la LED n'est pas dans `Composants2D.svg` aujourd'hui.
8. ✅ Recette A10.1, A10.1a, A10.1b.

---

# v2026.11.5.468 — Relais SRD simulable (priorité du 15/12, point 4 ; nuit du 21/12/2026)

1. ✅ Choix du lot : point 4 de la priorité du 15/12, à son rang (le point 12 est fait).
2. ✅ `manifest.sim` lu : `kompixLibrary.ts` (KompixManifest, CustomPartData, unpack et réenregistrement), `catalog.mts` (`CustomSim`, `def.custom.sim`), `scripts/_lire-kompix.mjs`. `model.mts` : `coilWatts(part)` et `pullInRatio(part)`, repli sur 0,2 W et 0,8 sans paquet ; `coilOhms` et `relayStates` les utilisent. SRD à 5 V : 69,4 Ω, collage à 3,75 V.
3. ✅ Champ `com` du paquet lu par `relayPins` (repli sur `rolePin(t, 'Com')`) : un seul commun, vérifié par les tests.
4. ✅ Paramètre à `choices` (tension 3/5/6/9/12/24 V du SRD) : liste déroulante dans l'inspecteur. Défaut corrigé au passage : l'attribut `voltage` du manifeste masquait le paramètre `prm_voltage` (`numAttr` lit `voltage` d'abord) ; les attributs qui portent le nom d'un paramètre ne sont plus recopiés.
5. ✅ Tests `relais-srd-uno` et `relais-srd-pico` (`_spec.mjs` + `_generate.mjs`, ligne dans `testkablix/README.md`). `_lire-kompix.mjs` accepte `editor:<type>` = paquet de Kompix Editor (`Kablix/kompix_editor/components/`). Montage : Rl1 SRD commandé par PN2222A (Uno) ou sur l'alim 5 V (Pico), LED sur NO ; SRD sous 3,9 V colle, OMRON sous 3,9 V et SRD sous 3,6 V « faibles ».
6. ✅ `_verify.mjs relais-srd-uno relais-srd-pico relais-uno relais-pico` : 319 contrôles OK. Contre-épreuve avec l'ancien `model.mts` : 4 échecs (Rl2 « weak », 31,2 mA au lieu de 56 mA). Typecheck et construction OK. `verify:all` : 183/188 ; rouges connus `verify:proprietes` (accordéon du robot), `verify:linter` (ruban Pico), `verify:i18n` et `verify:help-bars` (ES/ZH/EN avant publication) ; `verify:realtime` rouge, aussi rejoué seul (0,76 à 0,78× pour un seuil de 0,8), mais il ne charge que `avr.mts`, que ce lot ne touche pas : ⏳ à examiner dans un lot à part.
7. ℹ️ Fiche `docs/fr/composants/relais-srd.md` non faite : le SRD n'entre pas au catalogue natif, c'est un paquet `.kompix` qui porte sa propre aide FR (`help/fr.md`).
8. ⏳ Dessin 2D du SRD : « 5VDC » reste écrit quelle que soit la tension choisie dans Kablix (inscription faite par Kompix Editor). À voir avec la recette K21.3.
9. ⏳ Test `relais-srd-pico2` non fait (le SRD reste un paquet Béta).
10. ⏳ Libellés EN/ES/ZH éventuels : aucun texte neuf côté Kablix, rien à traduire pour l'instant.
11. ✅ Recette A11.

---

# v2026.11.5.467 — Radar A8.2 : cause trouvée (servo ancien dans la bibliothèque), défaut « paquet ancien » dans la vue 3D (priorité du 17/12, point 2.2.1 ; nuit du 21/12/2026)

1. ✅ Captures de la VRAIE vue 3D (`_capture-vue3d.mjs`, servo 2026.12.0 de Kompix Editor) à 0°, 90° et 180° sur le `.projix` enregistré par Frank : le capteur vise la boîte, puis le mur, puis le côté vide. Le démonstrateur et `verify:exemples-meca` étaient justes ; déplacer le mur n'aurait rien changé.
2. ✅ Cause : la bibliothèque de Frank (`globalStorage/electropol-fr.kablix/kablix_components/`) porte le servo **2026.11.0** du 29/11, axe `horn` sans `inverse`. Le palonnier y tourne dans l'autre sens : −X → −Y (vers la caméra) → +X, jamais +Y. Même cause pour le constat du 11/12 (« le capteur regarde la caméra ») : v457 a retourné le montage pour rien. Relevé : servo, hcsr04, hall, roue, chassis-2-roues, engrenage en 2026.11.0 dans la bibliothèque (2026.12.x dans Kompix Editor), roulement absent.
3. ✅ `system.json` : `source.version` facultatif sur une pièce `kompix` = version minimale du paquet (`src/systeme.ts`, texte non calver ignoré). `volumeDePaquet` lit la version du `manifest.json` (`VolumePaquet.version`). `problemesVolumes` ajoute `paquet-ancien` (pièce montée quand même) ; `comparerVersions` exporté de `volumes.mts`. Texte de la bulle EN + FR (`i18n.mts`).
4. ✅ `_exemples-meca.mjs` : servo des démonstrateurs = `{ kind: 'kompix', type: 'servo', version: '2026.12.0' }`. `radar-ultrason` et `bras-servo-aimant` régénérés (feuilles de Frank gardées, 3D seule réécrite).
5. ✅ Bancs : `verify-volumes` 48/48 (comparaison calver, lecture de `version`, cinq cas ancien / égal / récent / sans version), `verify:exemples-meca` 79/79 (servo 2026.11.0 simulé → défaut `paquet-ancien` sur les deux projets), `verify:vue3d` 123 OK, typecheck et construction OK. `verify:i18n` : seuls ES/ZH et « Magnet » manquent (avant publication).
6. ✅ Recette A8.2 réécrite (recopier les paquets méca d'abord, cause expliquée, constat de Frank gardé), remise à ⬜.
7. ⏳ Bibliothèque de Frank : la recopie des paquets est un geste de Frank (recette A8.2), pas fait d'ici.

---

# v2026.11.5.466 — Démonstrateurs : la feuille de Frank gardée, seule la 3D réécrite (priorité du 15/12, point 12 ; nuit du 21/12/2026)

1. ✅ Choix du lot : A8.2 (priorité 2.2.1) attendait ce point 12 ; il passe en premier (« avant le point 4 »).
2. ✅ `scripts/_projix-demonstrateur.mjs` (neuf), commun aux deux générateurs : `.projix` existant → toutes ses entrées reprises telles quelles (`kablix.json`, `diagram.json`, composants embarqués), `system.json` et `system/` retirés puis réécrits ; programme `.ino` existant gardé. Projet absent ou option `--complet` → fabrication complète, comme avant.
3. ✅ `_exemples-meca.mjs` et `_exemple-step.mjs` passent par lui (`--complet` ajouté). `_exemple-step.mjs` essayé sur une copie de `robot-step` : feuille et programme identiques, 5 pièces.
4. ✅ `bras-servo-aimant.projix` régénéré (fichier non modifié au départ) : 3 pièces au lieu de 2, aimant à (0, 13, 30,7) sur le bras au lieu de (−13, 0), pièce `hall:Capt1` ajoutée ; feuille du 04/12 gardée. Image A5.1 non refaite : elle venait déjà du générateur (v444), 3D identique.
5. ✅ `verify:exemples-meca` : (a) `codeFile` résolu comme `restoreCodeFile` (dossier du projet + référence, puis nom seul), accepté seulement s'il donne `<nom>/<nom>.ino` — les préfixes `radar-ultrason/…`, `robot-step/…`, `bras-servo-aimant/…` viennent d'un enregistrement depuis un autre workspace, Kablix les retrouve ; (b) étage D sur une copie : feuille déplacée, 3D abîmée, fichier `system/` en trop, programme retouché, script relancé → feuille et `kablix.json` identiques, 3D à 3 pièces, fichier en trop retiré, programme gardé ; projet absent fabriqué en entier. 75/75 vert (4 rouges et un plantage avant). Contre-épreuve : ancien `_exemples-meca.mjs` remis le temps du banc → 3 rouges en D.
6. ✅ Recette : A5.1 remise à ⬜ (région A5 rouverte), A5.5 neuve (feuille gardée). CHANGELOG : Correction, « Capteurs et mécanique ».
7. ℹ️ Pas de `.vsix` : construit par le lanceur en fin de nuit.

---

# v2026.11.5.465 — Tour complet au glisser gauche dans la vue 3D, copies Kompix Editor à jour (priorité du 15/12, point 14 ; nuit du 21/12/2026)

1. ✅ `dragOrbit` recopié de Kompix Editor v2026.10.0.131 dans `src/webview/mecanique/navcube.mts` : la copie est de nouveau identique à `navcube.ts`, le test `navcube.test.ts` de Kompix Editor repasse contre elle.
2. ✅ `src/webview/vue3d.mts` : glisser gauche = rotation libre par `dragOrbit` (même code que `main.ts` de Kompix Editor), `enableRotate` coupé ; OrbitControls garde molette, glisser droit ou milieu, Ctrl/Maj + glisser gauche. Plus de butée aux pôles.
3. ✅ `src/webview/mecanique/modele3d.mts` recopié aussi (`verify:vue3d` A le signalait) : `min`/`max` facultatifs des liaisons et `linkLimitUnit`, de `model3d.ts` (proposition 7). Types seulement : la lecture des butées par la vue 3D reste le point 13.
4. ✅ `verify:vue3d` : deux contrôles à vraie souris (CDP) ajoutés en C — demi-hauteur de glisser vertical = caméra sous la cible ; seconde demi-hauteur = retour au départ. 123 contrôles verts. Contre-épreuve : ancien `vue3d.mts` remis le temps du banc → ces 2 contrôles rouges (caméra bloquée au pôle, z 468 contre 39) ; code neuf restauré.
5. ✅ Recette A4.8 (région A4 rouverte). CHANGELOG : Modification, « Vue 3D ».
6. ✅ Typecheck et construction propres. `verify:all` : 179/188 ; `vue3d`, `picow-led`, `ascenseur` verts rejoués seuls (charge), `simspeed` sensible à la charge. Rouges connus, antérieurs au lot : `proprietes` (accordéon du robot), `linter` (ruban Pico 30/60), `exemples-meca` (point 12), `i18n` et `help-bars` (langues avant publication).
7. ℹ️ Pas de `.vsix` : construit par le lanceur en fin de nuit.

---

# v2026.11.5.464 — LED allumées dans la vue 3D, halo compris (point 5 de Frank du 17/12 ; priorité du 15/12, point 8 ; nuit du 21/12/2026)

1. ✅ Reprise du travail du 17/12 (`src/webview/mecanique/halo3d.mts`, `lumiere.mts`, `scripts/verify-halo3d.mjs`, branchements dans `vue3d.mts`, `scene3d.mts`, `sim.mts`, `pilotage.mts`), enregistré par Frank le 21/12 (072a977) sans lot de livraison : blocage levé. Code relu, `npm run typecheck` propre.
2. ✅ Principe : une pièce 3D reliée par son repère (`ref`) à une LED, une LED RVB ou une NeoPixel du schéma s'allume pendant la simulation : matière `emissive` à la couleur de la lumière, halo en dégradé radial face à la caméra (`Sprite`, texture calculée partagée, mélange additif, sans écriture de profondeur). Un point lumineux par pièce `pixel` (anneau, ruban, matrice), sinon un seul sur `corps*`/`collerette`. LED grillée = éteinte. Ni source de lumière par LED, ni post-traitement.
3. ✅ `verify:halo3d` ajouté à `package.json` et à `verify:all:serie` : 22 vérifications vertes (A : sous Node, paquets `led`, `rgb-led`, `led-ring` ; B : vraie vue dans Chrome, pixels lus). Contre-épreuve faite : `appliquer()` coupé dans `vue3d.mts` → 4 échecs en B ; remis, vert.
4. ✅ Mesures (`node scripts/verify-halo3d.mjs --mesure [--gpu]`, LED qui changent à chaque image), images/s sans → avec halo. GPU : 1 LED 55,8 → 56,2 ; 10 LED 56,8 → 57,0 ; 60 LED 36,6 → 35,3 ; 300 LED 7,1 → 6,9. Rendu logiciel : 38,5 → 36,0 ; 24,9 → 20,3 ; 11,6 → 10,2 ; 2,8 → 2,7. Règle de décision du point 8 : à 60 LED le halo coûte 4 % (GPU), pas de perte visible ; la chute vient du nombre de pièces 3D, pas du halo. La simulation tourne dans le Worker, non touchée. → livré.
5. ✅ Nouvel exemple `docs/exemples/mecanique/led-3d/` (`node scripts/_exemples-meca.mjs led-3d`, seul ce dossier écrit) : Uno, L1 rouge clignotante sur D13, L2 verte en PWM sur D9, deux pièces `led` en 3D. Ajouté à `verify:exemples-meca` (paquets lus aussi à la racine de `components/` de Kompix Editor) : lu sans défaut.
6. ℹ️ `verify:exemples-meca` reste rouge comme avant ce lot (programme `codeFile` à préfixe de dossier, aimant de `bras-servo-aimant`, puis arrêt sur `Box3.setFromObject`) : c'est le point 12 de la priorité du 15/12.
7. ℹ️ `verify:vue3d` rouge, sans lien avec ce lot : test navcube de Kompix Editor v.131 qui attend `dragOrbit` → point 14 de la priorité du 15/12.
8. ✅ Recette A10.4 réécrite (étapes sur `led-3d.projix`), A10.4a (halo face à la caméra), A10.4b (mesures). CHANGELOG : entrée « LED allumées en 3D », exemples passés à cinq.
9. ℹ️ A8.2 (radar) repassé de ⏳ à 🔧 : `.projix` enregistré par Frank, mais à reprendre après le point 12 (sinon sa feuille serait écrasée).
10. ℹ️ Pas de `.vsix` : construit par le lanceur en fin de nuit.

---

# v2026.11.5.463 — Plus de « à vérifier par Frank » dans les anciennes sections du todo (priorité du 17/12, point 2.4 ; nuit du 21/12/2026)

1. ✅ Lot sans code. Sections « Kablix » et « Kompix Editor » relues en entier : environ 190 mentions adressées à Frank (« ⏳ Frank : … », « À revérifier par Frank », « Essai / Recette F5 par Frank », « À confirmer. », questions) réécrites en constats avec renvoi « recette X.n ». Texte du travail fait, chemins, versions et numéros des points gardés.
2. ✅ Renvois vers des lignes existantes : parties A, B (B2.16 pour les cotes et simplifications des composants 3D, déjà tranché « on refera les composants pas beaux plus tard »), C, K.
3. ✅ Recette : partie D neuve, 36 lignes ⬜ pour les essais et questions sans ligne jusqu'ici (D1 : cube de navigation, robot STEP ; D2 : rôle `ultrason`, règles STEP, anneau, matrice, 7 segments, LCD, écrans en 3D… ; D3 : suffixes SI, pas des pattes, joystick, photodiode, thermistances, condensateur, cube, `pn2222a`, icône). Doublon retiré : rotation après roulis = D1.3.
4. ℹ️ Les points dont il ne restait qu'une décision de Frank passent de 🔧 à ⏳. Copies d'avant : `A Examiner/todo 21-12-2026.md` et `A Examiner/Recette mécatronique 21-12-2026.md`.
5. ℹ️ Pas de CHANGELOG (rien ne change pour l'utilisateur), pas de `.vsix` (lot sans code).

---

# v2026.10.0.131 (Kompix Editor) — Tour complet au glissé gauche, légende des degrés de liberté, degrés de liberté de la plaque du châssis (points neufs 2, 4 et 5)

1. ✅ Point 2, tour complet : OrbitControls bute aux pôles (angle polaire borné à 0-180°). Sa rotation est coupée (`enableRotate = false`) ; le glisser gauche passe par `dragOrbit` (`navcube.ts`) : rotation par quaternions autour du haut de la vue (horizontal, même vitesse qu'avant) puis autour de la droite de l'écran (vertical), sans borne ; au-delà du pôle, le haut de la vue s'inverse (`setOrbitUp`). Glisser droit ou milieu, Ctrl/Maj + glisser gauche (déplacement), molette : inchangés, toujours OrbitControls. Poignée saisie : rien ne tourne.
2. ✅ Point 4, légende : « N degrés de liberté » (N = translations + rotations) centrée sous le carré du symbole ; FR « 0 degré », « 1 degré », « N degrés ». À 0 (pièce tenue ou fixe) : légende seule, sans dessin. Rien sans sélection, en éclaté, en vue Kablix, pendant une contrainte, sur une pièce cachée, ni dans un ensemble sans contrainte ni liaison (comme le compteur de l'inspecteur). Flèches : couleur de l'axe parallèle dans la scène (lacet compris) — X `#e53935`, Y `#43a047`, Z `#1e88e5`, celles des axes de la grille ; oblique : cyan / magenta d'avant. Image : [k31-legende-ddl.webp](docs/img/recette/k31-legende-ddl.webp).
3. ✅ Point 5, cause : l'inspecteur, la marque « (−) » et le symbole prennent `pieceFreedom` (ordre de pose du solveur : la plaque, première pièce, part libre → 3 + 3), mais la note « pièce tenue par ses contraintes » et le retrait des poignées prenaient `pieceLocked`, qui comptait toute contrainte où la pièce est côté `a` : `arete-2` (a = plaque, b = equerre-gauche-ext) bloquait les trois translations. Le symbole montrait bien six flèches (relevé du banc sur l'ancien code) ; « 2 translations » vient sans doute de flèches de même couleur vues en bout ou superposées — les couleurs d'axes du point 4 les distinguent. Correction (`kompix-core/src/solver.ts`) : `pieceLocked` = fixe, ou `pieceFreedom` sans translation ET pièce côté `a` d'une contrainte vers une pièce qui la tient. Une pièce porteuse (côté `b`) reste déplaçable : elle emmène ce qu'elle porte (banc « billes suivies »). Avant / après : [avant](docs/img/recette/k31-chassis-avant.webp), [après](docs/img/recette/k31-chassis-apres.webp).
4. ℹ️ Écart restant (antérieur, non corrigé) : une pièce porteuse que le solveur pose d'après une autre (bague B porteuse de la bague A, A première dans la liste) affiche « Entièrement tenue » et « 0 degré de liberté » tout en gardant ses poignées. Question en K31.
5. ⏳ Kablix concerné : `src/webview/vue3d.mts` crée aussi un `OrbitControls` par défaut (même butée aux pôles). Non modifié (travail non enregistré de Frank dans ce fichier) ; reprise possible avec `dragOrbit` comme modèle.
6. ✅ Tests : `navcube.test.ts` (demi-tour, tour complet, aller-retour, horizontal identique à OrbitControls, vue roulée). Banc à vraie souris : section 24 complétée (légende 1 / 6 / 0, couleurs rouge-vert-bleu, position sous le carré, retirée pendant « Contraindre ») ; section 31 neuve (demi-tour vertical qui passe le pôle, tour complet de la hauteur de la vue = vue de départ, aller-retour exact, glisser droit qui déplace sans tourner ; plaque du châssis : inspecteur 3 + 3, six flèches, « 6 degrees of freedom », pas de note « tenue »).
7. ✅ Contre-épreuve : code du lot mis de côté (entrée de remise étiquetée, banc neuf gardé), banc relancé → 10 échecs (légende ×5, tour complet ×3, châssis ×1, plus la glissière d'animation connue) ; lot remis, entrée retirée. Une première version (`pieceLocked` = `pieceFreedom` seul) cassait « billes suivies » : corrigée avant livraison.
8. ✅ `npm run bench` : 574 ok, tout vert (un passage a vu échouer les deux essais d'animation, durée dépassée, verts au passage suivant). `npm test` : 8 échecs connus hors lot (`led-bar` ×3, B1.7 châssis ×5), identiques sur l'ancien code ; kompix-core : 2 échecs connus `meca chassis-2-roues` (antérieurs, vérifiés sur l'ancien `solver.ts`). Typecheck OK. CHANGELOG : Modification › Visionneuse 3D, Nouveauté › Degrés de liberté, Correction › Degrés de liberté.
9. ℹ️ Enregistrement Kompix Editor `2cba00c` sur `main`. Pas de `.vsix` (session de nuit).

---

# v2026.10.0.130 (Kompix Editor) — Boutons clairs, Paramètres et Signaler dans le menu ☰, hauteur des zones du panneau de gauche (points neufs 1, 3 et 6)

1. ✅ Point 1, boutons clairs : tous les boutons de la barre (outils, bascules, menu ☰) ont un fond blanc au repos et `#E6FBFD` enfoncés (`aria-pressed=true` ou `.mode--on`), en thème clair comme sombre. Contour 1 px à la couleur d'accent du thème (`--vscode-button-background`), dessin 26 px à 2 px du contour (1 px de marge + 1 px de bord), trait foncé fixe `#1f1f1f` pour rester lisible sur fond clair en thème sombre. Survol et focus clavier : liseré `--vscode-focusBorder` autour, fond inchangé. Désactivé : blanc, opacité 0,45. Variables en tête de règle dans `media/viewer.css` (`--kx-tb-off`, `--kx-tb-on`, `--kx-tb-ink`, `--kx-tb-edge`). Planches avant/après : [clair](docs/img/recette/k30-boutons-clair.webp), [sombre](docs/img/recette/k30-boutons-sombre.webp).
2. ✅ Point 3, menu ☰ : séparateur puis rubrique « Aide » en fin de menu, avec « Paramètres » (`kompixEditor.openSettings` → réglages filtrés sur `@ext:electropol-fr.kompix-editor`) et « Signaler un problème » (`kompixEditor.reportProblem` → `workbench.action.openIssueReporter` pré-rempli pour l'extension ; rien ne part sans validation dans le formulaire de VS Code). Deux commandes aussi dans la palette (catégorie Kompix), liste fermée `MENU_COMMANDS` complétée. FR : `bundle.l10n.fr.json`, `package.nls.fr.json`.
3. ✅ Point 6, hauteur des zones : poignée horizontale de 4 px (même allure que celle du panneau, « ⋯ », curseur ↕, bulle « Glisser pour régler la hauteur ») sous la bibliothèque et sous la liste des pièces. Chacune règle la zone du dessus ; l'inspecteur prend le reste et défile seul. Minimum 28 px (une ligne), maximum : il reste 48 px sous la zone. Bibliothèque repliée, liste des pièces repliée, ou rien de choisi (pas d'inspecteur) : poignée cachée. Hauteurs gardées dans l'état d'interface de l'hôte (`libraryHeight`, `piecesHeight`, comme la largeur du panneau).
4. ℹ️ Choix faits sans Frank (questions en K30) : contour = couleur d'accent du thème (et non la couleur du texte) ; trait des dessins foncé fixe ; « Signaler » = formulaire de VS Code (et non un panneau maison comme celui de Kablix) ; poignées sous la bibliothèque et sous les pièces seulement (l'inspecteur prend le reste) ; hauteurs d'origine gardées tant qu'on n'a pas tiré.
5. ✅ Banc à vraie souris (`test/bench.ts`) : section 29 réécrite (fonds blanc / `#E6FBFD`, contour 1 px à l'accent, aucun bouton foncé, marge du dessin, survol et désactivé, menu « …|File|Help », Paramètres et Signaler envoyés à l'hôte) ; section 30 neuve (deux poignées tirées à la vraie souris, bornes, poignées cachées, état envoyé, réouverture sans renvoi, état vide = hauteurs d'origine).
6. ℹ️ Section 28 bis (Espace) : le coin visé est désormais au pixel entier. La barre plus haute de 2 px (contour) le plaçait sur une coordonnée fractionnaire : survol et clic n'arrondissaient pas pareil et désignaient deux listes de candidats. Une vraie souris est au pixel entier ; sur écran à mise à l'échelle non entière, la même différence pourrait exister (non constaté).
7. ✅ Contre-épreuve : code du lot mis de côté (entrée de remise étiquetée), banc relancé → 10 échecs (boutons ×6, menu ×2, arrêt sur « Paramètres » absent avant les poignées) ; lot remis, entrée retirée.
8. ✅ `npm run bench` : tout vert (l'essai d'animation de la glissière échoue une fois sur deux, durée dépassée, déjà vu avant le lot). `npm test` : 371 réussis, 8 échecs connus hors lot (`led-bar` ×3, B1.7 châssis ×5), comme avant ; un passage a vu échouer aussi « ruban : rendu au px près », vert relancé seul (passager). Typecheck OK. CHANGELOG : Nouveauté › Menu ☰ et Panneau latéral, Modification › Barre d'outils.
9. ℹ️ Pas de `.vsix` (session de nuit).

---

# v2026.10.0.129 (Kompix Editor) — Clic droit « Importer dans l'éditeur Kompix ouvert » : le fichier cliqué (recette K6.13)

1. ℹ️ Cause : l'entrée « Importer dans l'éditeur Kompix ouvert » du menu de l'Explorateur dépendait de `activeCustomEditorId == kompixEditor.viewer`. Un clic gauche sur le `.step` l'ouvre en aperçu : l'onglet actif n'est plus la visionneuse, l'entrée disparaît. Reste « Importer un assemblage STEP… » (`importStep`), qui ne vise pas l'éditeur ouvert et demande un projet `.projix` : le sélecteur vu par Frank. `dropMesh` n'ouvre aucun dialogue ; l'URI arrivait bien quand l'entrée était là (vérifié en v.79). Cause établie par lecture du code et du fonctionnement de VS Code : le dépôt n'a pas de banc qui pilote le menu contextuel du vrai VS Code, l'essai réel est la recette K29.
2. ✅ Correction : clé de contexte `kompixEditor.viewerOpen` posée par l'hôte tant qu'un panneau Kompix est ouvert ; la commande vise le dernier panneau Kompix actif ENCORE OUVERT (`PanelOrder`, `src/import-target.ts` : l'ancien `active` tombait à `undefined` si ce panneau se fermait alors qu'un autre restait ouvert) ; sélection multiple (second argument) importée en entier, fichiers non importables écartés ; entrée en tête du menu (`kompix@1`, l'import STEP en `kompix@2`) ; titre de l'import STEP précisé : « Importer un assemblage STEP dans un projet Kablix… » (EN : « Import a STEP assembly into a Kablix project… »). Sans fichier (palette), dialogue d'import comme avant.
3. ✅ Tests : `import-target.test.ts` (manifeste : condition sans `activeCustomEditorId`, clé posée par l'hôte, ordre et titres ; cible gardée quand le focus part, panneau fermé → l'autre ; fichier cliqué, sélection multiple, palette). Annulation en un pas déjà couverte par `document.test.ts` (`addMesh`, `addMeshes`).
4. ✅ Contre-épreuve : manifeste, titres et `extension.ts` d'avant le lot → les 2 tests du manifeste échouent ; lot remis, entrée de réserve supprimée.
5. ✅ `npm run bench` : tout vert. `npm test` : seuls échouent les essais liés aux `.kompix` modifiés chez Frank (`led-bar`, `chassis-2-roues`), comme avant le lot. Typecheck et construction OK. CHANGELOG (Correction › Import de maillages).
6. ℹ️ Pas de `.vsix` (session de nuit). Question posée en K29.6 : « clic sur le step puis importer » visait-il le bouton « Importer… » de la barre (fichier choisi dans l'Explorateur, puis bouton) ? Ce cas n'est pas traité.

---

# v2026.10.0.128 (Kompix Editor) — Supprimer une carte emporte ses axes et ses billes (recette B7.3)

1. ℹ️ Cause : non reproduit sur le code actuel. Modèle (`removePiece`), document (`PoseDocument`, bibliothèque réelle) et banc à vraie souris + vraie touche Suppr : les trois cartes partent avec leurs axes (`fixation-N`, `usb`, `dessous`), billes, pointillés, lignes de l'arbre, liaisons et contraintes. Les cartes passent par le même chemin que tout composant (`insertComponent` → `kompix.axes`, axes portés par la pièce insérée, pas par la sous-pièce `carte`) : la v2026.10.0.104 (10/12 15:26) les couvre. Constat de Frank enregistré le 11/12 (`8e30327`) : sans doute pris avant l'installation de la v.104. Scénarios essayés : carte seule, trois cartes ensemble (axes renommés `fixation-1_2`…), carte liée au châssis (pivot), contrainte sur la carte, axe à la main.
2. ✅ Correction : aucune nécessaire dans le code. CHANGELOG (Correction › Assemblage) : l'entrée de la v.104 cite les cartes et les contraintes.
3. ✅ Tests : `cartes.test.ts` (kompix-core, trois cartes + plaque, liaison, contrainte, axe à la main, chaque carte supprimée tour à tour), `library.test.ts` (document, chaque carte liée au moteur TT, Ctrl+Z en un pas, Ctrl+Y), banc section 19 « e ter » (double-clic réel dans « Cartes », Suppr réelle, billes et lignes absentes, Ctrl+Z les rend) ; la pièce quelconque (moteur TT, roue) reste couverte par les essais de la v.104, verts.
4. ✅ Contre-épreuve : `removePiece` ramené à sa version d'avant la v.104 → les 2 tests et les 3 essais cartes du banc échouent ; code remis, `git diff` vide sur `mesh.ts`.
5. ✅ `npm run bench` : tout vert. `npm test` : seuls échouent les essais liés aux `.kompix` modifiés chez Frank (`led-bar`, `chassis-2-roues` : B1.7, meca chassis), comme avant le lot. Typecheck et construction OK.
6. ℹ️ Pas de `.vsix` (session de nuit). Recette K28 : gestes à refaire, B7.3 renvoyée vers K28.

---

# v2026.10.0.127 (Kompix Editor) — Billes et collisions du montage châssis + moteur + roue (recette B1.7g)

1. ✅ Explication de la pose des billes écrite dans la recette K27 (axes du paquet copiés à l'insertion, « Ajouter un axe », pose par la liaison, ⇅).
2. ✅ Montage B1.7d-g reproduit (essai de Frank et banc `test/montage-b17-collisions.test.ts`). Deux collisions par côté, toutes deux fausses : châssis × roue = boîte englobante de la jante qui déborde de ~1 mm sous la plaque (la vraie jante n'a là que le bossage du moyeu, r ≤ 5 mm, la plaque est 11 mm plus haut) ; roue × moteur = arbre Ø 5,4 emmanché dans l'alésage Ø 5,3 du moyeu, contact voulu.
3. ✅ `collision.ts` : une pièce à maillage (jante, pneu, moteur…) compte par ses vrais triangles face aux pièces dessinées (prismes), plus par sa boîte ; l'arbre d'une pièce liée par un pivot (ou glissière, pivot glissant, hélicoïdale) n'est plus signalé contre la pièce qu'il porte. `main.ts` passe les maillages chargés au calcul.
4. ✅ Banc de non-régression (5 essais) : positions, aucune collision, repli boîtes sans maillage, vraies collisions toujours vues (roue enfoncée de 5 mm, liaison retirée), roue montée sans ⇅ = vraie collision. Contre-épreuve : ancien code → 4 essais sur 5 en échec.
5. ✅ `npm run bench` : tout vert. CHANGELOG (Correction › Assemblage).
6. ⏳ Défaut du paquet `chassis-2-roues` : la bille `roue-gauche` (dir x) n'a pas `inverse` ; la roue gauche se pose à l'envers (bossage dehors) et la jante mord vraiment la plaque (1,06 mm). À corriger (`inverse: true`, bump calver, `build-kompix`) quand le fichier, modifié par Frank et non enregistré, sera tranché. En attendant : ⇅ dans le panneau de la liaison. Question dans K27.
7. ⏳ Limites : maillage contre maillage toujours par boîtes ; prisme entièrement enfermé dans un maillage non vu (point 7 « collisions par maillage »).
8. ℹ️ `npm test` local : échecs venant des `.kompix` modifiés par Frank (`chassis-2-roues`, `led-bar`) ; les 5 essais B1.7 passent avec le châssis enregistré (`B17_CHASSIS`).
9. ℹ️ Pas de `.vsix` (session de nuit).

---

# v2026.10.0.126 (Kompix Editor) — Espace : repère candidat suivant (recette B1.7a)

1. ✅ kompix-core : `pickAnchors` rend la liste de tous les repères sous la souris (arêtes vives à portée, triées par distance ; milieu et bout de chaque arête, cercle pour un bord de trou ; puis la face), doublons retirés, ordre : le premier, puis ceux du même genre, puis les autres. `pickAnchor` = son premier élément, comportement inchangé.
2. ✅ Éditeur : en « Contraindre » et « Ajouter un axe », Espace passe au candidat suivant, en boucle ; le repère jaune suit, la bulle porte le rang (« {0} ({1}/{2}, Space: next) », FR « Espace : suivant ») et une bulle maison s'affiche sous la souris (couleurs des bulles de VS Code). Une souris qui change la liste revient au premier. Espace n'est capté que dans ces modes, avec au moins 2 candidats, hors champ de saisie ; Échap inchangé. Textes d'aide des deux modes complétés.
3. ✅ Le clic prend le candidat montré (contrainte et axe).
4. ✅ Banc section 28 bis (vraie souris, vrai clavier, thèmes clair et sombre) : coin du pavé à 7 candidats, retour au premier, bouton au focus non déclenché, rang remis à zéro par la souris, contrainte et axe sur le candidat choisi. Contre-épreuve faite : 6 échecs sur l'ancien code. `npm run bench` vert, typecheck propre.
5. ℹ️ `npm test` : 5 échecs (chassis-2-roues, led-bar), identiques avec l'ancien `anchor.ts` : ils viennent des `.kompix` modifiés et non enregistrés par Frank, pas du lot.
6. ℹ️ Pas de `.vsix` (session de nuit : le lanceur s'en charge).
7. ⏳ Deux questions dans la recette K26 (points 8 et 9) : bouts d'arête en premier près d'un coin ; proposer aussi les autres faces du coin.

---

# v2026.11.5.462 — Relevé des réponses de Frank dans la recette (priorité du 17/12, point 2.2 ; nuit du 18/12/2026)

1. ✅ Lot sans code. Toutes les lignes ❌ / ❓ / « ✅ mais… » de la recette relues (pas seulement le diff depuis `bf9a72e`) : cinq points ajoutés sous la priorité du 17/12, point 2.2.
2. ✅ Recette : renvoi « → noté (18/12) » ou réponse ajoutés à la suite du constat de Frank, gardé mot pour mot : A8.2, B1.7a, B1.7f, B1.7g, B1.7h, B7.1, B7.3, K6.13.
3. ℹ️ Point 5 de Frank (halo 3D) toujours ⏳ : travail non enregistré dans le dossier (`halo3d.mts`, `lumiere.mts`…), non touché.
4. ℹ️ Pas de CHANGELOG (rien ne change pour l'utilisateur), pas de `.vsix` (lot sans code).

---

# v2026.11.5.461 — Todo et recette séparés (Frank, priorité du 16/12, point 1 ; nuit du 18/12/2026)

1. ✅ Copies d'avant le lot : `A Examiner/Recette mécatronique 18-12-2026.md` et `A Examiner/todo 18-12-2026.md`.
2. ✅ Recette : uniquement des tableaux `# | Faire | Attendu | Résultat`. Listes K1 à K25 converties (découpe Faire / Attendu, lignes mal découpées reprises à la main : K1.2, K1.7, K3.13, K4.7, K7.9, K8.2, K10.1, K11.2-3, K15.5, K16.4, K18 à K21) ; partie C en lignes « Question : » ; B1 et B2 : colonne « Paquet » devenue « Faire » avec le chemin du paquet ; lignes « Résultat : ⬜ » retirées.
3. ✅ Saisies de Frank converties (`ok` → ✅, `nok` → ❌, `??` → ❓), constats gardés mot pour mot (K6.13, K6.14, K9.1, K9.2 passés dans Résultat).
4. ✅ Régions repliables autour des sections entièrement ✅ : A1, A2, A4, A5, A6, A7, K0, K1, K2, K3, K5, K7, K8, K9. Légende : `Ctrl+K Ctrl+8` / `Ctrl+K Ctrl+9`, « Frank répond uniquement ici », mise à jour du 18/12.
5. ✅ K18, K19, K20 : explication en tête (à quoi ça sert, où c'est) et montage de départ fourni : `kompix_editor\components\meca\essai-chassis.model3d.json` existait déjà (châssis, 2 moteurs TT, 2 roues en pivot), à punaiser et enregistrer sous `essai-liaison.model3d.json`. Pas de fichier neuf à créer côté Kompix Editor. K19.9 dit que Kablix ne relit pas encore les butées (point 13 du 15/12) ; K21 dit que le SRD n'est pas encore dans Kablix (point 4).
6. ✅ Réponses de Frank du 16/12 (priorité du 15/12, points 5 à 10) reportées en recette A10, retirées du todo ; points 5 à 10 remis à 🔧. Réponse au point 7 vérifiée dans le code : les halos actuels sont des flous (`feGaussianBlur`, `drop-shadow`), pas des dégradés (seul `custom-part.mts` a un `radialGradient`).
7. ✅ Renvois de la priorité du 15/12 corrigés après le retrait de l'ancien point 4 (intro, points 9, 10, 11, 12).
8. ✅ `CLAUDE.md` : règle « Frank répond uniquement dans la recette » et lecture des résultats en début de session.
9. ⏳ Reste : environ 275 « à vérifier par Frank » dans les anciennes sections Kablix et Kompix Editor du todo → priorité du 17/12, point 2.3. Pas d'entrée CHANGELOG : lot de documentation interne, rien ne change pour l'utilisateur.

---

# v2026.11.5.460 — Tests NeoPixel : un seul fichier par élément (Frank, point 6, nuit du 17/12/2026)

1. ✅ Point 6 — relevé du code : quatre éléments distincts dans la famille NeoPixel (`kablix-neopixel`, `kablix-neopixel-matrix`, `kablix-led-ring`, `kablix-led-strip`), même moteur de décodage (`kind: 'neopixel'`). « LED Ring » et « NeoPixel ring » = le même élément `kablix-led-ring` (type `led-ring`).
2. ✅ Seul doublon : `testkablix/Neopixel-ring-pico.projix` + `.py`, fait main, hors `_spec.mjs`, sans pendant Uno. Déplacés (`git mv`) dans `A Examiner/testkablix/` ; nom `led-ring` gardé (préfixe LED). Rien effacé.
3. ✅ `scripts/_mesure-pico.mjs` et `scripts/_mesure-nets.mjs` lisaient ce fichier (banc de vitesse Pico) : chemin pointé sur `A Examiner/testkablix/` pour garder les mesures comparables. `_mesure-nets.mjs` relancé : OK.
4. ✅ Ruban : trois tests gardés (`led-strip`, `-apa102`, `-ws2801`), un par protocole décodé. `neopixel` et `neopixel-matrix` : un test chacun, pas de doublon.
5. ✅ Recette A9 : liste des fichiers déplacés, essai de `led-ring-pico`, deux questions (garder ou effacer le doublon ; renommer `neopixel-*` en `led-neopixel-*`).
6. ✅ `verify:ledring`, `verify:neopixel`, `verify:hygiene` : OK. Pas d'entrée CHANGELOG : `testkablix/` n'est pas dans l'extension publiée, rien ne change pour l'utilisateur.
7. ⏳ Point 5 (halo 3D) non pris : fichiers d'un travail non enregistré déjà présents (`src/webview/mecanique/halo3d.mts`, `lumiere.mts`, `scripts/verify-halo3d.mjs`, modifications de `vue3d.mts`, `scene3d.mts`, `sim.mts`, `pilotage.mts`, 17/12 vers 14 h 06). Règle de nuit : ne pas y toucher. À reprendre ou enregistrer par la session qui les a écrits, ou par Frank.

---

# v2026.10.0.125 (Kompix Editor) — Barre à icônes, bascules et menu ☰ (Frank, 17/12/2026)

1. ✅ Point 12 — `media/icones.svg` (copie de `images/icones-6.svg`) enregistré tel quel dans Kompix Editor. Le script `scripts/icones-barre.mjs` en tire `src/webview/toolbar-icons.ts` à chaque construction : cadre du bouton retiré, classes et `style` ramenés en attributs (la page interdit les styles en ligne), contour bleu foncé → couleur du texte du thème. Le nom d'un bouton = l'`id` du groupe.
2. ✅ Point 12 — 11 boutons dessinés : Déplacer, Tourner, Aimanter, Contraindre, Liaison, Axes, Grille, Collisions, Tout afficher, Recadrer, Vue Kablix. Bulle d'explication et `aria-label` gardés, traduits. Sans dessin, un bouton garde son texte : aucun bouton n'en manque ; seuls les champs Pas de grille, Pas d'angle, Vue éclatée et Lacet restent en texte (ce ne sont pas des boutons).
3. ✅ Point 12 — cases Aimanter, Axes, Grille, Collisions → boutons à bascule (`aria-pressed`). Enfoncé : fond du bouton principal du thème, contour, léger creux ; vérifié en thème clair et sombre.
4. ✅ Point 12 — menu ☰ tout à droite, icône de Kablix (`media/hamburger.svg`). Rangé par catégorie : Importer (maillage ou STEP, pièce OpenSCAD, assemblage STEP), Fabrication (découpe laser, STL), Maillages (GLB, refaire depuis le STEP), Fichier (nouveau volume, ouvrir, enregistrer sous, associer les `.kompix` sous Windows). Le bouton Importer de la barre y passe. Clavier : flèches, Entrée, Échap. L'hôte n'exécute que les commandes de sa liste.
5. ✅ Recette B1.7h — nom par défaut des exports laser et STL = nom du document (`chassis-2-roues.svg`, `chassis-2-roues.stl`), plus celui de la pièce.
6. ✅ Point 12 — fenêtre étroite : les groupes de la barre passent à la ligne, rien ne déborde ni ne se chevauche (banc à 900 et 560 px).
7. ✅ v2026.10.0.188 (Kompix Editor) — Recette B1.7h — 3MF par défaut pour l'impression : écrit, et premier filtre de l'export. Essai en recette K62.
8. ✅ v2026.10.0.133 (Kompix Editor) — Recette B1.7h — trait du laser : l'export ne le compensait PAS (contour à la cote exacte). Décision de Frank en B3.7 (largeur demandée, 0,1 mm par défaut) : compensation faite en v2026.10.0.133, essai en recette B3.8 à B3.11.
9. ✅ Tests : `html.test.ts` (bascules, dessins, menu), `icones-barre.test.ts` (sortie du générateur = fichier enregistré), `file-names.test.ts` (nom par défaut). Banc section 29 : vraie souris et vrai clavier, thèmes clair et sombre, fenêtres étroites ; section 19 adaptée (Importer via le menu). Contre-épreuve faite (échec sur l'ancien code). FR. CHANGELOG.
10. ℹ️ `npm test` : 3 échecs, ceux de `led-bar.kompix` (modifié par Frank hors lot) ; les 2 de `chassis-2-roues.kompix` du départ passent désormais. `npm run bench` : tout vert (506 ok, 483 avant).

---

# v2026.10.0.124 (Kompix Editor) — Arbre des pièces, bibliothèque et panneau repliables (Frank, 17/12/2026)

1. ✅ Point 2 — la liste devient un arbre : ensemble > pièce > axes et liens. Chaque contrainte ou liaison se range sous ses deux pièces, avec le nom de l'autre (« pivot-1 ↔ bras ») ; sélection, renommage, ✕, pastilles ✓/⚠, butées, angle et animation marchent depuis les deux copies, tenues d'accord. La section « Contraintes » disparaît : l'explication du solveur passe dans la bulle de ✓/⚠. Liens dont aucune pièce n'existe : sous l'ensemble.
2. ✅ Point 2 — ensembles et pièces repliables par leur flèche ; une pièce choisie dans la vue déplie la branche qui la cache.
3. ✅ Point 7 — bibliothèque, chacune de ses catégories et liste des pièces repliables au clic sur leur titre (Entrée ou Espace aussi pour la liste des pièces). Pendant une recherche, les catégories repliées s'ouvrent.
4. ✅ Point 8 — panneau latéral réglable en glissant son bord (90 à 520 px, curseur et trait comme Kablix) et repliable en barre de 26 px par son bouton ; replié, le bord ne se glisse plus.
5. ✅ État retrouvé à la réouverture : largeur, panneau replié, bibliothèque, catégories et liste des pièces dans l'état global de VS Code ; nœuds repliés de l'arbre par document (100 documents au plus). Rien n'est écrit dans le fichier.
6. ✅ Banc section 28 (vraie souris, thèmes clair et sombre), section 21 adaptée (26 liens, 52 lignes) ; contre-épreuve faite (échec sur l'ancien code). FR. Docs `cinematique.md` et `format-v2.md`. CHANGELOG.
7. ℹ️ `npm test` : 5 échecs, les mêmes qu'avant le lot (`led-bar.kompix` et `chassis-2-roues.kompix`, modifiés par Frank hors lot). `npm run bench` : tout vert.
8. ⏳ Choix faits sans Frank (questions dans la recette K24.14 à K24.16) : lien montré sous ses deux pièces, tout déplié par défaut, largeur par défaut 237 px.

---

# v2026.10.0.123 (Kompix Editor) — Billes qui suivent pendant le glisser, bulles des axes, symbole des mouvements sous le cube (Frank, 17/12/2026)

1. ✅ Point 1 — cause : l'aperçu du glisser ne reposait que les pièces ; les billes n'étaient placées qu'à la reconstruction, au lâcher. Désormais chaque bille portée (champ `piece`) suit le déplacement de sa pièce pendant le geste, pointillés compris : déplacer, tourner, pièces entraînées par une liaison, animation, aperçu de contrainte.
2. ✅ Point 10 — bulle au survol d'une bille ou de son pointillé : « nom (liaison) — pièce » (« horn (Pivot) — servo »). En « Contraindre » et « Ajouter un axe », la bulle nomme aussi la pièce (« cercle Ø 3 mm — moteur », B1.7f).
3. ✅ Point 11 — symbole des mouvements dessiné à part, carré fixe de 96 px sous le cube de rotation, orienté comme la vue ; il ne cache plus l'outil de pose et ne grossit plus avec la pièce ni au zoom.
4. ✅ Point 4 — réponse dans la recette K23 : c'est l'outil de pose (flèches et carrés en « Déplacer », anneaux en « Tourner »), pas de code.
5. ✅ Banc section 27 (vraie souris : glisser, tourner, pièce entraînée, survols, symbole au zoom et sur deux pièces, thèmes clair et sombre), deux contrôles de bulle mis à jour ; contre-épreuve faite (13 échecs sur l'ancien code). CHANGELOG.
6. ℹ️ `npm test` : 5 échecs, les mêmes qu'avant le lot (`led-bar.kompix` et `chassis-2-roues.kompix`, modifiés par Frank hors lot). `npm run bench` : 455 ok.
7. ⏳ Choix fait sans Frank : symbole de 96 px sans cadre sous le cube (question dans la recette K23.12).

---

# v2026.10.0.122 (Kompix Editor) — Ensemble tout seul vidé par ✕, nom complété sans doublon (Frank, 17/12/2026)

1. ✅ Point 3 — cause : le dernier ensemble d'un volume était refusé exprès par `removeAssembly` (code `last-assembly`, un volume exige au moins un ensemble) et son ✕ grisé. Désormais ✕ (ou Suppr) le **vide** : pièces, axes, liaisons et contraintes partent, le titre reste, modèle valide. Confirmation « Vider l'ensemble » ; ✕ grisé une fois vide. Ctrl+Z rend tout en un pas.
2. ✅ Point 9 — la complétion `.model3d.json` existait déjà ; elle retire maintenant les suffixes répétés (`robot.json.model3d.json`, `robot.model3d` → `robot.model3d.json`, idem `.kompix`). Nouveau et Enregistrer sous posent une question avant de remplacer un fichier existant sous le nom complété (la boîte de Windows ne l'a demandé que pour le nom tapé).
3. ✅ Fichier d'essai : copie du fichier de Frank (`packages/kompix-core/test/fixtures/ensemble-seul.model3d.json`). Tests `assembly.test.ts`, `document.test.ts` (Ctrl+Z / Ctrl+Y), `file-names.test.ts` ; banc section 19 ter, vraie souris et vrai clavier, contre-épreuve faite (3 échecs sur l'ancien code), captures thème clair et sombre lisibles. FR, CHANGELOG.
4. ℹ️ `npm test` : 5 échecs, déjà là avant le lot (`led-bar.kompix` et `chassis-2-roues.kompix`, modifiés par Frank hors lot). `npm run bench` : 433 ok.
5. ⏳ Choix fait sans Frank : le dernier ensemble est vidé, pas retiré (question dans la recette K22.5).
6. ℹ️ Le menu Fichier › Enregistrer sous de VS Code garde sa propre boîte, sans complétion (inchangé).

---
# v2026.10.0.121 (Kompix Editor) — Relais SANYOU SRD, en plus de l'OMRON (Frank, 15/12/2026)

1. ✅ Nouveau paquet `components/relais-srd.kompix` : type `relais-srd`, Béta, version 2026.12.0, forme calculée (la tension de bobine s'inscrit sous « SRD »). `relais.kompix` (OMRON) inchangé octet pour octet, contrôlé par un test.
2. ✅ Volume réel du modèle KiCad `Relay_SPDT_SANYOU_SRD_Series_Form_C` (CC-BY-SA 4.0) : boîtier maillé, cinq broches réelles en décor, STEP archivé dans le paquet. Copie du STEP et `SOURCE.md` dans `components/source/relais-srd/`. Licence citée dans les descriptions EN et FR, l'aide et `docs/bibliotheque.md`.
3. ✅ Cœur : modèle `relais` avec champs facultatifs `watts`, `pullIn` et `com`. Absents : OMRON inchangé (0,2 W, 0,8, Com.1/Com.2). SRD : 0,36 W, collage à 75 %, commun unique `Com`, d'après la fiche SRD-05VDC-SL-C.
4. ✅ Aide FR, script `convert-relais-srd.ts` (deux fabrications identiques), tests `relais-srd.test.ts` (6) et `sim-relais.test.ts`, contre-épreuve faite (échec sans la modification de `sim.ts`). `npm test` et `npm run bench` verts. CHANGELOG.
5. ⏳ Choix fait sans Frank : dessin 2D sommaire 120 × 100 (boîtier bleu à l'échelle du volume), pattes B1 (30;10), B2 (30;90), Com (10;50), NF (110;30), NO (110;70).
6. ⏳ Choix fait sans Frank : un seul commun `Com` (le SRD n'en a qu'un), au lieu de Com.1/Com.2 de l'OMRON.
7. ⏳ Choix fait sans Frank : NF au nord, NO au sud. L'empreinte KiCad ne nomme pas les broches : à confirmer sur un vrai SRD.
8. ⏳ Choix fait sans Frank : broches réelles reliées aux pastilles par des rallonges en L au ras du support.
9. ⏳ Aide EN et image d'aide absentes : avant publication.
10. ℹ️ Kablix ne lit pas encore `watts` / `pullIn` : il simule le SRD comme l'OMRON. Changements notés au point 5 de la « Priorité de nuit (Frank, 15/12/2026) ».

---

# v2026.10.0.120 (Kompix Editor) — Assemblage : animer une liaison (proposition 8) (Frank, 15/12/2026)

1. ✅ Cœur : `animate.ts` — `linkSweep` (course : pivot sans butée = tour complet, une seule butée = l'autre à ±180°, glissière = ses butées sinon ±50 mm autour de la position) et `sweepValue` (valeur calée sur l'horloge, aller-retour depuis la valeur actuelle, vers la butée max d'abord).
2. ✅ Éditeur : seconde ligne sous chaque pivot, pivot glissant ou glissière, avec bouton ▶/■ et curseur. Pose essayée sur une copie du modèle : pièces portées qui suivent, rien envoyé à l'hôte, rien dans l'annulation ; ■ rend la pose et le curseur.
3. ✅ Arrêt sur rechargement du document, ✕ de la liaison, onglet caché, pose d'une contrainte, poignée saisie.
4. ✅ Curseur relâché = opération `angle` ou `position`, un pas d'annulation.
5. ✅ Tests `animate.test.ts` (7), banc section 26 (vraie souris, 20 contrôles) ; `npm test` vert, banc entier vert ; contre-épreuve faite : 2 échecs sur l'ancien code. Débordement en largeur de la seconde ligne trouvé par le banc et corrigé. Chaînes EN + FR ; `docs/cinematique.md` ; CHANGELOG.
6. ⏳ Choix faits sans Frank : aller-retour en 4 s et tour complet en 4 s ; glissière sans butée sur ±50 mm autour de sa position ; pivot à une seule butée : l'autre borne à ±180° ; commandes sur une seconde ligne sous la liaison ; pivot glissant animé sur son angle.
7. ℹ️ Vu dans le banc, déjà vrai avant le lot : un inspecteur haut écrase la liste des pièces.

---

# v2026.10.0.119 (Kompix Editor) — Assemblage : butées des liaisons (proposition 7) (Frank, 15/12/2026)

1. ✅ Cœur : champs facultatifs `min` / `max` sur une liaison (`AssemblyLink`, `model3d.ts`) — degrés pour pivot et pivot glissant (entre −180 et 180), mm pour glissière ; `setLinkLimits` (refus clairs : min > max, hors −180..180, type sans butée), angle du pivot borné, position de glissière mesurée (`linkPosition`) et réglable (`setLinkPosition`), glissière tirée à la souris arrêtée à la butée ; validation du format.
2. ✅ Changement de type : butées gardées si l'unité reste la même (pivot ↔ pivot glissant), retirées sinon.
3. ✅ Cinématique : `assemblySystem` passe `params` `{ min, max, zero }` ; `solve` sature bien à la butée.
4. ✅ Éditeur : champs « Position (mm) », min et max dans la ligne de la liaison (section « Contraintes »), champ vide = pas de butée ; chaque modification = un pas d'annulation.
5. ✅ Tests `butees.test.ts` (10), `document.test.ts`, banc section 25 (vraie souris, vrai clavier) ; `npm test` 350/350, banc entier vert ; contre-épreuve faite : 3 échecs sur l'ancien code. Chaînes EN + FR ; `format-v2.md` ; CHANGELOG.
6. ℹ️ Kablix : `cinematique.mts` lit déjà `params.min` / `max` / `zero`, mais `assemblage3d.mts:102` recopie les liaisons sans `params` → butées perdues. Point 14 de la « Priorité de nuit » (🔧), rien modifié depuis cette session.
7. ⏳ Choix fait sans Frank : pivot glissant borné en degrés comme un pivot (pas de butée sur sa translation).
8. ⏳ Choix fait sans Frank : butées de pivot limitées à −180..180 ; valeur hors des nouvelles butées ramenée à la plus proche.
9. ⏳ Choix fait sans Frank : position de la glissière non rangée dans le fichier (lue sur la pose) ; `zero` transmis à la cinématique = valeur actuelle.
10. ⏳ À vérifier par Frank : recette K19.

---

# v2026.10.0.118 (Kompix Editor) — Assemblage : mouvements restants (proposition 6) (Frank, 15/12/2026)

1. ✅ Cœur : `pieceFreedom` (`packages/kompix-core/src/solver.ts`) donne les translations et rotations libres d'une pièce par rapport à ses appuis (torseur cinématique au premier ordre, noyau par élimination de Gauss, base ramenée aux axes x/y/z, axe nommé d'après l'axe de liaison quand il coïncide).
2. ✅ Tests `freedom.test.ts` (21) : pièce fixe, pièce non liée, pivot, glissière, pivot glissant, rotule, encastrement, face, arête, parallèle, arête sur face, face sur arête, cercle + cercle, cercle + cylindre, deux faces, face + trou, face + deux trous, pièce de départ non fixe, chaîne du robot, pièce tournée, pièce inconnue. `npm test` : 467 → 488, tout vert.
3. ✅ Vue : flèches droites cyan (translations) et courbes magenta (rotations) sur la pièce choisie, posées sur les vrais axes ; cachées en vue éclatée, vue Kablix, pendant « Contraindre » et sur une pièce masquée.
4. ✅ Inspecteur : compteur en clair (« Libre : 1 rotation autour de arbre », « Entièrement tenue… », « Pièce fixe… »). Arbre : marque « (−) » sur une pièce encore libre, détail au survol.
5. ✅ Banc section 24 (vraie souris) vert, banc entier vert ; contre-épreuve faite : échec sur l'ancien code. Chaînes EN + FR ; CHANGELOG ; aucun champ ajouté au fichier.
6. ⏳ Choix fait sans Frank : marque et compteur seulement dans un assemblage qui porte au moins une contrainte ou une liaison (sinon toutes les pièces seraient marquées).
7. ⏳ Choix fait sans Frank : mouvements comptés par rapport aux pièces qui tiennent la pièce (ordre du solveur), pas par rapport au sol ; une pièce de départ non fixe ou une pièce non liée affiche 6 mouvements et la marque.
8. ⏳ Choix fait sans Frank : une liaison compte selon son type cinématique (pivot = 1 rotation, glissière = 1 translation, pivot glissant = 1 + 1, rotule = 3 rotations, encastrement = rien).
9. ⏳ Choix fait sans Frank : couleurs (cyan / magenta), taille des flèches (moitié de la diagonale de la pièce, 10 mm au moins) ; les flèches ne se redessinent pas pendant un glisser à la poignée.
10. ⏳ À vérifier par Frank : recette K18.

---

# Nuit du 14/12/2026 : plus aucun lot faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : liste de Frank toute ✅ (point 1 fait en v2026.10.0.117, à vérifier par lui) ; groupe A des contraintes fini (lots .115 et .116), la suite (proposition 6, puis 7-8) attend son choix ; point 3 (recette) tout ✅, à revérifier ; D7c (fin de course) sans dessin ni simulation précisée ; D9 / C6 suspendus ; import `relais` ⏳ (SANYOU / OMRON).
2. ✅ Priorité du 07/12, points 2, 3 et 4 : ⏳ périmés levés — châssis lu directement par Kablix (rien à recopier), recette K12 / K13 déjà reportée, liaisons et contraintes recopiées en v455.
3. ⏳ **Frank** : [A] trancher le relais SANYOU / OMRON / [B] dessiner le fin de course (2D) et préciser sa simulation pour D7c / [C] choisir la suite des contraintes après le groupe A / [D] dire si `_exemples-meca.mjs` suit ses `.projix` réenregistrés (démonstrateurs, châssis à équerres) / [E] dérouler les ⬜ « à revérifier » de la recette.
4. ✅ Raison écrite dans `C:/Users/Frank/.claude/nuit/etat/Kablix.2026-12-14.bloque`.
5. ℹ️ Lot sans code : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.

---

# v2026.10.0.117 (Kompix Editor) — Vue vide au lancement (Frank, 14/12/2026)

1. ✅ Cause : un premier modèle vide (fichier neuf) laissait la caméra à l'origine — `fit()` sortait sur boîte vide mais `framed` passait quand même à vrai — donc DANS le plan de la grille (rien de visible), et la première pièce posée n'était jamais cadrée. Ni taille nulle ni `ResizeObserver` en cause : le redimensionnement était déjà suivi.
2. ✅ Correction (`packages/kompix-editor/src/webview/main.ts`) : vue de départ (100 mm autour de l'origine, grille au sol) dès le montage et chaque fois que rien n'est visible ; `fit()` rend vrai seulement s'il a cadré un volume, et `framed` n'est levé qu'alors : la première pièce posée est cadrée.
3. ✅ Banc `npm run bench` section 0 : fichier vide ouvert dans un panneau caché (taille 0) puis montré → caméra hors de l'origine, grille visible (9,5 % des pixels), aimant posé ensuite visible (22,9 %), sans « Recadrer ». Contre-épreuve faite : 3 échecs sur l'ancien code (caméra en 0,0,0, 0 % de pixels). `npm test` 467 + 349 verts, banc tout vert (les deux contrôles araignée en échec connu passent : l'araignée est maintenant recadrée explicitement au banc).
4. ℹ️ Kablix (`src/webview/vue3d.mts`) n'a pas ce défaut : boîte vide → cadre par défaut de 100 mm, caméra posée à la création, `ResizeObserver` + `taille()` au montage. Rien à faire.
5. ℹ️ CHANGELOG (Correction, Visionneuse 3D) ; recette K17 ajoutée (`Recette mécatronique.md`).

---

# v2026.10.0.116 (Kompix Editor) — Assemblage : aperçu de la pose et type de contrainte (groupe A, lot 2) (Frank, 13/12/2026)

1. ✅ Proposition 3, aperçu avant « Appliquer » : dès les deux éléments choisis, la vue calcule la pose sur une copie du modèle (`applyConstraint` / `joinAxes` de kompix-core) et repose la pièce mobile (`built.repose`), sans rien envoyer à l'hôte. L'aperçu suit le type, le décalage et ⇅/F ; Échap ou « Annuler » rend la pose d'origine ; « Appliquer » envoie la demande (un seul pas d'annulation). Contrainte impossible : pas d'aperçu, raison dans `#cons-why`, « Appliquer » grisé.
2. ✅ Proposition 4, type choisi d'office : l'ordre de `constraintTypes` était déjà bon (face+face → face ; cercle+cercle → cercle, face ; arête+arête → arete, parallele ; arête+plan → arete-face), rien changé. Seules les liaisons ont été complétées : `linkTypes` (kompix-core, `constraints.ts`) met en tête le type déjà porté par un axe (sinon pivot), rotule seule pour un axe sans direction.
3. ✅ Proposition 5, type modifiable dans la ligne de la section « Contraintes » : liste limitée aux types compatibles (grisée s'il n'y en a qu'un). `setConstraintType` (kompix-core, `solver.ts`) + nouvelle opération `constraintOp` `{ op: 'type' }` (hôte) : un pas d'annulation, rejeu du solveur, ✓/⚠ à jour. Type refusé : modèle inchangé.
4. ✅ Tests : `packages/kompix-core/test/type-contrainte.test.ts` (5 tests), `document.test.ts` (type d'une liaison changé, annuler/refaire, refus) ; banc `npm run bench` section 23 (vraie souris, vrai clavier : aperçu, F, décalage, Échap, Appliquer, liste de la ligne) ; contre-épreuve faite : sur l'ancien code le banc échoue. `npm test` 467 + 349 verts, banc tout vert. Textes FR ajoutés.
5. ⏳ Choix faits sans Frank : l'aperçu montre la vraie pièce déplacée, pas un fantôme transparent ; message de refus sous la consigne et « Appliquer » grisé ; liste du type placée dans la ligne, dont le texte ne garde que `id : a → b` ; l'id de la liaison est gardé après un changement de type (« pivot-1 » devenu glissière) ; l'angle est perdu en glissière, rotule ou encastrement, le décalage en arête sur arête ; les repères de survol restent à l'ancienne place pendant l'aperçu ; Entrée valide déjà (formulaire).
6. ℹ️ Recette K16 ajoutée (`Recette mécatronique.md`).

---

# v2026.10.0.115 (Kompix Editor) — Assemblage : pièce fixe et inversion du sens (groupe A, lot 1) (Frank, 13/12/2026)

1. ✅ Proposition 1, « Fixer » : punaise 📌 sur chaque ligne de pièce de l'arbre (`pinButton` dans `packages/kompix-editor/src/webview/main.ts`), case « Pièce fixe » (`#ins-fixe`) dans l'inspecteur. Les deux envoient l'opération existante `constraintOp` `{ op: 'fixe' }` (`setPieceFixed` de kompix-core) : un pas d'annulation, format inchangé (`fixe: true` sur la pièce).
2. ✅ Marquage façon « Ground » : punaise pleine sur la pièce fixe ; punaise estompée sur la première pièce quand aucune n'est fixe et que l'ensemble porte des contraintes ou liaisons (pièce de base du solveur). Pièce fixe choisie : pas de poignées, message propre « Cette pièce est fixe : retirez sa punaise pour la déplacer. ».
3. ✅ Proposition 2, « Inverser » : bouton ⇅ (`#cons-flip`) et touche F dans le panneau de pose (Contraindre et Liaison), F ignoré dans un champ de saisie, bouton grisé pour une rotule. La demande porte `flip: true`.
4. ✅ kompix-core (`constraints.ts`) : face sur face et trou sur trou inversés = normale de l'élément mobile retournée, et rangée ainsi dans la contrainte (le rejeu du solveur retrouve le même côté sans champ neuf). Arête, parallèle, arête sur face et liaisons : l'autre rotation des 24 (`cubeRotationSided`), relue stable au rejeu (le solveur garde la rotation la plus proche ; `linkPose` accepte les deux sens d'axe). Aucun champ ajouté au format.
5. ✅ Tests : `packages/kompix-core/test/flip.test.ts` (5 tests, rejeu stable) ; banc `npm run bench` section 22 (vraie souris sur la punaise, la case, ⇅ ; vraie touche F) ; contre-épreuve faite : sur l'ancien code le banc échoue. `npm test` 462 + 348 verts, banc tout vert.
6. ⏳ Choix faits sans Frank : punaise visible seulement au survol (sauf pièce fixe et pièce de base) ; arête sur face inversée = plus petit quart de tour qui passe le corps de l'autre côté du plan (pas forcément un demi-tour) ; touche F choisie (libre dans la vue).
7. ℹ️ Recette K15 ajoutée (`Recette mécatronique.md`).

---

# v2026.10.0.114 (Kompix Editor) — Nouvelle icône (Frank, 13/12/2026)

1. ✅ Source unique `docs/img/icone kompix editor.png` (1024 px, fond transparent) ajoutée au dépôt, jamais modifiée. Dérivés produits par script : `packages/kompix-editor/scripts/icones.py` (PIL, recadrage sur le dessin, réduction Lanczos).
2. ✅ `media/icon.png` 256 px remplacé (place de marché, liste des extensions).
3. ✅ Barre d'activité : `media/activitybar.png` 48 px (la doc VS Code accepte tout format d'image ; seul l'alpha sert, en masque à la couleur du thème). Gain ×2,5 sur l'alpha : sans lui, axes et cube en pointillés presque invisibles à 24 px ; avec, puce + trois axes + cube lisibles. Même dessin, aucun trait ajouté.
4. ✅ `media/kompix-editor.ico` remplacé : 7 tailles (16, 24, 32, 48, 64, 128, 256), association Windows des `.kompix` / `.model3d.json` (relancer la commande « Associer » pour la voir dans l'Explorateur Windows).
5. ✅ Onglet de la visionneuse : `panel.iconPath` = `media/icon-32.png` (couleur). Explorateur : langage `kompix` (extension `.kompix`) avec la même icône, montrée quand le thème d'icônes n'en a pas.
6. ℹ️ `.model3d.json` : pas d'icône d'Explorateur. Déclarer un langage pour `*.model3d.json` le sortirait du mode JSON (coloration, validation) en éditeur texte.
7. ✅ Déplacés dans `kompix_editor/A Examiner/` (plus utilisés) : `packages/kompix-editor/media/activitybar.svg` (cube provisoire, 0,4 Ko), `kompix-editor.ico` et `kompix-editor.png` de la racine (sources de l'ancienne icône, v2026.10.0.13).
8. ✅ `manifest.test.ts` : test des usages (icon.png, activitybar.png, icône de langage, onglet, .ico à 7 images). 348 tests verts.
9. ✅ Planche de contrôle 16/24/32 px (masque clair sur fond sombre, masque sombre sur fond clair, couleur) : `V:/Temp/claude/2b8d244f2998f3d0/810e9bba-ab40-4342-9fee-8ac28a101cdf/scratchpad/controle-icone.png`. À 16 px : la puce reste, les traits fins s'effacent.
10. ⏳ Frank : vérifier l'icône d'onglet (effet de `iconPath` sur un éditeur personnalisé non vérifié en vrai VS Code) et la barre d'activité après rechargement.

---

# Nuit du 12/12/2026 (suite) : plus aucun lot faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : liste de Frank toute ✅ (à vérifier par lui) ; point 3 (recette) tout ✅, à revérifier ; recette K14 et B2.4 déjà recopiées ; D7c (fin de course) sans dessin ni simulation précisée ; D9 / C6 suspendus ; dernier composant importé `relais` ⏳ (SANYOU SRD du dossier ≠ OMRON G5V du paquet : nouvelle référence ou remplacement, choix de Frank) ; B2.4 : choix (a) (b) (c) ouverts.
2. ⏳ **Frank** : [A] trancher le relais SANYOU / OMRON / [B] dessiner le fin de course (2D) et préciser sa simulation pour D7c / [C] dérouler les ⬜ « à revérifier » de la recette (parties A, B, K14).
3. ✅ Raison écrite dans `C:/Users/Frank/.claude/nuit/etat/Kablix.2026-12-12.bloque`.
4. ℹ️ Lot sans code : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.

---

# Nuit du 12/12/2026 : recette K14, étapes des lots Kompix Editor .104 à .108 recopiées (lot sans code)

1. ℹ️ **Choix** : aucun ⬜ faisable côté Kablix (D7c attend le dessin du fin de course, D9 suspendu, recette à revérifier par Frank) ; `Recette mécatronique.md` n'est plus modifiée chez Frank → les étapes « À recopier dans la recette » des lots v2026.10.0.104, .105 et .106 deviennent faisables.
2. ✅ Recette : partie **K14** neuve (arbre des pièces) — K14.1 suppression d'une pièce (billes, axe, liaisons ; .104), K14.2 renommer / supprimer un ensemble, ensemble « (vide) » (.105), K14.3 cases bleues (pièces) / orange (liaisons) sur `kompix_editor\docs\exemples\araignee-assemblee.model3d.json` (.106), K14.4 barre d'activité, « Nouveau volume 3D », fichier vierge (.108, ajout : aucune étape n'existait). Toutes ⬜ « à vérifier ».
3. ℹ️ Lot sans code : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.

---

# v2026.10.0.113 (Kompix Editor) — Recette B : B2.4, ruban de LED en spirale (Frank, 11/12/2026)

1. ✅ **Constat** (« on ne doit pas voir des carrés tournés mais une spirale continue avec dessus les carrés des LED […] une neopixel dupliquée sur un ruban en spirale ») : le volume calculé du ruban était une suite de bandes 12 × 12 tournées (`ruban-k`), une par LED, avec un pavé 8 × 8 allumé entier ; il était aussi en miroir du dessin (Y du dessin gardé vers le bas).
2. ✅ **Volume refait** (`kompix_editor/components/source/led-strip/shape.mjs`) : UN ruban continu `ruban` (contour de bande calculé le long d'une spirale d'Archimède, substrat noir `#1f1f1f`, 0,5 d'épaisseur, décor), une LED 5050 `led-k` blanche 5 × 5 × 1,6 par pixel posée à plat et alignée sur le ruban, coiffée de son hublot `hublot-k` (seul allumé), connectique au bout du ruban côté entrée. LED 0 = entrée, à l'extérieur, au nord vu de dessus (Y au nord : plus de miroir). Nombre de LED inchangé (propriété `leds`, 10 par défaut). Dessin 2D inchangé (copie de Kablix, contrôlé au px près).
3. ✅ Hublot : `shape.mjs` est autonome (exécuté seul dans le paquet), il porte une copie de `scripts/hublot.ts` ; le test vérifie l'égalité pièce par pièce avec `hublot()` et passe le contrôle commun `test/hublot-check.ts`.
4. ✅ Tests `led-strip.test.ts` : un seul ruban, contour qui ne se recoupe pas, quatre coins de chaque LED sur le ruban, LED posées dessus, pas de 60 LED/m, hublots, aucune collision (1, 10, 60 LED), LED 0 au nord. `npm test` : 3 échecs connus (`araignee.model3d.json` modifié chez Frank) ; `npm run bench` : ruban vert, 2 échecs connus (iso3d, face HAUT). Paquet refabriqué en version `2026.12.0` (Béta gardé ; aide et dessin identiques à l'octet). Doc bibliothèque, CHANGELOG. `.vsix` construit, non installé (mode nuit).
5. ℹ️ Cotes choisies sans Frank (ruban WS2812B 60 LED/m du commerce) : pas 1000/60 = 16,67 mm le long de l'arc, ruban 10 mm, écart entre tours 12 mm (jour de 2 mm), LED du bout au rayon 20 mm (en dessous, les LED du centre se serrent trop), substrat noir pour trancher sur les LED blanches, connectique 8 × (2,5 × pattes + 3) × 3 mm. Volume aux cotes réelles, sans lien d'échelle avec le dessin (comme la NeoPixel seule).
6. ⏳ Frank : choix laissés ouverts. **(a)** « ne s'ouvre pas comme les autres » : le ruban reste une forme CALCULÉE (réglable par le nombre de LED, volume en lecture seule) ; l'anneau, la matrice et la NeoPixel ont un volume FIGÉ (pièces modifiables) — [A] garder calculé (fait) / [B] figer un volume de 10 LED (plus de propriété `leds` en 3D). **(b)** Couleur du substrat : [A] noir (fait) / [B] blanc, comme le ruban du dessin 2D. **(c)** LED : [A] boîtier 5 × 5 × 1,6 dessiné (fait) / [B] vrai maillage KiCad de la NeoPixel (à ranger dans le paquet, demande que la forme calculée sache lire un maillage du paquet).

---

# Nuit du 12/12/2026 : B2.4 débloqué, consigne Kompix Editor déposée (lot sans code)

1. ℹ️ **Constat** : `kompix_editor\components\led-strip.kompix` n'est plus modifié chez Frank (revenu à la version enregistrée, 10 LED). B2.4 (ruban en spirale) redevient faisable ; c'est un lot Kompix Editor.
2. ✅ Consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.74.md` déposée (B2.4 seul ; cotes d'un ruban WS2812B du commerce si Frank n'en donne pas).
3. ℹ️ Côté Kablix, rien de neuf : D7c attend le dessin du fin de course, D9 suspendu, recette à revérifier par Frank.
4. ℹ️ Lot sans code : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.

---

# Nuit du 11/12/2026 : plus aucun lot faisable sans Frank (lot sans code)

1. ℹ️ **Constat** : liste de Frank toute ✅ ; point 3 (recette) tout ✅, à revérifier par Frank ; D7c (fin de course) sans dessin dans `Composants2D.svg` ni simulation précisée ; D9 suspendu ; côté Kompix Editor, B2.4 (ruban en spirale) attend `kompix_editor\components\led-strip.kompix`, modifié chez Frank et non enregistré (déjà noté dans `nuit/etat/kompix_editor.2026-12-11.bloque`).
2. ⏳ **Frank** : [A] enregistrer ou mettre de côté sa version de `led-strip.kompix` pour débloquer B2.4 / [B] dessiner le fin de course (2D) et préciser sa simulation pour D7c / [C] dérouler les ⬜ « à revérifier » de la recette.
3. ✅ Raison écrite dans `C:/Users/Frank/.claude/nuit/etat/Kablix.2026-12-11.bloque`.
4. ℹ️ Lot sans code : ni `buildNumber`, ni CHANGELOG, ni `.vsix`.

---

# v2026.10.0.112 (Kompix Editor) — Recette B : B1.7, B4.4, B7.5 réécrites pour être faisables sans deviner (Frank, 11/12/2026)

1. ✅ **B1.7** (« je ne sais pas comment faire un assemblage ») : la ligne renvoie à un tableau neuf « B1.7 en détail » (B1.7a à B1.7h, colonnes Faire / Attendu) : châssis seul (axes, « Ajouter un axe » sur un trou d'équerre et sur un côté de la plaque), puis assemblage de zéro — « Nouveau volume 3D » par la barre d'activité, insertion par double-clic dans la Bibliothèque, moteur monté par « Contraindre » trou sur trou (deux fois), roue par « Liaison » Pivot `moyeu` → `roue-gauche`, export SVG et STL de la plaque par la palette.
2. ✅ **B4.4** (« je ne sais pas quoi faire ») : cache d'OpenCascade = `%APPDATA%\Code\User\globalStorage\electropol-fr.kompix-editor\occt\0.0.23` ; le vider en RENOMMANT le dossier (rien de perdu), après avoir fermé les fenêtres qui l'ont déjà chargé (instance gardée en mémoire pour la session) ; refus = « Annuler » à la modale. Même manœuvre indiquée pour B4.2 et B4.5.
3. ✅ **B7.5** (« pas compris ») : « plan sur plan » = « Contraindre » Face sur face, dessous de la carte puis dessus de la plaque, Décalage 0, « Appliquer » ; attendu chiffré (aucune collision carte / plaque, décalage 5 → 5 mm).
4. ℹ️ Écart à l'ancien texte de B1.7 : « Moteur TT en Coaxial sur `moteur-gauche-fixation-1` » devient « Contraindre trou sur trou » (le bouton Coaxial de l'inspecteur met le CENTRE de la pièce sur l'axe, pas son trou) ; la roue va sur l'axe `roue-gauche` du châssis (centre de roue prévu, hors du châssis) et non sur l'arbre du moteur (K13.6 : roue au centre du moteur).
5. ⏳ **B2.4 (ruban en spirale) bloqué** : refabriquer `components/led-strip.kompix`, modifié chez Frank — [A] Frank enregistre ou met de côté sa version / [B] B2.4 attend. Plus aucun point faisable de la consigne : `C:/Users/Frank/.claude/nuit/etat/kompix_editor.2026-12-11.bloque` écrit, pas de consigne suivante.
6. ℹ️ Lot sans code : pas d'entrée au CHANGELOG (rien ne change pour l'utilisateur), pas de `.vsix`. `npm test` : 4 échecs connus (fichiers modifiés chez Frank hors lot).

---

# v2026.10.0.111 (Kompix Editor) — Recette B : B2.1-B2.3, hublot des LED (anneau, matrice, NeoPixel seule) (Frank, 11/12/2026)

1. ✅ **Constat** (« faire le hublot de la led ») : en simulation, toute la LED 5050 (boîtier entier) prenait la couleur ; une vraie WS2812B n'éclaire que sa fenêtre ronde de résine (Ø 3,33 mm sur la lentille du modèle KiCad).
2. ✅ **Fonction commune** `packages/kompix-core/scripts/hublot.ts` : disque `hublot-k` Ø 3,33 × 0,05, 32 côtés, pièce de décor (hors collisions), teinte éteinte `#d9d2b8` (résine claire), qui porte `pixel` = k ; le boîtier `led-k` ne s'allume plus.
3. ✅ `led-ring` et `neopixel-matrix` : boîtiers renommés `led-k` (maillages `…-led-k.glb`), hublot posé sur le dessus de chaque LED. `neopixel` : `pixel-0` → `led-0`, hublot posé sur la lentille KiCad au fond de la cavité (Z 1,225, relevée sur la face de couleur unique du corps). Trois paquets refabriqués en version `2026.12.1` (Béta gardé).
4. ✅ Tests : contrôle commun `test/hublot-check.ts` (un hublot par LED, dans l'ordre, centré, posé, Ø 3,33, décor) dans les tests des trois composants ; boîtes mises à jour (anneau z 3,45, matrice z 3,12). Banc `npm run bench` : essai des LED du volume vert.
5. ✅ Doc `docs/bibliotheque.md` (versions, paragraphe hublot) et `components/source/neopixel/SOURCE.md` ; CHANGELOG (Modification, Composants électroniques).
6. ✅ Recette B2.1, B2.2, B2.3 remises à ⬜ « corrigé v2026.10.0.111 ».
7. ⏳ Reste de la consigne (B2.4 ruban en spirale, réécriture B1.7/B4.4/B7.5) : consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.73.md` déposée.
8. ℹ️ `npm test` : 4 échecs connus (fichiers modifiés chez Frank hors lot). `.vsix` construit, non installé (mode nuit).

---

# v2026.10.0.110 (Kompix Editor) — Recette B : B7.2, boutons Supprimer aux couleurs du thème (Frank, 11/12/2026)

1. ✅ **Constat** : « Supprimer la pièce » / « Supprimer l'axe » = texte `errorForeground` sur le fond gris des boutons secondaires. Contraste mesuré : 4,44 en sombre, **1,37** en clair (Light+ : `#a1260d` sur `#5f6a79`).
2. ✅ **Correction** (`packages/kompix-editor/media/viewer.css`, classe `button.danger`) : texte `--vscode-errorForeground`, cadre 1 px `--vscode-inputValidation-errorBorder`, fond transparent (celui du panneau), `--vscode-inputValidation-errorBackground` au survol, gras.
3. ✅ Banc `npm run bench` : contraste ≥ 4,5 et cadre présent, thème sombre et clair (couleurs réelles de Light+). Contre-épreuve (ancien `viewer.css`) : le banc tombe. Deux échecs du banc déjà là avant le lot (boîte three.js = iso3d, face HAUT), tous deux liés à `araignee.model3d.json` modifié chez Frank.
4. ✅ `npm test` : 4 échecs connus (fichiers modifiés chez Frank hors lot) ; typecheck, build, paquet. CHANGELOG (Modification, Inspecteur).
5. ✅ Recette B7.2 remise à ⬜ « corrigé v2026.10.0.110 ».
6. ⏳ Reste de la consigne (B2.1-B2.3, B2.4, réécriture B1.7/B4.4/B7.5) : consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.72.md` déposée.
7. ℹ️ `.vsix` construit, non installé (mode nuit).

---

# Consigne Kompix Editor avalée par le lanceur, redéposée (nuit du 11/12/2026, lot sans code)

1. ℹ️ **Choix** : aucun ⬜ faisable côté Kablix (point 3 tout ✅ et à revérifier par Frank ; D7c ⏳ simulation du fin de course à préciser ; D9 suspendu). Reste le point 3.24, côté Kompix Editor.
2. ✅ **Constat** : la consigne `kompix_editor.md` redéposée par le lot Kompix Editor v2026.10.0.109 (B7.2, B2.1-B2.3, B2.4, réécriture B1.7/B4.4/B7.5) n'a jamais tourné. Le lanceur (`nuit.mjs`, ligne 226) renomme le fichier de la consigne vers `fait/` APRÈS la session ; la session l'avait recréé sous le même nom, c'est donc la nouvelle consigne qui est partie dans `fait/` (`1797017744412-kompix_editor.md`, 20:35).
3. ✅ Consigne recopiée en `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.71.md` ; elle impose à la suivante un nom numéroté (`kompix_editor.72.md`).
4. ⏳ **Frank** : défaut du lanceur à corriger dans `C:/Users/Frank/.claude/nuit/nuit.mjs` — [A] ranger la consigne dans `fait/` AVANT de lancer la session ; [B] ne la ranger que si son contenu n'a pas changé pendant la session. Pas touché de nuit (hors projet).
5. ℹ️ Lot sans code : pas de `buildNumber`, pas de `.vsix`, pas de CHANGELOG.

---

# v2026.11.5.458 — Recette B5.1 : `.projix` réécrit par Kompix Editor relu par l'onglet ouvert (nuit du 11/12/2026)

1. ℹ️ **Choix** : liste de Frank toute ✅ ; seul ⬜ faisable côté Kablix = point 3.23 (B5.1).
2. ✅ **Reproduction** : projet à Uno seule + `robot-mini.step` converti comme `importStepIntoProjix` (kompix-core `stepToSystem` + `writeProjixSystem`), rendu par `_capture-vue3d.mjs` : les 5 pièces s'affichent. La chaîne de lecture est saine. Cause retenue : la recette B4 fait enregistrer le projet depuis Kablix, l'onglet reste ouvert ; rouvrir le `.projix` ne fait que montrer cet onglet (éditeur personnalisé déjà ouvert), Kablix ne relisait jamais un fichier modifié dehors → ancien schéma, pas de bouton 3D, « rien que la carte posée ». Pire : Enregistrer regravait l'ancien état et effaçait le montage importé.
3. ✅ **Correction** (`src/panel.ts`) : la surveillance du `.projix` (déjà posée pour la suppression) écoute aussi `onDidChange` → `projetModifieDehors`. Empreinte SHA-1 du dernier contenu lu ou écrit (posée AVANT l'écriture : notre propre enregistrement est reconnu). Contenu neuf + projet propre → rechargé en entier, message « … a été modifié en dehors de Kablix et vient d'être rechargé ». Projet modifié dans l'atelier → schéma gardé, seul `system.json` repris, message `systeme` à la webview (bouton 3D), avertissement. Archive illisible (écriture en cours) ignorée jusqu'à la notification suivante.
4. ✅ Banc `verify:systeme` étage D (9 contrôles) : 68/68. Contre-épreuve (ancien `panel.ts`/`sim.mts`) : le banc tombe.
5. ✅ Texte FR (`bundle.l10n.fr.json`), fiche [3D-view.md](docs/fr/3D-view.md), CHANGELOG (Correction, Projets), recette B5.1 remise à ⬜ « corrigé v458 ».
6. ⏳ ES/ZH des deux messages : avant publication.
7. ⏳ Frank : si l'onglet était FERMÉ quand il a rouvert le projet, c'est un autre défaut — le dire dans B5.1.
8. ℹ️ `.vsix` construit, non installé (mode nuit).

---

# v2026.10.0.109 (Kompix Editor) — Recette B : B7.1, dialogues filtrés sur `.model3d.json` (Frank, 11/12/2026)

1. ✅ **Ouvrir** (`kompixEditor.open`) : premier filtre = volumes `.model3d.json` (affiché d'office), second = paquets `.kompix`. Un `.json` ordinaire choisi quand même est refusé avec un message (« … n'est pas un fichier Kompix »).
2. ✅ **Nouveau volume 3D** : filtre `.model3d.json`, nom complété (`robot` / `robot.json` → `robot.model3d.json`).
3. ✅ **Enregistrer sous** : commande neuve `kompixEditor.saveAs`, Ctrl+Maj+S (Cmd+Maj+S sur Mac) quand la visionneuse est active, et dans la palette. Boîte filtrée selon le genre du document (`.model3d.json` ou `.kompix`), suffixe complété, maillages recopiés à côté ; l'original est rendu à son état disque et fermé, la copie s'ouvre à sa place (comme VS Code). Même nom choisi → simple Enregistrer.
4. ℹ️ « Enregistrer » (Ctrl+S) n'ouvre pas de boîte : le fichier a déjà son nom. Le menu Fichier › Enregistrer sous de VS Code garde sa propre boîte, sans filtre : une extension ne peut pas la remplacer, seul le raccourci est repris.
5. ℹ️ macOS : son dialogue ne filtre que sur la dernière extension ; le filtre y est `json`, le contrôle au retour refuse les `.json` ordinaires.
6. ✅ Tests : module pur `src/file-names.ts` + `test/file-names.test.ts` (6) et raccourci dans `manifest.test.ts`, 10/10 ; typecheck, build, paquet. `npm test` : 4 échecs connus, tous sur les fichiers modifiés chez Frank hors lot (`araignee.model3d.json` des fixtures, `components/led-strip.kompix`).
7. ✅ Recette B7.1 remise à ⬜ « corrigé v2026.10.0.109 ».
8. ⏳ Reste de la consigne (B7.2, B2.1-B2.3, B2.4, réécriture B1.7/B4.4/B7.5) : consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` redéposée.
9. ℹ️ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.457 — Recette du 11/12 : radar A8.2 retourné, A8.1 réécrite, saisies converties (nuit du 11/12/2026)

1. ℹ️ **Choix** : liste de Frank toute ✅ ; retours de recette du 11/12 (enregistrement 8e30327) pas encore lus. Partie A (Kablix) traitée ici, partie B confiée à Kompix Editor.
2. ✅ **A8.2 — cause** : rendu vérifié en Chrome sans fenêtre (vue de dessus et vue par défaut). Le capteur visait bien le mur à 90° (−Y, 23,7 cm lus), mais dans la vue par défaut (côté AVANT) le mur paraît à gauche et le capteur semble regarder la caméra : impossible de voir qu'il vise le mur.
3. ✅ **A8.2 — correction** (`scripts/_exemples-meca.mjs`) : capteur retourné de 180° (rot Y −90° au lieu de +90°), boîte à X = −160..−120, mur à Y = +250..+260 : à 0° la boîte, à 90° le mur DERRIÈRE le servo, face à la caméra, à 180° le vide. `radar-ultrason.projix` régénéré. Image de la recette [A8.2.webp](docs/img/recette/A8.2.webp) (servo à 90°), ajoutée à `_capture-vue3d.mjs --recette`.
4. ✅ **Banc** `verify-exemples-meca` : contrôle neuf du sens du rayon (−X à 0°, +Y à 90°) ; distances attendues remises au paquet `hcsr04` actuel (rayon parti à 13 mm de l'axe : 10,7 et 23,7 cm, l'ancien 10,6 / 23,6 datait du volume dessiné). Sur une copie régénérée hors dépôt : 58/59, seul échec connu `robot-step : programme à côté du projet` (copie réenregistrée par Frank, ⏳6 de v453). Contre-épreuve (ancien générateur) : le contrôle du sens tombe.
5. ✅ **Recette** : A8.2 réécrite (Attendu, image) et remise à ⬜ « corrigé v457 » ; A8.1 ❓ réécrite (survol = bulle nom/rôle/repère ; la commutation est celle d'A7.2, déjà ✅) ; 33 saisies `ok`/`nok`/`??` des parties A et B remplacées par ✅/❌/❓, constats de Frank gardés mot pour mot.
6. ✅ Consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` déposée pour la partie B (point 3.24).
7. ⏳ B5.1 ❌ (Kablix, point 3.23) : prochain lot.
8. ✅ Tests : typecheck, build. Fiche [3D-view.md](docs/fr/3D-view.md) juste telle quelle (10 cm / 23 cm / 400 cm). CHANGELOG inchangé : l'exemple radar n'est pas encore publié, l'entrée « quatre projets d'exemple » le couvre.
9. ℹ️ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.456 — Vue 3D : carte du schéma → paquet 3D de Kompix Editor (nuit du 11/12/2026)

1. ℹ️ **Choix** : liste de Frank toute ✅ (attend ses vérifications) ; lot pris = ⏳9 de v2026.10.0.87 (« relier les BoardIds `uno`/`mega`/`pico` aux types de paquet »), recopie Kablix de la priorité du 07/12 (assemblage).
6. ⏳ Frank : Pico W, Pico 2, Pico 2 W prennent le paquet `pico` (même empreinte) ; paquets séparés à décider (⏳10 de v2026.10.0.87). Nano : pas de paquet.
7. ⏳ Aucun démonstrateur ne pose encore la carte dans `system.json` (pièce `ref: 'U1'`, type `uno`) : à ajouter avec la commande d'export de Kompix Editor (⏳6 de v455), ou à la demande de Frank dans `_exemples-meca.mjs`.
8. ℹ️ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.455 — Ensemble de Kompix Editor → système simulable dans Kablix (nuit du 11/12/2026)

1. ℹ️ **Choix** : liste de Frank toute ✅ (attend ses vérifications) ; lot pris = ⏳7 de v454 (« champ `kompix` des pièces, `liaisons`/`contraintes` d'un `model3d.json` vers `buildKinematics` »), priorité du 07/12 (assemblage) avant les composants importés (`relais`).
3. ✅ **Règle prise côté Kablix** : une pièce calée par contrainte et enfant d'aucune liaison est ENCASTRÉE dans la pièce restée fixe (première contrainte seulement). Sans elle, le servo du genou de l'araignée ne suit pas le fémur (tibia en l'air). ⏳ À reporter dans kompix-core (`assemblySystem` ignore les contraintes) : consigne à écrire quand un lot Kompix Editor la portera.
6. ⏳ Pas encore branché dans l'interface : la commande qui écrit ce document dans un `.projix` (import ou export) attend la décision de Frank (⏳ « commande d'export » de D1). Rôles de simulation (`servo:S1`…) et repères du schéma à donner aux pièces : à prévoir avec elle.
7. ℹ️ Rien de visible pour l'utilisateur : pas de CHANGELOG. `.vsix` construit, non installé (mode nuit).

---

# v2026.10.0.108 (Kompix Editor) — Ergonomie : barre d'activité, Nouveau, led-strip (Frank, 10/12/2026)

1. ✅ Lancement par la barre d'activité : icône Kompix Editor (cube, `packages/kompix-editor/media/activitybar.svg`), vue « Démarrer » à trois boutons : Nouveau volume 3D, Ouvrir…, Importer un assemblage STEP…. Rien d'autre dans la vue (Bibliothèque et import de pièces restent dans l'éditeur).
2. ✅ « Nouveau » : commande `kompixEditor.newModel3d` (palette et bouton de la vue) — dialogue d'enregistrement (`nouveau-volume.model3d.json` dans le premier dossier de l'espace de travail), nom complété en `.model3d.json`, volume à UN ensemble vide nommé d'après le fichier (`robot.model3d.json` → ensemble `robot`), ouvert dans la visionneuse. Cœur : `blankModel3d` / `assemblyNameOfFile` (`kompix-core/src/mesh.ts`).
3. ✅ Fichier vierge : un `.model3d.json` de 0 octet (créé à la main dans l'Explorateur) s'ouvre comme un volume neuf, plus d'erreur « illisible ». Un `.kompix` vide reste une erreur (il faut un manifeste).
4. ✅ Commande `kompixEditor.open` « Ouvrir dans Kompix Editor… » : un ou plusieurs `.kompix` / `.model3d.json`.
5. ✅ Tests : `blank-model.test.ts` (cœur), `document.test.ts` (fichier vierge), `manifest.test.ts` (textes EN/FR de chaque clé, commandes enregistrées, icône présente, boutons de la vue). Textes EN + FR (`package.nls*.json`, `bundle.l10n.fr.json`), CHANGELOG. Pas de geste de souris neuf (boutons natifs de VS Code) : pas de banc souris ; visionneuse non touchée : pas de `npm run bench`.
6. ℹ️ **Pourquoi led-strip ne s'ouvre pas comme moteur-dc** : `moteur-dc.kompix` porte un volume FIGÉ (`model3d.json` dans le paquet) → éditeur 3D complet, pièces modifiables. `led-strip.kompix` (comme `meca/roue.kompix`) porte une forme CALCULÉE (`shape.mjs`, champ `shape` du manifeste) → volume en lecture seule, recalculé à chaque changement de propriété ; panneaux Propriétés + Forme 2D + 3D, outils d'édition masqués. led-strip ajoute à roue : pattes (GND, 5V, DIN) et ancre dans la Forme 2D, ligne de simulation (`led-chain`) et bouton de test des LED ; il n'a aucun axe (`axes: {}`), roue a `moyeu`. Chargé dans `PoseDocument` : aucune erreur. **Pas un défaut d'ouverture, un choix de conception** — rien corrigé.
7. ℹ️ Ta copie locale de `kompix_editor/components/led-strip.kompix` (non enregistrée, hors lot) passe `leds` de 10 à 12 : elle ne change pas l'ouverture, mais fait échouer `led-strip.test.ts` (attend 10). De même ta `araignee.model3d.json` locale (fixture) fait échouer 3 tests araignée. Suite : 454/457 et 339/340, les 4 échecs viennent de ces deux fichiers seuls.
8. ⏳ Choix d'ergonomie pour Frank : **(a)** led-strip modifiable comme moteur-dc ? [A] garder la forme calculée (réglable par propriétés, lecture seule) / [B] figer un volume (pièces déplaçables, plus de recalcul). **(b)** Contenu de la vue de la barre d'activité : [A] boutons seuls (fait) / [B] y ajouter la liste de la bibliothèque (`.kompix` ouvrables d'un clic) et/ou les fichiers récents. **(c)** « Nouveau composant `.kompix` » (manifeste, type, pattes) : [A] pas pour l'instant / [B] commande avec questions (type, nom) — à définir. **(d)** Icône : cube provisoire, à redessiner si tu veux.
9. ⏳ Autres langues (ES/ZH) : maintenance arrêtée ; EN fait dans le code et `package.nls.json`.
10. ℹ️ `.vsix` construit (`kompix-editor-2026.10.0.108.vsix`), non installé (mode nuit).

---

# v2026.11.5.454 — Vue 3D : GLB compressés (meshopt), alias palier → roulement, recopie model3d (nuit du 11/12/2026)

6. ⏳ `verify:exemples-meca` : 4 échecs venus des `.projix` réenregistrés par Frank (8e30327) — `codeFile` avec préfixe de dossier (`robot-deux-roues/robot-deux-roues.ino`, robot-step, radar-ultrason), aimant du bras à x = −13. Sans lien avec le lot : à Frank de dire si `_exemples-meca.mjs` suit ses fichiers ou l'inverse.
8. ℹ️ `.vsix` construit, non installé (mode nuit).

---

# v2026.11.5.453 — Recette : chemins des exemples précisés (Frank, 10/12/2026)

1. ✅ Point 8 de Frank : chaque chemin de `Kablix-mecatronique\Recette mécatronique.md` part désormais de la racine de son dépôt (`Kablix-mecatronique\docs\exemples\mecanique\robot-step\robot-step.projix`, `kompix_editor\components\meca\chassis-2-roues.kompix`…), parties 0, A, B et K. Ligne neuve sous « Mode d'emploi » : les deux racines complètes (`C:\- VS Code\Extensions\Kablix-mecatronique`, `C:\- VS Code\Extensions\Kablix\kompix_editor`).
2. ✅ Commandes : « depuis `Kablix-mecatronique` » pour `npm run verify:…`, `node scripts/_exemples-meca.mjs`, `node scripts/_exemple-step.mjs` ; « dans `kompix_editor/` » pour K0.2-K0.4 et `build-recette.ts` (K9.1).
3. ✅ Chaque fichier cité vérifié sur disque. Précisions au passage : `aimant-uno` et `hall-uno` sont des dossiers (chemin du `.projix` donné) ; `Servo-sg90.step` est dans `components\imports\0-Réserve\servo\`, `WC1602A.step` dans `components\imports\lcd\`, `608zz_ball_bearing.stl` dans `components\imports\meshes\` ; le script `associer-kompix-windows.ps1` est dans `kompix_editor\packages\kompix-editor\outils\` (K1.8).
4. ✅ todo.md, liste « À faire » : seul chemin ambigu (`led-element.mts`, point 6) préfixé par `Kablix-mecatronique`. Journal non réécrit.
5. ℹ️ Cases Résultat et constats de Frank inchangés, mot pour mot. Liens Markdown relatifs (images `docs/img/recette/…`) gardés : ils doivent rester relatifs pour s'afficher.
6. ⏳ À vérifier par Frank : relire la recette.
7. ℹ️ Lot sans code : pas de `.vsix`, pas de CHANGELOG (document interne).
8. ℹ️ Point 2 (ergonomie Kompix Editor) : consigne `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.70.md` déposée.

---

# v2026.11.5.452 — LED : coût des halos en simulation (Frank, 10/12/2026)

1. ✅ Relevé de l'existant : halo en flou SVG sur la LED, la LED RGB et les NeoPixel ; `drop-shadow` CSS sur l'anneau, le bandeau et la LED de la Pico ; aucun halo sur le bargraphe ni le 7 segments. LED actualisées une fois par image (`renderTick`), moteur dans un Worker par défaut.
2. ✅ Banc de mesure `scripts/bench-halos-led.mjs` (Chrome piloté en CDP, vraie `<kablix-led>` + 4 variantes en sous-classes, rien dans `src/`) : 1/10/60/300 LED, tout-ou-rien et PWM, moteur factice en Worker ou sur le fil principal, rendu logiciel et GPU.
3. ✅ Document [docs/etude-halos-led.md](docs/etude-halos-led.md) : méthode, tableaux, ce qui coûte, 6 propositions classées.
4. ℹ️ Chiffres clés : vitesse de simulation intacte en réglage par défaut (Worker), toutes variantes. Jusqu'à 60 LED, halos gratuits (55-60 images/s). À 300 LED, halo actuel 9-29 images/s, dégradé radial 35-60, calque `<canvas>` 53-60. À 300 LED en PWM, lit et le style seuls prennent déjà 10 ms par image.
5. ℹ️ Recommandation : arrondir la luminosité au 1/32 (gratuit), puis halo en dégradé radial à la place du flou SVG, réutilisé pour donner un halo au bargraphe et au 7 segments ; calque `<canvas>` en réserve (> 150 LED).
6. ⏳ Frank choisit les propositions. Rien de changé dans le rendu livré ; pas de CHANGELOG (document d'étude), pas de `.vsix`.
7. ℹ️ Premier essai du banc bloqué : `${TRANCHE}` resté littéral dans la source du Worker (Worker mort en silence) ; corrigé, le Worker s'arrête seul à l'échéance, délai dépassé à 5 s.

---

# v2026.10.0.107 (Kompix Editor) — Assemblage : propositions de contraintes façon logiciels 3D (Frank, 10/12/2026)

1. ✅ **Document** : `C:/- VS Code/Extensions/Kablix/kompix_editor/docs/propositions-contraintes-assemblage.md` — comparatif (FreeCAD Assembly, A2plus, Assembly4, SolidWorks, Fusion, Onshape, Inventor, Solid Edge), relevé de l'existant, 17 propositions chiffrées (gain, effort, risque), recommandation.
2. ℹ️ **Ce qui revient partout** : un repère par pièce + un type de liaison qui dit ce qui reste libre ; aperçu, inversion du sens, type déduit des éléments choisis ; pièce de base fixe marquée ; tirer une pièce pour tester ; butées min / max ; animation d'une liaison ; liaison en trop désignée.
3. ℹ️ **Manques relevés dans Kompix Editor** : pièce fixe sans contrôle dans la vue (cœur et hôte prêts) ; ni aperçu, ni inversion, ni changement de type après coup ; 24 quarts de tour seulement ; degrés de liberté non affichés ; pas de butées ; angle de pivot à la main, pont vers la cinématique (`assemblySystem`) appelé par les seuls tests ; deux vocabulaires de liaison côte à côte (pastille d'axe / liaison entre pièces).
4. ⏳ **Groupe A (gain net, effort faible) — recommandé en premier, deux lots** : 1 bouton « Fixer », 2 inverser le sens pendant la pose ; puis 3 aperçu avant « Appliquer », 4 type choisi d'office, 5 type modifiable dans la ligne.
5. ⏳ **Groupe B (effort moyen)** : 6 mouvements restants affichés, 7 butées min / max (recommandé), 8 animer une liaison (recommandé, après 7), 9 tirer pour tester, 10 contrainte en trop désignée, 11 liaison « telle que posée » (imports STEP).
6. ⏳ **Groupe C (gros chantiers)** : 12 vocabulaire de liaison unique (à trancher tôt), 13 pilotage par la simulation (servo → pivot, le but de la piste, après 7 et 8), 14 liaisons couplées, 15 orientations quelconques (risque fort, à repousser), 16 repère complet par axe, 17 sous-ensembles (à repousser).
7. ⏳ **Frank choisit** les propositions et l'ordre. Recherche faite sur sources publiques ; wiki FreeCAD et aide SolidWorks illisibles en lecture automatique (miroir du wiki, article de revendeur) : cases « ? » du comparatif non vérifiées.
8. ℹ️ Lot sans code : pas de test, pas de `.vsix`, CHANGELOG inchangé (document interne). buildNumber `2026.10.0.107`.
9. ℹ️ Point 7 (halos des LED) : relève de Kablix, consigne `C:/Users/Frank/.claude/nuit/a-lancer/Kablix.68.md` déposée.

---

# v2026.10.0.106 (Kompix Editor) — Arbre : cases de pièce et de liaison en couleurs distinctes (Frank, 10/12/2026)

1. ✅ **Vue** (`packages/kompix-editor/src/webview/main.ts`, `buildList`) : classe `piece__box` sur la case d'une pièce, `axis-row__box` sur celle d'une liaison. Les autres cases (barre d'outils, inspecteur) sont inchangées.
2. ✅ **Styles** (`packages/kompix-editor/media/viewer.css`) : `accent-color` par deux variables, `--kx-box-piece: #1976d2` (bleu) et `--kx-box-liaison: #ef6c00` (orange). Teintes fixes, moyennes, lisibles sur fond clair et sombre ; l'orange ne se confond ni avec les icônes de liaison (bleu pivot, rouge rotule, vert linéaire) ni avec l'accent bleu du thème.
3. ⏳ **Choix fait sans Frank** : bleu pour les pièces, orange pour les liaisons. Autres teintes voulues (par exemple la couleur du genre de liaison sur chaque case) → les deux variables en tête de bloc suffisent.
4. ✅ **Banc** (`npm run bench`, étape « 4 bis ») : `getComputedStyle(...).accentColor` différent pour les deux cases, puis pixels réels d'une capture de chaque case cochée (bleu / orange), en thème sombre et en thème clair simulé ; captures `node_modules/.cache-bench/cases-sombre.png` et `cases-clair.png` relues. Contre-épreuve faite : sans les changements de `main.ts` et `viewer.css`, le banc échoue.
5. ✅ **Tests** : `npm test` et banc verts hors échecs connus (led-strip, trois araignée, « boîte three.js = iso3d », « face HAUT »). `.vsix` `kompix-editor-2026.10.0.106.vsix` construit, non installé (nuit). CHANGELOG : Modification, thème « Arbre des pièces ».
6. ✅ **Recopié dans la recette (K14.3, nuit du 12/12)** — ancien ⏳ « À recopier dans la recette » (partie K, `Recette mécatronique.md` modifiée chez Frank, non touchée) : « Ouvrir un modèle avec liaisons (araignée) : dans l'arbre, les cases des pièces sont bleues, celles des liaisons orange, en thème clair comme en thème sombre. »

---

# v2026.10.0.105 (Kompix Editor) — Assemblage : suppression, renommage, nom orphelin (Frank, 10/12/2026)

1. ℹ️ **Constat** : supprimer toutes les pièces d'un ensemble laissait son titre dans l'arbre, sans moyen de le retirer ni de le renommer (le titre était un simple texte).
2. ✅ **Choix fait sans Frank** : un ensemble vidé RESTE (on peut vouloir y poser des pièces), marqué « (vide) » en italique ; il se supprime explicitement (✕). Un clic sur un titre choisit l'ensemble : imports et composants insérés y vont, même vide. ⏳ Frank : préfères-tu qu'un ensemble vidé disparaisse d'office ?
3. ✅ **Modèle** (`packages/kompix-core/src/mesh.ts`, fonctions pures) : `removeAssembly` (pièces, axes, liaisons et contraintes avec lui ; le DERNIER ensemble est refusé) ; `renameAssembly` (même place dans l'ordre ; nom rogné ; refus : vide, déjà pris, plus de 64 caractères, `/`, `\`, `#` ou caractère de commande — séparateurs des clés de la vue) ; `assemblyNameError` pour vérifier sans lever. Refus porteurs d'un `code`, traduits par l'éditeur.
4. ℹ️ **Rien ne cite un ensemble par son nom** hors de la table `assemblies` : le montage passe par les familles d'axes, `.projix` et Kablix ne figent aucun nom. Seul effet : à nombre d'articulations égal, `montage()` départage la racine par ordre alphabétique — un renommage peut changer la racine dans ce cas d'égalité (noté dans `docs/format-v2.md`).
5. ✅ **Document** : `PoseDocument.removeAssembly` / `renameAssembly`, un pas d'annulation chacun (Ctrl+Z rend l'ensemble à sa place avec pièces, axes, liaisons) ; message `assemblyOp` (`protocol.ts`), traité dans `extension.ts` (refus affichés en clair).
6. ✅ **Vue** : ligne de titre avec ✎ et ✕ ; double-clic sur le nom ou ✎ → champ, Entrée valide, Échap annule, nom refusé signalé dans la ligne ; ✕ ou Suppr sur le titre choisi → confirmation dans la ligne (« Supprimer » / « Annuler », Échap annule) ; ✕ grisé quand il ne reste qu'un ensemble. État caché/isolé, liaisons forcées et sélection suivent le nouveau nom ou partent avec l'ensemble.
7. ✅ **Tests** : `assembly.test.ts` (core, nouveau), `document.test.ts`, `state.test.ts` ; banc `npm run bench` étape « 19 ter » à vraie souris et vrai clavier (double-clic réel, saisie, Entrée, Échap, Suppr, clic sur « Supprimer », Ctrl+Z, import dans l'ensemble vidé). Contre-épreuves faites : nouveaux tests et banc échouent sur l'ancien code.
8. ℹ️ Suite complète : seuls les échecs connus hors lot (`led-strip.test.ts`, trois tests araignée dus à la fixture modifiée chez Frank ; au banc « boîte three.js = iso3d » et « face HAUT »).
9. ✅ Chaînes : base EN dans le code, FR dans `l10n/bundle.l10n.fr.json`.
10. ✅ CHANGELOG (Nouveauté › Assemblage, Correction › Assemblage), `docs/format-v2.md`, buildNumber `2026.10.0.105`, `.vsix` construit (non installé, lot de nuit).
11. ✅ **Recopié dans la recette (K14.2, nuit du 12/12)** — ancien ⏳ « À recopier dans la recette » (partie K, fichier modifié chez Frank, non touché) : « ⬜ Ouvrir un `.model3d.json` à deux ensembles. Double-cliquer sur le titre d'un ensemble : un champ s'ouvre ; taper un nom déjà pris puis Entrée : refus dans la ligne ; Échap : rien ne change ; taper un nouveau nom puis Entrée : l'ensemble est renommé, à la même place ; Ctrl+Z rend l'ancien nom. Cliquer sur le titre, Suppr : confirmation dans la ligne ; Échap l'annule ; « Supprimer » retire l'ensemble, ses pièces et ses liaisons ; Ctrl+Z le rend. Avec un seul ensemble, ✕ est grisé. Supprimer toutes les pièces d'un ensemble : le titre reste, marqué « (vide) » ; le choisir puis « Importer… » : la pièce y va — v2026.10.0.105, à vérifier. »
12. ℹ️ Point 5 (couleur des cases pièce / liaison) : lot suivant, consigne `kompix_editor.66.md` déposée.

---

# v2026.10.0.104 (Kompix Editor) — Suppression d'une pièce : billes, axe et liaisons retirés avec elle (Frank, 10/12/2026)

1. ℹ️ **Cause** : dans l'arbre, les « liaisons » (pivot, rotule…) sont les AXES de l'ensemble, et les billes et pointillés de la vue sont dessinés depuis ces axes. `removePiece` (`packages/kompix-core/src/mesh.ts`) gardait exprès tout axe porté par la pièce supprimée (« reste fixe dans l'ensemble ») : pour un composant posé (moteur, roue…), ses axes de paquet restaient donc orphelins, dans la vue comme dans l'arbre et le fichier. Les liaisons entre pièces (`liaisons`, `contraintes`) tombaient déjà (`dropOrphanLinks`), sauf celles posées sur un axe du composant quand c'est l'AUTRE pièce qui reste.
2. ✅ **Correction (modèle)** : une pièce composant supprimée emporte les axes de son paquet (`kompix.axes`, portés par elle) et, via `renameKompixAxis`, les liaisons posées sur eux ; gardés si une pièce du même nom reste. La vue étant reconstruite depuis le modèle à chaque écho de l'hôte, billes, pointillés et lignes de l'arbre disparaissent avec.
3. ℹ️ **Choix gardé** : un axe ajouté À LA MAIN sur la pièce reste, fixe dans l'ensemble (comportement d'avant, test existant). ⏳ Frank : le retirer aussi ? Une ligne à changer.
4. ✅ **Ctrl+Z** : la suppression et ses axes/liaisons forment UN pas d'annulation (`PoseDocument.apply`) ; test document (`library.test.ts`) : annuler rend le modèle identique.
5. ✅ **Vue** : l'état caché/isolé (clés à indices) se décale avec la suppression (`ViewState.removePiece`) — avant, la pièce suivante héritait de l'état de la supprimée ; les forçages d'affichage de liaisons disparues sont oubliés au rechargement (une liaison homonyme posée plus tard ne les reprend pas).
6. ✅ **Tests** : `insert.test.ts` (core), `library.test.ts` et `state.test.ts` (éditeur), banc `npm run bench` à vraie souris + vraie touche Suppr (moteur choisi, Suppr, billes et lignes `arbre_2` retirées, Ctrl+Z les rend). Contre-épreuves faites (`git stash push -m`) : les trois échouent sur l'ancien code.
7. ℹ️ Suite complète : échecs connus hors lot — `led-strip.test.ts` (12 LED chez Frank) et trois tests araignée (`araignee.kompix … = fixture`, `montage araignee`, `bornes araignee`) dus à `test/fixtures/araignee.model3d.json` modifié chez Frank ; au banc, « boîte three.js = iso3d » et « face HAUT » échouent aussi sur l'ancien code.
8. ✅ CHANGELOG (Correction › Assemblage), `docs/format-v2.md`, buildNumber `2026.10.0.104`, `.vsix` construit (non installé, lot de nuit).
9. ✅ **Recopié dans la recette (K14.1, nuit du 12/12)** — ancien ⏳ « À recopier dans la recette » (partie K, fichier modifié chez Frank, non touché) : « ⬜ Poser un moteur depuis la bibliothèque, puis une roue ; lier la roue à l'arbre (Contraindre › Liaison). Choisir le moteur, Suppr : ses billes, son trait d'axe et ses lignes `arbre`/`fixation-*` disparaissent de la vue et de l'arbre, l'icône ⛓ de la roue aussi. Ctrl+Z : tout revient d'un coup. Cacher une pièce, supprimer celle d'avant : la pièce cachée reste cachée, aucune autre ne l'est — corrigé v2026.10.0.104, à vérifier. »
10. ℹ️ Point 3 (assemblage : suppression, renommage, nom orphelin) non couvert par cette correction : consigne `kompix_editor.65.md` déposée.

---

# v2026.10.0.103 (Kompix Editor) — ldr : volume réel importé (FreeCAD-library « Photoresistor », CC-BY 3.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ = `photoresistor` (aucun nouveau dossier dans `imports/`). Dossier `imports/photoresistor/` : un seul modèle, `Photoresistor.step` (un solide de 52 faces, couleurs par face). C'est une LDR NUE : elle va dans `ldr.kompix` (photorésistance nue, lot C6aj), pas dans `photoresistor.kompix` (module capteur de lumière, inchangé). Rien d'écarté.
2. ✅ **Source** : `components/source/ldr/Photoresistor.step` (218 928 o), copie octet pour octet, + `SOURCE.md` : FreeCAD-library, auteur joseluis (bibliothèque de pièces Printbot, en-tête du 28/09/2014), déplacé par l'enregistrement `a001c4d` (hasecilu, 08/11/2022), **CC-BY 3.0** ; modifié (soulevé de 5 mm, découpé, converti en GLB, rallonges calculées ajoutées).
3. ✅ **Paquet** `components/ldr.kompix` version `2026.12.1` (avant `2026.12.0`), Béta. Solide découpé par couleur de face : `corps` (5,1 × 4,3 × 1,9, serpentin dans le maillage, `abs`, couleurs du fichier) et 2 pattes réelles `patte-<broche>` (`alu`, décor, couleur métal repérée par les faces sous Z = 0, 4 faces chacune) ; + `rallonge-1` et `rallonge-2` calculées (plan `face`, section 0,6, `alu`). STEP archivé `sources/photoresistor.stpZ`. Conversion dans `packages/kompix-core/scripts/convert-ldr.ts` (`ldrModel` : contrôle du nombre de faces, de la boîte du solide, du corps 5,1 × 4,3 et de la jonction, sinon arrêt) ; deux fabrications → paquets identiques octet pour octet. Dessin 2D, pattes, propriétés, `sim`, fiches d'aide et courbes, `schema.svg` : identiques octet pour octet ; manifeste identique hors description et version ; description EN/FR complétée de la licence. Les anciennes pièces dessinées (disque Ø 5 × 2, 9 pièces `piste-*`, pattes en Z) disparaissent.
4. ✅ **Pose** : ni rotation ni échelle ; soulevé de 5 mm (bout des pattes réelles à Z = 0). Les pattes réelles sont au pas de 3,8, les broches du dessin à ±10,16 : chaque rallonge part sous le bout de sa patte, file au ras du sol jusqu'au droit de la broche puis descend à 6 sous le sol (comme les anciennes pattes). **Écarts** : patte réelle / rallonge 0,00 mm en X et en Z ; bout de rallonge centré sous sa broche ; broches du dessin au bout du fil : 0,542 et 0,512 (inchangé). Boîte 20,92 × 4,3 × 13 (avant 20,82 × 5 × 8,05), aucune collision.
5. ✅ **Pas d'axe** (`axes: {}`, comme avant).
6. ✅ **Taille du paquet** :

| | avant (2026.12.0) | après (2026.12.1) |
|---|---|---|
| `ldr.kompix` | 14 225 o | 59 773 o (+ 4 fichiers) |
| dont maillages GLB (3, compressés) | — | 17 656 o (corps 11 808, pattes 2 932 et 2 916) |
| dont STEP archivé | — | 37 028 o (`.stpZ`, brut 218 928) |

7. ✅ **Captures** (vraie visionneuse, `C:/tmp/kompix-nuit-ldr/capture-ldr.ts`) : avant `C:\tmp\kompix-nuit-ldr\ldr-avant.png` (disque beige au sol, serpentin en pièces, pattes en Z), après `C:\tmp\kompix-nuit-ldr\ldr-apres.png` (vraie LDR orange, serpentin sur la face, portée par ses deux pattes, rallonges jusqu'aux broches).
8. ✅ **Tests** : typecheck OK ; `ldr.test.ts` : test du volume remplacé par celui du volume réel (licences EN/FR, STEP archivé, `validateModel3d`, 5 pièces, corps 5,1 × 4,3 soulevé de 5 et centré, pattes en décor au pas de 3,8 bout au sol, rallonges sous la patte et sous la broche, de 0 à −6, boîte, aucune collision), version `2026.12.1` : 5/5 ; tests de simulation intacts. kompix-core 446/449, éditeur 331/332 ; échecs = ceux connus (araignée : fixture modifiée par Frank ; `led-strip` : paquet modifié par Frank).
9. ✅ **Doc** : `docs/bibliotheque.md` (ligne du tableau, paragraphe « Photorésistance, volume réel ») ; CHANGELOG (Modification, Composants électroniques).
10. ✅ **Livraison** : `buildNumber` 2026.10.0.103, `kompix-editor-2026.10.0.103.vsix` construit, NON installé (nuit) ; enregistrement `3944a01` envoyé sur `main`. Outil de capture dans `C:/tmp/kompix-nuit-ldr/` (hors projet) : rien à ranger.
11. ℹ️ **Consigne suivante** : PAS de nouveau dépôt. `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.64.md` (déposée par le lot .102, identique à la consigne de ce lot) attend déjà pour le dernier ⬜ (`relais`) ; une `.65` ferait double emploi.
12. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` reconnaît le GLB (`formatMaillage`) ; toujours pas de décodeur meshopt côté Kablix : ne pas recopier ce paquet avant le lot de recopie.
13. ⏳ **À confirmer par Frank** : corps soulevé de 5 mm sur ses pattes au lieu de posé au sol ; rallonges calculées (pattes réelles au pas de 3,8 contre ±10,16 dessiné) ; corps réel 5,1 × 4,3 au lieu du disque Ø 5 ; couleurs du fichier ; « Refaire le maillage depuis le STEP » ne retrouve pas les pièces (découpe faite par le script).
14. ⏳ **À reporter dans la recette, partie K** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\ldr.kompix` → LDR orange, serpentin sur la face, portée par deux pattes, rallonges jusqu'aux broches 1 et 2 ; case « Collisions » : rien en rouge.

---

# v2026.10.0.102 (Kompix Editor) — dht11 : volume réel importé (KiCad « Aosong_DHT11_5.5x12.0_P2.54mm », CC-BY-SA 4.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ = `dht11` (aucun nouveau dossier dans `imports/`). Dossier `imports/dht11/` : un seul modèle, `Aosong_DHT11_5.5x12.0_P2.54mm.step` (un solide de 289 faces, couleurs par face). Rien d'écarté.
2. ✅ **Source** : `components/source/dht11/Aosong_DHT11_5.5x12.0_P2.54mm.step` (449 268 o), copie octet pour octet, + `SOURCE.md` : bibliothèque 3D KiCad (`Sensor.3dshapes`, kicad StepUp, exporté le 24/01/2019), **CC-BY-SA 4.0** (maillage dérivé et STEP archivé sous la même licence) ; modifié (couché, déplacé, découpé, converti en GLB).
3. ✅ **Paquet** `components/dht11.kompix` version `2026.12.0`, Béta. Solide découpé par couleur de face : `boitier` (boîtier bleu, grille et élément sensible, `pmma`, couleurs du fichier) et 4 broches `broche-<patte>` (`alu`, décor, couleur métal repérée par les faces sous Z = 0). STEP archivé `sources/aosong-dht11-5.5x12mm.stpZ`. Conversion dans `packages/kompix-core/scripts/convert-dht.ts` (`dht11Model` : contrôle de la boîte du solide et du boîtier 12 × 15,5 × 5,5, sinon arrêt) ; deux fabrications → paquets identiques octet pour octet ; `dht22.kompix` refait identique octet pour octet (volume dessiné gardé). Dessin 2D, pattes, `sim`, fiches d'aide, `schema.svg` : inchangés ; description EN/FR complétée de la licence. L'ancienne pièce `grille` dessinée disparaît (la grille fait partie du boîtier réel).
4. ✅ **Pose** : couché face ajourée vers le haut (rotation propre x' = −y, y' = z, z' = −x, sommets et normales), déplacé de (−3,81 ; −5,067 ; 2,75) mm : broche VCC sur la pastille VCC, bas du boîtier au bas du corps dessiné (`rect5185`), dos à Z = 0 ; aucun changement d'échelle. **Écarts** : 4 broches (0,5 × 0,3, pas de 2,54, à mi-épaisseur Z = 2,75) à **0,00 mm** en X de leurs pastilles ; bout des broches à 2,91 mm au-delà de la pastille en Y (broches réelles de 8 mm). Cotes : boîtier 12 × 15,5 × 5,5 (avant 12,1 × 14,7 × 5,5), boîte 12 × 23,5 × 5,5 ; le boîtier dépasse le corps dessiné de 0,8 mm au nord.
5. ✅ **Pas d'axe** (`axes: {}`, comme avant).
6. ✅ **Taille du paquet** :

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `dht11.kompix` | 13 252 o (6 fichiers) | 103 789 o (12 fichiers) |
| dont maillages GLB (5, compressés) | — | 20 204 o (boîtier 12 196, 4 broches 8 008) |
| dont STEP archivé | — | 82 421 o (`.stpZ`, brut 449 268) |

7. ✅ **Captures** (vraie visionneuse, `C:/tmp/kompix-nuit-dht11/capture-dht11.ts`) : avant `C:\tmp\kompix-nuit-dht11\dht11-avant.png` (pavé bleu, plaque grise, broches au sol), après `C:\tmp\kompix-nuit-dht11\dht11-apres.png` (vrai DHT11 bleu, grille ajourée vers le haut, 4 broches au sud).
8. ✅ **Tests** : typecheck OK ; `dht.test.ts` : test du volume dessiné limité au DHT22, version par type, nouveau test du volume réel (licences EN/FR, STEP archivé, `validateModel3d`, 5 pièces maillées avec `meshSource`, boîtier 12 × 15,5 × 5,5 dos à Z = 0, centré sur les pastilles, bas au bas de `rect5185`, broches en décor, boîte, aucune collision) : 10/10. kompix-core 446/449, éditeur 331/332 ; échecs = ceux connus (araignée : fixture modifiée par Frank ; `led-strip` : paquet modifié par Frank).
9. ✅ **Doc** : `docs/bibliotheque.md` (ligne du tableau, paragraphe « DHT11, volume réel ») ; CHANGELOG (Modification, Composants électroniques).
10. ✅ **Livraison** : `buildNumber` 2026.10.0.102, `kompix-editor-2026.10.0.102.vsix` construit, NON installé (nuit) ; enregistrement `4ea1903` envoyé sur `main`. Outil de capture dans `C:/tmp/kompix-nuit-dht11/` (hors projet) : rien à ranger. Consigne suivante déposée : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.64.md`.
11. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` reconnaît le GLB (`formatMaillage`) ; toujours pas de décodeur meshopt côté Kablix : ne pas recopier ce paquet avant le lot de recopie.
12. ⏳ **À confirmer par Frank** : boîtier réel 15,5 de long contre 14,7 dessiné (dépasse de 0,8 au nord) ; broches à mi-épaisseur (sortie réelle du boîtier) au lieu du ras du dessous ; couleurs du fichier ; pièce `grille` dessinée supprimée ; « Refaire le maillage depuis le STEP » ne retrouve pas les pièces (découpe faite par le script).
13. ⏳ **À reporter dans la recette, partie K** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\dht11.kompix` → boîtier bleu, grille ajourée vers le haut, 4 broches au sud sur les pastilles VCC, DATA, NC, GND ; case « Collisions » : rien en rouge.

---

# v2026.10.0.101 (Kompix Editor) — ili9341 : volume réel importé (FreeCAD-library « 2-4_tft_spi_240x320 », CC-BY 3.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ = `ili9341` (aucun nouveau dossier dans `imports/`). Dossier `imports/ili9341/` : un seul modèle, `2-4_tft_spi_240x320.step` (module rouge 2,4″ SPI, 29 solides, aucune couleur : tout gris). Rien d'écarté.
2. ✅ **Source** : `components/source/ili9341/2-4_tft_spi_240x320.step` (1 712 764 o), copie octet pour octet, + `SOURCE.md` : FreeCAD-library (`Electronics Parts/Displays/TFT/2-4_tft_spi_240x320.step`, exporté par FreeCAD / Open CASCADE 6.7 le 16/04/2015, auteur non nommé), **CC-BY 3.0** ; modifié (retourné, déplacé, découpé, colorié, converti en GLB).
3. ✅ **Paquet** `components/ili9341.kompix` version `2026.12.0`, Béta. Le solide qui fond carte, écran et lecteur SD (41 faces) est découpé par face : `carte` (15 faces, rouge `#a82a29`, `carte`), `ecran` (10 faces, module gris foncé, zone active noire, `pmma`), `lecteur-sd` (16 faces, `alu`). Les 9 broches TFT deviennent `broche-<patte>` (`alu`, décor) ; les 5 broches tactiles et les 14 entretoises forment `connecteur` (`pmma`, décor). Carte, écran et lecteur SD comptent dans les collisions. Couleurs posées par le script (STEP sans couleur). STEP archivé `sources/2-4_tft_spi_240x320.stpZ`. Volume fixe gardé (pas de forme calculée). Conversion dans `packages/kompix-core/scripts/convert-ili9341.ts` (contrôle du nombre de solides, de la boîte, de la découpe et de la place des broches, sinon arrêt) ; deux fabrications → paquets identiques octet pour octet (sha1 `7c4a395a…`). Dessin 2D, pattes, `sim`, fiches d'aide, `schema.svg` : inchangés ; description EN/FR complétée de la licence.
4. ✅ **Pose** : l'écran du modèle est sur la face inférieure → demi-tour propre (x' = −y, y' = −x, z' = −z, sans miroir), puis déplacé de (−15,14 ; 37,92 ; 1,7) mm : broche ouest sur la pastille VCC, dessous de carte à Z = 0 ; aucun changement d'échelle. Ordre retenu : VCC à l'ouest (seul sens sans miroir où les 5 broches tactiles prolongent la rangée à l'est, après MISO). **Écarts** : 9 broches TFT (0,64 × 0,64 × 11,2, pas de 2,54) à **0,00 mm** en X et en Y de leurs pastilles. Cotes réelles : carte 43 × 77,5 × 1,7 (avant 49,4 × 77,6 × 1,6 au contour du dessin, 4 trous), écran 43 × 60 × 2 (avant dalle 43,3 × 61,9 × 2), lecteur SD 16,5 × 26,5 × 3 sous la carte (nouveau), boîte 43 × 77,5 × 11,9. La carte réelle est décalée de 6,36 mm vers l'est : elle dépasse le cadre du dessin d'environ 2,8 mm à l'est.
5. ✅ **Pas d'axe** (`axes: {}`, comme avant).
6. ✅ **Taille du paquet** :

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `ili9341.kompix` | 9 974 o (5 fichiers) | 306 088 o (20 fichiers) |
| dont maillages GLB (13, compressés) | — | 19 380 o (9 broches 9 582, connecteur 4 024, carte 3 407, lecteur SD 1 255, écran 1 112) |
| dont STEP archivé | — | 274 939 o (`.stpZ` 275 421, brut 1 712 764) |

7. ✅ **Captures** (vraie visionneuse, `C:/tmp/kompix-nuit-ili9341/capture-ili9341.ts`) : avant `C:\tmp\kompix-nuit-ili9341\ili9341-avant.png` (plaque rouge, dalle noire, 9 broches courtes), après `C:\tmp\kompix-nuit-ili9341\ili9341-apres.png` (vraie carte rouge, module d'écran à bandeau gris et zone noire, rangée de 14 broches et entretoises au sud, 4 trous de fixation).
8. ✅ **Tests** : typecheck OK ; `ili9341.test.ts` : version 2026.12.0, nouveau test du volume réel (licences EN/FR, STEP archivé, `validateModel3d`, 13 pièces maillées avec `meshSource`, carte 43 × 77,5 × 1,7 dessous à Z = 0, écran sur la carte, lecteur SD dessous, broches sur les pastilles, décor, boîte, aucune collision) : 5/5 ; `sim-ili9341.test.ts` 2/2. kompix-core 446/449, éditeur 331/332 ; échecs = ceux connus (araignée : fixture modifiée par Frank ; `led-strip` : paquet modifié par Frank).
9. ✅ **Doc** : `docs/bibliotheque.md` (ligne du tableau, paragraphe « Écran TFT ILI9341, volume réel ») ; CHANGELOG (Modification, Composants électroniques).
10. ✅ **Livraison** : `buildNumber` 2026.10.0.101, `kompix-editor-2026.10.0.101.vsix` construit, NON installé (nuit) ; enregistrement `0238db3` envoyé sur `main`. Scripts d'inspection dans le scratchpad (hors projet) : rien à ranger. Consigne suivante déposée : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.63.md`.
11. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` reconnaît le GLB (`formatMaillage`) ; toujours pas de décodeur meshopt côté Kablix : ne pas recopier ce paquet avant le lot de recopie.
12. ⏳ **À confirmer par Frank** : carte réelle de 43 de large décalée de 6,36 vers l'est (le volume dépasse le cadre du dessin de ~2,8 mm à l'est et laisse ~9 mm à l'ouest) ; ordre des broches (VCC à l'ouest) ; couleurs choisies par le script (STEP sans couleur) ; « Refaire le maillage depuis le STEP » ne retrouve pas les pièces (découpe faite par le script).
13. ⏳ **À reporter dans la recette, partie K** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\ili9341.kompix` → carte rouge, écran noir à bandeau gris posé dessus, lecteur SD dessous, rangée de 14 broches au sud (9 sur les pastilles VCC → MISO) ; case « Collisions » : rien en rouge.

---

# v2026.10.0.100 (Kompix Editor) — oled-ssd1306 : volume réel importé (KiCad « Adafruit_SSD1306 », CC-BY-SA 4.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ = `oled-ssd1306`. Dossier `imports/oled-ssd1306/` : `Adafruit_SSD1306.step` (KiCad) et `938 Mono 128x64 OLED Stemma.step` (Adafruit, MIT). Retenu : KiCad — carte bleue comme le dessin, 35,56 de haut comme le paquet, écran côté broches, couleurs rendues par occt-import-js, rangée de 8 trous. Non retenu : Adafruit 938 (carte foncée 35,56 × 33,02, écran sur la face inférieure, maillages d'écran sans couleur, 28 composants montés en surface), laissé dans `imports/`.
2. ✅ **Source** : `components/source/oled-ssd1306/Adafruit_SSD1306.step` (155 871 o), copie octet pour octet, + `SOURCE.md` : bibliothèque 3D de KiCad (kicad-packages3D, `Display.3dshapes/Adafruit_SSD1306.step`, exporté par KiCad StepUp le 10/11/2018), **CC-BY-SA 4.0, maillage dérivé sous CC-BY-SA 4.0** ; modifié (déplacé, découpé, converti en GLB).
3. ✅ **Paquet** `components/oled-ssd1306.kompix` version `2026.12.0`, Béta. Un seul solide de 98 faces colorées, découpé par couleur et par hauteur : `carte` (45 faces, bleue `#006989`, `carte`), `ecran` (37 faces non métalliques au-dessus de la carte, module noir + nappe, `pmma`), `fixations` (16 faces métalliques, anneaux des trous de fixation, `alu`, décor : ils chevauchent la boîte de l'écran). Carte et écran comptent dans les collisions. STEP archivé `sources/Adafruit_SSD1306.stpZ`. Forme calculée gardée : le script injecte les pièces dans `shape.mjs` (constante `MAILLAGE`, nouvelle dans `shape-logic.mjs`) ; les deux variantes (`i2c`, `spi`) partagent le maillage. Conversion dans `packages/kompix-core/scripts/convert-oled-ssd1306.ts` (contrôle du nombre de faces, de la boîte et des 8 trous, sinon arrêt) ; deux fabrications → paquets identiques octet pour octet (sha1 `d580fe1d…`). Dessin 2D, pattes, `sim`, fiches d'aide, `schema.svg` : inchangés ; description EN/FR complétée de la licence.
4. ✅ **Pose** : ni rotation, ni miroir, ni changement d'échelle ; déplacé de (−9,144 ; +12,7) mm pour que le premier trou du modèle tombe sur la pastille SDA. **Écarts** : 8 trous (parois noires de 1 × 1, Z 0 → 1,6, relevées dans le maillage, pas de 2,54) à **0,00 mm** en X et en Y de leurs pastilles. La carte n'est donc pas centrée sur le cadre du dessin : centre à (−0,254 ; −2,03), rangée de trous à 3,05 du bord nord (5,08 au dessin). Broches absentes du modèle : 8 broches calculées (0,64 × 0,64 × 6), inchangées. Cotes réelles : carte 35,052 × 35,556 × 1,6 (avant 48,26 × 35,56 × 1,6), écran 28,18 × 17,3 × 1,4 (avant 31,2 × 17,46 × 1,5), boîte 35,052 × 35,556 × 9 (avant 48,26 × 35,56 × 9,1).
5. ✅ **Pas d'axe** (`axes: {}`, comme avant).
6. ✅ **Taille du paquet** :

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `oled-ssd1306.kompix` | 11 903 o | 59 953 o |
| dont maillages GLB (3) | — | 30 756 o (carte 16 488, écran 7 600, fixations 6 668) |
| dont STEP archivé | — | 29 343 o (brut 155 871) |
| `shape.mjs` | 14 445 o | 16 120 o |

7. ✅ **Captures** (vraie visionneuse, `C:/tmp/kompix-nuit-oled/capture-oled-ssd1306.ts`) : avant `C:\tmp\kompix-nuit-oled\oled-ssd1306-avant.png` (plaque bleue arrondie, dalle noire), après `C:\tmp\kompix-nuit-oled\oled-ssd1306-apres.png` (vraie carte bleue découpée, 4 trous de fixation cerclés de métal, écran à bord gris et nappe, rangée de 8 trous).
8. ✅ **Tests** : typecheck OK ; `oled-ssd1306.test.ts` : version 2026.12.0, carte 35,052 × 35,556 × 1,6, écran posé sur la carte, nouveau test du volume réel (licences EN/FR, STEP archivé, `validateModel3d`, 3 pièces maillées avec `meshSource`, fixations en décor, boîte, bord nord à 15,748) : 6/6. kompix-core 446/449, éditeur 331/332 ; échecs = ceux connus (araignée : fixture modifiée par Frank ; `led-strip` : paquet modifié par Frank).
9. ✅ **Doc** : `docs/bibliotheque.md` (ligne du tableau, paragraphe « Écran OLED SSD1306, volume réel ») ; CHANGELOG (Modification, Composants électroniques).
10. ✅ **Livraison** : `buildNumber` 2026.10.0.100, `kompix-editor-2026.10.0.100.vsix` construit, NON installé (nuit) ; enregistrement `053dff9` envoyé sur `main`. Scripts d'inspection temporaires (`_inspect-faces.tmp.mjs`, `_inspect-step.tmp.mjs`, 1,2 et 1,4 ko) déplacés dans `A Examiner/packages/kompix-core/scripts/` : à trancher par Frank. Consigne suivante déposée : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.62.md`.
11. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` reconnaît le GLB (`formatMaillage`) ; toujours pas de décodeur meshopt côté Kablix : ne pas recopier ce paquet avant le lot de recopie.
12. ⏳ **À confirmer par Frank** : carte de 35,05 de large (vrai module) au lieu de 48,26 (cadre du dessin) — le volume ne remplit plus le cadre du dessin à l'est et à l'ouest ; rangée de trous à 3,05 du bord nord au lieu de 5,08 ; « Refaire le maillage depuis le STEP » ne retrouve pas les pièces (découpe faite par le script).
13. ⏳ **À reporter dans la recette, partie K** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\oled-ssd1306.kompix` → carte bleue découpée avec 4 trous de fixation cerclés de métal, écran noir à bord gris et sa nappe, rangée de 8 trous au nord ; `pins` = SPI : mêmes volumes, broches renommées ; case « Collisions » : rien en rouge.

---

# v2026.10.0.99 (Kompix Editor) — led-bar : volume réel importé (FreeCAD-library, DiegoLale / Lalebots, CC-BY 3.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ = `led-bar`. Dossier `imports/led-bar/` : `bargraph.step` seul (rien dans `0-Réserve/` pour ce composant).
2. ✅ **Source** : `components/source/led-bar/bargraph.step` (379 350 o), copie octet pour octet, + `SOURCE.md` : FreeCAD-library `Electronics Parts/LEDs/bargraph.step`, auteur DiegoLale (Lalebots, en-tête du 02/01/2017), **CC-BY 3.0** ; modifié (quart de tour, découpé par face, converti en GLB).
3. ✅ **Paquet** `components/led-bar.kompix` version `2026.12.0`, Béta. Un seul solide de 120 faces ; occt-import-js ne rend aucune couleur de ce fichier : le script relit les couleurs dans le texte du STEP (`STYLED_ITEM` → couleur, dans l'ordre du `CLOSED_SHELL`, vérifié face par face). Découpe : `boitier` (29 faces blanches + 1 noire, `abs`, compte dans les collisions), `segment-0` à `segment-9` (5 faces rouges chacun, regroupées par Y, `pmma`, sans couleur dans le GLB : la palette les colore, décor), `broche-A1`…`broche-C10` (2 faces beiges chacune, attribuées par leur bout à Z = −5, `alu`, décor). Couleurs du fichier gardées pour le boîtier. STEP archivé `sources/bargraph.stpZ`. Forme calculée gardée : le script injecte les pièces dans `shape.mjs` (constante `MAILLAGE`, nouvelle dans `shape-logic.mjs`). Conversion dans `packages/kompix-core/scripts/convert-led-bar.ts` (contrôle de la boîte et des faces par couleur, sinon arrêt) ; deux fabrications → paquets identiques octet pour octet. Dessin 2D, pattes, `sim`, fiches d'aide, `schema.svg` : identiques à l'octet à l'ancien paquet ; description EN/FR complétée de la licence.
4. ✅ **Pose** : quart de tour direct autour de Z ((x, y) → (−y, x)), sans miroir, ni déplacement, ni changement d'échelle (fichier déjà centré, dessous du boîtier à Z = 0). Modèle symétrique, sans repère de broche 1 : anodes à l'ouest comme le dessin. **Écarts** : 20 broches à **0,00 mm** de leurs pastilles (rangées à ± 3,81, pas de 2,54 exact), 10 segments à **0,00 mm** des segments calculés. Cotes réelles : boîtier 10,1 × 25,3 × 7,9 (avant 10,1 × 25,4 × 7,9), segments 5 × 1,74 en relief de 0,01 (avant 6,8 × 1,8 × 0,2), broches 0,446 × 0,446 de Z = −5 à 1,5 (avant 0,5 × 0,5 de −6 à 0), boîte 10,1 × 25,3 × 12,91 (avant 10,1 × 25,4 × 14,1).
5. ✅ **Pas d'axe** (`axes: {}`, comme avant).
6. ✅ **Taille du paquet** :

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `led-bar.kompix` | 6 902 o | 115 281 o |
| dont maillages GLB (31) | — | 76 132 o (boîtier 8 348, 10 segments 20 028, 20 broches 47 756) |
| dont STEP archivé | — | 65 838 o (brut 379 350) |
| `shape.mjs` | 9 465 o | 18 702 o |

7. ✅ **Captures** (vraie visionneuse, `C:/tmp/kompix-nuit-led-bar/capture-led-bar.ts`, palette `GYR`) : avant `C:\tmp\kompix-nuit-led-bar\led-bar-avant.png` (pavé noir, segments en relief), après `C:\tmp\kompix-nuit-led-bar\led-bar-apres.png` (côtés blancs, dessus noir, segments affleurants aux couleurs de la palette, broches fines).
8. ✅ **Tests** : typecheck OK ; `led-bar.test.ts` : version 2026.12.0, boîte 10,1 × 25,3 × 12,91, nouveau test du volume réel (licences EN/FR, STEP archivé, `validateModel3d`, 31 pièces maillées avec `meshSource`, boîtier dans les collisions, segments colorés en décor, broches sur les pastilles à 0,01 près, bout à Z = −5) : 6/6. kompix-core 446/449, éditeur 330/331 ; échecs = ceux connus (araignée : fixture modifiée par Frank ; `led-strip` : paquet modifié par Frank).
9. ✅ **Doc** : `docs/bibliotheque.md` (ligne du tableau, paragraphe « Barre de 10 LED, volume réel ») ; CHANGELOG (Modification, Composants électroniques).
10. ✅ **Livraison** : `buildNumber` 2026.10.0.99, `kompix-editor-2026.10.0.99.vsix` construit, NON installé (nuit) ; enregistrement `c311310` envoyé sur `main`. Consigne suivante déposée : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.61.md`.
11. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` reconnaît le GLB (`formatMaillage`) ; toujours pas de décodeur meshopt côté Kablix : ne pas recopier ce paquet avant le lot de recopie.
12. ⏳ **À confirmer par Frank** : couleurs du fichier gardées (côtés **blancs**, dessus noir — l'ancien volume était tout noir) ; segments de 0,01 d'épaisseur (presque à plat) ; pas de repère de broche 1 (modèle symétrique) ; « Refaire le maillage depuis le STEP » ne retrouve pas les pièces (découpe faite par le script).
13. ⏳ **À reporter dans la recette, partie K** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\led-bar.kompix` → barre à côtés blancs, dessus noir, 10 segments verts/jaunes/rouges (segment 0 au nord), 20 broches fines ; `color` = bleu : les 10 segments passent en bleu ; case « Collisions » : rien en rouge.

---

# v2026.10.0.98 (Kompix Editor) — lcd : volume réel importé (KiCad WC1602A CC-BY-SA 4.0 ; FreeCAD-library lcd-4x20-backlight, Juan González-Gómez, CC-BY 3.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ = `lcd`. Dossier `imports/lcd/` : `WC1602A.step` (16 × 2) et `lcd-4x20-backlight.step` (20 × 4) ; `292 LCD Backpack I2C SPI.step` est dans `0-Réserve/` : ignoré.
2. ✅ **Source** : `components/source/lcd/WC1602A.step` (324 316 o) et `lcd-4x20-backlight.step` (630 665 o), copies octet pour octet, + `SOURCE.md` : WC1602A = bibliothèque 3D de KiCad (kicad-packages3D, en-tête « stefan », KiCad StepUp, 02/07/2017), **CC-BY-SA 4.0, maillage dérivé sous CC-BY-SA 4.0** ; lcd-4x20-backlight = FreeCAD-library, Juan González-Gómez « Obijuan » (en-tête du 02/01/2015, déplacé par `5d11051` le 03/04/2020), **CC-BY 3.0** ; tous deux modifiés (recentrés, retournés nord-sud, découpés, convertis en GLB).
3. ✅ **Paquet** `components/lcd.kompix` version `2026.12.0`, Béta. 16 × 2 : un seul solide de 210 faces découpé par couleur de face → `carte` (verte, 26 faces, `carte`), `cadre` (noir, 29, `abs`), `ecran` (vitre beige, 1, `pmma`, décor), `supports` (2 barrettes sous la carte, 10, décor), `pastilles` (dorées, 144, décor). 20 × 4 : 14 solides → `carte` (11), `cadre` (13), `ecran` (12, vitre bleue, décor), `retroeclairage` (0, décor), `cadre-metal` (1 + 2, décor), `pattes-cadre` (3 à 10, décor). Seuls `carte` et `cadre` comptent dans les collisions. Couleurs du fichier gardées. STEP archivés `sources/wc1602a.stpZ` et `sources/lcd-4x20-backlight.stpZ` (cités par `meshSource`). Forme calculée gardée : le script injecte les pièces dans `shape.mjs` (constante `MAILLAGES`, nouvelle dans `shape-logic.mjs`, une entrée par taille : `pcb`, `pin1`, `pieces`). Les 4 variantes ont leur maillage (16 × 2 et 20 × 4, I²C et parallèle) : aucune variante calculée restante. Conversion dans `packages/kompix-core/scripts/convert-lcd.ts` (contrôle du nombre de solides, des faces par couleur, des cotes de carte et des 16 trous, sinon arrêt) ; deux fabrications → paquets identiques octet pour octet. Dessins 2D, pattes, `sim`, fiches d'aide, `schema.svg` : identiques à l'octet à l'ancien paquet ; description EN/FR complétée des licences.
4. ✅ **Pose** : chaque modèle centré sur sa carte, dessous de la carte à Z = 0, puis **miroir nord-sud** (y → −y, ordre des sommets et normales retournés) : les deux vrais modules portent la rangée de 16 trous au nord, le dessin de Kablix la met au sud avec VSS à l'ouest ; un demi-tour aurait mis VSS à l'est. Les modèles n'ont pas de broches : les 16 broches parallèles restent calculées, posées sur les trous relevés dans le maillage. **Écarts** : 16 × 2, trous au pas de 2,54 à **0,00 mm**, trou 1 à (−32, −15,5) = place calculée d'avant (dx 0,00, dy 0,00) ; 20 × 4, trous au pas de 2,54 à **0,00 mm**, trou 1 à (−38,9, −27,35), soit dx +2,10 / dy +0,15 mm par rapport au volume calculé d'avant. Module PCF8574 (I²C) calculé, posé contre la vraie carte. Cotes réelles : 16 × 2 carte 80 × 36 × 1,6 (inchangée), cadre 72 × 25,13 × 9 (avant 71 × 24 × 7), vitre 66 × 16, boîte 80 × 36 × 16,6 (parallèle) / 86 × 36 × 17,35 (I²C) ; 20 × 4 carte 98,2 × 60,1 × 1,6 (avant 98 × 60), cadre 97 × 39,7 × 9,2 (avant 97 × 40 × 9,5), vitre 78 × 28, boîte 98,2 × 60,1 × 16,8 / 104,2 × 60,1 × 17,55.
5. ✅ **Pas d'axe** (`axes: {}`, comme avant).
6. ✅ **Taille du paquet** :

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `lcd.kompix` | 11 165 o | 198 252 o |
| dont maillages GLB 16 × 2 (5) | — | 37 036 o (carte 13 104, pastilles 15 320, cadre 4 488, supports 2 124, vitre 2 000) |
| dont maillages GLB 20 × 4 (6) | — | 29 168 o (carte 13 776, cadre 5 764, pattes 3 440, cadre métal 2 160, rétroéclairage 2 040, vitre 1 988) |
| dont STEP archivés | — | 163 526 o (wc1602a 58 722, lcd-4x20-backlight 104 804 ; bruts 324 316 + 630 665) |
| `shape.mjs` | 49 075 o | 53 193 o |

7. ✅ **Captures** (vraie visionneuse, `C:/tmp/kompix-nuit-lcd/capture-lcd.ts`, variante par défaut I²C 16 × 2) : avant `C:\tmp\kompix-nuit-lcd\lcd-avant.png` (pavés carte, cadre, vitre), après `C:\tmp\kompix-nuit-lcd\lcd-apres.png` (carte verte à trous de fixation, cadre noir, vitre, rangée de pastilles dorées au sud).
8. ✅ **Tests** : typecheck OK ; `lcd.test.ts` : version 2026.12.0, carte = maillage `meshes/lcd-<taille>-carte.glb` (au lieu de 4 trous calculés), nouveau test du volume réel (licences EN/FR, STEP archivés, `validateModel3d`, pièces maillées dans le paquet avec `meshSource`, décor hors carte/cadre, carte centrée dessous à Z = 0, VSS sur le trou 1 à 0,01 près) : 6/6 ; attentes de simulation inchangées. kompix-core 446/449, éditeur 329/330 ; échecs = ceux connus (araignée : fixture modifiée par Frank ; `led-strip` : paquet modifié par Frank).
9. ✅ **Doc** : `docs/bibliotheque.md` (ligne du tableau, paragraphe « Afficheur LCD texte, volume réel ») ; CHANGELOG (Modification, Composants électroniques).
10. ✅ **Livraison** : `buildNumber` 2026.10.0.98, `kompix-editor-2026.10.0.98.vsix` construit, NON installé (nuit) ; enregistrement `c5147e8` envoyé sur `main`. Consigne suivante déposée : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.60.md`.
11. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` reconnaît le GLB (`formatMaillage`) ; toujours pas de décodeur meshopt côté Kablix : ne pas recopier ce paquet avant le lot de recopie (noté aux lots .81, .92, .94-.97).
12. ⏳ **À confirmer par Frank** : modules **retournés nord-sud** (image miroir du vrai module, presque symétrique) pour garder les broches au sud comme le dessin — préférer le vrai sens, broches au nord (dessin à changer) ? ; vitre du 16 × 2 = une seule face, sans épaisseur ; pastilles, supports, rétroéclairage, cadre métallique et pattes en décor (hors collisions) ; broches et module PCF8574 toujours calculés (aucun modèle n'a de broches ; le module Adafruit de `0-Réserve` n'est pas un PCF8574) ; « Refaire le maillage depuis le STEP » ne retrouve pas les pièces (découpe et miroir faits par le script).
13. ⏳ **À reporter dans la recette, partie K** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\lcd.kompix` → I²C 16 × 2 : carte verte, cadre noir, vitre, pastilles dorées au sud, module PCF8574 au dos ; `pins` = parallèle : 16 broches sous les pastilles ; `lcdSize` = 20 × 4 : grande carte, vitre bleue, rétroéclairage, cadre métallique ; case « Collisions » : rien en rouge.

---

# v2026.10.0.97 (Kompix Editor) — 7seg : volume réel importé (FreeCAD-library, CC-BY 3.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ = `led-strip`, sauté (⏳ : `components/led-strip.kompix` modifié chez Frank, hors lot, non enregistré — interdit d'y toucher). Suivant = `7seg`. Dossier `imports/7seg/` : `Display 7 segmentos.step` (1 chiffre) et `1.2in 7 Segment Display.step` (Adafruit, 4 chiffres 1,2″).
2. ✅ **Source** : `components/source/7seg/Display 7 segmentos.step` (copie octet pour octet, 451 390 o) + `SOURCE.md` : FreeCAD-library (`Electronics Parts/Displays`), auteur `altenife` (enregistrement `a315eac` du 23/05/2020), **CC-BY 3.0**, modifié (recentré, broches recalées, découpé par face, converti en GLB).
3. ✅ **Paquet** `components/7seg.kompix` version `2026.12.0`, Béta : 1 chiffre = 19 pièces GLB — `boitier` (matière `abs`, couleurs du fichier), `segment-1-A` à `segment-1-G` et `segment-1-DP` (`pmma`, GLB sans couleur : `shape.mjs` leur donne la couleur de `color`, `habillage`), `broche-<patte>` × 10 (`alu`, `habillage`) ; STEP archivé `sources/display-7-segmentos.stpZ` (cité par `meshSource`). Forme calculée gardée : le script injecte les pièces maillées dans `shape.mjs` (constante `MAILLAGE_1`, nouvelle dans `shape-logic.mjs`) ; 2 et 4 chiffres inchangés (19 → 28 → 46 pièces). Conversion dans `packages/kompix-core/scripts/convert-7seg.ts` (complété) ; deux fabrications → paquets identiques octet pour octet. Dessins 2D, pattes, `sim`, fiches d'aide, `schema.svg` : identiques à l'octet à l'ancien paquet ; description EN/FR complétée de la licence et des cotes réelles.
4. ✅ **Modèle** : un seul solide de 127 faces, couleurs par face : côtés du boîtier blancs (67), face avant et creux du dessous noirs (2), segments rouges (8, à Z = 8,0, en creux de 0,1 sous la face à 8,1), broches grises (50 = 10 broches 0,5 × 0,5). Découpe par couleur ; faces grises attribuées à leur broche par l'embout à Z = −5. Point décimal en bas à droite, comme le dessin : aucune rotation. Chaque segment réel est à ≤ 0,57 mm du segment calculé du même nom (B 0,13, A 0,52, G 0,02, F 0,10, D 0,56, E 0,15, DP 0,57, C 0,12).
5. ✅ **Pose** : recentré en X/Y, dessous du boîtier gardé à Z = 0, sans changement d'échelle. Broches recalées du pas de 2,5 du fichier au pas de 2,54 ; écart (|dx| au pas de 2,54 / écart de rangée à ± 7,62) : G 0,08/0,00, F 0,04/0,00, COM.2 0,00/0,00, A 0,04/0,00, B 0,08/0,00, E 0,08/0,01, D 0,04/0,01, COM.1 0,00/0,01, C 0,04/0,01, DP 0,08/0,01 mm. Rangées à ± 7,62 (0,6″ réel) comme l'ancien volume calculé, rangée haute du dessin au nord, chaque rangée dans l'ordre des x. Cotes réelles : boîtier 12,6 × 19 × 8,1 (avant 7,8 face comprise, segments en relief jusqu'à 8,0), broches de Z = −5 à 2,3 (avant −6 à 0), boîte 12,6 × 19 × 13,1 (avant 14).
6. ✅ **Pas d'axe** (composant électronique, comme avant).
7. ✅ **Taille du paquet** :

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `7seg.kompix` | 10 576 o | 108 599 o |
| dont maillages GLB (19) | — | 41 900 o (boîtier 6 064, broches 10 × 2 016, segments 8 × ~1 940) |
| dont STEP archivé | — | 77 462 o (STEP brut 451 390) |
| `shape.mjs` | 21 134 o | 27 135 o |

8. ✅ **Captures** (vraie visionneuse, `C:/tmp/kompix-nuit58/capture-7seg.ts`) : avant `C:\tmp\kompix-nuit58\7seg-avant.png` (pavé noir, segments en relief), après `C:\tmp\kompix-nuit58\7seg-apres.png` (côtés blancs, face noire, segments rouges en creux, plots d'appui et broches au pas de 2,54).
9. ✅ **Tests** : typecheck OK ; `7seg.test.ts` : version 2026.12.0, boîte du 1 chiffre 13,1 de haut (2 et 4 : 14), nouveau test du volume réel (licence EN/FR, 19 pièces maillées dans le paquet, `meshSource`, `validateModel3d`, boîtier centré 12,6 × 19 × 8,1, segments bleus à Z = 8 en décor, broches au pas de 2,54 à ± 7,62 à 0,01 près de −5 à 2,3, 2 chiffres calculé) : 6/6 ; attentes de simulation inchangées. kompix-core 446/449, éditeur 328/329 ; échecs = ceux connus (araignée : fixture modifiée par Frank ; `led-strip` : paquet modifié par Frank).
10. ✅ **Doc** : `docs/bibliotheque.md` (ligne du tableau, paragraphe « Afficheur 7 segments 1 chiffre, volume réel ») ; CHANGELOG (Modification, Composants électroniques).
11. ✅ **Livraison** : `buildNumber` 2026.10.0.97, `kompix-editor-2026.10.0.97.vsix` construit, NON installé (nuit) ; enregistrement `6331308` envoyé sur `main`. Consigne suivante déposée : `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.59.md`.
12. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` exécute `shape.mjs` et emporte les `p.mesh` du paquet ; toujours pas de décodeur meshopt côté Kablix : ne pas recopier ce paquet avant le lot de recopie (noté aux lots .81, .92, .94-.96).
13. ⏳ **À confirmer par Frank** : broches du fichier (pas de 2,5) recalées au pas de 2,54 ; côtés du boîtier blancs comme le fichier (le vrai afficheur est souvent noir : recolorer ?) ; segments et broches en décor (hors collisions) ; segments réels jusqu'à 0,57 mm des segments calculés (les fiches d'aide et l'essai n'en dépendent pas) ; 2 et 4 chiffres toujours calculés, faute de modèle 0,56″ ; « Refaire le maillage depuis le STEP » ne retrouve pas les pièces (découpe par face refaite par le script).
14. ⏳ **À reporter dans la recette, partie B** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\7seg.kompix` → 1 chiffre : boîtier blanc à face noire, segments rouges en creux, 10 broches ; changer `color` en vert : les segments suivent ; `digits` 2 puis 4 : volume calculé d'avant ; case « Collisions » : rien en rouge.

---

# v2026.10.0.96 (Kompix Editor) — neopixel : volume réel importé (KiCad kicad-packages3D, CC-BY-SA 4.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ de la liste = `neopixel`. Dossier `imports/neopixel/` : un seul fichier `LED_WS2812B_PLCC4_5.0x5.0mm_P3.2mm.step`.

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `neopixel.kompix` | 4 998 o | 40 294 o |
| dont maillages GLB (5) | — | 18 788 o (boîtier 7 404, pattes 4 × ~2 845) |
| dont STEP archivé | — | 24 307 o (STEP brut 123 535) |

12. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` reconnaît le GLB (`formatMaillage`) ; toujours pas de décodeur meshopt côté Kablix : ne pas recopier ce paquet avant le lot de recopie (noté aux lots .81, .92, .94, .95).
13. ⏳ **À confirmer par Frank** : pas réel des pattes (3,2) gardé, pastilles du dessin au pas de 2,646 (recaler les pattes sur la grille, comme le HC-SR04 ?) ; boîtier centré sur les pastilles plutôt que sous `rect14` (0,23 mm) ; pattes en décor (hors collisions) ; licence CC-BY-SA 4.0 (partage à l'identique) dans une bibliothèque par ailleurs MIT/CC-BY : acceptable ? ; « Refaire le maillage depuis le STEP » ne retrouve pas les pièces (arbre refait par le script, comme l'anneau et la matrice).
14. ⏳ **À reporter dans la recette, partie B** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\neopixel.kompix` → boîtier beige 5 × 5 à lentille ronde, chanfrein au coin bas-droit, 4 pattes en J ; essai LED : le boîtier s'allume, pas les pattes ; case « Collisions » : rien en rouge ; vue de dessus avec le dessin : chaque pastille sur sa patte.

---

# v2026.10.0.95 (Kompix Editor) — neopixel-matrix : volume réel importé (Adafruit_CAD_Parts, MIT) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ de la liste = `neopixel-matrix`. Aucun dossier nouveau dans `imports/` (17 composants, `0-Réserve` exclu). Dossier `imports/neopixel-matrix/` : un seul fichier `1487 NeoMatrix 8x8.step`.

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `neopixel-matrix.kompix` | 16 418 o | 199 220 o |
| dont maillages GLB (66, compressés dans l'archive) | — | ~127 000 o (carte 28 033, 64 LED × ~1 510, condensateurs 2 398) |
| dont STEP archivé | — | 45 384 o (STEP brut 378 899) |

12. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` emporte les maillages (GLB reconnu par `formatMaillage`) ; toujours pas de décodeur meshopt côté Kablix : ne pas recopier ce paquet avant le lot de recopie (noté aux lots .81, .92, .94).
13. ⏳ **À confirmer par Frank** : couleurs du fichier gardées (carte kaki ; la vraie 1487 est noire : recolorer comme l'anneau ?) ; pastilles du dos calculées au pas de 2,54 (la vraie matrice a ses pastilles d'entrée et de sortie sur deux bords opposés) ; 64 GLB de LED presque identiques (~96 ko) : un maillage partagé par les 64 pièces allégerait le paquet de moitié, si le format l'accepte ; « Refaire le maillage depuis le STEP » ne retrouve pas les pièces (arbre refait par le script, comme l'anneau).
14. ⏳ **À reporter dans la recette, partie B** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\neopixel-matrix.kompix` → carte 71 × 71, 64 LED à lentille ronde, petits condensateurs entre elles ; essai LED : LED 0 en haut à gauche, puis ligne par ligne ; case « Collisions » : rien en rouge (condensateurs en décor) ; vue de dessous : 4 pastilles dorées près du bord sud.

---

# v2026.10.0.94 (Kompix Editor) — led-ring : volume réel importé (Adafruit_CAD_Parts, MIT) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ de la liste = `led-ring`. Aucun dossier nouveau dans `imports/` (17 composants, `0-Réserve` exclu). Dossier `imports/led-ring/` : un seul fichier `1463 16x NeoPixel Ring.step`.

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `led-ring.kompix` | 11 249 o | 48 316 o |
| dont maillages GLB (17) | — | 38 612 o |
| dont STEP archivé | — | 19 800 o (STEP brut 114 270) |

12. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` emporte les maillages du paquet (GLB reconnu par `formatMaillage`), mais `scene3d.mts` les lit par `GLTFLoader` sans décodeur meshopt : ne pas recopier ce paquet dans Kablix avant le lot de recopie (déjà noté aux lots .81 et .92). Les LED y sont des pièces maillées tournées (`rot`) portant `pixel` : à contrôler à ce lot.
13. ⏳ **À confirmer par Frank** : recoloration (le fichier est tout gris) ; pastilles du dos calculées au pas de 2,54 (l'anneau réel a ses pastilles PWR/GND/DIN/DOUT réparties autrement) ; « Refaire le maillage depuis le STEP » rendrait des LED non remises droites (STEP d'origine), comme les broches du HC-SR04.
14. ⏳ **À reporter dans la recette, partie B** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\led-ring.kompix` → couronne noire Ø 44, 16 LED blanches ; essai LED : chaque LED s'allume de sa couleur, LED 0 en haut puis sens horaire ; vue de dessous : 4 pastilles dorées au sud.

---

# v2026.10.0.93 (Kompix Editor) — hall : volume réel importé (FreeCAD-library, CC-BY 3.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ de la liste = `hall` (recette B1.9 « à refaire, on verra plus tard pour les allures » ; la consigne de nuit l'inclut). Dossier `imports/hall/` : un seul fichier `TO-92.step`. Aucun dossier nouveau dans `imports/` (17 composants, `0-Réserve` exclu).

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `hall.kompix` | 2 219 o | 38 142 o |
| dont maillages GLB (2) | — | 7 016 o |
| dont STEP archivé | — | 31 581 o (STEP brut 162 106) |

11. ⏳ **Kablix (lecture seule)** : la boîte du Hall est prise sur tout le groupe (`vue3d.mts`, `Box3.setFromObject`), décor compris : les pattes allongent la boîte vers le bas seulement (écarts X et Y inchangés). `scene3d.mts` charge les GLB par `GLTFLoader` sans décodeur meshopt (repli : boîte grise) : ne pas recopier ce paquet dans Kablix avant le lot de recopie (déjà noté aux lots .81 et .92).
12. ⏳ **À confirmer par Frank** : TO-92 ROND de transistor (le A3144 réel est souvent en TO-92S aplati) ; décalage X de +1,27 (boîtier au-dessus de la patte GND) ; pattes en décor ; « Refaire le maillage depuis le STEP » dans l'éditeur rendrait le maillage non tourné (STEP d'origine), comme les broches du HC-SR04.
13. ⏳ **À reporter dans la recette, partie B (B1.9)** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\hall.kompix` → TO-92 noir, plat vers l'avant, 2 pièces dans la liste (pattes en Décor) ; vue de dessous : 3 bouts de pattes alignés au pas de 2,54.

---

# v2026.10.0.92 (Kompix Editor) — hcsr04 : volume réel importé (FreeCAD-library, CC-BY 3.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ de la liste = `hcsr04`. Aucun dossier nouveau dans `imports/` (17 composants, `0-Réserve` exclu). Le dossier `imports/hcsr04/` contient `HC-SR04_couleurs.step` : version de Frank du modèle FreeCAD-library (solides nommés `PCB`, `transducteur_T`, `broches`… et colorés) — c'est elle qui est prise.

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `hcsr04.kompix` | 2 894 o | 486 323 o |
| dont maillages GLB (13) | — | ≈ 162 800 o |
| dont STEP archivé | — | 414 389 o (STEP brut 2 454 889) |

11. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` emporte les maillages d'un `model3d.json` (`p.mesh`) : les 13 GLB y arrivent, le `.stpZ` est ignoré sans gêne ; le faisceau est lu par l'axe `faisceau` (`capteurs.mts`, `vue3d.mts`), pas par la boîte. Reste la lecture des GLB compressés (meshopt) : lot de recopie Kablix (déjà noté au lot .81). Faisceau à Z = 13 au lieu de 13,6 et boîte changée : démonstrateur `radar-ultrason` à revoir au lot de recopie.
12. ⏳ **À confirmer par Frank** : broches recalées au pas de 2,54 (le modèle d'origine est au pas de 2,0) ; noms de pièces gardés tels que dans son STEP ; axes sur les 4 trous de fixation de la carte (non créés).
13. ⏳ **À reporter dans la recette, partie B** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\hcsr04.kompix` → module bleu réel, 13 pièces dans la liste, bille `faisceau` entre les transducteurs à leur sommet ; vue de dessous : 4 broches coudées alignées sur les trous de la carte ; insérer le HC-SR04 dans un ensemble depuis la bibliothèque → même volume (pas une boîte grise).

---

# v2026.10.0.91 (Kompix Editor) — roulement : volume réel importé (FreeCAD-library, CC-BY 3.0) (Frank, 06/12/2026)

1. ℹ️ **Choix** : premier ⬜ de la liste = `roulement` (dossier `imports/roulement/`, un seul fichier `608ZZ_Ball_Bearing.step`). Aucun dossier nouveau dans `imports/` (17 composants, `0-Réserve` exclu). Le renommage `palier` → `roulement` (B1.6) était déjà fait en v2026.10.0.84 : l'alias de lecture `palier` reste (`TYPE_ALIASES`) ; Kablix-mecatronique ne nomme pas le type `palier` dans `src/` (lecture seule, les occurrences du mot y sont d'un autre sens).

| | avant (2026.12.0) | après (2026.12.1) |
|---|---|---|
| `roulement.kompix` | 3 319 o | 20 133 o |
| dont maillage GLB | — | 16 592 o |
| dont STEP archivé | — | 8 133 o (STEP brut 39 363) |

10. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` emporte les maillages d'un `model3d.json` (`p.mesh`) : le GLB y arrive, le `.stpZ` est ignoré sans gêne. Reste la lecture des GLB compressés (meshopt) : lot de recopie Kablix (déjà noté au lot .81).
11. ⏳ **À confirmer par Frank** : pièce unique (un seul solide dans le STEP, couleurs par face) au lieu de trois pièces bague/joint/bague ; matière `alu` gardée.
12. ⏳ **À reporter dans la recette, partie B** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\roulement.kompix` → roulement chanfreiné gris, flasques noirs, bille `alesage` au centre de l'alésage ; l'insérer dans un ensemble depuis la bibliothèque → même volume (pas une boîte grise).

---

# v2026.11.5.451 — Recette mécatronique mise à jour : reports en attente depuis le 04/12 (Frank, 09/12/2026)

1. ✅ **Constat de Frank** : « la recette ne semble pas avoir été modifiée, les ok nok sont restés ». Cause : les lots v439 à v445 et Kompix Editor v2026.10.0.79 à .87 avaient écarté la recette, que Frank avait modifiée sans l'enregistrer. Ils notaient chacun « à reporter dans la recette », mais rien n'était reporté.
2. ✅ Saisies de Frank gardées mot pour mot (après « Ton constat »). Raccourcis `ok`/`nok`/`??`/`NN` remplacés par ✅/❌/❓/⬜. Encadré « Mise à jour du 09/12/2026 » en tête de la recette.
3. ✅ Cases remises à ⬜ « corrigé vN, à revérifier » : A5.1 (v439, v444 ; Attendu et A5.2 réécrits pour le Hall 3D), A5.3 et A7.2 (v440), A7.1 et A8.1 (v445, Attendu des couleurs réécrit), B1.6 et B1.7 (v2026.10.0.84). Réponses écrites : A4.5 (v441), A7.3 (v445). A8.2 réécrite (démonstrateur radar, v442). B1.9 ⏳, B1.10 ℹ️ (réponse de Frank : cotes en mm).
4. ✅ Étapes neuves : K6.18 à K6.20 (v2026.10.0.80 à .82), K11 axes et points d'ancrage (.83), K12 bibliothèque assemblable (.85), K13 contraintes et liaisons (.86), B7 cartes Uno/Mega/Pico (.87). Étape 0.3 : `roulement` (ex-palier).
5. ℹ️ Lot sans code : ni CHANGELOG ni `.vsix`. Seuls la recette, `todo.md` et `package.json` sont enregistrés ; les autres fichiers modifiés chez Frank (exemples, testkablix) restent tels quels.
6. ⏳ Frank : abandonner ses copies de `bras-servo-aimant.projix` et `robot-step.projix`, régénérer (`node scripts/_exemples-meca.mjs bras-servo-aimant`, `node scripts/_exemple-step.mjs`), puis dérouler les ⬜.

---

# v2026.10.0.90 (Kompix Editor) — engrenage : volume réel importé (BOSL2, BSD-2) (Frank, 06/12/2026)

1. ℹ️ **Choix** (la consigne laissait juger : denture BOSL2 à la fabrication, ou forme calculée gardée) : denture BOSL2 retenue, sans GLB ni OpenSCAD à l'exécution. Un GLB par nombre de dents et par épaisseur serait énorme ; à la place, le profil d'UNE dent de `spur_gear2d(mod=1, teeth=n)` est sorti par OpenSCAD pour n = 8 à 200, puis injecté dans `shape.mjs` à la fabrication. Un engrenage droit BOSL2 étant l'extrusion de ce contour, le volume est celui de BOSL2 ; épaisseur et alésage restent réglables.
10. ℹ️ **Kablix (lecture seule)** : `src/systemeVolumes.ts` lance `shape.mjs` sans `import` ni maillage : la denture BOSL2 y arrive telle quelle, rien à recopier.
11. ⏳ **À confirmer par Frank** : profil injecté plutôt que GLB ; déport de profil BOSL2 gardé pour les petits pignons (cotes de tête changées sous 17 dents) ; dessin 2D qui suit la denture BOSL2.
12. ⏳ **À reporter dans la recette, partie B** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\engrenage.kompix` → roue 20 dents, bille `moyeu` au centre ; propriété dents 8 puis 200 → denture régulière, pas de trou ni de dent tordue ; alésage 0 → roue pleine.
13. ⏳ Doc EN (`docs/bibliotheque.md` partie EN si elle existe, description EN du paquet déjà écrite) : avant publication.

---

# v2026.10.0.89 (Kompix Editor) — roue : volume réel importé (FreeCAD-library, CC-BY 3.0) (Frank, 06/12/2026)

1. ℹ️ **Reprise d'un lot interrompu** : la série `.50` avait commencé la roue le 09/12 à 20:00 et s'était arrêtée à 20:13 sur la limite de 5 h (journal `C:/Users/Frank/.claude/nuit/journal/2026-12-09.log`). Les fichiers modifiés entre 20:05 et 20:13 étaient ce travail : repris et terminés. Les autres fichiers modifiés chez Frank (`.gitignore`, `led-strip.kompix`, `package-lock.json`, fixture `araignee.model3d.json`, `TestKompixEditor/`…) : non touchés, non enregistrés.

| | avant (2026.11.0) | après (2026.12.0) |
|---|---|---|
| `roue.kompix` | 2 598 o | 1 052 372 o |
| dont maillages GLB | — | 132 348 o (jante 38 848, pneu 93 500) |
| dont STEP archivé | — | 963 360 o (STEP brut 5 555 823) |

11. ⏳ **Kablix (lecture seule)** : `src/systemeVolumes.ts` lance `shape.mjs` et emporte les maillages d'une forme calculée (`p.mesh`) : la roue y arrive avec ses deux GLB, le `.stpZ` est ignoré sans gêne. Reste la lecture des GLB compressés (meshopt) : lot de recopie Kablix (déjà noté au lot .81). Boîte de roue 29,115 au lieu de 26 : à reprendre dans les démonstrateurs Kablix (`robot-deux-roues`) au lot de recopie.
12. ⏳ **À confirmer par Frank** : volume réel seulement à Ø 65 (autres diamètres calculés) ; bossage côté moteur vers −X ; matière `pmma` pour jante et pneu.
13. ⏳ **À reporter dans la recette, partie B** : ouvrir `C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\roue.kompix` → roue jaune crantée, bille `moyeu` au centre ; propriété diamètre 100 → roue calculée ; revenir à 65 → roue réelle ; insérer la roue dans un ensemble depuis la bibliothèque → roue réelle (pas une boîte grise).

---

# v2026.10.0.88 (Kompix Editor) — Contraintes gardées, robot araignée assemblé depuis la bibliothèque (Frank, 07/12/2026)

1. ℹ️ **Priorité assemblage terminée, la série des composants importés reprend (`.50`).**
10. ℹ️ **Échecs connus, hors lot** : `led-strip.kompix` (connu) ; `araignee.kompix`, montage et bornes araignee, plus « boîte three.js = iso3d » au banc → fixture `packages/kompix-core/test/fixtures/araignee.model3d.json` modifiée par Frank le 07/12 à 19:21 (pièce « engrenage »), non enregistrée, non touchée ; « face HAUT » du cube au banc, présent avant le lot.
11. ⏳ **Lot de recopie Kablix** : champs `fixe`/`repere`/`angle`, solveur simple, contraintes rejouées à l'ouverture, paquets plaque-corps/femur/tibia, collisions comptées par composant.
12. ⏳ **À confirmer par Frank** : réutilisation du champ `contraintes` (pas de nouveau format) ; cotes des trois pièces araignée ; pièce fixe = première pièce par défaut ; pas d'interface pour choisir la pièce fixe (champ `fixe` dans le fichier seulement) ; tolérance de rejeu 0,01 mm.
13. ⏳ **À reporter dans la recette, partie K** :
   - ouvrir `docs/exemples/araignee-assemblee.model3d.json` (depuis `C:\- VS Code\Extensions\Kablix\kompix_editor\`) → section « Contraintes », 26 lignes ✓ ;
   - glisser la plaque de corps → les pattes suivent ;
   - sélectionner un tibia → pas de poignées, message « pièce tenue » ;
   - angle 45 sur une liaison pivot → la patte tourne en aval ; Ctrl+Z → retour ;
   - ✕ sur une contrainte → ligne retirée ; Ctrl+Z → revenue ;
   - collisions : 0.

---

# v2026.10.0.87 (Kompix Editor) — Cartes Arduino Uno, Mega et Pico en 3D (Frank, 07/12/2026)

1. ℹ️ **Licences** : le STEP officiel du Pico ne porte aucune licence ; d'après la page de licences de Raspberry Pi, il est « pour information » (ni redistribution ni adaptation). Licence du STEP officiel Arduino invérifiable. Modèles tiers : NC ou licence floue. Modèle KiCad du Pico en CC-BY-SA 4.0, écarté : sa licence s'imposerait au paquet. Rien n'est importé.
2. ✅ **Cartes sommaires, à retoucher par Frank** : `packages/kompix-core/scripts/build-cartes.ts` fabrique `components/arduino-uno.kompix` (3 781 o, 11 pièces), `components/arduino-mega.kompix` (4 598 o, 15 pièces) et `components/pico.kompix` (3 925 o, 45 pièces). Elles sont en version `2026.12.0`, Béta, `kind: 'board'`, sans pattes ni simulation, avec libellés EN + FR. Circuit et trous sont aux cotes officielles : Uno 68,58 × 53,34 au contour réel, Mega 101,6 × 53,34 en rectangle simplifié, Pico 51 × 21 × 1 mm. Blocs extrudés : USB, jack, reset, puces, connecteurs, 40 pastilles sur le Pico.
3. ✅ **Axes** : `fixation-N` au centre de chaque trou, sous la carte, direction Z, portés par `carte` ; `usb` à la sortie de la prise, −X ; `dessous` au centre du dessous.
4. ✅ **Groupe « Cartes »** de la bibliothèque (`library.ts`, `library-panel.ts`, chaîne `Boards` → FR « Cartes »), placé entre Mécanique et Électronique et tiré de `kind: 'board'`. Une carte rangée dans un dossier utilisateur reste dans « Ma bibliothèque ».
5. ✅ **Tests** :
   - `packages/kompix-core/test/cartes.test.ts`, 15 tests : cotes et trous au 1/10 mm, axes, trous retrouvés par `anchor.ts` à ≤ 0,05 mm, aucun bloc sur un trou ;
   - `library.test.ts` : groupe, libellés FR, Béta, ordre des groupes ;
   - banc section 19 bis : les trois cartes sont insérées au double-clic à vraie souris et leurs axes sont repris sur la pièce insérée.
6. ✅ **Contre-épreuve du banc** : classement en cartes neutralisé → 2 échecs (groupes, « Boards » vide), puis restauré → tout vert.
7. ✅ **Captures**, dans `C:\- VS Code\Extensions\Kablix\kompix_editor\packages\kompix-editor\node_modules\.cache-bench\` : `cartes-inserees.png`, `carte-arduino-uno.png`, `carte-arduino-mega.png`, `carte-pico.png`.
8. ✅ **Livraison** :
   - typecheck OK ;
   - kompix-core 428/428 ; éditeur 324/325 (seul échec : `led-strip.kompix`, déjà connu, hors lot) ; banc tout vert ;
   - `kompix-editor-2026.10.0.87.vsix` construit, NON installé ;
   - `docs/bibliotheque.md` (section Cartes) et CHANGELOG à jour ;
   - enregistrement `80d2a31` sur `main`.
9. ⏳ **Recopie Kablix** : `src/systemeVolumes.ts` (`volumeDePaquet`) lit déjà les pièces extrudées, donc ces paquets comme volumes. Reste à relier les BoardIds `uno`/`mega`/`pico` aux types de paquet `arduino-uno`/`arduino-mega`/`pico`.
10. ⏳ Pico W, Pico 2 et Pico 2 W : même empreinte, le paquet `pico` sert pour l'instant. Paquets séparés à décider.
11. ⏳ Fiche `docs/en/` et autres langues : attendent la publication.
12. ⏳ **À reporter dans la recette, partie B** :
   - ouvrir un `.model3d.json` → groupe « Cartes » entre Mécanique et Électronique, trois cartes avec vignette et pastille Béta ;
   - double-clic sur Uno, Mega, Pico → cartes insérées, circuit et trous visibles ;
   - liste des axes : `fixation-1…`, `usb` (−x), `dessous`, portés par la carte ;
   - Coaxial `fixation-1` sur un trou de la plaque du châssis, puis `fixation-2` → trous concordants ;
   - Plan sur plan `dessous` sur le dessus de la plaque → carte à plat ;
   - Frank juge l'allure (carte sommaire à retoucher).

# v2026.10.0.86 (Kompix Editor) — Contraintes sur les arêtes et sur les liaisons (Frank, 07/12/2026)

7. ℹ️ **Constat de l'essai** : un pivot pose le moyeu sur le point de l'arbre (centre du moteur) ; la roue est coaxiale mais à faire glisser le long de l'axe pour sortir du châssis. Piste : point d'axe en bout d'arbre dans `moteur-dc`, ou décalage le long de l'axe dans le panneau Liaison.
9. ⏳ **Lot de recopie Kablix** (Kablix lu seulement, rien modifié) : lire `contraintes` et `liaisons` d'un ensemble `model3d.json` ; liaisons → `buildKinematics` (pivot, glissière, pivot glissant, rotule ; encastrement = pièce soudée au porteur) ; recopier `constraints.ts` si Kablix doit poser des contraintes.
10. ⏳ **À reporter dans la recette, partie K** : insérer châssis, moteur TT, roue ; « Contraindre » → survol d'un trou du moteur (repère jaune, bulle) → clic, puis trou de l'équerre → moteur plaqué, trous confondus ; second trou → rien ne bouge ; face sur face avec décalage 2 → écart de 2 mm ; arête avec Maj → bouts confondus ; élément de la même pièce → refusé ; rotation non quart de tour → « Tourner la pièce d'abord » ; Échap au milieu → rien ; Ctrl+Z → tout revient ; « Liaison » → axe `moyeu` puis `arbre`, Pivot → roue sur l'arbre, ⛓ dans la liste ; déplacer le moteur → la roue suit ; enregistrer, rouvrir → contraintes et liaison gardées.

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

10. ⏳ Limites : pas de direction libre (le format n'a que x/y/z ±) ; un axe aligné dans une autre direction est refusé (« tourner la pièce d'abord ») ; changer l'échelle ou l'axe vertical d'un maillage ne déplace pas ses axes ; copies miroir et pièces de même nom (hors la première) sans lien `piece`.
11. ⏳ À reporter dans la recette, partie K : choisir une pièce, « Ajouter un axe », survoler → repère jaune et bulle ; créer un axe par une face, par le bord d'un trou (Ø affiché juste), par une arête (milieu, puis Maj = bout) ; renommer (`pose`, suggestions) ; supprimer ; Ctrl+Z / Ctrl+Y de chaque geste ; enregistrer, rouvrir → axes présents, « Porté par … » affiché ; déplacer la pièce → l'axe suit ; Coaxial entre deux axes créés sur deux pièces → la pièce se place, un seul Ctrl+Z.
12. ℹ️ Recette B1.7 : châssis absent de `components/imports/`, aucun composant châssis cette nuit.

---

# v2026.10.0.82 (Kompix Editor) — STEP d'origine archivé dans le paquet (Frank, 06/12/2026)

9. ⏳ Un `.scad` est gardé seul : ses `include`/`use` ne suivent pas ; pas de remaillage depuis un `.scad` (la commande ne vise que les STEP).
10. ⏳ Chemin `.projix` de Kablix (`system/`) : pas de source archivée ni de lien, inchangé.
11. ⏳ Aucune action dans l'inspecteur : la commande de la palette suffit pour l'instant.
12. ⏳ À reporter dans la recette, partie K : « Importer… » un STEP (`608ZZ_Ball_Bearing.step`) puis enregistrer → le `.kompix` contient `sources/608zz-ball-bearing.stpZ` (ouvrir le paquet comme un zip ; le `.stpZ` s'ouvre dans FreeCAD) ; Ctrl+Z de l'import avant enregistrement → la source part avec les pièces ; commande « Refaire le maillage depuis le STEP… », finesse « Très fin » → message des tailles, alésage plus lisse, Ctrl+Z rend l'ancien maillage ; « Importer… » un `.scad` → `sources/<nom>.scad` dans le paquet ; ouvrir le composant dans Kablix → aucun changement.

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
4. ✅ (v2026.11.5.428) Défaut latent relevé en relisant l'enregistrement : composant réenregistré depuis l'atelier = paquet sans volume 3D (point 1.13 en tête).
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

4. ✅ Libellés : `TextesVue.cube` rempli par `vue3d-page.mts` via `t()` ; 16 chaînes FR dans `i18n.mts` (reprises de Kompix Editor). ⏳ ES/ZH avant publication.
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

3. ⏳ **Choix faits sans Frank, à confirmer** : `keypad` pris en suivant de la proposition ; cotes à l'échelle du dessin ; interaction et état enfoncé non portés par le format ; `hardkeys` hors du modèle de simulation (dessin seul). Constat côté Kablix : la fiche `docs/fr/composants/keypad.md` ne parle pas des touches dures, et la fiche EN garde un libellé `Colonnes` ; à reprendre si Frank le veut.
4. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.384 — recette de test de la piste mécatronique

1. ✅ **[Recette mécatronique.md](Recette%20mécatronique.md)** à la racine : préparation (paquet, F5 de Kompix Editor, paquets `meca` copiés dans la bibliothèque, tests automatiques facultatifs), partie A Kablix (aimant 2D, Hall + aimant, `system.json` à l'ouverture, vue 3D, trois démonstrateurs, capteurs 3D), partie B Kompix Editor (bibliothèque méca, vingt composants électroniques 3D, fabrication laser/STL/OpenSCAD, import STEP, chaîne STEP → Kablix ; la visionneuse renvoie à son `Tests.md` sans le recopier), partie C points en attente. Une case Résultat (✅/❌/❓) par étape. Relevés faits par deux sous-agents en lecture seule.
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

# v2026.11.5.381 — D9s : consigne Kompix Editor (pilote PWM PCA9685 en 3D)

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

# v2026.11.5.378 — D9q relu (capteur d'inclinaison en 3D)

1. ✅ **Relecture** du lot Kompix Editor `v2026.10.0.39` (enregistrement `878cc7f`, exécuté par le lanceur le 27/11 à 23:00) : `convert-tilt.ts`, `components/source/tilt/` (`pins.json` = GND, VCC, OUT à l'est, x = 100, y = 20 à 40, identique au `pinInfo` de `tilt-switch-element.mts`), capture, modèle `tilt` dans `sim.ts` (`tiltSim`, actif haut, aucun champ), `sim-tilt.test.ts` (2), `tilt.test.ts` (5). Conforme à la consigne v377 : `pir` non réutilisé et inchangé, champs `sticky`/`state` refusés ; trois contre-épreuves faites (rôle `out` → `DO`, broches à l'ouest, ordre VCC/GND/OUT).
2. ✅ **Rejoué** : kompix-core 187/187, kompix-editor 146/147 (échec connu `led-strip.kompix`, point 29 de son `todo.md`). `tilt.kompix` md5 `2ebccf87…` = celui du journal ; `heartbeat`, `ntc-temp`, `pir` inchangés.
3. ✅ **Spécification** : modèle `tilt` ajouté à la liste des modèles nommés de [systeme_specification.md](docs/systeme_specification.md) (point 145 du `todo.md` de Kompix Editor).
4. ⏳ Choix faits sans Frank (points 138-141 du `todo.md` de Kompix Editor) : cotes à l'échelle du dessin, corps en prisme diagonal posé à 2,2 sur les CMS, petits trous `g59`/`g63` non percés, CMS en plaques. Suivant proposé : `relais`.
5. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG. Pas de consigne suivante déposée (un lot par passage).

---

# v2026.11.5.377 — D9q : consigne Kompix Editor (capteur d'inclinaison en 3D) + fiche FR du tilt corrigée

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

# v2026.11.5.356 — D9a : consigne Kompix Editor (anneau de LED converti en `.kompix` 3D)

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

2. ✅ **Report** dans [systeme_specification.md](docs/systeme_specification.md) : section « Import d'un assemblage STEP (lot D8a) » (pièces, nom/id/repère, pose, liaisons, couleur, problèmes) et D8 dans « Ce qui reste à faire ».
4. ⏳ **Choix faits sans Frank, à confirmer** : source jsDelivr (repli unpkg) ; chargement dans l'hôte de l'extension ; `.projix` existant seulement (pas de création de projet) ; conversion sans `recentrer`.
5. ⏳ **`extra.couleur`** des pièces importées : la vue 3D de Kablix ne la lit pas (couleur par défaut). À traiter avec D8c.
6. ⏳ Points 50 (règles de conversion de D8a) et 52 (`package-lock.json`) du `todo.md` de Kompix Editor : Frank.
7. ℹ️ Lot sans code Kablix : pas de `.vsix`, pas de tests Kablix rejoués, pas d'entrée au CHANGELOG.

---

# v2026.11.5.353 — D8 découpé ; D8a : consigne Kompix Editor (conversion STEP → document système)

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

7. ✅ **Textes** : FR dans [i18n.mts](src/webview/i18n.mts) (34 clés : bulle, défauts du document, des rôles, des volumes et du solveur) et `bundle.l10n.fr.json` (titre du bouton). ⏳ ES/ZH avant publication.
10. ✅ **Aide** : bouton **3D** décrit dans [docs/fr/USAGE.md](docs/fr/USAGE.md) (section L'interface), entrée `view-3d` dans la table de `verify:help-bars`. ⏳ Phrase EN de `docs/en/USAGE.md` avant publication : `verify:help-bars` rouge sur ce seul contrôle d'ici là.
11. ✅ **`verify:all`** : 179/184 verts. Rejoués seuls et verts : `analyseur-trames`, `servo` (charge). Rouges connus : `verify:i18n` (ES/ZH, normal avant publication), `verify:linter` (⏳ 6 de v343), `verify:help-bars` (EN, voir 10).
13. ⏳ **Reste** : pilotage par la simulation (D6d) ; pas de vue Chrome du bouton dans l'atelier complet (le panneau est testé seul) ; vérification à l'œil par Frank.

---

# v2026.11.5.346 — D6b′ : solveur corrigé, recopié

5. ℹ️ Rien de visible pour l'utilisateur (pas encore de panneau 3D) : CHANGELOG inchangé.
6. ✅ **`verify:all`** : 178/183 verts. Rejoués seuls et verts : `analyseur-export`, `analyseur-bouton`, `analyseur-voies-partagees` (charge). `verify:i18n` (ES/ZH, normal avant publication) et `verify:linter` (⏳ 6 de v343) : rouges connus. `verify:sonde-fil` (⏳ 9 de v344) vert cette fois. Un premier passage lancé en même temps que `npm run package` a vu 127 bancs ne pas démarrer (code 0xC0000142, 0,0 s) : ne pas lancer les deux ensemble.

---

# v2026.11.5.344 — D6b : volume et axes de chaque pièce

4. ✅ **[systeme_specification.md](docs/systeme_specification.md)** : section « Volume et axes d'une pièce dans Kablix (lot D6b) », « Ce qui reste à faire » à jour.
5. ⏳ **Miroir** : le format ne disait pas l'axe ; pris = reflet par le plan X = 0 de la pièce (point de l'axe retourné en X, direction gardée). À confirmer par Frank.
6. ⏳ **Défaut du solveur relevé** (kompix-core, `rollStep`) : voie = écart des axes du châssis (90 mm) au lieu des roues (147 mm) → virage 1,6 fois trop rapide. Item D6b′ en tête, à faire dans Kompix Editor puis recopier.
7. ℹ️ Rien de visible pour l'utilisateur (pas encore de panneau, D6c) : pas d'entrée au CHANGELOG.
8. ✅ **`verify:all`** : 180/183 verts. `verify:i18n` : ES/ZH manquants (aimant, montage 3D), normal avant publication ; `verify:linter` : rouge connu (⏳ 6 de v343).
9. ⏳ **`verify:sonde-fil` rouge, hors lot**, aussi rejoué seul : « la pince s'y accroche — accroche= » et « pince violette (voie 4) — voie= ». Le lot ne touche pas le bundle de la webview (`volumes.mts` n'est importé par aucune entrée) ; à examiner dans un lot à part.

---

# v2026.11.5.343 — D6 découpé ; D6a : solveur cinématique dans Kablix

4. ℹ️ Rien de visible pour l'utilisateur : pas d'entrée au CHANGELOG (elle viendra avec la vue 3D, D6c-D6e).
6. ⏳ **`verify:linter` rouge, hors lot** : « ruban : 30 LED pilotées, 60 dessinées (Pico) (obtenu []) », rouge aussi seul ; le lot ne touche ni au linter ni aux rubans. À examiner dans un lot à part.

---

# v2026.11.5.342 — D4 : lot Kompix Editor relu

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

2. ✅ **[systeme_specification.md](docs/systeme_specification.md)** : exemple du format corrigé (axe de l'aimant `pose`, pas `horn`) ; nouvelle section « Bibliothèque mécanique de départ (lot D3) » : tableau des sept types (axes, propriétés, simulation), roues en pivot sur le châssis et moteurs encastrés (exigence du solveur), propriétés non portées par le document (rayon et dents recopiés à la main), formes calculées à lancer par la vue 3D, types partagés avec Kablix ; « Ce qui reste à faire » à jour.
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

3. ✅ **Consigne** `C:/Users/Frank/.claude/nuit/a-lancer/kompix_editor.md` : module pur `roles.ts` (`ROLES`, `parseRole`, `effectiveRef`, `checkRoles` avec schéma facultatif), tests avec contre-épreuve, rôle dans l'inspecteur seulement si un champ « nom » de pièce existe (sinon ⏳), `docs/nommage.md` ; livraison `v2026.10.0.16`.
4. ⏳ Choix faits sans Frank, à confirmer par lui : `roue` accepte un `servo` comme entraîneur (en plus de `moteur-dc`) ; suffixes de CAO (`(1)`, `.001`) non reconnus avant D8 ; rôles des capteurs de D7 (HC-SR04, fin de course) reportés à D7.
6. ℹ️ Kablix : aucun code touché, CHANGELOG inchangé (rien ne change pour l'utilisateur), pas de `.vsix`.

---

# v2026.11.5.336 — servo supprimé : ses aimants se détachent

1. ✅ **Défaut** : supprimer un servo laissait ses aimants fixés sur un repère disparu ; erreur au lancement de la simulation, cadre rouge (⏳ 5 de v333).
5. ⏳ **Champ progressif** (⏳ 15 de v328) : bloqué. Le Hall du catalogue est tout-ou-rien (sortie à drain ouvert) ; décroissance et pôles N/S ne changent rien sans un capteur analogique ou polarisé, à définir par Frank (règle « simulation précisée au cas par cas »).
6. ⏳ Fiche EN : avant publication.

---

# v2026.11.5.335 — emplacements des tests aimant mesurés dans le vrai éditeur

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

4. ℹ️ ⏳ 6 de v329 (`renommerRepere()` du document système) : reste sans objet tant que l'éditeur ne renomme rien ; à brancher si Frank ajoute un renommage de repère.

---

# v2026.11.5.329 — D1 (Kablix) : document système dans le `.projix`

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

4b. ⬜ Première publication par étiquette à la prochaine VRAIE publication (2026.11.6) : `git tag` + `git push origin vX`, approbation dans Actions, plus de `npm run publier`.
5. 🔧 Après la première publication CI : CLAUDE.md, `/livre`, commentaires de `scripts/publier.mjs`, sort des PAT ; puis les trois autres extensions (consigne par dossier).

---

# v2026.11.5.326 — bilan ESP32-C3 / S3, piste 12 de la roadmap

3. ⏳ Lots 1 à 6 en attente d'une décision de Frank.

---

# v2026.11.4.322 — dessins SVG de l'aide aux couleurs du thème

3. ✅ **Courbes traduites** `docs/en|es|zh/images/CourbeLED.svg` (copies du dessin FR, libellés et séparateurs décimaux traduits) ; fiches EN/ES/ZH repointées dessus. Règle le ⏳ 7 de v321.

---

# v2026.11.4.320 — icône Kablix renvoyée à l'Explorateur après mise à jour (rapport 08c2ca50)

1. ℹ️ **Rapport** : 2026.11.2 → mise à jour 2026.11.4 en cours de session (14:41) → au redémarrage, l'icône ramène toujours à l'Explorateur ; désinstaller/réinstaller répare. Kablix n'appelle jamais l'Explorateur et une seule erreur dans les journaux : le renvoi se fait côté VS Code, avant que la vue Kablix devienne visible. Cause non trouvée.
2. ℹ️ **Pas reproduit** dans un VS Code jetable (`V:\Temp Perso\Repro`, 1.146.0) : 2026.11.2 de la place de marché, mise à jour automatique en cours de session, redémarrage, clic réel (CDP) ; clic pendant la grâce (activation `onView` comme l'élève) ; vues et conteneurs de `package.json` identiques entre 2026.11.2 et 2026.11.4.
7. ⏳ **Attendre le prochain rapport** de l'élève sur ce défaut (sans réinstaller avant d'envoyer) : la trace dira si le volet Kablix devient visible ou non. Seules la session en cours et la précédente partent dans le rapport.
8. ℹ️ **Rapport 8f891187** (19/11, même poste, même compte) : envoyé depuis la 2026.11.4 publique (build 318), donc **sans** la trace du clic. Journaux du 19/11 : une seule ligne Kablix, activation `onCustomEditor:kablix.projix` (projet ouvert depuis l'Explorateur), aucune erreur, aucun canal « Kablix — suivi ». Rien de neuf sur la cause : la trace ne servira qu'une fois la 2026.11.5 publiée et installée sur ce poste.

---

# v2026.11.4.318 — préparation de la publication 2026.11.4

3. ✅ **Guide Codespaces EN/ES/ZH** (`docs/en|es|zh/Codespaces.md`, ⏳ de v316). Aucune autre chaîne nouvelle depuis la 2026.11.3.

---

# v2026.11.3.316 — GitHub Codespaces

1. ✅ **Modèle** [devcontainer.json](docs/exemples/codespaces/.devcontainer/devcontainer.json) : image Ubuntu, `electropol-fr.kablix`, arduino-cli dans `/usr/local/bin` (déjà dans le PATH, trouvé par `whichSync`) + cœur `arduino:avr`. Hors `.vsix` (`docs/exemples/**`).
2. ✅ **Guide FR** [Codespaces.md](docs/fr/Codespaces.md) : mise en place, limites (USB, serveur Pico W local, vscode.dev), coût.
3. ✅ Guide EN/ES/ZH : fait en v318.
4. ⏳ Modèle non essayé dans un vrai codespace (pas de Docker ici) : à valider par Frank.
5. ℹ️ **Chiffrage vscode.dev** (pas commencé) : socle web ≈ 7 j — point d'entrée `browser` (2 j), `node:fs/path/crypto` → `workspace.fs`/`Uri`/Web Crypto (2 j), USB Pico, Inkscape, IDE Arduino, `netserver` et zip désactivés (1 j), `.kompix` par `fetch` (0,5 j), bancs (1,5 j). MicroPython complet, Arduino par `.hex` importé. Compilation Arduino : serveur arduino-cli +4 j + hébergement, ou avr-gcc WASM +3-4 semaines.

---

# v2026.11.3.315 — 2026.11.3 en ligne, rp2040js 1.4.2

2. ✅ **rp2040js 1.4.1 → 1.4.2** (sortie le 14/11/2026) — seul `cortex-m0-core.js` change : drapeaux C/V de ADCS et SBCS (retenue passée en argument au lieu d'être ajoutée à l'opérande, faux quand l'opérande valait 0xFFFFFFFF), C conservé sur décalage par 0 (ASRS, LSLS, LSRS, RORS registre) et LSLS registre au-delà de 32. Nos retouches gardées : les 10 changements d'amont reportés ligne à ligne sur le cœur corrigé (script validé : 1.4.1 vierge + report = 1.4.2 au bit près), le générateur relancé sur le vierge pour la référence du banc (`_decode-reference.json`) ; fusion et sortie du générateur ne diffèrent que par la lecture d'opcode directe en flash. Nouveau `patches/rp2040js+1.4.2.patch`, réappliqué au bit près après réinstallation propre. Ancien correctif déplacé dans `A Examiner/patches/rp2040js+1.4.1.patch` (à trancher par Frank). Procédure de montée notée en tête de `_gen-decode-rp2040.mjs`.

---

# v2026.11.2.312 — Signaler un problème

7. ℹ️ Non essayé : la fenêtre dans VS Code et l'envoi réel (URL absente). Contre-épreuve sans objet (fonction neuve).
8. ⏳ ES/ZH : chaînes de la fenêtre, `kablix.cmd.reportProblem` ; `docs/en/USAGE.md`.

---

# v2026.11.2.311 — environnement Arduino : extension sœur fraîchement installée

2. ✅ **Extension sœur Arduino VsCode IDE** (session Claude lancée dans son dossier, historique rangé là-bas) : `Arduino_BuiltIn` posé au parcours d'installation initial (et proposé si seul ce lot manque), bouton « Installer la bibliothèque » après `X.h: No such file or directory`, banc 45 contrôles. Enregistrement `b8a1f99` sur son `main`, build `2026.10.0.42`. ⏳ Son `.vsix` n'a pas pu s'installer (extension active, fichier verrouillé) : à installer à la main.

---

# v2026.11.2.310 — bibliothèques de base Arduino et environnement absent

4. ✅ Banc `verify:arduinolibs` : 34 contrôles (lot de base, câblage, traduction). `verify:compiler`, `verify:arduinocli` verts. FR : 4 chaînes dans `bundle.l10n.fr.json`. ⏳ ES/ZH avant publication.

---

# v2026.11.2.308 — bugs élèves du build 303 (dossier Bugs)

6. ℹ️ **Élève M : projix masqué par l'explorateur** — non capturé : ses traces datent toutes d'après 15:11, donc de 2026.11.2. Le symptôme est celui d'avant le correctif v296 (projix ouvert dans la colonne du code, code réaffiché au clic sur l'onglet) ; la « fermeture puis réouverture » qui l'a réglé est le redémarrage de 15:11 qui installait 2026.11.2. ⏳ À rouvrir seulement s'il revient : en 2026.11.2 le canal « Kablix — trace focus » existe encore, il a disparu ensuite (v305).
8. ⏳ ES/ZH : « Project loaded ({0} unknown component(s) ignored: {1}) » (`i18n-es.mts`, `i18n-zh.mts`) ; « Open the component manager » et l'avertissement des composants inconnus (`bundle.l10n.es.json`, `bundle.l10n.zh-cn.json`).

---

# v2026.11.2.306 — restes de l'audit, tranchés par Frank

9. ℹ️ **`.kompix` du dossier de travail classé `local`** : laissé tel quel (choix de conception, confirmé).
10. ⏳ **Reste de l'audit, non tranché** : annulation qui déclare le projet propre (`settling`/`restoring`) ; SVG interne des composants perso en `innerHTML`.
11. ⏳ ES/ZH : chaînes du linter `strip-length` (2), message du serveur local, « An upload is already running. », `kablix.config.picowServerOnLan` ; `docs/en` (et ES/ZH) des fiches `picow`/`pico2w`.

---

# v2026.11.2.305 — audit complet : corrections

19. ⏳ **Non corrigé, à trancher par Frank** : annulation qui déclare le projet propre (`settling`/`restoring`, constat seulement probable, correction risquée pour le « refaire ») ; SVG interne des composants perso en `innerHTML` (la CSP bloque déjà l'exécution) ; serveur réseau sur `0.0.0.0` (voulu ?) ; `numAttr` refuse 0 (12 appelants, divisions) ; `busy` de l'envoi Pico posé tard ; `.kompix` du dossier classé `local` sans question (choix de conception).
20. ⏳ ES/ZH : « The upload tool did not answer in time and was stopped. »

---

# v2026.11.2.303 — préparation de la publication 2026.11.2

7. ✅ **L78SxxCV** : fiche `help/l78sxxcv/en|es|zh.md` (⏳ de v.230-236) ; bloc `l10n` FR/ES/ZH ajouté ; mention « Béta » retirée de la fiche FR (validé en v238) ; composant 2026.11.0 → 2026.11.1. Paquets + index reconstruits, `verify:kompix` 43/43.
9. ⏳ Traces 292-294 (`trace(`, `trace-focus.ts`, `TRACE_DOM_SCRIPT`, `__kablixApi`, `traceDom`) toujours dans le code : à Frank de dire si elles partent avant la mise en ligne.

---

# v2026.11.1.302 — étiquette « résistance grillée » restée en anglais

3. ⏳ ES/ZH de cette chaîne : avant publication.

---

# v2026.11.1.301 — Pico : entrée PULL_UP lue à 0, interrupteur à glissière commun → broche

5. ⏳ Limite : un rappel EXTERNE contraire au rappel interne (10 kΩ vers la masse + PULL_UP) n'est pas résolu électriquement ; la broche lit le rappel interne. À reprendre si besoin via le solveur (tension du nœud).
6. ℹ️ Moteur AVR non touché (avr8js gère déjà le rappel interne dans PIN).

---

# v2026.11.1.297 — catégorie « Passive » renommée « Discretes »

4. ⏳ `docs/en/USAGE.md` (lignes 578 et 692), `docs/es/USAGE.md`, `docs/zh/USAGE.md` : remplacer `Passive` / « Passive » avant publication.

---

# v2026.11.1.296 — deux défauts de disposition vus dans la trace du .projix gris

5. ⏳ Les traces 292-294 restent (voir v294).

---

# v2026.11.1.295 — fiche d'aide LM35A enrichie

3. ⏳ Fiche EN/ES/ZH du LM35A : avant publication.

---

# v2026.11.1.294 — repères de chargement de la page (.projix gris)

4. ℹ️ 06/11 : plus reproductible. VS Code a redémarré (la fenêtre fautive tournait depuis le 04/11) ; Etalonnage, test1 et test2 s'ouvrent normalement. Cause probable : affichage des webviews dégradé dans la vieille fenêtre. Si le gris revient : lire les repères de la page dans le canal « Kablix — trace focus ».
5. ⏳ Traces 292-294 GARDÉES quelques jours (décision de Frank, 06/11), puis à retirer : `trace(`, `trace-focus.ts`, `TRACE_DOM_SCRIPT`, `__kablixApi`, cas `traceDom`, compteurs `traceRecus`/`traceEnvoyes`.

---

# v2026.11.1.293 — trace de la page (.projix gris)

3. ℹ️ Repéré au passage (+163,66 s) : .projix rouvert dans la colonne du code → `revealPendingCodeFile` y montre le code par-dessus, puis le remet devant 60 ms après ; `lockSimulatorGroup` verrouille alors la colonne du code. Garde de la 291 à étendre à ce chemin.
5. ✅ Sans objet : plus reproduit depuis le 06/11 (v2026.11.1.294, point 4).
6. ✅ Traces retirées en v2026.11.2.305 (ab1ddd9) ; vérifié le 23/12 : plus aucune trace dans `src`.

---

# v2026.11.1.292 — trace temporaire du focus (.projix gris)

3. ✅ Sans objet : plus reproduit depuis le 06/11 (v2026.11.1.294, point 4).
4. ✅ Trace retirée en v2026.11.2.305 (ab1ddd9).

---

# v2026.11.1.291 — .projix gris quand son programme est dans le même panneau

4. ⏳ Essai par Frank sur son projet.

---

# v2026.11.1.290 — copie en image : patte, fils, curseurs, sélection en simulation

7. ⏳ ES/ZH de la chaîne de l'inspecteur, EN de USAGE : avant publication.
8. ℹ️ Le `clip-path` de l'écran reste retiré à l'export (plantage Inkscape), sans effet visible : la courbe est déjà bornée par calcul (`y()` de `redraw` ramène chaque point dans l'écran) et les curseurs à ±5 div. Seule la demi-épaisseur du trait (0,6 px) peut mordre le bord. Contrôle « écrêtage » de `verify:oscillo` (100 V à 1 V/div).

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

# v2026.10.3.280 — même firmware sur la carte réelle

6. ⏳ EN/ES/ZH (clé de menu renommée, ES/ZH retombent sur l'anglais) : avant publication.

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
5. ⏳ Message modifié en ES/ZH (avant publication).
6. ⏳ Essai sur vraie carte, MicroPico connecté avant l'envoi.

---

# v2026.10.3.275 — robot araignée : coxa enfin violette, cases à cocher colorées
4. ⏳ Coup d'œil de Frank dans VS Code (thème clair et sombre).

---

# v2026.10.3.274 — terminal « Pico » : les print de la vraie carte s'affichent
6. ⏳ Chaînes ES/ZH (avant publication).
7. ⏳ Essai sur vraie carte (accents, débranchement à chaud, MicroPico connecté avant l'envoi).

---

# v2026.10.3.273 — MicroPico : plus de reconnexion après envoi, notification qui se ferme
3. ℹ️ Reconnexion à la main possible : après le `closeSerialPort`, son `boardOnExit` appelle `setupAutoConnect`, qui remet `intentionalDisconnect` à faux. Le bouton `toggleConnect` de sa barre d'état fonctionne donc.
4. ⏳ Message dédié en ES/ZH (avant publication).
5. ⏳ Nouvel essai sur vraie carte.

---

# v2026.10.3.272 — envoi compatible MicroPico (port COM occupé)
2. ℹ️ Pas de proposition `"micropico.autoConnect": false` : inutile avec la déconnexion temporaire.
3. ⏳ Essai sur vraie carte avec MicroPico connecté.

---

# v2026.10.3.271 — boutons Pico réservés aux projets MicroPython, bouton ■ Arrêter
5. ⏳ Traductions ES/ZH des 2 commandes, du réglage et des 2 messages (avant publication).
6. ⏳ Essai sur vraie carte : aucune Pico branchée pendant le lot.

---

# v2026.10.3.261 — vérification du firmware par défaut, couleurs des servos, traduction FR au fil de l'eau
5. ⏳ ES / ZH : `package.nls.es/zh-cn.json` (description firmware) et nouvelle note « Wire the servos » — avant publication (`verify:i18n` : 4 échecs attendus).
6. ℹ️ Couleurs non vérifiées visuellement.

---

# v2026.10.3.259 — champs de saisie colorés par servo
2. ℹ️ **Non vérifié à l'œil dans VS Code** : lisibilité du texte sur les thèmes clair et sombre à confirmer par Frank.

---

# v2026.10.3.257 — hauteur réglable console / traceur, coxa violet / patella vert
3. ℹ️ **Non essayé dans VS Code** : poignée de redimensionnement non vérifiée à la souris (pas de banc de geste). La hauteur n'est pas mémorisée entre deux ouvertures.
4. ⏳ Traduction : nouvelle phrase de la note « Wire the servos » (`verify:i18n` signale 1 échec de plus, attendu) ; avant publication.

---

# v2026.10.3.256 — Pico : fichiers web envoyés et simulés
6. ℹ️ **Non essayé sur une vraie carte** ni avec un vrai serveur HTTP de bout en bout.
7. ⏳ Traduction : chaîne « web file » (bundle FR) avant publication.

---

# v2026.10.3.254 — préparation de la publication 2026.10.3
5. ⏳ **Reste à Frank** : empaqueter (`npm run package`) et publier. Après publication : état du CLAUDE.md (« dernière version en ligne `2026.10.3` »), ouvrir `## 2026.10.4 (prochaine publication)`.

---

# v2026.10.2.253 — .ino : nom du fichier = nom du dossier
2. ℹ️ **Seul le choix par boîte de dialogue est contrôlé** : un `.ino` associé autrement (compilation directe, rechargement d'un projet) ne l'est pas. Non essayé dans VS Code.
4. ⏳ Traduction FR de la chaîne d'erreur : avant publication.

---

# v2026.10.2.252 — ruban de LED : re-rendu au changement, libellés, tests SPI
5. ℹ️ **Non vérifié à la souris** : comme au lot .251, pas de banc de geste pour le recalage. À confirmer par Frank.
6. ℹ️ `patte-pico` : le banc `_verify` signale « board=picow » (fichier de Frank, non touché).
7. ⏳ Traduction : libellés devenus des noms de puces (plus rien à traduire) ; « Color order », « RGB / BRG / GRB » restent à faire avant publication.

---

# v2026.10.2.251 — ruban de LED : LED rouge fantôme, spirale centrée
4. ℹ️ **Non vérifié à la souris** : le recalage de position dans l'éditeur n'est couvert par aucun banc de geste. À confirmer par Frank : 10 → 200 LED dans led-strip-pico, la connectique ne doit pas bouger. Pièce tournée / retournée : pas de recalage.
5. ℹ️ **Fichiers existants** : les `.projix` led-strip déjà posés ont leur connectique à l'ancienne place (x = 20 dans la feuille) ; elle bouge une fois au premier changement de LED.

---

# v2026.10.2.250 — ruban de LED : 4 protocoles, SPI simulé, connectique fixe
6. ℹ️ **Limites** : SPI logiciel (bit-bang) non décodé ; rubans SPI non chaînés ; pas de CS.
7. ℹ️ **Fils existants** : la connectique a changé de place, les fils des `.projix` led-strip se reroutent.
8. ⏳ **Tests testkablix** APA102 / WS2801 (uno + pico) : à créer via `_spec.mjs` + `_generate.mjs`.
9. ⏳ Traduction : « One wire — WS2811 », « One wire — WS2812(B) / SK6812 (NeoPixel) », « Color order », « RGB / BRG / GRB » ; fiche EN : avant publication.

---

# v2026.10.2.249 — ruban de LED extensible en spirale
4. ℹ️ **Composant intégré, pas `.kompix`** : un paquet de bibliothèque a un SVG fixe, donc ni nombre de LED variable ni spirale. Du coup pas de drapeau `experimental` (il n'existe que pour la bibliothèque). À dire si Frank veut quand même une pastille Béta sur un composant intégré.
5. ℹ️ **SPI non simulé** (APA102, WS2801) : aucune règle donnée, rien inventé. À préciser par Frank si la simulation est voulue.
6. ⏳ Traduction : « LED strip », « LED count », « Protocol » et les trois libellés de protocole (EN) ; fiche `docs/en/composants/led-strip.md` (et ES, ZH) : avant publication.

---

# v2026.10.2.247 — remplacement de l'onglet untitled : plus de ● fantôme
2. ℹ️ **Non vérifié en vrai** : aucun banc ne pilote le gestionnaire de copies de travail de VS Code. À confirmer par Frank : mêmes étapes (test.py → nouveau projet → association → enregistrement par défaut → Enregistrer tout → croix de la fenêtre). Si la boîte revient, item à rouvrir.

---

# v2026.10.2.244 — envoi sur Pico : redémarrage à la suite
4. ⏳ Traduction : la chaîne EN a changé, les entrées `l10n` FR / ES / ZH de l'ancienne phrase sont à remplacer : avant publication.

---

# v2026.10.2.241 — textes libres : connecteur
4. ℹ️ L'extrémité reste en place quand l'étiquette bouge (elle pointe une cible fixe).
5. ⏳ Traduction : libellés EN neufs « Connector », « No connector », « Side », « Top/Right/Bottom/Left », « End », « Dot », « Arrow » : avant publication.

---

# v2026.10.2.240 — textes libres : rotation
3. ℹ️ La sélection au rectangle d'un texte tourné utilise sa boîte non tournée.
4. ⏳ Traduction : aucune chaîne neuve (libellés « Orientation », « Rotate… » existants).

---

# v2026.10.2.239 — 78xx : avertissement d'entrée trop basse
3. ⏳ Traduction : 2 chaînes EN neuves de `sim.mts` (« Input too low… », explication) : avant publication.

---

# v2026.10.2.235 — étiquettes sur alim, batterie USB et GBF
2. ⏳ Traduction du libellé « Label » : déjà existant (multimètre), rien de neuf.

---

# v2026.10.2.232 — inscription 78xx ; alims en série ; échecs testkablix à 0
5. ℹ️ **Bancs rouges d'environnement** : `verify:multimetre` (rendu « mesure DANS l'écran, ampèremètre » après le réglage `DISPLAY_RIGHT` 224 → 222 du 11/10 : le banc attend l'ancienne position) ; `verify:analyseur-regle` et `verify:analyseur-sans-declenchement` (le Chrome d'essai refuse `sessionStorage` : « Access is denied », sans lien avec le code).
6. ⏳ Traductions : fiche FR `l78sxxcv` à compléter sur l'inscription ; `docs/en`, `l10n` : avant publication.

---

# v2026.10.2.231 — régulateur : repos et échauffement ; LM35A : rail négatif ; échecs testkablix réglés
7. ℹ️ **Restent 3 échecs, à trancher par Frank** : `oscillo-uno` / `oscillo-pico` (`M1.sdiv` mesuré à la main 0,003751 / 0,006675 contre 0,5 en spec ; `oscillo-pico2` réglé par son jumeau) et `variateur-pnp-uno` (son `.projix` garde le fil `O1/GND → U1/GND.4`, broche inconnue sur Uno).
8. ℹ️ **Bancs rouges non liés** : `verify:multimetre` (« mesure DANS l'écran, ampèremètre » après le réglage `DISPLAY_RIGHT` du 11/10), `verify:analyseur-regle` et `verify:analyseur-sans-declenchement` (erreur `sessionStorage` du Chrome d'essai).
9. ⏳ Traductions : 8 chaînes EN de `sim.mts` (`verify:i18n` rouge sur ces clés, dont 4 du lot .230), libellé « Heatsink (°C/W, 0 = none) », `l10n` ES / ZH, fiches EN / ES / ZH : avant publication.

---

# v2026.10.2.230 — régulateur : chute à l'entrée, courant reporté ; LM35A : 4 V contrôlés
7. ℹ️ Reste non simulé : rail négatif du LM35A (limite du solveur), courant de repos et échauffement du régulateur.
8. ⏳ Traductions : 4 chaînes EN neuves de `sim.mts` (`verify:i18n` rouge sur ces seules clés), `l10n` ES / ZH, fiches EN / ES / ZH : avant publication.

---

# v2026.10.2.229 — composant L78SxxCV (Béta)
7. ℹ️ **Limites** : le courant tiré par le régulateur n'est pas compté sur sa source d'entrée ; pas de courant de repos ni d'échauffement ; la tension d'entrée n'est pas lue à travers un composant intermédiaire (résistance, diode) ; pas de signalement visuel de la marge insuffisante (la sortie baisse, c'est tout).
8. ⏳ Traductions (`l10n` ES / ZH, fiche d'aide EN / ES / ZH) : avant publication.

---

# v2026.10.2.228 — composant LM35A (Béta)
5. ℹ️ **Simulation** : sortie coupée à 0 V (pas de rail négatif dans le solveur) — le montage Vs / −Vs n'est pas reproduit ; l'alimentation à 4 V n'est pas contrôlée. Dit dans la fiche.
6. ⏳ Traductions (`l10n` EN-base déjà en place ; ES / ZH, fiche d'aide EN / ES / ZH) : avant publication.

---

# v2026.10.2.226 — publication 2026.10.2 préparée (11 octobre 2026)
1. ✅ **Version 2026.10.2** : `package.json`, `package-lock.json`, CLAUDE.md (état), CHANGELOG daté du 11 octobre 2026 (déjà rangé par thèmes). ⏳ **Reste à Frank : empaquetage (`npm run package`) et publication** (`electropol-fr`). La `2026.10.1` étant déjà en ligne (5 octobre), la prochaine est bien la `2026.10.2`.
2. ✅ **Lot de traduction** : tous les ⏳ des lots .212 à .225 soldés. Interface FR / ES / ZH (`i18n*.mts`, `bundle.l10n.*.json`, `package.nls.*.json` : analyseur, points de journalisation, case « nouvelle fenêtre ») ; aide EN / ES / ZH (`USAGE.md` : points d'arrêt, fiche `sonde-logique.md`). `verify:i18n` vert.

---

# v2026.10.1.221
1. ✅ **Code du projet au premier plan** (Frank : clic sur un .projix → son code s'ouvre, ou passe devant s'il est déjà ouvert ; « ça ne marche pas à tous les coups »). Cause : seul `resolveCustomEditor` montrait le code (`revealPendingCodeFile`) ; un .projix déjà ouvert ne fait que réactiver son onglet. [projix-editor.ts](src/projix-editor.ts) : `onDidChangeViewState`, passage à actif après la première ouverture (drapeau `ouvert` dans le `finally` de la disposition) → [panel.ts](src/panel.ts) `revealCodeOnActivate(devientVisible)` : `revealSource(uri, true)`, rouvre si fermé, ni binaire ni fichier supprimé, garde `revealingCode` contre la boucle du focus rendu. Onglet déjà visible qui reprend seulement le focus (clic dans le simulateur) : un fichier du même dossier (.h, module .py) devant côté code n'est pas recouvert.
2. ✅ [verify-layout.mjs](scripts/verify-layout.mjs) section 15 bis : 5 contrôles de source, 76 au total, contre-épreuve 5 échecs. Pas de banc dans un vrai VS Code : à essayer en F5.
3. ⏳ Limite : un .projix DÉJÀ actif recliqué dans l'explorateur ne déclenche aucun événement côté extension — le code ne bouge pas dans ce cas précis.

**À vérifier par Frank**
- Deux projets ouverts : passer de l'un à l'autre (onglet ou explorateur) → le code de chacun passe devant. Code fermé → rouvert. Un .h du projet ouvert devant, clic dans Kablix → le .h reste.

---

# v2026.10.1.220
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
2. ✅ **⇤ ⇥ ⇼ ⤓** en 1,35 em et en gras. ⚠ Rendu non vu dans VS Code (thème de Frank) : à confirmer.

---

# v2026.10.1.215
5. 🔧 **Couleur du texte des onglets (Kablix et analyseur)** : aucun changement de ma part ne la touche (relu : titres de panneau, CSS, `colorCustomizations` absents). Piste : décoration git de VS Code sur le .projix modifié (tab orange/vert) — à confirmer avec Frank.
6. ⏳ Chaînes EN nouvelles (⇤ ⇥, aria-labels) : traduction à la publication.

---

# v2026.10.1.214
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

# v2026.10.0.210
3. ✅ **Badges, traductions FR relues par Frank** : n°4 Sans attendre, n°7 Le bon calibre, n°9 Premier nuage de fumée, n°10 renommé « Deux fois » — [i18n.mts](src/webview/i18n.mts), CHANGELOG. ⬜ « Logic level » (n°2) n'a pas encore de traduction FR.

---

# v2026.10.0.207
4. ✅ Banc [verify-fleche-broche.mjs](scripts/verify-fleche-broche.mjs) (Chrome, 18 contrôles, dans `verify:all:serie`) ; rendu vu en capture. ⚠ Seules les erreurs du linter / boucle bloquante sont déplacées : les autres messages (câblage, composants grillés) restent dans la barre d'état. ⏳ Aucune chaîne nouvelle.

---

# v2026.10.0.205
7. Bancs : `verify:succes` (91), `verify:linter` (78) ; contre-épreuve faite (échec sur l'ancien code). ⏳ Traductions : « No badge yet », « Logic level » + phrase, ligne « Niveau logique » du tableau (EN/ES/ZH). ⚠️ Pulsation de la broche et annonce non vues à l'œil.

---

# v2026.10.0.204
2. ✅ **Étiquette de défaut sur la broche fautive** : [editor.mts](src/webview/diagram/editor.mts) `setFaultNote` posait l'étiquette sur une mesure de `.part__selbox` périmée au lancement ; `placeFaultNote` la replace à 0, 150 et 500 ms. ⚠ Cause supposée, non reproduite en Chrome headless : à confirmer par Frank en F5.

---

# v2026.10.0.203
2. ⏳ Reste à traduire en EN/ES/ZH : rien de ces lots.

---

# v2026.10.0.202
1. ✅ **Bancs à Chrome jouables dans le conteneur cloud** (demande de Frank) : 112 bancs cherchaient Chrome aux seuls chemins Windows ; ils lisent maintenant `CHROME_PATH`, puis `/opt/pw-browsers/chromium`, avant les chemins Windows. Sans effet sur le PC de Frank. `CHROME_PATH=/opt/pw-browsers/chromium npm run verify:all` : 14 bancs de plus se jouent (souris, analyseur, panneaux…) ; restent rouges ici : `compiler`, `creator-ui` (registre Windows), `simspeed`, `analyseur-onewire-glisse` (1 contrôle), plus `i18n` et `help-bars` (traductions ⏳, attendu).

---

# v2026.10.0.201
4. ⏳ **Traductions** : bullet « 🏅 succès » de la barre de simulation (`verify:help-bars` rouge côté EN en attendant, attendu), titres et phrases des 15 badges ([succes.mts](src/webview/succes.mts)), `Achievements` / `Badge earned` / `Proof of mastery` / `Effort and process`, USAGE EN/ES/ZH. `verify:i18n` rouge en attendant (attendu).
5. 🔧 **« Niveau logique »** (capteur 5 V lu par un Pico à travers un pont diviseur) : non fait, il faut connaître la tension en amont du pont. À reprendre avec Frank.
6. ⚠️ Rendu du panneau et de l'annonce non vu à l'œil ; les gestes (clic sur 🏅) ne sont pas prouvés par un banc à vraie souris (Chrome absent du conteneur).

---

# v2026.10.0.200
4. ⏳ **Traductions** : fiche `resistor.md` EN/ES/ZH.
5. ⚠️ Rendu (teinte, halo) non vérifié à l'œil : à confirmer par Frank sur une ¼ W à 0,2 W.

---

# v2026.10.0.199
4. ⏳ **Traductions** : chaînes « stuck waiting » (`sim.mts`), USAGE EN/ES/ZH.

---

# v2026.10.0.198
4. ⏳ **Traductions** : chaînes du linter (`linter.mts`, « Code check »), réglage `kablix.lintCode` (nls fr/es/zh), USAGE EN/ES/ZH.

---

# v2026.10.0.196
2. ⏳ **Reste à Frank** : empaqueter et publier. Après publication : état du CLAUDE.md (« dernière version en ligne `2026.10.0` »), ouvrir `## 2026.10.1 (prochaine publication)`.

---

# v2026.9.8.195
3. ✅ **Lot de traduction** : tous les ⏳ de .190 à .194 soldés.
    1. [i18n.mts](src/webview/i18n.mts) (FR) + [i18n-es.mts](src/webview/i18n-es.mts) + [i18n-zh.mts](src/webview/i18n-zh.mts) : 15 chaînes du traceur, de la consommation, des piles, de la simulation sans code et du refus d'alimentation ; `Capacity (mAh)` ; trois explications de composant grillé jamais traduites (`This board was destroyed…` Pico 5 V, pile en court-circuit, carte sur pile 9 V) ; es/zh : `Batteries`, `Vgs(th) max (V)`, `Max power (W)`.
    2. `l10n/bundle.l10n.{fr,es,zh-cn}.json` : mise en garde des piles (titre, phrase, 9 règles), `Custom…`, vitesse libre ; es/zh : `Beta` (remplace `Experimental`, retirée) et la règle des piles.
    3. Aide EN/ES/ZH : USAGE (consommation de la carte, piles, plages d'entrée, court-circuit, vitesse et fenêtre libres, « Béta »), `powerbank.md`, `transistor.md` (trois MOSFET niveau logique).
    4. Bibliothèque : pile-4aa, pile-9v, pile-cr2032 et batterie-lipo en **2026.10.0** (bloc `l10n` fr/es/zh dans `_sources.json`, fiches en/es/zh). Fiches FR de la 4 × AA et de la 9 V corrigées : sur VSYS/VBUS d'une Pico la carte **grille** (elles disaient « Refusé »). Paquets et index reconstruits ; images d'origine remises (le Chromium du conteneur les redessinait autrement).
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
2. ✅ **Pile 9 V posée seule : « consomme comme une Uno »**. Cause probable (pas reproduit dans ton fichier) : sans carte sur le schéma, la simulation à vide (lot .192) tournait sur un Uno par défaut et traçait « Board current » / « Charge used ». [sim.mts](src/webview/sim.mts) `majConsommation` : plus de courbes de carte sans carte posée. Le modèle, lui, ne voyait déjà aucune alimentation (vérifié : `alimentationDeLaCarte` = null, `psuLoadAmps` = 0 pile non câblée). ⬜ Si ça persiste avec une carte posée, envoie le schéma.
3. ✅ **Mise en garde des piles** : deux points à la fin (« Règle à suivre impérativement quand on utilise des piles et des batteries : » / EN avec « : » aussi). Clé EN changée : les autres langues (es/zh) ⏳ avec le lot de traductions.

---

# v2026.9.8.192
5. ✅ Bancs : [verify-sans-programme.mjs](scripts/verify-sans-programme.mjs) (+10, programmes vides sur Uno / Pico / Pico 2 et chemin hôte → page) et [verify-analyseur-bulle.mjs](scripts/verify-analyseur-bulle.mjs) (+6) ; contre-épreuve : le second échoue 3 contrôles sur l'ancien code, le premier ne compile même plus. ⬜ Bulle à revoir à l'œil (bulle native du navigateur, pas de banc à vraie souris) ; ▶ sans fichier à essayer chez toi.
6. ⏳ Traductions avant publication : `Running without a program…`, `In real life a short-circuited cell or battery heats up in seconds: fire, explosion, severe burns.` (phrase raccourcie), `Rules to follow without exception when using cells and batteries` (es/zh ; fr déjà fait) ; `Kablix: no active file to compile.` n'est plus utilisée.

---

# v2026.9.8.191
3. 🔧 À revoir à l'œil sur `consommation-pico` : courbe lisse, sans bond.

---

# v2026.9.8.190
3. 🔧 Pas de banc à vraie souris de la modale (décompte, fermeture) : à essayer chez toi (fil direct entre + et − d'une pile). Délai de 15 s à ajuster à ta convenance.
4. ⏳ Traductions avant publication (l10n es/fr/zh) : `Danger: battery short circuit`, `In real life a short-circuited cell…`, les 9 règles, `{0} was short-circuited: its + is wired straight to its −.`, `Please read ({0} s)`, `I have read this`, `This battery was destroyed: …` ; doc EN/ES/ZH (USAGE). **Sans elles, la mise en garde s'affiche en anglais chez toi.**

---

# v2026.9.8.189
2. ✅ **Pico détruite par une pile 9 V : explosion et message sur le montage** (« doit montrer l'explosion, message comme les autres, pas dans la barre d'état »). Cause : [sim.mts](src/webview/sim.mts) `majBatteries()` posait `markBurned` PUIS appelait `stopRun()`, qui remet les composants à neuf (`resetVisuals`) et vide les cadres de défaut — l'explosion et l'explication disparaissaient aussitôt, il ne restait que la barre d'état. Le marquage est maintenant posé APRÈS l'arrêt, sur la carte redessinée ; plus de message dans la barre d'état. Banc [verify-batterie.mjs](scripts/verify-batterie.mjs) : +2 contrôles (ordre `stopRun` → `markBurned`, pas de `setStatus`) ; sans le correctif : échec. ⬜ À voir à l'œil chez toi (pas de banc de rendu).

---

# v2026.9.8.188
5. ⏳ Traductions avant publication : `Custom…`, `Time window, for example 1h30 or 45 min or 90 s`, `Simulation speed in % (1 to 10000)` (l10n es/fr/zh) ; docs EN/ES/ZH (USAGE).

---

# v2026.9.8.186
2. ℹ️ La cause n'est PAS trouvée : `verify-kompix.mjs` écrit dans `node_modules/.cache-verify-kompix`, pas dans ta bibliothèque. D'où viennent les 1.2.3 de ton poste (et pourquoi ils reviennent après suppression) reste à établir : lance `node scripts/vider-reliquats.mjs --simule` chez toi pour voir ce qu'il trouve.

---

# v2026.9.9.184
7. ⏳ Traductions ES/ZH des piles/batteries (demandées par Frank) : reportées avant publication, règle globale « jamais au fil de l'eau ».

---

# v2026.9.8.183
1. ✅ **Robot araignée alimenté par une batterie implicite** (« rien à câbler, batterie implicite » — le robot reste `pinless`, aucun fil possible) : nouvelle fonction `majBatterieAraignee()` dans [sim.mts](src/webview/sim.mts), appelée à côté de `majBatteries()`. Mêmes défauts que le Power bank de bibliothèque (5000 mAh, 5 V, rendement boost 85 %, constantes `ARAIGNEE_*`), jauge/tension/autonomie sondées au traceur comme une vraie PSU — jamais reliée à `alimentationDeLaCarte()`, jamais de coupure du reste du schéma. Courant forfaitaire 0,5 A (Pico W éveillée + PCA9685 + 8 servos dont la moitié en mouvement en moyenne) : consommation détaillée par composant reste à faire (point 6 ci-dessous).
2. ℹ️ Consommation des servos/PCA9685 par composant (pas seulement l'araignée) : rien dans `consommation.mts` aujourd'hui, hors périmètre de ce lot — voir point 6 « tous les composants participent-ils ».

---

# v2026.9.7.182
4. ⏳ Traductions (ES/ZH) : libellé « Piles / Batteries », « Systèmes ».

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
9. 🔧 Validation des 4 piles par Frank (retirer `"experimental"`, bumper, reconstruire les paquets). Essai F5 : pas de compilateur ni de firmware MicroPython dans le conteneur.

---

# v2026.9.7.179
1. ✅ **Feuille de route n° 1 : consommation en temps réel** (« Traite les points 1 et 2 du roadmap.md » ; choix de Frank : carte réelle, traceur, vraies instructions de veille).
    1. Veille AVR : [avr.mts](src/webview/engines/avr.mts) exécute SLEEP (avr8js ne le fait pas : `LowPower.powerDown(SLEEP_8S)` durait 0 s). SE posé : cœur arrêté, le temps avance d'événement d'horloge en événement d'horloge SANS servir les interruptions, jusqu'à celle qui réveille le mode (profond : INTn, PCINTn, WDT, TWI, + Timer 2 en power-save ; idle/ADC : toutes). Chien de garde `AVRWatchdog` branché (vecteur 0x18 sur Mega). Temps en veille profonde compté (`sleepMs`).
    2. Veille Pico : [rp-chip.mts](src/webview/engines/rp-chip.mts) `sommeilProfond()` = bit SLEEPDEEP de SCR (posé par `machine.lightsleep()` autour de son WFI) — retenu au passage sur RP2040 (rp2040js l'ignore et journalisait « Unimplemented peripheral write »), lu dans rp2350js. [pico.mts](src/webview/engines/pico.mts) compte les sauts d'alarme faits sous ce bit.
    3. `SimEngine.sleepMs()` ([types.mts](src/webview/engines/types.mts)), transmis par le worker (`PinSnapshot.sleepMs`).
    4. [consommation.mts](src/webview/consommation.mts) : `COURANT_CARTE` (carte réelle, éveillée / veille profonde : Uno 46/31 mA, Nano 19/7, Mega 72/47, Pico 21/1,3, Pico W 23/1,4, Pico 2 22/1,3, Pico 2 W 24/1,4 — ORDRES DE GRANDEUR à confirmer par Frank), `CompteurConsommation` (moyenne pondérée par le temps en veille, intégration en temps simulé), `decharger`, `autonomieH`.
    5. [sim.mts](src/webview/sim.mts) : courant fourni par la carte à ses LED (simples et RGB, au prorata du rapport cyclique), `majConsommation()` à chaque image → traceur « Board current » (mA) et « Charge used » (mAh). [plotter.mts](src/webview/plotter.mts) : séries SILENCIEUSES, qui n'ouvrent pas le panneau à chaque lancement.
6. ⏳ Non comptés dans la consommation : moteurs, servos et modules branchés sur les rails de la CARTE (seulement les LED), et la surtension d'une batterie sur 5V / VSYS. Veille idle/ADC comptée comme éveillée (une Uno en idle consomme presque autant).
7. ⏳ Traductions avant publication : `Board current`, `Charge used`, `{0}: charge`, `{0}: battery life`, `{0} is empty: the board switched off after {1} of program.`, `Capacity (mAh)` ; aide EN/ES/ZH (USAGE « Consommation de la carte », fiche powerbank).
8. ℹ️ À tester chez Frank en F5 (compilation et firmware absents du conteneur) : `consommation-uno`, `consommation-pico` — courbes au traceur, jauge, arrêt à vide (1 mAh ≈ 1 min 35 s de programme sur Uno à 38,5 mA de moyenne, ≈ 5 min 20 s sur Pico à 11 mA).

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
2. ℹ️ Défaut « courbe qui se décale AVEC un déclenchement » : non reproduit (banc à la vraie page, 1-Wire Pico et Uno, trame / front descendant, profondeurs 5 k et 60 k, rechargement en plein run) ; Frank ne le reproduit plus non plus. Abandonné à sa demande.
4. ⏳ Traductions avant publication : aide EN, ES, ZH de la sonde logique (paragraphe du déclenchement implicite). Aucune chaîne d'interface nouvelle.

---

# v2026.9.6.172
2. ✅ ⏳ du lot 171 soldé : aide EN de la sonde logique (règle et bits 1-Wire).
4. ℹ️ Dorénavant, une traduction avant publication couvre quatre langues : EN, ES, ZH en plus du FR de base.

---

# v2026.9.6.171
6. ⏳ Traductions avant publication : aide EN (sonde-logique : règle et bits 1-Wire). Aucune chaîne d'interface nouvelle.

---

# v2026.9.6.170
1. ✅ **Pico 2 : créneaux 1-Wire du maître étirés** (⏳ du lot 165, « Reprend ça »).
    1. Cause : le saut d'attente active du RP2350 ([rp-chip.mts](src/webview/engines/rp-chip.mts), `Rp2350Chip`). Une boucle qui ne fait que relire TIMER0 voit le temps avancer par bonds d'un seizième de ce qu'elle a déjà attendu ; toute lecture de broche ou écriture de périphérique casse la série… sauf les écritures GPIO du SIO, hors de la table des périphériques. Un maître 1-Wire qui ÉCRIT un octet ne lit jamais la broche : ses huit créneaux (bas 10 µs, relâché 50 µs…) passaient pour une seule attente de 560 µs, et le bond (≈ 35 µs) tombait en plein creux. Rien à voir avec le décodeur ni avec rp2350js.
    2. Correction : `compterLecturesHeure()` guette aussi `sio.writeUint32` ; une écriture d'un registre GPIO du SIO (0x010 à 0x04C : sortie et direction, valeur/SET/CLR/XOR) remet la série à zéro. Le saut reste en service ailleurs, et après 50 µs d'attente dans un créneau (dépassement mesuré : 1,1 µs sur un « 0 » de 60 µs).
    3. Banc nouveau [verify-pico2-onewire.mjs](scripts/verify-pico2-onewire.mjs) (`npm run verify:pico2-onewire`, dans `verify:all`) SANS firmware : 140 octets de Thumb (source assembleur en commentaire) qui font ce que fait `onewire_bus_writebit` de MicroPython, joués par la vraie `Rp2350Chip` dans la boucle de pico.mts. 20 ms : 281 créneaux, « 1 » de 9,91 à 9,96 µs, « 0 » de 61,11 µs, bits du motif `0x55CC33BE` tous justes, 388 sauts. `--ancien` : 4 échecs (22 créneaux, « 1 » de 19 à 26 µs, « 0 » jusqu'à 2 ms, bit 3 faux).
    4. [verify-analyseur-onewire-e2e.mjs](scripts/verify-analyseur-onewire-e2e.mjs) joué sur les DEUX cartes (`CARTES_PICO`), contrôles préfixés par la carte.
4. ⏳ **À jouer chez Frank** (firmware MicroPython absent du conteneur, micropython.org refusé par le réseau) : `npm run verify:analyseur-onewire-e2e` (Pico 2 : la capture du DS18B20 doit se décoder comme sur Pico 1), puis `verify:pico2`, `verify:ds18b20-e2e`, `verify:dht-e2e`, `verify:realtime`, `verify:simspeed` : le saut d'attente est désormais coupé par toute écriture de broche, ce qui peut ralentir un programme qui fait clignoter une broche en attente active.

---

# v2026.9.6.169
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

---

# v2026.9.5.167
5. ⏳ Traductions avant publication : [analyseur.mts](src/webview/analyseur.mts) — `Window marker {0}: drag it onto the curves. F1 and F2 frame a span set relative to the trigger: ⏮ ⏭ carry it to the same place in the frame they reach, so the same spot can be checked frame after frame.` Aide EN.

---

# v2026.9.5.165
4. ⏳ **Pico 2 (RP2350) : l'émulateur étire les créneaux d'écriture du maître 1-Wire** — hors décodeur, la capture Pico 1 est juste. À reprendre côté moteur si Frank le demande.

---

# v2026.9.5.163
4. ⏳ Traductions avant publication : [i18n.mts](src/webview/i18n.mts) — `Window marker {0}: drag it onto the curves. F1 and F2 frame a span that stays put on screen when ⏮ ⏭ jump to another frame, and follows the trigger: the same spot can be checked frame after frame.` et `Bring F1 and F2 back to their starting place`. Aide EN.
5. ℹ️ Les marqueurs (M comme F) ne sont pas gardés dans le .projix : comme avant.

---

# v2026.9.5.162
5. ⏳ Traductions avant publication : [i18n.mts](src/webview/i18n.mts) — `Capture full: {0} kept ({1} edges per channel). Click Restart capture to capture anew.` (remplace `Capture full at {0} ms…` de v161) ; `l10n/bundle.l10n.fr.json` — nouvelle infobulle de `Sampling` (l'ancienne clé ne sert plus). Aide EN.

---

# v2026.9.5.161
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
6. ⏳ Traductions avant publication (`l10n/bundle.l10n.fr.json`) : `Kablix: curves copied to the clipboard as a picture.`, nouvelles infobulles de « Copie SVG » et « Exporter CSV », les sept bulles de la marge (`Channel settings…`, `Trigger: wait…`, `Trigger on this channel: {0}…`, `Decoding: read…`, `Decoding: {0}…`, les deux `Marker {0}…`). Aide EN ([sonde-logique.md](docs/en/composants/sonde-logique.md)).
7. ℹ️ [_diag-analyseur-gel.mjs](scripts/_diag-analyseur-gel.mjs) (script de mesure du gel) laissé hors enregistrement : à garder ou non, à toi de voir.

---

# v2026.9.5.159
9. ⏳ Traductions avant publication (`l10n/bundle.l10n.fr.json`) : `Copy SVG`, `Export SVG`, infobulle du ☰, infobulles des trois entrées (celle de `Export CSV` a changé : M1 et M2), `SVG pictures`, `Export the logic analyzer curves (SVG)`, `Kablix: curves copied to the clipboard as SVG.`, les deux avertissements de largeur. Libellés FR donnés par ta consigne : « Exporter CSV », « Copie SVG », « Exporter SVG ». Aide EN ([sonde-logique.md](docs/en/composants/sonde-logique.md)).

---

# v2026.9.5.158
4. ⏳ Traductions avant publication : les deux infobulles de ⏮ ⏭ (`l10n/bundle.l10n.fr.json`), aide EN.

---

# v2026.9.5.157
9. ℹ️ Le binaire compilé par les bancs, du même `dmx-uno-lib.ino`, tient le BREAK 95,7 µs : le cas court est prouvé sur une trame synthétique de 76,6 µs.
10. ⏳ Traductions avant publication : `Bring M1 and M2 back to their starting place` ([i18n.mts](src/webview/i18n.mts)), `Reopen the logic analyzer` (`l10n/bundle.l10n.fr.json`), aide EN ([USAGE.md](docs/en/USAGE.md) : `verify:help-bars` l'attend, [sonde-logique.md](docs/en/composants/sonde-logique.md)).

---

# v2026.9.5.154
7. ℹ️ `build-kompix` a réécrit huit autres paquets (ds18b20, ds18b20-etanche, grove-light-sensor, grove-rfid, grove-uno, ir-barrier, soil-moisture-sensor, spot) : contenu identique fichier par fichier, seules les dates du zip changent. Enregistrés tels quels.
8. ⏳ Traductions avant publication : fiche EN de dmx-grove (`help/dmx-grove/en.md`) et de la sonde logique (tensions de l'émetteur).

---

# v2026.9.5.153
8. ℹ️ **Bilan `verify:all` du lot .152** : 142 bancs en 665 s, 141 verts. Seul rouge : `verify:i18n`, les traductions attendues à la publication.
9. ⏳ Traductions avant publication : `Frame start` ([i18n.mts](src/webview/i18n.mts)), les deux infobulles de ⏮ ⏭ (`l10n/bundle.l10n.fr.json`), fiche EN de la sonde logique (flèches, début de trame).

---

# v2026.9.5.152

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
11. ℹ️ **DS18B20 « explique »** : déjà traité au lot .151, point 7 (conversation et fiche [sonde-logique.md](docs/fr/composants/sonde-logique.md)).

---

# v2026.9.5.151
6. ⏳ **Tests UART non joués en simulation ici** : l'environnement cloud n'a ni le firmware MicroPython (micropython.org refusé par le réseau) ni `arduino-cli`. À lancer par Frank dans VS Code : les octets « Bonjour n » (TX, TX0) et « Kn » (TX2, TX1) doivent s'écrire sous les créneaux.
10. ⏳ Traductions avant publication : fiche EN de la sonde logique (tensions, pinces sur un même signal, déroulé DS18B20, `PRÉSENT`), fiche EN de `dmx-grove` (paragraphe analyseur). Aucune chaîne d'interface nouvelle.
11. ℹ️ `Todo temp.md` non touché (port Arduino non sélectionné : pas dans todo.md).

---

# v2026.9.5.150
6. ⏳ Traductions avant publication : `Bits` et l'infobulle `Write each bit under the signal, with a marker between bits.` ([i18n.mts](src/webview/i18n.mts)), fiche EN de la sonde logique à aligner.

---

# v2026.9.5.146
5. ℹ️ Choix à confirmer par Frank : fréquences du clignotement (1 à 10 Hz, la notice ne les donne pas) ; 255 traité comme 251-254 (« pas de changement ») ; canal effets à 0 = projecteur éteint.
6. ℹ️ [dmx-pico.py](testkablix/dmx-pico.py) (retouché par Frank, non enregistré, pas touché) n'écrit pas le canal 4 : le spot y reste noir en simulation. Ajouter `trame[ADRESSE + 3] = 189` après la création de `trame`.
7. ⏳ Traductions avant publication : libellé FR du paramètre `address` du spot (`_sources.json`, bloc `l10n`), fiche `help/spot/en.md` (section Canaux).

---

# v2026.9.5.145
4. ℹ️ « Depuis au moins 2 versions publiées » non reproduit : le repli fautif n'existe dans aucune version publiée. Si le défaut se voit sur la 9.5 installée : il faut le projet et la carte.
5. ℹ️ `_dbg-ino.mjs` à la racine : essai non suivi (compilation d'un .ino par le vrai arduino-cli). Laissé en place, à trancher par Frank.

---

# v2026.9.5.144
6. ⏳ Traductions avant publication : les 3 messages de notification (`l10n/bundle.l10n.fr.json`), `kablix.config.checkComponentsOnStartup` (`package.nls.fr.json`), paragraphe EN de USAGE. `verify:i18n` les signale — normal.

---

# v2026.9.5.143
6. ⏳ Fiche EN de la sonde logique à aligner avant publication (puce DHT, lecture DHT11).

---

# v2026.9.5.142
5. ⏳ Clé `Values` à traduire (« Valeurs ») dans [i18n.mts](src/webview/i18n.mts) avant publication ; `Hexadecimal` / `Decimal` sont déjà traduites. Fiche EN à aligner.

---

# v2026.9.5.141
5. ⏳ Fiche EN de la sonde logique à aligner avant publication (paragraphe du déclenchement DMX).

---

# v2026.9.5.140
6. ℹ️ **« Aucun signal en sortie de Mod1 » (dmx-pico)** : le `dmx-grove.kompix` INSTALLÉ chez Frank est en 2026.8.1 (21/08), sans `probeMirrors` ; or le composant installé remplace la copie embarquée dans le .projix (`installesDabord`, [panel.ts](src/panel.ts)), même plus ancienne. La 2026.9.1 publiée déclare `{"+":"SIG","-":"SIG"}` : avec elle les sondes sur `+`/`-` voient GP0 (contrôlé par [verify-analyseur.mjs](scripts/verify-analyseur.mjs), « la carte Grove DMX512 publiée déclare ses deux reflets »). **Remède côté Frank** : Gestionnaire de composants → mettre à jour « Grove DMX512 ». Rien touché dans son `globalStorage`. Pistes à trancher : [A] notification au démarrage quand un composant installé a une mise à jour ; [B] patte `-` en reflet INVERSÉ (vraie ligne B du RS-485) ; [C] `installesDabord` garde la plus récente des deux versions.
7. ⏳ Clé FR `start {0} ignored` de [i18n.mts](src/webview/i18n.mts) devenue inutile (plus aucun `t('start {0} ignored')`) : à retirer au lot de traduction avant publication.
8. ⏳ Rien de neuf à traduire côté interface : les termes DMX/UART ne se traduisent pas. Fiche EN de la sonde logique à aligner avant publication.

---

# v2026.9.5.139
9. ℹ️ **Bauds** : vitesse imposée au décodage de CETTE voie, prioritaire sur celle du protocole ; vide = valeur du protocole, ou détection automatique. **Tolérance** : écart admis sur la durée d'un bit, en fraction (0,25 = ±25 %, par défaut) ; un palier qui tombe au-delà est signalé « cadrage » au lieu d'être arrondi en silence. Utile sur un signal qui dérive (horloge approximative).
11. ⏳ Traduction FR de « Invert » (« Inverser ») dans la table de [i18n.mts](src/webview/i18n.mts) : attend la publication.
14. ℹ️ « Annotations des décodeurs écrites en dur en français » : **déjà fait en v2026.9.4.133** (f10e504). `DÉPART`, `PRÉSENT`, `cadrage`, `parité`, `tronqué`, `START rép.`, `adr`, `start … ignoré` passent tous par `t()` sur une clé anglaise (`REQUEST`, `PRESENCE`, `framing`, `parity`, `truncated`, `START rep.`…), table FR dans [i18n.mts](src/webview/i18n.mts). Vérifié par [verify-analyseur-dht-vue.mjs](scripts/verify-analyseur-dht-vue.mjs) en fr et en. Élément retiré de « À faire ».

---

# v2026.9.5.137
2. ✅ **Tests** : `typecheck` et construction verts ; `verify:all` **134/135**, identique à v.136. Seul rouge `verify:dmx` (2 contrôles, `CANAUX = 3`, seuil de [verify-dmx.mjs](scripts/verify-dmx.mjs) à abaisser — toujours ⏳).
3. ℹ️ `node_modules/@xmldom/` reste là, vide : npm ne retire pas le dossier de portée. Sans effet.

---

# v2026.9.5.136
4. ✅ **Tests** : `typecheck` et construction verts ; `verify:all` **134/135**, identique à v.135. Seul rouge `verify:dmx` (2 contrôles, `CANAUX = 3`, seuil de [verify-dmx.mjs](scripts/verify-dmx.mjs) à abaisser — toujours ⏳).
5. ℹ️ **`@xmldom/xmldom` déclaré en dépendance d'exécution sans usage** : aucun import dans `src/` ni `scripts/`. Candidat au retrait, à trancher par Frank → retiré en v2026.9.5.137.

---

# v2026.9.5.135
1. ✅ **Publication 2026.9.5 faite** (Frank, 24/09/2026). [CLAUDE.md](CLAUDE.md) : état « dernière version en ligne `2026.9.5`, publiée le 24 septembre 2026 ; prochaine publication `2026.9.6` », CHANGELOG à ouvrir sous `## 2026.9.6 (prochaine publication)`. Clôt le ⏳ 13 de v2026.9.5.134.
5. ✅ **Tests** : `typecheck` vert ; `verify:all` **134/135**, dont `verify:pico2` (rp2350js) vert. Seul rouge `verify:dmx`, mêmes 2 contrôles qu'en v.134 (« la sonde posée sur GP0 voit les fronts », 30 fronts, Pico 1 et 2) : `CANAUX = 3` dans `testkablix/dmx-pico.py`, que Frank garde. ⏳ Reste à abaisser le seuil de [verify-dmx.mjs](scripts/verify-dmx.mjs), qui suppose des trames de 513 octets (noté dans `Todo temp.md`).
6. ℹ️ **CHANGELOG non touché** : rien ne change pour l'utilisateur dans ce lot.
7. ℹ️ **`npm audit`** : 4 vulnérabilités, antérieures au lot (dont 2 hautes sur `svgo` 4.0.0–4.0.2, outil de construction, `npm audit fix` disponible). Non traitées : hors périmètre.

---

# >>>>  v2026.9.5.134 — Préparation de la publication
10. ℹ️ **Fiches FR corrigées au passage** : [sonde-logique.md](docs/fr/composants/sonde-logique.md) — libellés alignés sur l'interface (« Toute la capture », « Suivre en direct », « Exporter en CSV », menus T et P) ; DS18B20 — lien mort vers la sonde étanche, image de la sonde étanche absente de son paquet, gras mal fermé, « Un thermomètre, Il ».
12. ⏳ **À trancher par Frank** : garder `CANAUX = 3` dans `dmx-pico.py` → abaisser le seuil de fronts de [verify-dmx.mjs](scripts/verify-dmx.mjs) (il suppose des trames de 513 octets) ; ou revenir à 512.
13. ⏳ **Ni paquet `.vsix` ni publication** : attendent l'accord explicite de Frank. À la publication réelle, mettre à jour la ligne « état au 17/09/2026 » du [CLAUDE.md](CLAUDE.md) du projet.
14. ℹ️ Fichiers de Frank laissés hors de l'enregistrement : `Todo temp.md`, `testkablix/Arduino/sonde-logique-uno/sonde-logique-uno.projix`, `testkablix/dmx-pico.projix`, `testkablix/dmx-pico.py`, `testkablix/sonde-logique-pico2.projix`, `testkablix/sonde-logique-pico.projix`, `testkablix/dht22-pico2.projix` (modifié à 09:39 pendant les tests, aucun banc ne l'écrit).

---

# v2026.9.4.128
2. ℹ️ **La demande ne porte aucune donnée** : la page envoie `analyseurExport`, c'est l'hôte qui lit le journal. La page rabote sa capture (`FRONTS_MAX_PAR_VOIE`, 60 000 fronts par voie) : elle aurait exporté une mesure amputée de son début. Le journal, lui, a tout.
5. ℹ️ L'échantillonnage choisi dans l'onglet ne s'applique PAS au fichier : il porte les fronts bruts de la simulation. Dit dans l'info-bulle du bouton.
10. ⏳ **Défaut repéré, NON corrigé (hors périmètre, à trancher)** : `AnalyseurJournal.nettoyerOrphelins()`, appelé à l'activation, efface TOUS les journaux du dossier temporaire qui ne sont pas à lui. Deux fenêtres VS Code avec Kablix : l'ouverture de la seconde efface le journal vivant de la première. La suite de la mesure se réécrit dans un fichier sans en-tête, et l'export perd le début. Piste : un sous-dossier par processus (`kablix-analyseur/<pid>/`), et ne balayer que ceux dont le processus est mort.

---

# v2026.9.4.125
5. ℹ️ **Rendu inchangé** : le moteur maison de l'aide ([markdown.ts](src/markdown.ts)) recollait déjà les lignes d'un paragraphe, comme le Markdown standard. Seuls les sauts forcés en pleine phrase disparaissent, ce qui était le but. Commentaire du moteur mis à jour.
6. ℹ️ **Laissé exprès** : les lignes « une phrase par ligne » écrites par Frank dans `USAGE.md` (5 en FR, 5 en EN), ses notes collées dans `Promotion.md`, `LICENSE-wokwi`, les étiquettes en gras des modèles `.github`. Ce ne sont pas des coupures de mise en forme.
7. ℹ️ **Aucun recollage** dans `CHANGELOG.md`, `todo.md`, `Pistes.md`, `sonde-logique.md` et `ds18b20/fr.md` : rien à y reprendre. Les retouches de Frank dans ces fichiers partent telles quelles avec ce lot.
8. ⏳ **Paquets `.kompix` non reconstruits** : les fiches recollées (`kablix_components/help/`) n'y descendront qu'à la prochaine reconstruction. Contenu identique à l'affichage.
10. ⏳ Traductions (`docs/en/`, fiches `en.md`) : seulement recollées, texte non retouché — la mise à jour attend le lot d'avant publication.

---

# v2026.9.4.124
2. ℹ️ **Pourquoi c'était structurel** : `analyseurCapture` n'avait **qu'un seul émetteur**, `stopRun()` ([sim.mts](src/webview/sim.mts)). Toute la mesure dépendait d'un instant unique — l'arrêt de la simulation par le chemin prévu. Les fronts, eux, étaient collectés en continu par `verserFrontsAnalyseur()` et jetés si cet instant ne venait pas.
8. ℹ️ **Les anciens projets sont quand même relus** : `chargerAnalyseur()` continue d'accepter une capture gravée par une version précédente. La jeter ferait perdre à son auteur une mesure qu'il croyait gardée — elle ne sera simplement pas réécrite.
13. ℹ️ **Piège Windows évité** : le chemin du projet contient des espaces ; `new URL(...).pathname` les laissait encodés en `%20` et esbuild ne trouvait pas le module. Corrigé avec `fileURLToPath`.
17. ℹ️ **Rien restauré dans les fichiers de Frank** : ses 6 `.projix` modifiés ont perdu leur capture en étant réenregistrés. Ce sont ses fichiers — le banc a été adapté, pas eux.
18. ⏳ **Export CSV** : le journal est déjà au bon format et `lire()` le rend tel quel — la commande d'export reste à brancher dans l'interface. Prochain lot.
19. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication.

---

# v2026.9.4.123
2. ℹ️ **Le bon critère n'est pas « un message de l'analyseur est arrivé »** mais « ce que le `.projix` contiendra a changé ». Une capture identique, un réglage remis à sa valeur d'avant, ne sont pas des modifications — sinon le ● se poserait tout seul à la moindre ouverture.
4. ℹ️ `chargerAnalyseur()` — la relecture depuis le disque — ne passe **délibérément pas** par `majAnalyseur()` : ouvrir un projet doit le laisser propre.
7. ℹ️ **Le banc a pris mon propre contrôle en défaut** : avec la correction neutralisée en `if (false && …)`, le contrôle de source restait **vert** — motif trop lâche. Ancré en début de ligne (`/^s*if (…);$/m`), exactement le piège déjà relevé au lot .122.
9. ℹ️ `.debug__vars` garde son ancien fond : hors du périmètre demandé, rien touché.
12. ⚠️ **`verify:analyseur-projix` est rouge pour une raison qui n'est pas ce lot** : « aucun `.projix` de test ne porte de capture ». Mesuré en décompressant les 6 fichiers et en les comparant à `git HEAD` — **les réenregistrements ont effacé toutes les captures** : `dht11-pico` 348 fronts → aucun bloc analyseur ; `dmx-pico` 6 172 → 0 voie ; `ds18b20-pico2` 6 316 → aucun bloc ; `sonde-logique-pico` 9 474 → aucun bloc ; `sonde-logique-pico2` 16 008 → aucun bloc ; `sonde-logique-uno` 16 002 → aucun bloc. **Rien restauré, rien touché** : ce sont les fichiers de Frank, c'est lui qui tranche.
13. ℹ️ **Ce que ce chiffre dit de la page grise** : la page est grise parce que **le fichier ne contient plus rien**. Ce n'est pas l'affichage qui est en panne, c'est l'enregistrement qui efface. Piste à creuser au prochain lot, sur accord de Frank : `analyseurDepart` vide `analyseurCapture`, et un enregistrement peut tomber **avant** que `stopRun()` n'ait remonté la nouvelle capture — on graverait alors du vide par-dessus la mesure précédente.
15. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `verify:i18n` rouge sur les **mêmes 7 contrôles** : **attendu**.

---

# v2026.9.4.122
2. ℹ️ **Ce que la mesure a éliminé** — et qui aurait pu coûter un lot de plus : l'enregistrement fonctionne (les 5 fichiers portent bien une capture), les broches résolues par l'atelier **coïncident exactement** avec celles des captures, et le dessin est correct en ordre nominal, en ordre de file d'attente, et onglet né caché. Trois pistes fermées par la mesure, pas par l'intuition.
3. ℹ️ **Cause racine** : `pousserVoiesLogiques()` était appelé **hors du garde `loadingProject`** dans `editor.onChange` ([sim.mts](src/webview/sim.mts)). Il se déclenchait donc à **chaque étape du montage** d'un projet : le `clear()` notifie sur un schéma vide, puis les **composants sont posés avant les fils**. Une sonde reliée par un fil n'a alors aucune broche à suivre et ressort en défaut (`not-mcu` / `nowhere`). **4 des 5 fichiers** ont au moins une pince résolue par un fil — d'où le défaut général.
4. ℹ️ **Pourquoi c'était irrécupérable** : ce message arrive **après** le `restaure` de l'hôte (deux canaux distincts, aucun ordre garanti entre eux). Le garde du lot .118 ne couvrait que la **liste vide** ; une liste **pleine de voies en défaut** passait au travers, et `declarerVoies()` ne retenant que les voies saines, **les fronts étaient détruits**. Quand l'atelier finissait par résoudre ses sondes, il n'y avait plus rien à dessiner.
9. ℹ️ **Pourquoi un banc de plus** : `verify-analyseur-rendu.mjs` se sert d'une capture **jouet** (2 voies, 5 fronts) qu'il fabrique lui-même. Il ne pouvait structurellement pas voir un défaut qui détruit les fronts d'une capture **réelle** lors d'un enchaînement **réel** — c'est pourquoi trois lots sont passés verts pendant que les 6 fichiers restaient gris.
16. ⏳ Fond de la console et du traceur (item 1.3) : toujours en attente de la réponse de Frank, rien touché.
17. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `npm run verify:i18n` reste rouge sur les **mêmes 7 contrôles** : c'est **attendu**, aucun libellé nouveau dans ce lot.

---

# v2026.9.4.121
2. ℹ️ **Cause racine** : `noteScopeEdge` n'avait qu'**un seul appelant par moteur**, `samplePulses()`, qui lit l'état vu du **maître**. Les réponses d'un capteur arrivent par un autre chemin, `setInput()`, qui ne notifiait rien. Sur un bus bidirectionnel — 1-Wire, DHT, toute carte qui répond — seule la moitié émise par le programme pouvait entrer au journal.
3. ℹ️ **Et le maître lui-même était mal lu** : sur une broche relâchée, l'état de broche ne rend pas un niveau mais un **mode** (`Input`, `InputPullUp` côté Pico ; `PinState.Input` côté AVR), jamais « haut ». Sur un bus au repos — le cas de Frank — le journal restait donc vide **des deux côtés**, pas seulement incomplet. Cela explique le vide total plutôt qu'une capture tronquée.
8. ℹ️ **Le banc a pris ma propre correction en défaut**, et c'est ce qui justifie de l'avoir écrit. Ma première version lisait `inputValue` côté Pico : or il vaut `INFROMPAD && inputEnable`, et `inputEnable` reste faux tant que le programme n'a pas configuré la broche en entrée — un capteur qui répond sur un bus au repos restait **invisible**. Lecture corrigée sur **INFROMPAD** (bit 17 du registre STATUS, fiche technique RP2040 § 2.19.6), qui est public et documenté, plutôt qu'un contournement de visibilité.
10. ⏳ Fond de la console et du traceur (item 1.3) : toujours en attente de la réponse de Frank, rien touché.
11. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `npm run verify:i18n` est donc rouge (7 contrôles) : c'est **attendu**, pas un défaut.

---

# v2026.9.4.120
2. ℹ️ **Conséquence** : les pistes restent celles du projet **précédent**. Or le repli de `restaurer()` ne les redressait que si la liste était **vide** (`diagnostics.length === 0`) — avec un projet déjà ouvert elle ne l'est pas, le repli ne jouait donc pas, et la capture du second projet n'avait **nulle part où se dessiner**. Une capture entière, par-dessus une piste qui n'est pas la sienne.
5. ⏳ **Fond de la console et du traceur** (item 1.3) : **analysé, rien corrigé — question pour Frank.** Mesuré, pas supposé : les deux éléments (`.serial__out` et `.plotter__wrap`, [styles.css](media/styles.css)) partagent la même règle, `background: var(--vscode-textCodeBlock-background, rgba(0, 0, 0, 0.3))`. Cette règle **n'a jamais changé depuis la création du projet** (`git log -L` sur le bloc : trois touches, toutes antérieures à la v2026.7.35, aucune sur le fond). Le `body` n'a **jamais** porté de `background`, `.stage` non plus, et **aucun code** ne pose de fond sur ces éléments.
6. ℹ️ **D'où vient alors la couleur** : ce fond est **translucide**, sa teinte visible est un mélange avec ce qu'il y a dessous — c'est-à-dire `--vscode-editor-background`, la couleur du **thème VS Code**. Rendu mesuré dans Chrome : un thème qui fournit `--vscode-textCodeBlock-background` donne `rgba(10, 10, 10, 0.5)`, un thème qui ne la fournit pas tombe sur le repli `rgba(0, 0, 0, 0.3)`. **Deux fonds très différents pour le même code.** Le changement vient donc de l'extérieur de Kablix : thème changé, ou mise à jour de VS Code qui fournit désormais cette variable (ou ne la fournit plus).
7. ❓ **Question** : je peux couper la dépendance au thème et fixer un fond qui ne bouge plus, mais je ne sais pas **laquelle** des deux teintes Frank veut retrouver. Rien n'a été touché en attendant sa réponse.
8. ⏳ Traductions : inchangé, rien de traduit avant publication.

---

# v2026.9.4.119
2. ℹ️ **Chiffré sur le cas de Frank**, `sonde-logique-pico.projix` : schéma sur les voies **0/2/3/4**, capture sur les voies **0 et 1**. Les 3 988 fronts de GP15 étaient rangés en voie 1, qui n'a **aucune piste**, pendant que la piste 2 — la pince POSÉE sur GP15 — restait plate. Mesuré piste par piste : **31 348 px** pour celle qui tombait juste, **2 508** pour les autres (leur seul trait de repos). Trois sondes muettes sur quatre — et zéro courbe dès que la voie 0 ne coïncide pas non plus.
5. ℹ️ **Deux pièges de banc rencontrés, tous deux déjà documentés dans le projet et tous deux repayés.** (a) Mon premier seuil de pixels comparait à une constante : il passait **avant comme après** la correction — un contrôle qui ne prouve rien. Il compare maintenant les deux pistes entre elles (3 542 contre 2 264 ; la capture jouet du banc n'a que 3 fronts, d'où un écart bien plus étroit que sur la capture réelle). (b) Le `check` de `verify-analyseur.mjs` n'accepte qu'un booléen : une méthode absente **tuait** le banc au lieu de le faire échouer, et la contre-épreuve rendait un banc **muet**, donc vert en apparence. Les appels sont enveloppés.
6. ⏳ Traductions : inchangé, rien de traduit avant publication.

---

# v2026.9.4.118
2. ℹ️ **D'où venait ce message vide** : l'atelier pousse ses voies à **chaque changement du schéma** ([sim.mts](src/webview/sim.mts), `pousserVoiesLogiques()` dans `editor.onChange`), et les changements « neutres » qui suivent le chargement d'un projet arrivent **avant** qu'aucune sonde ne soit résolue. Ce message partait donc **après** le `restaure` de l'hôte, sur une capture déjà peinte. Le repli écrit au lot précédent dans `restaurer()` ne rattrapait rien : il ne dresse les pistes qu'**au moment** du `restaure`, pas après.
5. ℹ️ **Trois fausses pistes écartées par la mesure**, pas par le raisonnement : les voies du schéma désaccordées de celles de la capture (0/2/3/4 contre 0/1 dans `sonde-logique-pico`) dessinent **très bien** ; le `ResizeObserver` rattrape **bien** le passage de 0 à 884 px dès qu'un vrai navigateur sert des images ; et la largeur nulle à l'arrivée de l'état n'empêche **rien** à elle seule. Un banc en `--dump-dom` laissait croire le contraire — Chrome n'y sert aucune image, donc aucun `ResizeObserver` ne tire : ce banc-là ne peut pas départager, il faut le pilotage CDP.
8. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `npm run verify:i18n` est donc rouge : c'est **attendu**, pas un défaut.

---

# v2026.9.4.116
6. ℹ️ Le banc construisait le modèle et le catalogue en **deux paquets esbuild séparés**, donc avec deux catalogues distincts : un composant enregistré dans l'un restait inconnu de l'autre. Les deux sont maintenant réunis en un seul paquet, par un module `stdin`. Piège rencontré : `export *` sur les deux modules **fait pendre** la résolution (le modèle importe déjà le catalogue) — l'export du catalogue est donc **nommé**.
10. ℹ️ Le **décodeur** ([analyseur-decodage.mts](src/webview/analyseur-decodage.mts)) lit toujours la capture **brute**, non échantillonnée. Laissé tel quel volontairement : mélanger les deux demanderait de refaire toute la chaîne, pour un gain douteux.
13. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication. `npm run verify:i18n` est donc rouge (7 contrôles) : c'est **attendu**, pas un défaut.
14. ⏳ **`npm run verify:align` est rouge sur UN contrôle** — « la pointe de la mâchoire tombe PILE sur la pastille », pointe (11,23 ; 69,25) contre pastille (10 ; 70). La cause n'est pas ce lot : c'est le `RECALAGE` de [sonde-logique-element.mts](src/webview/composants/sonde-logique-element.mts), que **Frank a recalé lui-même** à `{ x: 0.5, y: 0 }` (`-0.73 ; 0.75` auparavant) — « Dessin de la sonde logique recalé. On ni touche plus. » Le banc, lui, exige que la pointe du dessin coïncide **exactement** avec le point de connexion. **Question pour Frank** : c'est le dessin qui fait foi (alors le banc doit tolérer un écart d'environ 1,2 px), ou le banc (alors le recalage est à reprendre) ? Rien n'a été touché des deux côtés en attendant.

---

# v2026.9.4.115
16. ℹ️ La carte Joy-it s'appelle **SBC-MotoDriver3** (pas MotorDriver3) : un PCA9634 en I²C à l'adresse 0x15 qui commande deux DRV8833, 4 moteurs CC, `VM` de 4 à 10 V. Vérifié sur la fiche produit, pas déduit.
18. ⏳ Traductions (`docs/en/`, `l10n/bundle.l10n.fr.json`) : rien de traduit, conformément à la règle — tout en un lot avant publication.

---

# v2026.9.4.114
3. ℹ️ « Lecture ratée » à −55 °C sur `ds18b20-uno` : ce n'est PAS un défaut de Kablix. La bibliothèque **DallasTemperature** travaille en 1/128 °C et utilise `DEVICE_DISCONNECTED_RAW = -7040`, soit exactement −55 °C ; son test est `raw <= -7040`, donc la borne basse légitime du capteur est confondue avec une panne. Notre encodage est juste (aller-retour vérifié : −55 → `0xFC90` → −55). Un vrai DS18B20 donnerait le même résultat. MicroPython (`ds18x20`) n'a pas ce défaut.
6. ⏳ Enregistrement des modifications en cours de Frank (README, archives, programmes de test DS18B20, `c_cpp_properties.json`) — reporté au lot suivant, rien n'avait été enregistré.

---

# Journal Kompix Editor avant la fusion (v2026.10.0.77 à v2026.10.0.2)

---

# v2026.10.0.77 (Kompix Editor) — Liaisons : pivot, rotule, linéaire rectiligne, alignement, visibilité (Frank, 06/12/2026)

474. ⏳ Limite : aligner une pastille d'accroche déplace tout son ensemble avec elle (le montage s'y emboîte).
475. ⏳ Côté Kablix (lot de recopie, sur demande de Frank) : champ `liaison` de `Axis` et contrôle de `validate.ts`.
476. ℹ️ `npm test` : toujours le seul échec hors lot de `led-strip.test.ts` (modification locale de Frank).

---

# v2026.10.0.75 (Kompix Editor) — Retours de recette : glisser-déposer, couleurs, suppression dans le JSON, Entrée (Frank, 06/12/2026)

452. ✅ Recette [Recette mécatronique.md](Recette%20mécatronique.md) (partie K) relue : OK/NOK → ✅/❌, constats et corrections écrits (§ K3.13, 6.1, 6.6, 6.12, 7.11), § K10.4-10.5 « NON » notés (araignée, patte et ruban restent Béta).
459. ⏳ `step.ts` (import d'assemblage STEP) : `piece.extra.couleur = hex(color)` prend la couleur linéaire d'OpenCascade (trop sombre) — même conversion sRGB à faire.
460. ✅ « Retouche des icônes » = remplacer les raccourcis de saisie de Frank dans Recette mécatronique.md (partie K) par les icônes : `OK` → ✅, `NOK` → ❌, `??` → ❓, `NN` → ⬜. Fait (§ K1.7, § K3.13), légende ajoutée en tête de la recette.
461. ℹ️ `npm test` : toujours l'échec hors lot de `led-strip.test.ts` (`components/led-strip.kompix` enregistré à 12 LED par la recette de Frank, non enregistré dans git).

---

# v2026.10.0.74 (Kompix Editor) — Retours de recette : import STL/3MF/STEP, Maj-glisser, suppression de pièce, Décor (Frank, 06/12/2026)

443. ✅ Recette [Recette mécatronique.md](Recette%20mécatronique.md) (partie K) : « OK/NOK » de Frank remplacés par ✅/❌, réponses écrites (§ K4.8, 6.5), § K6.1/6.3/6.7 réécrites, § K6.11 ajoutée.
449. ⏳ Sauvegarde de secours (§ K3.13) toujours KO, cause non trouvée : journal `secours.log` dans le stockage global de l'extension (`%APPDATA%/Code/User/globalStorage/<éditeur>.kompix-editor/`) — activation, ouverture (`backupId`), écriture et effacement du secours. À lire après le prochain essai de Frank.
450. ⏳ Nouvelles chaînes (Décor, Supprimer la pièce, dépôt, format non pris en charge) en ES/ZH avant publication (FR fait).
451. ℹ️ `npm test` : un échec hors lot — `led-strip.test.ts` attend 10 LED, `components/led-strip.kompix` modifié non enregistré (12 LED) dans l'arbre de Frank.

---

# v2026.10.0.69 (Kompix Editor) — Retours de recette (étapes réécrites, association Windows)

406. ⏳ Association : `.model3d.json` ne peut pas s'associer (Windows ne voit que `.json`) ; pas de rafraîchissement automatique de l'icône copiée (Kablix a `refreshProjixIcon`) — à ajouter si Frank change l'icône.
407. ⏳ Chaînes de l'association (« Associate .kompix files… », « Not now »…) et propriété « Panne » du paquet de recette en ES/ZH avant publication (base anglaise et FR faites).
408. ℹ️ `npm test` : seul l'échec connu `led-strip.kompix` (point 29) reste rouge. `npm run typecheck` et `npm run build` verts. Visionneuse non touchée : pas de banc.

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

# v2026.10.0.58 (Kompix Editor) — C6aj : photorésistance en 3D

12. ℹ️ Écarts et choix à confirmer : points 325 à 337.

---

# v2026.10.0.57 (Kompix Editor) — C6ai : phototransistor en 3D

12. ℹ️ Écarts et choix à confirmer : points 312 à 324.

---

# v2026.10.0.56 (Kompix Editor) — C6ah : photodiode en 3D

12. ℹ️ Version du paquet `2026.12.0` : calver du mois du jour (01/12/2026), comme `diode`.
13. ℹ️ Écarts et choix à confirmer : points 297 à 310.

---

# v2026.10.0.55 (Kompix Editor) — C6ag : diode en 3D

14. ℹ️ Version du paquet `2026.12.0` : calver du mois du jour (01/12/2026), comme `ventilo`.
15. ℹ️ Écarts et choix à confirmer : points 288 à 296.

---

# v2026.10.0.46 (Kompix Editor) — C6x : potentiomètre rotatif en 3D

11. ℹ️ Écarts au relevé de la consigne : `potBindings` est à la ligne 5354 de `model.mts` (pas 5336) ; fiches d'aide FR 1 265 octets, EN 1 171 (tailles inversées dans la consigne).
12. ℹ️ `sim` écrit `{ model: 'potentiometer', ohms: '$ohms', value: '$value' }` et non `{ model: 'potentiometer' }` : sans ses champs, le modèle ne suivrait pas les propriétés.
13. ℹ️ Pattes 3D au pas du dessin (2,54 mm) et non au pas de 5 mm d'un vrai 16 mm, pour tomber sous les pastilles (à confirmer : point 196). Choix du potentiomètre fait sans Frank : point 201.

---

# v2026.10.0.41 (Kompix Editor) — C6s : pilote PWM PCA9685 en 3D

12. ℹ️ Cotes, volume simplifié, désaccord bool/chaîne, pistes internes en `rails`, effet « Boum » non porté : points ⏳ 156 à 165.

---

# v2026.10.0.40 (Kompix Editor) — C6r : relais en 3D

13. ℹ️ Les traits des pattes vont déjà de la pastille jusque DANS le boîtier : aucune prolongation, les barres du volume s'arrêtent sur sa face. Section 0,508 (trait de 2 px exacts) au lieu de 0,51 ; bout des traits à ≈ 0,003 px des pastilles.
14. ⏳ Validation Béta et cotes : point 146 ; hauteur : point 147 ; pattes couchées : point 148 ; inscription : point 149 ; vue interne : point 150 ; Kablix : point 151 ; idée de la scène 3D : point 152 ; ES/ZH : point 153 ; choix du lot : point 154 ; capture étendue : point 155.

---

# v2026.10.0.39 (Kompix Editor) — C6q : capteur d'inclinaison en 3D

12. ℹ️ Écarts sub-pixel des broches (dessin de Frank non touché) : embases GND/VCC/OUT décalées de 0,039 / 0,036 / −0,001 px de leur pastille, tige OUT de 0,068 px, embase GND haute de 6,77 px au lieu de 6,76. Petit côté du corps mesuré 4,56 (entre les grands côtés) et non 4,2 (coin à coin du petit côté droit).
13. ⏳ Choix de `tilt` comme lot suivant fait sans Frank (point 124) ; validation Béta, cotes, prisme, trous et CMS : points 138 à 141 ; aide EN périmée : point 142 ; Kablix : point 143 ; idée de la scène 3D : point 144 ; ES/ZH : point 145.

---
# v2026.10.0.38 (Kompix Editor) — C6p : capteur de pouls en 3D

11. ⏳ Pose de la LED, nature de l'élément sud, CMS et cotes choisies sans Frank (points 131 à 134).
12. ℹ️ Aucun écart au rendu de Kablix : pattes et dessin identiques. Rien modifié dans Kablix. Fins de ligne LF. Choix du composant fait de nuit, sans Frank (point 124).

---

# v2026.10.0.36 (Kompix Editor) — C6n : capteur de lumière en 3D

8. ℹ️ Trou de fixation : suit `path33` (centre 128,72664) ; l'anneau `path64` qui l'entoure est centré en 129,44407, décalé de 0,72 px à l'est. Anneau plat, non repris (le test vérifie que le trou n'est pas au centre de l'anneau). Les anneaux `ellipse37`/`ellipse38` (x 28,49) sont eux aussi décalés d'environ 0,5 px des petits trous (x 27,98). Groupes `g74`…`g77` vides : ignorés.
14. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 118) ; pose de la photorésistance (point 119) ; hauteurs (point 120) ; CMS (point 121) ; remplacement côté Kablix (point 122) ; ES/ZH (point 123) ; lot suivant (point 124).
15. ℹ️ Aucun écart au rendu Kablix au repos : les deux LED (alimentation verte, DO rouge) et leur halo `ledFilter` n'apparaissent qu'en simulation ou en détection ; le curseur `Lumière` est hors du `svg` de l'élément. Ne pas confondre avec `ldr` (photorésistance nue, hors lot).
17. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.35 (Kompix Editor) — C6m : capteur de son en 3D

14. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 112) ; place du micro (point 113) ; hauteurs (point 114) ; CMS (point 115) ; remplacement côté Kablix (point 116) ; ES/ZH (point 117).
15. ℹ️ Aucun écart au rendu Kablix au repos : les deux LED (alimentation, D0) et leur halo `ledFilter` n'apparaissent qu'en simulation ou en détection ; le curseur `Son` est hors du `svg` de l'élément. Fiche d'aide FR de Kablix : sa table des propriétés cite encore `state` (Wokwi) et non `sensitivity` — copiée telle quelle, à corriger dans Kablix si Frank le veut.
17. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.34 (Kompix Editor) — C6l : capteur de gaz en 3D

13. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 106) ; hauteur du MQ (point 107) ; potentiomètre absent (point 108) ; LED CMS (point 109) ; remplacement côté Kablix (point 110) ; ES/ZH (point 111).
14. ℹ️ Aucun écart au rendu Kablix au repos : les halos verts des deux LED n'apparaissent qu'en simulation (alimentation) ou en détection (D0) ; le curseur `Gaz` est hors du `svg` de l'élément.
15. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.33 (Kompix Editor) — C6k : capteur de flamme en 3D

16. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 100) ; CMS (point 101) ; traitement du `pinScale` (point 102) ; remplacement côté Kablix (point 103) ; ES/ZH (point 104) ; spécification de Kablix (point 105).
17. ℹ️ Aucun écart au rendu Kablix au repos : les halos verts des deux LED n'apparaissent qu'en simulation (alimentation) ou en détection, hors capture ; le curseur d'intensité est hors du `svg` de l'élément.
18. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.32 (Kompix Editor) — C6j : détecteur de mouvement PIR en 3D

13. ⏳ Décisions prises sans Frank, à confirmer : cotes, carte au contour de `path31`, dôme en disques (point 96) ; potentiomètres et cavalier absents (point 97) ; remplacement côté Kablix (point 98) ; ES/ZH (point 99).
14. ℹ️ Aucun écart au rendu Kablix au repos : le disque rouge de détection (`motion`) et les bulles d'aide n'apparaissent qu'en simulation, hors capture.
15. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.31 (Kompix Editor) — C6i : capteurs DHT22 et DHT11 en 3D

13. ⏳ Décisions prises sans Frank, à confirmer : cotes et choix des deux paquets (point 92) ; face ajourée (point 93) ; remplacement côté Kablix (point 94) ; ES/ZH et fiche EN `SDA` (point 95).
14. ℹ️ À l'exécution, `dhtSim` retombe sur le DHT22 pour une variante inconnue, comme Kablix (`MODELS[model] ?? MODELS.dht22`) ; seule la validation du paquet la refuse. `NC` sans rôle.
15. ℹ️ Aucun écart au rendu Kablix : les curseurs de simulation sont hors du `svg` de l'élément, la capture ne les contient pas. Le DHT11 se capture par `dht22?model=dht11` (même élément).
16. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.30 (Kompix Editor) — C6h : LED NeoPixel seule en 3D

13. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 87) ; forme marquée `pixel` (point 88) ; module ou LED 5 mm non faits (point 89) ; remplacement côté Kablix (point 90) ; ES/ZH (point 91).
14. ℹ️ Rôles `led-chain` : `resolveSim` rend `{ data: 'DIN' }` (fil unique), patte existante ; `DOUT`, `VDD`, `VSS` sans rôle, comme l'anneau et la matrice. Aucun modèle nommé nouveau, `sim.ts` non touché.
15. ℹ️ Écarts au rendu Kablix : aucun au repos. Allumée, l'essai des LED ne rejoue ni l'assombrissement du fond `rect14` ni le flou `feGaussianBlur13` réglé sur l'intensité (peinture de l'hôte). Le dessin fait chevaucher pattes et boîtier (0,017 à l'ouest, 0,033 à l'est) : seules les pattes 3D sont réduites, le dessin 2D reste celui de Kablix.
16. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.29 (Kompix Editor) — C6g : écran TFT ILI9341 en 3D

13. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 83) ; image dans le volume (point 84) ; remplacement côté Kablix (point 85) ; ES/ZH (point 86).
14. ℹ️ Aucun écart au rendu Kablix : le canvas de l'image est posé hors du `svg` de l'élément, la capture ne le contient pas. Nom de patte `D/C` gardé tel quel ; `dc` pour la pièce 3D et la clé de rôle.
15. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.28 (Kompix Editor) — C6f : écran OLED SSD1306 en 3D

13. ⏳ Décisions prises sans Frank, à confirmer : cotes (point 79) ; image dans le volume (point 80) ; remplacement côté Kablix (point 81) ; ES/ZH (point 82).
14. ℹ️ Écart au rendu Kablix, d'exécution seulement : le `foreignObject` + `canvas` que Kablix ajoute pour l'image est ignoré par la comparaison et absent du paquet. Kablix pose ce `foreignObject` aux coordonnées du rectangle sans la translation (−0,905 ; −0,082) de son groupe : le paquet suit Kablix (écart < 1 px).
15. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.27 (Kompix Editor) — C6e : barre de 10 LED en 3D

12. ⏳ Décisions prises sans Frank, à confirmer : cotes et repli de couleur (point 75) ; palette `BCYR` (point 76) ; remplacement côté Kablix (point 77) ; ES/ZH (point 78).
13. ℹ️ Aucun écart au rendu Kablix au repos (segments `#444` posés par `updated()` repris dans le dessin du paquet). Le niveau fractionnaire (`color-mix`) et l'explosion d'une barre grillée restent de l'hôte.
14. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.26 (Kompix Editor) — C6d : afficheur LCD texte en 3D

11. ⏳ Décisions prises sans Frank, à confirmer : cotes et bord des broches parallèles (point 71) ; texte dans le volume (point 72) ; remplacement côté Kablix (point 73) ; ES/ZH (point 74).
12. ℹ️ Écarts au rendu Kablix, tous d'exécution : l'opacité 0 posée par Kablix sur la zone de caractères et son groupe vide `lcd-overlay` sont ignorés par la comparaison et absents du paquet ; guillemets de `url("…")` ajoutés par Chrome ignorés.
13. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.25 (Kompix Editor) — C6c : afficheur 7 segments en 3D

10. ⏳ Décisions prises sans Frank, à confirmer : cotes du volume (point 66) ; N chiffres (point 67) ; essai des segments (point 68) ; remplacement côté Kablix (point 69) ; ES/ZH (point 70).
11. ℹ️ Écarts au rendu Kablix : le liseré `stroke` de 0,05 que `setSeg` pose sur un segment éteint (peinture de l'hôte) est ignoré par la comparaison et absent du paquet ; les `data-*` d'exécution de Kablix aussi. Le dessin garde le `<svg>` imbriqué de l'élément, avec `xmlns:xlink` en plus (exigé par la lecture XML de l'éditeur). Noms de couleurs traduits en FR (Kablix ne les traduit pas).
12. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix. Ruban, anneau et matrice non touchés.

---

# v2026.10.0.24 (Kompix Editor) — C6b : matrice NeoPixel en 3D

10. ⏳ Décisions prises sans Frank, à confirmer : 8 × 8 fixes ligne par ligne, cotes du volume (points 62 et 63) ; remplacement côté Kablix (point 64) ; ES/ZH (point 65).
11. ℹ️ Écarts au rendu Kablix : aucun sur le dessin (mêmes éléments, mêmes attributs) ; le SVG imbriqué de l'élément est mis à plat, rendu identique. Essai des LED : même calcul que `setPixel` ; seule différence, une LED éteinte vide les styles (le dessin reprend ses `opacity="0"`) au lieu d'écrire `opacity: 0`, rendu identique.
12. ℹ️ Aucune dépendance npm nouvelle. Pas de `.vsix` (mode nuit). Rien modifié dans Kablix.

---

# v2026.10.0.23 (Kompix Editor) — C6a : anneau de LED en 3D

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

3. ℹ️ Constaté sur le fichier réel : millimètres ; sommets en coordonnées GLOBALES (translation de la Part appliquée) ; OCCT aplatit le sous-assemblage `servo:S1` en un seul nœud portant les maillages `corps` et `palonnier`. D'où la règle ajoutée : un maillage à rôle dans un nœud sans rôle fait sa propre pièce (sinon un `servo:S2` dans un sous-assemblage `bras` serait perdu).
9. ⏳ Règles de conversion prises sans Frank, à confirmer (point 50).
10. ℹ️ Aucune liaison déduite (le STEP n'en porte pas) : `liaisons: []`.
11. ℹ️ `package-lock.json` non enregistré (modifié par Frank avant le lot) : point 52. `npm install` normal, lock touché de +10 lignes seulement.
12. ℹ️ CHANGELOG : rien, aucune fonction visible (la commande d'import viendra avec D8b). Pas de `.vsix`.
13. ℹ️ `packages/kompix-core/scripts/__pycache__/` créé par le passage de `freecadcmd` : laissé non suivi, non enregistré.

---

# v2026.10.0.18 (Kompix Editor) — D4 : fabrication

10. ℹ️ Échec connu `led-strip.kompix` (point 29), non touché. Pas de `.vsix` (mode nuit).
11. ⏳ Convention de trait, recette F5, limites, autres langues : points 40 à 43.

---

# v2026.10.0.16 (Kompix Editor) — D5 : convention de nommage rôle:repère

10. ℹ️ `kompix-editor` 33/34 : échec connu `led-strip.kompix` (point 29), non touché. Kablix non modifié ; `kinematics.ts` non modifié.
11. ⏳ `checkRoles` affiché, écarts à reporter, autres langues : points 32 à 34.

---

# v2026.10.0.15 (Kompix Editor) — D2 : solveur cinématique en arbre

10. ℹ️ `kompix-editor` 33/34 : échec connu `led-strip.kompix` (point 29), non touché. Kablix non modifié. Rien dans l'interface.
11. ⏳ Animation dans la visionneuse et report des écarts dans la spécification de Kablix : points 30 et 31.

---

# v2026.10.0.14 (Kompix Editor) — D1 : document système du .projix

7. ℹ️ `kompix-editor` 33/34 : l'échec (`led-strip.kompix`) vient de `components/led-strip.kompix` modifié avant le lot (valeur 10 → 12), non touché ; voir point 29.
8. ⏳ Commande d'export dans l'éditeur et `systemFromAssembly` : points 27 et 28. Kablix non modifié.

---

# v2026.10.0.10 (Kompix Editor)

7. ⏳ Côté Kablix (copie dans `kablix_components/`, `testkablix` avant/après, retrait de l'élément intégré) : sur demande de Frank.
8. ℹ️ Tests : 71 (kompix-core) + 34 (éditeur) verts ; banc 112 ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.9 (Kompix Editor)

7. ⏳ Kablix peint ses LED lui-même : à brancher côté Kablix, sur demande de Frank.
8. ℹ️ Tests : 71 (kompix-core) + 29 (éditeur) verts ; banc 108 ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.8 (Kompix Editor)

7. ⏳ Kablix garde ses décodeurs : à remplacer côté Kablix, sur demande de Frank.
8. ℹ️ Tests : 68 (kompix-core) + 29 (éditeur) verts ; banc 101 ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.7 (Kompix Editor)

8. ⏳ Chargeur de Kablix : à faire côté Kablix, sur demande de Frank.
9. ℹ️ Tests : 64 (kompix-core) + 29 (éditeur) verts ; banc 95 ; typecheck vert. Kablix non modifié.

---

# v2026.10.0.6 (Kompix Editor)

8. ⏳ Inspecteur et créateur de Kablix : à faire côté Kablix, sur demande de Frank.
9. ℹ️ Tests : 59 (kompix-core) + 24 (éditeur) verts ; typecheck vert. Kablix non modifié.

---
