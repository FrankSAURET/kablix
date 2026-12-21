# Capteur d'humidité du sol Grove

![Capteur d'humidité du sol Grove](grove-soil-moisture.webp)

Deux dents que l'on plante dans la terre d'un pot, et une prise Grove en tête. La terre sèche laisse mal passer le courant, la terre mouillée le laisse bien passer : le capteur mesure ce passage et le rend sur un seul fil, sous forme de tension. C'est le capteur des arrosages automatiques.

Il fonctionne comme le **capteur d'humidité du sol** à trois fils : seule la prise change.

Composant de bibliothèque : il s'installe par le gestionnaire de composants, il n'est pas dans la palette d'origine.

## Broches

C'est une prise Grove à quatre fils :

| Broche | Rôle |
|--------|------|
| **SIG** (jaune) | Sortie, à relier à une **entrée analogique** (A0, GP26…) |
| **NC** | Rien du tout — ce fil ne sert pas |
| **VCC** (rouge) | Alimentation, 5 V sur une Arduino, 3,3 V sur une Pico |
| **GND** (noir) | Masse |

La sortie n'est pas un tout-ou-rien : c'est une tension qui monte doucement. Elle doit donc aller sur une entrée capable de mesurer, pas sur une simple broche numérique.

## Ce que vaut la sortie

| Terre | Passage du courant | Tension sur **SIG** |
|-------|--------------------|---------------------|
| Sèche | mauvais | proche de **0 V** |
| Humide | moyen | à mi-chemin |
| Trempée | bon | **93 %** de la tension d'alimentation |

La sortie ne monte jamais jusqu'à la tension d'alimentation : dans l'eau, elle plafonne à 93 % de celle-ci.

| Programme | Sec (0 %) | Trempé (100 %) |
|-----------|-----------|----------------|
| `analogRead(A0)`, Arduino (CAN 10 bits) | **0** | **950** |
| `analogRead()` en 12 bits | **0** | **3803** |
| `ADC.read_u16()`, Pico | **0** | **60862** |

Un seuil suffit pour décider d'arroser :

```c
if (analogRead(A0) < 350) { /* trop sec : on arrose */ }
```

## Simulation

En simulation, le composant affiche un curseur **Humidité du sol**, gradué de **0 à 100 %**. Tirez-le : la tension de la broche `SIG` suit tout de suite, en ligne droite — 0 % donne 0 V, 100 % donne 93 % de la tension de la carte (4,64 V sur une Arduino, 3,06 V sur une Pico), soit **950** sur un CAN 10 bits et la même proportion sur les autres résolutions. Le programme lit le changement au tour suivant.

L'humidité du sol fait partie des **grandeurs physiques** partagées : réglée sur un capteur, elle vaut pour tous les humidimètres du projet.

Le vrai capteur, lui, ne descend jamais tout à fait à zéro, et chaque exemplaire a sa plage. Sur un vrai montage, on relève donc les deux valeurs extrêmes (dents à l'air libre, dents dans un verre d'eau) avant de choisir son seuil.

## Attention

- Ne laissez pas les dents **branchées en permanence** dans la terre : le courant qui les traverse les ronge (elles s'oxydent). Sur un vrai montage, on alimente le capteur juste le temps de la mesure.
- La terre n'est pas une mesure fiable de l'arrosage à elle seule : deux terres différentes ne conduisent pas pareil à humidité égale.

---

*Dessin et fiche : Frank Sauret. Référence : [Seeed Studio Grove - Moisture Sensor](https://wiki.seeedstudio.com/Grove-Moisture_Sensor/).*
