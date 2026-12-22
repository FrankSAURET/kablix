# Format .kompix — Composants Kablix

Spécification du format d'empaquetage `.kompix` pour les composants Kablix.

## Vue d'ensemble

Un fichier `.kompix` est une **archive ZIP** contenant tous les éléments d'un composant Kablix : dessin externe (SVG), optionnellement schéma interne, métadonnées, code de simulation embarqué.

C'est le seul format utilisé par :
- Le **créateur intégré** de Kablix (bouton *+ Créer un composant*) → exporte en `.kompix`
- Le **gestionnaire de composants** (bouton *⚙ Gérer les composants*) → télécharge `.kompix`
- La **bibliothèque locale** ([`kablix_components/`](../kablix_components/README.md)) → stocke les `.kompix`

## Structure

### Fichiers obligatoires

#### `manifest.json`

Métadonnées du composant (JSON structuré). Reprend le schéma `CustomPartData`, avec en plus :
- `kompixVersion` : version du format (1)
- `type`, `label`, `description`, `version`, `author` : identité du composant
- `kind`, `category`, `board` : classification
- `pins` : liste des pattes avec positions
- `pinRoles`, `attrs`, `params`, `control` : paramétrage
- `openDrain` : sortie à collecteur ouvert (rappel au plus obligatoire, voir plus bas)
- `behavior` : nom du fichier script optionnel
- `help` : langues des fiches d'aide embarquées, ex. `["fr"]`
- `l10n` : traductions des libellés du composant (voir plus bas)
- `experimental` : `true` pour un composant encore à l'essai (voir plus bas)

#### `schema.svg`

Un seul SVG avec groupes optionnels :
- `<g id="<type>">` : dessin externe
- `<g id="<type>-interne">` : schéma interne optionnel

Pastilles rouges (`fill="#ee0000"`) marquent les broches ; texte au-dessus porte le nom.

### Propriétés et contrôle de simulation

Les deux vivent dans le manifeste — un composant de bibliothèque est donc **réglable** et **pilotable** sans une ligne de code.

`params` : les propriétés du composant, affichées comme champs numériques du volet des propriétés et rangées dans l'instance sous `prm_<nom>` (le projecteur DMX y met son adresse). Chaque entrée porte `name` (utilisable dans les expressions), `label` (affiché) et `value` (valeur par défaut).

```json
"params": [ { "name": "address", "label": "DMX address", "value": 1 } ]
```

`control` : le contrôle affiché **sur le composant pendant la simulation**, comme pour les capteurs intégrés. `null` ou absent = pas de contrôle.

| Champ | Rôle |
|-------|------|
| `type` | `slider` (source analogique) ou `switch` (source numérique 0/1) |
| `label`, `unit` | Libellé et unité affichés à côté du contrôle |
| `min`, `max`, `step` | Course du curseur |
| `expr` | Tension de sortie en volts, `f(x, paramètres)` ; à défaut, rampe linéaire min→max vers 0→Vref |
| `move` | Pièce (ou liste de pièces) du DESSIN que le contrôle déplace : `{ "group": "obstacle", "dx": 0, "dy": -40 }` |
| `click` | `switch` seulement : `true` = le dessin s'actionne comme un poussoir en simulation (bouton de la souris enfoncé = fermé, relâché = ouvert, Ctrl+clic = maintenu), sans case à cocher |
| `fullScale` | Sans `expr` : sortie au maximum du curseur, en fraction de la tension de référence de la carte (1 par défaut). `0.928641` = 950/1023 : 950 sur un CAN 10 bits, la même proportion sur les autres résolutions |

```json
"control": { "type": "slider", "label": "Illuminance", "unit": "Lx",
             "min": 1, "max": 10000, "expr": "5 * r1 / (r1 + x)" }
```

Un `control` remplace le champ statique de l'inspecteur qui pilotait la même sortie (« Position (%) » d'une source analogique, « State » d'une source numérique) : il n'y a jamais deux réglages pour une seule sortie.

#### `control.move` — une pièce du dessin qui bouge

Un composant peut avoir une pièce mobile : l'obstacle d'une barrière optique monte quand on coche sa case. `move` la désigne par l'**id de son groupe** dans `schema.svg`, et donne le déplacement (`dx`, `dy`) atteint quand l'interrupteur est fermé — ou le curseur au maximum, la pièce suivant alors la course.

```json
"control": { "type": "switch", "label": "Obstacle",
             "move": { "group": "obstacle", "dy": -40 } }
```

- Le déplacement est en **pixels du dessin** (repère du `viewBox`) : Kablix divise par l'échelle du groupe parent, donc la distance est la même quelle que soit la planche d'origine.
- Hors simulation, la pièce revient **exactement** là où elle est dessinée.
- C'est déclaratif par nécessité : un `behavior.mjs` ne voit que les pattes, jamais le dessin.

Une pièce peut aussi tourner ou s'écraser, et `move` peut en animer plusieurs à la fois (tableau) :

| Champ | Rôle |
|-------|------|
| `group` | Id de la pièce dans `schema.svg` |
| `dx`, `dy` | Translation, en pixels du dessin |
| `rotate` | Rotation en degrés (sens horaire) |
| `scaleX`, `scaleY` | Facteur d'échelle atteint (`0.25` = écrasée au quart) |
| `pivot` | `[x, y]` du point fixe de la rotation et de l'échelle, en pixels du dessin (repère du `viewBox`) |

```json
"control": { "type": "switch", "label": "Pressed", "click": true,
             "move": [ { "group": "levier", "rotate": 15, "pivot": [7.3, 12.3] },
                       { "group": "bouton", "scaleY": 0.25, "pivot": [11.3, 12.3] } ] }
```

### `openDrain` — la sortie ne sait que tirer à la masse

Une sortie à **collecteur ouvert** (ou drain ouvert) ne pousse jamais vers le haut : sans résistance de rappel au plus — câblée sur la planche, ou le rappel interne du microcontrôleur (`INPUT_PULLUP`, `Pin.PULL_UP`) — elle reste muette. Le déclarer laisse Kablix vérifier le montage et prendre la main sur la sortie.

```json
"openDrain": { "out": "Out", "supplies": [["Vcc.e", "GND.e"], ["Vcc.r", "GND.r"]] }
```

| Champ | Rôle |
|-------|------|
| `out` | Nom de la patte de sortie |
| `supplies` | Paires `[V+, GND]` qui doivent **toutes** être alimentées |

Une barrière optique en a deux, une par barillet : l'émetteur non alimenté n'éclaire rien, même parfaitement rappelé. Kablix signale alors trois pannes sur le composant : pas alimenté, sortie soudée en direct au plus (court-circuit), aucun rappel.

### `pump` — une pompe et l'eau dans ses tuyaux

Sur un composant de type `motor`, `pump` remplace la rotation par un **débit** : nul jusqu'à `start`, il croît en ligne droite et devient maximal à la tension nominale (attribut `voltage`). La tension prise en compte est la moyenne aux bornes, PWM compris.

```json
"kind": "motor",
"pinRoles": { "1": "+", "2": "-" },
"attrs": { "voltage": "12", "current": "0.5" },
"pump": { "start": 5, "burn": 15, "pipes": [ { "d": "M110,88 L97,82.7", "width": 5 } ] }
```

| Champ | Rôle |
|-------|------|
| `start` | Tension (V) à laquelle la pompe ne démarre plus |
| `burn` | Tension (V) au-delà de laquelle elle explose |
| `pipes` | Tuyaux où l'eau circule : `d` = axe du tuyau, en pixels du dessin (repère du `viewBox`), tracé **dans le sens de l'écoulement** ; `width` = largeur du filet d'eau |

`pipes` ne contient que les tuyaux visibles du dessin. L'eau n'apparaît que lorsque la pompe débite, et défile d'autant plus vite que le débit est grand. Le courant (`current`, à la tension nominale) est réglable dans l'inspecteur.

### `lightStrip` — un ruban de LED en tout ou rien

Un ruban de LED à deux fils s'allume ou s'éteint d'un bloc. Il se décrit comme un moteur (`kind: "motor"`, broche de rôle `1` = **+**, `2` = **−**) auquel ce bloc donne ses seuils et ses couleurs. Il est polarisé : branché à l'envers, il reste éteint. Aucune diode de roue libre n'est demandée.

```json
"kind": "motor",
"pinRoles": { "1": "+", "2": "-" },
"attrs": { "voltage": "12", "length": "1" },
"lightStrip": { "on": 9, "burn": 15, "ampsPerMeter": 1, "colors": ["#ff1a1a", "#2040ff"] }
```

| Champ | Rôle |
|-------|------|
| `on` | Tension (V) sous laquelle le ruban reste éteint |
| `burn` | Tension (V) au-delà de laquelle il grille |
| `ampsPerMeter` | Courant (A) par mètre de ruban, à la tension nominale `voltage` |
| `colors` | Couleurs `#rrggbb` des LED allumées, distribuées en alternance |

Les LED sont les formes du dessin qui portent la classe `pixel`, dans l'ordre du SVG. La longueur (`length`, de 1 à 5 m) est réglable dans l'inspecteur ; elle change le courant, pas le dessin. En PWM, les LED sont allumées dès que le rapport cyclique n'est pas nul.

### `relayModule` — un relais monté sur sa carte

Un module relais porte sa bobine, son transistor de commande et sa diode de roue libre : il se commande comme une simple entrée logique. Alimenté entre `vcc` et `gnd`, il ferme son contact quand `sig` est à l'état haut (3,3 V ou 5 V), et l'ouvre sinon.

```json
"kind": "passive",
"relayModule": { "vcc": "VCC", "gnd": "GND", "sig": "SIG", "contact": ["1", "2"] }
```

| Champ | Rôle |
|-------|------|
| `vcc`, `gnd` | Noms des pattes d'alimentation |
| `sig` | Nom de la patte de commande ; en l'air, le contact reste ouvert |
| `contact` | Les deux pattes reliées quand le relais colle ; le courant y passe dans les deux sens |

### `limitSwitch` — un inverseur à levier (fin de course)

Un microrupteur à trois pattes : au repos, `com` est relié à `nc` ; levier appuyé, il est relié à `no`. Le contact conduit dans les deux sens, sans perte. L'état appuyé est celui du `control` de type `switch` du composant.

```json
"kind": "passive",
"limitSwitch": { "com": "COM", "no": "NO", "nc": "NC" }
```

| Champ | Rôle |
|-------|------|
| `com` | Patte commune |
| `nc` | Patte reliée à `com` au repos |
| `no` | Patte reliée à `com` quand le levier est appuyé |

### `experimental` — le composant est encore à l'essai

Un composant peut être publié avant d'être tout à fait au point : son dessin, ses pattes ou sa simulation peuvent encore bouger. Le manifeste le dit :

```json
"experimental": true
```

La carte du composant, dans le gestionnaire, porte alors la mention **Experimental** — pastille et cadre en pointillés — aussi bien avant qu'après l'installation. Le drapeau est reporté dans `index.json` par `build-components-index.mjs` : sans lui, la carte d'un composant pas encore téléchargé ne saurait rien en dire. Champ absent = composant établi.

Un composant qui devient stable perd simplement son drapeau : rien d'autre à changer, il suffit de reconstruire le paquet et l'index.

### `l10n` — les libellés traduits

Les champs de premier niveau (`label`, `description`, les `label` de `params` et de `control`) sont écrits dans la **langue de base** du paquet. Ils ne passent pas par le catalogue de traduction de Kablix, qui ne connaît que ses composants intégrés : un composant de bibliothèque emporte donc **ses** traductions dans son manifeste.

```json
"l10n": {
  "fr": {
    "label": "Projecteur DMX PAR 38",
    "description": "Projecteur à LED PAR 38 piloté en DMX512…",
    "params": { "address": "Adresse DMX (canaux : rouge, vert, bleu)" },
    "control": { "label": "Niveau", "unit": "lux" }
  }
}
```

- Une clé par langue, celle de VS Code (`vscode.env.language`). `fr-CA` cherche d'abord `fr-ca`, puis **`fr`** — jamais un retour surprise à l'anglais.
- La langue de base sert de repli **champ par champ** : une traduction partielle ne troue pas la fiche, un composant sans bloc `l10n` s'affiche tel qu'il est écrit.
- Les `params` se traduisent **par `name`**, pas par position : renommer un libellé ne déplace pas les traductions.
- La traduction touche l'affichage, jamais le fond : `name` d'une propriété, `expr` d'un contrôle et brochage restent identiques dans toutes les langues.
- **Réenregistrer** un composant (créateur, export) rend au manifeste sa langue de base et recopie le bloc `l10n` : la webview ne voit que du traduit, sans cette précaution le français serait gravé en langue de base et les autres langues perdues. Un libellé **retouché à la main**, lui, est gardé tel quel.

Le gestionnaire de composants lit ce bloc **depuis `index.json`** : la carte d'un composant pas encore installé est dessinée avant tout téléchargement. `scripts/build-kompix.mjs` reporte le bloc de `_sources.json` dans le manifeste, `scripts/build-components-index.mjs` le reporte du manifeste dans l'index.

### Fichiers optionnels

#### `thumbnail.webp`
Miniature 200×150 px (WebP).

#### `behavior.mjs`
Script de simulation embarqué pour l'animation du composant.

#### `help/<lang>.md` — la fiche d'aide

La documentation du composant, **une par langue** (`help/fr.md`, `help/en.md`) : c'est elle qu'ouvre le bouton *Aide du composant* du volet des propriétés. Un composant de bibliothèque n'a rien dans `docs/` — sa fiche voyage dans son paquet.

- Même Markdown que les fiches livrées avec Kablix : titre `#`, tableau des pattes, tableau des propriétés, utilisation. Le **titre** donne son nom à l'onglet du panneau d'aide.
- Les **illustrations** se posent à côté (`help/montage.webp`) et se citent en chemin relatif : `![Montage](montage.webp)`. Elles sont rendues en `data:` URI, rien n'est lu sur le disque.
- Un lien `[LED](led.md)` ouvre la fiche de l'autre composant, qu'elle vienne de Kablix ou d'un autre `.kompix` installé.
- Ce sont les **fichiers présents** qui font foi, pas la liste `help` du manifeste : une langue annoncée mais absente n'allume pas le bouton. La langue de VS Code est servie si elle est là, sinon la première disponible.

`scripts/build-kompix.mjs` prend ces fiches dans `kablix_components/help/<type>/<lang>.md` et ajoute d'office l'illustration `help/<type>.webp` (le dessin du composant en 600 × 450, rendu par Chrome — jamais une capture d'écran à la main).

## API Behavior (behavior.mjs)

Vrai **module ES** (il est chargé dans un `<script type="module">`), exportant une fonction obligatoire, `tick`, et deux facultatives :

```javascript
export function init(context) { }     // une fois, au branchement du composant
export function tick(context) { }     // à chaque image de la simulation
export function destroy(context) { }  // à l'arrêt de la simulation
```

Les trois sont appelées de façon **synchrone** : `tick` tourne à chaque image, une promesse renvoyée ne serait jamais attendue. Pas d'`async`.

Objet `context` expose :
- `pinInfo[]` : brochage
- `readPin(name)` → `0` | `1`, `writePin(name, 0 | 1)` : niveaux logiques, pas des tensions
- `active` : alimentation
- `controlValue`, `switchOn` : contrôles

## Modèle de confiance

**Locaux** (créateur, montre.mjs) : exécution directe, pas d'avertissement.

**Distants** (gestionnaire) : avertissement à première utilisation, confirmation mémorisée par hash SHA256.

## Intégration

1. Créateur → Enregistrer → `.kompix` dans `kablix_components/`
2. Montre.mjs → Intégrer → `.kompix` direct
3. Gestionnaire → Télécharger → `.kompix` depuis dépôt
4. Export → `.kompix` (save-as)

---

**Date** : 2026-08-21
