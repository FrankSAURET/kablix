# Écran OLED (SSD1306)

![Écran OLED (SSD1306)](../../img/composants/oled-ssd1306.webp)

Petit écran OLED monochrome 128×64, en I²C (2 fils de données) ou en SPI (4 fils). Idéal pour textes et graphiques.

## Broches

Le nom de quatre broches dépend de l'interface choisie ; le dessin et leur place ne changent pas.

En **I²C** :

| Broche | Rôle |
|--------|------|
| **SDA** | Données I²C |
| **SCL** | Horloge I²C |
| **SA0** | Choix de l'adresse |
| **RST** | Remise à zéro |
| **CS** | Sélection de la puce |
| **VDD** | Alimentation 3,3 V |
| **VIN** | Alimentation (+) |
| **GND** | Masse |

En **SPI** :

| Broche | Rôle |
|--------|------|
| **DATA** | Données SPI (MOSI) |
| **CLK** | Horloge SPI (SCK) |
| **DC** | Donnée ou commande |
| **RST** | Remise à zéro |
| **CS** | Sélection de la puce |
| **3V3** | Alimentation 3,3 V |
| **VIN** | Alimentation (+) |
| **GND** | Masse |

## Propriétés

| Propriété | Rôle | Défaut |
|-----------|------|--------|
| `pins` | Interface : I²C (SDA/SCL) ou SPI (4 fils) | i2c |

## Utilisation

- I²C : quatre fils suffisent (VIN, GND, SDA, SCL). En simulation, l'adresse est toujours `0x3C`, quel que soit le câblage de SA0.
- SPI : CLK et DATA sur le bus, plus DC et CS sur deux broches numériques.
- Choisir l'interface **avant** de câbler : elle change le nom des broches.
- Bibliothèques Adafruit_SSD1306 / U8g2.
- En simulation, l'écran affiche ce que le programme dessine.

---

*Fiche adaptée et traduite de la [documentation Wokwi](https://docs.wokwi.com/parts/wokwi-ssd1306) — © Wokwi. Composants `@wokwi/elements` (licence MIT).*
