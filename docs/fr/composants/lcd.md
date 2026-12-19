# LCD Texte

![LCD Texte](../../img/composants/lcd.webp)

Afficheur LCD à caractères (HD44780). 16×2 ou 20×4, en I²C (4 fils) ou parallèle. Existe aussi en Grove LCD RGB 16×2 (Béta), dont le programme choisit la couleur de fond.

## Broches

| Broche | Rôle |
|--------|------|
| **GND / VCC** | Alimentation (I²C et Grove) |
| **SDA / SCL** | Bus I²C (I²C et Grove) |
| **RS, RW, E, D0–D7** | Bus parallèle (mode parallèle) |
| **V0** | Contraste |
| **A / K** | Rétroéclairage |

## Propriétés

| Propriété | Rôle | Défaut |
|-----------|------|--------|
| `pins` | Interface (I²C / Grove LCD RGB / parallèle) | i2c |
| `lcdSize` | Taille (16×2 / 20×4), sauf Grove LCD RGB | 16x2 |
| `address` | Adresse I²C du texte, en hexadécimal | 0x27 (0x3E en Grove) |
| `rgbAddress` | Adresse I²C de la couleur (Grove LCD RGB) | 0x62 |

## Utilisation

- I²C : seulement 4 fils (GND, VCC, SDA, SCL) + adresse : 0x27 le plus souvent, 0x3F sur d'autres modules.
- L'adresse réglée dans l'inspecteur doit être celle du programme, sinon l'écran reste vide. Elle se tape avec ou sans `0x`, de 0x08 à 0x7F.
- Le texte n'est simulé qu'en **I²C** et en **Grove** ; en parallèle l'afficheur est visuel.

## Grove LCD RGB (Béta)

![Grove LCD RGB](../../img/composants/lcd-grove-rgb.webp)

- Deux puces sur le même bus : le texte à **0x3E**, la couleur du fond à **0x62**. Sur les cartes v5, la couleur est à **0x30** : changer l'adresse dans l'inspecteur.
- Arduino : bibliothèque `rgb_lcd` (*Grove - LCD RGB Backlight*). `lcd.begin(16, 2)`, `lcd.setRGB(r, v, b)`, `lcd.blinkLED()`.
- La bibliothèque `LiquidCrystal_I2C` ne convient pas à cet écran, et `rgb_lcd` ne convient pas aux LCD I²C ordinaires : changer l'adresse ne suffit pas.

---

*Fiche adaptée et traduite de la [documentation Wokwi](https://docs.wokwi.com/parts/wokwi-lcd1602) — © Wokwi. Composants `@wokwi/elements` (licence MIT).*
