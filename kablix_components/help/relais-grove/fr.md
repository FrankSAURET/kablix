# Relais Grove

![Relais Grove](relais-grove.webp)

Un relais monté sur une carte Grove. Un état haut sur **SIG** ferme le contact entre les bornes **1** et **2** : c'est un interrupteur commandé par le microcontrôleur.

Composant de bibliothèque : il s'installe par le gestionnaire de composants, il n'est pas dans la palette d'origine.

## Broches

| Broche | Rôle |
| --- | --- |
| **GND** | Masse |
| **VCC** | Alimentation, 3,3 V ou 5 V |
| **NC** | Non connectée |
| **SIG** | Commande |
| **1**, **2** | Contact, sur le bornier à vis |

## En simulation

Simulation fonctionnelle à partir de la **build 361**.

| VCC et GND | SIG | Contact entre 1 et 2 |
| --- | --- | --- |
| Branchés | État haut (3,3 V ou 5 V) | **Fermé** |
| Branchés | État bas, ou en l'air | Ouvert |
| L'un des deux manque | Peu importe | Ouvert |

- Le contact conduit dans les deux sens : les bornes **1** et **2** sont interchangeables.
- Une commande en PWM n'a pas de sens sur un relais : le contact suit la valeur moyenne du signal, fermé à partir de 50 %.

## Utilisation

- **SIG** se branche directement sur une broche du microcontrôleur : le transistor de commande et la diode de roue libre sont sur la carte. C'est la différence avec un relais nu.
- Le contact est isolé de la commande : la charge peut avoir sa propre alimentation, dont la masse n'a pas à être reliée à celle de la carte.
- Placer le contact en série avec la charge, entre le **+** de son alimentation et la charge.
