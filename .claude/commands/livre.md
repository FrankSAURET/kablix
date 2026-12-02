---
description: Livre le lot courant — todo.md, bump version, build, commit, push
argument-hint: [résumé du lot]
---
Livre le lot courant, dans cet ordre, sans t'arrêter entre les étapes :

1. `npm run typecheck` — corriger TOUTES les erreurs d'un coup avant de continuer.
2. Bump le `buildNumber` dans `package.json` (numéro interne, 4e segment, +1 à chaque lot). **Ne PAS toucher à `version`** : elle porte la version DÉJÀ publiée et ne bouge qu'au moment même d'une publication (elle passe alors au calver du mois du jour — prochaine publication : voir l'état des versions dans CLAUDE.md). Publier ne fait PAS partie de /livre : voir « Publication » dans CLAUDE.md (étiquette + approbation, aucun PAT).
3. Mettre à jour `todo.md` : section `# vX` de la nouvelle version EN HAUT du journal (numéro AU-DESSUS de ses items), items numérotés préfixés ✅/⏳/ℹ️ ; retirer de la liste « à faire » ce qui est traité. Résumé du lot : $ARGUMENTS
4. `npm run build` puis `node scripts/vider-reliquats.mjs` (retire de la bibliothèque installée les pièces de test en version 1.2.3 ou `test-*` ; rien si le dossier est absent)
5. `git add <fichiers du lot, nommés>` (jamais `-A` : des fichiers de Frank peuvent traîner) puis `git commit -m "vX : <résumé du lot>"` (+ signature Claude).
6. `git push`
7. Lot avec du code : `npm run package` puis `code --install-extension kablix-<version>.<buildNumber>.vsix --force`, et rappeler de recharger la fenêtre. Lot sans code : pas de `.vsix`.

Fin : tableau Action | Résultat | Annulation.
