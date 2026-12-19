# Écran OLED (SSD1306)

![Écran OLED (SSD1306)](../../img/composants/oled-ssd1306.webp)

Petit écran OLED monochrome 128×64, en I²C ou en SPI. Idéal pour textes et graphiques.

## Broches

| Broche | Rôle |
|--------|------|
| **VIN** | Alimentation (+) |
| **GND** | Masse |
| **SDA / SCL** | Bus I²C (mode I²C) |
| **CLK** | Horloge SPI (SCK) |
| **DATA** | Données SPI (MOSI) |
| **DC** | Data/Command |
| **CS** | Sélection puce |
| **RST** | Reset |

## Propriétés

| Propriété | Rôle | Défaut |
|-----------|------|--------|
| `pins` | Interface (I²C / SPI) | i2c |
| `address` | Adresse I²C, en hexadécimal (mode I²C) | 0x3C |

## Utilisation

- I²C : l'adresse réglée dans l'inspecteur doit être celle du programme (0x3C le plus souvent, parfois 0x3D).
- SPI : bus SPI + DC + CS. Bibliothèques Adafruit_SSD1306 / U8g2.
- Adresse mémoire écran décodée et dessinée en simulation.

---

*Fiche adaptée et traduite de la [documentation Wokwi](https://docs.wokwi.com/parts/wokwi-ssd1306) — © Wokwi. Composants `@wokwi/elements` (licence MIT).*
