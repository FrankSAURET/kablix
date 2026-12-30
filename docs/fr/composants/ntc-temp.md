# Capteur de température NTC

![Capteur de température NTC](../../img/composants/ntc-temp.webp)

Thermistance NTC : résistance fonction de la température. Sortie analogique.

## Broches

| Broche | Rôle |
|--------|------|
| **VCC** | Alimentation (+) |
| **OUT** | Sortie analogique |
| **GND** | Masse |

## En simulation

Un **curseur** sur le composant règle la température, de −55 à +125 °C (25 °C au départ). Le composant n'a aucune propriété à régler dans le panneau.

## Utilisation

- OUT vers une entrée analogique.
- Convertir la valeur ADC en °C selon l'équation de Steinhart-Hart.

---

*Fiche adaptée et traduite de la [documentation Wokwi](https://docs.wokwi.com/parts/wokwi-ntc-temperature-sensor) — © Wokwi. Composants `@wokwi/elements` (licence MIT).*
