# Pompe à eau

![Pompe à eau](pompe.webp)

Une petite pompe à eau à moteur 12 V. Elle aspire par le tuyau **IN** (à droite) et refoule par le tuyau **OUT** (à gauche). Plus la tension est élevée, plus le débit est grand ; il se règle aussi en **PWM**.

Composant de bibliothèque : il s'installe par le gestionnaire de composants, il n'est pas dans la palette d'origine.

## Broches

| Broche | Rôle |
| --- | --- |
| **+** | Alimentation (fil rouge) |
| **-** | Masse (fil noir) |

## Propriétés

- **Courant consommé (A)** : courant appelé sous 12 V, 0,5 A par défaut.

## En simulation

Simulation fonctionnelle à partir de la **build 361**.

Pendant la simulation, l'eau circule dans les deux tuyaux, de **IN** vers **OUT**. Elle défile d'autant plus vite que le débit est grand.

| Tension aux bornes | Comportement |
| --- | --- |
| 5 V ou moins | La pompe ne démarre pas, l'eau ne circule pas |
| Entre 5 V et 12 V | Le débit croît avec la tension (50 % à 8,5 V) |
| De 12 V à 15 V | Débit maximal |
| Plus de 15 V | **La pompe explose** |

- En PWM, c'est la **tension moyenne** qui compte : sous 12 V, un rapport cyclique de 42 % ne donne que 5 V et la pompe s'arrête.
- Une pompe qui a explosé est remise à neuf en arrêtant puis en relançant la simulation.
- Le sens d'écoulement ne change pas si les deux fils sont inversés.

## Utilisation

- **Une broche de microcontrôleur ne suffit pas** : il faut une alimentation externe de 12 V, commandée par un transistor. Les masses de la carte et de l'alimentation sont reliées.
- Montage type : broche PWM → grille d'un MOSFET « niveau logique » (IRL540N) ; source à la masse ; drain sur le **-** de la pompe ; **+** de la pompe au + de l'alimentation.
- Avec un transistor bipolaire, une **diode de roue libre** est obligatoire entre les deux fils de la pompe, **cathode vers le +** : sans elle, le transistor est détruit à la coupure. Un MOSFET dont le schéma interne porte sa diode de structure en dispense.
