# Étude : coût des halos de LED en simulation

Point 7 de Frank (10/12/2026) : « Évaluer le coût en temps de simu si on ajoute des halos aux LED ». Document d'étude, rien n'est changé dans le rendu livré. Mesures du 11/12/2026, build 2026.11.5.452. Frank tranche.

## Résumé

- **La vitesse de simulation ne dépend pas des halos** dans le réglage par défaut : le moteur tourne dans un Worker (`kablix.simulationWorker` = vrai), les halos ne coûtent que sur le fil d'affichage. Écart mesuré : dans le bruit (± 8 %), de 1 à 300 LED.
- **Jusqu'à 60 LED, les halos sont gratuits** : 55 à 60 images/s quelle que soit la variante, moins de 5 ms de fil principal par image.
- **À 300 LED, le halo actuel (flou SVG) fait tomber l'affichage** à 15-29 images/s en tout-ou-rien et 9-17 images/s en PWM. Un dégradé radial tient 38-60 images/s ; un calque unique `<canvas>` tient 53-60 images/s.
- **Recommandation** : remplacer le flou SVG par un dégradé radial (proposition 1), et l'utiliser pour donner un halo aux LED qui n'en ont pas (proposition 2). Le calque `<canvas>` n'est utile qu'au-delà de ~150 LED : à garder en réserve.

## Existant

| Composant | Halo | Dessin | Mise à jour |
|---|---|---|---|
| LED (`led-element.mts`, `externe/led.svg`) | oui | 3 cercles (`#ellipse28/29/30`), filtres SVG `feGaussianBlur` (écart 4 et 2) ; seule l'opacité varie | `updated()` : montre/masque `#g30`, couleur et opacité |
| LED RGB (`rgb-led-element.mts`) | oui | filtre fixe (écart 4) + un flou par canal dont l'écart suit la luminosité (`canal × 3`) | flou recalculé à chaque changement de canal |
| NeoPixel, matrice NeoPixel | oui | flou SVG fin (0,1 à 0,5) | opacité, écart du flou |
| Anneau et bandeau de LED (`led-ring`, `led-strip`) | oui | CSS `filter: drop-shadow()` ×2 par pixel | cache par pixel (`lastStyle`) : rien n'est réécrit si le style ne change pas |
| LED de la Pico (GP25) | oui | CSS `drop-shadow(0 0 3px)` | marche/arrêt |
| Bargraphe (`led-bar-graph`) | **non** | `fill` des rectangles | — |
| Afficheur 7 segments | **non** | `fill` des segments | — |

Cadence : les LED ne reçoivent pas chaque front de broche. `renderTick` (`src/webview/sim.mts`) tourne une fois par image (`requestAnimationFrame`), lit l'état des broches et pose `value`/`brightness` ; lit n'actualise un élément que si la valeur change. En PWM, `brightness` = rapport cyclique mesuré par le moteur sur des périodes complètes (`readPwmDuty`) : il bouge peu sur une valeur fixe, mais à chaque image pendant un fondu. Le moteur (AVR ou RP2040) tourne par défaut dans un Worker et publie un instantané des broches toutes les 4 ms ; en repli, il tourne sur le fil principal par tranches cédées via `MessageChannel`.

## Méthode

Banc `scripts/bench-halos-led.mjs` (mesure, pas un test ; sortie dans `node_modules/.cache-bench/halos/`). Chrome sans fenêtre piloté par le protocole de mise au point (CDP), le vrai élément `<kablix-led>` et quatre variantes en sous-classes définies dans la page de banc :

- **aucun** : halo jamais montré (témoin du dessin seul) ;
- **actuel** : halo livré, flou SVG ;
- **radial** : mêmes cercles, flou remplacé par un `radialGradient` (sans filtre) ;
- **ombre** : CSS `filter: drop-shadow()` sur le dessin allumé (comme l'anneau et le bandeau) ;
- **canvas** : halo masqué dans chaque LED, un seul `<canvas>` par-dessus la scène, lueurs additives (`lighter`) redessinées à chaque image.

Scénarios : 1, 10, 60, 300 LED ; **tout-ou-rien** (chaque LED bascule à ~4 Hz, phases décalées) et **PWM** (luminosité changée à chaque image, cas du fondu `analogWrite`) ; moteur factice (calcul fixe par tranches de 4 ms) **dans un Worker** ou **sur le fil principal**, comme dans Kablix. Mises à jour à chaque image, comme `renderTick`. 3 s par mesure. Deux passes : rendu logiciel (`--disable-gpu`) et rendu GPU.

Grandeurs : images/s ; temps du fil principal par image (compteurs CDP `TaskDuration`, style et mise en page compris, hors tramage qui se fait dans d'autres fils) ; vitesse de simulation = calcul fait par seconde ÷ celui du témoin sans LED.

Limites : Chrome sans fenêtre et non la vue web de VS Code ; une seule machine (celle de Frank) ; bruit ± 8 % sur la vitesse ; scène de LED seules, sans le reste du schéma ni l'éditeur ; le coût de lit (créer et actualiser 300 éléments) est le même pour toutes les variantes.

## Mesures

### Images par seconde (moteur dans un Worker, réglage par défaut)

| LED | Mode | aucun | actuel | radial | ombre | canvas |
|---|---|---|---|---|---|---|
| 1 à 10 | les deux | 60 | 60 | 60 | 60 | 60 |
| 60 | tout-ou-rien | 60 | 60 | 60 | 60 | 60 |
| 60 | PWM | 60 / 56 | 60 / **47** | 60 / 56 | 60 / 56 | 60 / 56 |
| 300 | tout-ou-rien | 60 / 56 | **29 / 15** | 60 / 38 | 50 / 21 | 60 / 56 |
| 300 | PWM | 60 / 56 | **17 / 9** | 42 / 35 | 33 / 15 | 54 / 56 |

Deux valeurs : rendu logiciel / rendu GPU (le GPU de Chrome sans fenêtre plafonne à ~56 images/s). Une seule valeur : identique dans les deux passes.

### Fil principal par image (ms, rendu logiciel, Worker)

| LED | Mode | aucun | actuel | radial | ombre | canvas |
|---|---|---|---|---|---|---|
| 10 | PWM | 0,7 | 0,9 | 1,0 | 1,1 | 1,5 |
| 60 | tout-ou-rien | 0,6 | 2,9 | 2,1 | 2,3 | 1,5 |
| 60 | PWM | 2,2 | 2,9 | 4,0 | 4,3 | 4,6 |
| 300 | tout-ou-rien | 0,9 | 17,1 | 9,8 | 14,1 | 4,1 |
| 300 | PWM | 10,2 | 17,2 | 22,6 | 25,6 | 18,5 |

Budget d'une image : 16,7 ms. À 300 LED en PWM, même **sans halo**, lit et le recalcul de style prennent déjà 10 ms : c'est la limite du nombre de LED, pas le halo.

### Vitesse de simulation

- **Worker (défaut)** : 104 à 115 % du témoin dans tous les scénarios, toutes variantes. Aucun effet mesurable des halos.
- **Fil principal (repli)** : sans effet jusqu'à 10 LED ; 80 à 96 % à 60 LED (toutes variantes, halo compris : l'écart entre variantes est dans le bruit) ; à 300 LED, de 17 à 95 % selon le cas, et **sans ordre stable** : quand l'affichage s'effondre (halo actuel, 9 images/s), le moteur récupère le temps des images non dessinées et va plus vite (77-87 %) que quand l'affichage tient (radial : 17-24 %). Le halo y échange de la fluidité contre de la vitesse, il ne s'ajoute pas.

## Ce qui coûte

- **Le flou SVG** (`feGaussianBlur`) : son résultat est mis en cache tant que rien ne change, mais chaque changement d'opacité ou de couleur d'un cercle filtré refait le flou de toute sa zone (3,4 fois le diamètre pour `light1`) au tramage. 300 flous par image en PWM = 9 à 17 images/s. C'est le cas du halo actuel.
- **Le `drop-shadow` CSS** : même nature (flou de la silhouette), un peu moins cher car une seule passe par élément ; même effondrement à 300 LED (15 à 33 images/s).
- **Le dégradé radial** : pas de flou, un remplissage. Le coût passe au recalcul de style (attributs des arrêts de couleur) : plus de fil principal que le flou, mais tramage bien plus léger, d'où plus d'images/s.
- **Le calque `<canvas>` unique** : une seule surface, des remplissages additifs ; coût proportionnel au nombre de LED allumées, sans surface composée par LED. Le meilleur à 300 LED.
- **Les surfaces composées** : chaque LED est un élément à part (ombre de lit) ; à 300 LED, le style et lit pèsent 2,5 à 5 ms par image avant tout halo.

## Propositions

Classées par rapport gain visuel / coût / risque. Rien n'est décidé.

1. **Halo des LED en dégradé radial au lieu du flou SVG** — gain visuel : identique (à régler à l'œil) ; coût : 1 à 2 lots (`externe/led.svg` + `led-element.mts`, banc de capture pour comparer) ; risque : faible, rendu à faire valider par Frank. Effet : 2 à 4 fois plus d'images/s à 300 LED, rien en dessous de 60.
2. **Donner un halo aux LED qui n'en ont pas** (bargraphe, 7 segments), en dégradé radial ou en dégradé linéaire par segment — gain visuel : net (segments allumés qui « éclairent ») ; coût : 1 lot par composant ; risque : faible. Coût d'affichage attendu : celui de « radial » ci-dessus, négligeable pour un afficheur 4 chiffres (32 segments).
3. **Arrondir la luminosité au 1/32** avant de la poser sur l'élément (`sim.mts`, cas `led`) — lit ne redessine plus que sur un vrai palier ; un fondu `analogWrite` (256 pas) redessine 8 fois moins souvent. Gain visuel : nul (invisible) ; coût : quelques lignes ; risque : très faible. Vaut pour toutes les variantes et pour les LED actuelles.
4. **Anneau, bandeau, NeoPixel et LED RGB : dégradé radial au lieu de `drop-shadow` / flou à écart variable** — même gain que la proposition 1 sur les montages à beaucoup de pixels (bandeau de 60 ou 144 LED) ; coût : 2 lots ; risque : moyen (quatre dessins à refaire, Frank valide le rendu).
5. **Calque unique `<canvas>` de lueurs pour tout le schéma** — le plus rapide (54-60 images/s à 300 LED) ; coût : élevé (positions à suivre au zoom et au déplacement, ordre d'affichage, captures et export) ; risque : moyen à fort. Seulement si des montages de plus de ~150 LED deviennent courants.
6. **Ne rien faire** — le halo actuel ne gêne pas en dessous de ~60 LED, soit l'immense majorité des schémas d'élèves ; la vitesse de simulation n'est jamais touchée en réglage par défaut.

**Recommandation** : 3 tout de suite (gain gratuit), puis 1 et 2 ensemble (un seul dessin de halo, réutilisé), 4 ensuite si les bandeaux longs sont utilisés, 5 en réserve.

## Suite donnée : propositions 1 et 3 livrées (v2026.11.5.469, 22/12/2026)

Frank a choisi le dégradé. La LED simple n'a plus de flou : ses trois cercles sont remplis par des dégradés radiaux (`#rg28`, `#rg29`, `#rg30` dans `externe/led.svg`) dont les arrêts reprennent le profil calculé d'un disque flouté (même rayon, même écart), d'où un aspect identique à l'œil : planches [avant](img/halos-led/avant.webp) et [après](img/halos-led/apres.webp), refaites par `node scripts/_capture-halo-led.mjs <sortie.png>`. La luminosité posée sur la LED est arrondie au 1/32 (`lumPalier`, `model.mts`), jamais à 0 pour une LED allumée.

Mesure refaite (rendu logiciel, Worker, variante « actuel » = halo livré) :

| LED | Mode | avant (flou) | après (dégradé) |
|---|---|---|---|
| 60 | tout-ou-rien | 60 | 60 |
| 60 | PWM | 60 | 60 |
| 300 | tout-ou-rien | 29 | 51 |
| 300 | PWM | 17 | 44 |

Le banc pose la luminosité sans passer par `sim.mts` : le gain de l'arrondi au 1/32 (fondu `analogWrite` redessiné 8 fois moins souvent) s'ajoute à ces chiffres.

## Suite donnée : proposition 2 livrée (v2026.11.5.470, 22/12/2026)

Le bargraphe et l'afficheur 7 segments (1, 2 et 4 chiffres, point décimal et deux-points d'horloge compris) ont un halo. Utilitaire commun `src/webview/composants/utils/halo-segments.mts` : au premier allumage d'un segment, un rectangle est posé sur lui, dans le même groupe (donc avec la même inclinaison), débordant de 0,8 fois son petit côté, rempli par un dégradé radial en unités de boîte (lueur en ellipse calée sur le segment). Un dégradé par couleur, partagé par les segments de l'élément ; seule l'opacité du rectangle suit la luminosité, réécrite au changement de palier (1/32). Aucun flou. Planches [avant](img/halos-segments/avant.webp) et [après](img/halos-segments/apres.webp), refaites par `node scripts/_capture-halo-segments.mjs <sortie.png>`.

Coût non mesuré à part : un afficheur 4 chiffres compte au plus 32 halos, soit le cas « radial » à moins de 60 LED du tableau ci-dessus (60 images/s).

## Suite donnée : proposition 4 livrée (v2026.11.5.471, 22/12/2026)

Plus aucun flou dans la LED RVB, la NeoPixel, la matrice, l'anneau et le ruban. Utilitaire commun `src/webview/composants/utils/halo-pixels.mts` : un dégradé par pixel dont les arrêts sont en `currentColor`, donc la couleur libre d'un pixel se pose en changeant seulement `color` du dégradé. LED RVB et NeoPixel : les filtres du dessin (`externe/rgb-led.svg`, `externe/neopixel.svg`) remplacés par des dégradés calculés sur le flou d'avant, zones de filtre comprises (elles rognaient le flou). Anneau et ruban : un cercle `kx-halo` sous chaque pixel à la place des deux `drop-shadow` CSS ; Chrome prend la longueur d'un `drop-shadow` comme écart du flou, pas sa moitié : profils et rayons calculés sur cette base (`rayonCarre`). Matrice : elle n'avait en fait aucun flou (filtre `blurLight` défini mais jamais appliqué, retiré du dessin) ; sa lueur pleine devient un dégradé. Planches [avant](img/halos-pixels/avant.webp) et [après](img/halos-pixels/apres.webp), refaites par `node scripts/_capture-halo-pixels.mjs <sortie.png>`. Contrôles : `npm run verify:halo-pixels`.

## Refaire les mesures

`node scripts/bench-halos-led.mjs` (rendu logiciel) et `node scripts/bench-halos-led.mjs --gpu`. Options : `--duree=3000` (ms par mesure), `--n=1,10,60,300`, `--v=none,actuel,radial,shadow,canvas`, `--m=onoff,pwm`, `--moteur=worker,principal`. Une campagne complète dure ~5 min par passe. Résultats bruts : `node_modules/.cache-bench/halos/resultats-logiciel.json` et `resultats-gpu.json`.
