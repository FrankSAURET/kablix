# LED

![LED](../../img/composants/led.webp)

Diode électroluminescente 5 mm. S'allume quand l'anode est au + et la cathode à la masse, via une résistance de limitation.

## Broches

| Broche | Rôle |
|--------|------|
| **A** | Anode (+) |
| **C** | Cathode (–), vers la masse |

## Propriétés

| Propriété | Rôle | Défaut |
|-----------|------|--------|
| `color` | Couleur du boîtier | red |
| `lightColor` | Couleur de la lumière | selon color |

## Utilisation

- **Toujours** une résistance en série (220 Ω–1 kΩ).
- Anode au + (broche de sortie), cathode à la masse.
- Luminosité variable : piloter l'anode en **PWM** (`analogWrite`), ou régler le courant avec un potentiomètre en série.
- En simulation, la LED est éteinte sous 1 mA, brille pleinement à partir de 10 mA et grille au-delà de 35 mA. Exemple sous 5 V (LED rouge) : 10 kΩ l'éteint, 1 kΩ donne une lueur moyenne, 220 Ω la pleine luminosité.

---

*Fiche adaptée et traduite de la [documentation Wokwi](https://docs.wokwi.com/parts/wokwi-led) — © Wokwi. Composants `@wokwi/elements` (licence MIT).*
