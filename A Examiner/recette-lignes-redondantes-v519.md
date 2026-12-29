# Lignes de recette retirées car redondantes (v2026.11.5.519)

Copie mot pour mot, constats de Frank compris. Demande : « Dans ce qui n'est pas encvore traité dans la recette retire ce qui est redondant ». Les chemins des liens partent de la racine du dépôt.

## B1

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| B1.9 | Ouvrir [`kompix_editor\components\meca\hall.kompix`](../Kablix/kompix_editor/components/meca/hall.kompix), tourner la vue, cocher Axes. | Vrai boîtier TO-92 noir marqué A3144, trois pattes, axe `patte-1`. | ⬜ refait (v2026.10.0.161) : à refaire en K42.6 et K42.7 |

## B2

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| B2.10 | Ouvrir [`kompix_editor\components\dht22.kompix`](../Kablix/kompix_editor/components/dht22.kompix), [`kompix_editor\components\dht11.kompix`](../Kablix/kompix_editor/components/dht11.kompix) (gestes en tête de B2). | Boîtier blanc à fentes ouvertes / bleu, 4 broches. | ⬜ dht11 ok ; dht22 refait (v2026.10.0.157) : à refaire en K38.1 et K38.2 |
| B2.11 | Ouvrir [`kompix_editor\components\pir.kompix`](../Kablix/kompix_editor/components/pir.kompix) (gestes en tête de B2). | Vrai dôme de Fresnel à facettes, carte bleue. | ⬜ refait avec un vrai dôme (v2026.10.0.157) : à refaire en K38.3 et K38.4 |
| B2.12 | Ouvrir [`kompix_editor\components\flame.kompix`](../Kablix/kompix_editor/components/flame.kompix), [`kompix_editor\components\gas-sensor.kompix`](../Kablix/kompix_editor/components/gas-sensor.kompix), [`kompix_editor\components\sound.kompix`](../Kablix/kompix_editor/components/sound.kompix), [`kompix_editor\components\photoresistor.kompix`](../Kablix/kompix_editor/components/photoresistor.kompix) (gestes en tête de B2). | `sensitivity` 0-100, défaut 50. | ⬜ refaits (v2026.10.0.158) : à refaire en K39.1 à K39.7 |
| B2.13 | Ouvrir [`kompix_editor\components\ntc-temp.kompix`](../Kablix/kompix_editor/components/ntc-temp.kompix), [`kompix_editor\components\heartbeat.kompix`](../Kablix/kompix_editor/components/heartbeat.kompix), [`kompix_editor\components\tilt.kompix`](../Kablix/kompix_editor/components/tilt.kompix) (gestes en tête de B2). | Aucune propriété. | ⬜ refaits (v2026.10.0.159) : à refaire en K40.1 à K40.7 |
| B2.14 | Ouvrir [`kompix_editor\components\relais.kompix`](../Kablix/kompix_editor/components/relais.kompix) (gestes en tête de B2). | `voltage` 3/5/6/9/12/24 V inscrite sur le dessin 2D et sur le volume. | ⬜ refait (v2026.10.0.160) : à refaire en K41.1 à K41.3 |
| B2.15 | Ouvrir [`kompix_editor\components\pca9685.kompix`](../Kablix/kompix_editor/components/pca9685.kompix) (gestes en tête de B2). | Cases `ad0`…`ad5` (cochées par défaut = 0x7F), 54 pattes ; volume de la vraie carte. | ⬜ refait (v2026.10.0.161) : à refaire en K42.1 à K42.5 |
| B2.16 | Question : cotes et simplifications des composants 3D. | Cotes et simplifications à valider : points 58-163 du `todo.md` de Kompix Editor. | ⬜ tous refaits. À juger en K37 à K46 : ouvrir le composant, le comparer à sa photo, dire ce qui cloche — ton constat : Pour les composants, tu refais tous ceux marqués à refaire. Ils doivent être réaliste. Pour les cvomposants hybride (carte avec plusieurs composants) tu fais un lot de composants réutilisable que tu assemble ensuite. Ils doivent ressembler à leur photos. <br>→ noté (28/12), todo P28.2 à P28.10. |

## B7

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| B7.6 | Juger l'allure des trois cartes. | À retoucher par toi (blocs USB, jack, puces, connecteurs). | ⬜ Uno et Mega refaites en v2026.10.0.162 (Kompix Editor) : à juger en K43. Pico et Nano refaites en v2026.10.0.163 (Kompix Editor) : à juger en K44 — ton constat : a refaire en réaliste |

## K16

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Contraindre face sur face. | Dès la seconde face choisie, la pièce mobile se montre posée, avant « Appliquer ».<br>Le titre du document ne passe pas à « modifié ». | ⬜ |
| 2 | Pendant l'aperçu. | Changer le type, saisir un décalage (3), appuyer sur F : la pièce suit à chaque fois. | ⬜ |
| 3 | Échap (ou « Annuler »). | La pièce revient à sa pose d'origine, rien dans l'historique.<br>Refaire, puis « Appliquer » : pose gardée, un seul Ctrl+Z la défait. | ⬜ |
