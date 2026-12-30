# Matrice NeoPixel

![Matrice NeoPixel](../../img/composants/neopixel-matrix.webp)

Matrice de LED RGB adressables (WS2812), pilotée par une seule broche de données.

## Broches

| Broche | Rôle |
|--------|------|
| **VCC** | Alimentation (+) |
| **GND** | Masse |
| **DIN** | Données entrantes |
| **DOUT** | Données sortantes |

## Taille

La matrice compte **8 lignes de 8 LED**, soit 64 LED. Cette taille est fixe : elle ne se règle pas dans le panneau.

## Utilisation

- DIN vers une broche numérique.
- Indexation des pixels en serpentin selon le câblage.

---

*Fiche adaptée et traduite de la [documentation Wokwi](https://docs.wokwi.com/parts/wokwi-neopixel-matrix) — © Wokwi. Composants `@wokwi/elements` (licence MIT).*
