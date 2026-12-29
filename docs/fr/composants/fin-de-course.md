# Fin de course

![Fin de course](../../img/composants/fin-de-course.webp)

**Composant Béta** : dessin sommaire, en attente de validation.

Micro-rupteur à levier et galet : une pièce qui appuie sur le levier ferme ou ouvre le contact. On le place en bout de course d'un mécanisme (chariot, bras, porte) pour savoir qu'il est arrivé.

## Broches

| Broche | Rôle |
|--------|------|
| **1** | Contact (côté 1) |
| **2** | Contact (côté 2) |

Les deux pattes sont équivalentes : le contact n'est pas polarisé.

## Propriétés

| Propriété | Valeurs | Effet |
|-----------|---------|-------|
| **Contact** | **NO** (normalement ouvert) | Le contact conduit quand le levier est actionné. |
| | **NF** (normalement fermé) | Le contact conduit au repos et s'ouvre quand le levier est actionné. |

Le boîtier affiche le contact choisi (NO ou NF).

## Utilisation

Câblage le plus courant, comme un bouton-poussoir : patte 1 vers une entrée numérique avec rappel au plus (`INPUT_PULLUP` sur Arduino, `Pin.PULL_UP` sur Pico), patte 2 vers la masse.

- Contact **NO** : repos = 1, actionné = 0.
- Contact **NF** : repos = 0, actionné = 1. Un fil coupé se lit comme « actionné » : c'est le montage de sécurité habituel.

## En simulation : la souris actionne le levier

- **Maintenez le clic** sur le fin de course → le levier s'abaisse (galet jaune) : il est actionné. **Relâchez** → il revient au repos.
- **Ctrl+clic** → levier **maintenu** actionné. Un clic simple le relâche.

## Dans la vue 3D

Dans un montage 3D, une pièce nommée `fdc:S1` représente le fin de course `S1` du schéma. Pendant la simulation, vue 3D ouverte ou fermée, une autre pièce qui pousse son galet enfonce le levier peu à peu ; le contact bascule en cours de course (environ 1 mm au galet). Elle s'écarte, le levier revient et le contact est relâché. Voir la [fiche de la vue 3D](../3D-view.md).

## Exemples

- `testkablix/Arduino/fin-de-course-uno/` : contact NO, à la souris.
- `testkablix/fin-de-course-pico.py` : contact NF, à la souris.
- `docs/exemples/mecanique/fin-de-course-3d/` : contact NO, actionné par une came montée sur un servo, vue 3D ouverte ou fermée.
