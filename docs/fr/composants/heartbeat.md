# Capteur de pouls

![Capteur de pouls](../../img/composants/heartbeat.webp)

Capteur optique de fréquence cardiaque. Sortie analogique (pulsation).

## Broches

| Broche | Rôle |
|--------|------|
| **VCC** | Alimentation (+) |
| **OUT** | Sortie analogique |
| **GND** | Masse |

## En simulation

Un **curseur** sur le composant règle le pouls, de 0 à 200 battements par minute (72 au départ). Le composant n'a aucune propriété à régler dans le panneau.

## Utilisation

- OUT vers une entrée analogique.
- Filtrer le signal pour extraire les battements.

---

*Fiche adaptée et traduite de la [documentation Wokwi](https://docs.wokwi.com/parts/wokwi-heart-beat-sensor) — © Wokwi. Composants `@wokwi/elements` (licence MIT).*
