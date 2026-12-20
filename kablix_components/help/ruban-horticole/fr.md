# Ruban LED horticole

![Ruban LED horticole](ruban-horticole.webp)

Un ruban de LED **rouges et bleues** en 12 V, pour favoriser la croissance des plantes. Il se commande en **tout ou rien** : toutes les LED s'allument et s'éteignent ensemble. Ce n'est pas un ruban adressable, il n'a pas de fil de données.

Composant de bibliothèque : il s'installe par le gestionnaire de composants, il n'est pas dans la palette d'origine.

## Broches

| Broche | Rôle |
| --- | --- |
| **-** | Masse (fil noir) |
| **+** | Alimentation 12 V (fil rouge) |

## Propriétés

- **Longueur (m)** : de 1 à 5 m. Le ruban porte 60 LED par mètre et consomme 12 W par mètre, soit **1 A par mètre** sous 12 V. Le dessin ne change pas avec la longueur.

## En simulation

Simulation fonctionnelle à partir de la **build 371**.

| Tension aux bornes | Comportement |
| --- | --- |
| Moins de 9 V | Le ruban reste éteint |
| De 9 V à 15 V | Le ruban est allumé |
| Plus de 15 V | **Le ruban grille** |

- Branché à l'envers, il reste éteint.
- Si l'alimentation ne peut pas fournir le courant demandé, il reste éteint et Kablix affiche le courant demandé et le courant disponible.
- En PWM, le ruban s'affiche allumé dès que le rapport cyclique n'est pas nul : la simulation ne montre pas de luminosité intermédiaire.
- Un ruban grillé est remis à neuf en arrêtant puis en relançant la simulation.

## Utilisation

- **Une broche de microcontrôleur ne suffit pas** : il faut une alimentation externe de 12 V, commandée par un transistor ou un relais. Les masses de la carte et de l'alimentation sont reliées.
- Montage type : broche de la carte → grille d'un MOSFET « niveau logique » (IRL540N) ; source à la masse ; drain sur le **-** du ruban ; **+** du ruban au + de l'alimentation.
- Choisir l'alimentation d'après la longueur : 2 A au moins pour 2 m, 5 A pour 5 m.
- Aucune diode de roue libre n'est nécessaire : un ruban de LED n'est pas une bobine.
