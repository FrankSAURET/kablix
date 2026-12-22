# Fin de course

![Fin de course](fin-de-course.webp)

Un microrupteur à levier. Au repos, le contact relie **COM** à **NC** ; quand le levier est appuyé, il relie **COM** à **NO**. Il sert à détecter qu'une pièce mobile est arrivée en bout de course.

Composant de bibliothèque : il s'installe par le gestionnaire de composants, il n'est pas dans la palette d'origine.

## Broches

| Broche | Rôle |
| --- | --- |
| **COM** | Commun |
| **NC** | Normalement fermé : relié à COM au repos |
| **NO** | Normalement ouvert : relié à COM quand le levier est appuyé |

## En simulation

Simulation fonctionnelle à partir de la **build 380**.

| Levier | COM – NC | COM – NO |
| --- | --- | --- |
| Au repos | **Fermé** | Ouvert |
| Appuyé | Ouvert | **Fermé** |

- Il s'actionne comme un bouton poussoir : **bouton de la souris enfoncé** sur le dessin, le levier est appuyé ; **relâché**, il se relève.
- **Ctrl+clic** (Cmd+clic sur Mac) maintient le levier appuyé ; un clic simple le relâche.
- Appuyé, le levier gris descend et le bouton rouge s'enfonce.
- Le contact conduit dans les deux sens et sans perte : c'est un interrupteur parfait.

## Utilisation

- Pour lire le fin de course sur une broche : **COM** à la masse, **NO** sur une entrée avec `INPUT_PULLUP` (Arduino) ou `Pin.PULL_UP` (Pico). L'entrée lit 0 quand le levier est appuyé.
- Câbler sur **NC** plutôt que **NO** rend la détection sûre : un fil coupé se lit comme une fin de course atteinte, et la machine s'arrête.
