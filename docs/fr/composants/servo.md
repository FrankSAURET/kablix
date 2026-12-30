# Servomoteur

![Servomoteur](../../img/composants/servo.webp)

Servomoteur positionnel commandé par un signal PWM (angle 0–180°).

## Broches

| Broche | Rôle |
|--------|------|
| **PWM** | Signal de commande |
| **V+** | Alimentation (+) |
| **GND** | Masse |

## Propriétés

| Propriété | Rôle | Défaut |
|-----------|------|--------|
| `horn` | Type de palonnier (simple/double/croix) | single |
| `pulsemin` | Impulsion correspondant à 0° (µs), de 100 à 3000 | 500 |
| `pulsemax` | Impulsion correspondant à 180° (µs), de 100 à 3000 | 2500 |
| `speed` | Temps d'un tour complet (360°) à pleine vitesse (s), de 0 à 30 ; 0 = mouvement instantané | 2 |

## Utilisation

- PWM vers une broche, V+ au +5 V, GND à la masse.
- Bibliothèque `Servo` : `attach()` puis `write(angle)`.

---

*Fiche adaptée et traduite de la [documentation Wokwi](https://docs.wokwi.com/parts/wokwi-servo) — © Wokwi. Composants `@wokwi/elements` (licence MIT).*
