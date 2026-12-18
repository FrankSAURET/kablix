# Réception des rapports « Signaler un problème »

Le script [Code.gs](Code.gs) reçoit les rapports postés par Kablix et par l'extension sœur Arduino VsCode IDE (même URL), et les renvoie par mail, zip en pièce jointe, au compte Google qui l'a déployé. Aucune adresse n'apparaît dans les extensions.

## Données reçues

L'extension poste un JSON `{ produit, version, reference, resume, zip }` :

- `produit` : nom de l'extension qui envoie (`"Arduino VsCode IDE"`). Nettoyé (lettres, chiffres, espaces, tirets, points ; 40 caractères au plus). **Absent = `Kablix`**, pour que les versions de Kablix déjà publiées, qui ne l'envoient pas, continuent de marcher. Il sert au sujet (`[<produit> <version>] <resume>`), au nom de la pièce jointe (`rapport-<produit en minuscules, espaces en tirets>-<version>-<reference>.zip`), au corps du mail et au nom d'expéditeur.
- `version` : version de l'extension (chiffres et points).
- `reference` : identifiant hexadécimal du rapport (16 caractères au plus).
- `resume` : une ligne de description (80 caractères au plus).
- `zip` : le rapport, en base64. Refusé s'il ne contient pas `rapport.txt` à la racine, ou s'il contient un fichier exécutable ou une archive.

## Mise en place (une fois)

1. Ouvrir https://script.google.com avec le compte qui doit recevoir les rapports, puis « Nouveau projet ». Le nommer « Kablix — rapports ».
2. Remplacer le contenu de `Code.gs` par celui de ce dossier, puis enregistrer.
3. « Déployer » → « Nouveau déploiement » → type « Application Web ». Exécuter en tant que : **moi**. Qui a accès : **tout le monde**. Valider, puis accepter les autorisations demandées (envoi de mail en votre nom).
4. Copier l'URL de l'application Web (`https://script.google.com/macros/s/…/exec`). Ouverte dans un navigateur, elle doit afficher « Kablix : prêt ».
5. Coller cette URL dans la constante `URL_RAPPORT` de [src/signaler.ts](../../src/signaler.ts), puis reconstruire l'extension.

## Mise à jour du script

Il faut **garder la même URL** : elle est écrite dans les deux extensions publiées (Kablix et Arduino VsCode IDE), une nouvelle URL les casserait toutes les deux. Donc jamais « Nouveau déploiement » pour une mise à jour.

1. Ouvrir https://script.google.com avec le compte propriétaire, puis le projet « Kablix — rapports ».
2. Remplacer tout le contenu de `Code.gs` par celui de ce dossier, puis enregistrer (Ctrl+S).
3. « Déployer » → « Gérer les déploiements ».
4. Sélectionner le déploiement « Application Web » existant, puis le crayon (Modifier).
5. Version : **« Nouvelle version »**. Ne rien changer d'autre (exécuter en tant que : moi ; accès : tout le monde).
6. « Déployer ». L'URL affichée doit être identique à l'ancienne.
7. Vérifier : envoyer un rapport depuis chaque extension (Kablix, puis Arduino VsCode IDE) et contrôler le sujet du mail reçu (`[Kablix …]`, `[Arduino VsCode IDE …]`).

## Limites

Gmail gratuit : 100 mails par jour envoyés par un script, pièce jointe de 25 Mo au plus. Le script refuse au-delà de 18 Mo de zip et de 30 rapports par heure.
