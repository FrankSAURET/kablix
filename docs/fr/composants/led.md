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
| `legLength` | Longueur des pattes dans la vue 3D, de 2 à 27 mm (section « Aspect en 3D ») | 27 |

## Utilisation

- **Toujours** une résistance en série (220 Ω–1 kΩ).
- Anode au + (broche de sortie), cathode à la masse.
- Luminosité variable : piloter l'anode en **PWM** (`analogWrite`).

---

*Fiche adaptée et traduite de la [documentation Wokwi](https://docs.wokwi.com/parts/wokwi-led) — © Wokwi. Composants `@wokwi/elements` (licence MIT).*
