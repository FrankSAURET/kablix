# Recette de test — piste mécatronique (Kablix + Kompix Editor)

**Légende de la recette** (colonne Résultat ; tout ce qui est ici est livré, sauf mention contraire) :

| Symbole | À taper | Sens |
| --- | --- | --- |
| ⬜ | `NN` | Fait par Claude, à tester par Frank |
| ✅ | `ok` | Testé par Frank, conforme |
| ❌ | `nok` | Testé par Frank, défaut : écrire ce qu'on voit |
| ❓ | `??` | Frank n'a pas compris quoi faire ou quoi valider |

Recette à dérouler à la main, pas à pas. Elle couvre ce que la piste mécatronique a ajouté :

- dans Kablix : branche `mecatronique`, lots v328 à v355 ;
- dans Kompix Editor : lots `v2026.10.0.14` à `v2026.10.0.41`.

Rédigée le 28/11/2026 (v2026.11.5.384), à partir du `todo.md` des deux projets, des fiches d'aide et des textes de l'interface. Rien n'avait alors été essayé dans la vraie fenêtre (aucun essai F5).

Mode d'emploi : chaque ligne a une case **Résultat** à remplir (✅ conforme, ❌ + ce qu'on voit, ❓ pas compris ce qu'il faut valider). Une ligne ❌ ou ❓ suffit : je reprends la liste au lot suivant.

Chemins : chacun part de la racine de son dépôt, nommée en tête du chemin. `Kablix-mecatronique` = [`C:\- VS Code\Extensions\Kablix-mecatronique`](./) (Kablix, branche `mecatronique`) ; `kompix_editor` = [`C:\- VS Code\Extensions\Kablix\kompix_editor`](../Kablix/kompix_editor/) (Kompix Editor). Une commande (`npm …`, `node …`) se lance depuis le dossier indiqué à côté d'elle.

Fichiers à ouvrir : chaque chemin est un lien direct. Dans la page :

- **Violet, flèche ↗** : un clic ouvre le fichier dans VS Code (projets `.projix` et volumes `.kompix` compris), ou l'image dans un onglet du navigateur.
- **Bleu-vert, signe ⧉** : c'est un dossier ; un clic copie son chemin, à coller dans la barre d'adresse de l'explorateur.
- **Sans lien** : le fichier n'existe pas (encore), par exemple un export à créer.

Dans le `.md` ouvert dans VS Code : Ctrl+clic.

<!-- page-recette: 538 -->

**Saisie confortable (depuis le 22/12/2026) : ouvrir [`Kablix-mecatronique\Recette mécatronique.html`](Recette%20m%C3%A9catronique.html)** dans Chrome ou Edge (double-clic, ou raccourci du navigateur).

- **Première fois** : « Ouvrir », choisir ce fichier, puis « Autoriser à chaque visite » si le navigateur le propose. Ensuite, la recette se rouvre toute seule.
- **« ↻ Recharger »** passe au rouge quand j'ai modifié ce fichier : un clic mélange mes changements et tes saisies non enregistrées. Même case changée des deux côtés : une ligne `X.n` apparaît tout en haut, à régler par toi.
- **Titres** : chacun se replie par sa flèche. Les sections finies arrivent repliées, celles qui ont encore du ⬜, ❌ ou ❓ dépliées.
- **Chaque ligne** : trois boutons (✅ ok, ❌ nok, ❓ ??), une liste de priorité (1 la plus forte, 10 la plus faible, 5 par défaut), un bouton **G** (gras, ou Ctrl+B) et une zone de texte libre.
- **Images** : `Ctrl+V` dans une zone de texte. Au premier collage, choisir le dossier qui contient ce fichier (une seule fois). L'image va dans le dossier `recette-images`, son lien dans la case. Double-clic sur la vignette : image en grand.
- **Enregistrement** : au clic sur un bouton ou une priorité, et en quittant la zone de texte (ou `Ctrl+S`), jamais pendant la frappe.
- **Ce qui est écrit** : seulement la case Résultat des lignes touchées, retrouvées par section et numéro dans le fichier relu sur le disque. Une modification faite en même temps dans VS Code n'est pas écrasée.
- **Firefox** : « Enregistrer » télécharge le fichier, à remettre à sa place.

La page écrit directement ✅, ❌, ❓ ou ⬜ ici. Saisie à la main (toujours possible) : taper `ok` (✅), `nok` (❌), `??` (❓) ou `NN` (⬜) ; Claude les remplace par les symboles à la lecture. Priorité : `P1` à `P10` juste après le statut (`❌ P2 le servo tourne`), rien pour 5 ; je traite tes ❌ et ❓ par priorité, la plus forte d'abord.

Tu réponds **uniquement ici**, plus dans le `todo.md` : un essai, une question ou une validation est toujours une ligne de tableau (Faire, Attendu, Résultat). Une question à trancher se reconnaît à « Question : » dans Faire ; ta réponse va dans Résultat.

Sections traitées : une section dont toutes les lignes sont ✅ est entourée de marqueurs de région. `Ctrl+K` puis `Ctrl+8` replie les sections traitées, `Ctrl+K` puis `Ctrl+9` les déplie.

**Mise à jour du 18/12/2026** (copie d'avant dans [`A Examiner/Recette mécatronique 18-12-2026.md`](A%20Examiner/Recette%20m%C3%A9catronique%2018-12-2026.md)) :

- toute la recette est en tableaux `# | Faire | Attendu | Résultat` ;
- partie K (K1 à K21) et partie C converties, colonne « Paquet » de B1 et B2 devenue « Faire » ;
- tes saisies `ok`, `nok`, `??` remplacées par ✅, ❌, ❓, tes constats gardés mot pour mot dans Résultat ;
- sections entièrement ✅ repliables ;
- K18, K19 et K20 réécrites avec une explication en tête et un montage de départ fourni ([`essai-chassis.model3d.json`](../Kablix/kompix_editor/components/meca/essai-chassis.model3d.json)) ;
- tes réponses du 16/12 dans le todo (halos, fin de course) reportées en A10.

**Mise à jour du 09/12/2026** (tes saisies du 04/12 et du 06/12 sont gardées mot pour mot, après « Ton constat ») :

- raccourcis remplacés par les icônes ;
- cases corrigées depuis remises à ⬜ « corrigé vN, à revérifier » (A5.1, A5.3, A7.1, A7.2, A8.1, B1.6, B1.7) ;
- réponses écrites dans A4.5 et A7.3 ;
- A8.2 réécrite (démonstrateur radar) ;
- étapes neuves : K6.18 à K6.20 (import STEP par couleur, GLB, STEP archivé), K11 (axes et points d'ancrage), K12 (bibliothèque de composants assemblables), K13 (contraintes sur les arêtes et liaisons), B7 (cartes Uno, Mega, Pico).

Les lots du 04 au 07/12 n'avaient pas touché la recette, que tu avais modifiée sans l'enregistrer.

---

<!-- #region ✅ R. Page de saisie de la recette (v2026.11.5.473, v477, v478, v480, v483, v488) : traité -->

# R. Page de saisie de la recette (v2026.11.5.473, v477, v478, v480, v483, v488)

À quoi ça sert : répondre à la recette avec des boutons et des sections repliables, sans toucher au Markdown. Le fichier `.md` reste la référence ; la page ne fait que remplir sa colonne Résultat.

| #    | Faire                                                                                                                                                                                                                                                                                                                                                                                             | Attendu                                                                                                                                                                                                                                                                                                                     | Résultat                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R.1  | Ouvrir [`Kablix-mecatronique\Recette mécatronique.html`](Recette%20m%C3%A9catronique.html) dans Chrome ou Edge (serveur local retiré en v483, voir R.13).                                                                                                                                                                                                                                                                             | La recette s'affiche. Titres avec une flèche ▶/▾ ;<br>sections finies (✅) repliées, les autres dépliées ;<br>lignes de tableau en couleurs alternées, bord gauche coloré selon l'état ;<br>compteurs ⬜ ❌ ❓ ✅ en haut.                                                                                                                | ✅ corrigé v477 (ouverture sans sélecteur et dans VS Code ; enregistrement au clic ou à la sortie de la zone, voir R.8 et R.9), à revérifier. Ton constat : ❓ Propose d'ouvrir directement le fichier recette.md. Ne s'ouvre pas dans le viewer intégré à vscode.<br>La sauvegarde auto est pertirbante (perte de focus) fait une sauvegarde quand modif est validée. Case cochée ou texte qui perd le focus. Cest la priorité N°1 |
| R.2  | Sur cette ligne R.2 : cliquer « ✅ ok », écrire un mot dans la zone de texte, attendre une seconde.<br>Puis ouvrir [`Recette mécatronique.md`](Recette%20m%C3%A9catronique.md) dans VS Code.                                                                                                                                                                                                                                            | En haut à droite « Enregistré » ; dans le `.md`, la case Résultat de R.2 vaut `✅ <ton mot>`, aucune autre ligne changée (`git diff` ne montre que cette ligne).                                                                                                                                                             | ✅ mot test                                                                                                                                                                                                                                                                                                                                                                                                                        |
| R.3  | Recliquer « ✅ ok » sur R.2.                                                                                                                                                                                                                                                                                                                                                                       | La ligne repasse à ⬜ ; le `.md` vaut `⬜ <ton mot>`.                                                                                                                                                                                                                                                                         | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| R.4  | Boutons « Tout replier », « Tout déplier », « À revoir seulement », case « masquer les ✅ ».                                                                                                                                                                                                                                                                                                       | Replient / déplient tout ;<br>« À revoir seulement » ne laisse ouvertes que les sections avec du ⬜, ❌ ou ❓ ;<br>« masquer les ✅ » cache les lignes et sections finies.                                                                                                                                                            | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| R.5  | Fermer l'onglet, rouvrir la page.                                                                                                                                                                                                                                                                                                                                                                 | Bouton « ↻ Rouvrir le dernier fichier » proposé ; un clic (et l'accord d'accès) recharge la recette.                                                                                                                                                                                                                        | ✅ corrigé v477 (l'accord d'accès est demandé dès le clic). Depuis v483, réouverture sans clic si l'accès est gardé (R.13). Ton constat : ❌ 2 fois pour que ça marche                                                                                                                                                                                                                                                              |
| R.6  | Question : le format te convient-il ?<br>Sinon, dire quoi changer (liste déroulante plutôt que boutons, autre disposition, couleurs, largeur de la colonne Résultat…).                                                                                                                                                                                                                               | Ta réponse.                                                                                                                                                                                                                                                                                                                 | ✅ fait v478 : liste de priorité et gras, essai en R.10 à R.12. Ta réponse : ❓ Génial mais rajoute une case (liste) pour mettre une priorité de 1 à 10. 1 le plus prio et 10 le moins. 5 par défaut.<br>Remplace les zones entre ** par du gras et ajoute un bouton ou un clic droit pour mettre le texte séléctionné en gras ou le supprimer                                                                                      |
| R.7  | Page de recette dans un onglet de VS Code : abandonné (ta réponse), retiré en v483 avec le serveur local.                                                                                                                                                                                                                                                                                         | Rien à essayer.                                                                                                                                                                                                                                                                                                             | ✅ abandonné. Ton constat : ❓ Permission refusée On laisse tomber                                                                                                                                                                                                                                                                                                                                                                  |
| R.8  | Dans la zone de texte d'une ligne ⬜ quelconque : écrire quelques mots, attendre 3 secondes sans rien toucher.<br>Puis cliquer ailleurs dans la page.                                                                                                                                                                                                                                                 | Pendant l'attente, rien ne bouge et le curseur reste dans la zone (en haut : « 1 ligne(s) non enregistrée(s) »).<br>Au clic ailleurs : « Enregistré » ; `git diff` sur [`Recette mécatronique.md`](Recette%20m%C3%A9catronique.md) ne montre que cette ligne.                                                                                                    | ✅ essais                                                                                                                                                                                                                                                                                                                                                                                                                          |
| R.9  | Cliquer « ❌ nok » sur une autre ligne, au milieu de la page.                                                                                                                                                                                                                                                                                                                                      | Enregistré aussitôt (« Enregistré » en bas à droite) ; la page ne saute pas, elle reste à la même hauteur.                                                                                                                                                                                                                  | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| R.10 | Sur une ligne, liste de priorité à droite de « ❓ ?? »<br>(5 au départ) : choisir 2. Ouvrir [`Recette mécatronique.md`](Recette%20m%C3%A9catronique.md) dans VS Code, chercher la ligne.<br>Remettre 5.                                                                                                                                                                                                                                    | La liste passe en bleu gras dès qu'elle n'est plus à 5.<br>Le `.md` vaut `<statut> P2 <texte>` (ex. `❌ P2 le servo tourne`), enregistré aussitôt ; remise à 5 : `P2` retiré.<br>Priorité 1 = la plus forte, 10 = la plus faible : je traite tes ❌ et ❓ dans cet ordre.                                                            | ✅ P2                                                                                                                                                                                                                                                                                                                                                                                                                              |
| R.11 | Dans une zone de texte : écrire « un deux trois », sélectionner « deux », cliquer le bouton **G** (à droite de la liste de priorité), ou Ctrl+B.<br>Cliquer ailleurs. Puis double-cliquer « deux » et recliquer **G**.                                                                                                                                                                               | « deux » passe en gras ; le `.md` vaut `⬜ un **deux** trois` (symbole écrit directement).<br>Second clic : gras retiré, `⬜ un deux trois`.<br>Les cases qui contiennent déjà du `**…**` (A8.2, par exemple) s'affichent en gras, sans les étoiles.                                                                                | ✅ corrigé v483, à revérifier : le double-clic de Windows prend aussi l'espace qui suit le mot, ce qui bloquait le retrait ; ✅ ❌ ❓ ⬜ écrits directement dans le `.md`. Ton constat : ça **marche** pour le mettre mais pas pour l'enlever. Met directement les symbols dans le MD à la place des NN, OK, ?? et NOK                                                                                                                 |
| R.12 | Dans une zone : Entrée au milieu d'un texte, puis coller un texte copié depuis une page web (avec mise en forme).                                                                                                                                                                                                                                                                                 | Entrée = nouvelle ligne (écrite `<br>` dans le `.md`) ; le collage arrive en texte simple, sans couleurs ni liens.                                                                                                                                                                                                          | ✅ page                                                                                                                                                                                                                                                                                                                                                                                                                            |
| R.13 | Ouvrir [`Kablix-mecatronique\Recette mécatronique.html`](Recette%20m%C3%A9catronique.html) dans Chrome ou Edge, créer ton raccourci (favori).<br>Cliquer « Rouvrir le dernier fichier » (ou « Ouvrir ») ; à la demande d'accès, choisir « Autoriser à chaque visite » si c'est proposé.<br>Fermer l'onglet, relancer par le raccourci.                                                                                                      | Icône de l'onglet et du favori : gros R jaune à contour orange.<br>Avec « Autoriser à chaque visite », la recette se rouvre sans clic ; sinon, un seul clic sur « Rouvrir le dernier fichier ».<br>Plus de `npm run recette`.                                                                                                     | ✅ corrigé v483, à revérifier. Ton constat : La recette ne se charge pas tout seule. Annule ça et la commande npm run recette sans intérêt.Je lancerais via un raccourcie du navigateur. Ajoute une favicon avec un gros R Jaune à contour Orange                                                                                                                                                                                  |
| R.14 | Page ouverte.<br>Dans VS Code, ouvrir [`Kablix-mecatronique\Recette mécatronique.md`](Recette%20m%C3%A9catronique.md), ajouter un mot dans la case Résultat de R.2, enregistrer.<br>Dans la page, sans quitter la zone, écrire un mot dans R.8.<br>Attendre 3 secondes, puis cliquer « ↻ Recharger ».                                                                                                                                        | Le bouton passe au rouge en 2 à 3 secondes.<br>Après le clic : il n'est plus rouge, R.2 montre le mot ajouté dans VS Code, et ton mot de R.8 est gardé.                                                                                                                                                                        | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| R.15 | Conflit, sans quitter la page (un script joue le rôle de Claude) : dans le terminal de VS Code, dossier `Kablix-mecatronique`, taper `node scripts/recette-conflit.mjs R.12 fichier 20`.<br>Passer aussitôt au navigateur, cliquer dans la zone de R.12, écrire « page » et ne plus quitter la zone.<br>Attendre que « ↻ Recharger » passe au rouge (20 s environ), puis cliquer ailleurs dans la page. | Section « ⚠ Conflits à régler » tout en haut, avec une ligne `X.1` qui donne les deux versions (« fichier » et « page »).<br>La case R.12 garde celle du fichier. Rien n'est perdu.<br>Je reporte ensuite ta réponse de X.1 dans R.12 et retire la section.                                                                       | ✅ réécrite v488 : le script écrit dans le `.md` pendant que tu restes dans la page. Ton constat : ❓ impossible à faire je ne peux pas écrire dans R12 et ne pas le quitter pour écrire dans vscode. Si je passe du navigateur à vscode le navigateur perd le focus et enregistre                                                                                                                                                  |
| R.16 | Page ouverte sur la recette, une saisie en cours dans une zone (pas encore enregistrée).<br>Cliquer « ⌂ Accueil » (premier bouton de la barre).                                                                                                                                                                                                                                                      | La saisie est enregistrée, puis la page d'accueil s'affiche.<br>Sous « Ouvrir la recette », une partie « Récents » : [`Recette mécatronique.md`](Recette%20m%C3%A9catronique.md) en tête, avec sa date et son heure d'ouverture, et une croix × à droite.                                                                                                        | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| R.17 | Avec « 📂 Ouvrir », ouvrir deux ou trois autres fichiers `.md` (par exemple [`Kablix-mecatronique\README.md`](README.md), juste l'ouvrir sans rien saisir), en revenant à « ⌂ Accueil » entre chaque.<br>Puis rouvrir [`Recette mécatronique.md`](Recette%20m%C3%A9catronique.md).                                                                                                                                                                  | Récents en plusieurs colonnes, le dernier ouvert en tête.<br>Un fichier rouvert remonte en tête, sans doublon. 20 fichiers au plus (les plus anciens sortent).<br>Deux fichiers de même nom (la recette de `Kablix` et celle de `Kablix-mecatronique`) ne se distinguent que par la date : le navigateur ne donne pas le dossier. | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| R.18 | Sur la page d'accueil, cliquer le nom d'un récent.                                                                                                                                                                                                                                                                                                                                                | Le fichier s'ouvre en un clic (accord d'accès demandé si le navigateur l'a oublié).                                                                                                                                                                                                                                         | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| R.19 | Cliquer la croix × d'un récent, puis recharger la page (F5) et revenir à l'accueil.                                                                                                                                                                                                                                                                                                               | Le fichier sort de la liste et n'y revient pas après F5. Le fichier lui-même n'est pas touché.                                                                                                                                                                                                                              | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| R.20 | Liens d'ouverture (v2026.11.5.494). Recharger d'abord la page (F5), puis cliquer « ↻ Recharger ».<br>Cliquer ce projet : [`Kablix-mecatronique\docs\exemples\mecanique\led-3d\led-3d.projix`](docs/exemples/mecanique/led-3d/led-3d.projix), puis ce volume : [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix). | Les liens sont en violet, gras, soulignés, suivis d'une flèche ↗ ; un nom de fichier sans lien garde la couleur du texte.<br>Au clic, le navigateur peut demander la permission d'ouvrir VS Code, et VS Code peut demander la sienne.<br>Le projet s'ouvre dans Kablix, le volume dans Kompix Editor.<br>La page de recette reste en place, tes saisies aussi. | ✅ |
| R.21 | v2026.11.5.496, ta réponse : dossier d'une autre couleur, le clic copie le chemin.<br>**1.** Cliquer ce dossier : [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\`](../Kablix/kompix_editor/components/meca/).<br>**2.** Coller dans la barre d'adresse de l'explorateur Windows. | Le lien est bleu-vert, suivi de ⧉ (les fichiers restent violets avec ↗).<br>Au clic, « ✓ chemin copié » s'affiche à côté ; aucun onglet ne s'ouvre.<br>L'explorateur ouvre le bon dossier. | ✅ |
| R.22 | Dans VS Code, ouvrir [`Kablix-mecatronique\Recette mécatronique.md`](Recette%20m%C3%A9catronique.md) et faire Ctrl+clic sur le lien `.projix` de la ligne R.20. | Le projet s'ouvre dans VS Code. | ✅ |
| R.23 | Question : les couleurs des liens (violet, fond mauve clair, blanc sur violet au survol) te conviennent-elles ? | Ta réponse. | ✅ |
| R.24 | v2026.11.5.495, ton retour sur A10.6e (page vide et téléchargement).<br>Appuyer **une fois sur F5** dans la page, puis cliquer ce lien : [`Kablix-mecatronique\testkablix\Arduino\fin-de-course-uno\fin-de-course-uno.projix`](testkablix/Arduino/fin-de-course-uno/fin-de-course-uno.projix). | Le projet s'ouvre dans VS Code. Tu restes sur la page de recette : ni onglet vide, ni téléchargement.<br>« ↻ Recharger » ne relit que le `.md` ; si la page elle-même change plus tard, un bouton rouge « ⚠ Page périmée : recharger (F5) » apparaît dans la barre. | ✅ |
| R.25 | v2026.11.5.496, recette remise en forme. Parcourir quelques sections, par exemple A10, B4 et K18. | Options **[A]**, **[B]**, **[C]** : une par ligne, en retrait.<br>Étapes **1.**, **2.**, **3.** : pareil.<br>Textes longs : une phrase par ligne, plus de pavé.<br>S'il en reste un, donner son numéro. | ✅ |
| R.26 | v2026.11.5.531, coller une image.<br>**1.** Appuyer sur F5 dans la page.<br>**2.** Capturer un bout d'écran (`Win+Maj+S`).<br>**3.** Cliquer dans la zone de texte de cette ligne, écrire un mot, puis `Ctrl+V`.<br>**4.** À la demande, choisir le dossier `Kablix-mecatronique` et accepter l'accès en écriture. | L'image apparaît en petit, juste après le mot.<br>La frappe continue derrière elle.<br>En quittant la zone, « Enregistré » s'affiche. | ✅ test image ![R-26-20261231-083806.png](recette-images/R-26-20261231-083806.png) |
| R.27 | Coller une autre capture dans cette zone, puis une troisième aussitôt après. | Le dossier n'est plus demandé (au pire, un accord d'accès).<br>Les deux images arrivent dans l'ordre. | ✅ ![R-27-20261231-083816.png](recette-images/R-27-20261231-083816.png)                                                                     |
| R.28 | **1.** Double-cliquer une vignette de R.27.<br>**2.** Revenir à la page, placer le curseur juste après une vignette, appuyer sur Retour arrière. | Le double-clic ouvre l'image en grand dans un onglet.<br>Retour arrière retire la vignette de la case ; le fichier reste dans `recette-images`. | ✅ |
| R.29 | Fermer l'onglet, rouvrir la page. | Les vignettes de R.26 et R.27 sont toujours là. | ✅ |
| R.30 | v2026.11.5.538, réouverture de la page.<br>**1.** Appuyer deux fois sur F5 : la première prend la nouvelle page, la seconde l'essaie.<br>**2.** Regarder le texte d'état, dans la barre du haut. | La recette revient toute seule.<br>Si la lecture prend du temps, « Réouverture de « Recette mécatronique.md »… » s'affiche en attendant.<br>Si Chrome n'a pas gardé l'accès au fichier, le bouton « Rouvrir le dernier fichier » apparaît, comme avant. | ✅ |

<!-- #endregion -->

---

<!-- #region ✅ 0. Préparation : traité -->

# 0. Préparation

| #   | Faire                                                                                                                                                                                                              | Attendu                                                                                                                            | Résultat |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 0.1 | Kablix : dans [`C:\- VS Code\Extensions\Kablix-mecatronique`](./), `npm run package`, puis `code --install-extension kablix-2026.11.5.<dernier>.vsix --force`, recharger la fenêtre.                                     | Kablix s'ouvre ; le numéro à 4 segments est visible (hors production).                                                             | ✅        |
| 0.2 | Kompix Editor : dans [`C:\- VS Code\Extensions\Kablix\kompix_editor`](../Kablix/kompix_editor/), F5 « Kompix Editor » (ouvre [`kompix_editor\components\`](../Kablix/kompix_editor/components/)).                                                                                                   | Une fenêtre de développement s'ouvre sur [`kompix_editor\components\`](../Kablix/kompix_editor/components/).                                                                            | ✅        |
| 0.3 | Palette « Kablix : Ouvrir la bibliothèque de composants » ; copier dedans les neuf paquets de [`kompix_editor\components\meca\`](../Kablix/kompix_editor/components/meca/) (servo, moteur-dc, roue, engrenage, aimant, roulement — ex-palier —, chassis-2-roues, hall, hcsr04). | Les fichiers `.kompix` sont dans le dossier de la bibliothèque.<br>Sans eux, la vue 3D de Kablix montre des boîtes rouges (partie A). | ✅        |
| 0.4 | (Facultatif) Tests automatiques Kompix Editor : `npm test` dans `kompix_editor`.                                                                                                                                   | Tous verts : kompix-core 513/513, kompix-editor 383/383 (relevé du 22/12/2026, v2026.10.0.134, après le retour des deux paquets de 0.6). | ✅ réécrite v479 : chiffres relevés le 22/12 (511/513 et 375/383) ; le défaut `led-strip.kompix` n'existe plus. Ton constat : ❓ je pense que ce n'est plus d'actualité, si oui coche en vert |
| 0.5 | (Facultatif) Tests automatiques Kablix, depuis `Kablix-mecatronique` : `npm run verify:vue3d`, `npm run verify:exemples-meca`, `npm run verify:volumes`, `npm run verify:cinematique`.                                                           | Tous verts.<br>Relevé du 22/12/2026 : vue3d 135 contrôles, exemples-meca 91/91, volumes 48/48, cinematique 12/12 (et 19/19 tests du solveur rejoués).<br>Les nombres grossissent à chaque lot : seul « tout vert » compte. | ✅ relancé le 22/12 (v479), tout vert. Ton constat : ❓ je pense que ce n'est plus d'actualité, si oui coche en vert. Rajouter aussi les résistances correspondante et le courant limite dans la simulation https://sanyourelay.oss-cn-shenzhen.aliyuncs.com/upload/file/20230922/01129f86b59c4d86925571a4aa95554c.pdf |
| 0.6 | Question : tes enregistrements « essais » du 21/12 dans `kompix_editor` ont changé deux paquets.<br>[`kompix_editor\components\led-bar.kompix`](../Kablix/kompix_editor/components/led-bar.kompix) est revenu en version 2026.11.0, sans son volume réel (115 Ko → 7 Ko ; la v2026.10.0.99 l'avait passé en 2026.12.0 avec le vrai bargraphe).<br>[`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix) a changé (plus de trou sous l'axe `roue-folle-1` ; le montage moteur + roue de B1.7d-g ne retombe plus à sa place).<br>**[A]** Je remets les deux paquets d'avant le 21/12 (tes `.model3d.json`, `.stl`, `.dxf` et `.svg` d'essai restent).<br>**[B]** Tes versions sont voulues : je recale les tests dessus.<br>**[C]** Un des deux seulement : dire lequel. | Ta réponse. Sans elle, `npm test` de Kompix Editor reste à 10 échecs (3 barre de LED, 7 châssis). | ✅ Ta réponse : A (saisie « ?? A », lue comme le choix [A]). Consigne déposée le 22/12 (v2026.11.5.480) pour une session Kompix Editor : remettre les deux paquets d'avant le 21/12, tes fichiers d'essai gardés, puis `npm test` relancé et les chiffres de 0.4 mis à jour. Fait en v2026.10.0.134 (Kompix Editor) : les deux paquets sont ceux d'avant le 21/12 (barre de LED 2026.12.0 avec le vrai bargraphe, châssis 2026.12.0 avec le trou sous `roue-folle-1`), tes fichiers d'essai n'ont pas bougé, `npm test` tout vert.  |
| 0.7 | Recopier les deux paquets remis en 0.6 dans ta bibliothèque Kablix (palette « Kablix : Ouvrir la bibliothèque de composants ») : [`kompix_editor\components\led-bar.kompix`](../Kablix/kompix_editor/components/led-bar.kompix) et [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix), en remplaçant les copies existantes.<br>Ton châssis d'essai portait le même numéro (2026.12.0) que le châssis remis : Kablix ne peut pas les distinguer, d'où la copie à la main.<br>Le contrôle se fait en 0.8 et 0.9. | Les deux fichiers remplacés dans le dossier de la bibliothèque. | ✅ réécrite v489 : tu avais raison, aucun projet ne montrait la barre de LED en 3D (`testkablix\led-bar-pico.projix` n'a pas de montage 3D, d'où l'absence de bouton « 3D ») ; exemple neuf en 0.8, châssis en 0.9. Ton constat : j'ai tjs pas compris. je pense que j'ai bien  recopié les fichier mais pour faire ton attendu, j'ai ouvert C:\- VS Code\Extensions\Kablix-mecatronique\testkablix\led-bar-pico.projix et je n'ai pas de vue 3d. Pour le chassis je ne sais pas quoi ouvrir |
| 0.8 | Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\barre-led-3d\barre-led-3d.projix`](docs/exemples/mecanique/barre-led-3d/barre-led-3d.projix) (exemple neuf, v489), cliquer le bouton « 3D ». | Le vrai bargraphe : boîtier blanc à dessus noir, 10 segments, deux rangées de pattes.<br>Aucune pièce rouge.<br>Si sa bulle dit « composant plus ancien que celui qu'attend le projet » : c'est encore l'ancienne barre 2026.11.0 dans la bibliothèque, refaire 0.7.<br>Les segments ne s'allument pas en 3D (pas encore fait) : en simulation, seule la barre de la feuille se remplit. | ✅ |
| 0.9 | Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix`](docs/exemples/mecanique/robot-deux-roues/robot-deux-roues.projix), cliquer le bouton « 3D », tourner la vue pour voir le dessous du châssis. | Châssis 2 roues avec tous ses trous, dont celui sous l'axe de la roue folle (`roue-folle-1`) ; les deux moteurs et leurs roues à leur place.<br>Trou absent : c'est encore ton châssis d'essai dans la bibliothèque, refaire 0.7. | ✅ |

<!-- #endregion -->

---

# A. Kablix

Aucune nouvelle commande de palette : tout passe par « Kablix : Ouvrir le simulateur », « Kablix : Ouvrir un projet (.projix) » et le bouton « 3D » de la barre.

<!-- #region ✅ A1. Composant Aimant : traité -->

## A1. Composant Aimant (Béta) sur la feuille 2D

Fichier d'essai : un projet neuf (Uno), ou [`Kablix-mecatronique\testkablix\Arduino\aimant-uno\aimant-uno.projix`](testkablix/Arduino/aimant-uno/aimant-uno.projix) / [`Kablix-mecatronique\testkablix\aimant-pico.projix`](testkablix/aimant-pico.projix).

| #     | Faire                                                                                                                                                                                                                                                                                                                 | Attendu                                                                                                                                                                                                                                                                                                                                                        | Résultat                                                                                                                                                     |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A1.1  | Bibliothèque, catégorie Mécanique : poser un « Aimant » et un servo.                                                                                                                                                                                                                                                     | Barreau 20 × 10 mm, N rouge, S bleu, aucune broche, pastille Béta.<br>Repère `A1`. Propriété « Fixé sur (repère du servo) » vide.                                                                                                                                                                                                                                 | ✅                                                                                                                                                            |
| A1.2  | Glisser l'aimant seul sur le palonnier du servo, puis l'ajuster de quelques pixels ; enfin, glisser un composant quelconque en tenant **Alt**.                                                                                                                                                                        | Pendant le geste, un cadre vert entoure le palonnier visé (tolérance 5 mm).<br>Au lâcher, « Fixé sur » vaut le repère du servo (`Act1`) ; un petit anneau apparaît au-dessus de l'aimant.<br>L'aimant avance **au pixel près** (plus de saut de 10 px).<br>Avec Alt, le composant suit la souris sans aucun accrochage ; VS Code n'ouvre pas son menu au relâché d'Alt. | ✅                                                                                                                                                            |
| A1.3  | Déplacer l'aimant sur le corps de SON servo, hors palonnier.                                                                                                                                                                                                                                                          | Il reste fixé.                                                                                                                                                                                                                                                                                                                                                 | ✅                                                                                                                                                            |
| A1.4  | Poser un 2e servo ; lâcher l'aimant sur SON palonnier.                                                                                                                                                                                                                                                                | « Fixé sur » passe au 2e servo.                                                                                                                                                                                                                                                                                                                                | ✅                                                                                                                                                            |
| A1.5  | Lâcher l'aimant ailleurs sur la feuille.                                                                                                                                                                                                                                                                              | Il se détache (champ vidé, anneau disparu).                                                                                                                                                                                                                                                                                                                    | ✅                                                                                                                                                            |
| A1.6  | Écrire le repère à la main dans « Fixé sur ».                                                                                                                                                                                                                                                                         | L'aimant est fixé comme par le glisser.                                                                                                                                                                                                                                                                                                                        | ✅                                                                                                                                                            |
| A1.7  | Lancer une simulation qui fait balayer le servo (0/90/180°).                                                                                                                                                                                                                                                          | L'aimant tourne avec le palonnier (rotation, miroir, zoom du servo respectés).<br>À l'arrêt, il revient à sa place d'origine.                                                                                                                                                                                                                                     | ✅ |
| A1.8  | Sélectionner servo + aimant, Ctrl+C / Ctrl+V (ou Ctrl+D).                                                                                                                                                                                                                                                             | L'aimant copié est fixé sur le servo COPIÉ (`Act2`). Un aimant copié seul reste fixé sur le servo d'origine.                                                                                                                                                                                                                                                   | ✅                                                                                                                                                            |
| A1.9  | Supprimer le servo (Suppr), puis un seul Ctrl+Z.                                                                                                                                                                                                                                                                      | Suppr : ses aimants se détachent, ceux des autres servos ne bougent pas. Ctrl+Z : servo revenu, aimants refixés.                                                                                                                                                                                                                                               | ✅                                                                                                                                                            |
| A1.10 | « Fixé sur » = `Act9` (inexistant), lancer la simulation.                                                                                                                                                                                                                                                             | Message « Aimant A1 : aucun composant « Act9 » sur lequel le fixer. », cadre rouge, aimant immobile.                                                                                                                                                                                                                                                           | ✅                                                                                                                                                            |
| A1.11 | « Fixé sur » = repère d'une LED, lancer la simulation.                                                                                                                                                                                                                                                                | Message « Aimant A1 : « D1 » ne peut pas le porter — seul un servo le peut, pour l'instant. »                                                                                                                                                                                                                                                                  | ✅                                                                                                                                                            |
| A1.12 | Aimant fixé sur `Act1`. Sélectionner le servo, champ **Repère** (sous le titre de l'inspecteur) : taper `Bras`, Entrée.<br>Puis essayer `A1` (déjà pris) et `1x` (mal formé).<br>Puis Ctrl+Z. | `Bras` accepté : en-tête du servo et « Fixé sur » de l'aimant deviennent `Bras`, les fils restent branchés, l'aimant suit toujours le palonnier en simulation.<br>`A1` et `1x` refusés : le champ revient à `Bras` et clignote en rouge (raison au survol).<br>Ctrl+Z : retour à `Act1`, aimant compris.<br>Champ grisé pendant la simulation. | ✅ |
| A1.13 | Hors simulation, aimant fixé sur `Act1` un peu à côté du centre du palonnier : glisser le servo, le tourner (+ / −, boutons ↺ ↻ de l'inspecteur), le retourner (⇆, ⇅), puis le tourner encore une fois retourné. | À chaque geste, l'aimant suit le servo : il garde sa place et son angle sur le palonnier, et se retourne avec lui.<br>« Fixé sur » reste `Act1`. Un aimant LIBRE (non fixé), lui, ne bouge pas avec le servo. | ✅ |
| A1.14 | Ouvrir la bibliothèque, vue par catégorie. | Une catégorie **Mécanique** (entre Systèmes et Piles / Batteries) contient l'aimant ; il n'est plus dans Divers. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A2. Capteur à effet Hall avec un aimant : traité -->

## A2. Capteur à effet Hall avec un aimant

Fichiers : [`Kablix-mecatronique\testkablix\hall-pico.projix`](testkablix/hall-pico.projix), [`Kablix-mecatronique\testkablix\Arduino\hall-uno\hall-uno.projix`](testkablix/Arduino/hall-uno/hall-uno.projix), puis [`Kablix-mecatronique\testkablix\Arduino\aimant-uno\aimant-uno.projix`](testkablix/Arduino/aimant-uno/aimant-uno.projix) et [`Kablix-mecatronique\testkablix\aimant-pico.projix`](testkablix/aimant-pico.projix).

| #    | Faire                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Attendu                                                                                                                                                                                                                                                                                  | Résultat |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A2.1 | `hall-uno` : d'abord **supprimer l'aimant `A1`** posé à gauche du capteur (enregistré dans le fichier pendant la recette du 29/11).<br>Aucun aimant ne doit rester sur la feuille : un aimant de la bibliothèque y remplace l'aimant de démonstration, qui disparaît, et il reste immobile pendant la simulation.<br>Lancer : l'aimant de démonstration (barreau N rouge / S bleu) apparaît **à droite du boîtier, seulement pendant la simulation**.<br>Le saisir au clic gauche et le glisser vers le boîtier. | Une cote donne la distance ;<br>le trait devient vert quand le capteur commute ;<br>la série écrit « AIMANT », LED intégrée allumée.<br>Dans la bibliothèque, « Capteur à effet Hall » et « Aimant » ne figurent qu'une fois chacun (les paquets méca copiés à l'étape 0.3 ne font plus doublon). | ✅        |
| A2.2 | Retirer la résistance de rappel (ou `INPUT` au lieu de `INPUT_PULLUP` côté Pico), relancer.                                                                                                                                                                                                                                                                                                                                                                                                             | Message : la sortie du capteur à effet Hall est à drain ouvert ; cadre rouge.                                                                                                                                                                                                            | ✅        |
| A2.3 | `aimant-uno` : servo qui balaie 0/90/180°, aimant fixé, Hall en face de 90°.                                                                                                                                                                                                                                                                                                                                                                                                                            | L'aimant de démonstration a disparu. Le Hall ne commute qu'à 90° (cercle vert pointillé sur le capteur).                                                                                                                                                                                 | ✅        |
| A2.4 | Même chose avec `aimant-pico` (servo par PCA9685).                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Même comportement.                                                                                                                                                                                                                                                                       | ✅        |

<!-- #endregion -->

<!-- #region ✅ A3. Montage 3D (`system.json`) à l'ouverture d'un projet : traité -->

## A3. Montage 3D (`system.json`) à l'ouverture d'un projet

| #    | Faire                                                                                               | Attendu                                                                                                                            | Résultat |
| ---- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A3.1 | Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix`](docs/exemples/mecanique/robot-deux-roues/robot-deux-roues.projix).      | Aucun avertissement ; le bouton « 3D » apparaît dans la barre (infobulle « Vue 3D du montage »).                                   | ✅        |
| A3.2 | Ouvrir un projet sans `system.json` (n'importe quel test de [`Kablix-mecatronique\testkablix\`](testkablix/)).     | Pas de bouton « 3D ».                                                                                                              | ✅        |
| A3.3 | Dans une COPIE du robot, supprimer le moteur `Act2` du schéma, enregistrer, rouvrir.                | Avertissement d'une ligne « Kablix : montage 3D du projet — composants absents du schéma : Act2 … ».<br>Le projet s'ouvre quand même. | ✅        |
| A3.4 | Dans la copie, enregistrer après une modification du schéma, puis ouvrir le `.projix` comme un zip. | `system.json` et `system/` sont toujours là, identiques (rien perdu, champs inconnus gardés).                                      | ✅ |

<!-- #endregion -->

<!-- #region ✅ A4. Vue 3D (Béta) : traité -->

## A4. Vue 3D (Béta)

| #    | Faire                                                                                                                                                                                                                                                                                                                                               | Attendu                                                                                                                                                                                                                                                                                                                                       | Résultat |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A4.1 | Robot deux roues ouvert, clic sur « 3D »                                                                                                                                                                                                                                                                                                            | Premier clic : petit temps de chargement, puis panneau flottant avec la scène (sol 2 × 2 m, châssis, deux moteurs, deux roues).<br>Image : [A4.1.webp](docs/img/recette/A4.1.webp) (le robot est petit au milieu du sol : zoomer à la molette).                                                                                                  | ✅        |
| A4.2 | Glisser gauche / glisser droit / molette.                                                                                                                                                                                                                                                                                                           | Orbite / déplacement / zoom.                                                                                                                                                                                                                                                                                                                  | ✅        |
| A4.3 | Déplacer et redimensionner le panneau, puis ✕.                                                                                                                                                                                                                                                                                                      | Le panneau suit ; ✕ (« Fermer ») le ferme.                                                                                                                                                                                                                                                                                                    | ✅        |
| A4.4 | Survoler une roue.                                                                                                                                                                                                                                                                                                                                  | Bulle : rôle `roue`, repère `Act1`, pièce mécanique.                                                                                                                                                                                                                                                                                          | ✅        |
| A4.5 | Fermer la vue.<br>Palette « Kablix : Ouvrir la bibliothèque de composants » : le dossier qui s'ouvre est [`%APPDATA%\Code\User\globalStorage\electropol-fr.kablix\kablix_components`](file:///C:/Users/Frank/AppData/Roaming/Code/User/globalStorage/electropol-fr.kablix/kablix_components/) (et NON [`kompix_editor\components\meca\`](../Kablix/kompix_editor/components/meca/), d'où les paquets ont été copiés à l'étape 0.3).<br>Déplacer [`roue.kompix`](../Kablix/kompix_editor/components/meca/roue.kompix) de CE dossier sur le bureau, puis rouvrir la vue. | Les deux roues deviennent des boîtes rouges de 20 mm, bulle « Paquet du composant absent ».<br>Remettre [`roue.kompix`](../Kablix/kompix_editor/components/meca/roue.kompix) dans le dossier après.                                                                                                                                                                                                     | ✅        |
| A4.6 | Vue du robot deux roues ouverte, ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix`](docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.projix) (palette « Kablix : Ouvrir un projet » ou double-clic dans l'explorateur).                                                                                                                                         | Le bras s'ouvre dans un NOUVEL onglet, vue 3D fermée (le bouton « 3D » est là, le panneau non).<br>Revenir à l'onglet du robot : sa vue est restée ouverte, c'est voulu (un onglet = un projet et sa vue ; la vue d'un onglet caché ne calcule rien).<br>Le défaut serait un panneau 3D déjà ouvert dans l'onglet du bras sans avoir cliqué « 3D ». | ✅        |
| A4.7 | Dans la copie de A3.3 (moteur absent), ouvrir la vue.                                                                                                                                                                                                                                                                                               | La pièce du moteur absent est rouge, avec un cadre rouge et la bulle « Repère absent du schéma ».                                                                                                                                                                                                                                             | ✅        |
| A4.8 | v2026.11.5.465.<br>Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix`](docs/exemples/mecanique/robot-deux-roues/robot-deux-roues.projix), clic sur « 3D ».<br>Glisser gauche de haut en bas, lentement, sur la moitié de la hauteur de la vue, puis encore une fois.                                                                                                              | Premier glisser : la vue passe par-dessus le robot et finit par-dessous (on voit le sol par en dessous), sans se bloquer en haut.<br>Second glisser : retour à la vue de départ (tour complet).<br>Glisser droit (déplacement) et molette (zoom) marchent comme avant ; Ctrl ou Maj + glisser gauche = déplacement.                                 | ✅ |

<!-- #endregion -->

<!-- #region ✅ A5. Démonstrateur « bras servo + aimant » : traité -->

## A5. Démonstrateur « bras servo + aimant »

Fichiers : [`Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix`](docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.projix) + `bras-servo-aimant.ino` (même dossier).

| #    | Faire                                                                                                                                                                                                  | Attendu                                                                                                                                                                                                                                                                                                                                                          | Résultat                                                                                                                                                                                                                                                                                                                                         |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A5.6 | v2026.11.5.487. À faire **avant** A5.1, avec ta bibliothèque telle qu'elle est (servo 2026.11.0).<br>Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix`](docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.projix), ouvrir la vue 3D, lancer, arrêter. | Servo dans un cadre rouge.<br>L'encart du bas (cadre jaune) dit pourquoi dès l'ouverture, pendant et après la simulation : « ⚠ Paquet du composant plus ancien que celui du projet : copier le dernier dans la bibliothèque (servo:Act1) ».<br>Plus jamais « aucun défaut » avec un cadre rouge. | ✅ |
| A5.1 | v2026.11.5.487. **D'abord** copier les paquets à jour.<br>Source : tous les `.kompix` de [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\`](../Kablix/kompix_editor/components/meca/).<br>Destination (à coller dans la barre d'adresse de l'explorateur Windows) : [`%APPDATA%\Code\User\globalStorage\electropol-fr.kablix\kablix_components\`](file:///C:/Users/Frank/AppData/Roaming/Code/User/globalStorage/electropol-fr.kablix/kablix_components/), accepter le remplacement, puis recharger la fenêtre VS Code.<br>Ensuite ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix`](docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.projix), ouvrir la vue 3D, lancer. | L'aimant tourne avec le palonnier en 3D (0/90/180° chaque seconde), à la même vitesse et dans le même sens que sur la feuille (0° vers le haut, 90° vers la droite).<br>Le capteur à effet Hall `Capt1` est en 3D, en face de la position 90°.<br>Image à 90° : [A5.1.webp](docs/img/recette/A5.1.webp) (aimant rouge et bleu au bout du bras blanc, face au capteur). | ✅ OK mais l'aimant est detecté à l'allé mais pas au retour ni dans kablix ni dans 3d <br>→ noté (23/12), todo priorité 2.2.36.<br>→ corrigé v2026.11.5.500 : essai en A5.8. |
| A5.2 | Regarder la série (115200).                                                                                                                                                                            | « 0 degres : rien », « 90 degres : AIMANT », « 180 degres : rien » ; LED intégrée allumée à 90°.<br>Vue 3D ouverte, le Hall est lu dans la scène (pièce `hall:Capt1`, depuis v444) ; vue fermée, par la feuille 2D.                                                                                                                                                 | ✅                                                                                                                                                                                                                                                                                                                                                |
| A5.4 | Le programme compile-t-il ?                                                                                                                                                                            | Les `.ino` des exemples n'ont jamais été compilés (arduino-cli absent à l'époque).                                                                                                                                                                                                                                                                               | ✅                                                                                                                                                                                                                                                                                                                                                |
| A5.3 | Arrêter la simulation.                                                                                                                                                                                 | Pendant la simulation, l'encart du bas est affiché (« Simulation en cours : aucun défaut », cadre vert, si tout va bien).<br>À l'arrêt, la scène revient à la pose de départ et l'encart disparaît.                                                                                                                                                                 | ✅                                                                                                                                                                                                                                                                                                                                                |
| A5.5 | v2026.11.5.487. Paquets copiés (A5.1).<br>Même projet : regarder la feuille (place des composants, cadrage, fils), puis comparer la position de départ et le sens de rotation du bras entre la feuille et la vue 3D.                                                                                                | Tout est comme tu l'avais enregistré le 04/12 : le générateur ([`scripts/_exemples-meca.mjs`](scripts/_exemples-meca.mjs), [`scripts/_exemple-step.mjs`](scripts/_exemple-step.mjs)) ne réécrit plus que la 3D d'un projet existant, il garde la feuille et le programme ; `--complet` refait tout.<br>Le bras part de la même position et tourne dans le même sens sur la feuille et en 3D.                                                                                                                         | ✅ cause trouvée v487 : le servo 2026.11.0 de ta bibliothèque, comme A5.1.<br>Ton constat : ![C:\- VS Code\Extensions\Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant initial](./docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant%20initial.png)<br>La position initiale n'est pas la même et le sens de totation du bras non plus |
| A5.7 | v2026.11.5.492 (point 1 du todo).<br>Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix`](docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.projix), ouvrir la vue 3D, simulation arrêtée.<br>Sur la feuille, glisser l'aimant `A1` le long du palonnier (vers le bout du bras), puis Ctrl+Z.<br>Ensuite glisser le capteur `Capt1` de quelques carreaux.<br>Enfin tourner le servo d'un quart de tour sur la feuille (l'aimant suit). | L'aimant glisse en 3D du même écart (vue de dessus : droite de la feuille = X, haut de la feuille = arrière), sans changer de hauteur, et la vue 3D garde son point de vue.<br>Ctrl+Z le ramène en 3D aussi. Le capteur bouge en 3D comme sur la feuille.<br>Tourner le servo sur la feuille ne bouge rien en 3D.<br>Enregistrer puis rouvrir : les pièces sont à leur nouvelle place. | ✅ |
| A5.8 | v2026.11.5.500 (réponse A5.1).<br>Ouvrir [`C:\- VS Code\Extensions\Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix`](docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.projix).<br>Ouvrir la vue 3D, lancer, regarder la série (115200) pendant deux tours. | Le servo fait 0, 90, 180, puis 90 au retour, une seconde à chaque arrêt.<br>Série : « 0 degres : rien », « 90 degres : AIMANT », « 180 degres : rien », « 90 degres : AIMANT », puis on recommence.<br>LED intégrée allumée aux deux passages à 90°.<br>Même chose vue 3D fermée (Hall lu sur la feuille).<br>Cause : le programme ne lisait le capteur qu'à l'arrêt, et revenait de 180 à 0 d'un trait.<br>Le capteur voyait bien l'aimant au passage. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A6. Démonstrateur « robot deux roues » : traité -->

## A6. Démonstrateur « robot deux roues »

Fichiers : [`Kablix-mecatronique\docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix`](docs/exemples/mecanique/robot-deux-roues/robot-deux-roues.projix) + `robot-deux-roues.ino` (même dossier).

| #    | Faire                                                 | Attendu                                                                                                                                        | Résultat                     |
| ---- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| A6.1 | Vue 3D ouverte, lancer.                               | 2 s tout droit (roues à 200 tr/min au plus), 1 s de virage autour de la roue droite immobile, 1 s d'arrêt, en boucle.                          | ✅  |
| A6.2 | Juger la vitesse.                                     | Choix fait sans Frank : 200 tr/min à pleine vitesse (motoréducteur TT), vitesse proportionnelle au PWM, toujours en marche avant.<br>À confirmer. | ✅                            |
| A6.3 | Juger le virage.                                      | Voie de 147 mm (écart des roues). Aucune physique (ni masse, ni frottement, ni glissement).                                                    | ✅                            |
| A6.4 | Faire griller un moteur (si possible dans le schéma). | Le moteur grillé s'arrête en 3D.                                                                                                               | ✅                            |

<!-- #endregion -->

<!-- #region ✅ A7. Démonstrateur « robot STEP » : traité -->

## A7. Démonstrateur « robot STEP » (montage importé)

Fichiers : [`Kablix-mecatronique\docs\exemples\mecanique\robot-step\robot-step.projix`](docs/exemples/mecanique/robot-step/robot-step.projix) + `robot-step.ino` (même dossier) ; source CAO : [`Kablix-mecatronique\docs\exemples\mecanique\robot-step\robot-mini.step`](docs/exemples/mecanique/robot-step/robot-mini.step).

| #    | Faire                                                                                                                   | Attendu                                                                                                                                                                                                                                                                                                                           | Résultat |
| ---- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A7.1 | **Avant** : abandonner ta copie modifiée de [`robot-step.projix`](docs/exemples/mecanique/robot-step/robot-step.projix), puis, depuis `Kablix-mecatronique`, `node scripts/_exemple-step.mjs`.<br>Ouvrir, vue 3D. | Montage fixe, pièces à leur place, aucun paquet nécessaire.<br>Couleurs posées par le générateur (le STEP n'en porte aucune) : châssis orange, servo S1 bleu, aimant A1 rouge, Hall U3 noir, entretoise jaune.<br>Image : [A7.1.webp](docs/img/recette/A7.1.webp).                                                                      | ✅        |
| A7.2 | Lancer, puis régler la « Distance de déclenchement » de U3 à 20 mm (inspecteur), puis la remettre à 10.                 | Sur la feuille, le servo balaie sans fin de 0 à 180° et retour.<br>En 3D, rien ne tourne : c'est voulu, un STEP ne porte aucune liaison, le montage reste fixe.<br>Le Hall 3D lit l'écart aimant/capteur dans la scène, 17 mm : moniteur série « 0 deg : rien », « 10 deg : rien »… à 10 mm ; « … : AIMANT » et LED 13 allumée à 20 mm. | ✅       |
| A7.3 | Fermer la vue pendant la simulation.                                                                                    | Le Hall repasse sur la feuille 2D.                                                                                                                                                                                                                                                                                                | ✅       |

<!-- #endregion -->

<!-- #region ✅ A8. Capteurs dans la scène 3D : traité -->

## A8. Capteurs dans la scène 3D

| #    | Faire                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Attendu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Résultat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A8.1 | Robot STEP (A7), vue 3D ouverte : poser la souris, sans cliquer, sur le Hall U3 (noir), puis sur l'aimant A1 (rouge).                                                                                                                                                                                                                                                                                                                                                                                     | Une bulle donne le nom de la pièce, son rôle et son repère (U3, puis A1).<br>Rien d'autre à faire ici : la commutation du Hall 3D (écart aimant/capteur de 17 mm, seuil 10 mm → rien, 20 mm → « AIMANT ») est celle que tu as validée en A7.2.                                                                                                                                                                                                                                                                                                                                                             | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| A8.2 | HC-SR04 3D. **D'abord** copier les paquets à jour (une seule fois, inutile si c'est fait en A5.1).<br>Source : tous les `.kompix` de [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\`](../Kablix/kompix_editor/components/meca/).<br>Destination (à coller dans la barre d'adresse de l'explorateur Windows) : [`%APPDATA%\Code\User\globalStorage\electropol-fr.kablix\kablix_components\`](file:///C:/Users/Frank/AppData/Roaming/Code/User/globalStorage/electropol-fr.kablix/kablix_components/), accepter le remplacement, puis recharger la fenêtre VS Code.<br>Puis ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\radar-ultrason\radar-ultrason.projix`](docs/exemples/mecanique/radar-ultrason/radar-ultrason.projix) + `radar-ultrason.ino` (même dossier), vue 3D, lancer. | Le servo `Act1` balaie 0-180° par pas de 15°, le HC-SR04 `Capt1` debout sur le palonnier.<br>À 0° il vise la boîte orange, à 90° le mur gris (derrière le servo, face à toi dans la vue par défaut), à 180° le vide.<br>Le curseur « distance » de `Capt1` bouge seul.<br>Série : environ 10,7 cm à 0° (boîte), 23,7 cm à 90° (mur), 400 cm (rien) à 180°.<br>Image à 90° : [A8.2.webp](docs/img/recette/A8.2.webp).<br>Si le servo de la bibliothèque est resté ancien : la bulle du servo dans la vue 3D affiche « ⚠ Paquet du composant plus ancien que celui du projet : copier le dernier dans la bibliothèque ». | ✅ chemins complets ajoutés dans « Faire » (v487), à revérifier. Cause trouvée v467 : ta bibliothèque contient le servo **2026.11.0** (29/11), dont l'axe du palonnier tourne dans l'autre sens ; le sens de la feuille est venu avec le servo 2026.12.0. Avec l'ancien, le capteur balaie boîte → vers toi → côté vide, et ne voit jamais le mur, d'où ton constat. Le démonstrateur n'avait pas tort (capture de la vraie vue 3D avec le servo 2026.12.0 : boîte à 0°, mur à 90°). Désormais le projet note la version de servo qu'il attend, et la vue 3D signale un paquet trop ancien. Ta feuille du `.projix` est gardée, seule la 3D a été réécrite. Ton constat : ✅ Ça marche pour la boîte marron mais le capteur ne pointe jamais vers le mur, il faut faire faire un 180° au capteur.<br>Du coup c'est idiot si tu retourne le capteur et le mur le capteur ne vois jamais le mur<br>→ noté (18/12), todo priorité 2.2, à faire quand le `.projix` du radar (modifié, non enregistré dans le dossier) sera enregistré. **Fait**<br>**Je ne sais pas fait ce que tu demande. Je prends les composants où et je les copies où ?** |
| A8.3 | Fin de course 3D.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ligne dépassée : le fin de course 3D existe depuis v2026.11.5.484. Ses essais sont en A10.7 à A10.7h et en A21.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ✅ on en fait quoi de cet item ?<br>→ Rien, tu peux l'oublier : ligne écrite avant que le fin de course 3D existe. Close en v2026.11.5.537.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

<!-- #endregion -->

<!-- #region ✅ A9. Tests de la famille NeoPixel : un seul fichier par élément (v2026.11.5.460, point 6 du todo) : traité -->

## A9. Tests de la famille NeoPixel : un seul fichier par élément (v2026.11.5.460, point 6 du todo)

Réponse au point 6 : oui, ton « Neopixel ring » et le « LED ring » sont le même composant (élément `kablix-led-ring`, type `led-ring`, nommé « Anneau NeoPixel » dans la palette).

- Le fichier `Neopixel-ring-pico` (fait main, sans équivalent Uno) doublait `led-ring-pico` : il est rangé dans `A Examiner/`, le nom `led-ring` est gardé.
- Les autres NeoPixel ne sont PAS des doublons : chacun a son propre élément (`neopixel` = 1 pixel, `neopixel-matrix` = matrice, `led-strip` = ruban).
- Le ruban a trois tests (`led-strip`, `led-strip-apa102`, `led-strip-ws2801`) parce qu'il décode trois protocoles différents : ils sont gardés.

| #    | Faire                                                                                                                                                                                                                                                                                                                                              | Attendu                                                              | Résultat |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------- |
| A9.1 | Ouvrir le dossier [`Kablix-mecatronique\A Examiner\testkablix\`](A%20Examiner/testkablix/) : deux fichiers déplacés, `Neopixel-ring-pico.projix` (896 o) et `Neopixel-ring-pico.py` (1 148 o).<br>Les deux scripts de mesure de vitesse ([`scripts\_mesure-pico.mjs`](scripts/_mesure-pico.mjs), [`scripts\_mesure-nets.mjs`](scripts/_mesure-nets.mjs)) vont les lire là.<br>Question : on les garde dans `A Examiner/` ou tu les effaces ? | Ta décision (garder / effacer).                                      | ✅ P2 Garder |
| A9.2 | Ouvrir [`Kablix-mecatronique\testkablix\led-ring-pico.projix`](testkablix/led-ring-pico.projix) + `led-ring-pico.py` (même dossier), lancer la simulation.                                                                                                                                                                                                                            | Chenillard bleu sur l'anneau de 16 LED (une LED allumée qui tourne). | ✅ |
| A9.3 | Question : faut-il aussi renommer les tests `neopixel-*` (1 pixel et matrice) en `led-neopixel-*` pour qu'ils commencent par « LED » ?<br>Aujourd'hui le nom d'un test suit le type du composant (`neopixel`, `neopixel-matrix`).                                                                                                                     | Ta réponse (renommer / laisser).                                     | ✅ P2 renommer |
| A9.4 | Fait v2026.11.5.481 (ta réponse « renommer » en A9.3).<br>Ouvrir [`Kablix-mecatronique\testkablix\led-neopixel-pico.projix`](testkablix/led-neopixel-pico.projix) (programme `led-neopixel-pico.py`, même dossier), lancer la simulation ; idem `led-neopixel-matrix-pico.projix`, puis [`testkablix\Arduino\led-neopixel-uno\led-neopixel-uno.projix`](testkablix/Arduino/led-neopixel-uno/led-neopixel-uno.projix).<br>Les anciens `neopixel-*` n'existent plus (renommés, pas copiés ; jumeaux Pico 2 `led-neopixel-pico2` et `led-neopixel-matrix-pico2` aussi). | Chaque projet s'ouvre avec son programme, sans « fichier introuvable » ; composants aux mêmes places qu'avant. 1 pixel : rouge, vert, bleu à tour de rôle.<br>Matrice : diagonale puis dégradé. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A10. Halos des LED et fin de course : pas encore faits (réponses du 16/12) : traité -->

## A10. Halos des LED et fin de course : pas encore faits (réponses du 16/12)

Tes réponses écrites dans le `todo.md` le 16/12 (priorité du 15/12, points 5 à 10), reportées ici mot pour mot. Ces lots ne sont **pas encore faits** : tu as testé l'état d'avant, d'où « pas de halo » et « pas trouvé ». Rien à tester pour l'instant ; chaque lot livré remplacera sa ligne par de vraies étapes. Tes constats servent d'état de départ.

| #      | Faire                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Attendu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Résultat                                                                                                                                                             |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A10.1  | Halos des LED en dégradé, lot 1 (LED simple), fait en v2026.11.5.469.<br>Ouvrir les deux planches [`Kablix-mecatronique\docs\img\halos-led\avant.webp`](docs/img/halos-led/avant.webp) (flou d'avant) et [`Kablix-mecatronique\docs\img\halos-led\apres.webp`](docs/img/halos-led/apres.webp) (dégradé) et les comparer : six couleurs, de « éteinte » à pleine luminosité, sur fond sombre et sur fond clair.                                                                                                                                                              | Les deux planches sont identiques à l'œil : même taille de halo, même point blanc au centre, même lueur colorée.<br>Si tu vois une différence qui te gêne, la décrire.                                                                                                                                                                                                                                                                                                                                                                                  | ✅ |
| A10.1a | Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\led-3d\led-3d.projix`](docs/exemples/mecanique/led-3d/led-3d.projix) et lancer la simulation (vue 3D inutile).                                                                                                                                                                                                                                                                                                                                                                                    | Sur la feuille, la LED rouge L1 clignote avec son halo ;<br>la verte L2 s'allume et s'éteint progressivement, en douceur comme avant, sans à-coups visibles ;<br>tout juste allumée, elle garde déjà un petit halo.                                                                                                                                                                                                                                                                                                                                        | ✅ |
| A10.1b | Mesure faite par Claude, rien à tester (`node scripts/bench-halos-led.mjs`, rendu logiciel).<br>Images par seconde, flou d'avant → dégradé : 60 LED 60 → 60 ;<br>300 LED qui clignotent 29 → 51 ;<br>300 LED en fondu 17 → 44. La luminosité est en plus arrondie au 1/32 : un fondu redessine 8 fois moins souvent.                                                                                                                                                                                            | `ok` si ça te va.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ✅ |
| A10.2  | Halos, lot 2 : bargraphe et afficheur 7 segments, fait en v2026.11.5.470.<br>Ouvrir [`Kablix-mecatronique\testkablix\7seg-pico.projix`](testkablix/7seg-pico.projix), lancer la simulation ; puis [`Kablix-mecatronique\testkablix\7seg-pico-grove.projix`](testkablix/7seg-pico-grove.projix) et [`Kablix-mecatronique\testkablix\led-bar-pico.projix`](testkablix/led-bar-pico.projix).                                                                                                                                                                                                                       | Chaque segment allumé (chiffres et point décimal) et chaque barre allumée du bargraphe a une lueur de sa couleur qui déborde un peu autour de lui, comme le halo de la LED ; un segment éteint n'en a pas.                                                                                                                                                                                                                                                                                                                                           | ✅ |
| A10.2a | Ouvrir les deux planches [`Kablix-mecatronique\docs\img\halos-segments\avant.webp`](docs/img/halos-segments/avant.webp) (sans halo) et [`Kablix-mecatronique\docs\img\halos-segments\apres.webp`](docs/img/halos-segments/apres.webp) (avec halo) : afficheurs 1, 2 et 4 chiffres en cinq couleurs et à trois luminosités (plein, moitié, faible), trois bargraphes (vert-jaune-rouge, bleu-cyan-jaune-rouge, rouge dégradé), fonds sombre et clair.                                                                                                                               | La lueur se voit sur fond sombre comme sur fond clair, plus faible quand le segment est moins lumineux, et ne gêne pas la lecture du chiffre.<br>Si elle est trop forte, trop faible ou trop large, le dire (un seul réglage à changer).                                                                                                                                                                                                                                                                                                                | ✅ |
| A10.3  | Question du 16/12 : les halos de la LED RGB, de la NeoPixel, de l'anneau, du ruban et de la matrice sont-ils un dégradé ou un flou ?                                                                                                                                                                                                                                                                                                                                                                   | Réponse, vérifiée dans le code : un **flou**, pas un dégradé.<br>LED RGB et NeoPixel : flou SVG (`feGaussianBlur`) ;<br>anneau et ruban : ombre floue CSS (`drop-shadow`) ;<br>matrice : correction du 22/12, elle n'avait **ni flou ni dégradé**, juste un disque plein de la couleur (un flou était prévu dans son dessin mais jamais appliqué) ;<br>LED simple : flou SVG aussi.<br>Depuis la v2026.11.5.471 (lot 3, point 7), tous ces halos sont des **dégradés**, plus aucun flou (LED simple depuis la v.469).<br>Rien à tester : `ok` si la réponse te suffit. | ✅ |
| A10.3a | Halos, lot 3 : LED RVB, NeoPixel, matrice, anneau et ruban en dégradé, fait en v2026.11.5.471.<br>Ouvrir les deux planches [`Kablix-mecatronique\docs\img\halos-pixels\avant.webp`](docs/img/halos-pixels/avant.webp) (flou d'avant) et [`Kablix-mecatronique\docs\img\halos-pixels\apres.webp`](docs/img/halos-pixels/apres.webp) (dégradé) et les comparer : 18 LED RVB, 18 NeoPixel, matrice 8×8, anneau de 16, ruban de 18 ; six couleurs à trois luminosités, fonds sombre et clair.                                                                                         | LED RVB, NeoPixel, anneau et ruban : même aspect à l'œil (taille et force du halo).<br>Matrice : chaque pixel allumé a une lueur douce au lieu d'un disque plein.<br>Si une différence te gêne, la décrire.                                                                                                                                                                                                                                                                                                                                                | ✅ réglé en A10.3c (v2026.11.5.474) — ton constat : ❓ les dégradés (pour les autres aussi) sont limité à la taille du composant. Trés visible sur led-ring. Est-ce qu'on peut modifier ça s'en agrandir les composants. |
| A10.3b | Ouvrir puis lancer la simulation de chacun : [`Kablix-mecatronique\testkablix\rgb-led-pico.projix`](testkablix/rgb-led-pico.projix), `Kablix-mecatronique\testkablix\neopixel-pico.projix`, `Kablix-mecatronique\testkablix\neopixel-matrix-pico.projix`, [`Kablix-mecatronique\testkablix\led-ring-pico.projix`](testkablix/led-ring-pico.projix), [`Kablix-mecatronique\testkablix\led-strip-pico.projix`](testkablix/led-strip-pico.projix).                                                                                                                                                                 | Chaque LED allumée a un halo de sa couleur, plus faible quand elle est moins lumineuse ;<br>une LED éteinte n'en a pas ;<br>l'animation reste fluide.                                                                                                                                                                                                                                                                                                                                                                                                      | ✅ |
| A10.3c | Réponse à A10.3a : oui, corrigé en v2026.11.5.474 sans agrandir les composants (le dessin laisse désormais déborder son halo).<br>Ouvrir [`Kablix-mecatronique\testkablix\led-ring-pico.projix`](testkablix/led-ring-pico.projix) et lancer la simulation ; puis comparer avec la planche refaite [`Kablix-mecatronique\docs\img\halos-pixels\apres.webp`](docs/img/halos-pixels/apres.webp).<br>Vaut aussi pour la LED, la LED RVB, la NeoPixel, la matrice, le ruban, le 7 segments et le bargraphe.                                                                              | Le halo des LED de l'anneau déborde à l'extérieur, en s'estompant, sans coupure nette en carré au bord du composant.<br>Composant de même taille qu'avant ; LED éteintes : aucun dessin en plus autour.                                                                                                                                                                                                                                                                                                                                                 | ✅ |
| A10.4  | Halo dans la vue 3D, fait en v2026.11.5.464.<br>À quoi ça sert : une LED du montage 3D reliée à une LED du schéma (même repère) s'allume dans la vue 3D pendant la simulation.<br>Préalable : le paquet [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\led.kompix`](../Kablix/kompix_editor/components/led.kompix) est dans ta bibliothèque de composants (comme `servo`, `hcsr04`… pour les autres exemples).<br>Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\led-3d\led-3d.projix`](docs/exemples/mecanique/led-3d/led-3d.projix), cliquer « 3D » dans la barre, puis lancer la simulation. | Deux LED de 5 mm côte à côte dans la vue 3D.<br>La rouge (L1) clignote, la verte (L2) s'allume et s'éteint progressivement, au même rythme que sur la feuille ; allumée, chacune s'éclaire de sa couleur avec un halo rond autour, visible sous tous les angles.<br>À l'arrêt de la simulation, les deux redeviennent éteintes.                                                                                                                                                                                                                            | ✅ cause trouvée et corrigée en v2026.11.5.482, voir A10.4c à A10.4e — ton constat du 22/12 : ❌ Ca ne marche pas j'ai des trait rouge à la place des composants. Pourquoi ne met tu pas tous les composants dans la bibliothèque ?<br>J'ai fais kablix ouvrir la bib de compo et posé la led dedans |
| A10.4a | Même projet, simulation lancée, vue 3D ouverte : tourner autour des LED (glisser) et zoomer (molette).                                                                                                                                                                                                                                                                                                                                                                                                 | Le halo reste face à toi, ne cache aucune pièce et ne fait pas ralentir la vue.                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ✅                                                                                                                                                                    |
| A10.4b | Mesure faite par Claude, rien à tester (`node scripts/verify-halo3d.mjs --mesure --gpu`).<br>Images par seconde de la vue 3D, LED qui changent à chaque image, sans halo → avec halo : 1 LED 56 → 56 ;<br>10 LED 57 → 57 ;<br>60 LED 37 → 35 ;<br>300 LED 7,1 → 6,9. Le halo coûte au plus 4 % ; c'est le nombre de pièces 3D qui ralentit la vue, pas le halo.<br>La simulation tourne à part et n'est pas touchée.                                                                                                  | `ok` si ça te va.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ✅                                                                                                                                                                    |
| A10.4c | Réponse à A10.4, rien à faire : les traits rouges sont les cadres d'une pièce dont le paquet manque (ici `led`).<br>Ta LED n'était pas dans la bibliothèque : « Kablix : Ouvrir la bibliothèque de composants » ouvrait le dossier **au-dessus**, [`C:\Users\Frank\AppData\Roaming\Code\User\globalStorage\electropol-fr.kablix\`](file:///C:/Users/Frank/AppData/Roaming/Code/User/globalStorage/electropol-fr.kablix/), au lieu de la bibliothèque, son sous-dossier `kablix_components\`.<br>Tout ce que tu y as copié n'a jamais été lu : `led`, `servo`, `hcsr04`, `hall`, `aimant`, `roue`, `palier`, `engrenage`, `moteur-dc`, `chassis-2-roues`, `led-bar`, `fin-de-course` (`servo`, `hcsr04` et un autre `fin-de-course` sont aussi dans la vraie bibliothèque, d'où les autres exemples 3D qui marchaient).<br>Défaut corrigé en v2026.11.5.482 : la commande ouvre désormais l'explorateur dans `kablix_components\`. | `ok` si l'explication te suffit. | ✅ |
| A10.4d | Recharger la fenêtre, puis Ctrl+Maj+P → « Kablix : Ouvrir la bibliothèque de composants ».<br>Y déplacer les paquets de A10.4c restés dans `electropol-fr.kablix\` (Claude n'y touche pas : ce sont tes fichiers ; attention, [`fin-de-course.kompix`](../Kablix/kompix_editor/components/meca/fin-de-course.kompix) existe aux deux endroits et les deux sont différents, garder le bon).<br>Recharger la fenêtre, puis refaire A10.4. | L'explorateur s'ouvre dans `kablix_components\` (on y voit les `.kompix` déjà installés, [`led.kompix`](../Kablix/kompix_editor/components/led.kompix) ensuite).<br>A10.4 : deux LED dans la vue 3D, plus de cadres rouges. | ✅ |
| A10.4e | Question (ton « pourquoi ne mets-tu pas tous les composants dans la bibliothèque ? ») : les paquets 3D (`led`, `servo`, `hcsr04`, `hall`, `aimant`, `roue`…) ne sont aujourd'hui que dans [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\`](../Kablix/kompix_editor/components/).<br>**[A]** Kablix les embarque et s'en sert quand ta bibliothèque ne les a pas (rien à copier, exemples 3D prêts à l'emploi)<br>**[B]** les publier dans la bibliothèque publique, téléchargeables par le gestionnaire de composants (Béta)<br>**[C]** chaque exemple 3D emporte ses paquets dans son `.projix`, comme les relais de A11. | Ta réponse (A, B, C ou autre). | ✅ A |
| A10.5  | Composant fin de course en 2D, fait en v2026.11.5.472.<br>Dans la palette, taper « fin » dans la recherche, puis poser le composant sur une feuille vide.                                                                                                                                                                                                                                                                                                                                                 | Composant « Fin de course » (Béta) : boîtier noir, poussoir rouge, levier incliné terminé par un galet, deux pattes `1` et `2` en bas, marquage « NO » sur le boîtier.                                                                                                                                                                                                                                                                                                                                                                               | ✅ en 2d                                                                                                                                                              |
| A10.5a | Le sélectionner : propriété « Contact » dans l'inspecteur, passer de « NO (normalement ouvert) » à « NF (normalement fermé) ».                                                                                                                                                                                                                                                                                                                                                                         | Le marquage du boîtier passe de « NO » à « NF ».                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ✅                                                                                                                                                                    |
| A10.5b | Ouvrir [`Kablix-mecatronique\testkablix\Arduino\fin-de-course-uno\fin-de-course-uno.projix`](testkablix/Arduino/fin-de-course-uno/fin-de-course-uno.projix) (contact NO, patte 1 sur D2, patte 2 sur GND), lancer la simulation, ouvrir le moniteur série.<br>Clic maintenu sur le fin de course, puis relâcher.                                                                                                                                                                                                                                                           | Au repos : « repos », LED D13 éteinte. Clic maintenu : levier abaissé, galet jaune, « ACTIONNE », LED D13 allumée.<br>Au relâchement, tout revient au repos.                                                                                                                                                                                                                                                                                                                                                                                            | ✅                                                                                                                                                                    |
| A10.5c | Même projet : Ctrl+clic sur le fin de course, éloigner la souris, puis clic simple dessus.                                                                                                                                                                                                                                                                                                                                                                                                             | Après le Ctrl+clic, il reste actionné (levier abaissé, LED allumée) même souris éloignée. Le clic simple le relâche.                                                                                                                                                                                                                                                                                                                                                                                                                                 | ✅                                                                                                                                                                    |
| A10.5d | Ouvrir [`Kablix-mecatronique\testkablix\fin-de-course-pico.projix`](testkablix/fin-de-course-pico.projix) (contact NF, patte 1 sur GP14, patte 2 sur GND), lancer la simulation.<br>Clic maintenu, puis relâcher.                                                                                                                                                                                                                                                                                                                                 | Logique inversée du NF : au repos le contact conduit (GP14 à 0), le programme affiche « repos » ; actionné, le contact s'ouvre (GP14 à 1), « ACTIONNE » et LED de la carte (GP25) allumée.                                                                                                                                                                                                                                                                                                                                                           | ✅                                                                                                                                                                    |
| A10.5e | Question : le fin de course (dessin 2D sommaire, simulation NO / NF) te convient-il pour sortir du Béta ?<br>Si non, dis ce qui manque (dessin, vue interne, autre).                                                                                                                                                                                                                                                                                                                                      | Ta réponse.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ✅ j'en ai fais un  dans le main aussi                                                                                                                                |
| A10.6  | Fin de course en 3D, paquet Kompix Editor fait en v2026.10.0.132 (Kompix Editor).<br>Ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\fin-de-course.kompix`](../Kablix/kompix_editor/components/meca/fin-de-course.kompix) dans Kompix Editor.                                                                                                                                                                                                                                                                                                       | Pastille « Béta », volume sommaire : boîtier noir (20 × 6,4 × 10 mm) percé de deux trous de fixation traversants, poussoir rouge sur le dessus, levier gris articulé à gauche et incliné vers la droite, galet au bout, deux pattes sous le boîtier.<br>Pièces `boitier`, `poussoir`, `levier`, `levier-galet`, `patte-1`, `patte-2` ; axes `levier`, `fixation-1`, `fixation-2`.<br>Image : [a10-6-fin-de-course-3d.webp](docs/img/recette/a10-6-fin-de-course-3d.webp).                                                                                  | ✅ ton constat du 16/12 (avant le lot) : ❓ Pas trouvé                                                                                                                 |
| A10.6a | Même paquet : propriété « Contact » dans le panneau de gauche.                                                                                                                                                                                                                                                                                                                                                                                                                                         | Liste « NO (normalement ouvert) » / « NF (normalement fermé) », « NO » par défaut.<br>Le volume ne change pas (le contact ne se voit pas en 3D).                                                                                                                                                                                                                                                                                                                                                                                                        | ✅                                                                                                                                                                    |
| A10.6b | Même paquet : bouton « vue Kablix » (icône K de la barre).                                                                                                                                                                                                                                                                                                                                                                                                                                             | Le volume posé comme dans la vue 3D de Kablix (rotations comprises) : boîtier, poussoir, levier et galet ; le galet est **au bout du levier**, peint devant lui (plus derrière).<br>Pour regarder par-dessous : curseur « Élévation (°) » vers le négatif (−40° par exemple), ou glisser la souris vers le haut dans la vue (glisser de côté = tourner) : le dessous du boîtier et les deux pattes apparaissent.<br>Image (par-dessus à 35°, par-dessous à −40°) : [a10-6b-vue-kablix.webp](docs/img/recette/a10-6b-vue-kablix.webp). | ✅ Le galet est bien peint devant mais le bras du servo ne le touche jamais. En 2 D aucune détection en 3d dtection mais galet non  actionné <br>→ noté (23/12), todo priorité 2.2.29. |
| A10.6g | Explication (rien à cliquer) : Kablix montre les volumes `.kompix` dans sa **vue 3D**.<br>L'ancienne « vue Kablix » de Kompix Editor reprenait le dessin à plat de Kablix (œil fixe), qui empilait les pièces et repoussait le galet derrière le levier.<br>Elle pose maintenant les pièces comme la vue 3D de Kablix, avec un lacet et une élévation réglables (curseurs ou glisser). | Lu, compris. | ✅ |
| A10.6c | Volume du fin de course dans Kablix, corrigé en v2026.11.5.518 (P28.14). Rien à copier dans la bibliothèque.<br>L'ancienne étape ouvrait `fin-de-course-uno`, resté en 2D (ton choix [B] en A10.6e) : elle ne pouvait pas marcher.<br>**1.** Dans VS Code, panneau Extensions, cliquer Kablix : la version doit être **2026.11.5**.<br>Si c'est 2026.12.x (sans vue 3D), réinstaller le `.vsix` de la nuit, recharger la fenêtre.<br>**2.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\fin-de-course-3d\fin-de-course-3d.projix`](docs/exemples/mecanique/fin-de-course-3d/fin-de-course-3d.projix).<br>**3.** Cliquer « 3D » dans la barre. | Trois pièces en volume : servo bleu, came rouge et bleue sur son bras, fin de course noir avec son levier et son galet.<br>Aucune boîte rouge. | ✅ |
| A10.6d | Question : le boîtier fait 20 mm de long (ordre de grandeur d'un micro-rupteur du commerce), plus long que le dessin 2D (12,7 mm à l'échelle de la grille) ; les pattes restent aux pastilles du dessin, à 5,08 mm l'une de l'autre.<br>Garder ces cotes, ou caler le boîtier sur le dessin ?                                                                                                                                                                                                             | Ta réponse.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ✅ réponse notée (todo : boîtier calé sur ton dessin) — ta réponse : ❓ on prendra celui que j'ai dessiné |
| A10.6e | Question réécrite le 22/12 (ton « pas compris ») : un projet Kablix n'a de vue 3D que s'il contient un **montage 3D** (où chaque pièce est posée dans l'espace).<br>[`Kablix-mecatronique\testkablix\Arduino\fin-de-course-uno\fin-de-course-uno.projix`](testkablix/Arduino/fin-de-course-uno/fin-de-course-uno.projix) n'a que la feuille 2D, d'où l'absence du bouton « 3D » en A10.6c.<br>Pour voir le fin de course en 3D :<br>**[A]** ajouter un montage 3D aux deux projets de test `fin-de-course-uno` et `fin-de-course-pico` (le fin de course posé seul, levier actionné par le clic comme en 2D)<br>**[B]** laisser ces tests en 2D et faire un exemple 3D à part, [`Kablix-mecatronique\docs\exemples\mecanique\fin-de-course-3d\`](docs/exemples/mecanique/fin-de-course-3d/) (une came tournée par un servo appuie sur le levier).<br>Depuis v2026.11.5.484, [B] existe : voir A10.7.<br>**Réponse à ta question (23/12)** : la vue 3D vient d'un montage rangé dans le `.projix`.<br>Aujourd'hui, un seul chemin :<br>**1.** dans ta CAO (SolidWorks, FreeCAD), assembler les pièces et les nommer `rôle:repère`, le repère étant celui du composant sur la feuille (`servo:S1`, `fdc:S2`, `aimant:A1`), puis exporter en STEP<br>**2.** dans Kablix, enregistrer le projet<br>**3.** dans VS Code, Ctrl+Maj+P « Kompix: Importer un assemblage STEP dans un projet Kablix… », choisir le STEP, puis le `.projix`.<br>Le bouton « 3D » apparaît, même projet ouvert.<br>Limite : un STEP ne dit pas ce qui tourne sur quoi, le montage importé reste donc immobile ; les exemples qui bougent sont fabriqués par un script de Claude.<br>Détail : [`docs/fr/3D-view.md`](docs/fr/3D-view.md), partie « Montage importé d'un STEP ».<br>Essai possible avec [`robot-mini.step`](docs/exemples/mecanique/robot-step/robot-mini.step), dans la copie d'un projet à toi. | Question : ce chemin te suffit-il, ou veux-tu pouvoir mettre un montage fait dans Kompix Editor (`.model3d.json`, avec ses liaisons) dans un projet Kablix ? | ✅ [B] retenu : les tests restent en 2D. Ton constat : ❓ B. Mais comment ajouter une vue 3D à un projet ? |
| A10.6f | Question : le volume (sommaire, fait sans toi) te convient-il pour sortir du Béta, ou le redessines-tu ?                                                                                                                                                                                                                                                                                                                                                                                               | Ta réponse.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ✅ réponse notée (todo : volume en attente de ton dessin, reste Béta) — ta réponse : ❓ je redessine |
| A10.7 | Fin de course actionné dans la vue 3D, fait en v2026.11.5.484.<br>Avant : [`servo.kompix`](../Kablix/kompix_editor/components/meca/servo.kompix), [`aimant.kompix`](../Kablix/kompix_editor/components/meca/aimant.kompix) et [`fin-de-course.kompix`](../Kablix/kompix_editor/components/meca/fin-de-course.kompix) de [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\`](../Kablix/kompix_editor/components/meca/) doivent être dans [`C:\Users\Frank\AppData\Roaming\Code\User\globalStorage\electropol-fr.kablix\kablix_components\`](file:///C:/Users/Frank/AppData/Roaming/Code/User/globalStorage/electropol-fr.kablix/kablix_components/) (voir A10.4d), puis recharger la fenêtre.<br>Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\fin-de-course-3d\fin-de-course-3d.projix`](docs/exemples/mecanique/fin-de-course-3d/fin-de-course-3d.projix), cliquer « 3D », lancer la simulation, ouvrir le moniteur série. | Le palonnier du servo emporte la came (l'aimant rouge et bleu).<br>À 90°, elle touche le galet : le levier s'abaisse sur la feuille, la LED de la carte s'allume, le moniteur série affiche « 90 degres : ACTIONNE ».<br>À 0° et 180° : « repos », LED éteinte. Le levier ne bouge pas dans la vue 3D (normal).<br>Image à 90° : [a10-7-fin-de-course-came.webp](docs/img/recette/a10-7-fin-de-course-came.webp). | ✅ |
| A10.7a | Ancien comportement, remplacé en v2026.11.5.522 (voir A10.7g). Rien à refaire.<br>Même projet, simulation en marche : fermer la vue 3D au moment où le fin de course est actionné.<br>Attendre deux tours, puis clic maintenu sur le fin de course de la feuille. | À la fermeture, il est relâché et le servo ne l'actionne plus (toujours « repos »). Le clic l'actionne comme en A10.5b. | ✅ |
| A10.7b | Question : le fin de course est actionné quand une pièce arrive à 0,5 mm de son levier (choix de Claude), et le levier reste fixe dans la vue 3D.<br>Garder ainsi, changer ce jeu, ou faire aussi basculer le levier en 3D ? | Ta réponse. | ✅ ℹ️ Ta réponse : faire aussi basculer le levier en 3D quand le palonnier du servo le touche.<br>→ fait en v2026.11.5.497, essai en A10.7c. |
| A10.7c | Bascule du levier en 3D, à refaire : le volume manquait, corrigé en v2026.11.5.518.<br>Cause : ta bibliothèque a un fin de course plus récent, mais sans volume. Kablix prend maintenant le sien dans ce cas.<br>**1.** Même projet qu'en A10.6c, vue 3D ouverte.<br>**2.** Lancer la simulation.<br>**3.** Regarder le levier et son galet quand le bras arrive. | Le levier et le galet pivotent de 5° vers le boîtier.<br>Quand le bras repart, ils reviennent au repos.<br>« ACTIONNE » reste stable tant que le bras est là. | ✅ |
| A10.7d | Le bras pousse vraiment le galet, refait en v2026.11.5.521.<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\fin-de-course-3d\fin-de-course-3d.projix`](docs/exemples/mecanique/fin-de-course-3d/fin-de-course-3d.projix).<br>**2.** Cliquer le servo, mettre « Temps de rotation (s/tour) » à `20` (servo lent, pour bien voir).<br>**3.** Cliquer « 3D », tourner la vue pour voir le galet de près.<br>**4.** Lancer la simulation, suivre le bras de 60° à 120°.<br>**5.** Fermer sans enregistrer. | Le galet reste contre le bout du bras : il s'enfonce peu à peu quand le bras arrive, puis revient peu à peu.<br>Bras à l'arrêt à 75° : galet un peu enfoncé, contact encore au repos.<br>Bras à 90° : galet enfoncé, « ACTIONNE », levier abaissé sur la feuille.<br>À 0° et 180° : au repos.<br>Image à 90° : [`docs/img/recette/a10-7d-bras-pousse-galet.webp`](docs/img/recette/a10-7d-bras-pousse-galet.webp). | ✅ mais le bouton rouge ne doit pas traverser la tige<br>→ corrigé en v2026.11.5.537, essai en A21.1. |
| A10.7e | Question : vue 3D fermée, le bras ne peut pas actionner le fin de course ; seule la souris le fait (la feuille seule ne sait pas où sont les pièces).<br>**[A]** garder ainsi<br>**[B]** calculer aussi le contact quand la vue 3D est fermée | Ta réponse. | ✅ ℹ️ Ta réponse : B, calculer aussi le contact quand la vue 3D est fermée.<br>→ fait en v2026.11.5.522, essais en A10.7g et A10.7h. |
| A10.7f | Question : réglages choisis par Claude pour le levier.<br>Le contact bascule à 3° (environ 1 mm de course au galet).<br>Le levier s'arrête à 6,5°, galet contre le boîtier.<br>**[A]** garder ces valeurs<br>**[B]** en donner d'autres | Ta réponse. | ✅ A<br>→ noté, valeurs gardées. |
| A10.7g | Fin de course actionné vue 3D fermée, fait en v2026.11.5.522.<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\fin-de-course-3d\fin-de-course-3d.projix`](docs/exemples/mecanique/fin-de-course-3d/fin-de-course-3d.projix).<br>**2.** Ne pas cliquer « 3D ».<br>**3.** Ouvrir le moniteur série, lancer la simulation.<br>**4.** Bras à 0° ou 180°, clic maintenu sur le fin de course de la feuille. | Bras à 90° : levier abaissé sur la feuille, LED allumée, « ACTIONNE ».<br>Bras à 0° et 180° : « repos », LED éteinte.<br>Étape 4 : la souris l'actionne toujours. | ✅ |
| A10.7h | Ouvrir et fermer la vue 3D en pleine simulation, même projet.<br>**1.** Simulation en marche, cliquer « 3D ».<br>**2.** Fermer la vue 3D quand le fin de course est actionné.<br>**3.** Attendre deux tours. | À l'ouverture, le bras 3D est au même angle que sur la feuille.<br>À la fermeture, le fin de course reste actionné tant que le bras est à 90°.<br>Ensuite, il continue de suivre le bras. | ✅ |
| A10.8 | Paquets 3D embarqués dans Kablix, fait en v2026.11.5.501 (ta réponse [A] en A10.4e).<br>**1.** Ctrl+Maj+P → « Kablix : Ouvrir la bibliothèque de composants ».<br>**2.** Sortir [`led.kompix`](../Kablix/kompix_editor/components/led.kompix) de ce dossier (le poser sur le bureau).<br>**3.** Recharger la fenêtre.<br>**4.** Ouvrir [`C:\- VS Code\Extensions\Kablix-mecatronique\docs\exemples\mecanique\led-3d\led-3d.projix`](docs/exemples/mecanique/led-3d/led-3d.projix), cliquer « 3D », lancer la simulation. | Deux LED dans la vue 3D, pas de cadre rouge : Kablix prend sa propre LED.<br>Elles s'allument comme en A10.4.<br>Remettre ensuite [`led.kompix`](../Kablix/kompix_editor/components/led.kompix) dans la bibliothèque, ou le laisser dehors : les deux marchent. | ✅ |
| A10.8a | Autres exemples 3D, sans rien sortir de la bibliothèque.<br>**1.** Dans VS Code, panneau Extensions, cliquer Kablix : la version doit être **2026.11.5**.<br>Si c'est 2026.12.x (sans vue 3D), réinstaller le `.vsix` de la nuit, recharger la fenêtre.<br>**2.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\radar-ultrason\radar-ultrason.projix`](docs/exemples/mecanique/radar-ultrason/radar-ultrason.projix), cliquer « 3D ».<br>**3.** Même chose avec [`Kablix-mecatronique\docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix`](docs/exemples/mecanique/robot-deux-roues/robot-deux-roues.projix). | Toutes les pièces en volume, aucune en rouge.<br>Pas d'avertissement « paquet plus ancien ». | ✅ |
| A10.8b | Barre de LED allumée en 3D, fait en v2026.11.5.518.<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\barre-led-3d\barre-led-3d.projix`](docs/exemples/mecanique/barre-led-3d/barre-led-3d.projix).<br>**2.** Cliquer « 3D ».<br>**3.** Lancer la simulation. | Les dix segments s'allument un à un, puis s'éteignent, en même temps que sur la feuille.<br>Couleurs : 5 verts, 3 jaunes, 2 rouges, avec un petit halo.<br>Simulation arrêtée : tout est éteint.<br>Image (5 segments allumés) : [`docs/img/recette/a10-8b-barre-allumee.webp`](docs/img/recette/a10-8b-barre-allumee.webp). | ✅ |
| A10.9 | Longueur des pattes d'une seule LED, repris en v2026.11.5.536.<br>Ouvrir [`led.kompix`](../Kablix/kompix_editor/components/led.kompix) change le composant lui-même, donc toutes les LED.<br>Pour une seule LED, passer par le projet :<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\led-3d\led-3d.projix`](docs/exemples/mecanique/led-3d/led-3d.projix), cliquer « 3D ».<br>**2.** Cliquer une LED **dans la vue 3D** (ou sur la feuille).<br>**3.** Dans l'inspecteur, section « Aspect en 3D », mettre « Longueur des pattes (mm) » à `8`.<br>**4.** Ctrl+Z.<br>**5.** Fermer sans enregistrer. | Étape 2 : la LED est sélectionnée sur la feuille, ses propriétés s'affichent.<br>Étape 3 : la valeur de départ est 27.<br>À 8, les pattes de cette LED raccourcissent, celles de l'autre ne changent pas.<br>Étape 4 : elles reprennent leur longueur. | ✅ |
| A10.9a | Boîtier de la LED RVB, repris en v2026.11.5.536 (le reste était ok).<br>**1.** Projet neuf : poser une LED RVB.<br>**2.** La cliquer, ouvrir la section « Aspect en 3D ».<br>**3.** Passer le boîtier de diffusant à transparent, puis revenir. | Le dessin de la feuille change aussitôt.<br>Transparent : le boîtier s'efface, on voit mieux l'intérieur.<br>Diffusant : le dessin d'avant revient. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A11. Relais SANYOU SRD simulé dans Kablix (v2026.11.5.468) : traité -->

## A11. Relais SANYOU SRD simulé dans Kablix (v2026.11.5.468)

À quoi ça sert : le relais SRD de Kompix Editor (recette K21) est simulé avec sa vraie bobine (0,36 W, soit 69 Ω à 5 V) et son seuil de collage (75 % de la tension, 3,75 V à 5 V), au lieu de passer pour un OMRON (0,2 W, 80 %).

- Les deux projets de test emportent le paquet : rien à copier dans la bibliothèque.
- Sur chaque feuille : Rl1 = SRD commandé, LED L1 sur son contact NO ; Rl2 = SRD sous 3,9 V ; Rl3 = OMRON sous 3,9 V ; Rl4 = SRD sous 3,6 V.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A11.1 | Ouvrir [`Kablix-mecatronique\testkablix\Arduino\relais-srd-uno\relais-srd-uno.projix`](testkablix/Arduino/relais-srd-uno/relais-srd-uno.projix) + `relais-srd-uno.ino` (même dossier), lancer la simulation. | L1 clignote avec le claquement de Rl1.<br>Rl2 (SRD, 3,9 V) est collé ; Rl3 (OMRON, 3,9 V) et Rl4 (SRD, 3,6 V) ne collent pas et sont signalés « Tension de bobine trop faible ». | ✅ |
| A11.2 | Même projet, à l'arrêt : sélectionner Rl2 et regarder l'inspecteur. | Pastille « Béta ». La tension de bobine se choisit dans une liste (3, 5, 6, 9, 12, 24 V), réglée sur 5. | ✅ |
| A11.3 | À l'arrêt, régler l'alimentation de Rl2 (`Alim1`) à 3,7 V dans l'inspecteur, relancer. | Rl2 ne colle plus (3,7 V est sous les 3,75 V de collage). Remettre 3,9 V : il recolle. | ✅ |
| A11.4 | Ouvrir [`Kablix-mecatronique\testkablix\relais-srd-pico.projix`](testkablix/relais-srd-pico.projix) + `relais-srd-pico.py` (même dossier), lancer. | Même chose qu'en A11.1 côté Pico : L1 clignote, Rl2 collé, Rl3 et Rl4 « Tension de bobine trop faible ». | ✅ |
| A11.5 | Question : le dessin du SRD garde « 5VDC » écrit même si tu choisis 12 V dans Kablix.<br>On fait suivre l'inscription (comme dans Kompix Editor, K21.3) ou ça te va ? | Ta réponse. | ✅ oui on fait suivre valeurs 3, 5,6,9,12,15,18,24,48,60 V <br>→ inscription faite (v493, A11.6) ; liste élargie : todo priorité 2.2.31. |
| A11.6 | Ouvrir [`Kablix-mecatronique\testkablix\Arduino\relais-srd-uno\relais-srd-uno.projix`](testkablix/Arduino/relais-srd-uno/relais-srd-uno.projix), à l'arrêt sélectionner Rl2, régler sa tension de bobine à 12 dans l'inspecteur, puis à 24, puis remettre 5. | L'inscription du boîtier devient « 12VDC », puis « 24VDC », puis « 5VDC ». « SRD » ne change pas. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A12. Contrôle du code sur un programme Pico (v2026.11.5.523) : traité -->

## A12. Contrôle du code sur un programme Pico (v2026.11.5.523)

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A12.1 | Ruban plus long que ce que pilote le programme.<br>**1.** Ouvrir [`Kablix-mecatronique\testkablix\led-strip-apa102-pico.projix`](testkablix/led-strip-apa102-pico.projix) + `led-strip-apa102-pico.py` (même dossier).<br>**2.** Dans VS Code, barre du bas, vérifier que le `.py` est en « CRLF ».<br>**3.** Cliquer le ruban, mettre le nombre de LED à 60.<br>**4.** Lancer la simulation.<br>**5.** Fermer sans enregistrer. | Le ruban est encadré en rouge.<br>Le message dit que le code pilote 30 LED mais que le ruban en compte 60. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A13. Fiches d'aide : propriétés exactes (v2026.11.5.524) : traité -->

## A13. Fiches d'aide : propriétés exactes (v2026.11.5.524)

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A13.1 | Fiche de l'écran OLED.<br>**1.** Poser un « Écran OLED (SSD1306) » sur la feuille.<br>**2.** Ouvrir sa fiche d'aide depuis l'inspecteur. | Deux tableaux de broches : I²C et SPI.<br>La propriété `pins` (Interface) est décrite. | ✅ |
| A13.2 | Fiche du servo.<br>**1.** Poser un servomoteur.<br>**2.** Ouvrir sa fiche d'aide.<br>**3.** Comparer le tableau « Propriétés » à l'inspecteur. | Les deux impulsions et le temps de rotation sont dans la fiche.<br>Mêmes valeurs de départ : 500, 2500 et 2. | ✅ |
| A13.3 | Fiche du bouton poussoir.<br>**1.** Poser un bouton poussoir.<br>**2.** Ouvrir sa fiche d'aide. | Une seule propriété : la couleur.<br>Plus de texte sous le bouton ni de raccourci clavier. | ✅ |
| A13.4 | Question : certaines fiches renvoient à une autre (celle du GBF cite l'alimentation).<br>Dans l'aide contenue dans un paquet `.kompix`, ces liens ont été retirés de neuf composants, le texte est resté.<br>Que faire ?<br>**[A]** Laisser sans lien.<br>**[B]** Remettre les liens vers les autres fiches. | [A] : aucun lien mort dans un paquet utilisé seul.<br>[B] : un clic passe d'une fiche à l'autre dans Kablix. | ✅ A<br>→ noté, rien à changer. |

<!-- #endregion -->

<!-- #region ✅ A14. Boutons de la barre de simulation (v2026.11.5.528) : traité -->

## A14. Boutons de la barre de simulation (v2026.11.5.528)

Point P30.1. Avant de commencer : installer un Kablix à jour (v2026.11.5.528 ou plus), puis recharger la fenêtre de VS Code.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A14.1 | Bouton des explications de défaut.<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\led-3d\led-3d.projix`](docs/exemples/mecanique/led-3d/led-3d.projix).<br>**2.** Regarder la barre en haut à gauche de la feuille : le triangle est le dernier bouton. | Bouton entièrement rouge, triangle jaune par-dessus.<br>Ni contour, ni blanc autour. | ✅ |
| A14.2 | **1.** Cliquer ce bouton.<br>**2.** Le recliquer.<br>**3.** Fermer sans enregistrer. | Étape 1 : il s'assombrit, les explications sont masquées.<br>Étape 2 : il redevient rouge vif. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A15. Bouton de la vue 3D (v2026.11.5.529) : traité -->

## A15. Bouton de la vue 3D (v2026.11.5.529)

Point P30.2. Avant de commencer : installer un Kablix à jour (v2026.11.5.529 ou plus), puis recharger la fenêtre de VS Code. Partout dans cette recette, « cliquer « 3D » » désigne ce bouton.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A15.1 | Ton dessin sur le bouton.<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\led-3d\led-3d.projix`](docs/exemples/mecanique/led-3d/led-3d.projix).<br>**2.** Regarder la barre du haut, à droite du « T ».<br>**3.** Cliquer ce bouton.<br>**4.** Fermer sans enregistrer. | Étape 2 : ton cube bleu entre deux flèches jaunes remplace le texte « 3D ».<br>Même taille que les icônes voisines.<br>Étape 3 : la vue 3D s'ouvre. | ✅ |
| A15.2 | Ouvrir [`Kablix-mecatronique\testkablix\led-pico.projix`](testkablix/led-pico.projix), un projet sans montage 3D. | Le bouton n'est pas dans la barre. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A16. Palonnier du servo, inscriptions nettes en 3D (v2026.11.5.530) : traité -->

## A16. Palonnier du servo, inscriptions nettes en 3D (v2026.11.5.530)

Points P30.3 et P30.6. Avant de commencer : installer un Kablix à jour (v2026.11.5.530 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A16.1 | Le mot « palonnier ».<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\bras-servo-aimant\bras-servo-aimant.projix`](docs/exemples/mecanique/bras-servo-aimant/bras-servo-aimant.projix).<br>**2.** Cliquer le servo et lire ses propriétés.<br>**3.** Dérouler la liste « Palonnier ». | Étape 2 : la propriété s'appelle « Palonnier », plus « Bras ».<br>Étape 3 : « Palonnier simple », « Palonnier double », « Palonnier en croix ». | ✅ |
| A16.2 | Même projet.<br>**1.** Cliquer « 3D ».<br>**2.** Lancer la simulation.<br>**3.** Zoomer sur le capteur à effet Hall. | Étape 2 : le palonnier et son aimant tournent comme avant.<br>Étape 3 : inscriptions nettes, aucun angle qui déborde. | ✅ |
| A16.3 | **1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\radar-ultrason\radar-ultrason.projix`](docs/exemples/mecanique/radar-ultrason/radar-ultrason.projix).<br>**2.** Cliquer « 3D ».<br>**3.** Zoomer sur la carte du HC-SR04. | Inscriptions nettes, aucun angle qui déborde. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A17. Barrettes de broches des Pico en 3D (v2026.11.5.532) : traité -->

## A17. Barrettes de broches des Pico en 3D (v2026.11.5.532)

Point P30.8, partie Kablix (la partie Kompix Editor est en K61). Avant de commencer : installer un Kablix à jour (v2026.11.5.532 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A17.1 | **1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\picow-3d\picow-3d.projix`](docs/exemples/mecanique/picow-3d/picow-3d.projix).<br>**2.** Cliquer « 3D ».<br>**3.** Cliquer la Pico W sur la feuille et lire ses propriétés, section « Aspect en 3D ». | Étape 2 : la carte est nue, sans broche, à côté d'une LED rouge.<br>Étape 3 : « Barrettes de broches » vaut « Sans barrettes ». | ✅ |
| A17.2 | Même projet, vue 3D ouverte.<br>**1.** Choisir « Barrettes soudées, broches vers le bas ».<br>**2.** Tourner la vue pour voir le dessous. | Deux barrettes noires à broches dorées apparaissent aussitôt sous la carte.<br>La carte n'a pas bougé.<br>Sur la feuille, le dessin et les fils n'ont pas changé. | ✅ |
| A17.3 | Même projet.<br>**1.** Appuyer sur Ctrl+Z.<br>**2.** Appuyer sur Ctrl+Y. | Étape 1 : les barrettes disparaissent.<br>Étape 2 : elles reviennent. | ✅ |
| A17.4 | Même projet, barrettes soudées.<br>**1.** Lancer la simulation.<br>**2.** L'arrêter, puis fermer sans enregistrer. | La LED clignote sur la feuille et en 3D. | ✅ |
| A17.5 | **1.** Ouvrir [`Kablix-mecatronique\testkablix\led-pico.projix`](testkablix/led-pico.projix).<br>**2.** Cliquer la carte et lire ses propriétés. | La propriété « Barrettes de broches » est là aussi.<br>Ce projet n'a pas de montage 3D : la changer ne modifie rien sur la feuille. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A18. Bouton « Recadrer » de la feuille (v2026.11.5.533) : traité -->

## A18. Bouton « Recadrer » de la feuille (v2026.11.5.533)

Point P30.9. Avant de commencer : installer un Kablix à jour (v2026.11.5.533 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A18.1 | **1.** Ouvrir [`Kablix-mecatronique\testkablix\led-pico.projix`](testkablix/led-pico.projix).<br>**2.** Regarder la barre de dessin, à droite de la feuille. | Le bouton qui recadre la vue montre quatre coins et un œil, comme dans Kompix Editor.<br>L'ancienne cible rouge a disparu.<br>L'icône a la même taille que ses voisines. | ✅ |
| A18.2 | Même projet.<br>**1.** Zoomer fort, puis déplacer la feuille.<br>**2.** Cliquer ce bouton. | Tout le montage revient dans la vue, comme avant. | ✅ |
| A18.3 | Question : le cube de la vue 3D a son propre bouton de recadrage, une cible.<br>Il est identique dans Kablix et dans Kompix Editor.<br>Que veux-tu ?<br>**[A]** Garder la cible.<br>**[B]** Y mettre aussi les quatre coins et l'œil, dans les deux logiciels. | Ta réponse : A ou B. | ✅ B |

<!-- #endregion -->

<!-- #region ✅ A19. Relais SRD : NO en haut, NF en bas (v2026.11.5.535) : traité -->

## A19. Relais SRD : NO en haut, NF en bas (v2026.11.5.535)

Point P30.13, côté Kablix. Avant de commencer : installer un Kablix à jour (v2026.11.5.535 ou plus), puis recharger la fenêtre de VS Code.

Faire A19.1 en premier : le relais SRD de ta bibliothèque Kablix passe avant celui du projet, et c'est encore l'ancien (`2026.12.2`). Ne pas enregistrer les projets.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A19.1 | Ajouter à la bibliothèque de Kablix le paquet [`kompix_editor\components\relais-srd.kompix`](../Kablix/kompix_editor/components/relais-srd.kompix), à la place de l'ancien. | Le relais SRD de la bibliothèque est en version `2026.12.4`. | ✅                                                               |
| A19.2 | **1.** Ouvrir [`Kablix-mecatronique\testkablix\Arduino\relais-srd-uno\relais-srd-uno.projix`](testkablix/Arduino/relais-srd-uno/relais-srd-uno.projix).<br>**2.** Regarder Rl1, en haut à droite : survoler ses deux pattes de droite. | NO est en haut, NF en bas.<br>Le fil vert de la LED part de NO, sans biais.<br>Les composants sont à leur place habituelle. | ✅ |
| A19.3 | Même projet.<br>Lancer la simulation. | L1 s'allume quand Rl1 colle et s'éteint quand il retombe.<br>Rl2 colle ; Rl3 et Rl4 ne collent pas, comme en A11.1. | ✅ |
| A19.4 | Même projet, à l'arrêt.<br>**1.** Déplacer le bout du fil vert de NO vers NF, sur Rl1.<br>**2.** Relancer la simulation.<br>**3.** Fermer sans enregistrer. | C'est l'inverse : L1 est allumée quand Rl1 est au repos, éteinte quand il colle. | ✅ |
| A19.5 | Mêmes essais que A19.2 et A19.3 avec [`Kablix-mecatronique\testkablix\relais-srd-pico.projix`](testkablix/relais-srd-pico.projix). | Même résultat sur le Pico. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A20. Vue 3D : atteindre un composant, LED RVB (v2026.11.5.536) : traité -->

## A20. Vue 3D : atteindre un composant, LED RVB (v2026.11.5.536)

Point P30.17. Avant de commencer : installer un Kablix à jour (v2026.11.5.536 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A20.1 | **1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\led-rvb-3d\led-rvb-3d.projix`](docs/exemples/mecanique/led-rvb-3d/led-rvb-3d.projix).<br>**2.** Cliquer « 3D ». | Le panneau s'ouvre dans le coin où il cache le moins les deux LED.<br>En 3D : à gauche une LED blanche laiteuse à longues pattes, à droite une LED transparente à pattes courtes.<br>Sur la feuille, l'intérieur de L2 se voit nettement mieux que celui de L1. | ✅ |
| A20.2 | Même projet, vue 3D ouverte.<br>**1.** Cliquer la LED laiteuse dans la vue 3D.<br>**2.** Dans « Aspect en 3D », la passer en transparent.<br>**3.** Ctrl+Z. | Étape 1 : L1 est sélectionnée sur la feuille.<br>Étape 2 : elle seule change, sur la feuille et en 3D.<br>Étape 3 : elle redevient laiteuse. | ✅ |
| A20.3 | Même projet.<br>**1.** Glisser dans la vue 3D en partant d'une LED.<br>**2.** Déplacer le panneau par son titre, le fermer, le rouvrir. | Étape 1 : la vue tourne, la sélection ne change pas.<br>Étape 2 : le panneau revient où tu l'avais mis. | ✅ |
| A20.4 | Même projet.<br>Lancer la simulation, vue 3D ouverte. | Les deux LED passent ensemble au rouge, au vert, au bleu, puis au blanc. | ✅ |

<!-- #endregion -->

<!-- #region ✅ A21. Fin de course en 3D : le bouton rouge suit la tige (v2026.11.5.537) : traité -->

## A21. Fin de course en 3D : le bouton rouge suit la tige (v2026.11.5.537)

Point P30.18. Avant de commencer : installer un Kablix à jour (v2026.11.5.537 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| #     | Faire | Attendu | Résultat |
| ----- | ----- | ------- | -------- |
| A21.1 | **1.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\fin-de-course-3d\fin-de-course-3d.projix`](docs/exemples/mecanique/fin-de-course-3d/fin-de-course-3d.projix).<br>**2.** Cliquer le servo, mettre « Temps de rotation (s/tour) » à `20`.<br>**3.** Cliquer « 3D », s'approcher du bouton rouge, vue de dessus.<br>**4.** Lancer la simulation, suivre le bras de 60° à 120°. | Au repos, le bouton rouge touche la tige sans la traverser.<br>Quand le bras pousse, il rentre dans le boîtier, toujours sous la tige.<br>Quand le bras repart, il ressort.<br>Image au repos : [`docs/img/recette/a21-1-poussoir-repos.webp`](docs/img/recette/a21-1-poussoir-repos.webp).<br>Image à 90° : [`docs/img/recette/a21-1-poussoir-enfonce.webp`](docs/img/recette/a21-1-poussoir-enfonce.webp). | ✅ |

<!-- #endregion -->

---

# B. Kompix Editor

La recette détaillée de la visionneuse et de l'éditeur est la partie [K](#k-kompix-editor--validation-complète-de-léditeur-ex-testsmd) plus bas (ex-`kompix_editor\Tests.md`). Ce chapitre couvre ce qui n'y est pas.

<!-- #region ✅ B1. Bibliothèque mécanique ([`kompix_editor\components\meca\`](../Kablix/kompix_editor/components/meca/)) : traité -->

## B1. Bibliothèque mécanique (`kompix_editor\components\meca\`)

À ouvrir : [`kompix_editor\components\meca\`](../Kablix/kompix_editor/components/meca/)

Ouvrir chaque paquet (clic dans l'explorateur), tourner, cocher Axes.

| #     | Faire | Attendu                                                                                                                                                                                                     | Résultat                                                                                                                                        |
| ----- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| B1.1  | Ouvrir [`kompix_editor\components\meca\servo.kompix`](../Kablix/kompix_editor/components/meca/servo.kompix), tourner la vue, cocher Axes. | Axes `horn`, `fixation-1`, `fixation-2`.                                                                                                                                                                    | ✅                                                                                                                                               |
| B1.2  | Ouvrir [`kompix_editor\components\meca\moteur-dc.kompix`](../Kablix/kompix_editor/components/meca/moteur-dc.kompix), tourner la vue, cocher Axes. | Axes `arbre`, `fixation-1`, `fixation-2`.                                                                                                                                                                   | ✅                                                                                                                                               |
| B1.3  | Ouvrir [`kompix_editor\components\meca\roue.kompix`](../Kablix/kompix_editor/components/meca/roue.kompix), tourner la vue, cocher Axes. | Propriété `diametre` (30-200, défaut 65), le volume suit ; axe `moyeu`.                                                                                                                                     | ✅                                                                                                                                               |
| B1.4  | Ouvrir [`kompix_editor\components\meca\engrenage.kompix`](../Kablix/kompix_editor/components/meca/engrenage.kompix), tourner la vue, cocher Axes. | Propriétés `dents` (8-200), `epaisseur`, `alesage`, le volume suit ; axe `moyeu`.                                                                                                                           | ✅                                                                                                                                               |
| B1.5  | Ouvrir [`kompix_editor\components\meca\aimant.kompix`](../Kablix/kompix_editor/components/meca/aimant.kompix), tourner la vue, cocher Axes. | Sud bleu en bas, nord rouge en haut ; axe `pose`.                                                                                                                                                           | ✅                                                                                                                                               |
| B1.6  | Ouvrir [`kompix_editor\components\meca\roulement.kompix`](../Kablix/kompix_editor/components/meca/roulement.kompix), `kompix_editor\components\meca\palier.kompix`, tourner la vue, cocher Axes. | Axe `alesage`. Bibliothèque mécanique : « Roulement » (« Ball bearing » en anglais), plus de « Palier ».<br>Un montage qui nomme encore `palier` s'ouvre sans erreur ; enregistré, le fichier dit `roulement`. | ✅                                                                                                                                               |
| B1.7  | Dérouler le tableau « B1.7 en détail » ci-dessous. | Pas à pas dans le tableau « B1.7 en détail » ci-dessous (B1.7a à B1.7h) : le châssis seul, puis un assemblage châssis + moteur TT + roue fait de zéro.                                                      | ✅ réécrite v2026.10.0.112 (Kompix Editor), à refaire (tableau B1.7 en détail) — ton constat : ❓ Je ne sais tjs pas comment faire un assemblage |
| B1.8  | Ouvrir [`kompix_editor\components\meca\hcsr04.kompix`](../Kablix/kompix_editor/components/meca/hcsr04.kompix), tourner la vue, cocher Axes. | Axe `faisceau`.                                                                                                                                                                                             | ✅                                                                                                                                               |
| B1.10 | Question : dimensions des pièces mécaniques choisies sans toi. | Dimensions choisies sans Frank : à valider (points 35 et 45 du `todo.md` de Kompix Editor).                                                                                                                 | ✅ ℹ️ Ta réponse : pour les dimensions on partira en mm pour les pièces les unes par rapport aux autres                                          |

Ligne B1.9 (capteur Hall) retirée : elle se juge en K42.6 et K42.7. Copie des lignes retirées : [`Kablix-mecatronique\A Examiner\recette-lignes-redondantes-v519.md`](A%20Examiner/recette-lignes-redondantes-v519.md).

<!-- #endregion -->

<!-- #region ✅ B1.7 en détail — châssis 2 roues, puis un assemblage fait de zéro : traité -->

### B1.7 en détail — châssis 2 roues, puis un assemblage fait de zéro

Un assemblage se fait dans un fichier `.model3d.json` : on y insère les composants depuis le panneau Bibliothèque, puis on les accroche l'un à l'autre avec les boutons « Contraindre » et « Liaison » de la barre au-dessus de la vue. Les étapes a à c se font dans le paquet du châssis seul, d à h dans un assemblage neuf.

| #     | Faire                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Attendu                                                                                                                                                                                                                                                                                | Résultat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1.7a | Dans l'explorateur de VS Code, clic sur [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>Cocher « Axes » dans la barre. Tourner la vue (glisser gauche) pour voir le dessous.                                                                                                                                                                                                                                                                                                          | Plaque, quatre équerres de 3 mm sous la plaque (elles tiendront les moteurs TT, dont les trous de vis sont parallèles à l'arbre), découpe du servo à l'avant.<br>Liste des axes à gauche : 18 axes, chacun avec « Porté par » et le nom de sa pièce (plaque ou équerre).                  | ✅ C'est difficile il faut revoir les contrainte et liaison. Quand je clique sur contraindre je dois choisir face, arrête, trou ou bout d'arrêt et pas facile de désigner quel bout d'arrête. Typiquement pour un angle il y en a 3 il faut ajouter un appui sur espace pour passer de l'un à l'autre. Une fois la contrainte appliquée,<br>→ noté (18/12) : touche Espace pour passer d'un repère candidat au suivant, todo priorité 2.2, à faire. Ta phrase s'arrête à « Une fois la contrainte appliquée, » : la finir ici.<br>→ fait en v2026.10.0.126, essai en K26.<br>Impossible sur le modele en cours. Il dit que la contrainte (milieur d'arrête) demande une rotation d'un quart de tours. Ca doit s'applique qqs l'angle initial des plaques<br>→ fait en v2026.10.0.137, essai en K33. |
| B1.7b | Clic sur l'équerre intérieure gauche (`equerre-gauche-int`) dans la vue ou dans la liste « Pièces ».<br>Dans l'inspecteur à gauche, bouton « Ajouter un axe ».<br>Survoler, sans cliquer, un des deux trous de cette équerre.<br>Échap.                                                                                                                                                                                                                                                                | Repère jaune en cercle et bulle « cercle Ø 3 mm », au même endroit que la bille de l'axe existant `moteur-gauche-fixation-1` (ou `-2`).<br>Échap sort du mode sans rien créer.                                                                                                            | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| B1.7c | Toujours dans le châssis : clic sur la plaque, « Ajouter un axe », survoler un des quatre côtés du dessus de la plaque.<br>Échap.                                                                                                                                                                                                                                                                                                                                                                | Bulle « milieu d'arête », repère jaune au milieu du côté (là où sont les axes `bord-avant`, `bord-gauche`…).                                                                                                                                                                           | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| B1.7d | Fermer le châssis.<br>Barre d'activité à gauche de VS Code : icône cube « Kompix Editor » → vue « Démarrer » → « Nouveau volume 3D ».<br>Enregistrer [`essai-chassis.model3d.json`](../Kablix/kompix_editor/components/meca/essai-chassis.model3d.json) dans un dossier jetable.                                                                                                                                                                                                                                                                                          | La visionneuse s'ouvre sur un volume vide ; panneau Bibliothèque à gauche avec les groupes Mécanique, Cartes, Électronique.                                                                                                                                                            | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| B1.7e | Groupe Mécanique : double-clic sur « Châssis 2 roues », puis sur « Motoréducteur TT », puis sur « Roue de robot ».<br>Cocher « Axes ».                                                                                                                                                                                                                                                                                                                                                           | Trois pièces dans la liste « Pièces » : châssis à l'origine, moteur et roue posés à côté (décalés, pas encore montés).                                                                                                                                                                 | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| B1.7f | Monter le moteur : bouton « Contraindre » de la barre.<br>Premier clic = pièce qui bouge : le bord d'un trou de vis du moteur (bulle « cercle Ø 3 mm »), sur la face du moteur qui doit toucher l'équerre.<br>Second clic = pièce fixe : le bord du trou correspondant de l'équerre intérieure gauche, côté moteur.<br>Dans le panneau d'étapes en bas de la vue : type « Trou sur trou », Décalage 0, bouton « Appliquer ».<br>Recommencer avec le second trou du moteur et le second trou de l'équerre. | Après le premier : le moteur saute contre l'équerre, les deux trous confondus (les quarts de tour se font tout seuls).<br>Après le second : rien ne bouge, l'autre paire de trous est déjà concordante.<br>Le moteur est sous la plaque, arbre vers l'extérieur.<br>Ctrl+Z défait chaque geste. | ✅ mais dans la bulle (par exemple cercle 3mm) on doit aussi avoir le nom du composant<br>→ fait en v2026.10.0.123 (« cercle Ø 3 mm — moteur ») : à revoir avec K23. OK                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| B1.7g | Monter la roue : bouton « Liaison » de la barre.<br>Premier clic = bille de l'axe `moyeu` de la roue.<br>Second clic = bille de l'axe `roue-gauche` du châssis (centre de roue prévu, hors du châssis).<br>Dans le panneau d'étapes : type « Pivot », bouton « Appliquer ».                                                                                                                                                                                                                            | La roue vient au bout de l'arbre du moteur, hors du châssis, sans toucher la plaque ni les équerres (case « Collisions » : aucune paire roue / châssis). ⛓ à côté de la roue dans la liste.<br>Déplacer le châssis (flèche X) → moteur et roue suivent.                                   | ✅ mais comment sont posées les billes et j'ai 2 colisions<br>→ noté (18/12) : explication de la pose des billes et examen des 2 collisions, todo priorité 2.2 → fait en v2026.10.0.127, explication et essai en K27.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| B1.7h | Revenir à [`chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>Palette de commandes (Ctrl+Maj+P) : « Kompix: Exporter la pièce pour la découpe laser (SVG/DXF) », choisir la plaque, enregistrer un `.svg` jetable ; puis « Kompix: Exporter en STL pour l'impression 3D », même pièce.<br>Ouvrir les deux fichiers (navigateur pour le SVG, Bambu Studio pour le STL).                                                                                                                                                     | Contour complet de la plaque : aucune matière manquante autour de la découpe du servo, lumières des équerres et trous présents.                                                                                                                                                        | ✅ mais il faut ajouter uen menu hamburger avec les différentes fonctionnalitées. Le nom par défaut doit être le même (chassis-2-roues) mettre le 3mf par defaut pour l'impression. L'export tient il compte du fait que le laser enlève de la matière (plus de jeux) ?<br>→ menu ☰ et nom par défaut faits en v2026.10.0.125 (K25) ; 3MF par défaut en attente (Kompix Editor n'écrit pas encore de 3MF) ; trait du laser non compensé, réponse et choix en K25.11.<br>Pour le nommage des exports : export total le nom de l'ensemble ex chassis-2-roues si partiel le nom de la piece en plus ex chassis-2-roues-plaque                                                                                                                               |

<!-- #endregion -->

<!-- #region ✅ B2. Composants électroniques en 3D ([`kompix_editor\components\`](../Kablix/kompix_editor/components/), tous Béta) : traité -->

## B2. Composants électroniques en 3D (`kompix_editor\components\`, tous Béta)

À ouvrir : [`kompix_editor\components\`](../Kablix/kompix_editor/components/)

Pour chacun : ouvrir, tourner, comparer le dessin 2D et les pattes à Kablix (case « Vue Kablix »), changer les propriétés s'il y en a, Ctrl+Z, Ctrl+S, rouvrir (valeur gardée). Paquet calculé : volume en lecture seule, panneaux « Propriétés » et « Dessin ».

| #     | Faire                                                                                                                                                                                                          | Propriétés et attendu                                                                                                                     | Résultat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| B2.1  | Ouvrir [`kompix_editor\components\led-ring.kompix`](../Kablix/kompix_editor/components/led-ring.kompix) (gestes en tête de B2).                                                                                                                                      | Couronne Ø 68, 16 LED, GND/VCC/DIN/DOUT. « Essai des LED » : arc-en-ciel, LED 0 rouge.                                                    | ✅ corrigé v2026.10.0.111 (Kompix Editor), à revérifier : chaque LED porte un hublot rond Ø 3,3 ; à l'« Essai des LED », seul le hublot s'allume, le boîtier reste blanc — ton constat : ✅ faire le hublot de la led |
| B2.2  | Ouvrir [`kompix_editor\components\neopixel-matrix.kompix`](../Kablix/kompix_editor/components/neopixel-matrix.kompix) (gestes en tête de B2).                                                                                                                               | Carte de 65 mm, 64 LED. Essai des LED.                                                                                                    | ✅ corrigé v2026.10.0.111 (Kompix Editor), à revérifier : chaque LED porte un hublot rond Ø 3,3 ; à l'« Essai des LED », seul le hublot s'allume, le boîtier reste blanc — ton constat : ✅ faire le hublot de la led |
| B2.3  | Ouvrir [`kompix_editor\components\neopixel.kompix`](../Kablix/kompix_editor/components/neopixel.kompix) (gestes en tête de B2).                                                                                                                                      | LED 5050, 4 pattes. Essai des LED (1 LED).                                                                                                | ✅ corrigé v2026.10.0.111 (Kompix Editor), à revérifier : chaque LED porte un hublot rond Ø 3,3 ; à l'« Essai des LED », seul le hublot s'allume, le boîtier reste blanc — ton constat : ✅ faire le hublot de la led |
| B2.4  | Ouvrir [`kompix_editor\components\led-strip.kompix`](../Kablix/kompix_editor/components/led-strip.kompix) (gestes en tête de B2).                                                                                                                                     | Nombre de LED, protocole (APA102 → 4 pattes, « Ordre des couleurs » en WS2801 seulement).<br>Défaut connu : 12 LED au lieu de 10 (point 29). | ✅ corrigé v2026.10.0.113 (Kompix Editor), à revérifier : en 3D, un ruban noir continu en spirale (10 mm de large, 60 LED/m), et dessus, à plat et alignée, une NeoPixel 5050 blanche par LED avec son hublot (seul allumé à l'« Essai des LED ») ; LED 0 en haut, à l'extérieur, près de la connectique. Il reste une forme calculée (nombre de LED réglable) : choix [A]/[B] dans le todo — ton constat : ❌ ne s'aouvre pas comme les autres. on ne doit pas voir des carrés tournés mais une spirale continu avec dessus les carrés des LED. faire le hublot de la led et mettre le substrat (rubant) d'une autre couleur. en clair une neopixel dupliqué sur un ruban en spirale |
| B2.5  | Ouvrir [`kompix_editor\components\7seg.kompix`](../Kablix/kompix_editor/components/7seg.kompix) (gestes en tête de B2).                                                                                                                                          | `digits` 1/2/4, `color`, `common`, `colon` (4 chiffres seulement). Segments éteints dans l'essai : normal.                                | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| B2.6  | Ouvrir [`kompix_editor\components\lcd.kompix`](../Kablix/kompix_editor/components/lcd.kompix) (gestes en tête de B2).                                                                                                                                           | `pins` i2c/full × `lcdSize` 16x2/20x4 : quatre dessins et jeux de pattes ; PCF8574 au dos en I²C.                                         | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| B2.7  | Ouvrir [`kompix_editor\components\led-bar.kompix`](../Kablix/kompix_editor/components/led-bar.kompix) (gestes en tête de B2).                                                                                                                                       | `color` (défaut « VJR »), DIP-20.                                                                                                         | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| B2.8  | Ouvrir [`kompix_editor\components\oled-ssd1306.kompix`](../Kablix/kompix_editor/components/oled-ssd1306.kompix) (gestes en tête de B2).                                                                                                                                  | `pins` i2c/spi : les noms des 8 pattes changent ; carte bleue, dalle noire.                                                               | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| B2.9  | Ouvrir [`kompix_editor\components\ili9341.kompix`](../Kablix/kompix_editor/components/ili9341.kompix) (gestes en tête de B2).                                                                                                                                       | Carte rouge, 9 broches.                                                                                                                   | ✅                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

Lignes B2.10 à B2.16 retirées : ces composants ont été refaits et se jugent en K37 à K46. Copie des lignes retirées : [`Kablix-mecatronique\A Examiner\recette-lignes-redondantes-v519.md`](A%20Examiner/recette-lignes-redondantes-v519.md).

<!-- #endregion -->

<!-- #region ✅ B3. Fabrication (On passe ça en dernier) : traité -->

## B3. Fabrication (On passe ça en dernier)

Les trois commandes agissent sur le dernier fichier ouvert dans la visionneuse (sinon : « Open a .kompix or .model3d.json file in the Kompix viewer first. »).

| #    | Faire                                                                                                                                                                                   | Attendu                                                                                                                                                                                         | Résultat                                                                                  |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| B3.1 | [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix) ouvert, palette « Kompix: Exporter la pièce pour la découpe laser (SVG/DXF) », choisir `.svg`.                                   | Liste « Pièce à découper », puis dialogue, puis « Exported: &lt;chemin> ».<br>Dans Inkscape ou LightBurn : 120 × 160 mm réels, contour + trous, trait rouge `#ff0000` de 0,1 mm, sans remplissage. | ✅ |
| B3.2 | Même chose en `.dxf`, ouvrir dans LibreCAD.                                                                                                                                             | Unités mm, pas de miroir.                                                                                                                                                                       | ✅ |
| B3.3 | Export laser sur un paquet maillé seul (ex. `led-ring`).                                                                                                                                | « Aucune pièce extrudée à découper : une pièce maillée n'a pas de contour à exporter. »                                                                                                         | ✅ |
| B3.4 | Réécrite le 22/12 : l'araignée est faite, il reste le châssis.<br>Ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix) (c'est « le châssis »).<br>Palette (Ctrl+Maj+P) « Kompix: Exporter en STL pour l'impression 3D », choisir « Ensemble entier », enregistrer un `.stl` jetable ; recommencer en choisissant la plaque seule.<br>Ouvrir les deux `.stl` dans Bambu Studio. | Dans Bambu Studio : pièce posée à plat, bon sens, maillage fermé (aucun avertissement de réparation). | ✅ OK mais le nommage doit reprendre le format : entier juste le nom, piece le nom + de l'ensemble + le nom de la piece séparés par - <br>→ noté (23/12), todo priorité 2.2.34. |
| B3.5 | Réécrite le 22/12 : il n'y a pas de `.scad` d'essai, n'importe lequel convient, par exemple [`C:\- VS Code\3D paramétrique\Ratelier fil.scad`](file:///C:/-%20VS%20Code/3D%20param%C3%A9trique/Ratelier%20fil.scad).<br>OpenSCAD est installé chez toi ([`C:\Program Files\OpenSCAD (Nightly)`](file:///C:/Program%20Files/OpenSCAD%20%28Nightly%29/)), et une variable `KOMPIX_OPENSCAD` fausse ne suffit pas (Kompix cherche ensuite dans ce dossier).<br>Pour le cacher :<br>**1.** fermer VS Code<br>**2.** renommer le dossier [`C:\Program Files\OpenSCAD (Nightly)`](file:///C:/Program%20Files/OpenSCAD%20%28Nightly%29/) en `OpenSCAD (Nightly)-copie` (Windows demande la confirmation d'administrateur)<br>**3.** rouvrir VS Code, ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix), palette « Kompix: Importer une pièce OpenSCAD (.scad) », choisir [`Ratelier fil.scad`](file:///C:/-%20VS%20Code/3D%20param%C3%A9trique/Ratelier%20fil.scad)<br>**4.** fermer VS Code et redonner au dossier son nom `OpenSCAD (Nightly)` (puis faire B3.6). | Message « OpenSCAD introuvable… » + bouton « Télécharger OpenSCAD » (qui ouvre openscad.org). Rien d'importé. | ✅ réécrite le 22/12 — ton constat : ❓ ou est l'open scad de test |
| B3.6 | Même commande avec OpenSCAD et un `.scad` de [`C:\- VS Code\3D paramétrique`](file:///C:/-%20VS%20Code/3D%20param%C3%A9trique/).<br>Étape corrigée le 23/12 : l'import ne pose plus de question depuis v2026.10.0.79, ton « import direct » est le bon comportement. | « OpenSCAD : calcul de &lt;nom>… », puis la pièce arrive directement, sans question ; elle porte le nom du fichier. | ✅ étape corrigée, un simple ✅ suffit si le nom de la pièce est bon. Ton constat : ❓ import direct ok pas de question |
| B3.7 | Réécrite le 22/12 (Kompix Editor v2026.10.0.133).<br>Ta demande « demander la largeur du trait de coupe, 0,1 mm par défaut » est faite : essai en B3.8 à B3.11.<br>Le « point 40 » était la convention de trait des fichiers laser de Kompix (trait rouge `#ff0000` de 0,1 mm, sans remplissage ; couleur 1 en DXF) : ce trait dessiné ne change pas, ce n'est pas la largeur de coupe.<br>Reste une question, à voir pendant B3.10 : dans ton logiciel de découpe (LightBurn ou autre), le trait rouge de 0,1 mm est-il reconnu comme une ligne de découpe, sans réglage à la main ? | Réponse : oui, ou non + ce que le logiciel attend (couleur, épaisseur, calque). | ✅ oui. Rouge ok |
| B3.8 | Ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>Menu ☰ → « Exporter la pièce pour la découpe laser (SVG/DXF) », choisir la plaque.<br>Une boîte « Largeur du trait de coupe du laser (mm) » s'ouvre : garder `0.1`, Entrée, enregistrer en `C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-kerf-01.svg`.<br>Ouvrir ce fichier dans le Bloc-notes. | La boîte propose 0.1.<br>Le fichier commence par `<?xml …?>` puis `<!-- kerf 0.1 mm -->`, et annonce `width="120.1mm" height="160.1mm"`. | ✅ boite ok,  kerf ok et taille ok.<br>Pb de nommage le -kerf-01 n'est pas proposé <br>→ noté (23/12), todo priorité 2.2.35. |
| B3.9 | Refaire B3.8 en tapant `0` dans la boîte, enregistrer en `C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-kerf-0.svg`.<br>Puis relancer l'export une troisième fois et regarder la valeur proposée (Échap pour annuler). | Fichier : `<!-- kerf 0 mm -->`, `width="120mm" height="160mm"` (cote exacte, comme en B3.1).<br>La troisième fois, la boîte propose `0` (dernière valeur retenue). | ✅ |
| B3.10 | Ouvrir `chassis-kerf-01.svg` et `chassis-kerf-0.svg` (dossier de B3.8) dans Inkscape ou LightBurn, mesurer le contour et un trou rond. | Avec 0,1 : contour plus grand de 0,1 mm (120,1 × 160,1), trous plus petits de 0,1 mm de diamètre, ronds toujours ronds, angles toujours vifs.<br>Avec 0 : cotes exactes. Dans les deux, trait rouge `#ff0000` de 0,1 mm sans remplissage. | ✅                                                           |
| B3.11 | Relancer l'export laser sur le même fichier et taper tour à tour `-1`, `3`, `0,2` (virgule) dans la boîte, puis Échap.<br>Remettre enfin `0.1` par un export jetable. | `-1` : « La largeur du trait ne peut pas être négative. » ;<br>`3` : « … ne peut pas dépasser 2 mm. » ;<br>`0,2` : accepté (plus de message). Échap : rien n'est exporté, aucune boîte d'enregistrement. | ✅ |

<!-- #endregion -->

<!-- #region ✅ B4. Import d'assemblage STEP : traité -->

## B4. Import d'assemblage STEP

Fichier d'essai : [`kompix_editor\packages\kompix-core\test\fixtures\robot-mini.step`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/robot-mini.step).

- Projet qui reçoit l'import (depuis le 23/12) : [`Kablix-mecatronique\docs\exemples\mecanique\import-step\import-step.projix`](docs/exemples/mecanique/import-step/import-step.projix), feuille avec servo `S1`, aimant `A1`, capteur `U3`, sans montage 3D.
- Le remettre à neuf avant chaque essai, depuis `Kablix-mecatronique` : `node scripts/_exemple-step.mjs --avant-import`.

| #    | Faire                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Attendu                                                                                                                                                                                                                                                             | Résultat                                                                                          |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| B4.1 | Palette « Kompix: Importer un assemblage STEP… » (aucun fichier ouvert), choisir le `.step` puis le `.projix`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Dialogues « Assemblage STEP à importer » puis « Importer dans ce projet ».                                                                                                                                                                                          | ✅                                                                                                 |
| B4.2 | Réécrite le 22/12, à faire dans l'ordre B4.2, B4.3, B4.4, B4.5.<br>On « désinstalle » OpenCascade en mettant son dossier de côté (rien n'est effacé).<br>**1.** Fermer VS Code (toutes les fenêtres : OpenCascade reste chargé tant qu'une fenêtre qui s'en est servie est ouverte).<br>**2.** Explorateur Windows, coller dans la barre d'adresse [`%APPDATA%\Code\User\globalStorage\electropol-fr.kompix-editor\occt`](file:///C:/Users/Frank/AppData/Roaming/Code/User/globalStorage/electropol-fr.kompix-editor/occt/) : il contient un dossier `0.0.23`.<br>**3.** Le renommer en `0.0.23-copie` (c'est la sauvegarde, gardée jusqu'à la fin de B4.5).<br>**4.** Rouvrir VS Code, refaire B4.1 ; à la modale, cliquer « Télécharger ». | Modale « Lire un STEP demande OpenCascade (environ 7 Mo, téléchargé une seule fois depuis jsDelivr). Télécharger ? », progression annulable, puis « N pièces importées dans &lt;projet>.projix » (ou avertissement « — N problème(s), voir la sortie Kompix »).<br>Un nouveau dossier `0.0.23` est apparu à côté de `0.0.23-copie`. | ✅ réécrite le 22/12 — ton constat : ❓ open cascade déjà installé je ne sais pas comment le supprimer |
| B4.3 | Refaire l'import dans le même projet.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Modale « Ce projet a déjà un montage (N pièces). Le remplacer ? ». Aucun nouveau téléchargement.                                                                                                                                                                    | ✅                                                                                                 |
| B4.4 | Réécrite le 22/12, après B4.3 : refuser le téléchargement.<br>**1.** Fermer VS Code.<br>**2.** Dans [`%APPDATA%\Code\User\globalStorage\electropol-fr.kompix-editor\occt`](file:///C:/Users/Frank/AppData/Roaming/Code/User/globalStorage/electropol-fr.kompix-editor/occt/), supprimer le dossier `0.0.23` neuf, téléchargé en B4.2 (la sauvegarde `0.0.23-copie` reste).<br>**3.** Noter la taille et la date du `.projix` d'essai.<br>**4.** Rouvrir VS Code, refaire B4.1 ; à la modale « Lire un STEP demande OpenCascade… Télécharger ? », cliquer « Annuler ».<br>**5.** Relancer l'import, cliquer encore « Annuler ». | Aucun message d'erreur, aucune progression de téléchargement ;<br>le `.projix` garde sa taille et sa date ;<br>aucun dossier `0.0.23` recréé. Au second import, la modale revient (le refus n'est pas retenu). | ✅ réécrite le 22/12 — ton constat : ❓ je ne sais pas quoi faire |
| B4.5 | Réécrite le 22/12, juste après B4.4 (le cache est toujours vide, VS Code peut rester ouvert).<br>**1.** Couper le réseau (wifi coupé ou câble débranché).<br>**2.** Refaire B4.1, cliquer « Télécharger ».<br>**3.** Remettre le réseau.<br>**4.** Remise en état : fermer VS Code, puis dans [`%APPDATA%\Code\User\globalStorage\electropol-fr.kompix-editor\occt`](file:///C:/Users/Frank/AppData/Roaming/Code/User/globalStorage/electropol-fr.kompix-editor/occt/), s'il existe un dossier `0.0.23` le supprimer, et renommer `0.0.23-copie` en `0.0.23`. | Message « Impossible de télécharger OpenCascade depuis &lt;adresse> (hors ligne ou réseau bloqué)… » ; rien d'importé.<br>Après la remise en état, un import STEP ne demande plus de téléchargement. | ✅ réécrite le 22/12 (recette B4.2 à B4.5 refaite dans l'ordre, en commençant par la mise de côté d'OpenCascade) — ton constat : Cf B4.2 Refait moi une recette pour b4.2 à 4.5 en commençant par la désinstallation de openscad |
| B4.6 | Clic droit sur un `.step` dans l'explorateur.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Entrée d'import STEP dans le menu.                                                                                                                                                                                                                                  | ✅                                                                                                 |
| B4.7 | Ouvrir le `.projix` comme un zip.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `system.json`, `system/meshes/*.stl` ; ids `servo-s1`, `aimant-a1`, `hall-u3`… ; autres entrées inchangées.                                                                                                                                                         | ✅                                                                                                 |
| B4.8 | Textes du dialogue.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Quelques chaînes peuvent rester en anglais (« Kablix project receiving the assembly », « … is not a readable Kablix project ») : à signaler.                                                                                                                        | ✅                                                                                                 |

<!-- #endregion -->

<!-- #region ✅ B5. Chaîne complète Kompix Editor → Kablix : traité -->

## B5. Chaîne complète Kompix Editor → Kablix

| #    | Faire                                                                                                                 | Attendu                                                                                                                                  | Résultat                                                    |
| ---- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| B5.1 | Réécrite le 23/12 (ta demande de lien) : onglet Kablix FERMÉ pendant l'import.<br>**1.** Depuis `Kablix-mecatronique` : `node scripts/_exemple-step.mjs --avant-import`.<br>**2.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\import-step\import-step.projix`](docs/exemples/mecanique/import-step/import-step.projix) dans Kablix : feuille Uno, servo, aimant, capteur, résistance ; pas de bouton 3D.<br>**3.** Fermer cet onglet.<br>**4.** Palette « Kompix: Importer un assemblage STEP… » : choisir [`Kablix-mecatronique\docs\exemples\mecanique\import-step\robot-mini.step`](docs/exemples/mecanique/import-step/robot-mini.step), puis [`import-step.projix`](docs/exemples/mecanique/import-step/import-step.projix).<br>**5.** Rouvrir [`import-step.projix`](docs/exemples/mecanique/import-step/import-step.projix) dans Kablix, cliquer le bouton 3D. | Étape 4 : « 5 pièces importées dans import-step.projix ».<br>Étape 5 : bouton 3D présent ; vue 3D avec châssis, servo S1, aimant A1, capteur U3, entretoise, pièces à leur place, aucune en rouge (toutes grises : le STEP ne porte pas de couleur). | ✅ réécrite le 23/12 — ancien texte : corrigé v458, à revérifier : l'onglet Kablix resté ouvert sur le `.projix` pendant l'import gardait l'ancien contenu (et Enregistrer effaçait le montage) ; il relit maintenant le fichier dès que Kompix Editor l'a réécrit, avec le message « … a été modifié en dehors de Kablix et vient d'être rechargé », puis le bouton 3D apparaît. Si l'onglet était fermé quand tu l'as rouvert, dis-le : ce serait un autre défaut — ton constat : ❌ Rein si ce n'est une carte arduino que j'ai posé dessus<br>**Mets unlien sur le fichier à ouvrir** |
| B5.2 | Nouvelle le 23/12 : même chose, onglet Kablix OUVERT pendant l'import (cas corrigé en v458).<br>**1.** `node scripts/_exemple-step.mjs --avant-import`.<br>**2.** Ouvrir [`Kablix-mecatronique\docs\exemples\mecanique\import-step\import-step.projix`](docs/exemples/mecanique/import-step/import-step.projix) dans Kablix et laisser l'onglet ouvert.<br>**3.** Faire l'étape 4 de B5.1.<br>**4.** Revenir sur l'onglet Kablix, sans le fermer. | Message « … a été modifié en dehors de Kablix et vient d'être rechargé » ; le bouton 3D apparaît, vue 3D comme en B5.1.<br>Ctrl+S ensuite : le montage reste (rouvrir le fichier, le bouton 3D est toujours là). | ✅ |

<!-- #endregion -->

<!-- #region ✅ B6. Ce qui n'a pas d'interface (tests automatiques seulement) : traité -->

## B6. Ce qui n'a pas d'interface (tests automatiques seulement)

Solveur cinématique dans Kompix Editor (pas d'animation dans la visionneuse : point 30, sur demande), contrôle des rôles (seule trace : « Rôle : servo de Act1 » sous le nom d'une pièce d'ensemble dans l'inspecteur), lecture et écriture de `system.json` hors import STEP. Rien à dérouler à la main.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| B6.1 | Rien à faire à la main (v2026.11.5.475) : information sur les butées des liaisons (K19) côté Kablix. | Kablix garde désormais les butées min / max d'une liaison quand il convertit un ensemble de Kompix Editor en montage 3D, et son solveur arrête la pièce à la butée (vérifié par `npm run verify:assemblage-systeme`).<br>Cette conversion n'est encore appelée par aucune commande : rien à voir dans la vue 3D tant qu'elle n'est pas branchée.<br>Réponds ok si c'est clair. | ✅ |
| B6.2 | Rien à faire à la main (v2026.11.5.503) : information sur les composants à forme calculée en 3D (transistor générique, C6ao). | Kablix calcule le volume d'un tel composant avec les propriétés réglées sur la feuille : un transistor mis en TO-220 sort en TO-220 dans la vue 3D, plus dans le TO-92 par défaut.<br>Vérifié par `npm run verify:volumes` avec le vrai paquet [`transistor.kompix`](../Kablix/kompix_editor/components/transistor.kompix).<br>Aucun projet d'exemple n'a encore de transistor dans son montage 3D.<br>Réponds ok si c'est clair. | ✅ |

<!-- #endregion -->

<!-- #region ✅ B7. Cartes Arduino Uno, Mega et Pico en 3D (v2026.10.0.87, Béta) : traité -->

## B7. Cartes Arduino Uno, Mega et Pico en 3D (v2026.10.0.87, Béta)

Uno et Mega sont réalistes depuis la v2026.10.0.162 (voir K43), Nano et les quatre Pico depuis la v2026.10.0.163 (voir K44). Cartes dessinées pour le projet : aucun modèle 3D de licence libre utilisable (STEP officiels sans licence de redistribution). Circuit et trous aux cotes officielles.

| #    | Faire                                                                        | Attendu                                                                                          | Résultat                                                                                                                                                                                                                                         |
| ---- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| B7.1 | Ouvrir un `.model3d.json`, panneau Bibliothèque.                             | Groupe « Cartes » entre Mécanique et Électronique : trois cartes avec vignette et pastille Béta. | ✅ corrigé v2026.10.0.109 (Kompix Editor), à revérifier : Ouvrir ne montre d'office que les `.model3d.json`, Nouveau et Enregistrer sous (Ctrl+Maj+S dans la visionneuse) complètent le suffixe — ton constat : ✅ mais packages\kompix-core\test\fixtures\araignee.model3d.json Araignée et patte . json s'ouvrent mais ausun des autres de ce dossier. Il faurt le model3D devant json. Il lfaut le proposer par défuat à l'enregistrement et enregistrer sous <br>→ réponse (18/12) : les autres fichiers de `packages\kompix-core\test\fixtures\` ne sont pas des volumes 3D (`led-chain-kablix.json`, `pixel-style-kablix.json` = relevés de couleurs des LED, `montage.ref.json` = positions attendues pour un test) : normal qu'ils ne s'ouvrent pas. Suffixe proposé à l'enregistrement : fait en v2026.10.0.122 (K22). |
| B7.2 | Double-clic sur Uno, Mega, Pico.                                             | Cartes insérées, circuit et trous visibles.                                                      | ✅ corrigé v2026.10.0.110 (Kompix Editor), à revérifier : boutons « Supprimer la pièce » et « Supprimer l'axe » en texte et cadre rouges du thème VS Code, fond rouge sombre au survol, en thème clair et sombre — ton constat : Supprimer le composant pas toujours visible mettre une couleur du theme vscode |
| B7.3 | Liste des axes d'une carte.                                                  | `fixation-1…`, `usb` (vers −X), `dessous`, portés par la carte.                                  | ✅ Quand je supprime une carte les axe et sphères restent <br>→ noté (18/12), todo priorité 2.2 → corrigé en v2026.10.0.128, essai en K28. |
| B7.4 | Coaxial `fixation-1` sur un trou de la plaque du châssis, puis `fixation-2`. | Trous concordants.                                                                               | ✅                                                                                                                                                                                                                                               |
| B7.5 | Poser la carte Uno à plat sur la plaque du châssis. Montage fourni, rien à préparer.<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\recette\essai-montage.model3d.json`](docs/exemples/recette/essai-montage.model3d.json) : châssis au sol, carte Uno en l'air au-dessus, moteur et roue à côté.<br>**2.** Bouton « Contraindre » de la barre.<br>**3.** Tourner la vue pour voir le dessous de la carte.<br>Clic sur ce dessous (bulle « face — arduino-uno »).<br>C'est la pièce qui bouge.<br>**4.** Tourner la vue pour voir le dessus du châssis.<br>Clic sur la plaque (bulle « face — chassis-2-roues »).<br>C'est la pièce fixe.<br>**5.** En bas de la vue : type « Face sur face », Décalage `0`, « Appliquer ».<br>**6.** Cocher « Collisions ».<br>**7.** Ctrl+Z, puis refaire 2 à 5 avec Décalage `5`.<br>**8.** Fermer sans enregistrer. | Étape 5 : la carte descend et se pose à plat sur la plaque. Elle ne glisse pas de côté.<br>Étape 6 : « Aucune collision ».<br>Étape 7 : Ctrl+Z remet la carte en l'air ; ensuite elle s'arrête 5 mm au-dessus de la plaque, comme sur des entretoises. | ✅ réécrite v2026.11.5.519 — ton constat : pas compris Fait moiun eemple omplet e déaillé |

Ligne B7.6 (allure des cartes) retirée : elle se juge en K43 et K44. Copie des lignes retirées : [`Kablix-mecatronique\A Examiner\recette-lignes-redondantes-v519.md`](A%20Examiner/recette-lignes-redondantes-v519.md).

<!-- #endregion -->

---

# K. Kompix Editor — validation complète de l'éditeur (ex-`Tests.md`)

Ancienne recette `kompix_editor\Tests.md`, reprise telle quelle le 06/12/2026 : ses sections 0 à 10 deviennent K0 à K10, une étape se cite « K3.13 » (section K3, étape 13). Chemins donnés depuis la racine de leur dépôt (`kompix_editor\…` = [`C:\- VS Code\Extensions\Kablix\kompix_editor`](../Kablix/kompix_editor/), `Kablix-mecatronique\…` = [`C:\- VS Code\Extensions\Kablix-mecatronique`](./)) ; commandes à lancer depuis `kompix_editor`.

Recette à la main de toute l'extension, à dérouler avant de déclarer Kompix Editor validé. Cocher ✅ ce qui passe, noter ❌ et une ligne de constat sinon. Raccourcis de saisie, remplacés par l'icône à la relecture : `OK` → ✅, `NOK` → ❌, `??` → ❓ (pas compris), `NN` → ⬜ (pas fait). Version testée : noter le `buildNumber` de `package.json`.

<!-- #region ✅ K0. Préparation : traité -->

## K0. Préparation

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Dans [`kompix_editor/`](../Kablix/kompix_editor/) : `npm install` puis `npm run typecheck` | Aucune erreur. | ✅ |
| 2 | Dans [`kompix_editor/`](../Kablix/kompix_editor/) : `npm run build` | Sans erreur. | ✅ |
| 3 | Dans [`kompix_editor/`](../Kablix/kompix_editor/) : `npm test` | Kompix-core et éditeur tout verts (71 + 34 au 28/10/2026). | ✅ |
| 4 | Dans [`kompix_editor/`](../Kablix/kompix_editor/) : `npm run bench` | « banc visionneuse : tout est vert » (Chrome requis). | ✅ |
| 5 | VS Code en français. Ouvrir le dossier `kompix_editor`, F5 (« Kompix Editor ») | Une fenêtre de test s'ouvre sur [`kompix_editor\components\`](../Kablix/kompix_editor/components/). | ✅ |
| 6 | Copier [`kompix_editor\packages\kompix-core\test\fixtures\araignee.model3d.json`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/araignee.model3d.json) dans un dossier jetable (jamais modifier la fixture) et préparer un `.stl`, un `.3mf` (Bambu Studio. | Fichier > Exporter) et un `.step` du commerce (servo, vis…). | ✅ |

<!-- #endregion -->

<!-- #region ✅ K1. Ouverture des fichiers : traité -->

## K1. Ouverture des fichiers

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | **Dans l'explorateur de VS Code**, simple clic sur [`kompix_editor\components\araignee.kompix`](../Kablix/kompix_editor/components/araignee.kompix) | S'ouvre dans Kompix Editor (pas en binaire), titre et liste « Pièces » remplis, volume 3D affiché. | ✅ |
| 2 | Dans l'explorateur de VS Code, simple clic sur [`kompix_editor\components\patte.kompix`](../Kablix/kompix_editor/components/patte.kompix). | S'ouvre dans Kompix Editor, comme l'araignée. | ✅ |
| 3 | Dans l'explorateur de VS Code, simple clic sur [`kompix_editor\components\led-strip.kompix`](../Kablix/kompix_editor/components/led-strip.kompix) (le ruban de LED, composant à forme calculée) | Trois choses à voir dans l'onglet :<br>**a.** à droite, un panneau « Propriétés » avec « Nombre de LED » et « Protocole »<br>**b.** un panneau « Dessin » qui montre le ruban enroulé en spirale, avec ses pattes au bout<br>**c.** au centre, le volume 3D du ruban (la même spirale, en relief, LED comprises).<br>Le détail des propriétés se vérifie en section 7 ; ici, seulement : le fichier s'ouvre et les trois zones sont remplies. | ✅ |
| 4 | **Dans l'explorateur de VS Code**, simple clic sur [`araignee.model3d.json`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/araignee.model3d.json) (copie jetable de K0.6) | S'ouvre aussi dans Kompix Editor. | ✅ |
| 5 | Un paquet v1 de Kablix ([`Kablix-mecatronique\kablix_components\ds18b20.kompix`](kablix_components/ds18b20.kompix), ouvert par Fichier > Ouvrir) | Message « Ce paquet n'a pas de volume 3D (format version 1). », aucune pièce, rien de cassé. | ✅ |
| 6 | Un fichier renommé en `.kompix` qui n'en est pas un | « Fichier illisible : … », pas de plantage. | ✅ |
| 7 | Parcourir boutons, infobulles et messages. | Tous les textes de l'interface sont en français. | ✅ |
| 8 | **Explorateur Windows**, avec l'extension INSTALLÉE (`.vsix`) : à la première ouverture d'un `.kompix`, VS Code propose « Associer les fichiers .kompix à VS Code… » | « Associer » (ou, plus tard : palette de commandes, « Kompix: Associer les fichiers .kompix à VS Code (Explorateur Windows) »).<br>Puis, dans l'Explorateur Windows, double-clic sur [`kompix_editor\components\araignee.kompix`](../Kablix/kompix_editor/components/araignee.kompix) → VS Code s'ouvre sur l'araignée dans Kompix Editor, sans la fenêtre « Choisir une application » ; les `.kompix` portent l'icône de Kompix Editor.<br>Même mécanisme que les `.projix` de Kablix : écrit seulement dans le registre de l'utilisateur (HKCU), sans droits administrateur ; pour annuler : `powershell -ExecutionPolicy Bypass -File outils\associer-kompix-windows.ps1 -Remove` dans le dossier de l'extension installée (dans le dépôt : [`kompix_editor\packages\kompix-editor\outils\associer-kompix-windows.ps1`](../Kablix/kompix_editor/packages/kompix-editor/outils/associer-kompix-windows.ps1)). | ✅ |

<!-- #endregion -->

<!-- #region ✅ K2. Visionneuse 3D : traité -->

## K2. Visionneuse 3D

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Glisser gauche | La vue tourne ; molette → zoom ; glisser droit → déplacement. | ✅ |
| 2 | « Recadrer » | Tout le volume tient dans la vue. | ✅ |
| 3 | Case d'une pièce dans « Pièces » | La pièce disparaît / revient. | ✅ |
| 4 | « Isoler » sur une pièce | Elle seule reste ; recliqué → tout revient. | ✅ |
| 5 | « Tout afficher » | Toutes les pièces reviennent. | ✅ |
| 6 | Curseur « Éclaté » | Les pièces s'écartent du centre, valeur en mm affichée ; retour à 0 → montage normal. | ✅ |
| 7 | Cases « Axes » et « Grille » | Les pastilles d'articulation et la grille s'affichent / se cachent. La grille ✅. | ✅ |
| 8 | Clic sur une pièce dans la vue | Elle est surlignée et choisie dans la liste. | ✅ |
| 9 | Couleurs plausibles. | PMMA, alu, servo, carte, laiton, pile ; une couleur lue sur le dessin prime sur la matière. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K3. Éditeur de poses : traité -->

## K3. Éditeur de poses (`kompix_editor\components\araignee.kompix` ou `kompix_editor\components\patte.kompix`)

À ouvrir : [`kompix_editor\components\araignee.kompix`](../Kablix/kompix_editor/components/araignee.kompix), [`kompix_editor\components\patte.kompix`](../Kablix/kompix_editor/components/patte.kompix)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Pièce choisie | Inspecteur : nom, position (mm), rotation (°), épaisseur, miroir. | ✅ |
| 2 | Mode « Déplacer » : glisser la flèche X | La pièce bouge en X seulement, aimantée au « Pas de grille » (clic droit sur « Aimanter » pour le voir) ; Y et Z inchangés. | ✅ |
| 3 | Décocher « Aimanter » | Déplacement libre. | ✅ |
| 4 | Mode « Tourner » : glisser l'anneau Z | Rotation par pas de « Pas d'angle » (15° par défaut ; clic droit sur « Aimanter » pour le voir). | ✅ |
| 5 | Pièce déjà tournée | Poignées alignées sur la pièce (pas sur le monde). | ✅ |
| 6 | Saisie directe position / rotation / épaisseur dans l'inspecteur | Appliquée tout de suite. | ✅ |
| 7 | Miroir x / y / z | La pièce est posée deux fois, la copie en reflet. | ✅ |
| 8 | Éclaté > 0 | Poignées cachées, message « Poignées cachées en vue éclatée. ». | ✅ |
| 9 | Ctrl+Z / Ctrl+Y | Annule / rétablit chaque geste ; libellé « Déplacer la pièce », « Tourner la pièce »… dans Édition. | ✅ |
| 10 | Onglet marqué modifié (●) après un geste ; Ctrl+S | Enregistré, ● disparaît. | ✅ |
| 11 | Fermer, rouvrir | La pose enregistrée est bien là. | ✅ |
| 12 | Modifier sans enregistrer, « Rétablir le fichier » (Fichier > Rétablir) | Retour à l'enregistré. | ✅ |
| 13 | **Avec l'extension INSTALLÉE (**`.vsix`**), pas dans la fenêtre de test F5** — VS Code ne garde aucune sauvegarde de secours pour une fenêtre de développement d'extension : modifier sans enregistrer, fermer VS Code entier (croix de la dernière fenêtre), rouvrir | La sauvegarde de secours restitue les modifications et l'onglet est marqué modifié (●). | ✅ |
| 14 | Le même fichier ouvert dans deux onglets (Diviser) | Un geste dans l'un se voit dans l'autre, la sélection n'est pas perdue. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K4. Assemblage (pastilles et contraintes) : traité -->

## K4. Assemblage (pastilles et contraintes)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Clic sur une bille d'axe | Inspecteur de pastille : nom, position, direction, « Emboîter sur ». | ✅ |
| 2 | Glisser la flèche X de la pastille | Elle bouge, aimantée. | ✅ |
| 3 | Renommer une pastille ; nom vide ou déjà pris | Refusé. | ✅ |
| 4 | « Emboîter sur » une autre pastille | Le sous-ensemble se monte dessus (un bras par socle). | ✅ |
| 5 | Contrainte : choisir une « Cible », « Plaquer » | La pièce vient au contact ; « Écart (mm) » respecté.<br>Puis choisir une autre cible → « Plaquer » l'y emmène ; revenir à la première ou à « — » (aucune cible, boutons grisés) reste possible. | ✅ |
| 6 | « Coaxial » | Les axes des deux pièces sont alignés. | ✅ |
| 7 | Poser une contrainte, puis Ctrl+Z. | La contrainte est annulée. | ✅ |
| 8 | Case « Collisions » | Nombre affiché, pièces en collision teintées ; deux pièces plaquées → aucune collision.<br>**Les 22 collisions de l'araignée sont réelles : défaut du modèle, pas de l'outil.**<br>Le calcul des collisions TIENT COMPTE des rotations ; seule la « Vue Kablix » (§ K5.4) les ignore — les deux n'ont rien à voir, ma phrase précédente prêtait à confusion.<br>Détail (survol du nombre de collisions = liste des paires) : 8 × fémur ↔ servo du tibia, enfoncé de 1,5 mm (= la moitié d'une plaque de 3 mm : le servo est posé au milieu de la plaque au lieu de sa face) ;<br>4 × tibia ↔ servo, 0,1 mm (arrondi, sans gravité) ;<br>9 entre pattes voisines (fémur n° 1 ↔ fémur n° 3 : jusqu'à 3 mm, pièces superposées ; fémur n° 0 ↔ n° 2 : 2,5 mm) ;<br>1 × supports du corps ↔ fémur n° 1, 0,6 mm.<br>À corriger dans le dessin ou les poses de l'araignée. | ✅ |
| 9 | Liaisons (v2026.10.0.77), sur [`kompix_editor\components\araignee.kompix`](../Kablix/kompix_editor/components/araignee.kompix) : toutes ses pastilles sont orientées, donc des pivots | Dans la liste, chaque pastille a un rond bleu à point blanc ; dans la vue, une bille bleue et UN pointillé bleu le long de l'axe de rotation, plus de pointillés X/Y/Z. | ✅ |
| 10 | Choisir une pastille, « Liaison » = « Rotule » | Sphère rouge plus grosse, trois pointillés X/Y/Z, rond rouge dans la liste.<br>« Linéaire rectiligne » → bille et pointillé verts, trait vert épais dans la liste.<br>« Pivot glissant », « Hélicoïdale » → comme un pivot.<br>Ctrl+Z revient au type d'avant. | ✅ |
| 11 | Survol d'une ligne de pastille dans la liste | Bulle du type de liaison. | ✅ |
| 12 | Pivot choisi, « Cible » = un autre pivot, « Aligner les axes » | La pastille vient sur l'axe de rotation de la cible (même droite, sa hauteur le long de l'axe gardée).<br>Sans cible : bouton grisé. Ctrl+Z annule. | ✅ |
| 13 | Deux pastilles passées en rotule : sur l'une, « Cible » = l'autre, bouton « Superposer » | Même point. Idem avec deux linéaires rectilignes → même point, même direction.<br>La liste « Cible » ne propose que les liaisons de la même famille. | ✅ |
| 14 | Décocher la case d'une pièce | Ses liaisons disparaissent de la vue, leurs cases se décochent.<br>Cocher la case d'une de ces liaisons → elle revient, la pièce reste cachée.<br>Cliquer la case ne choisit pas la pastille.<br>« Tout afficher » ou « Isoler » → les liaisons suivent de nouveau leurs pièces. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K5. Vue Kablix : traité -->

## K5. Vue Kablix

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | « Vue Kablix » | Dessin plat isométrique à la place du volume, comme dans Kablix. | ✅ |
| 2 | Curseur « Lacet (°) » | Le dessin tourne. | ✅ |
| 3 | Pièce cachée dans la liste | Absente du dessin. | ✅ |
| 4 | Pièce tournée | Avertissement « … pièce(s) tournée(s) : Kablix les montre sans rotation. ». | ✅ |
| 5 | Pièce maillée | Avertissement « … pièce(s) maillée(s) : absente(s) dans Kablix. ». | ✅ |
| 6 | Recliqué | Retour au volume 3D. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K6. Import de maillages : traité -->

## K6. Import de maillages

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | « Importer un maillage… » | Sélecteur limité à **stl / 3mf / step / stp**.<br>Même chose en **lâchant le fichier sur la vue en tenant Maj** depuis l'Explorateur de Windows (sans Maj, VS Code ouvre le fichier lui-même) : cadre en pointillés « Lâchez un fichier STL, 3MF ou STEP. », puis les mêmes questions.<br>Un autre format lâché → « Fichier non pris en charge… ».<br>Depuis l'Explorateur de VS Code : **clic droit sur le fichier → « Importer dans l'éditeur Kompix ouvert »** (entrée présente seulement quand un éditeur Kompix est actif).<br>Les couleurs du fichier passent dans le STL rangé : STEP (couleur de chaque face), 3MF (matériaux, couleurs, filaments de Bambu Studio) ; un fichier sans couleur reste gris. | ✅ |
| 2 | STL : questions unité (mm proposé « habituel »), axe vertical (Z), « Pleine » ou « Décor », ensemble si plusieurs | Pièce ajoutée, choisie, à la bonne taille. | ✅ |
| 3 | 3MF (Bambu Studio) : seule question l'axe vertical (Z proposé), puis « Pleine »/« Décor » | Pièce à la bonne taille (le 3MF porte son unité), tous les objets du plateau réunis en une pièce. | ✅ |
| 4 | Inspecteur d'une pièce maillée. | Nombre de triangles, échelle et axe vertical réglables, épaisseur grisée, case « Décor (sans collision) ». | ✅ |
| 5 | Pièce pleine qui chevauche une plaque | Collision ; même pièce en décor → aucune.<br>**« Habillage » renommé « Décor (sans collision) » en v2026.10.0.74** : la pièce se voit dans la vue, mais le calcul des collisions l'ignore.<br>Pour les détails qui chevauchent forcément une autre pièce sans être une faute : têtes de vis, câbles, étiquettes, détails fins d'un modèle du commerce. | ✅ |
| 6 | Fichier abîmé | « Maillage illisible : … », rien n'est ajouté. | ✅ |
| 7 | STEP. | Première fois, accord pour télécharger OpenCascade (comme l'import d'assemblage STEP) ;<br>« Lecture de … » ;<br>pièce en mm, axe Z proposé, une seule pièce maillée (toutes les formes du fichier réunies). | ✅ |
| 8 | Ctrl+S puis réouverture | La pièce maillée est toujours là (fichier rangé dans le paquet). | ✅ |
| 9 | Même import dans le `.model3d.json` jetable | Le maillage est écrit à côté du JSON à l'enregistrement. | ✅ |
| 10 | Annuler l'import (Ctrl+Z) avant d'enregistrer | La pièce et son fichier disparaissent. | ✅ |
| 11 | Supprimer une pièce (maillée ou non) : la choisir, bouton « Supprimer la pièce » en bas de l'inspecteur, ou touche Suppr dans la vue | Elle disparaît, l'onglet est marqué modifié ; Ctrl+Z la rend.<br>Pièce maillée supprimée puis Ctrl+S → son fichier quitte le paquet. | ✅ |
| 12 | Même suppression dans le `.model3d.json` jetable, puis Ctrl+S | Le fichier du maillage voisin part à la corbeille, et le dossier `meshes/` aussi s'il est vide.<br>Ctrl+Z puis Ctrl+S → le fichier est réécrit. | ✅ |
| 13 | **v2026.10.0.79 — un seul bouton « Importer… »** (remplace « Importer un maillage… »). | Le sélecteur propose **stl / 3mf / step / stp / scad** (filtre « Fichiers 3D »).<br>Info-bulle : sans question, mm, Z en haut, pièce pleine.<br>**Aucune question** à l'import, ni par le bouton, ni par Maj-glisser, ni par le clic droit « Importer dans l'éditeur Kompix ouvert » (qui apparaît aussi sur un `.scad`) : la pièce arrive en mm, Z en haut, « Pleine », dans l'ensemble affiché.<br>Les questions des points 2, 3 et 7 n'existent plus. | ✅ Il faut que le clic sur le step puis importer, importe dans l'onglet qui a le focus au lie de demander de choisir un fichier <br>→ noté (18/12), todo priorité 2.2, → corrigé en v2026.10.0.129, essai en K29. |
| 14 | [`kompix_editor\components\imports\engrenage\engrenage.scad`](../Kablix/kompix_editor/components/imports/engrenage/engrenage.scad) par « Importer… » : OpenSCAD le rend (« OpenSCAD : rendu de … ») | Pièce d'environ 22 × 22 × 5 mm. OpenSCAD absent : message avec le bouton « Télécharger OpenSCAD », rien d'ajouté.<br>Même résultat en lâchant le `.scad` avec Maj depuis l'Explorateur de Windows. | ✅ On ne peut changer que l'épaisseur et pas le nb de dents ou le module ? |
| 15 | Importer un assemblage STEP de plusieurs pièces.<br>**1.** Barre d'activité de VS Code, icône cube « Kompix Editor », puis « Nouveau volume 3D ».<br>L'enregistrer sous [`C:\tmp\essai-import.model3d.json`](file:///C:/tmp/essai-import.model3d.json).<br>**2.** Bouton « Importer… » de la barre.<br>**3.** Choisir [`kompix_editor\packages\kompix-core\test\fixtures\robot-mini.step`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/robot-mini.step).<br>**4.** Si « Téléchargement d'OpenCascade » s'affiche : « Télécharger ».<br>**5.** Regarder la vue et la liste « Pièces ».<br>**6.** Ctrl+Z une seule fois.<br>**7.** Même import avec [`kompix_editor\components\imports\0-Réserve\servo\Servo-sg90.step`](../Kablix/kompix_editor/components/imports/0-R%C3%A9serve/servo/Servo-sg90.step), puis avec [`kompix_editor\components\imports\lcd\WC1602A.step`](../Kablix/kompix_editor/components/imports/lcd/WC1602A.step). | Étape 5 : cinq pièces, chacune à sa place : la plaque du châssis (120 × 80 mm), le servo, l'aimant, le capteur Hall et l'entretoise.<br>Étape 6 : tout l'import disparaît d'un coup.<br>Étape 7 : une seule pièce pour chacun des deux fichiers. | ✅ réécrite v2026.11.5.519 — ton constat : refait un tuto pour ça je ne sais pas comment faire |
| 16 | Régler une pièce importée. Partir du volume de la ligne 15, avec le servo importé.<br>**1.** Clic sur la pièce du servo. Ses réglages sont dans l'inspecteur.<br>**2.** « Unité » : choisir `cm`.<br>**3.** Lire « Échelle (mm par unité) ».<br>**4.** Taper `5` dans « Échelle ».<br>**5.** « Axe vertical » : choisir un autre axe.<br>**6.** Cocher « Décor (sans collision) ».<br>**7.** Ctrl+Z quatre fois. | Étape 2 : la pièce devient dix fois plus grande.<br>Étape 3 : l'échelle est passée à 10.<br>Étape 4 : l'unité affiche « autre ».<br>Étape 5 : la pièce bascule.<br>Étape 7 : chaque Ctrl+Z annule un seul réglage ; à la fin, tout est comme au départ. | ✅ réécrite v2026.11.5.519 — ton constat : refait un tuto pour ça je ne sais pas comment faire |
| 17 | Vérifier que ces réglages sont gardés. Suite de la ligne 16.<br>**1.** Sur le servo : « Unité » `cm`, un autre « Axe vertical », « Décor » coché.<br>**2.** Ctrl+S, puis fermer l'onglet.<br>**3.** Rouvrir [`C:\tmp\essai-import.model3d.json`](file:///C:/tmp/essai-import.model3d.json), clic sur le servo.<br>**4.** Menu ☰, « Enregistrer sous… » : l'enregistrer en `C:\tmp\essai-import.kompix`.<br>**5.** Fermer, ouvrir ce `.kompix`, clic sur le servo. | Étapes 3 et 5 : les trois réglages sont retrouvés, la pièce a la même taille et la même position. | ✅ réécrite v2026.11.5.519 — ton constat : refait un tuto pour ça je ne sais pas comment faire |
| 18 | Un STEP est découpé par couleur. Dans un « Nouveau volume 3D » jetable :<br>**1.** « Importer… » [`kompix_editor\components\imports\led-ring\1463 16x NeoPixel Ring.step`](../Kablix/kompix_editor/components/imports/led-ring/1463%2016x%20NeoPixel%20Ring.step).<br>Compter les pièces dans la liste. Ctrl+Z.<br>**2.** « Importer… » [`kompix_editor\components\imports\hcsr04\HC-SR04_couleurs.step`](../Kablix/kompix_editor/components/imports/hcsr04/HC-SR04_couleurs.step). Compter. Ctrl+Z.<br>**3.** « Importer… » [`kompix_editor\components\imports\0-Réserve\moteur-dc\3777 TT Motor.step`](../Kablix/kompix_editor/components/imports/0-R%C3%A9serve/moteur-dc/3777%20TT%20Motor.step). Compter. Ctrl+Z. | Étape 1 : une pièce, gris clair.<br>Étape 2 : 13 pièces, carte bleue, transducteurs gris clair.<br>Étape 3 : 5 pièces, carter jaune vif.<br>Chaque Ctrl+Z retire tout l'import d'un coup. | ✅ réécrite v2026.11.5.519 — ton constat : refait un tuto pour ça je ne sais pas comment faire |
| 19 | Un STL importé devient un GLB, plus léger.<br>**1.** Dans un « Nouveau volume 3D » enregistré en `C:\tmp\essai-glb.model3d.json` : « Importer… »<br>[`kompix_editor\components\imports\meshes\608zz_ball_bearing.stl`](../Kablix/kompix_editor/components/imports/meshes/608zz_ball_bearing.stl).<br>**2.** Ctrl+S, puis regarder le dossier [`C:\tmp\meshes`](file:///C:/tmp/meshes/) dans l'explorateur Windows.<br>**3.** Menu ☰, « Exporter en STL pour l'impression 3D », ensemble entier. Ouvrir le `.stl` dans Bambu Studio. | Étape 1 : un roulement, trou central lisse.<br>Étape 2 : un fichier `.glb`, pas de `.stl`.<br>Étape 3 : le roulement est dans le fichier exporté. | ✅ réécrite v2026.11.5.519 — ton constat : refait un tuto pour ça je ne sais pas comment faire |
| 19b | Convertir un ancien volume qui contient encore un STL. Fichier fourni.<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\recette\essai-stl.model3d.json`](docs/exemples/recette/essai-stl.model3d.json) : un roulement.<br>**2.** Menu ☰, « Convertir les maillages en GLB ».<br>**3.** Relancer la même commande.<br>**4.** Ctrl+Z.<br>**5.** Fermer sans enregistrer. | Étape 2 : message « 1 maillage(s) converti(s) en GLB », avec la taille avant et après.<br>Le roulement ne change pas d'aspect.<br>Étape 3 : « Aucun maillage STL à convertir. »<br>Étape 4 : la conversion est annulée, le roulement est toujours là. | ✅ |
| 20 | Le STEP d'origine est gardé, et sert à refaire un maillage plus fin.<br>**1.** Dans un « Nouveau volume 3D » enregistré en [`C:\tmp\essai-source.model3d.json`](file:///C:/tmp/essai-source.model3d.json) : « Importer… »<br>[`kompix_editor\components\imports\roulement\608ZZ_Ball_Bearing.step`](../Kablix/kompix_editor/components/imports/roulement/608ZZ_Ball_Bearing.step).<br>**2.** Ctrl+S, puis regarder le dossier [`C:\tmp\sources`](file:///C:/tmp/sources/).<br>**3.** Menu ☰, « Refaire le maillage depuis le STEP… », finesse « Très fin ».<br>**4.** Ctrl+Z.<br>**5.** Fermer sans enregistrer. | Étape 2 : un fichier `608zz-ball-bearing.stpZ`.<br>Étape 3 : message « 1 maillage(s) refait(s) », avec la taille avant et après. Le trou central est plus lisse.<br>Étape 4 : l'ancien maillage revient. | ✅ réécrite v2026.11.5.519 — ton constat : refait un tuto pour ça je ne sais pas comment faire |
| 20b | Annuler l'import avant d'enregistrer.<br>**1.** « Nouveau volume 3D » enregistré en [`C:\tmp\vide\essai-annule.model3d.json`](file:///C:/tmp/vide/essai-annule.model3d.json) (créer le dossier `vide`).<br>**2.** Même import qu'en 20, puis Ctrl+Z, puis Ctrl+S.<br>**3.** Regarder le dossier [`C:\tmp\vide`](file:///C:/tmp/vide/). | Étape 3 : seulement le `.model3d.json`. Ni dossier `sources`, ni dossier `meshes`. | ✅ |
| 20c | Même chose avec un fichier OpenSCAD.<br>**1.** Dans le volume de la ligne 20 : « Importer… » [`kompix_editor\components\imports\engrenage\engrenage.scad`](../Kablix/kompix_editor/components/imports/engrenage/engrenage.scad).<br>**2.** Ctrl+S, puis regarder [`C:\tmp\sources`](file:///C:/tmp/sources/). | Un engrenage arrive dans la vue. Le dossier contient aussi [`engrenage.scad`](../Kablix/kompix_editor/components/imports/engrenage/engrenage.scad). | ✅ |

<!-- #endregion -->

<!-- #region ✅ K7. Propriétés et dessin calculé : traité -->

## K7. Propriétés et dessin calculé (`kompix_editor\components\led-strip.kompix`)

À ouvrir : [`kompix_editor\components\led-strip.kompix`](../Kablix/kompix_editor/components/led-strip.kompix)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Panneau « Propriétés ». | « Nombre de LED » (champ numérique), « Protocole » (liste : WS2811, WS2812(B) / SK6812, APA102, WS2801) ; « Ordre des couleurs » absent. | ✅ |
| 2 | Protocole WS2801 | « Ordre des couleurs » apparaît tout de suite, choix RVB / BRV / VRB. | ✅ |
| 3 | Nombre de LED 2,7 | Ramené à 3 ; 0 → ramené à 1. | ✅ |
| 4 | Nombre de LED 60 | La spirale grandit dans « Dessin », le volume suit, la légende donne la taille en px et « 3 patte(s) ». | ✅ |
| 5 | Protocole APA102 | 4 pattes GND, 5V, DI, CI ; GND marquée ancre (en bleu). | ✅ |
| 6 | Passer de 1 à 300 LED | La connectique se recentre sur la spirale ; l'ancre GND est la patte que Kablix gardera fixe. | ✅ |
| 7 | Ligne « Simulation ». | « led-chain — WS2812 · 10 LED · GRB · DIN », suit protocole, nombre et ordre. | ✅ |
| 8 | Volume calculé en lecture seule. | Pas de poignées, inspecteur grisé. | ✅ |
| 9 | Changer une propriété, Ctrl+Z ; la changer de nouveau, Ctrl+S, fermer, rouvrir. | Ctrl+Z annule le changement ; rouvert, la valeur enregistrée est gardée. | ✅ |
| 10 | Comparer à Kablix : le ruban de Kompix Editor doit être dessiné comme celui de Kablix.<br>Dans Kablix, ouvrir [`Kablix-mecatronique\testkablix\led-strip-pico.projix`](testkablix/led-strip-pico.projix) (ruban de 30 LED, protocole WS2812).<br>Dans Kompix Editor, sur [`kompix_editor\components\led-strip.kompix`](../Kablix/kompix_editor/components/led-strip.kompix) : « Nombre de LED » = 30, « Protocole » = WS2812(B) / SK6812.<br>Comparer côte à côte le ruban de Kablix et le panneau « Dessin » : même spirale (même nombre de tours, LED 0 à l'extérieur), mêmes 3 pattes dans le même ordre (GND, 5V, DIN), au même endroit au bout du ruban.<br>Refaire avec [`Kablix-mecatronique\testkablix\led-strip-apa102-pico.projix`](testkablix/led-strip-apa102-pico.projix) et le protocole APA102 | 4 pattes GND, 5V, DI, CI. | ✅ |
| 11 | Taper un nombre dans « Nombre de LED » puis Entrée | La valeur est prise, le curseur reste dans le champ, rien d'autre ne bouge. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K8. Essai des LED : traité -->

## K8. Essai des LED

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | « Essai des LED » | Toutes les LED du dessin s'allument en arc-en-ciel, LED 0 (extérieur) rouge, avec le halo de Kablix. | ✅ |
| 2 | « Essai des LED » enfoncé, regarder le volume 3D. | Les LED du volume brillent de la même couleur que le dessin. | ✅ |
| 3 | Bouton enfoncé, changer protocole ou nombre | L'arc-en-ciel suit. | ✅ |
| 4 | Bouton relâché | Tout s'éteint (LED blanches). | ✅ |
| 5 | Paquet sans simulation (araignée) | Pas de bouton. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K9. Robustesse : traité -->

## K9. Robustesse

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Script de forme en panne : ouvrir [`kompix_editor\recette\forme-en-panne.kompix`](../Kablix/kompix_editor/recette/forme-en-panne.kompix) (fourni, fabriqué depuis `kompix_editor` par `node packages/kompix-core/scripts/build-recette.ts` : le ruban de LED avec une propriété de plus, « Panne »).<br>Il s'ouvre normalement (spirale, volume).<br>Dans « Propriétés », « Panne » = « Boucle sans fin » | En une seconde environ, le message « Erreur du script de forme : Script execution timed out… » ; VS Code reste réactif (menus, autres onglets) et les propriétés restent réglables.<br>« Panne » = « Erreur » → « Erreur du script de forme : deliberate fault for the test plan ».<br>« Panne » = « Aucune » (ou Ctrl+Z) → la spirale revient. | ✅ — constat d'avant la réécriture de v2026.10.0.69 : Pas compris |
| 2 | Volume invalide : ouvrir [`kompix_editor\recette\volume-invalide.model3d.json`](../Kablix/kompix_editor/recette/volume-invalide.model3d.json) (fourni : JSON VALIDE, mais l'épaisseur de la pièce est un texte, `"ep": "trois"`) | « Volume 3D invalide : ep (thickness, mm) must be a number ≥ 0 (model3d.assemblies.recette.pieces[0].ep) », aucune pièce, rien de cassé.<br>Un fichier au JSON lui-même cassé (guillemet ou virgule manquant) donne « Fichier illisible : … » : c'est le bon message pour ce cas-là (étape 1.6), pas celui-ci. | ✅ — constat d'avant la réécriture de v2026.10.0.69 (il venait d'un JSON invalide, message attendu pour ce cas) : Fichier illisible : Expected double-quoted property name in JSON at position 111 (line 6 column 17) |
| 3 | Gros ruban (300 LED) | Affichage fluide, essai des LED sans blocage. | ✅ |

<!-- #endregion -->

## K10. Validations réservées à Frank

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Juger la rotation d'une pièce en miroir (§ K3.7). | Ta validation. | ✅ |
| 2 | Les 22 collisions de l'araignée montée (§ K4.8). | Réelles, mais **abandonné** (Frank, 06/12/2026) : le modèle de l'araignée n'est pas corrigé. | ✅ |
| 3 | Sens d'« habillage » (§ K6.5). | Renommé « Décor (sans collision) ». | ✅ |
| 4 | Araignée et patte converties. | Sortie de Béta ? **NON** — restent Béta. | ✅ |
| 5 | Ruban de LED converti. | Sortie de Béta ? **NON** — reste Béta. | ✅ |
| 6 | Kompix Editor entièrement validé.<br>Pour le bras robot, trois sections à essayer dans l'ordre :<br>**1.** K49 : la mécanique, avec les dessins SVG et la pince importée.<br>**2.** K50 : le câblage et le programme dans Kablix.<br>**3.** K51 : l'assemblage importé d'un coup, auquel on n'ajoute que l'électronique. | Feu vert pour toucher à Kablix (points ⏳ 18 à 23 de [Kablix-mecatronique\todo.md](todo.md) (partie Kompix Editor)). | ⬜ Le bras robot est monté : l'essayer en K49. Il est câblé et programmé dans Kablix : l'essayer en K50. L'assemblage importé d'un coup : l'essayer en K51 — ton constat : Prépare moi un exemple complet de création de bras robot qui contient à la fois des dessins svg (que tu fais), des cartes électroniques qu'on  peut cabler, des imports 3d en couleurs.<br>Et un autre ou j'importe directement tout un assemblage 3d (en couleur) et que je ne lui ajoute que l'électronique <br>→ noté (28/12), todo P28.16. |

<!-- #region ✅ K11. Axes et points d'ancrage (v2026.10.0.83) : traité -->

## K11. Axes et points d'ancrage (v2026.10.0.83)

Sur une pièce extrudée (ex. [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix)), puis sur deux pièces d'un `.model3d.json` jetable.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Choisir une pièce, bouton « Ajouter un axe » de l'inspecteur, survoler la pièce | Repère jaune (point, direction, cercle ou segment) et bulle (« face », « cercle Ø 8 mm », « milieu d'arête »). | ✅ |
| 2 | Créer un axe par un clic sur une face, puis par le bord d'un trou, puis par une arête (avec et sans Maj).<br>Échap en cours de route. | Face : axe normal au centre de la zone. Trou : axe au centre, Ø affiché juste.<br>Arête : au milieu ; avec Maj, au bout le plus proche.<br>Échap quitte le mode sans rien créer. | ✅ |
| 3 | Renommer un axe (`pose`), puis le supprimer. Ctrl+Z, Ctrl+Y. | Des suggestions de nom sont proposées. Ctrl+Z / Ctrl+Y défont et refont chaque geste. | ✅ |
| 4 | Enregistrer, rouvrir | Axes présents, « Porté par … » affiché. Déplacer la pièce → l'axe suit. | ✅ |
| 5 | Coaxial entre deux axes créés sur deux pièces | La pièce se place ; un seul Ctrl+Z annule. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K12. Bibliothèque de composants assemblables (v2026.10.0.85) : traité -->

## K12. Bibliothèque de composants assemblables (v2026.10.0.85)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir un `.model3d.json` | Panneau Bibliothèque (Mécanique, Cartes, Électronique), vignettes, pastille Béta. | ✅ |
| 2 | Taper « hcsr » dans la recherche | HC-SR04 seul. | ✅ |
| 3 | Glisser le châssis dans la vue | Posé au sol sous la souris (au mm). Lâché hors de la vue ou Échap → rien. | ✅ |
| 4 | Double-clic deux fois sur le moteur TT | `moteur-dc` à l'origine, puis `moteur-dc-2` décalé. | ✅ |
| 5 | Choisir une roue | Partie Composant de l'inspecteur (type, version) ;<br>changer le diamètre → seul le diamètre change, pas la largeur ;<br>Ctrl+Z la remet.<br>Champ « Largeur (mm) » : la largeur de la bande de roulement.<br>« Ouvrir le paquet » ouvre le [`roue.kompix`](../Kablix/kompix_editor/components/meca/roue.kompix) de la bibliothèque. | ✅ refait v2026.10.0.172, à refaire : pas à pas en K48.1 à K48.3, puis K52 — ton constat : OK. Mais ça ne va pas. A l'agrandissement elle change de forme. Garde celle de la roue de 65mm. épaisseur doit être la largeur (renomme en  largeur) et pas le diametre.<br>La roue dans le modele 3d.json ne marche pas. Celle de components\meca\roue.kompix s'agrandit toute entière. Il faut plus de parametres : Largeur de la roue (= largeur de la bande de rouement ), on garde diametre mais il ne change que le diametre de la roue. on ajoute aussi diametre essieu avec 1 ou 2 méplatt possible. Le dessin 2 D reprend la vue de droite. Elle doit etre imprimable en  2 pièces (pneu et jante ou une)<br>→ fait (29/12), todo P29.3. |
| 6 | Ctrl+Z après une insertion | La pièce disparaît en un pas. | ✅ |
| 7 | Enregistrer, fermer, rouvrir | Identique. | ✅ |
| 8 | Un composant dont le paquet n'existe pas. Fichier fourni, rien à modifier.<br>**1.** Ouvrir [`Kablix-mecatronique\docs\exemples\recette\essai-introuvable.model3d.json`](docs/exemples/recette/essai-introuvable.model3d.json) : un châssis, et une roue dont le type `roue-inconnue` n'existe pas.<br>**2.** Lire le message, puis clic sur la boîte grise.<br>**3.** Fermer sans enregistrer. | Étape 1 : le châssis est normal ; à côté, une boîte grise de la taille de la roue.<br>Étape 2 : un avertissement dit que le paquet `roue-inconnue` est introuvable et que rien n'est perdu. | ✅ réécrite v2026.11.5.519 — ton constat : je ne sais pas quoi faire |
| 9 | Ajouter un dossier à toi dans la bibliothèque.<br>**1.** Ouvrir un `.model3d.json`, menu ☰, Aide, « Paramètres ».<br>**2.** Chercher `kompixEditor.libraryFolders`, puis « Ajouter un élément ».<br>**3.** Taper [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca`](../Kablix/kompix_editor/components/meca/), puis OK.<br>**4.** Revenir au volume, regarder la Bibliothèque.<br>**5.** Retirer l'élément du réglage. | Étape 4 : un groupe « Ma bibliothèque » en tête, avec les pièces de ce dossier.<br>S'il n'y est pas : fermer puis rouvrir le volume, et me le dire.<br>Étape 5 : le groupe disparaît. | ✅ réécrite v2026.11.5.519 — ton constat : je ne sais pas quoi faire |

<!-- #endregion -->

<!-- #region ✅ K13. Contraintes sur les arêtes et liaisons (v2026.10.0.86) : traité -->

## K13. Contraintes sur les arêtes et liaisons (v2026.10.0.86)

Insérer châssis, moteur TT et roue (K12). Mode « Contraindre » : premier clic = élément de la pièce qui bouge, second = élément de la pièce fixe ; panneau d'étapes en bas de la vue.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | « Contraindre », survoler un trou du moteur | Repère jaune et bulle ; clic, puis clic sur un trou de l'équerre → trous confondus, le moteur ne se retourne pas tout seul.<br>Même chose sur le second trou → rien ne bouge (déjà en place). | ✅ corrigé v2026.10.0.167, à refaire : pas à pas en K48.4 à K48.7 — ton constat : la piece ne doit pas se retourner toute seul |
| 2 | Face sur face avec un décalage de 2 | Écart de 2 mm. | ✅ |
| 3 | Arête sur arête : milieux confondus ; avec Maj | Bouts confondus. Arête parallèle avec décalage, arête sur face : à essayer aussi. | ✅ |
| 4 | Deux éléments de la même pièce | Refusé. Pièce tournée d'un angle qui n'est pas un quart de tour → « Tourner la pièce d'abord ». | ✅ |
| 5 | Échap au milieu | Rien ne change. Ctrl+Z → tout revient. | ✅ |
| 6 | Mode « Liaison » : axe `moyeu` de la roue, puis axe `arbre` du moteur, type Pivot | Roue posée sur l'arbre, ⛓ dans la liste.<br>Types aussi proposés : glissière, pivot glissant, rotule, encastrement.<br>Connu : la roue arrive au centre du moteur, à faire glisser le long de l'axe pour sortir du châssis. | ✅ |
| 7 | Déplacer le moteur | La roue suit (le porteur entraîne ses pièces). | ✅ |
| 8 | Enregistrer, rouvrir | Contraintes et liaison gardées. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K14. Arbre des pièces : suppression, ensembles, couleurs, démarrage (v2026.10.0.104 à .108) : traité -->

## K14. Arbre des pièces : suppression, ensembles, couleurs, démarrage (v2026.10.0.104 à .108)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Poser un moteur depuis la bibliothèque, puis une roue ; lier la roue à l'arbre (Contraindre › Liaison).<br>Choisir le moteur, Suppr. | Ses billes, son trait d'axe et ses lignes `arbre`/`fixation-*` disparaissent de la vue et de l'arbre, l'icône ⛓ de la roue aussi.<br>Ctrl+Z : tout revient d'un coup.<br>Cacher une pièce, supprimer celle d'avant : la pièce cachée reste cachée, aucune autre ne l'est — corrigé v2026.10.0.104, à vérifier. | ✅ |
| 2 | Ouvrir un `.model3d.json` à deux ensembles. Double-cliquer sur le titre d'un ensemble. | Un champ s'ouvre ;<br>taper un nom déjà pris puis Entrée : refus dans la ligne ;<br>Échap : rien ne change ;<br>taper un nouveau nom puis Entrée : l'ensemble est renommé, à la même place ;<br>Ctrl+Z rend l'ancien nom. Cliquer sur le titre, Suppr : confirmation dans la ligne ;<br>Échap l'annule ;<br>« Supprimer » retire l'ensemble, ses pièces et ses liaisons ;<br>Ctrl+Z le rend. Avec un seul ensemble, ✕ est grisé.<br>Supprimer toutes les pièces d'un ensemble : le titre reste, marqué « (vide) » ; le choisir puis « Importer… » : la pièce y va — v2026.10.0.105, à vérifier. | ✅ |
| 3 | Ouvrir un modèle avec liaisons ([`kompix_editor\docs\exemples\araignee-assemblee.model3d.json`](../Kablix/kompix_editor/docs/exemples/araignee-assemblee.model3d.json)). | Dans l'arbre, les cases des pièces sont bleues, celles des liaisons orange, en thème clair comme en thème sombre — v2026.10.0.106, à vérifier. | ✅ |
| 4 | Barre d'activité : icône cube de Kompix Editor | Vue « Démarrer » à trois boutons (Nouveau volume 3D, Ouvrir…, Importer un assemblage STEP…).<br>« Nouveau volume 3D » : dialogue d'enregistrement ; nommer `robot` → fichier `robot.model3d.json`, ouvert avec un ensemble vide nommé `robot`.<br>Un `.model3d.json` vide (0 octet, créé dans l'Explorateur) s'ouvre comme un volume neuf, sans erreur — v2026.10.0.108, à vérifier. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K15. Pièce fixe et inversion du sens (v2026.10.0.115, Kompix Editor) : traité -->

## K15. Pièce fixe et inversion du sens (v2026.10.0.115, Kompix Editor)

Montage de départ : [`Kablix-mecatronique\docs\exemples\recette\essai-montage-neuf.model3d.json`](docs/exemples/recette/essai-montage-neuf.model3d.json) (châssis, carte Uno en l'air, moteur TT et roue, rien de lié). Fermer sans enregistrer après chaque essai. Les lignes 1 à 3 ont été faites sur l'araignée.

Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

Fichier neuf : dans ton [`essai-montage.model3d.json`](docs/exemples/recette/essai-montage.model3d.json), la carte est déjà posée sur le châssis. Il n'a pas été touché.

Où lire une contrainte ou une liaison : dans l'arbre des pièces, à gauche.

- Cliquer la flèche devant `chassis-2-roues`, `moteur-dc` ou `roue` : chaque lien a sa ligne sous la pièce qui bouge, et un simple renvoi sous l'autre.
- La carte Uno n'a pas de flèche (voir K60) : ses liens se lisent sous `chassis-2-roues`.
- La position et la rotation se lisent dans la zone « Propriétés », en bas du panneau de gauche.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Survoler une ligne de pièce dans l'arbre. | Une punaise 📌 grisée apparaît à droite.<br>Sans pièce fixe, la première pièce porte une punaise estompée en permanence (pièce de base) ; sa bulle le dit. | ✅ |
| 2 | Cliquer la punaise d'une autre pièce. | Elle devient pleine et reste visible, l'estompée de la première pièce disparaît.<br>Choisir cette pièce : pas de poignées, message « Cette pièce est fixe : retirez sa punaise pour la déplacer. », case « Pièce fixe » cochée dans l'inspecteur. | ✅ |
| 3 | Décocher la case « Pièce fixe ». | La pièce est libérée, les poignées reviennent.<br>Ctrl+Z la refixe, Ctrl+Z encore la libère.<br>Enregistrer, rouvrir : la pièce fixe est gardée. | ✅ |
| 4 | À refaire : blocs gris corrigés (v2026.10.0.184).<br>Ils venaient d'un onglet déplacé dans un autre groupe ou une autre fenêtre.<br>Voir la pose avant d'appliquer, et inverser le sens (touche F). Montage de départ ci-dessus.<br>**0.** Glisser l'onglet du montage à droite, pour en faire un second groupe.<br>**1.** « Contraindre ».<br>Clic sur le dessous de la carte Uno, puis sur le dessus de la plaque du châssis (gestes détaillés en B7.5).<br>**2.** Ne pas appliquer. Taper `3` dans « Décalage », puis remettre `0`.<br>**3.** Clic dans le vide du panneau, puis touche F (ou bouton ⇅ « Inverser »).<br>**4.** Échap.<br>**5.** Refaire 1 et 3, puis « Appliquer ».<br>**6.** Dans l'arbre, déplier `chassis-2-roues` et lire la ligne du lien avec `arduino-uno`.<br>**7.** Ctrl+Z. | Étape 0 : châssis et carte restent en couleur, comme pendant toute la suite. S'ils sont gris, noter à quelle étape.<br>Étape 1 : la carte se montre tout de suite posée sur la plaque. Le titre de l'onglet n'est pas marqué « modifié ».<br>Étape 2 : la carte monte de 3 mm, puis redescend.<br>Étape 3 : ⇅ s'enfonce. La carte se retourne : composants vers le bas, elle traverse la plaque.<br>C'est normal, c'est l'autre sens.<br>Étape 4 : la carte revient en l'air, rien n'a changé.<br>Étape 6 : la ligne commence par ✓ (bulle « Tenue »).<br>Étape 7 : un seul Ctrl+Z défait tout. | ✅ |
| 5 | Inverser un « Trou sur trou ».<br>**1.** « Contraindre ». Clic sur le bord d'un trou de vis de la carte Uno, vu de dessous (bulle « cercle Ø … »).<br>**2.** Clic sur le bord du trou de la plaque marqué par la bille `roue-folle-1`, vu de dessus.<br>**3.** Touche F, puis encore F.<br>**4.** Échap. | Étape 2 : carte posée sur la plaque, les deux trous l'un sur l'autre.<br>Étape 3 : premier F, la carte se retourne, les trous restent l'un sur l'autre ; second F, elle revient à l'endroit. | ✅ réécrite v2026.11.5.519 — ton constat : A détailler |
| 5b | Inverser une « Arête sur arête ».<br>**1.** « Contraindre ». Clic sur le milieu d'un grand bord de la carte Uno (bulle « milieu d'arête »).<br>**2.** Clic sur le milieu du bord avant ou arrière du dessus de la plaque.<br>**3.** Touche F.<br>**4.** Clic dans le champ « Décalage » s'il est actif, taper F.<br>**5.** Échap. | Étape 2 : les deux bords sont confondus, milieu sur milieu.<br>Étape 3 : la carte fait demi-tour autour de ce milieu.<br>Étape 4 : F dans le champ ne fait rien basculer. | ✅ |
| 5c | Inverser une « Arête sur face ».<br>**1.** « Contraindre ». Clic sur le milieu d'un grand bord du dessous de la carte Uno.<br>**2.** Clic sur le dessus de la plaque du châssis.<br>**3.** Touche F.<br>**4.** Échap. | Étape 2 : le bord de la carte est au niveau du dessus de la plaque.<br>Étape 3 : la carte passe de l'autre côté, sous le dessus de la plaque. Elle peut se mettre debout : normal. | ✅ |
| 6 | Inverser une liaison. Le bouton « Axes » de la barre doit être enfoncé (il l'est au départ) : il montre les billes.<br>**1.** Bouton « Liaison ». Clic sur la bille `moyeu` de la roue, puis sur la bille `arbre` du moteur.<br>**2.** Type « Pivot », « Appliquer ».<br>**3.** Clic sur la roue, lire « Rotation (°) » dans la zone « Propriétés ».<br>**4.** Ctrl+Z. Refaire 1 et 2 avec un appui sur F avant « Appliquer ». Relire « Rotation (°) ».<br>**5.** Ctrl+Z. Refaire 1, choisir le type « Rotule », regarder ⇅. Échap. | Étape 2 : la roue vient au centre du moteur et le traverse. C'est connu : la bille `arbre` est au milieu de l'arbre.<br>Étape 3 : Z = 0.<br>Étape 4 : Z = 180, la roue est montée à l'envers. La différence se voit peu, d'où la lecture du chiffre.<br>Étape 5 : ⇅ est grisé. | ✅ réécrite v2026.11.5.519 — ton constat : A détailler |
| 7 | Le sens inversé est gardé.<br>**1.** Refaire la liaison inversée de la ligne 6 (avec F), « Appliquer ».<br>**2.** Clic sur le moteur, le déplacer avec la flèche X.<br>**3.** Menu ☰, « Enregistrer sous… » : [`C:\tmp\essai-sens.model3d.json`](file:///C:/tmp/essai-sens.model3d.json). Fermer, puis rouvrir ce fichier.<br>**4.** Clic sur la roue, lire « Rotation (°) » dans la zone « Propriétés ». | Étape 2 : la roue suit le moteur.<br>Étape 4 : toujours Z = 180, la roue est encore sur le moteur. | ✅ réécrite v2026.11.5.519 — ton constat : A détailler |

<!-- #endregion -->

<!-- #region ✅ K16. Aperçu de la pose et type de contrainte (v2026.10.0.116, Kompix Editor) : traité -->

## K16. Aperçu de la pose et type de contrainte (v2026.10.0.116, Kompix Editor)

Montage de départ : le même qu'en K15, [`Kablix-mecatronique\docs\exemples\recette\essai-montage-neuf.model3d.json`](docs/exemples/recette/essai-montage-neuf.model3d.json). Le rouvrir neuf avant chaque ligne, fermer sans enregistrer.

Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 4 | Une liaison impossible est refusée.<br>**1.** « Liaison » : bille `moteur-droit-fixation-1` du châssis, puis bille `fixation-1_2` du moteur.<br>Type « Encastrement », « Appliquer ». Le châssis est porté par le moteur.<br>**2.** « Liaison » dans l'autre sens : bille `fixation-2_2` du moteur, puis bille `bord-avant` du châssis.<br>**3.** Échap. | Étape 2 : rien ne bouge. Une phrase rouge dit qu'une liaison ne peut pas fermer une boucle. « Appliquer » est grisé. | ✅ |
| 5 | Le bon type est proposé tout seul. Pour chaque cas : « Contraindre », les deux clics, lire le type, Échap.<br>**1.** Dessous de la carte Uno, puis dessus de la plaque.<br>**2.** Trou de la carte, puis trou de la plaque.<br>**3.** Bord de la carte, puis bord de la plaque.<br>**4.** Bord de la carte, puis dessus de la plaque.<br>**5.** Bouton « Liaison » : bille `moyeu` de la roue, puis bille `arbre` du moteur. | Étape 1 : « Face sur face ».<br>Étape 2 : « Trou sur trou ».<br>Étape 3 : « Arête sur arête ».<br>Étape 4 : « Arête sur face ».<br>Étape 5 : « Pivot ». | ✅ |
| 6 | Changer le type après coup, dans l'arbre des pièces.<br>**1.** Lier la roue au moteur en « Pivot » (gestes de K15, ligne 6).<br>**2.** Dans l'arbre, déplier `roue`. Sur la ligne de la liaison, choisir « Glissière » dans la liste.<br>**3.** Ctrl+Z.<br>**4.** Poser la carte bord sur bord (« Arête sur arête », gestes de K15, ligne 5b), « Appliquer ».<br>Dans l'arbre, déplier `chassis-2-roues`. Sur la ligne du lien, changer le type en « Arêtes parallèles ».<br>**5.** Ctrl+Z deux fois. Poser la carte « Face sur face », « Appliquer ». Regarder la liste du type, sur la même ligne. | Étape 2 : ligne toujours ✓.<br>Étape 3 : retour à « Pivot ».<br>Étape 4 : le changement est accepté, ligne ✓.<br>Étape 5 : liste grisée, un seul type est possible. | ✅ |
| 7 | Le type changé est gardé.<br>**1.** Refaire les étapes 1 et 2 de la ligne 6 (roue en « Glissière »).<br>**2.** Menu ☰, « Enregistrer sous… » : [`C:\tmp\essai-type.model3d.json`](file:///C:/tmp/essai-type.model3d.json). Fermer, puis rouvrir ce fichier.<br>**3.** Dans l'arbre, déplier `roue` et lire la ligne de la liaison. | Étape 3 : le type est toujours « Glissière ». | ✅ |

<!-- #endregion -->

Lignes 1 à 3 retirées : elles sont dans K15, ligne 4. Copie des lignes retirées : [`Kablix-mecatronique\A Examiner\recette-lignes-redondantes-v519.md`](A%20Examiner/recette-lignes-redondantes-v519.md).

<!-- #region ✅ K17. Vue au lancement (v2026.10.0.117, Kompix Editor) : traité -->

## K17. Vue au lancement (v2026.10.0.117, Kompix Editor)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | **1.** Barre d'activité de VS Code, icône cube « Kompix Editor », « Nouveau volume 3D ».<br>**2.** L'enregistrer sous [`C:\tmp\essai-vue.model3d.json`](file:///C:/tmp/essai-vue.model3d.json).<br>**3.** Ne toucher à rien. | La grille se voit tout de suite, sans cliquer « Recadrer ». | ✅ |
| 2 | À refaire : le groupe « Mécanique » est revenu (v2026.10.0.183).<br>Cause : ton dossier [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca`](../Kablix/kompix_editor/components/meca/), inscrit dans les réglages, contient les mêmes composants que l'extension ; ils passaient tous dans « Ma bibliothèque ».<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre.<br>**2.** « Nouveau volume 3D », l'enregistrer sous [`C:\tmp\essai-vue-3.model3d.json`](file:///C:/tmp/essai-vue-3.model3d.json).<br>**3.** Panneau Bibliothèque : déplier « Mécanique ».<br>**4.** Double-clic sur « Aimant ». | Étape 3 : « Mécanique » est là, avec tous ses composants.<br>« Ma bibliothèque » a disparu : tu n'as aucun composant que l'extension ne fournit pas.<br>Étape 4 : l'aimant apparaît cadré à l'écran, sans cliquer « Recadrer ». | ✅ |
| 3 | **1.** Créer un autre volume vide, [`C:\tmp\essai-vue-2.model3d.json`](file:///C:/tmp/essai-vue-2.model3d.json).<br>**2.** Ouvrir un autre fichier : il passe devant.<br>**3.** Fermer VS Code en entier, puis le rouvrir.<br>**4.** Clic sur l'onglet [`essai-vue-2.model3d.json`](file:///C:/tmp/essai-vue-2.model3d.json). | Étape 4 : la grille se voit. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K18. Mouvements restants (v2026.10.0.118, Kompix Editor) : traité -->

## K18. Mouvements restants (v2026.10.0.118, Kompix Editor)

À quoi ça sert : une fois des pièces liées, l'éditeur dit ce qu'il reste à chaque pièce comme mouvements possibles (rotations, translations). Où : choisir une pièce ; le texte est dans l'inspecteur à droite, des flèches de couleur sont dessinées dans la vue 3D, et la pièce porte « (−) » dans l'arbre des pièces.

Montage de départ, commun à K18, K19 et K20 : ouvrir [`kompix_editor\components\meca\essai-chassis.model3d.json`](../Kablix/kompix_editor/components/meca/essai-chassis.model3d.json) (châssis 2 roues, deux motoréducteurs TT, deux roues ; chaque roue tourne en pivot sur l'axe `roue-droite` ou `roue-gauche` du châssis).

- Punaiser le châssis (📌 au survol de sa ligne, K15).
- Fichier › « Enregistrer sous… »
- (Ctrl+Maj+S) : [`essai-liaison.model3d.json`](../Kablix/kompix_editor/components/meca/essai-liaison.model3d.json), à côté.
- Les trois sections travaillent sur cette copie, l'original reste intact.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Nouveau volume 3D (K14.4), double-clic sur « Châssis 2 roues » puis « Roue de robot » dans la Bibliothèque, sans rien lier.<br>Choisir chaque pièce. | Ni marque « (−) » dans la liste, ni texte de mouvements dans l'inspecteur, ni flèche. | ✅ |
| 2 | Dans [`essai-liaison.model3d.json`](../Kablix/kompix_editor/components/meca/essai-liaison.model3d.json) (châssis punaisé, roue en pivot), choisir la roue `roue`. | Une flèche courbe magenta autour de l'axe de la roue ;<br>l'inspecteur écrit « Libre : 1 rotation autour de … » ;<br>la roue porte « (−) » dans la liste, le survol donne le même texte. | ✅ Une flèche courbe magenta autour de l'axe de la roue pas sur l'axe mais rouge sur la droite comme demandé |
| 3 | Châssis choisi. | « Pièce fixe : aucun mouvement. », pas de « (−) », pas de flèche. | ✅ |
| 4 | Changer la liaison en glissière (liste de la section « Contraintes »). | Une flèche droite cyan le long de l'axe, « Libre : 1 translation selon … ».<br>En encastrement : « Entièrement tenue : plus aucun mouvement. », la marque « (−) » disparaît. | ✅ |
| 5 | Pièce sans aucun lien dans un assemblage lié. | « Libre : 3 translations (x, y, z), 3 rotations (x, y, z) », six flèches. | ✅ |
| 6 | Face sur face entre deux pièces. | 2 flèches droites dans le plan, 1 flèche courbe autour de la normale.<br>Ajouter un trou sur trou : il ne reste que la rotation. | ✅ |
| 7 | À refaire : avertissement déplacé (v2026.10.0.199).<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.199 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`kompix_editor\components\meca\essai-liaison.model3d.json`](../Kablix/kompix_editor/components/meca/essai-liaison.model3d.json), cliquer « Vue Kablix ».<br>**3.** Rétrécir la fenêtre jusqu'à ce que la barre passe sur deux lignes ou plus, puis l'élargir. | Étape 2 : l'avertissement des pièces simplifiées est en haut à gauche de la vue 3D.<br>Étape 3 : il descend et remonte avec la vue. Il ne passe jamais sous la barre ni sous le menu ☰. | ✅                                                                                                                                                                                                                                                                                                                                                                           |

<!-- #endregion -->

<!-- #region ✅ K19. Butées des liaisons (v2026.10.0.119, Kompix Editor) : traité -->

## K19. Butées des liaisons (v2026.10.0.119, Kompix Editor)

À quoi ça sert : limiter la course d'une liaison, comme une vraie pièce qui tape contre un arrêt (un bras de servo qui ne fait qu'un quart de tour, un tiroir qui ne sort pas plus loin). Où : section « Contraintes » de l'inspecteur, sur la ligne de la liaison ; champs « Min » et « Max ».

Ouvrir [`essai-liaison.model3d.json`](../Kablix/kompix_editor/components/meca/essai-liaison.model3d.json) (montage de départ de K18 : châssis punaisé, roue `roue` en pivot sur le châssis). Choisir la roue `roue`.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ligne du pivot dans la section « Contraintes ». | Champ d'angle, puis deux champs vides « Min (°) » et « Max (°) ». Le survol dit « Butée : vide = pas de butée ». | ✅ |
| 2 | Taper min 0 et max 90. Taper un angle de 150. | La roue s'arrête à 90, le champ affiche 90. Un angle de −30 s'arrête à 0. | ✅ |
| 3 | Angle à 60, puis max à 45. | La roue revient à 45. | ✅ |
| 4 | Min à 120 (plus grand que max). | Message « La butée min ne peut pas dépasser la butée max. », le champ revient à sa valeur.<br>Min à 200 : message « Les butées d'un pivot doivent rester entre -180° et 180°. » | ✅ |
| 5 | Vider le champ max. | Plus de butée haute, un angle de 150 passe. | ✅ |
| 6 | Changer une butée, puis Ctrl+Z. | Le changement s'annule d'un seul Ctrl+Z. | ✅ |
| 7 | Changer la liaison en pivot glissant. | Butées gardées (degrés).<br>Puis en glissière : butées vidées, libellés « Min (mm) » / « Max (mm) », champ « Position (mm) » à 0. | ✅ |
| 8 | Glissière, max 5 : position 12 | La roue s'arrête à 5 mm. Tirer la roue à la souris le long de l'axe : elle s'arrête aussi à la butée. | ✅ |
| 9 | Enregistrer, fermer, rouvrir. | Butées relues dans Kompix Editor.<br>Côté Kablix, les butées sont relues depuis v2026.11.5.475 mais la conversion n'est pas encore branchée (B6.1) : ne pas les chercher dans la simulation Kablix pour l'instant. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K20. Animer une liaison (v2026.10.0.120, Kompix Editor) : traité -->

## K20. Animer une liaison (v2026.10.0.120, Kompix Editor)

À quoi ça sert : voir bouger une liaison sans lancer de simulation, pour vérifier qu'elle tourne ou glisse dans le bon sens et dans les bonnes limites. Où : section « Contraintes » de l'inspecteur, sous la ligne de la liaison ; bouton ▶ et curseur. L'animation ne modifie pas le fichier ; seul le curseur relâché garde l'angle.

Ouvrir [`essai-liaison.model3d.json`](../Kablix/kompix_editor/components/meca/essai-liaison.model3d.json) (montage de départ de K18), retirer les butées de K19 (champs Min et Max vides). Choisir la roue.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ligne du pivot dans la section « Contraintes ». | Une seconde ligne en dessous, avec un bouton ▶ et un curseur. Pas de barre de défilement horizontale dans le panneau. | ✅ |
| 2 | Pivot sans butée. | ▶ fait faire à la roue un tour complet en 4 s, en continu. Le bouton devient ■, le curseur suit. | ✅ |
| 3 | ■. | La roue revient à sa pose d'avant, le curseur aussi.<br>Le fichier n'est pas marqué modifié, Ctrl+Z n'annule rien de l'animation. | ✅ |
| 4 | Butées min 0 et max 90 (K19). | ▶ fait un aller-retour entre 0 et 90, en 4 s par aller-retour. | ✅ |
| 5 | Une seule butée (max 90, min vide). | L'aller-retour va de −180 à 90. | ✅ |
| 6 | Pièce portée par la roue (encastrement ou autre liaison sur le moyeu). | Elle suit le mouvement. | ✅ |
| 7 | Glisser le curseur. | La roue suit pendant le glissement.<br>Le relâcher : l'angle est gardé, le fichier est marqué modifié, un seul Ctrl+Z rend l'angle d'avant. | ✅ |
| 8 | Glissière sans butée. | ▶ fait un aller-retour de ±50 mm autour de la position actuelle. Avec butées : entre les butées. | ✅ |
| 9 | Pendant l'animation : passer sur un autre onglet ;<br>puis retirer la liaison (✕) ;<br>puis modifier le fichier à la main ;<br>puis commencer une contrainte ;<br>puis saisir une poignée. | Dans chaque cas, l'animation s'arrête et rend la pose. | ✅ |
| 10 | Dans un pivot glissant. | Même bouton et même curseur, sur l'angle. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K21. Relais SANYOU SRD, en plus de l'OMRON (v2026.10.0.121, Kompix Editor) : traité -->

## K21. Relais SANYOU SRD, en plus de l'OMRON (v2026.10.0.121, Kompix Editor)

Ouvrir [`components/relais-srd.kompix`](../Kablix/kompix_editor/components/relais-srd.kompix) dans Kompix Editor, puis [`components/relais.kompix`](../Kablix/kompix_editor/components/relais.kompix) pour comparer. Le dessin 2D a été fait sans Frank. Ce tableau se teste dans Kompix Editor ; le relais SRD dans Kablix se teste en A11.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | À refaire : pattes et textes refaits (v2026.10.0.185).<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`relais.kompix`](../Kablix/kompix_editor/components/relais.kompix) (OMRON).<br>**3.** Regarder le volume de dessus, puis de dessous. | Six pattes droites, carrées de 0,5 mm, sous le boîtier.<br>« OMRON » a la forme du vrai logo.<br>Le dessin 2D n'a pas changé : pattes écartées. | ✅ |
| 2 | À refaire : pattes et textes refaits (v2026.10.0.185).<br>**1.** Ouvrir [`relais-srd.kompix`](../Kablix/kompix_editor/components/relais-srd.kompix).<br>**2.** Regarder le dessin, panneau « Dessin ».<br>**3.** Regarder le volume de dessus, puis de dessous. | Pastille « Béta », boîtier bleu marqué « SRD » et la tension dessous (« 5VDC » à l'ouverture), cinq pattes écartées : B1 et B2 (bobine, à gauche en haut et en bas), Com (à gauche au milieu), NO (à droite en haut) et NF (à droite en bas).<br>Volume : cinq broches droites, carrées de 0,5 mm ; « SONGLE » en italique à empattements, comme sur le vrai. | ✅ |
| 3 | Propriété « tension de bobine » à 12. | L'inscription devient « 12VDC » sur le dessin, « SRD-12VDC-SL-C » sur le volume. | ✅ |
| 4 | À refaire : les rallonges sont retirées (v2026.10.0.185).<br>`relais-srd`, vue 3D : tourner autour du volume. | Boîtier bleu avec ses inscriptions (détail en K41).<br>Cinq broches droites sous le boîtier, plus rien entre elles et les pastilles.<br>Taille du boîtier proche du vrai (19,6 × 15,4 × 15,5 mm). | ✅ |
| 5 | À refaire : contacts échangés (v2026.10.0.185).<br>`relais-srd` : lire le nom des deux pattes de droite. | NO en haut (nord), NF en bas (sud). | ✅ |
| 6 | Description (EN et FR) et aide. | La licence CC-BY-SA 4.0 du modèle KiCad est citée. L'aide FR donne 0,36 W et un collage à 75 % de la tension. | ✅ |
| 7 | Question : le dessin sommaire du SRD convient-il, ou le redessines-tu dans `Composants2D.svg` ? | Ta réponse. | ✅ il convient |

<!-- #endregion -->

<!-- #region ✅ K22. Ensemble tout seul, nom complété (v2026.10.0.122, Kompix Editor) : traité -->

## K22. Ensemble tout seul, nom complété (v2026.10.0.122, Kompix Editor)

Points 3 et 9 de Frank (17/12/2026). Cause du point 3 : le dernier ensemble d'un volume était protégé exprès (un volume en exige au moins un), d'où le ✕ grisé. Désormais ✕ le **vide** : pièces, axes, liaisons et contraintes partent, le titre reste.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\SuppressionAssemblage.model3d.json`](../Kablix/kompix_editor/components/SuppressionAssemblage.model3d.json).<br>Survoler le ✕ du titre « servo aimant » dans la liste des pièces. | ✕ actif (plus grisé).<br>Bulle : « Vider le dernier ensemble : ses pièces, ses axes et ses liaisons partent, l'ensemble reste (touche Suppr). Ctrl+Z les rend. » | ✅                           |
| 2 | **1.** Ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\SuppressionAssemblage.model3d.json`](../Kablix/kompix_editor/components/SuppressionAssemblage.model3d.json).<br>**2.** Panneau de gauche, zone « Pièces » : trouver le titre « servo aimant ».<br>**3.** Poser la souris sur ce titre. Un ✕ apparaît au bout de la ligne, à droite.<br>**4.** Cliquer ce ✕.<br>**5.** Lire la question. Ne pas y répondre : c'est l'étape K22.3. | Étape 4 : une question s'affiche dans la ligne du titre.<br>On doit lire : « Vider l'ensemble « servo aimant » (2 pièce(s)) ? Il reste, vide. »<br>Deux boutons suivent : Supprimer et Annuler.<br>Le servo et l'aimant sont toujours dans la vue. | ✅ |
| 3 | Cliquer Annuler, puis cliquer le nom « servo aimant » et appuyer sur Suppr. Cliquer Supprimer. | Annuler ferme la question sans rien changer.<br>Suppr rouvre la même question.<br>Supprimer : servo et aimant disparaissent de la vue et de la liste, les billes d'axes aussi ; le titre reste, « servo aimant (vide) », son ✕ grisé. | ✅ |
| 4 | Ctrl+Z, puis Ctrl+Y, puis Ctrl+Z. | Ctrl+Z : servo, aimant, leurs axes et la contrainte reviennent, à leur place.<br>Ctrl+Y : revidé. Ctrl+Z : rendu. Fermer ensuite sans enregistrer (le fichier est le vôtre). | ✅ |
| 5 | Question : quand il ne reste qu'un ensemble, ✕ le vide en gardant son nom (choix le plus simple, fait sans vous).<br>Le garder, ou préférer qu'il disparaisse entièrement (volume sans ensemble, le prochain import en recréerait un) ? | Votre réponse. | ✅ on laisse comme ça |
| 6 | Palette (Ctrl+Maj+P) › « Kompix : Nouveau volume 3D (.model3d.json) » (ou le lien « Nouveau volume 3D » de la vue Kompix Editor, barre d'activité).<br>Dans la boîte, taper `essai-nom` et valider. | Fichier `essai-nom.model3d.json` créé et ouvert dans Kompix Editor. | ✅ |
| 7 | Recommencer en tapant `essai-nom.json`, puis `essai-nom.model3d`. | Les deux fois : même nom `essai-nom.model3d.json`, jamais `essai-nom.json.model3d.json` ni `.model3d.model3d.json`.<br>Comme il existe déjà (étape 6), une question demande « essai-nom.model3d.json existe déjà. Voulez-vous le remplacer ? » : Annuler le laisse intact. | ✅ |
| 8 | Recommencer en tapant `essai-nom.model3d.json`. | La boîte de Windows elle-même demande de remplacer (une seule question, pas deux). | ✅ |
| 9 | Dans `essai-nom.model3d.json` ouvert, Ctrl+Maj+S, taper `copie` et valider ; puis refaire Ctrl+Maj+S en tapant de nouveau `copie`. | Première fois : `copie.model3d.json` créé et ouvert. Seconde fois : question avant de remplacer `copie.model3d.json`. | ✅ |
| 10 | Ranger : `essai-nom.model3d.json` et `copie.model3d.json` créés pour l'essai. | Ils sont à vous : à déplacer ou supprimer à la main. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K23. Billes qui suivent, bulles des axes, symbole des mouvements, outil de pose (v2026.10.0.123, Kompix Editor) : traité -->

## K23. Billes qui suivent, bulles des axes, symbole des mouvements, outil de pose (v2026.10.0.123, Kompix Editor)

Points 1, 10, 11 et 4 de Frank (17/12/2026). Fichier d'essai : [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\SuppressionAssemblage.model3d.json`](../Kablix/kompix_editor/components/SuppressionAssemblage.model3d.json) (servo avec ses axes « palonnier » (`horn` dans le fichier, voir K57), `fixation-1`, `fixation-2`, aimant avec `pose`). Le fermer à la fin sans enregistrer.

Réponse au point 4 : l'outil qui apparaît au clic sur une pièce (l'aimant par exemple) est l'**outil de pose**.

- En mode « Déplacer », ses flèches rouge (X), verte (Y) et bleue (Z) font glisser la pièce selon un axe, et ses petits carrés colorés la font glisser dans un plan ; en mode « Tourner », ses anneaux la font tourner autour d'un axe.
- Au lâcher, la nouvelle pose est enregistrée dans le fichier (Ctrl+Z l'annule) ; une pièce tenue par ses contraintes, ou la vue éclatée, n'a pas d'outil.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir le fichier d'essai. Cliquer l'aimant dans la vue. Bouton « Déplacer » allumé (barre du haut). | L'outil de pose apparaît sur l'aimant : trois flèches (rouge, verte, bleue) et trois petits carrés. | ✅ |
| 2 | Saisir la flèche rouge et glisser lentement, sans relâcher ; relâcher ; Ctrl+Z. | L'aimant glisse selon X pendant le geste ;<br>relâché, il reste ;<br>Ctrl+Z le remet en place. L'outil sert bien à poser la pièce à la main (réponse au point 4). | ✅ |
| 3 | Cliquer le servo. Saisir sa flèche rouge et glisser lentement **sans relâcher**. | Pendant tout le geste, les billes bleues `horn`, `fixation-1`, `fixation-2` et leurs pointillés suivent le servo, sans attendre le lâcher.<br>Si l'aimant est contraint au servo, il suit aussi, avec sa bille `pose`. | ✅ |
| 4 | Relâcher, puis Ctrl+Z. | Billes et pointillés restent où ils étaient au lâcher, puis reviennent avec le servo. | ✅ |
| 5 | Bouton « Tourner ». Saisir l'anneau rouge (rotation autour de X) du servo et tourner sans relâcher ; relâcher ; Ctrl+Z. | Billes et pointillés tournent avec le servo pendant le geste ; le pointillé de `horn` reste dans l'axe du palonnier. | ✅ Rajoute une bulle d'aide pour le cercle jaune |
| 6 | Bouton « Déplacer ». Survoler la bille `horn`, sans cliquer, une seconde. | Bulle : « horn (Pivot) — servo ». | ✅ |
| 7 | Survoler le pointillé de `fixation-1`, loin de sa bille. Puis survoler le vide. | Bulle : « fixation-1 (Pivot) — servo ». Sur le vide : pas de bulle. | ✅ |
| 8 | Bouton « Contraindre ». Survoler le bord d'un trou du servo, puis une face de l'aimant. Échap. | Le repère jaune s'affiche ; la bulle nomme l'élément ET la pièce, par exemple « cercle Ø 3 mm — servo », « face — aimant » (recette B1.7f). | ✅ |
| 9 | Cliquer une pièce encore libre dans un assemblage contraint (marque « (−) » dans la liste des pièces ; l'aimant si sa contrainte le laisse libre, sinon le servo). | Le symbole des mouvements (flèches cyan et magenta) n'est plus sur la pièce : il est dans un carré, juste sous le cube de rotation, en haut à droite.<br>Les flèches de l'outil de pose restent visibles. | ✅ |
| 10 | Molette : zoomer puis dézoomer. Cliquer une autre pièce libre, plus grosse. | Le symbole garde la même taille à l'écran, quels que soient le zoom et la pièce.<br>Il tourne avec la vue quand on fait tourner la caméra. | ✅ |
| 11 | Ctrl+K Ctrl+T : passer en thème clair, refaire 6 et 9 ; revenir au thème sombre. | Bulles et symbole lisibles dans les deux thèmes. | ✅ |
| 12 | Question : symbole de 96 px sous le cube, dans un carré sans cadre (choix le plus simple, fait sans vous).<br>Le garder, ou le préférer plus grand, encadré, ou ailleurs ? | Votre réponse. | ✅ trés bien  comme ça |
| 13 | Bulle du cercle jaune (v2026.10.0.187).<br>**1.** Cliquer le servo, puis le bouton « Tourner ».<br>**2.** Survoler le grand cercle jaune, à l'extérieur des anneaux, sans cliquer.<br>**3.** Survoler l'anneau rouge, puis le vert, puis le bleu. | Étape 2 : « Cercle jaune : tourne la pièce dans le plan de l'écran, autour de la direction du regard. »<br>Étape 3 : bulles « x », « y », « z ». L'anneau survolé devient jaune lui aussi, c'est normal. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K24. Arbre des pièces, bibliothèque et panneau repliables (v2026.10.0.124, Kompix Editor) : traité -->

## K24. Arbre des pièces, bibliothèque et panneau repliables (v2026.10.0.124, Kompix Editor)

Points 2, 7 et 8 de Frank (17/12/2026).

- La liste des pièces devient un arbre : ensemble, puis ses pièces, puis sous chaque pièce ses axes et ses liens (contraintes et liaisons).
- Un lien relie deux pièces. Depuis la v2026.10.0.190, une seule ligne de réglages, sous la pièce qui bouge ; l'autre pièce n'a qu'un renvoi (lignes 23 à 27).
- La section « Contraintes » n'existe plus.
- Le panneau de gauche (bibliothèque, pièces et propriétés) se règle en largeur et se replie comme celui de Kablix ; tout cela est retenu à la réouverture.
- Depuis la v2026.10.0.186, les pièces sont repliées à la première ouverture, et trois boutons en haut du panneau montrent ou cachent chaque zone (lignes 7 et 17 à 22).
- Depuis la v2026.10.0.192, la flèche d'une pièce cache aussi les pièces qu'elle porte, et une zone dépliée s'agrandit (lignes 21 et 28 à 31).
- Fichier d'essai : [`C:\- VS Code\Extensions\Kablix\kompix_editor\docs\exemples\araignee-assemblee.model3d.json`](../Kablix/kompix_editor/docs/exemples/araignee-assemblee.model3d.json) (robot araignée, 18 pièces, liaisons `pivot-1` à `pivot-8`).
- Le fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ancien affichage : depuis la v2026.10.0.192, seule `corps` se voit à la première ouverture (ligne 28).<br>Ouvrir le fichier d'essai. Regarder la liste des pièces à gauche. | Arbre en retrait : titre de l'ensemble `araignee` avec une flèche ▾, dessous les 18 pièces, chacune repliée avec sa flèche ▸.<br>Plus de section « Contraintes » en bas. | ✅ |
| 2 | Ancien affichage, remplacé en v2026.10.0.190 par la ligne 23.<br>Déplier `femur-gh` et `servo-hanche-gh` (clic sur leur flèche ▸).<br>Sous `femur-gh`, lire les lignes en retrait. Puis sous `servo-hanche-gh`. | Sous `femur-gh` : la ligne « pivot-1 ↔ servo-hanche-gh » avec son ✓.<br>Sous `servo-hanche-gh` : la même liaison, « pivot-1 ↔ femur-gh ».<br>Les axes de la pièce sont aussi rangés sous elle. | ✅ |
| 3 | Survoler le ✓ de `pivot-1`. | Bulle avec l'état de la liaison (et l'explication du solveur si elle est ⚠). | ✅ |
| 4 | Ancien affichage, remplacé en v2026.10.0.190 par la ligne 24.<br>Les deux pièces de la ligne 2 dépliées.<br>Sous `femur-gh`, taper `30` dans le champ angle de `pivot-1`, Entrée.<br>Regarder la même ligne sous `servo-hanche-gh`.<br>Ctrl+Z. | La patte tourne ; la copie sous `servo-hanche-gh` affiche aussi 30. Ctrl+Z rend l'angle d'avant aux deux copies. | ✅ |
| 5 | Ancien affichage, remplacé en v2026.10.0.190 par la ligne 24.<br>Les deux pièces de la ligne 2 dépliées.<br>Sous `femur-gh`, cliquer ▶ de `pivot-1`. Regarder la copie sous `servo-hanche-gh`. Cliquer ■ sur la copie. | La patte va et vient ; les deux copies montrent ■ et leurs curseurs bougent ensemble. ■ sur la copie arrête tout, la pose revient. | ✅ |
| 6 | Ancien comportement, remplacé en v2026.10.0.192 par la ligne 28.<br>`femur-gh` dépliée : cliquer sa flèche, puis la recliquer. | Ses axes et ses liens se cachent (flèche ▸), puis reviennent (▾).<br>Les pièces qu'elle porte restent visibles. | ✅ |
| 7 | À refaire : corrigé en v2026.10.0.186.<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`kompix_editor\docs\exemples\araignee-assemblee.model3d.json`](../Kablix/kompix_editor/docs/exemples/araignee-assemblee.model3d.json).<br>**3.** Cliquer la flèche du titre `araignee`.<br>**4.** Cliquer le tibia gauche haut (`tibia-gh`) dans la vue 3D. | Étape 2 : les pièces sont repliées.<br>Étape 3 : toutes les pièces se cachent sous le titre.<br>Étape 4 : l'ensemble s'ouvre, la ligne `tibia-gh` est choisie et visible ; seules les pièces qui la portent sont dépliées (v2026.10.0.192). | ✅ corrigé v2026.10.0.186, à revérifier. Ton constat : ❌ ça repositione sur la ligne mais tout est déplié |
| 8 | Cliquer le titre « Pièces ». Le recliquer. | La liste entière se replie, puis revient. | ✅ |
| 9 | À refaire avec « Mécanique », revenue en v2026.10.0.183.<br>**1.** Déplier « Mécanique ». Laisser la souris sur « Aimant ».<br>**2.** Cliquer le titre « Mécanique ».<br>**3.** Taper `roue` dans la recherche, puis effacer. | Étape 1 : la bulle finit par « Votre version, lue dans vos dossiers de bibliothèque ».<br>Étape 2 : « Mécanique » se replie.<br>Étape 3 : les résultats se montrent quand même ; recherche effacée, « Mécanique » est de nouveau repliée. | ✅ |
| 10 | Saisir le bord droit du panneau (le curseur devient ↔, un trait bleu s'allume), glisser vers la droite, puis très loin à gauche, puis très loin à droite. | Le panneau suit la souris ; il ne descend pas sous 90 px et ne dépasse pas 520 px. La vue 3D prend le reste. | ✅ |
| 11 | Cliquer le bouton de repli en haut du panneau (chevron « Bibliothèque et pièces »).<br>Essayer de glisser le bord. Recliquer le bouton. | Le panneau se réduit à une fine barre ; le bord ne se glisse plus. Recliqué : le panneau revient à sa largeur d'avant. | ✅ ce panneau est trop encombré. Prévoit des boutons toggle en haut dans la zone du titre kompix editor qui permettront de masquer ou non chaque fonctionnalité. Bib, piece, propriété. et met un titre propriété lui aussi repliable (comme bib et piece) . Si on déplis ça s'agrandit au max. |
| 12 | À refaire avec « Mécanique », revenue en v2026.10.0.183.<br>**1.** Régler une largeur, déplier `femur-gh` (les pièces sont repliées au départ) et replier la catégorie « Mécanique ».<br>**2.** Fermer l'onglet sans enregistrer, rouvrir le fichier.<br>**3.** `Développeur : Recharger la fenêtre`, puis rouvrir le fichier. | À chaque réouverture : même largeur, `femur-gh` toujours dépliée, les autres pièces et « Mécanique » toujours repliées.<br>Le fichier n'est pas marqué modifié (rien n'est écrit dedans). | ✅ |
| 13 | Ctrl+K Ctrl+T : passer en thème clair, regarder l'arbre et le bord du panneau ; revenir au thème sombre. | Flèches, retraits, lignes de liens et trait du bord lisibles dans les deux thèmes. | ✅ |
| 14 | Question : chaque lien est montré sous ses DEUX pièces (choix fait sans vous, d'après votre demande).<br>Le garder, ou le montrer seulement sous la pièce qui bouge ?<br>Remplacé par ta demande du 31/12/2026 : une seule ligne, sous la pièce qui bouge (ligne 23). | Votre réponse. | ✅ garder |
| 15 | Question : à la première ouverture, tout était déplié.<br>Préférez-vous les pièces repliées par défaut (seuls leurs titres visibles) ?<br>Fait en v2026.10.0.186 : repliées par défaut, à vérifier ligne 7. | Votre réponse. | ✅ replié |
| 16 | Question : largeur par défaut du panneau 237 px (celle d'avant), bornes 90 et 520 px. Vous conviennent-elles ? | Votre réponse. | ✅ oui |
| 17 | Réponse à la ligne 11, faite en v2026.10.0.186 : trois boutons en haut du panneau, à côté de « Kompix Editor ».<br>**1.** S'arrêter avec la souris sur chacun.<br>**2.** Cliquer « Bibliothèque », puis « Pièces », puis « Propriétés ».<br>**3.** Les recliquer. | Étape 1 : une bulle avec le nom de la zone.<br>Étape 2 : à chaque clic, la zone entière disparaît, titre compris, et son bouton passe de bleu clair à blanc, dessin gris.<br>Les trois zones cachées : les boutons restent.<br>Étape 3 : les zones reviennent. | ✅ |
| 18 | Titre « Propriétés ».<br>**1.** Choisir une pièce.<br>**2.** Cliquer le titre « Propriétés », puis le recliquer.<br>**3.** Échap, pour ne plus rien choisir. | Étape 1 : les réglages de la pièce sont sous le titre.<br>Étape 2 : ils se replient, puis reviennent.<br>Étape 3 : « Choisir une pièce ou un axe pour voir ses propriétés. » | ✅ |
| 19 | Hauteurs.<br>**1.** Déplier les trois zones.<br>**2.** Replier « Bibliothèque » et « Propriétés ».<br>**3.** Les déplier, puis réduire la hauteur de la fenêtre. | Étape 1 : les zones se partagent la hauteur, chacune avec son défilement.<br>Étape 2 : « Pièces » prend toute la place, les deux autres ne gardent que leur titre.<br>Étape 3 : aucune zone ne sort de la fenêtre. | ✅ |
| 20 | Cacher « Bibliothèque » avec son bouton, replier « Propriétés ».<br>Fermer l'onglet, rouvrir le fichier. | « Bibliothèque » est toujours cachée, « Propriétés » toujours repliée. | ✅ |
| 21 | À refaire : corrigé en v2026.10.0.192.<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.192 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`araignee-assemblee.model3d.json`](../Kablix/kompix_editor/docs/exemples/araignee-assemblee.model3d.json).<br>**3.** Déplier plusieurs pièces dans la liste.<br>**4.** Dans la vue, cliquer la bille d'un axe. | Tout ce qui était déplié se replie.<br>Seule la branche de la pièce reste ouverte : la pièce qui porte l'axe et celles qui la portent.<br>La ligne de l'axe est choisie et visible. | ✅ corrigé v2026.10.0.192, à revérifier. Ton constat : ❌ ce qui était déplier le reste la piece clique est sélectionnée |
| 22 | Question : choix fait sans toi.<br>La flèche d'une pièce cache ses axes et ses liens, mais plus les pièces qu'elle porte.<br>Sinon, pièces repliées, on ne verrait que `corps` : tout le reste est posé dessus.<br>**[A]** Garder ainsi.<br>**[B]** Cacher aussi les pièces portées.<br>Fait en v2026.10.0.192, à vérifier ligne 28. | Ta réponse : A ou B. | ✅ B |
| 23 | Une seule ligne par liaison.<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.190 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir le fichier d'essai.<br>**3.** Déplier `femur-gh` et `servo-hanche-gh`. | Sous `femur-gh`, la pièce qui bouge : « pivot-1 ↔ servo-hanche-gh », avec tous ses réglages et le curseur.<br>Sous `servo-hanche-gh` : « pivot-1 ↔ femur-gh » en atténué, sans aucun réglage. | ✅ |
| 24 | Sous `femur-gh` :<br>**1.** Taper `30` dans le champ angle de `pivot-1`, Entrée, puis Ctrl+Z.<br>**2.** Cliquer ▶, puis ■. | Étape 1 : la patte tourne, puis revient.<br>Étape 2 : la patte va et vient avec le curseur ; ■ rend la pose de départ. | ✅ |
| 25 | Replier `femur-gh`.<br>Sous `servo-hanche-gh`, s'arrêter avec la souris sur « pivot-1 ↔ femur-gh », puis cliquer. | Bulle : « Réglages sous « femur-gh » : cliquer pour y aller ».<br>Au clic, `femur-gh` se déplie et la ligne de `pivot-1` est surlignée un instant. | ✅ |
| 26 | Ton cas : un moteur et une roue liés par un pivot.<br>Ouvrir [`nouveau-volume.model3d.json`](../Kablix/kompix_editor/nouveau-volume.model3d.json), déplier `roue` et `moteur-dc`. Ne rien enregistrer. | Le curseur et les réglages de `pivot-1` sont sous `roue` seulement.<br>Sous `moteur-dc` : le renvoi « pivot-1 ↔ roue ». | ✅ |
| 27 | Question : choix fait sans toi.<br>Les contraintes (face sur face, coaxial…) suivent la même règle : une ligne sous la pièce posée en dernier, un renvoi sous l'autre.<br>**[A]** Garder ainsi.<br>**[B]** Remettre les contraintes sous leurs deux pièces. | Ta réponse : A ou B. | ✅ a |
| 28 | Ta réponse B de la ligne 22.<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.192 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`araignee-assemblee.model3d.json`](../Kablix/kompix_editor/docs/exemples/araignee-assemblee.model3d.json).<br>**3.** Cliquer la flèche de `corps`, puis la recliquer. | Au premier clic, `corps` montre ses axes, ses liens et les pièces posées dessus, elles-mêmes repliées.<br>Au second, tout se cache, pièces portées comprises.<br>Fichier jamais ouvert avant : seule `corps` se voit au départ.<br>Rien ne change dans la vue 3D. | ✅ |
| 29 | Même fichier, les trois zones dépliées.<br>**1.** Cliquer le titre « Bibliothèque » pour la replier, puis le recliquer.<br>**2.** Déplier une catégorie, pour remplir la zone.<br>**3.** Replier puis déplier encore « Bibliothèque ».<br>**4.** Faire de même avec « Pièces », puis « Propriétés » (une pièce choisie). | La zone dépliée grandit jusqu'à montrer tout son contenu, ou toute la place disponible s'il est plus long.<br>Les autres zones gardent leur titre et au moins une ligne.<br>Repliée, la zone rend la place. | ✅ |
| 30 | Regarder le fond des trois zones.<br>Ctrl+K Ctrl+T : essayer un thème clair, un thème sombre, puis un thème à contraste élevé. Revenir à ton thème. | Bibliothèque bleutée, pièces verdâtres, propriétés orangées, titre plus marqué que le fond.<br>Textes lisibles dans tous les thèmes. | ✅ |
| 31 | Question : teintes choisies sans toi, discrètes.<br>**[A]** Garder ainsi.<br>**[B]** Plus marquées.<br>**[C]** D'autres couleurs : dire lesquelles. | Ta réponse : A, B ou C. | ✅ a |

<!-- #endregion -->

## K25. Barre à icônes, bascules et menu ☰ (v2026.10.0.125, Kompix Editor)

Point 12 de Frank (17/12/2026) et remarque de B1.7h. Les boutons de la barre montrent vos dessins de [`media/icones.svg`](media/icones.svg) ; les cases à cocher deviennent des boutons enfoncés ou non ; un menu ☰ tout à droite regroupe Importer et les autres fonctions. Fichier d'essai : [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix). Le fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir le fichier d'essai. Regarder la barre au-dessus de la vue. | Dessins à la place des mots : Déplacer, Tourner, Aimanter, Contraindre, Liaison, Axes, Grille, Collisions, Tout afficher, Recadrer, Vue Kablix.<br>Contour des dessins de la couleur du texte du thème.<br>Reste en texte : Vue éclatée (c'est un curseur, pas un bouton).<br>Pas de grille et Pas d'angle ne sont plus dans la barre depuis la v2026.10.0.187 : voir K25.17. | ✅ mets pas de grille et pas d'angle dans un clic droit du bouton aimanter avec indication dans la bulle |
| 2 | Survoler chaque bouton dessiné, sans cliquer. | Une bulle explique son rôle (ex. Grille : « Montrer ou cacher la grille du sol. »). | ✅ |
| 3 | Cliquer Grille, puis le recliquer. Même chose avec Axes, Aimanter et Collisions. | Relâché : bouton à plat, la grille disparaît.<br>Recliqué : bouton enfoncé (fond bleu, léger creux), la grille revient.<br>Axes : billes et axes cachés puis rendus.<br>Collisions : pièces qui se chevauchent teintées et comptées quand il est enfoncé. | ✅ |
| 4 | Cliquer Tourner, puis Déplacer. | Le bouton de l'outil actif est enfoncé, l'autre relâché. | ✅ |
| 5 | Ctrl+K Ctrl+T : passer en thème clair. Refaire 3. Revenir au thème sombre. | Dans les deux thèmes, un bouton enfoncé se distingue d'un coup d'œil d'un bouton relâché, et ses dessins restent lisibles. | ✅ |
| 6 | Cliquer le bouton ☰ tout à droite de la barre. | Menu ouvert sous le bouton, rangé en quatre catégories : Importer, Fabrication, Maillages, Fichier.<br>Le bouton Importer n'est plus dans la barre. | ✅ |
| 7 | Menu ouvert : flèche bas deux fois, puis Échap. | La ligne choisie descend d'une ligne à chaque flèche ; Échap ferme le menu. | ✅ |
| 8 | ☰ → Fabrication → « Exporter la pièce pour la découpe laser (SVG/DXF) ». Choisir la plaque. | Le menu se ferme, la boîte d'enregistrement propose `chassis-2-roues.svg` dans le dossier du fichier. Annuler. | ✅ |
| 9 | ☰ → « Exporter en STL pour l'impression 3D ». Choisir « Ensemble entier ». | Boîte d'enregistrement : `chassis-2-roues.stl`. Annuler. | ✅ |
| 10 | ☰ → Importer → « Importer un maillage ou un fichier STEP… ». Annuler. Puis cliquer ☰, et cliquer dans la vue 3D. | La boîte d'ouverture de fichier s'affiche (même import qu'avant). Clic dans la vue : le menu se ferme. | ✅ |
| 11 | Réponse à votre question de B1.7h : « L'export tient-il compte du fait que le laser enlève de la matière ? » | Non : le SVG et le DXF sont à la cote exacte, sans compensation du trait (les trous sortent donc un peu plus grands, les contours un peu plus petits, de la moitié du trait de chaque côté).<br>Voulez-vous un réglage « largeur du trait » (ex. 0,15 mm) qui décale le contour à l'export ? | ✅ c'est déjà fait |
| 12 | Question : le 3MF par défaut pour l'impression demande d'écrire le format 3MF, que Kompix Editor ne sait pas encore produire (il le lit).<br>Je le fais dans un lot à part, avec le 3MF en premier dans la boîte d'enregistrement et le STL en second ? | Votre réponse. | ✅ oui |
| 13 | Réduire la fenêtre de VS Code (ou élargir le panneau de gauche) jusqu'à une vue de 300 px de large. | La barre passe sur plusieurs lignes ;<br>aucun bouton ne disparaît ni n'en chevauche un autre ;<br>le menu ☰ ouvert reste dans la fenêtre. | ✅ |
| 14 | Question : dans [`icones.svg`](media/icones.svg), le groupe `recadrer` porte l'étiquette Inkscape « Tout_afficher », et le groupe `tout_afficher` (cube et œil) n'a pas d'étiquette.<br>J'ai suivi l'`id` : le cadre à quatre coins = Recadrer, le cube et l'œil = Tout afficher.<br>Est-ce le bon sens ? | Votre réponse. | ✅ oui |
| 15 | Question : le nom par défaut des exports est toujours celui du document, même pour une seule pièce choisie dans un ensemble qui en a plusieurs.<br>Le garder, ou préférer `chassis-2-roues-plaque` dans ce cas ? | Votre réponse. | ✅ je pense que c'est fait et validé |
| 16 | Question : contenu du menu ☰ (Importer, Fabrication, Maillages, Fichier — « Associer les fichiers .kompix » seulement sous Windows).<br>Une fonction à ajouter, retirer ou déplacer ? | Votre réponse. | ✅ non  |
| 17 | Pas de grille et pas d'angle (v2026.10.0.187).<br>**1.** Survoler le bouton Aimanter (l'aimant).<br>**2.** Clic droit dessus.<br>**3.** Taper 5 dans « Pas de grille (mm) » et 45 dans « Pas d'angle (°) ».<br>**4.** Échap. Survoler de nouveau le bouton.<br>**5.** Clic droit, puis cliquer dans la vue.<br>**6.** Clic gauche sur le bouton, deux fois. | Étape 1 : la bulle donne les deux pas en cours (1 mm et 15°) et annonce le clic droit.<br>Étape 2 : un petit panneau s'ouvre sous le bouton, avec les deux champs.<br>Étape 4 : panneau fermé ; la bulle dit 5 mm et 45°.<br>Étape 5 : le panneau se ferme, les valeurs restent.<br>Étape 6 : l'aimant se relâche puis se renfonce, sans ouvrir le panneau. | ✅ |
| 18 | Même panneau, au clavier et en vue étroite.<br>**1.** Cliquer deux fois Aimanter, puis Maj+F10 (ou la touche Menu).<br>**2.** Échap.<br>**3.** Rétrécir la vue jusqu'à ce que la barre passe sur plusieurs lignes.<br>**4.** Clic droit sur Aimanter. | Étape 1 : le panneau s'ouvre.<br>Étape 4 : le panneau est entier dans la fenêtre. | ✅ |
| 19 | À refaire : menu ☰ refait d'après ton image (v2026.10.0.203).<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.203 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>**3.** Regarder la barre, entre « Enregistrer sous » et « Déplacer ».<br>**4.** Cliquer ☰.<br>**5.** Flèche bas, puis Échap. | Étape 3 : un trait vertical sépare les fichiers des outils.<br>Étape 4 : en haut, cinq cases avec icône et titre : Nouveau, Ouvrir, Récents, Enregistrer, Enregistrer sous.<br>Dessous, quatre catégories à titre gras, chacune sur son fond de couleur : Importer, Exporter, Maillages, Kompix Editor.<br>Étape 5 : la première ligne sous les cases est choisie, puis le menu se ferme.<br>Les cinq boutons restent aussi dans la barre. | ⬜ corrigé v2026.10.0.203, à revérifier. Ton constat : ❓ ![K25-19-20270101-110253.png](recette-images/K25-19-20270101-110253.png)J'ai changé d'avis. Fais moi un menu hamburger inspiré de celui-ci dans le quel tu places en haut les 5 bouton  de fichiers (icone + titre) et les catégories misent en valeur |
| 20 | Dans une copie du fichier d'essai (étape 1 la crée).<br>**1.** Cliquer Enregistrer sous, nommer `essai-barre`.<br>**2.** Dans la copie, déplacer une pièce, puis cliquer Enregistrer.<br>**3.** Cliquer Récents, puis Échap.<br>**4.** Cliquer Ouvrir, puis annuler.<br>**5.** Cliquer Nouveau, puis annuler. | Étape 1 : la copie s'ouvre à la place de l'original.<br>Étape 2 : le point de fichier modifié apparaît sur l'onglet, puis disparaît.<br>Étape 3 : la liste des fichiers récents s'affiche en haut de la fenêtre.<br>Étapes 4 et 5 : la boîte de fichier s'affiche. | ✅ |
| 21 | Cliquer ☰. | Trois rubriques à titre : Importer, Fabrication, Maillages.<br>Plus de rubriques « Fichier » ni « Aide ».<br>En bas, sous un trait et sans titre : Associer les fichiers .kompix (Windows), Paramètres, Signaler un problème. | ✅ |
| 22 | Question : Kablix n'a pas d'icône « Récents ».<br>J'en ai dessiné une : le dossier violet d'Ouvrir, sans sa flèche, avec une horloge bleue.<br>**[A]** La garder.<br>**[B]** Tu en dessines une, et je l'intègre. | Ta réponse : A ou B. | ✅ a |

<!-- #region ✅ K26. Touche Espace : repère candidat suivant (v2026.10.0.126, Kompix Editor) : traité -->

## K26. Touche Espace : repère candidat suivant (v2026.10.0.126, Kompix Editor)

Votre demande de B1.7a.

- En « Contraindre » et en « Ajouter un axe », quand plusieurs éléments sont sous la souris, Espace passe de l'un à l'autre.
- Ordre : celui d'avant d'abord, puis ceux du même genre, puis les autres.
- Depuis la v2026.10.0.187, tout près du coin d'une pièce : les trois bouts d'arête, les trois milieux d'arête, les trois faces du coin (celle sous la souris d'abord). Ailleurs sur une arête, le milieu reste premier.
- Au bord d'un trou : le cercle visé, les autres cercles du même trou, la face.
- Fichier d'essai : [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).
- Le fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir le fichier d'essai. Tourner la vue (glisser gauche) pour voir le dessous et une équerre de près (molette).<br>Cliquer « Contraindre ». Poser la souris tout près d'un coin d'une équerre, sans bouger. | Repère jaune au coin et bulle « bout d'arête — equerre-… (1/9, Espace : suivant) » (le nombre dépend de la forme du coin). | ✅ |
| 2 | Sans bouger la souris, appuyer sur Espace plusieurs fois. | À chaque appui, le repère jaune passe à l'élément suivant et une bulle sous la souris donne son nom et son rang (2/9, 3/9…) : les bouts des arêtes du coin (même point, trois traits jaunes différents), puis les milieux de ces arêtes, puis les faces du coin.<br>Après le dernier, retour au premier. Le mode « Contraindre » reste ouvert, la page ne bouge pas. | ✅ |
| 3 | Revenir avec Espace sur un « bout d'arête » choisi, puis cliquer sans bouger. | Le panneau du bas annonce « Bouge : bout d'arête de equerre-… » : c'est bien l'élément montré, pas le premier.<br>Échap pour annuler. | ✅ |
| 4 | Cliquer « Contraindre » à nouveau, survoler le coin, appuyer deux fois sur Espace, puis déplacer la souris vers le milieu d'une face, et revenir au coin. | Au milieu de la face : bulle « face — … » sans rang (un seul élément).<br>De retour au coin : le premier candidat (1/9), le choix a été oublié. | ✅ |
| 5 | Refait en v2026.10.0.187 : le cercle de l'autre côté du trou est maintenant proposé.<br>**1.** Cliquer « Contraindre ».<br>**2.** Poser la souris sur le bord d'un trou de l'équerre, côté face, sans bouger.<br>**3.** Appuyer sur Espace deux fois.<br>**4.** Échap. | Étape 2 : « cercle Ø … mm — equerre-… (1/3, Espace : suivant) », repère jaune sur le bord visé.<br>Étape 3, premier appui : « cercle Ø … mm, autre bout du trou », repère sur l'autre bord.<br>Étape 3, second appui : la face qui porte le trou. | ✅ |
| 6 | Choisir une équerre (clic), cliquer « Ajouter un axe » dans l'inspecteur, survoler un coin, Espace une fois, cliquer.<br>Puis Ctrl+Z. | L'axe créé est au coin et suit le 2e candidat (une autre arête que le premier). Ctrl+Z le retire. | ✅ |
| 7 | Ctrl+K Ctrl+T : thème clair, refaire 2 ; revenir au thème sombre. | La bulle d'Espace reste lisible dans les deux thèmes (couleurs des bulles de VS Code). | ✅ |
| 8 | Question : au coin, le bout d'arête n'arrive qu'au 4e appui sans Maj.<br>Avec Maj enfoncée en arrivant sur le coin, les trois bouts viennent en premier.<br>Préférez-vous, près d'un coin, les bouts d'arête en premier même sans Maj ? | Votre réponse. | ✅ oui |
| 9 | Question : seule la face sous la souris est proposée, pas les deux autres faces du coin.<br>Faut-il les ajouter (plus d'appuis sur Espace) ? | Votre réponse. | ✅ oui |
| 10 | Bouts d'arête en premier (v2026.10.0.187).<br>**1.** « Contraindre ».<br>Poser la souris tout près d'un coin d'une équerre, sans Maj (la plaque a des coins arrondis : elle ne convient pas).<br>**2.** Glisser la souris le long de l'arête, vers son milieu. | Étape 1 : la bulle commence par « bout d'arête ».<br>Étape 2 : loin du coin, la bulle commence par « milieu d'arête ». | ✅ |
| 11 | Les trois faces du coin (v2026.10.0.187).<br>**1.** « Contraindre ». Poser la souris tout près d'un coin d'une équerre, sans bouger.<br>**2.** Appuyer sur Espace jusqu'aux « face ».<br>**3.** S'arrêter sur la deuxième face et cliquer.<br>**4.** Échap. | Étape 2 : après les bouts et les milieux, trois faces.<br>La première est celle sous la souris ; le trait jaune change de direction à chaque face.<br>Étape 3 : le panneau du bas annonce « Bouge : face de equerre-… ». | ✅ |

<!-- #endregion -->

<!-- #region ✅ K27. Billes et collisions du montage châssis + moteur + roue (v2026.10.0.127, Kompix Editor) : traité -->

## K27. Billes et collisions du montage châssis + moteur + roue (v2026.10.0.127, Kompix Editor)

Votre demande de B1.7g : comment sont posées les billes, et pourquoi 2 collisions. Les deux étaient fausses ; le calcul des collisions est corrigé.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Explication (à lire) : d'où viennent les billes. | Une bille = un axe d'assemblage (un point, une direction). Trois sources :<br>**1.** **le paquet** — chaque pièce de bibliothèque déclare ses axes nommés dans son `.kompix` (roue : `moyeu` ; châssis : `roue-gauche`, `roue-droite`, fixations du moteur… ; moteur : `arbre`, `fixation-1`, `fixation-2`).<br>À l'insertion, ils sont copiés dans l'assemblage et portés par la pièce (renommés au besoin : `moyeu_2` pour la 2e roue).<br>**2.** **« Ajouter un axe »** (inspecteur) — sur le bord d'un trou (centre du cercle, axe du trou), le milieu d'une arête ou une face (normale).<br>**3.** **La liaison** — elle ne crée pas de bille : elle déplace la première pièce pour que sa bille vienne sur la seconde, zéros confondus, directions alignées ; ⇅ (ou F) retourne la pièce sur l'axe.<br>La liaison est gardée : la pièce suit ensuite celle qui la porte. | ✅ Lu. |
| 2 | Explication (à lire) : les 2 collisions de B1.7g. | **Châssis × roue** : la jante était comptée par sa boîte englobante, qui déborde d'environ 1 mm sous la plaque ; la vraie jante n'a à cet endroit que le bossage du moyeu (rayon 5 mm), 11 mm sous la plaque.<br>**Roue × moteur** : l'arbre (Ø 5,4) est emmanché dans l'alésage du moyeu (Ø 5,3) : contact voulu.<br>Correction : une pièce à maillage (jante, pneu, moteur) compte par ses vrais triangles ; l'arbre d'une pièce liée en pivot n'est plus signalé contre la pièce qu'il porte. | ✅ Lu. |
| 3 | Refaire B1.7d à B1.7f (châssis, moteur, roue ; moteur contraint trou sur trou sur l'équerre intérieure gauche).<br>Puis « Liaison » : bille `moyeu` de la roue, puis bille `roue-gauche` du châssis, type « Pivot », bouton ⇅ (bossage du moyeu côté moteur), « Appliquer ».<br>Cocher « Collisions ». | La roue est au bout de l'arbre, bossage vers le moteur. Aucune collision signalée. | ✅ |
| 4 | Ctrl+Z (annule la liaison), refaire la liaison sans ⇅, « Appliquer ». | La roue est à l'envers (bossage dehors) : la jante mord vraiment le bord de la plaque (environ 1 mm).<br>Une collision châssis × roue : elle est réelle. | ✅ |
| 5 | Choisir la roue, la déplacer de 5 mm vers le châssis (flèche X). | Collision châssis × roue : une vraie collision reste vue. Ctrl+Z. | ✅ |
| 6 | Question : la bille `roue-gauche` du paquet `chassis-2-roues` pose la roue gauche à l'envers sans ⇅.<br>Faut-il la retourner dans le paquet (`inverse`), pour que la roue gauche se monte droite sans ⇅ ?<br>Votre copie du châssis est modifiée et non enregistrée : rien touché. | Votre réponse. | ✅ non pas de modif |
| 7 | Limites connues : deux pièces à maillage entre elles restent comparées par leurs boîtes ; une pièce dessinée entièrement enfermée dans un maillage n'est pas vue. | Lu. | ✅ |

<!-- #endregion -->

<!-- #region ✅ K28. Supprimer une carte emporte ses axes et ses billes (v2026.10.0.128, Kompix Editor) : traité -->

## K28. Supprimer une carte emporte ses axes et ses billes (v2026.10.0.128, Kompix Editor)

Votre constat de B7.3 n'a pas pu être reproduit sur la version actuelle : depuis la v2026.10.0.104 (10/12), supprimer un composant de bibliothèque retire ses axes, et les cartes en font partie.

- Votre constat est du 11/12 : il a sans doute été fait avant l'installation de la v.104.
- Des tests verrouillent maintenant le cas des trois cartes.
- Si le défaut revient, dites-moi les gestes exacts faits avant la suppression.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir un `.model3d.json`, panneau Bibliothèque, groupe « Cartes », double-clic sur Uno.<br>La carte insérée est choisie (sinon, clic dessus). | Billes et lignes d'axes `fixation-1` à `fixation-4`, `usb`, `dessous` dans la vue et sous la carte dans l'arbre. | ✅ |
| 2 | Touche Suppr. | La carte disparaît avec ses billes, leurs pointillés et ses lignes d'axes, dans la vue et dans l'arbre. | ✅ |
| 3 | Ctrl+Z. | La carte revient avec ses billes et ses lignes d'axes, en un seul pas. | ✅ |
| 4 | Même chose avec Mega (axes `fixation-1` à `fixation-6`, `usb`, `dessous`) puis Pico, avec le bouton « Supprimer la pièce » au lieu de Suppr. | Même résultat.<br>Avec plusieurs cartes, les suivantes ont des axes renommés (`fixation-1_2`…) : seuls ceux de la carte supprimée partent. | ✅ |
| 5 | Carte liée au châssis (B7.4 : `fixation-1` coaxial sur un trou de la plaque), puis supprimer la carte. | La liaison (ou contrainte) disparaît avec la carte ; les billes du châssis restent. Ctrl+Z rend tout. | ✅ |
| 6 | Pièce de bibliothèque quelconque : insérer un moteur TT et une roue, supprimer le moteur.<br>Ajouter d'abord un axe à la main sur le moteur (« Ajouter un axe »). | Billes `arbre`, `fixation-1`, `fixation-2` du moteur parties ;<br>la roue garde `moyeu` ;<br>l'axe ajouté à la main reste, fixe dans l'ensemble (choix de la v.104). | ✅ |

<!-- #endregion -->

## K29. Clic droit « Importer dans l'éditeur Kompix ouvert » : le fichier cliqué (v2026.10.0.129, Kompix Editor)

Votre constat de K6.13 : un clic sur le `.step` l'ouvrait en aperçu, l'onglet actif n'était plus Kompix et l'entrée « Importer dans l'éditeur Kompix ouvert » disparaissait du menu. Restait l'import d'assemblage STEP, qui demande un projet Kablix. L'entrée tient maintenant tant qu'un éditeur Kompix est ouvert, vient en tête du menu et vise le dernier onglet Kompix actif.

Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\nouveau-volume.model3d.json`](../Kablix/kompix_editor/components/nouveau-volume.model3d.json) (ou Nouveau volume 3D).<br>Dans l'Explorateur de VS Code, clic gauche sur [`kompix_editor\components\imports\lcd\WC1602A.step`](../Kablix/kompix_editor/components/imports/lcd/WC1602A.step) (il s'ouvre en aperçu), puis clic droit dessus, « Importer dans l'éditeur Kompix ouvert ». | L'entrée est la première du groupe Kompix, au-dessus de « Importer un assemblage STEP dans un projet Kablix… ».<br>Aucune boîte de dialogue : les pièces du STEP arrivent dans l'onglet Kompix (OpenCascade se télécharge la première fois, c'est normal). | ✅ |
| 2 | Garder l'onglet de la ligne 1 ouvert.<br>Dans l'Explorateur, clic droit sur chacun de ces fichiers, puis « Importer dans l'éditeur Kompix ouvert » :<br>**1.** [`kompix_editor\components\imports\meshes\608zz_ball_bearing.stl`](../Kablix/kompix_editor/components/imports/meshes/608zz_ball_bearing.stl)<br>**2.** [`kompix_editor\TestKompixEditor\LED-RGB.3mf`](../Kablix/kompix_editor/TestKompixEditor/LED-RGB.3mf)<br>**3.** [`kompix_editor\components\imports\engrenage\engrenage.scad`](../Kablix/kompix_editor/components/imports/engrenage/engrenage.scad) | Chaque fichier arrive dans l'onglet Kompix, sans question, en mm, Z en haut.<br>Étape 1 : un roulement.<br>Étape 2 : une LED RVB.<br>Étape 3 : un engrenage. Il faut OpenSCAD sur le PC ; s'il n'est pas trouvé, un message le dit. | ✅ |
| 3 | **1.** Dans l'Explorateur, clic sur [`kompix_editor\components\imports\meshes\608zz_ball_bearing.stl`](../Kablix/kompix_editor/components/imports/meshes/608zz_ball_bearing.stl).<br>**2.** Ctrl+clic sur [`kompix_editor\components\imports\lcd\WC1602A.step`](../Kablix/kompix_editor/components/imports/lcd/WC1602A.step).<br>**3.** Clic droit sur l'un des deux, « Importer dans l'éditeur Kompix ouvert ». | Les deux arrivent dans l'onglet Kompix. | ✅ |
| 4 | Ctrl+Z dans l'onglet Kompix. | Le dernier import disparaît en un seul pas (un STEP entier compris). | ✅ |
| 5 | **1.** Menu ☰, « Nouveau volume 3D (.model3d.json) », deux fois : [`C:\tmp\essai-a.model3d.json`](file:///C:/tmp/essai-a.model3d.json), puis [`C:\tmp\essai-b.model3d.json`](file:///C:/tmp/essai-b.model3d.json).<br>**2.** Cliquer dans l'onglet `essai-b`.<br>**3.** Dans l'Explorateur, clic droit sur [`kompix_editor\components\imports\meshes\608zz_ball_bearing.stl`](../Kablix/kompix_editor/components/imports/meshes/608zz_ball_bearing.stl), « Importer dans l'éditeur Kompix ouvert ».<br>**4.** Fermer tous les onglets Kompix, puis refaire le clic droit. | Étape 3 : le roulement arrive dans `essai-b`, le dernier onglet actif.<br>Étape 4 : l'entrée n'est plus dans le menu. | ✅ |
| 6 | À refaire autrement (v2026.10.0.199).<br>Maj + glisser jusque dans la vue 3D est impossible : VS Code ne transmet rien à la vue quand le fichier vient de son Explorateur (essayé à la vraie souris).<br>À la place, une ligne de dépôt dans l'Explorateur.<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.199 ou plus), puis recharger la fenêtre.<br>**2.** Menu ☰, « Nouveau volume 3D (.model3d.json) ».<br>**3.** En bas de l'Explorateur, repérer « Importer dans Kompix Editor » ; la déplier si elle est repliée.<br>**4.** Glisser [`kompix_editor\components\imports\meshes\608zz_ball_bearing.stl`](../Kablix/kompix_editor/components/imports/meshes/608zz_ball_bearing.stl) sur la ligne « Déposer les fichiers ici ».<br>**5.** Fermer tous les onglets Kompix. | Étape 3 : la ligne donne le nom du fichier qui recevra l'import.<br>Étape 4 : le roulement arrive dans l'éditeur, sans question, avec ou sans Maj.<br>Étape 5 : la ligne disparaît. | ❓ ok. mais pourquoi pas directement un maj puis glisser poser dans la vue de dessin ?                              |

<!-- #region ✅ K30. Boutons clairs, Paramètres et Signaler dans le menu ☰, hauteur des zones du panneau de gauche (v2026.10.0.130, Kompix Editor) : traité -->

## K30. Boutons clairs, Paramètres et Signaler dans le menu ☰, hauteur des zones du panneau de gauche (v2026.10.0.130, Kompix Editor)

Points neufs 1, 3 et 6 du todo. Boutons : fond blanc au repos, `#E6FBFD` enfoncés, contour de 1 px à la couleur d'accent du thème, dans les deux thèmes. Menu ☰ : rubrique Aide en fin de menu. Panneau de gauche : une poignée sous la bibliothèque, une sous la liste des pièces.

Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.200 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Thème clair (Ctrl+K Ctrl+T). Ouvrir [`kompix_editor\components\nouveau-volume.model3d.json`](../Kablix/kompix_editor/components/nouveau-volume.model3d.json).<br>Regarder la barre d'outils, puis cliquer les boutons « Grille » et « Axes » (enfoncés au départ) pour les relâcher et les enfoncer. | Tous les boutons, menu ☰ compris : fond blanc, fine bordure bleue (accent du thème), dessin aussi grand que possible sans toucher le bord.<br>Enfoncé (Déplacer, Grille, Axes actifs…) : fond bleu clair.<br>Voir [planche avant / après, thème clair](docs/img/recette/k30-boutons-clair.webp). | ✅ |
| 2 | Passer en thème sombre, même regard. | Les boutons restent clairs (blanc / bleu clair), dessins foncés bien lisibles.<br>Voir [planche avant / après, thème sombre](docs/img/recette/k30-boutons-sombre.webp). | ✅ |
| 3 | Survoler un bouton à la souris, puis Tab jusqu'à un bouton. | Un liseré entoure le bouton ; son fond ne change pas. | ✅ |
| 4 | ☰ → Paramètres. | Les réglages de VS Code s'ouvrent, filtrés sur Kompix Editor. | ✅ |
| 5 | À refaire : même page que dans Kablix (v2026.10.0.200).<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.200 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>**3.** ☰ → Signaler un problème.<br>**4.** Fermer la page, puis Ctrl+Maj+P, « Kompix: Signaler un problème ». | Étape 3 : une page « Kompix Editor — Signaler un problème » s'ouvre, pas le formulaire de VS Code.<br>La case « Joindre le volume » donne le nom [`chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>Rien ne part avant l'appui sur « Envoyer ».<br>Étape 4 : la même page s'ouvre. | ✅ corrigé v2026.10.0.200, à revérifier. Ton constat : ❓ je ne veux pas signaler de pb à vscode. Juste à moi. Reprend le signalement de kablix |
| 6 | Bibliothèque dépliée : tirer vers le bas puis vers le haut la poignée « ⋯ » placée sous la liste de la bibliothèque. | La liste s'agrandit puis rétrécit, jusqu'à une seule ligne au minimum.<br>Curseur ↕ sur la poignée, bulle « Glisser pour régler la hauteur ». | ✅ |
| 7 | Zone « Propriétés » dépliée : tirer la poignée « ⋯ » placée sous la liste des pièces.<br>Puis replier « Propriétés ». | La liste des pièces grandit ou rétrécit ; les propriétés prennent le reste et défilent seules s'il manque de place.<br>« Propriétés » repliée : la poignée disparaît, les pièces prennent la place. | ✅ |
| 8 | Replier la bibliothèque (clic sur son titre), puis la liste des pièces. | Une poignée ne se montre que si sa zone est dépliée et qu'une autre zone dépliée reste dessous.<br>La poignée de la zone repliée disparaît donc.<br>Zone dépliée de nouveau : la poignée revient, avec la hauteur choisie. | ✅ |
| 9 | Fermer l'onglet, le rouvrir. | Les deux hauteurs réglées sont retrouvées. | ✅ |
| 10 | Question : le contour des boutons suit la couleur d'accent du thème (le bleu des boutons de VS Code).<br>**[A]** C'est bien « la couleur du thème » que tu voulais.<br>**[B]** Prendre plutôt la couleur du texte. | Ta réponse : A ou B. | ✅ a |
| 11 | Question : les dessins des boutons ont un trait foncé, le même en thème clair et en thème sombre.<br>**[A]** Garder ainsi.<br>**[B]** Changer : dire comment. | Ta réponse : A ou B. | ✅ a |
| 12 | Question : « Signaler un problème » ouvre le formulaire de VS Code (ligne 5).<br>**[A]** Garder le formulaire de VS Code.<br>**[B]** Faire le même panneau que le « Signaler » de Kablix. | Ta réponse : A ou B. | ✅ b<br>→ fait (v2026.10.0.200), essai en lignes 5, 15 et 16 |
| 13 | Question : il y a une poignée sous la bibliothèque et une sous la liste des pièces.<br>La zone « Propriétés » prend le reste.<br>**[A]** Ça suffit.<br>**[B]** Ajouter une poignée dans « Propriétés », entre les réglages de la pièce et les propriétés du composant. | Ta réponse : A ou B. | ✅ a |
| 14 | Question : tant que tu n'as tiré aucune poignée, les zones dépliées se partagent la hauteur à parts égales (v2026.10.0.186).<br>**[A]** Garder les parts égales.<br>**[B]** D'autres hauteurs de départ : dire lesquelles. | Ta réponse : A ou B. | ✅ a |
| 15 | À la suite de la ligne 5, page ouverte (v2026.10.0.200). Rien n'est envoyé.<br>**1.** Écrire une phrase dans la description, cocher « Joindre le volume ».<br>**2.** « Enregistrer une copie… », choisir un dossier.<br>**3.** Ouvrir le zip : lire `rapport.txt`, un fichier de `journaux`, regarder `projet`. | Étape 2 : « Rapport enregistré. »<br>Étape 3 : ta phrase est dans `rapport.txt`, le volume dans `projet`.<br>Ni ton nom d'utilisateur, ni celui de l'ordinateur, ni ton adresse mail dans les journaux. | ✅ |
| 16 | Envoi réel (v2026.10.0.200, jamais essayé de mon côté).<br>**1.** Même page, écrire « essai K30 », volume coché.<br>**2.** « Envoyer ».<br>**3.** Regarder ta boîte mail. | Étape 2 : « Rapport envoyé. Merci ! », puis « Envoyer » reste grisé tant que le texte ne change pas.<br>Étape 3 : un mail arrive avec le zip, à la même adresse que les rapports de Kablix. | ✅ |
| 17 | Question : l'objet du mail est « [Kablix 2026.10.0] Kompix Editor : … ».<br>Le script qui reçoit les rapports écrit toujours « Kablix ».<br>**[A]** Garder ainsi.<br>**[B]** Écrire « [Kompix Editor 2026.10.0] … » : je change le script, tu le redéploies. | Ta réponse : A ou B. | ✅ b |

<!-- #endregion -->

<!-- #region ✅ K31. Tour complet au glissé gauche, légende des degrés de liberté, plaque du châssis (v2026.10.0.131, Kompix Editor) : traité -->

## K31. Tour complet au glissé gauche, légende des degrés de liberté, plaque du châssis (v2026.10.0.131, Kompix Editor)

Points neufs 2, 4 et 5 du todo. Glisser gauche : rotation sans butée en haut ni en bas. Sous le symbole des mouvements : « N degrés de liberté », flèches aux couleurs des axes (X rouge, Y vert, Z bleu). Plaque du châssis : plus annoncée « tenue ».

Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix) (ou n'importe quel volume).<br>Glisser gauche de haut en bas, longuement, sans lâcher (ou en plusieurs glissés). | La vue passe par-dessus la pièce et continue : on la voit par-dessous, la tête en bas, puis elle revient à la vue de départ après un tour complet.<br>Plus de butée au pôle. | ✅ |
| 2 | Dans la même vue :<br>**1.** Glisser gauche, de gauche à droite.<br>**2.** Glisser droit.<br>**3.** Ctrl + glisser gauche.<br>**4.** Molette. | Étape 1 : la vue tourne à l'horizontale, comme avant.<br>Étapes 2 et 3 : la vue se déplace sans tourner.<br>Étape 4 : la vue s'approche ou s'éloigne. | ✅ |
| 3 | Choisir une pièce puis tirer une de ses poignées (flèche de déplacement). | La pièce bouge, la vue ne tourne pas pendant ce temps. | ✅ |
| 4 | Réécrite (v2026.10.0.198, à installer avant).<br>Ouvrir [`kompix_editor\recette\chassis-lie.model3d.json`](../Kablix/kompix_editor/recette/chassis-lie.model3d.json) : le même châssis, avec une équerre contrainte à la plaque.<br>Clic sur `plaque` dans l'arbre.<br>Pourquoi un autre fichier : depuis la v2026.10.0.134, [`chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix) n'a plus aucun lien.<br>Sans lien, rien ne s'affiche (ton choix A en ligne 7).<br>L'araignée a des liens, donc elle affiche. | Zone « Propriétés » : « Libre : 3 translations (x, y, z), 3 rotations (x, y, z) ».<br>Sous le symbole, « 6 degrés de liberté » ; six flèches, deux rouges (X), deux vertes (Y), deux bleues (Z).<br>Poignées de déplacement présentes, plus de note « pièce tenue par ses contraintes » en bas à droite.<br>Voir [avant](docs/img/recette/k31-chassis-avant.webp) et [après](docs/img/recette/k31-chassis-apres.webp). | ✅ rien n'apparait alors que jusque là ça marchait et ça marche pour l'araignée |
| 5 | Ouvrir [`kompix_editor\docs\exemples\araignee-assemblee.model3d.json`](../Kablix/kompix_editor/docs/exemples/araignee-assemblee.model3d.json).<br>**1.** Clic sur `femur-gh` dans l'arbre (une cuisse, tenue par un pivot).<br>**2.** Clic sur `servo-hanche-gh` (vissé sur le corps).<br>**3.** Clic sur `corps` (pièce fixe, punaise enfoncée). | Étape 1 : « 1 degré de liberté » et une flèche courbe, à la couleur de l'axe du pivot (bleue s'il suit Z).<br>Étapes 2 et 3 : « 0 degré de liberté », sans dessin.<br>Voir [légende sur un pavé libre](docs/img/recette/k31-legende-ddl.webp). | ✅ |
| 6 | Même fichier, `femur-gh` choisi.<br>**1.** Tirer le curseur « Éclaté », puis le remettre à zéro.<br>**2.** Enfoncer « Vue Kablix », puis relâcher.<br>**3.** Enfoncer « Contraindre », puis Échap.<br>**4.** Ouvrir [`Kablix-mecatronique\docs\exemples\recette\essai-montage-neuf.model3d.json`](docs/exemples/recette/essai-montage-neuf.model3d.json) (rien n'y est lié) et cliquer sur la roue. | Étapes 1 à 3 : le symbole et sa légende disparaissent, puis reviennent.<br>Étape 4 : ni symbole ni légende. | ✅ |
| 7 | Question : dans un ensemble sans aucun lien, rien n'indique les mouvements d'une pièce (ligne 6, étape 4).<br>**[A]** Garder ainsi.<br>**[B]** Afficher « 6 degrés de liberté » dans ce cas aussi. | Ta réponse : A ou B. | ✅ a |
| 8 | Question : cas rare. La bague B porte la bague A par un pivot, mais A est plus haut dans la liste.<br>B affiche « 0 degré de liberté ». Pourtant on peut la tirer, et elle emmène A.<br>**[A]** Garder ainsi.<br>**[B]** Afficher B comme libre, puisqu'on peut la tirer. | Ta réponse : A ou B. | ✅ b       |
| 9 | Question : les flèches suivent les couleurs des axes.<br>Un mouvement en biais (ni X, ni Y, ni Z) reste en cyan pour un déplacement, en magenta pour une rotation.<br>**[A]** Garder ces deux couleurs.<br>**[B]** En changer : dire lesquelles. | Ta réponse : A ou B. | ✅ a |
| 10 | Question : dans la vue 3D de Kablix, la rotation bute encore en haut et en bas.<br>**[A]** Y mettre aussi le tour complet.<br>**[B]** Laisser Kablix ainsi. | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

## K32. Rôle fin de course (v2026.10.0.136, Kompix Editor)

Le rôle `fdc:` (fin de course, celui de Kablix v2026.11.5.484) est désormais connu de Kompix Editor.

Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

Le rôle se lit dans le nom de la pièce : `rôle:repère`. Il se change dans le champ « Nom » de la zone « Propriétés » (ligne 3). Fichier fourni, déjà nommé : [`kompix_editor\recette\essai-role-fdc.model3d.json`](../Kablix/kompix_editor/recette/essai-role-fdc.model3d.json), deux fins de course et une butée rouge. Le fermer sans enregistrer.

Ton image de la ligne 1 (« Volume 3D invalide ») : le premier fichier d'essai était mal fait, ses plaques n'avaient pas de contour. Le fichier ci-dessus le remplace (v2026.10.0.198).

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | À refaire : corrigé en v2026.10.0.209.<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.209 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir le fichier d'essai et regarder la vue.<br>**3.** Clic sur `fdc:S1` dans l'arbre, lire la zone « Propriétés ». | Étape 2 : deux vrais fins de course à levier, puis un bloc rouge, la butée.<br>Étape 3 : sous le nom de la pièce, « Rôle : fdc de S1 ». | ⬜ (ta réponse d'avant : ❓ OK mais dans ce fichier je ne vois que trois bloc gris) |
| 2 | **1.** Clic sur `fdc:` (rôle écrit sans repère).<br>**2.** Clic sur `butee:S2` (rôle qui n'existe pas). | Étape 1 : « Rôle fdc sans repère ».<br>Étape 2 : « Rôle inconnu : butee ». | ✅ |
| 3 | Ta réponse A : le champ « Nom » est fait (v2026.10.0.209).<br>**1.** Même fichier : clic sur `butee:S2`.<br>**2.** Zone « Propriétés », champ « Nom » : taper `fdc:S2`, puis Entrée.<br>**3.** Taper `fdc:S1`, déjà pris, puis Entrée.<br>**4.** Clic dans le vide de la vue, puis Ctrl+Z. | Étape 2 : la ligne de l'arbre change, et « Rôle : fdc de S2 » s'affiche.<br>Étape 3 : refusé, la raison est écrite sous le champ.<br>Étape 4 : la pièce s'appelle de nouveau `butee:S2`. | ⬜ (ta réponse d'avant : ✅ a) |

<!-- #region ✅ K33. Contraintes quel que soit l'angle (v2026.10.0.137, Kompix Editor) : traité -->

## K33. Contraintes quel que soit l'angle (v2026.10.0.137, Kompix Editor)

Votre demande de B1.7a : une contrainte s'applique même quand une plaque a été tournée d'un angle quelconque. La pièce mobile prend la plus petite rotation qui convient (un quart de tour s'il suffit, comme avant). Fichier d'essai : [`C:\- VS Code\Extensions\Kablix\kompix_editor\packages\kompix-core\test\fixtures\Test assemblage.model3d.json`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/Test%20assemblage.model3d.json). Le fermer à la fin sans enregistrer.

Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir le fichier d'essai.<br>**1.** Clic sur `arduino-uno` dans l'arbre.<br>**2.** Zone « Propriétés », « Rotation (°) » : taper `30` en Z, Entrée. Pour la pencher aussi : `17` en X.<br>**3.** Bouton « Contraindre ». Clic sur le milieu d'un grand bord de la carte (bulle « milieu d'arête »).<br>**4.** Clic sur le milieu d'un bord de `chassis-2-roues`.<br>**5.** « Appliquer ». | La carte vient se poser bord sur bord, milieu sur milieu.<br>Aucun message « Tourner la pièce d'abord ».<br>« Rotation (°) » montre des angles quelconques, pas des multiples de 90. | ✅ |
| 2 | Repartir du fichier neuf, carte tournée comme en 1.<br>**1.** « Contraindre » : dessous de la carte, puis dessus du châssis. Ne pas appliquer.<br>**2.** Touche F (ou bouton ⇅ « Inverser »), puis Échap.<br>**3.** « Contraindre » : bord d'un trou de vis de la carte, puis bord d'un trou du châssis.<br>**4.** Touche F, puis Échap. | Étape 1 : type « Face sur face », la carte se plaque sur le châssis.<br>Étape 3 : type « Trou sur trou », les deux trous sont l'un sur l'autre.<br>Étapes 2 et 4 : F donne l'autre sens de la même pose ; Échap rend la carte à sa place de départ. | ✅ |
| 3 | Refaire la ligne 1, puis Ctrl+Z.<br>Dans l'arbre, déplier `chassis-2-roues`. | La carte revient à sa pose tournée de départ.<br>Sous le châssis, plus aucun lien avec `arduino-uno`. | ✅ |
| 4 | **1.** Refaire la ligne 1.<br>**2.** Menu ☰, « Enregistrer sous… » : [`C:\tmp\essai-angle.model3d.json`](file:///C:/tmp/essai-angle.model3d.json).<br>**3.** Fermer, rouvrir ce fichier.<br>**4.** Dans l'arbre, déplier `chassis-2-roues`. | La carte est à la même place.<br>Sous le châssis, la ligne du lien avec `arduino-uno` commence par ✓ (bulle « Tenue »). | ✅ |
| 5 | Question : une pièce tournée d'un angle quelconque porte des axes (trous de fixation, prise `usb` de la carte).<br>Leur direction est arrondie à x, y ou z, car le fichier ne connaît que ces trois-là.<br>Kablix aussi.<br>**[A]** Permettre une direction quelconque : un lot pour le format, recopié dans Kablix.<br>**[B]** Garder l'arrondi. | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

<!-- #region ✅ K34. LED 5 mm en 3D : dôme lisse et intérieur (v2026.10.0.138, Kompix Editor) : traité -->

## K34. LED 5 mm en 3D : dôme lisse et intérieur (v2026.10.0.138, Kompix Editor)

Votre point 2.1 du todo : « faire un dome aux led et ajouter l'intérieur ». Refait en v2026.10.0.155 (P28.2) : le dôme est maintenant une vraie demi-sphère lisse, d'un seul tenant avec le corps. L'intérieur se voit à travers le boîtier, photodiode et phototransistor compris.

Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Les paquets sont déjà à jour, rien à récupérer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\led.kompix`](../Kablix/kompix_editor/components/led.kompix), tourner la vue, puis zoomer sur le haut de la LED. | Le haut est une demi-sphère lisse : ni marche, ni anneau, ni disque visible à travers.<br>Hauteur 8,6 mm au-dessus du sol.<br>À travers le boîtier : enclume large côté cathode (méplat) avec sa coupelle en V, poteau fin côté anode, puce dans la coupelle, fil d'or en arc de la puce au poteau.<br>Les électrodes prolongent les pattes, sans trou. | ✅ |
| 2 | Même paquet, zone « Propriétés », en bas à gauche : mettre « Longueur des pattes (mm) » à 8, puis à 2, puis à 27. | À 8 et à 2 : les deux pattes sont coupées à la même longueur, le boîtier ne bouge pas.<br>À 27 : l'anode est de nouveau plus longue que la cathode (27 et 25 mm). | ✅ |
| 3 | Même paquet : bouton « vue Kablix ». | L'intérieur se voit aussi.<br>Limite connue : la vue Kablix peint une pièce translucide d'un bloc, à sa profondeur moyenne ; la moitié avant de l'intérieur passe par-dessus le boîtier (moins teintée), la moitié arrière dessous.<br>Visible, mais pas exact comme dans la vue 3D de l'éditeur. | ✅ |
| 4 | Ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\rgb-led.kompix`](../Kablix/kompix_editor/components/rgb-led.kompix), tourner la vue.<br>Mettre « Longueur des pattes (mm) » à 8.<br>Cliquer ensuite sur « Vue Kablix ». | Même demi-sphère lisse que la LED simple.<br>Les quatre pattes sont coupées à 8 mm.<br>La vue Kablix montre aussi le boîtier et son dôme. | ✅ |
| 5 | Ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\photodiode.kompix`](../Kablix/kompix_editor/components/photodiode.kompix) et [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\phototransistor.kompix`](../Kablix/kompix_editor/components/phototransistor.kompix).<br>Zoomer sur le boîtier, puis changer « Teinte du boîtier (3D) » : Transparent, Bleu clair, Bleu, Bleu nuit, Noir. | Demi-sphère lisse.<br>À travers le boîtier transparent : une plage plate avec une grande puce, un poteau et un fil d'or.<br>La surface sensible est plus petite sur le phototransistor.<br>La teinte suit le choix ; en noir, l'intérieur ne se devine presque plus. | ✅ |
| 6 | Question : cotes choisies sans toi.<br>Coupelle de l'enclume ouverte sur 2 mm (2,4 mm sur la RVB), fond à 3,9 mm, bord à 5 mm, poteau jusqu'à 3,6 mm, puce de 0,3 × 0,3 mm, fil d'or de 0,1 mm culminant à 5,45 mm.<br>Ça te va ? | Ta réponse. | ✅ |
| 7 | Ta réponse « les 2 via une propriété » est faite.<br>Ouvrir [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\rgb-led.kompix`](../Kablix/kompix_editor/components/rgb-led.kompix).<br>Changer « Boîtier (3D) » : Diffusant, puis Transparent. | Diffusant : boîtier blanc laiteux, l'intérieur se devine à peine.<br>Transparent : on voit la coupelle, les trois puces rouge, verte et bleue et leurs fils d'or. | ✅ |
| 8 | Question : photodiode et phototransistor sans intérieur.<br>Faut-il leur en dessiner un (puce sur une électrode) ?<br>[Option A] oui ; [Option B] non. | Ta réponse. | ✅ A |
| 9 | Question : la teinte de la photodiode et du phototransistor se choisit dans une liste de cinq, transparent par défaut.<br>[A] Ça suffit.<br>[B] Il faut pouvoir choisir n'importe quelle couleur. | Ta réponse. | ✅ a |
| 10 | Question : la longueur des pattes, le boîtier et la teinte ne changent que le volume 3D.<br>Le dessin à plat de la feuille ne bouge pas.<br>[A] Ça va.<br>[B] Le dessin à plat doit suivre la teinte. | Ta réponse. | ✅ b |

<!-- #endregion -->

<!-- #region ✅ K35. Noms proposés à l'export, tensions du relais SRD (v2026.10.0.139, Kompix Editor) : traité -->

## K35. Noms proposés à l'export, tensions du relais SRD (v2026.10.0.139, Kompix Editor)

Vos points B3.4, B3.8 et X.1 / A11.5. Le nom proposé part de l'ensemble ; l'export laser y ajoute la largeur du trait. Le relais SRD propose toute sa série, de 3 à 60 V.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>Menu ☰ → « Exporter en STL pour l'impression 3D ».<br>Choisir « Ensemble entier ». | Nom proposé : `chassis-2-roues.stl`. | ✅ |
| 2 | Même paquet, menu ☰ → « Exporter en STL pour l'impression 3D ».<br>Choisir la pièce `plaque`. | Nom proposé : `chassis-2-roues-plaque.stl`. | ✅ |
| 3 | Même paquet, menu ☰ → « Exporter la pièce pour la découpe laser (SVG/DXF) ».<br>Choisir `plaque`.<br>Largeur du trait : `0.1`, Entrée. | Nom proposé : `chassis-2-roues-plaque-kerf-01.svg`. | ✅ |
| 4 | Même export laser, largeur du trait : `0`, Entrée. | Nom proposé : `chassis-2-roues-plaque-kerf-0.svg`. | ✅ |
| 5 | Ouvrir [`kompix_editor\components\relais-srd.kompix`](../Kablix/kompix_editor/components/relais-srd.kompix).<br>Zone « Propriétés » : ouvrir la liste « Tension de commande (V) ». | Dix valeurs : 3, 5, 6, 9, 12, 15, 18, 24, 48, 60. | ✅ volume refait avec son marquage (v2026.10.0.160) : à refaire en K41.4 et K41.5 |
| 6 | Même paquet : choisir 48, puis 60. | « 48VDC » puis « 60VDC » lisibles sous « SRD », dans le boîtier bleu. | ✅ |
| 7 | Question : pièce dont le nom commence déjà par celui de l'ensemble (`chassis-2-roues-plaque`).<br>Choix fait sans toi : pas de doublon, `chassis-2-roues-plaque.stl`.<br>Ça te va ? | Ta réponse. | ✅ |
| 8 | Question : la largeur du trait était déjà demandée avant le choix du fichier.<br>Ordre gardé : largeur, puis fichier.<br>Ça te va ? | Ta réponse. | ✅ |
| 9 | Question : largeurs écrites sans virgule ni zéro de fin.<br>0,15 → `-kerf-015`, 1,5 → `-kerf-15`, 0,2 → `-kerf-02`.<br>Ça te va ? | Ta réponse. | ✅ |

<!-- #endregion -->

## K36. Ctrl+A, bulles, légende contrastée, arborescence en retrait (v2026.10.0.154, Kompix Editor)

Points neufs 2, 6, 8, 9 et 10 du todo (P28.1). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>Cliquer dans la vue 3D, puis Ctrl+A. | Toutes les pièces visibles sont teintées dans la vue et surlignées dans la liste.<br>Aucun texte de la page n'est sélectionné. | ✅ |
| 2 | À refaire : corrigé en v2026.10.0.209.<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.209 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>Décocher la case « Afficher ou cacher » d'une équerre dans l'arbre.<br>**3.** Cliquer dans la vue 3D, Ctrl+A, puis Suppr.<br>**4.** Ctrl+Z, une seule fois. | Étape 3 : toutes les pièces visibles partent, **avec leurs axes et leurs liaisons**.<br>L'équerre décochée reste, avec les siens.<br>Étape 4 : tout revient, axes et liaisons compris. Seule l'équerre de l'étape 2 est décochée. | ⬜ (ta réponse d'avant : ❓ ok mais toutes les liaisons des pièves supprimées doivent aussi disparaitre) |
| 3 | Ctrl+A, puis Échap. | Plus aucune pièce choisie. | ✅ |
| 4 | Choisir une pièce, cliquer dans son champ Position X, puis Ctrl+A. | Seul le contenu du champ est sélectionné ; la pièce choisie ne change pas. | ✅ |
| 5 | S'arrêter avec la souris sur chaque bouton de la barre du haut, puis ouvrir le menu ☰ et s'arrêter sur ses lignes. | Chaque bulle commence par le nom du bouton ou de la ligne, par exemple « Contraindre : … ». | ✅ |
| 6 | Choisir une pièce, outil Déplacer actif.<br>S'arrêter sur la flèche rouge, puis la verte, puis la bleue. | Bulle « x », puis « y », puis « z ».<br>À côté des flèches : plus de bulle. | ✅ |
| 7 | Ouvrir [`kompix_editor\docs\exemples\araignee-assemblee.model3d.json`](../Kablix/kompix_editor/docs/exemples/araignee-assemblee.model3d.json).<br>Regarder la liste des pièces à gauche. | Chaque pièce portée est décalée vers la droite, sous celle qui la porte (servo sous le corps, fémur sous le servo…). | ✅ |
| 8 | Dans la même liste, cliquer la flèche d'une pièce qui en porte d'autres, puis recliquer. | Ses axes et ses liens se montrent, puis se cachent.<br>Les pièces portées suivent : elles se montrent et se cachent avec elle (changé en v2026.10.0.192, K24.28).<br>Rien ne change dans la vue 3D. | ✅ |
| 9 | Dans le même fichier, cliquer la punaise d'une pièce (elle devient fixe) et choisir cette pièce.<br>Ctrl+Z ensuite. | « 0 degré de liberté » est lisible, dans un rectangle arrondi clair en thème sombre, foncé en thème clair. | ✅ |
| 10 | Question : après Ctrl+A, on peut seulement supprimer les pièces, pas les déplacer ensemble.<br>[A] Ça suffit.<br>[B] Il faut aussi pouvoir les déplacer ensemble. | Ta réponse. | ✅ b<br>→ fait (v2026.10.0.199), essai en K69 |
| 11 | Question : ton enregistrement « tests » a changé des fichiers livrés.<br>Le relais SRD est revenu à 5 V avec tes retouches. Restent la LED blanche au lieu de rouge, l'araignée et le châssis.<br>Huit tests automatiques échouent encore : cinq pour l'araignée, un pour le châssis, deux pour la LED.<br>**[A]** Garder tes valeurs : j'adapte les tests.<br>**[B]** Remettre les anciennes valeurs. | Ta réponse : A ou B. | ✅ b<br>→ fait (v2026.10.0.197), essai et question en K67 |

---

## K37. HC-SR04 : circuits intégrés noirs, dos complet, point d'ancrage (v2026.10.0.156, Kompix Editor)

Points neufs 4 et 5 du todo (P28.3), puis P31.13 pour les lignes 1 et 5. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.201 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | À refaire : inscriptions de la face refaites (v2026.10.0.201).<br>**1.** Ouvrir [`kompix_editor\components\meca\hcsr04.kompix`](../Kablix/kompix_editor/components/meca/hcsr04.kompix).<br>**2.** Regarder la face avant (les deux transducteurs vers toi).<br>**3.** Tourner la vue pour comparer avec le dos. | VCC, TRIG, ECHO et GND se lisent, à la même taille qu'au dos.<br>T en bas à gauche, R en bas à droite.<br>Un trou de fixation à chaque coin. | ✅ corrigé v2026.10.0.201, à revérifier. Ton constat : ❓ Textes Vcc, trig, echo et gnd à grossir (même taille qu'u dos) Indiquer en bas T à gauche et R à droite |
| 2 | Tourner la vue pour voir le dos de la carte. | Trois circuits intégrés **noirs** à pattes grises.<br>Entre eux, deux colonnes de six petits composants avec leur nom (R1, C1…).<br>Points de soudure brillants. | ✅ |
| 3 | Regarder la barrette de broches, en bas au dos. | Corps noir, quatre broches coudées vers le bas.<br>Au dos, les noms VCC, TRIG, ECHO, GND sont en face des broches. | ✅ |
| 4 | Regarder les axes dans la vue : bouton « Axes » de la barre enfoncé (il l'est au départ). | Deux axes : `faisceau` au centre des transducteurs, `patte-1` à la base de la broche VCC, au bord de la carte (depuis la v2026.10.0.194 ; avant, au bout de la broche). | ✅ |
| 5 | À refaire : transducteurs, grilles et marquage refaits (v2026.10.0.201).<br>**1.** Ouvrir [`kompix_editor\components\meca\hcsr04.kompix`](../Kablix/kompix_editor/components/meca/hcsr04.kompix).<br>**2.** Zoomer sur un transducteur, de face puis un peu de côté.<br>**3.** Regarder le quartz, puis les trois circuits intégrés au dos.<br>**4.** Comparer avec un vrai HC-SR04 ou sa photo. | Étape 2 : transducteurs couleur aluminium, grille noire fine. À travers, on voit un disque et un petit cornet au fond.<br>Étape 3 : quartz en inox. U1 marqué EM78P153S, U2 LM324, U3 MAX232.<br>Étape 4 : ça ressemble au module. Sinon, dire ce qui cloche. | ✅ couleurs refaites (v2026.10.0.208), à juger en K65.1 seulement. Ton constat : ❓ tout bon  sauf les couleurs inox vs alu :<br>![K37-5-20270101-115202.png](recette-images/K37-5-20270101-115202.png)                                                                                                                                                                                                                                                                                                   |
| 6 | Regarder la planche des briques communes : ![K37 planche des briques](../Kablix/kompix_editor/docs/img/briques.png) | Chaque composant se reconnaît (circuits intégrés, barrettes, borniers, prises USB, jack, bouton…).<br>Sinon, dire lequel est à revoir : il servira à toutes les cartes. | ✅ |
| 7 | Question : les circuits intégrés du HC-SR04 n'ont rien d'écrit dessus, car leur référence change selon le fabricant.<br>[A] Les laisser vierges.<br>[B] Écrire une référence (donne-la pour U1, U2 et U3). | Ta réponse. | ✅ U1 : EM78P153S, U2 : LM324, U3 : MAX232<br>→ fait (v2026.10.0.201), essai en ligne 5 |
| 8 | Question : le point d'ancrage `patte-1` est au bout de la broche VCC, là où elle entre dans la platine d'essai.<br>[A] Bien placé.<br>[B] Le mettre à la base de la broche, contre la carte. | Ta réponse. | ✅ b<br>→ fait (v2026.10.0.194), essai en K64 |

---

## K38. DHT22 et PIR refaits comme les vrais modules (v2026.10.0.157, Kompix Editor)

Refait les lignes B2.10 et B2.11 (P28.4), puis P31.13 pour la ligne 1 et P31.14 pour le PIR (lignes 3, 4, 6, 7 et 8). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.202 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | À refaire : boîtier plus blanc, fentes ouvertes aussi sur les côtés (v2026.10.0.201).<br>Avant, une paroi très mince les bouchait de côté.<br>**1.** Ouvrir [`kompix_editor\components\dht22.kompix`](../Kablix/kompix_editor/components/dht22.kompix).<br>**2.** Regarder la face du dessus.<br>**3.** Regarder le capteur de côté, à hauteur des fentes. | Étape 2 : boîtier blanc, cinq rangées de fentes, le circuit visible au fond.<br>Étape 3 : on voit l'intérieur par les fentes, et le jour de l'autre côté.<br>Si tu voulais au contraire des fentes fermées, le dire ici. | ✅ corrigé v2026.10.0.201, à revérifier. Ton constat : ❌ plus blanc. Vu de coté ou de dessus les fentes ne sont pas traversantes |
| 2 | Tourner la vue pour voir les côtés et les broches. | Les fentes entament les côtés du boîtier.<br>Quatre broches grises sortent du bas, bien parallèles. | ✅ |
| 3 | À refaire : PIR refait d'après le module Seeed Studio de ton lien (v2026.10.0.202).<br>**1.** Ouvrir [`kompix_editor\components\pir.kompix`](../Kablix/kompix_editor/components/pir.kompix).<br>**2.** Regarder le dôme de près, en tournant autour. | Un dôme blanc laiteux à facettes, sur une embase carrée blanche.<br>On ne voit rien au travers.<br>Carte bleue, « PIR Sensor v1.0 » à gauche, cavalier noir à droite. | ✅                                                                                                                                                                                                                             |
| 4 | À refaire : dos du nouveau module (v2026.10.0.202).<br>Même fichier : tourner la vue pour voir le dos de la carte du PIR. | Un grand circuit intégré **noir** marqué TM2291, un petit marqué 662K.<br>Deux condensateurs jaunes marqués 476, des petits composants avec leur nom en blanc.<br>Trois broches dorées couchées, qui dépassent au bord de la carte, avec les noms OUT, VCC et GND. | ✅ corrigé v2026.10.0.202, à revérifier. Ton constat : ❌ cf ci dessus |
| 5 | Dans chacun des deux fichiers, regarder les axes dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Un axe `patte-1` à la base de la broche VCC, contre le boîtier ou la carte (depuis la v2026.10.0.194 ; avant, au bout de la broche). | ✅ voir réponse hcsr04<br>→ fait (v2026.10.0.194), essai en K64 |
| 6 | À refaire : PIR refait (v2026.10.0.202), DHT22 en ligne 1.<br>Comparer le PIR avec [la photo du module Seeed Studio](https://www.gotronic.fr/art-detecteur-infrarouge-pir-101020060-21995.htm). | Ça ressemble. Sinon, dire ce qui cloche. | ❓ "distance delay" trop gros et sort de la carte (le y de delay)<br>logo seed studio ici C:\- VS Code\Extensions\Kablix\kompix_editor\media\icone seed studio.svg |
| 7 | À refaire : dessin à plat du PIR refait d'après le même module (v2026.10.0.202).<br>Même fichier : regarder son dessin à plat. | Carte bleue, dôme blanc à facettes, cavalier noir en haut à droite, trois broches en bas.<br>Même taille et mêmes places que sur le volume.<br>Dans Kablix, l'ancien dessin reste jusqu'au point P31.23. | ❓ je n'ai trouvé que l'ancien dessin                                                                                         |
| 8 | À refaire : broches dans l'ordre du module Seeed Studio (v2026.10.0.202).<br>Même fichier, dôme vers toi et broches en bas : lire les pattes du dessin de gauche à droite. | OUT, VCC, GND.<br>Au dos, les mêmes noms sont en face des mêmes broches.<br>Dans Kablix, l'ancien ordre reste jusqu'au point P31.23. | ❓ je n'ai trouvé que l'ancien dessin                                                  |

---

## K39. Capteurs de flamme, de lumière, de gaz et de son refaits (v2026.10.0.158, Kompix Editor)

Refait la ligne B2.12 (P28.5). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\flame.kompix`](../Kablix/kompix_editor/components/flame.kompix).<br>Regarder le dessus de la carte. | Petite carte bleu nuit.<br>Au bout, une photodiode **noire** couchée, tenue par deux fils.<br>Un réglage bleu à vis blanche, un circuit intégré **noir** marqué LM393, deux LED blanches, des inscriptions blanches. | ✅ |
| 2 | Tourner la vue pour voir les broches et le dessous. | Quatre broches grises coudées sortent d'un corps noir, bien parallèles.<br>Points de soudure sous la carte. | ✅ |
| 3 | Ouvrir [`kompix_editor\components\photoresistor.kompix`](../Kablix/kompix_editor/components/photoresistor.kompix).<br>Regarder le capteur au bout de la carte. | Même carte que le capteur de flamme.<br>Au bout, une pastille claire avec un serpentin, tournée vers l'extérieur. | ✅ |
| 4 | Ouvrir [`kompix_editor\components\gas-sensor.kompix`](../Kablix/kompix_editor/components/gas-sensor.kompix).<br>Regarder le dessus, puis le dos. | Dessus : gros capteur rond en métal, coiffé d'une toile métallique, sur une carte bleue.<br>Dos : circuits intégrés **noirs** et petits composants, avec l'inscription MQ-2. | ✅ |
| 5 | Ta question : la bille jaune. Elle dit que l'axe est **choisi** ; toutes les autres sont bleues.<br>Rien de propre à ce capteur.<br>**1.** Ouvrir [`kompix_editor\components\sound.kompix`](../Kablix/kompix_editor/components/sound.kompix), regarder la bille au bord de la carte.<br>**2.** Cliquer sur la bille.<br>**3.** Cliquer dans le vide. | Étape 1 : bille bleue.<br>Étape 2 : jaune, et `patte-1` s'affiche dans « Propriétés ».<br>Étape 3 : bleue de nouveau.<br>Si elle est jaune dès l'étape 1, me le dire. | ⬜ (ta réponse d'avant : ❓ pourquoi la sphère de celui-ci est elle jaune) |
| 6 | À refaire : point d'ancrage déplacé (v2026.10.0.194).<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.194 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir chacun des quatre fichiers ci-dessus.<br>**3.** Regarder la bille de l'axe dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Un axe `patte-1` à la base d'une broche, au bord de la carte, plus au bout.<br>VCC pour `flame` et `photoresistor`, AOUT (marquée AO) pour `gas-sensor` et `sound`. | ✅ ton constat : décaler en bord de carte pour tous les composants |
| 7 | Comparer les quatre avec les vrais modules ou leur photo. | Ça ressemble. Sinon, dire lequel et ce qui cloche. | ✅ |
| 8 | Question : les quatre cartes ont maintenant la taille du vrai module, différente de leur dessin à plat (exemple, le gaz : 40 × 21 mm, contre 29 × 16 mm).<br>[A] Garder la vraie taille.<br>[B] Reprendre aussi les dessins à plat pour qu'ils aillent ensemble. | Ta réponse. | ✅ b |
| 9 | Question : le capteur de flamme est sur une carte bleue, comme son dessin.<br>Le modèle KY-026 est souvent noir, avec un grand réglage à vis dorée.<br>[A] Garder la carte bleue.<br>[B] Passer au modèle noir. | Ta réponse. | ✅ a |
| 10 | Question : sur le capteur de gaz, le dessin de Kablix donne AOUT, DOUT, GND, VCC.<br>La photo du vrai module montre DOUT, AOUT, GND, VCC.<br>[A] Garder l'ordre du dessin (les schémas existants ne bougent pas).<br>[B] Échanger AOUT et DOUT, dessin et volume, comme sur le vrai module. | Ta réponse. | ✅ b |

---

## K40. Capteurs de température, de pouls et d'inclinaison refaits (v2026.10.0.159, Kompix Editor)

Refait la ligne B2.13 (P28.5b). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\ntc-temp.kompix`](../Kablix/kompix_editor/components/ntc-temp.kompix).<br>Regarder le dessus de la carte. | Petite carte bleu nuit criblée de trous étamés.<br>Hors de la carte, une perle **noire** au bout de deux fils fins cintrés.<br>Une résistance marquée 103, des inscriptions blanches. | ✅ |
| 2 | Ouvrir [`kompix_editor\components\heartbeat.kompix`](../Kablix/kompix_editor/components/heartbeat.kompix).<br>Regarder la LED et le récepteur. | Une LED transparente couchée sur la carte, métal visible à l'intérieur.<br>Hors de la carte, un petit récepteur plat, transparent lui aussi. | ❌ emetteur et recepteur doivent ce faire face enn laissant la place de passer un goigt entre les 2/ La carte est noire https://www.amazon.es/-/en/Fielect-KY-039-Heartbeat-Sensor-Arduino/dp/B08HGRCZNZ |
| 3 | Ouvrir [`kompix_editor\components\tilt.kompix`](../Kablix/kompix_editor/components/tilt.kompix).<br>Regarder le dessus de la carte. | Un corps **bleu** à embouts blancs, couché en diagonale, un fil à chaque bout.<br>Il passe au-dessus d'une résistance sans la toucher. | ✅ |
| 4 | Dans chacun des trois fichiers, regarder les axes dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Un axe `patte-1` à la base de la broche GND, du côté marqué « - », au bord de la carte (depuis la v2026.10.0.194 ; avant, au bout de la broche). | ✅ |
| 5 | Comparer les trois avec les vrais modules ou leur photo. | Ça ressemble. Sinon, dire lequel et ce qui cloche. | ❌ |
| 6 | Ouvrir [`kompix_editor\components\pir.kompix`](../Kablix/kompix_editor/components/pir.kompix).<br>Tourner la vue pour voir le dos de la carte. | Les inscriptions sont **blanches**, plus bleu clair.<br>Depuis la v2026.10.0.202, le module est un autre : essai en K38, ligne 4. | ✅ |
| 7 | Ouvrir [`kompix_editor\components\meca\hcsr04.kompix`](../Kablix/kompix_editor/components/meca/hcsr04.kompix).<br>Tourner la vue pour voir le dos de la carte. | Les inscriptions (HC-SR04, U1, VCC…) sont **blanches**, plus bleu clair. | ✅ |
| 8 | Question : les trois cartes ont la taille du vrai module.<br>Le dessin à plat du capteur de température est environ 26 % plus grand.<br>[A] Garder la vraie taille.<br>[B] Reprendre aussi ce dessin à plat pour qu'ils aillent ensemble. | Ta réponse. | ✅ b |
| 9 | Question : les trois cartes sont bleu nuit, comme leurs dessins.<br>Les vraies sont souvent noires.<br>[A] Garder le bleu nuit.<br>[B] Passer au noir. | Ta réponse. | ✅ b |
| 10 | Question : le capteur de pouls suit ton dessin, une carte rectangulaire.<br>D'autres marques vendent sous le même nom (KY-039) un modèle rond avec un câble.<br>[A] Garder la carte rectangulaire.<br>[B] Passer au modèle rond, dessin compris. | Ta réponse. | ✅ a |

---

## K41. Relais OMRON et SRD refaits, marquage sur le volume (v2026.10.0.160, Kompix Editor)

Refait les lignes B2.14 et K35.5 (P28.6). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\relais.kompix`](../Kablix/kompix_editor/components/relais.kompix).<br>Regarder le volume de dessus. | Boîtier **noir** à arêtes arrondies.<br>On lit OMRON (la forme du vrai logo depuis la v2026.10.0.185), G5V-1, 5VDC et MADE IN CHINA.<br>Un trait blanc à gauche. | ✅ retouche le coin supérieur (pré du O de Oron) encoche cylindrique https://omronfs.omron.com/en_US/ecb/products/pdf/en-g5v_1.pdf |
| 2 | Tourner la vue pour voir les pattes. | Le boîtier est porté par six pattes grises.<br>Droites, carrées de 0,5 mm, au pas de 2,54 mm (v2026.10.0.185). | ✅ |
| 3 | Même fichier : zone « Propriétés », « Tension de commande (V) » : choisir 24. | « 24VDC » sur le dessin **et** sur le volume. | ✅ |
| 4 | Ouvrir [`kompix_editor\components\relais-srd.kompix`](../Kablix/kompix_editor/components/relais-srd.kompix).<br>Regarder le volume de dessus. | Boîtier **bleu vif** à inscriptions claires : logo, SONGLE en italique, 10A 250VAC…<br>Deux creux ronds.<br>En bas, la référence du relais. | ✅ |
| 5 | Même fichier : « Tension de commande (V) » : choisir 5, puis 48. | Sur le volume : « SRD-05VDC-SL-C », puis « SRD-48VDC-SL-C ». | ✅ |
| 6 | Dans chacun des deux fichiers, regarder les axes dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Un axe `patte-1` au bout de la patte B1, au sol, juste sous le boîtier. | ✅ |
| 7 | Comparer les deux avec les vrais relais ou leur photo. | Ça ressemble. Sinon, dire lequel et ce qui cloche. | ✅ |
| 8 | Question : le relais bleu porte la marque SONGLE, celle des modules pour Arduino.<br>Le composant s'appelle « Relais SANYOU SRD ».<br>[A] Garder SONGLE sur le boîtier.<br>[B] Écrire SANYOU sur le boîtier.<br>[C] Garder SONGLE et renommer le composant « Relais SRD ». | Ta réponse. | ✅ c |
| 9 | Question : le dessin de l'OMRON est plus large que le vrai relais.<br>Pattes du volume pliées vers les pastilles, ou droites ? | Ta réponse. | ✅ répondu en K21.1 : pattes droites en 3D, pastilles du dessin inchangées.<br>→ fait (v2026.10.0.185) |
| 10 | Question : la fiche de l'OMRON G5V-1 donne une bobine de 150 mW, soit 30 mA sous 5 V.<br>Kablix en simule 200, soit 40 mA.<br>[A] Garder 200 mW.<br>[B] Passer à 150 mW. | Ta réponse. | ✅ b |
| 11 | Question : sur le dessin de l'OMRON, NF est en haut et NO en bas ; la fiche du G5V-1, vue de dessus, donne l'inverse.<br>[A] Échanger, comme sur le SRD (la patte change de place dans les schémas existants).<br>[B] Garder le dessin. | Ta réponse. | ❌ il me semble que sur la doc officielle c'est bien NF en haut et NO en bas https://omronfs.omron.com/en_US/ecb/products/pdf/en-g5v_1.pdf |

---

## K42. Carte PCA9685 refaite, capteur Hall marqué (v2026.10.0.161, Kompix Editor)

Refait les lignes B2.15 et B1.9 (P28.7). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\pca9685.kompix`](../Kablix/kompix_editor/components/pca9685.kompix).<br>Regarder le volume de dessus. | Carte bleue à cinq trous.<br>Huit barrettes de broches, quatre en haut et quatre en bas.<br>Prise Grove **blanche** à gauche, bornier **bleu** à leviers orange à droite. | ❌ bouton orange à diviser par deux en hauteur et crux central moin creux (diviser par 2 aussi) |
| 2 | Même fichier : zoomer sur le milieu de la carte. | Circuit **noir** marqué PCA9685, avec ses pattes.<br>Oscillateur à couvercle métallique et deux condensateurs ronds en aluminium. | ✅ |
| 3 | Tourner la vue pour voir le dos de la carte. | Soudures des broches, six plages d'adresse AD0 à AD5 et inscriptions blanches. | ❌ doivent changer selon  le cochage des bit ADx |
| 4 | À refaire : axe retiré (v2026.10.0.194).<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.194 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`pca9685.kompix`](../Kablix/kompix_editor/components/pca9685.kompix), même fichier.<br>**3.** Regarder la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Aucune bille, aucun axe. | ✅ ton constat : sans intéret à supprimer pour l'instant |
| 5 | Comparer la carte avec la vraie ou sa photo. | Ça ressemble. Sinon, dire ce qui cloche. | ✅ |
| 6 | Ouvrir [`kompix_editor\components\meca\hall.kompix`](../Kablix/kompix_editor/components/meca/hall.kompix).<br>Tourner la vue. | Boîtier noir arrondi, avec une face plate.<br>On lit **A3144** sur la face plate.<br>Trois pattes grises, les deux de côté sont coudées. | ✅ |
| 7 | Même fichier : regarder les axes dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Un axe `patte-1` à la base de la patte V+, sous son coude, à gauche quand on lit A3144 (depuis la v2026.10.0.194 ; avant, au bout de la patte). | ✅ |
| 8 | Question : la carte PCA9685 a la taille de ton dessin, 68,5 × 48,1 mm.<br>Les composants du vrai module ont été écartés de 6 à 9 % pour suivre.<br>[A] Garder la taille du dessin.<br>[B] Passer à la vraie taille, quitte à refaire le dessin (les schémas existants seront à recâbler). | Ta réponse. | ✅ a |
| 9 | Question : ton dessin a des pastilles I²C et d'alimentation à côté de la carte.<br>Le vrai module n'a pas de broche à ces endroits, le volume non plus.<br>[A] Garder ainsi.<br>[B] Ajouter des fils en volume jusqu'à ces pastilles. | Ta réponse. | ✅ a |
| 10 | Question : le capteur Hall a le boîtier rond du fichier que tu as choisi.<br>Le vrai A3144 est souvent plus plat.<br>[A] Garder le boîtier rond.<br>[B] Passer au boîtier plat. | Ta réponse. | ✅ b |

## K43. Cartes Arduino Uno et Mega refaites (v2026.10.0.162, Kompix Editor)

Refait la ligne B7.6 pour l'Uno et la Mega (P28.8). Connecteurs repris en v2026.10.0.189 (P31.1) : lignes 5, 10 et 11. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.189 ou plus), puis recharger la fenêtre de VS Code.

Dans l'arbre, une carte tient en une seule ligne : ses axes ne se voient plus que dans la vue 3D (K60).

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\arduino-uno.kompix`](../Kablix/kompix_editor/components/arduino-uno.kompix).<br>Regarder le volume de dessus. | Carte bleu-vert au contour de la vraie Uno.<br>Prise USB et jack à gauche, connecteurs noirs en haut et en bas.<br>Signe de l'infini, ARDUINO et UNO R3 en blanc. | ✅ |
| 2 | Même fichier : zoomer sur le bas à droite de la carte. | Long circuit **noir** marqué ATMEGA328P-PU, posé sur son support.<br>Nom de chaque broche écrit à côté du connecteur. | ✅ |
| 3 | Tourner la vue pour voir le dos de la carte. | Soudures sous chaque connecteur.<br>Inscriptions blanches qui se lisent à l'endroit. | ✅ changer la couleur des soudures de tous les composant (etain plomb brillant) |
| 4 | Même fichier : regarder les axes dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Un axe sous chacun des quatre trous, un à la prise USB, un au centre.<br>Un axe `patte-1` au bout gauche du connecteur d'alimentation. | ✅ |
| 5 | Ouvrir [`kompix_editor\components\arduino-uno.kompix`](../Kablix/kompix_editor/components/arduino-uno.kompix).<br>**1.** Zoomer sur le connecteur du haut, côté intérieur de la carte.<br>**2.** Tourner la vue pour voir ce même connecteur depuis l'extérieur.<br>**3.** Faire pareil avec le connecteur du bas.<br>**4.** Regarder le dessus des connecteurs, entre 7 et 8, puis entre VIN et A0. | Étapes 1 à 3 : nom des broches écrit des deux côtés de chaque connecteur, lisible à l'endroit.<br>Bande blanche « DIGITAL (PWM~) » de 13 à 0.<br>Étape 4 : connecteur plein dans les deux intervalles, sans trou. | ✅ corrigé v2026.10.0.189 (Kompix Editor) — ton constat : ❌ dans le todo |
| 6 | Ouvrir [`kompix_editor\components\arduino-mega.kompix`](../Kablix/kompix_editor/components/arduino-mega.kompix).<br>Regarder le volume de dessus. | Même allure que l'Uno, en plus long.<br>Circuit noir carré ATMEGA2560 au milieu.<br>Double barrette 22 à 53 à droite. | ✅ |
| 7 | Même fichier : tourner la vue pour voir le dos, puis regarder les axes (bouton « Axes » enfoncé, il l'est au départ). | Soudures et inscriptions au dos.<br>Six axes de fixation, et `patte-1` au bout gauche du connecteur d'alimentation. | ✅ |
| 8 | Comparer la Mega avec la vraie carte ou sa photo. | Ça ressemble. Sinon, dire ce qui cloche. | ✅ |
| 9 | Question : les pistes de cuivre, visibles sous le vernis des vraies cartes, ne sont pas dessinées.<br>[A] Garder ainsi.<br>[B] Ajouter les pistes principales, en plus foncé (paquets plus lourds). | Ta réponse. | ✅ a |
| 10 | Ouvrir [`kompix_editor\components\arduino-mega.kompix`](../Kablix/kompix_editor/components/arduino-mega.kompix).<br>Regarder les connecteurs du haut et du bas, des deux côtés, puis de dessus. | Nom des broches écrit des deux côtés, lisible à l'endroit.<br>Connecteur plein, sans trou, entre 7 et 8, entre 0 et 14, entre VIN et A0, entre A7 et A8. | ✅ |
| 11 | Question : sur la Mega, la bande « PWM » du connecteur va de 13 à 2, car 1 et 0 n'ont pas de PWM.<br>[A] Garder ainsi.<br>[B] La prolonger jusqu'à 0, comme sur l'Uno. | Ta réponse. | ❓ de 13 à 2 DIGITAL, 1-0 et 14 à 21 COMMUNICATION 22 à 52 DIGITAL A0 à A15 ANALOG IN |

---

<!-- #region ✅ K44. Cartes Arduino Nano et Raspberry Pi Pico refaites (v2026.10.0.163, Kompix Editor) : traité -->

## K44. Cartes Arduino Nano et Raspberry Pi Pico refaites (v2026.10.0.163, Kompix Editor)

Refait la ligne B7.6 pour le Nano et les quatre Pico (P28.9). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

Dans l'arbre, une carte tient en une seule ligne : ses axes ne se voient plus que dans la vue 3D (K60). Les Pico s'ouvrent sans barrettes de broches ; la propriété « Barrettes de broches » les ajoute, essai en K61.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\arduino-nano.kompix`](../Kablix/kompix_editor/components/arduino-nano.kompix).<br>Regarder le volume de dessus. | Petite carte bleu-vert, prise mini-USB à gauche.<br>Circuit noir en losange au milieu, bouton reset, quatre LED.<br>Six broches dorées debout à droite.<br>Nom de chaque broche en blanc. | ✅ |
| 2 | Même fichier : tourner la vue pour voir le dos. | Deux barrettes noires, broches dorées vers le bas.<br>Circuit noir long et petits composants entre les deux. | ✅ |
| 3 | Comparer le Nano avec la vraie carte ou sa photo. | Ça ressemble. Sinon, dire ce qui cloche. | ✅ |
| 4 | Ouvrir [`kompix_editor\components\pico.kompix`](../Kablix/kompix_editor/components/pico.kompix).<br>Regarder le volume de dessus. | Carte verte à bord crénelé, pastilles dorées percées.<br>Prise micro-USB à gauche, bouton blanc BOOTSEL.<br>Circuit noir carré avec la framboise. | ✅ |
| 5 | Même fichier : tourner la vue pour voir le dos. | Nom de chaque broche en blanc, lisible à l'endroit. | ✅ |
| 6 | Même fichier : regarder les axes dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Un axe sous chacun des quatre trous, un à la prise USB, un au centre.<br>Un axe `patte-1` sur la pastille 1. | ✅ |
| 7 | Ouvrir [`kompix_editor\components\picow.kompix`](../Kablix/kompix_editor/components/picow.kompix).<br>Comparer avec la vraie carte ou sa photo. | Comme la Pico, avec un capot métallique à droite du circuit noir.<br>Ça ressemble. Sinon, dire ce qui cloche. | ✅ |
| 8 | Ouvrir [`kompix_editor\components\pico2.kompix`](../Kablix/kompix_editor/components/pico2.kompix), puis [`kompix_editor\components\pico2w.kompix`](../Kablix/kompix_editor/components/pico2w.kompix). | Mêmes cartes que la Pico et la Pico W.<br>Le circuit noir est marqué RP2350. | ✅ |
| 9 | Question : le Nano est dessiné avec ses barrettes soudées, broches vers le bas.<br>[A] Garder ainsi.<br>[B] Au choix, comme les Pico : une propriété « Barrettes de broches » (K61). | Ta réponse. | ✅ b |

<!-- #endregion -->

---

## K45. Grove Shield pour Pico et platine d'essai refaits (v2026.10.0.164, Kompix Editor)

Refait la ligne B2.16 pour ces deux composants (P28.10). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\grove-pico.kompix`](../Kablix/kompix_editor/components/grove-pico.kompix).<br>Regarder le volume de dessus. | Carte verte, cinq prises Grove blanches en haut et cinq en bas.<br>Deux longues barrettes noires au milieu.<br>Broches SPI dorées en bas à gauche, interrupteur métallique en haut à gauche.<br>Noms des prises en blanc. | ❓ Sur cette carte c'est le bon logo seed à mettre sur toutes les groves |
| 2 | Même fichier : tourner la vue pour voir le dos. | Un point de soudure par broche. | ✅ |
| 3 | Même fichier : regarder les axes dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Un axe `patte-1` sur le premier contact de la barrette noire du bas, à gauche (GP0).<br>Un axe `dessous`, un axe `socle`. | ✅ |
| 4 | Comparer le shield avec la vraie carte ou sa photo. | Ça ressemble. Sinon, dire ce qui cloche. | ✅ |
| 5 | Ouvrir [`kompix_editor\components\breadboard.kompix`](../Kablix/kompix_editor/components/breadboard.kompix).<br>Regarder le volume de dessus. | Platine crème, trous à fond sombre, rainure au milieu.<br>Numéros de colonnes, lettres a à j, + et −.<br>Traits rouges et bleus le long des rails, petits tenons sur deux bords. | ✅ |
| 6 | Même fichier : mettre la propriété Taille sur Grande, puis sur Mini. | Grande : même platine, 63 colonnes.<br>Mini : petite platine blanche à bord chanfreiné, sans rails ni inscriptions. | ✅ |
| 7 | Comparer la platine avec une vraie. | Ça ressemble. Sinon, dire ce qui cloche. | ✅ faire apparaitre les barette de cuivre en dessous pour montrer les liaisons |
| 8 | Question : le shield du dessin fait 57,8 × 62,8 mm, la vraie carte environ 56 × 56 mm.<br>[A] Garder la taille du dessin : les broches 3D restent sur les pattes du schéma.<br>[B] Passer à la taille réelle : il faudra redessiner aussi le composant plat. | Ta réponse. | ❌ b : mas on garde la vue 2d |

---

<!-- #region ✅ K46. Grove Shield pour Uno (v2026.10.0.165, Kompix Editor) : traité -->

## K46. Grove Shield pour Uno (v2026.10.0.165, Kompix Editor)

Dernier composant de la ligne B2.16 (P28.10b). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\grove-uno.kompix`](../Kablix/kompix_editor/components/grove-uno.kompix).<br>Regarder le volume de dessus. | Carte noire, barrettes bleues en haut et en bas.<br>Quatre prises blanches couchées à gauche (A0 à A3), douze prises debout.<br>En bas à gauche : interrupteur gris, bouton, LED verte.<br>Noms des prises et des contacts en blanc. | ✅ |
| 2 | Même fichier : tourner la vue pour voir le dos. | Longues broches dorées sous les barrettes bleues.<br>Une prise noire à six trous (ICSP).<br>Points de soudure et inscriptions. | ✅ |
| 3 | Même fichier : regarder les axes dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | Un axe `patte-1` sur la première broche de la barrette bleue du bas, à gauche.<br>Un axe `uno` juste dessous, sous la carte.<br>Un axe `dessous` au centre. | ✅ |
| 4 | Comparer avec la vraie carte ou sa photo. | Ça ressemble. Sinon, dire ce qui cloche. | ✅ |
| 5 | Menu ☰, « Nouveau volume 3D (.model3d.json) » : [`C:\tmp\essai-shield.model3d.json`](file:///C:/tmp/essai-shield.model3d.json).<br>Depuis la bibliothèque, y glisser l'Arduino Uno, puis le Grove Shield (Uno). | Les deux cartes sont dans la vue. | ✅ |
| 6 | Bouton « Liaison » de la barre.<br>Premier clic : axe `uno` du shield.<br>Second clic : axe `patte-1` de l'Uno (au bout gauche du connecteur d'alimentation).<br>Type « Pivot », puis « Appliquer ». | Le shield se pose au-dessus de l'Uno.<br>Ses broches entrent dans les barrettes de l'Uno. | ✅ |
| 7 | Tourner la vue, regarder de côté entre les deux cartes. | Rien ne se touche : la prise USB et le jack passent sous le shield. | ✅ |
| 8 | Question : 12,5 mm séparent les deux cartes. Les broches ne vont pas au fond, pour laisser passer le jack.<br>[A] Garder ainsi.<br>[B] Une autre distance, mesurée sur tes cartes : donner la valeur. | Ta réponse. | ✅ a |

<!-- #endregion -->

---

<!-- #region ✅ K47. Roue folle (v2026.10.0.166, Kompix Editor) : traité -->

## K47. Roue folle (v2026.10.0.166, Kompix Editor)

Point 7 de tes demandes du 28/12 (P28.12). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\roue-folle.kompix`](../Kablix/kompix_editor/components/meca/roue-folle.kompix).<br>Tourner autour du volume. | Platine grise à quatre oreilles percées, en haut.<br>Dessous, une chape grise à deux joues.<br>Un galet blanc entre les joues, un peu en arrière. | ✅ |
| 2 | Comparer avec la photo de ton lien (point 7 des demandes). | Ça ressemble. Sinon, dire ce qui cloche. | ✅ |
| 3 | Même fichier : regarder les axes dans la vue (bouton « Axes » de la barre enfoncé, il l'est au départ). | `pose` au centre du dessus de la platine.<br>`fixation-1` à `fixation-4` au centre des trous.<br>`pivot` sous le rivet, `moyeu` au centre du galet. | ✅ |
| 4 | Menu ☰, « Nouveau volume 3D (.model3d.json) » : [`C:\tmp\essai-roue-folle.model3d.json`](file:///C:/tmp/essai-roue-folle.model3d.json).<br>Depuis la bibliothèque, y glisser le châssis 2 roues, puis la roue folle. | Les deux pièces sont dans la vue. | ✅ |
| 5 | Bouton « Liaison » de la barre.<br>Premier clic : axe `pose` de la roue folle.<br>Second clic : axe `roue-folle` du châssis.<br>Type « Pivot », puis « Appliquer ». | La roue folle se plaque sous le châssis, à l'arrière. | ✅ |
| 6 | Dans l'arbre, déplier `roue-folle`. Sur la ligne de la liaison, taper `-45` dans « Angle (°) », Entrée.<br>Enfoncer le bouton « Collisions » de la barre. | Deux trous de la platine tombent en face des deux trous du châssis.<br>À côté du bouton : « Aucune collision ». | ✅ |
| 7 | Question : le vendeur ne donne pas les cotes. Hauteur 43,75 mm, galet Ø 30 × 14, trous à 30 mm en diagonale : estimés.<br>**[A]** Garder : elle va pile sous le châssis 2 roues.<br>**[B]** Prendre les cotes de la tienne : donner hauteur, diamètre et largeur du galet, entraxe des trous. | Ta réponse : A ou B. | ✅ a |
| 8 | Question : la roue folle est d'un seul bloc. En simulation, elle ne pivote pas et son galet ne tourne pas.<br>**[A]** Laisser ainsi.<br>**[B]** La faire pivoter et rouler avec le robot, dans un prochain lot. | Ta réponse : A ou B. | ✅ b |

<!-- #endregion -->

---

<!-- #region ✅ K48. Roue agrandie et pièce qui ne se retourne plus (v2026.10.0.167, Kompix Editor) : traité -->

## K48. Roue agrandie et pièce qui ne se retourne plus (v2026.10.0.167, Kompix Editor)

Tes constats de K12.5 et K13.1 (P28.13). Lignes 1 à 3 et 8 réécrites pour la nouvelle roue (v2026.10.0.172). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Fichier d'essai : [`Kablix-mecatronique\docs\exemples\recette\essai-montage-neuf.model3d.json`](docs/exemples/recette/essai-montage-neuf.model3d.json). Le fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir le fichier d'essai.<br>Clic sur la roue, lire la zone « Propriétés ». | Diamètre : 65.<br>« Largeur (mm) » : 25,2 environ, en gris (elle se règle plus bas, dans « Largeur (bande de roulement) »). | ✅ |
| 2 | Diamètre : taper `100`, Entrée.<br>Puis `40`, Entrée. | La roue est plus haute, puis plus basse.<br>Largeur : toujours 25,2. Le moyeu ne grossit pas. | ✅ |
| 3 | Ctrl+Z deux fois.<br>Clic sur le moteur, lire la zone « Propriétés ». | La roue revient à 65.<br>Pour le moteur, le champ s'appelle toujours « Épaisseur (mm) ». | ✅ mais impossible de changer épaisseur du moteur |
| 4 | Se placer à droite du montage, pour voir le flanc du moteur et l'équerre la plus à droite du châssis.<br>« Contraindre ». Clic sur le bord du trou de vis du haut, sur ce flanc du moteur.<br>Clic sur le bord du trou du haut de l'équerre.<br>Ne pas appliquer. | Le moteur vient à l'équerre sans se retourner : il montre toujours le même flanc.<br>Les deux trous sont l'un sur l'autre, les deux faces dans le même plan. | ✅ |
| 5 | Corrigée (v2026.10.0.198, à installer avant) : refaire la ligne 4.<br>Taper `-3` dans « Décalage » (l'épaisseur de l'équerre), puis « Appliquer ». | Le signe moins reste dans le champ (avant, il s'effaçait).<br>Le moteur se range entre les deux équerres de droite. | ✅ le décalage ne marche pas |
| 6 | Refaire « Contraindre » avec les trous du bas, Décalage `-3`, « Appliquer ». | Rien ne bouge. | ✅ |
| 7 | Ctrl+Z deux fois.<br>Refaire la ligne 4, puis touche F, encore F, Échap. | Premier F : le moteur se retourne et se plaque dehors, contre l'équerre.<br>Second F : il revient dans son sens.<br>Échap : il reprend sa place de départ. | ✅ |
| 8 | Clic sur la roue.<br>« Largeur (bande de roulement) » : taper `40`, Entrée. Puis Ctrl+Z. | La roue s'élargit, son diamètre reste le même.<br>Ctrl+Z la remet à 25,2. | ✅ |
| 9 | Question : quand les deux trous regardent du même côté, la pièce entre dans l'épaisseur de l'autre, d'où le `-3` de la ligne 5.<br>**[A]** Garder : tu tapes le décalage.<br>**[B]** Proposer d'office l'épaisseur de la pièce fixe comme décalage. | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

---

## K49. Bras robot et import des dessins SVG (v2026.10.0.169, Kompix Editor)

Ta demande de K10.6 (P28.16), première partie : la mécanique. La suite est livrée : le câblage dans Kablix en K50, l'assemblage importé d'un coup en K51. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Dossier de l'exemple : [`kompix_editor\docs\exemples\bras-robot`](../Kablix/kompix_editor/docs/exemples/bras-robot/). Tout fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`bras-robot.model3d.json`](../Kablix/kompix_editor/docs/exemples/bras-robot/bras-robot.model3d.json).<br>Tourner autour. | Un bras complet : base sombre sur quatre pieds, plateau rond, bras, avant-bras, pince.<br>La carte PCA9685 et le Pico sont à l'arrière, sur des entretoises en laiton. | ✅ entretoise en plastique à ajouter dans meca avec diametre interieur et exterieur ajustable de même qu hauteur. + Boulon (vis + écrou) Tete variable, couleur  inox ou plastique blanc emplaceme de l'écrou ahustable |
| 2 | Dans l'arbre des pièces, déplier `plateau`.<br>▶ sous son pivot. | Tout le haut du bras tourne sur la base, d'un quart de tour de chaque côté. Les cartes ne bougent pas. | ✅ |
| 3 | De même, ▶ sous le pivot de `bras`, puis d'`avant-bras`, puis de `machoire-mobile`. | L'épaule et le coude se penchent, la pince s'ouvre vers le bas.<br>Aucune collision annoncée quand une seule articulation bouge. | ✅ |
| 4 | Ouvrir le dessin [`bras.svg`](../Kablix/kompix_editor/docs/exemples/bras-robot/svg/bras.svg) dans Inkscape, le regarder, le fermer. | Un bras orange et un avant-bras vert, à l'échelle 1. Les trous sont en blanc. | ✅ |
| 5 | Palette de commandes, « Nouveau volume 3D », nom `essai-svg` dans un dossier jetable.<br>Menu ☰, « Importer un fichier (maillage, STEP, SVG)… », choisir `bras.svg`. | Deux plaques de 3 mm percées, de la couleur du dessin, avec un chevron clair sur chacune.<br>Dans l'arbre : `bras`, `bras-chevron`, `avant-bras`, `avant-bras-chevron`. | ✅ |
| 6 | Ctrl+Z, puis Ctrl+Y. | Les quatre pièces partent d'un coup, puis reviennent. | ✅ |
| 7 | Dans le même volume, importer [`imports\pince.glb`](../Kablix/kompix_editor/docs/exemples/bras-robot/imports/pince.glb). | Trois pièces en couleurs : support et mâchoire bleus, mâchoire mobile orange, garnitures noires. | ✅ |
| 8 | Lire le guide [`README.md`](../Kablix/kompix_editor/docs/exemples/bras-robot/README.md) et refaire les étapes 1 à 7 (jusqu'au plateau qui tourne). | Chaque étape se fait comme écrit. Sinon, dire laquelle bloque. | ⬜ |
| 9 | Question : les cotes viennent des volumes de la bibliothèque, rien n'a été découpé en vrai.<br>**[A]** L'exemple reste une démonstration à l'écran.<br>**[B]** Tu veux le fabriquer : un lot prépare les fichiers de découpe et d'impression, avec tes jeux de montage. | Ta réponse : A ou B. | ✅ P8 b un  vrai robot fonctionnel avec des fixation plus avancé que l'assemblage en bout de servo (reprend l'assemblage de mon arraignée dans freecad) la pince avec des mort à déplacement paraleles |

---

## K50. Bras robot câblé et programmé dans Kablix (v2026.10.0.170, Kompix Editor)

Ta demande de K10.6 (P28.16b), deuxième partie : l'électronique. Avant de commencer : installer un Kablix à jour, puis recharger la fenêtre de VS Code. Dossier de l'exemple : [`kompix_editor\docs\exemples\bras-robot`](../Kablix/kompix_editor/docs/exemples/bras-robot/). Tout fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`bras-robot.projix`](../Kablix/kompix_editor/docs/exemples/bras-robot/bras-robot.projix) avec Kablix. | Quatre servos en haut, la carte PCA9685 au milieu, le Pico dessous, l'alimentation à droite.<br>Fils rangés, aucun fil en l'air. Le programme `bras-robot.py` est associé. | ✅ |
| 2 | Bouton **3D** de la barre. | Le bras complet, en couleurs, avec ses deux cartes à l'arrière. Aucune pièce signalée en défaut. | ✅ |
| 3 | Garder la vue 3D ouverte et lancer la simulation. | Le bras ouvre la pince, descend, serre, remonte, tourne, dépose et revient.<br>Il recommence en boucle. | ✅ |
| 4 | Regarder le moniteur série et les servos de la feuille. | Le nom de chaque étape et ses quatre angles.<br>Les palonniers de la feuille tournent en même temps que le bras. | ✅ |
| 5 | Arrêter. Dans [`bras-robot.py`](../Kablix/kompix_editor/docs/exemples/bras-robot/bras-robot.py), remplacer les quatre `170` par `10` (Tourner, Poser, Lâcher, Relever).<br>Relancer. | Le bras tourne et dépose de l'autre côté. | ✅ |
| 6 | Ctrl+Z dans le programme pour remettre les `170`.<br>Supprimer le fil rouge entre l'alimentation et la carte, puis relancer. | Les servos ne bougent plus : ils n'ont plus de courant. | ✅ |
| 7 | Ctrl+Z sur la feuille pour remettre le fil.<br>Lire dans le guide [`README.md`](../Kablix/kompix_editor/docs/exemples/bras-robot/README.md) la partie « Le faire bouger dans Kablix ». | Le câblage et les angles décrits sont ceux que tu vois. Sinon, dire lesquels. | ⬜ |
| 8 | Question : le projet du bras transporte ses propres volumes du Pico et de la PCA9685.<br>Depuis, Kablix connaît le volume des quatre Pico (v2026.11.5.532, essai en A17). Il ne manque plus que la PCA9685.<br>**[A]** Garder ainsi : le projet s'ouvre partout, mais déplacer une de ces deux cartes sur la feuille ne la bouge pas en 3D.<br>**[B]** Ajouter la PCA9685 à Kablix, dans un prochain lot : les deux cartes suivront la feuille, l'extension sera un peu plus lourde. | Ta réponse : A ou B. | ✅ b |

## K51. Bras robot importé d'un coup (v2026.10.0.171, Kompix Editor)

Ta demande de K10.6 (P28.16c), deuxième exemple : un assemblage 3D complet en couleurs, auquel on n'ajoute que l'électronique. Avant de commencer : installer un Kompix Editor et un Kablix à jour, puis recharger la fenêtre de VS Code. Dossier de l'exemple : [`kompix_editor\docs\exemples\bras-robot-importe`](../Kablix/kompix_editor/docs/exemples/bras-robot-importe/). Tout fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`bras-importe.model3d.json`](../Kablix/kompix_editor/docs/exemples/bras-robot-importe/bras-importe.model3d.json) avec Kompix Editor. | Un bras blanc, orange et graphite, avec quatre servos et deux cartes sur le socle. | ✅ |
| 2 | Dans l'arbre des pièces, déplier les pièces qui portent un pivot, puis cliquer sur ▶ sous chacun des quatre pivots. | Le socle tourne, l'épaule et le coude plient, la pince s'ouvre.<br>Les pièces portées suivent. | ✅ |
| 3 | Commande « Nouveau volume 3D ». Menu ☰ → « Importer un fichier (maillage, STEP, SVG)… », choisir [`bras-complet.glb`](../Kablix/kompix_editor/docs/exemples/bras-robot-importe/imports/bras-complet.glb). | Huit pièces en couleurs, déjà à leur place. | ✅ |
| 4 | Ctrl+Z, puis Ctrl+Y. | Les huit pièces partent d'un coup, puis reviennent d'un coup. | ✅ |
| 5 | Dans ce volume, suivre les étapes 2 à 6 du guide [`README.md`](../Kablix/kompix_editor/docs/exemples/bras-robot-importe/README.md), au moins pour `servo-base`. | Chaque étape se fait comme écrit et le plateau tourne avec ▶. Sinon, dire à quelle étape tu bloques. | ⬜ |
| 6 | Ouvrir [`bras-importe.projix`](../Kablix/kompix_editor/docs/exemples/bras-robot-importe/bras-importe.projix) avec Kablix, puis bouton **3D** de la barre. | Schéma câblé, et le même bras en couleurs dans la vue 3D. Aucune pièce signalée en défaut. | ✅ |
| 7 | Garder la vue 3D ouverte et lancer la simulation. | Le bras ouvre la pince, descend, serre, remonte, tourne, dépose et revient, en boucle. | ✅ |
| 8 | Importer un de tes assemblages STEP en couleurs dans un projet Kablix neuf (commande « Importer un assemblage STEP dans un projet Kablix… »), puis ouvrir la vue 3D de Kablix. | Chaque pièce garde la couleur du STEP. | ❓ met un lien  vers un tel assemblage |
| 9 | Question : pour passer un volume monté dans un projet Kablix, il faut aujourd'hui un script.<br>**[A]** Ajouter une commande dans Kompix Editor : ton propre bras passera dans Kablix en un clic.<br>**[B]** Laisser ainsi : seuls les exemples fournis passent dans Kablix. | Ta réponse : A ou B. Dire aussi si l'allure du robot te va. | ✅ a a retoucher comme déjà dis |

---

## K52. Roue réglable et imprimable (v2026.10.0.172, Kompix Editor)

Ton constat de K12.5 (P29.3). La roue du `.model3d.json` ne marchait pas parce que ton Kompix Editor installé contient encore une ancienne roue. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Tout fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`roue.kompix`](../Kablix/kompix_editor/components/meca/roue.kompix).<br>Lire le panneau Propriétés. | Diamètre 65, largeur 25,2, essieu 5,4, deux méplats de 0,85, impression en deux pièces. | ✅ |
| 2 | « Diamètre » à `120`. | Roue plus haute. Largeur, moyeu et trou inchangés. | ✅ |
| 3 | « Largeur (bande de roulement) » à `40`. | Pneu et jante plus larges. Diamètre inchangé. | ✅ |
| 4 | « Diamètre de l'essieu » à `8`, puis « Méplats de l'essieu » sur « 1 méplat », puis sur « Aucun (rond) ».<br>Regarder le trou, côté moyeu. | Trou plus grand, puis en forme de D, puis rond.<br>En rond, « Profondeur du méplat » disparaît. | ✅ |
| 5 | Regarder le dessin 2D du même fichier. | La roue vue de droite : pneu, jante, cinq branches. | ✅ |
| 6 | Remettre les valeurs de la ligne 1.<br>Commande « Exporter pour l'impression 3D (3MF, STL) », choisir `jante`, enregistrer le `.3mf` proposé.<br>Recommencer avec `pneu`. | Deux fichiers. Dans Bambu Studio, chacun est une pièce entière, posée à plat. | ✅ |
| 7 | « Impression 3D » sur « Une seule pièce ».<br>Même commande, choisir `roue`. | Un seul fichier, la roue entière, posée sur la face des branches. | ✅ |
| 8 | Imprimer la jante et le pneu (pneu en matière souple, TPU par exemple). Essayer sur le motoréducteur. | Le pneu s'enfile sur la jante et y reste.<br>L'arbre entre dans le trou sans jeu gênant. | ⬜ |
| 9 | Question : le trou a la taille exacte de l'essieu, sans jeu.<br>**[A]** Garder : tu ajoutes le jeu toi-même (5,6 pour un essieu de 5,4).<br>**[B]** Ajouter un réglage « Jeu de l'essieu », à 0,2 au départ. | Ta réponse : A ou B. | ✅ b |
| 10 | Question : quand la largeur change, la roue s'élargit des deux côtés, donc aussi vers le moteur.<br>**[A]** Garder.<br>**[B]** L'élargir seulement vers l'extérieur : le côté moteur ne bouge pas. | Ta réponse : A ou B. | ✅ b |
| 11 | Question : la jante a un rebord de chaque côté, il faut un pneu souple.<br>**[A]** Garder : le pneu ne peut pas sortir.<br>**[B]** Un seul rebord : un pneu rigide s'enfile aussi, à coller. | Ta réponse : A ou B. | ✅ a |

---

<!-- #region ✅ K53. Bibliothèque en accordéon (v2026.10.0.173, Kompix Editor) : traité -->

## K53. Bibliothèque en accordéon (v2026.10.0.173, Kompix Editor)

Ta demande du 29/12 (P29.2). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Tout fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ancien affichage, remplacé en v2026.10.0.192 par la ligne 7.<br>Commande « Nouveau volume 3D ».<br>Regarder la bibliothèque, à gauche. | Une seule catégorie dépliée, les autres réduites à leur titre. | ✅ |
| 2 | Cliquer le titre « Cartes », puis le titre « Électronique ». | À chaque clic, la catégorie s'ouvre et l'autre se ferme.<br>Le titre cliqué reste visible. | ✅ |
| 3 | Recliquer le titre « Électronique ». | Tout est replié : il ne reste que les titres. | ✅ |
| 4 | Taper `roue` dans la recherche, puis effacer. | Les résultats se voient, même si leur catégorie était repliée.<br>Effacé : tout est de nouveau replié. | ✅ |
| 5 | Déplier « Cartes ».<br>Fermer l'onglet, puis rouvrir le fichier. | « Cartes » est dépliée, seule. | ✅ |
| 6 | Question : à la toute première ouverture, avant ton premier clic.<br>**[A]** Garder : la première catégorie est dépliée.<br>**[B]** Tout replié : tu ne vois que les titres.<br>Fait en v2026.10.0.192, à vérifier ligne 7. | Ta réponse : A ou B. | ✅ b |
| 7 | **1.** Installer un Kompix Editor à jour (v2026.10.0.192 ou plus), puis recharger la fenêtre.<br>**2.** Commande « Nouveau volume 3D ».<br>**3.** Regarder la bibliothèque, puis cliquer le titre « Mécanique ». | Si aucune catégorie n'a jamais été ouverte ou fermée : seuls les titres se voient.<br>Sinon, ton dernier choix est repris, c'est normal.<br>Au clic, « Mécanique » se déplie seule. | ✅ |

<!-- #endregion -->

---

<!-- #region ✅ K54. Fichiers récents (v2026.10.0.174, Kompix Editor) : traité -->

## K54. Fichiers récents (v2026.10.0.174, Kompix Editor)

Ta demande du 29/12 (P29.1). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Au départ la liste est vide : elle se remplit à partir de cette version.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Cliquer l'icône Kompix Editor de la barre d'activité. | Deux parties : « Démarrer » et, dessous, « Fichiers récents ». | ✅ |
| 2 | Commande « Nouveau volume 3D », l'appeler `essai-a`.<br>Recommencer avec `essai-b`. | Les deux fichiers sont dans « Fichiers récents », `essai-b` en tête, avec leur dossier. | ✅ |
| 3 | Fermer les deux onglets.<br>Dans « Fichiers récents », cliquer `essai-a`. | Il s'ouvre dans Kompix Editor et passe en tête de la liste. | ✅ |
| 4 | Dans l'éditeur : menu ☰, « Ouvrir un fichier récent… ».<br>Choisir `essai-b` au clavier, puis Entrée. | La même liste s'affiche en haut de la fenêtre.<br>`essai-b` s'ouvre. | ✅ |
| 5 | Fermer l'onglet `essai-b`.<br>Dans l'Explorateur, renommer le fichier `essai-b`.<br>Dans « Fichiers récents », cliquer l'ancien nom. | Un message dit que le fichier est introuvable et propose « Retirer de la liste ».<br>La ligne est marquée « introuvable ». | ✅ |
| 6 | Survoler une ligne de « Fichiers récents », cliquer sa croix. | La ligne disparaît. Le fichier existe toujours sur le disque. | ✅ |
| 7 | Survoler le titre « Fichiers récents », cliquer le bouton « Vider les fichiers récents… ».<br>Répondre « Vider ». | Une question est posée, puis la liste est vide.<br>Les fichiers existent toujours. | ✅ |
| 8 | Question : où veux-tu la liste ?<br>**[A]** Garder les deux : la barre d'activité et le menu ☰.<br>**[B]** Le menu ☰ seulement. | Ta réponse : A ou B. | ✅ a |
| 9 | Question : un fichier effacé ou déplacé.<br>**[A]** Garder : il reste dans la liste, marqué « introuvable » (utile pour une clé USB débranchée).<br>**[B]** Il disparaît tout seul de la liste. | Ta réponse : A ou B. | ✅ a |
| 10 | « Récents » dans le panneau Kompix Editor (v2026.10.0.191, point neuf 6 du 31/12).<br>**1.** Cliquer l'icône Kompix Editor de la barre d'activité.<br>**2.** Dans « Démarrer », cliquer « Ouvrir un fichier récent… », puis Échap.<br>**3.** Survoler le titre « Démarrer », cliquer l'icône d'horloge. | Étape 1 : le bouton « Ouvrir un fichier récent… » est entre « Ouvrir… » et « Importer un assemblage STEP… ».<br>Étapes 2 et 3 : la liste des fichiers récents s'affiche en haut de la fenêtre. | ✅ |
| 11 | Question : ton point neuf 6 dit « rajoute récent aussi dans le panneau kompix editor ».<br>J'ai compris le panneau de la barre d'activité, partie « Démarrer ».<br>**[A]** C'est bien ça.<br>**[B]** Tu parlais du panneau de gauche de l'éditeur (Bibliothèque, Pièces, Propriétés). | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

---

<!-- #region ✅ K55. Liaisons d'une pièce cachée (v2026.10.0.175, Kompix Editor) : traité -->

## K55. Liaisons d'une pièce cachée (v2026.10.0.175, Kompix Editor)

Défaut trouvé en remettant le banc d'essai en état (P29.7). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`araignee.model3d.json`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/araignee.model3d.json) avec Kompix Editor.<br>Dans l'ensemble `araignee-patte-femur`, décocher la pièce `cotes`. | Les côtés du fémur disparaissent sur les quatre pattes.<br>La liaison `patella-f` disparaît aussi sur les quatre pattes, et sa case se décoche. | ✅ si je ajoute des éléments dans le fichier les pattes bougent toute seule |
| 2 | Recocher `cotes`, puis décocher `servo` et `supportservo` du même ensemble. | La liaison `coxa` de cet ensemble se décoche.<br>`patella-f` reste cochée et visible. | ✅ |
| 3 | Cliquer « Tout afficher ». | Pièces et liaisons reviennent toutes. | ✅ |

<!-- #endregion -->

---

<!-- #region ✅ K56. Collisions entre pièces importées (v2026.10.0.176, Kompix Editor) : traité -->

## K56. Collisions entre pièces importées (v2026.10.0.176, Kompix Editor)

Suite de K51 (P28.16d) : deux pièces importées se comparent par leurs vraies formes, et non plus par leurs boîtes. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`bras-importe.model3d.json`](../Kablix/kompix_editor/docs/exemples/bras-robot-importe/bras-importe.model3d.json) avec Kompix Editor.<br>Enfoncer le bouton « Collisions ». | « Aucune collision ». | ✅ |
| 2 | Dans l'arbre des pièces, déplier `avant-bras`.<br>Sa liaison pivot : mettre l'angle à −60. | Le coude plie jusqu'à −60 (avant : −55).<br>Toujours « Aucune collision ». | ✅ |
| 3 | Garder le coude à −60.<br>Liaison pivot de `bras` : mettre l'angle à −30. | « 4 collision(s) ».<br>`base`, `plateau` et les deux mâchoires sont en rouge : la pince entre vraiment dans le socle. | ✅ |
| 4 | Remettre l'angle de `bras` à 0. | « Aucune collision », plus de rouge. | ✅ |
| 5 | Question : un essieu importé, un peu plus gros que son trou (emmanché en force).<br>**[A]** Le signaler dès 0,02 mm, comme aujourd'hui.<br>**[B]** Ne rien dire si les deux pièces sont liées par un pivot. | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

---

## K57. « horn » devient « palonnier » (v2026.10.0.178, Kompix Editor)

Point P30.3. L'axe de sortie des servos se lit « palonnier » dans Kompix Editor en français. Dans les fichiers, il s'appelle toujours `horn` : les montages existants marchent comme avant. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | À refaire : servo redessiné en v2026.10.0.210.<br>Installer un Kompix Editor à jour (v2026.10.0.210 ou plus), puis recharger la fenêtre.<br>Ouvrir [`servo.kompix`](../Kablix/kompix_editor/components/meca/servo.kompix) avec Kompix Editor.<br>Bouton « Axes » enfoncé. Regarder le servo, puis la liste à gauche. | Le FS90 de ton fichier FreeCAD, avec une barre comme palonnier.<br>Trois axes : « palonnier », « fixation-1 », « fixation-2 ».<br>« horn » n'est écrit nulle part. | ⬜ (ta réponse d'avant : ❓ Refait le servo FS90 à partir de celui ci "H:\Nuage\2I2D\Projets\2-Araignée\Correction prof araignée - VFk\Araignée-2.FCStd"<br>Ajoute les 4 palonnier (le disque de ce fichier, la barre, les 2 croix, la barre double) Tu veilles à leur exactitude pour que je puisse les emboiter aprés impression  3d![K57-1-20270101-125708.png](recette-images/K57-1-20270101-125708.png)) |
| 2 | Laisser la souris une seconde sur la bille au sommet du servo, sans cliquer. | Bulle : « palonnier (Pivot) ». | ✅ |
| 3 | Cliquer cette bille. | En bas à gauche, le titre finit par « palonnier » et le champ « Nom » contient « palonnier ». | ✅ |
| 4 | Cliquer le bouton « Vue Kablix ». | L'axe est écrit « palonnier » sur le dessin. | ✅ |
| 5 | Ouvrir [`bras-robot.model3d.json`](../Kablix/kompix_editor/docs/exemples/bras-robot/bras-robot.model3d.json) avec Kompix Editor.<br>Regarder les axes des quatre servos dans la liste. | « palonnier », « palonnier_2 », « palonnier_3 », « palonnier_4 ».<br>Le bras est monté comme avant. | ✅ |
| 6 | Dans ce même bras, changer l'angle d'une liaison pivot. | La pièce tourne autour du palonnier de son servo, comme avant. | ✅                                |
| 7 | Dans [`servo.kompix`](../Kablix/kompix_editor/components/meca/servo.kompix), panneau des propriétés, champ « Palonnier ».<br>Choisir tour à tour les cinq valeurs et les comparer à ta photo de la ligne 1. | Barre, barre double, croix large, croix longue, disque.<br>Cinq et non quatre : ta photo montre deux croix différentes.<br>Chacun a la forme de la vraie pièce. | ⬜ |
| 8 | Champ « Afficher » → « Servo seul ».<br>Zoomer sur l'arbre de sortie, vu de dessus. | Plus de palonnier.<br>Un arbre cannelé de 21 dents. | ⬜ |
| 9 | Imprimer le disque.<br>**1.** « Palonnier » → « Disque », « Afficher » → « Palonnier seul ».<br>**2.** Menu ☰ → exporter en 3MF, dans un dossier jetable, par exemple [`C:\tmp`](file:///C:/tmp/).<br>**3.** Imprimer, buse de 0,2 mm conseillée : les dents font 0,23 mm de haut.<br>**4.** L'emboîter sur un vrai FS90. | Il entre à la main et ne tourne pas autour de l'arbre.<br>Trop serré : augmenter « Jeu de la cannelure (mm) », 0,1 au départ. Trop lâche : le diminuer.<br>Noter le jeu qui convient et la buse. | ⬜ |
| 10 | Mesurer au pied à coulisse la barre, la barre double et les deux croix du commerce : longueur, épaisseur du bras, hauteur du moyeu.<br>Comparer avec les pièces imprimées. | Écart de 1 à 2 % au plus en longueur : ces quatre formes sont mesurées sur ta photo.<br>Épaisseur et moyeu sont repris du disque, à contrôler.<br>Noter les vraies cotes si elles diffèrent. | ⬜ |
| 11 | Sur un vrai FS90, mesurer au pied à coulisse la distance entre les deux trous des pattes. | 27,7 mm d'axe en axe, comme dans ton fichier (27,9 avant).<br>Noter la mesure si elle diffère. | ⬜ |
| 12 | Dans [`bras-robot.model3d.json`](../Kablix/kompix_editor/docs/exemples/bras-robot/bras-robot.model3d.json), zoomer sur les vis d'un servo, puis sur son palonnier. | Les trous des plaques tombent en face de ceux du servo.<br>Le bras est monté comme avant. | ⬜ |

---

## K58. Récupérer un composant ou un montage dans FreeCAD (v2026.10.0.179, Kompix Editor)

Point P30.5. Ta question : « Je fais comment pour les récupérer ? » Réponse : ouvrir le composant dans Kompix Editor, puis menu ☰ → « Exporter vers FreeCAD (.FCStd) ». Les étapes 1 à 3 le font pas à pas. Les composants sont dans [`C:\- VS Code\Extensions\Kablix\kompix_editor\components\`](../Kablix/kompix_editor/components/) (mécanique dans le sous-dossier `meca`).

Une pièce calculée par Kompix Editor arrive en vrai solide. Une pièce importée (GLB, STL, STEP) arrive en maillage. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Enregistrer les `.FCStd` dans un dossier jetable, par exemple [`C:\tmp`](file:///C:/tmp/).

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`roue.kompix`](../Kablix/kompix_editor/components/meca/roue.kompix) avec Kompix Editor.<br>Menu ☰ tout à droite de la barre → « Exporter vers FreeCAD (.FCStd) ». | Une liste s'ouvre : « Ensemble entier », `jante` et `pneu` (« toutes ses tranches »). | ✅ |
| 2 | Choisir « Ensemble entier ».<br>Enregistrer dans [`C:\tmp`](file:///C:/tmp/). | Message « Exporté », avec 24 solides et 0 maillage. | ✅ |
| 3 | Dans FreeCAD : Fichier → Ouvrir → le fichier de l'étape 2. | La roue entière, avec ses couleurs.<br>24 objets dans l'arbre, avec les noms de Kompix Editor. | ✅ |
| 4 | Refaire l'étape 1, choisir `pneu`, enregistrer.<br>Ouvrir le fichier dans FreeCAD. | Le pneu seul, posé à z = 0. | ✅ |
| 5 | Un montage : ouvrir [`araignee-assemblee.model3d.json`](../Kablix/kompix_editor/docs/exemples/araignee-assemblee.model3d.json) avec Kompix Editor.<br>Menu ☰ → « Exporter vers FreeCAD (.FCStd) » → « Ensemble entier ».<br>Ouvrir le fichier dans FreeCAD. | L'araignée montée comme dans Kompix Editor.<br>Un groupe par composant : `corps`, `pico`, `servo-hanche-gh`… | ✅ |
| 6 | Des pièces importées : ouvrir [`bras-robot.model3d.json`](../Kablix/kompix_editor/docs/exemples/bras-robot/bras-robot.model3d.json) avec Kompix Editor.<br>Même commande. Lire la liste sans rien choisir encore. | `base` est marquée « solide », `pied-1` « maillage », `pca9685` « composant de bibliothèque ». | ❓ ![K58-6-20270101-174650.png](recette-images/K58-6-20270101-174650.png)je ne sais pas voir ça |
| 7 | Choisir `base`, enregistrer, ouvrir dans FreeCAD.<br>La cliquer, puis essayer un perçage ou une coupe (atelier Part). | Un vrai solide, que FreeCAD accepte de couper. | ❓ je ne sais pas voir ça |

---

<!-- #region ✅ K59. Lettres nettes sur les cartes et les composants (v2026.10.0.180, Kompix Editor) : traité -->

## K59. Lettres nettes sur les cartes et les composants (v2026.10.0.180, Kompix Editor)

Point P30.6. Les inscriptions étaient faites de traits dont les angles débordaient. Ce sont maintenant de vraies lettres pleines (police Arimo, libre, proche d'Arial). Les composants sont dans [`C:/- VS Code/Extensions/Kablix/kompix_editor/components/`](../Kablix/kompix_editor/components/). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`arduino-uno.kompix`](../Kablix/kompix_editor/components/arduino-uno.kompix) avec Kompix Editor.<br>Zoomer à la molette sur « ARDUINO » et « UNO », puis sur les noms des broches. | Lettres pleines, bords nets.<br>Aucun angle ne déborde, même au plus fort du zoom. | ✅ |
| 2 | Même chose avec [`arduino-mega.kompix`](../Kablix/kompix_editor/components/arduino-mega.kompix), puis [`arduino-nano.kompix`](../Kablix/kompix_editor/components/arduino-nano.kompix). | Même netteté, sur les broches et sur les circuits noirs.<br>La Mega s'ouvre à peu près aussi vite qu'avant. | ✅ |
| 3 | Ouvrir [`pico.kompix`](../Kablix/kompix_editor/components/pico.kompix).<br>Zoomer sur le logo Raspberry Pi, puis retourner la carte pour lire le dos. | Le vrai logo, en blanc.<br>« GP0 », « GND »… nets au dos. | ✅ |
| 4 | Ouvrir [`dht22.kompix`](../Kablix/kompix_editor/components/dht22.kompix), puis [`pca9685.kompix`](../Kablix/kompix_editor/components/pca9685.kompix), puis [`breadboard.kompix`](../Kablix/kompix_editor/components/breadboard.kompix).<br>Zoomer sur les textes. | Lettres et chiffres nets, à la même place qu'avant. | ✅ |
| 5 | Ouvrir [`relais-srd.kompix`](../Kablix/kompix_editor/components/relais-srd.kompix).<br>Zoomer sur le dessus du boîtier. | Inscriptions nettes.<br>Ta tension de 5 V est gardée : « SRD-05VDC-SL-C ». | ✅ |
| 6 | Question : le logo Raspberry Pi est une marque déposée, pas un dessin libre.<br>**[A]** Le garder, avec la mention de la marque dans la documentation.<br>**[B]** Mettre un dessin neutre à la place avant de publier. | Ta réponse : A ou B. | ✅ A |

<!-- #endregion -->

---

## K60. Une carte tient en une ligne dans l'arbre (v2026.10.0.181, Kompix Editor)

Point P30.7. Une carte ou un module de la bibliothèque n'étale plus ses axes dans l'arbre des pièces. Kablix n'est pas concerné : sa vue 3D n'a pas d'arbre. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`Test assemblage.model3d.json`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/Test%20assemblage.model3d.json) (dossier [`C:/- VS Code/Extensions/Kablix/kompix_editor/packages/kompix-core/test/fixtures/`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/)) avec Kompix Editor.<br>Regarder la liste des pièces, dans le panneau latéral, puis déplier `chassis-2-roues`. | `arduino-uno`, `arduino-mega` et `pico` : une ligne chacune, sans axe dessous.<br>`chassis-2-roues` garde ses axes. | ✅ |
| 2 | Cliquer sur la Mega dans la vue. | La carte entière se teinte.<br>Sa ligne est choisie dans l'arbre. | ✅ |
| 3 | Bibliothèque, catégorie « Électronique » : poser une LED, puis la glisser sur la Uno, contre le dessus de la carte. | La LED se range en retrait sous `arduino-uno`.<br>Dépliée, elle montre ses axes. | ✅ |
| 4 | À refaire : corrigé en v2026.10.0.209.<br>Installer un Kompix Editor à jour (v2026.10.0.209 ou plus), puis recharger la fenêtre.<br>Ouvrir [`arduino-uno.kompix`](../Kablix/kompix_editor/components/arduino-uno.kompix) (dossier [`C:/- VS Code/Extensions/Kablix/kompix_editor/components/`](../Kablix/kompix_editor/components/)).<br>Cliquer sur la flèche devant `arduino-uno`, dans l'arbre. | À l'ouverture : une seule ligne.<br>Après le clic : `carte` en haut, tous ses morceaux en retrait dessous, sérigraphie et soudures comprises. | ⬜ (ta réponse d'avant : ❓ ![K60-4-20270101-175411.png](recette-images/K60-4-20270101-175411.png)<br>L'ordre est bizare serigraphie dans soudure et carte dans seriographie) |
| 5 | Fermer l'onglet, puis rouvrir le même fichier. | L'arbre est resté déplié. | ✅ |
| 6 | Question : les modules (HC-SR04, PIR, écrans, joystick…) et la platine d'essai sont traités comme des cartes.<br>**[A]** Garder ainsi.<br>**[B]** Seulement les Arduino, les Pico et les Grove Shield. | Ta réponse : A ou B. | ✅ a |

## K61. Des broches sous les Pico (v2026.10.0.182, Kompix Editor)

Point P30.8. Les quatre Pico ont une propriété « Barrettes de broches » : sans, ou soudées avec les broches vers le bas. Le même réglage dans Kablix se vérifie en A17. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Ne rien enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`pico.kompix`](../Kablix/kompix_editor/components/pico.kompix) (dossier [`C:/- VS Code/Extensions/Kablix/kompix_editor/components/`](../Kablix/kompix_editor/components/)).<br>Panneau « Propriétés » : lire « Barrettes de broches ». | « Sans barrettes ».<br>La carte est comme avant, sans broche. | ✅ |
| 2 | Choisir « Barrettes soudées, broches vers le bas ».<br>Tourner la vue pour voir le dessous. | Deux barrettes noires de 20 broches dorées, vers le bas.<br>Une soudure sur chaque pastille, dessus. | ✅ |
| 3 | Même essai avec [`picow.kompix`](../Kablix/kompix_editor/components/picow.kompix), même dossier. | Même résultat, avec le capot métallique du Wi-Fi. | ✅ |
| 4 | Créer un volume vide (« Nouveau volume 3D »).<br>Depuis la bibliothèque, y glisser la platine d'essai, puis la Pico W.<br>Choisir la Pico W. Dans ses propriétés, mettre les barrettes soudées. | Les broches apparaissent sous la carte.<br>La carte n'a pas bougé. | ✅ |
| 5 | À refaire avec le nouveau geste (v2026.10.0.204 ou plus).<br>Retirer la liaison si elle existe (croix de la liaison dans la liste).<br>**1.** Bouton « Assemblage électronique », à droite de « Liaison ».<br>**2.** Clic sur la Pico W, puis clic sur le trou `h3` de la platine. | Le plastique noir des barrettes est posé sur la platine, la carte est à cheval sur la rainure.<br>Les 40 broches sont au centre de leur trou : rangée h et rangée c. | ⬜ (ta réponse d'avant : ✅ ![K61-5-20270101-180249.png](recette-images/K61-5-20270101-180249.png) Elle n'est pas bien  alignée) |
| 6 | Retirer la liaison (déplier la pièce dans la liste, puis croix de la liaison).<br>Choisir la Pico W, ajouter 1,016 à sa position Y. | La carte est à cheval sur la rainure.<br>Chaque broche tombe dans un trou. | ✅ |
| 7 | Ta demande : choisir le trou de la patte 1.<br>Toujours dans « Assemblage électronique » : clic sur la Pico W, passer la souris sur plusieurs trous sans cliquer, puis cliquer le trou `h8`. | La Pico suit la souris de trou en trou. La bulle dit « patte 1 en … ».<br>Au clic, elle reste avec la patte 1 en `h8`. | ⬜ (ta réponse d'avant : ❌ il faut un protocole qui permet de mettre la patte 1 dans le trou de son  choix) |

---

## K62. Le 3MF pour l'impression 3D (v2026.10.0.188, Kompix Editor)

Point P30.16, ta réponse « oui » en K25.12. L'export propose le 3MF d'office, le STL en second. Le 3MF garde en plus les noms et les couleurs. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.188 ou plus), puis recharger la fenêtre de VS Code. Enregistrer les fichiers dans un dossier jetable, par exemple [`C:\tmp`](file:///C:/tmp/).

Déjà contrôlé sans ouvrir de fenêtre : Bambu Studio 02.09.02.65 lit cinq fichiers sans rien réparer, à la bonne taille. Pas contrôlé : ce qu'il affiche à l'écran, surtout les couleurs. C'est l'objet des étapes 3 à 7.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix) avec Kompix Editor.<br>Menu ☰ tout à droite de la barre → « Exporter pour l'impression 3D (3MF, STL) ».<br>Choisir `plaque`. | Nom proposé : `chassis-2-roues-plaque.3mf`.<br>Liste des types : 3MF en premier, STL en second. | ✅ |
| 2 | Enregistrer.<br>Refaire l'étape 1, choisir cette fois le type STL dans la boîte d'enregistrement. | Deux fichiers : un `.3mf` et un `.stl`. | ✅ |
| 3 | Une pièce. Dans Bambu Studio : Fichier → Importer → `chassis-2-roues-plaque.3mf`. | La plaque, à plat, à la bonne taille, trous présents.<br>Aucun avertissement de réparation. | ✅ du coup on peut modifier. on ne fait qu'un item ; Exporter et dans la boite d'enregistrement on met tous les formats |
| 4 | Un bloc. Ouvrir [`roue.kompix`](../Kablix/kompix_editor/components/meca/roue.kompix), même commande, choisir `pneu`.<br>Ouvrir le `.3mf` dans un projet neuf de Bambu Studio. | Le pneu entier, un seul objet, à plat. | ✅ |
| 5 | À refaire : corrigé en v2026.10.0.209.<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.209 ou plus), puis recharger la fenêtre.<br>**2.** Ouvrir [`roue.kompix`](../Kablix/kompix_editor/components/meca/roue.kompix), cliquer la flèche devant `roue` dans l'arbre.<br>**3.** Cliquer la flèche devant `jante`, puis devant `pneu`. | Étape 2 : deux lignes seulement, `jante` et `pneu`.<br>Étape 3 : leurs éléments en retrait dessous. | ⬜ (ta réponse d'avant : ❓ Dns l'arborescence de la roue on devrait avoir jante et indenté tous ces éléments et pareil pour pneu. Juste jante et pneu apparaissent à l'ouverture) |
| 6 | Si les couleurs sont reprises : lier les deux filaments à l'AMS et découper, sans imprimer. | Deux filaments dans l'aperçu : un pour la jante, un pour le pneu. | ✅ |
| 7 | Des pièces importées en couleurs. Ouvrir [`hcsr04.kompix`](../Kablix/kompix_editor/components/meca/hcsr04.kompix), même commande, « Ensemble entier ».<br>Ouvrir le `.3mf` dans un projet neuf de Bambu Studio. | Le module entier, un seul objet.<br>Le fichier contient 14 couleurs, l'AMS n'a que 4 places : dire ce que Bambu Studio propose. | ✅ mélange de couleur ou choisir un  filament par couleur |
| 8 | Question : dans un ensemble, Bambu Studio numérote les parties (`roue`, `roue_2`) au lieu de lire leurs noms (`jante`, `pneu`).<br>Il ne les lit que dans son propre fichier de réglages.<br>**[A]** Laisser ainsi : le 3MF reste lisible partout.<br>**[B]** Essayer d'ajouter ce fichier, au risque de perdre la reprise des couleurs. | Ta réponse : A ou B. | ✅ a |

---

## K63. Voir un STEP sans l'importer (v2026.10.0.193, Kompix Editor)

Point P31.5, ton point neuf 5. Un fichier `.step` ou `.stp` s'affiche en 3D dans Kompix Editor, en lecture seule, sans créer de fichier. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.193 ou plus), puis recharger la fenêtre de VS Code.

Déjà contrôlé sans ouvrir VS Code : lecture, pièces affichées, relecture, bouton « Importer ». Pas contrôlé : les menus de VS Code et la vraie fenêtre.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Copier [`robot-mini.step`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/robot-mini.step) dans un dossier jetable, ouvert dans VS Code.<br>Dans l'Explorateur de VS Code : clic droit sur la copie → « Aperçu 3D dans Kompix Editor ».<br>Si OpenCascade est demandé : « Télécharger ». | « Lecture de robot-mini.step… », puis cinq pièces en 3D.<br>La barre montre « Importer » et « Aperçu, lecture seule ».<br>Ni Enregistrer, ni outils de modification.<br>Aucun fichier neuf dans le dossier. | ✅ |
| 2 | Fermer l'onglet.<br>Clic droit sur la copie → « Ouvrir avec… » → choisir l'aperçu STEP de Kompix Editor. | Même aperçu. | ✅ |
| 3 | À refaire : corrigé en v2026.10.0.209.<br>**1.** Installer un Kompix Editor à jour (v2026.10.0.209 ou plus), puis recharger la fenêtre.<br>**2.** Dans l'aperçu, décocher la case de `chassis`, puis la recocher.<br>**3.** Déplier `chassis` par sa flèche, décocher sa case. | Étape 2 : `chassis` et les trois pièces qu'il porte disparaissent, puis reviennent.<br>Étape 3 : ligne dépliée, seul `chassis` disparaît.<br>Repliée à ce moment, la case porte un trait : une partie seulement est montrée. | ⬜ (ta réponse d'avant : ❌ impossible de cacher le reste ok) |
| 4 | But : voir l'aperçu suivre le fichier.<br>**1.** Laisser l'aperçu de `robot-mini.step` ouvert.<br>**2.** Dans le dossier jetable, avec l'Explorateur Windows : copier un autre fichier STEP à toi, et donner à cette copie le nom `robot-mini.step`.<br>Windows demande s'il faut remplacer : oui.<br>**3.** Revenir à VS Code, sans rien cliquer. | L'aperçu montre l'autre pièce tout seul, en une seconde ou deux. | ⬜ (ta réponse d'avant : ❓ pas compris) |
| 5 | À refaire : corrigé en v2026.10.0.209.<br>**1.** Fermer tous les éditeurs Kompix, garder l'aperçu.<br>**2.** Cliquer « Importer », enregistrer le volume proposé dans le dossier jetable. | Nom proposé : `robot-mini.model3d.json`.<br>Le volume s'ouvre avec les cinq pièces importées, modifiables. | ⬜ (ta réponse d'avant : ❌ il s'ouvre vide) |
| 6 | Garder ce volume ouvert, revenir à l'aperçu, cliquer encore « Importer ». | Aucune question.<br>VS Code passe au volume ouvert, qui reçoit les pièces une seconde fois.<br>Un seul Ctrl+Z les retire. | ✅ la les pièces apparaissent |
| 7 | Ta réponse B : fait (v2026.10.0.209).<br>Fermer l'aperçu, puis double-clic sur `robot-mini.step` dans l'Explorateur de VS Code. | L'aperçu 3D s'ouvre directement.<br>Le clic droit marche toujours. | ⬜ (ta réponse d'avant : ✅ b) |
| 8 | Question : choix fait sans toi.<br>« Importer » ajoute les pièces au dernier éditeur Kompix utilisé. Si aucun n'est ouvert, il propose un volume neuf.<br>**[A]** Garder ainsi.<br>**[B]** Toujours créer un volume neuf. | Ta réponse : A ou B. | ✅ a |

---

## K64. Composants enfichés dans la platine d'essai (v2026.10.0.194, Kompix Editor)

Point P31.6, ton point neuf 9 et tes réponses en K37.8, K38.5 et K39.6. Le point d'ancrage `patte-1` est maintenant à la base de la première broche. Posé sur un trou, le composant s'enfiche et affleure. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.194 ou plus), puis recharger la fenêtre de VS Code.

Déjà contrôlé sans ouvrir de fenêtre : un essai pose chaque composant à broches de la bibliothèque sur la platine et mesure le résultat. LED, LED RVB, phototransistor, relais et Pico suivent la même règle depuis la v2026.10.0.208 : ligne 6 pour les premiers, K61.5 pour la Pico W.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Bouton « Nouveau » de la barre, volume 3D : [`C:\tmp\essai-platine.model3d.json`](file:///C:/tmp/essai-platine.model3d.json).<br>Depuis la bibliothèque, glisser la platine d'essai ([`breadboard.kompix`](../Kablix/kompix_editor/components/breadboard.kompix)), puis à côté la résistance.<br>Bouton « Axes » de la barre enfoncé (il l'est au départ). | Une bille `patte-1` sur le trou a1 de la platine.<br>Une bille `patte-1` à la base d'une patte de la résistance, au niveau du dessous du composant. | ✅ La résistance est à redessinner. Corps plus réaliste, patte cylindriques? Pliures plus proches du crps pour gagner 2 pas. Faire aussi un modèle verticale à choisir dans les propriétés qui permet de se brancher à cheval sur la platine (ligne e et f) |
| 2 | Bouton « Liaison » de la barre.<br>Premier clic : bille `patte-1` de la résistance.<br>Second clic : bille `patte-1` de la platine.<br>Type « Encastrement », puis « Appliquer ». | La résistance est couchée sur la platine.<br>Ses pattes sont dans les trous, rien ne flotte. | ✅ |
| 3 | À refaire avec le nouveau geste (v2026.10.0.204 ou plus).<br>Volume neuf : platine d'essai, puis DHT22 à côté.<br>Bouton « Assemblage électronique », clic sur le DHT22, clic sur le trou `a12`. | Capteur debout, son boîtier touche la platine.<br>Le bas des quatre pattes se voit à travers le boîtier et la platine, patte 1 en orange.<br>Le panneau donne les trous : 1 → a12, 2 → a13, 3 → a14, 4 → a15. | ⬜ (ta réponse d'avant : ❌ on doit voir la bas de ces pattes pour savoir dans quels trous il est enfiché) |
| 4 | Recommencer dans un volume neuf avec le HC-SR04, puis dans un autre avec le capteur de flamme. | Carte debout, broches en bas, dans les trous.<br>Le bord de la carte touche la platine. | ✅                                                                                                                                          |
| 5 | À refaire avec le nouveau geste (v2026.10.0.204 ou plus).<br>Volume neuf : platine d'essai et un composant à pattes de ton choix.<br>**1.** L'enficher dans le trou de ton choix.<br>**2.** Touche `+` du clavier, plusieurs fois, puis touche `-`. | Étape 1 : il s'enfiche là où tu as cliqué et affleure.<br>Étape 2 : il tourne de 90° à chaque appui, la patte 1 reste dans son trou.<br>Sinon, dire quel composant. | ⬜ (ta réponse d'avant : ❌ c'est pas fiable. On ne peut pas tourner les composants cf todo) |
| 6 | Il faut la v2026.10.0.208 ou plus.<br>Volume neuf : platine d'essai, LED RVB et relais SRD à côté.<br>**1.** Bouton « Assemblage électronique », clic sur la LED RVB, clic sur un trou de la platine.<br>**2.** Même chose avec le relais, plus loin. | Étape 1 : les pattes sont dans les trous.<br>Le coude des pattes touche la platine, le boîtier est juste au-dessus (0,5 mm).<br>Étape 2 : le dessous du relais touche la platine. | ⬜ |

---

## K65. Boîtiers inox et soudures étain-plomb (v2026.10.0.195, Kompix Editor)

Point P31.7, ton point neuf 10 et ta réponse en K43.3. Une seule teinte inox pour les boîtiers métalliques, une seule teinte étain-plomb, brillante, pour les soudures. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.208 ou plus), puis recharger la fenêtre de VS Code.

Inox et aluminium refaits d'après ton tableau de K37.5 (v2026.10.0.208), LED, relais et Pico compris. Pas encore faits : les deux potentiomètres (K67.4) et le transistor (P32.4a). Ouvrir chaque fichier sans l'enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | À refaire : inox et aluminium refaits (v2026.10.0.208). Seul essai de ces deux teintes, il remplace K37.5 et la ligne 4.<br>**1.** Ouvrir [`kompix_editor\components\meca\hcsr04.kompix`](../Kablix/kompix_editor/components/meca/hcsr04.kompix).<br>Comparer le quartz et les deux transducteurs, en tournant la vue.<br>**2.** Ouvrir [`kompix_editor\components\arduino-uno.kompix`](../Kablix/kompix_editor/components/arduino-uno.kompix). Regarder la prise USB, le quartz et les deux condensateurs.<br>**3.** Ouvrir [`kompix_editor\components\meca\moteur-dc.kompix`](../Kablix/kompix_editor/components/meca/moteur-dc.kompix). Regarder le corps du moteur. | Étape 1 : quartz en inox, gris moyen un peu chaud, reflets nets.<br>Transducteurs en aluminium, gris très clair et froid, satiné.<br>Étapes 2 et 3 : même inox partout, les reflets bougent avec la vue.<br>Sinon, dire lequel est trop clair, trop sombre, trop brillant ou trop mat. | ⬜ (ta réponse d'avant : ❌ non voire mes précédente remarques de plus fais en sorrte d'actualiser afin de ne proposer un test qu'une seule fois) |
| 2 | Même fichier : tourner la vue pour voir le dos, puis la faire bouger doucement. | Soudures étain-plomb, plus claires que l'inox.<br>Reflets qui se déplacent avec la vue. | ✅ |
| 3 | Ouvrir [`kompix_editor\components\sound.kompix`](../Kablix/kompix_editor/components/sound.kompix), puis [`kompix_editor\components\gas-sensor.kompix`](../Kablix/kompix_editor/components/gas-sensor.kompix). | Capsule du micro et embase du capteur de gaz en inox.<br>Soudures brillantes. | ✅ |
| 4 | Ouvrir [`kompix_editor\components\meca\moteur-dc.kompix`](../Kablix/kompix_editor/components/meca/moteur-dc.kompix), puis [`kompix_editor\components\meca\hcsr04.kompix`](../Kablix/kompix_editor/components/meca/hcsr04.kompix). | Corps du moteur en inox.<br>Quartz du HC-SR04 en inox. Ses deux transducteurs, refaits en v2026.10.0.201, se jugent en K37.5. | ✅ regroupé avec la ligne 1 (v2026.10.0.208), rien à faire ici. Ton constat : ❓ cf 1 |
| 5 | Ouvrir [`kompix_editor\components\transistor.kompix`](../Kablix/kompix_editor/components/transistor.kompix) et choisir le boîtier TO-220 dans les propriétés. | Languette métallique en aluminium. | ✅ non  c'est de l'alu et il est bien  comme ça<br>→ noté, la languette reste en aluminium |
| 6 | Question : choix fait sans toi.<br>Gardent leur couleur : les pattes, les dorures, le cadre noir du LCD 16 × 2, la bague argent des résistances, le roulement et la roue folle.<br>**[A]** Garder ainsi.<br>**[B]** En passer certains en inox : dire lesquels. | Ta réponse : A ou B. | ✅ a |
| 7 | Il faut la v2026.10.0.208 ou plus.<br>Ouvrir [`kompix_editor\components\picow.kompix`](../Kablix/kompix_editor/components/picow.kompix).<br>Regarder la prise micro-USB et le capot du Wi-Fi. | Prise et capot du même inox que la prise de l'Uno.<br>Pastilles toujours dorées. | ⬜ |

---

<!-- #region ✅ K66. Exporter la vue en WebP ou en SVG (v2026.10.0.196, Kompix Editor) : traité -->

## K66. Exporter la vue en WebP ou en SVG (v2026.10.0.196, Kompix Editor)

Point P31.8, ton point neuf 11. Le SVG est un vrai dessin : des faces et des traits, aucune image glissée dedans. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.196 ou plus), puis recharger la fenêtre de VS Code.

Ce qui diffère de l'écran dans le SVG, c'est voulu :

- **Cylindres** : facettes de couleur unie, pas de dégradé.
- **Billes d'axe** : couleur unie, sans reflet, dessinées par-dessus tout.
- **Pièces translucides** : toutes visibles l'une derrière l'autre, alors que l'écran en cache parfois.
- **Taille** : de 10 Ko pour une pièce simple à environ 4 Mo pour une Arduino Mega, qui demande 2 à 3 secondes.

Déjà contrôlé sans ouvrir VS Code : le SVG de 78 composants comparé point par point à l'écran (1 % d'écart au plus), et les deux WebP. Pas contrôlé : la vraie fenêtre de VS Code et l'ouverture dans Inkscape.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\arduino-uno.kompix`](../Kablix/kompix_editor/components/arduino-uno.kompix), tourner la vue.<br>Menu ☰ → rubrique « Vue » → « Exporter la vue (WebP, SVG)… » → « Image WebP ».<br>Enregistrer dans [`C:\tmp`](file:///C:/tmp/). | Nom proposé : `arduino-uno.webp`.<br>L'image montre la même vue, avec le fond de l'écran, plus nette. | ✅ |
| 2 | Même chose avec « Image WebP, fond transparent », sous le nom `C:\tmp\uno-transparent.webp`. | Même vue, sans fond. | ✅ |
| 3 | Même chose avec « Dessin SVG ».<br>Ouvrir `C:\tmp\arduino-uno.svg` dans Inkscape et cliquer sur une face. | Même vue, sans fond.<br>La face se choisit et se recolore. Le dessin reste net en zoomant. | ✅ |
| 4 | Cliquer une pièce pour la choisir, puis exporter en WebP. | La pièce choisie n'est pas en surbrillance dans l'image.<br>Elle l'est toujours à l'écran. | ✅ |
| 5 | Bouton « Vue Kablix » de la barre enfoncé, exporter en SVG. | Le fichier montre le dessin isométrique de Kablix. | ✅ |
| 6 | Clic droit sur un fichier `.step` → « Aperçu 3D dans Kompix Editor », puis exporter la vue par le menu ☰. | Même export que pour un volume. | ✅ |
| 7 | Question : choix fait sans toi.<br>La grille et les axes sont exportés s'ils sont affichés. Les boutons « Grille » et « Axes » de la barre les cachent.<br>**[A]** Garder ainsi.<br>**[B]** Ne jamais les exporter. | Ta réponse : A ou B. | ✅ a |
| 8 | Question : choix fait sans toi.<br>Le WebP est deux fois plus fin que l'écran, 4096 points de côté au plus.<br>**[A]** Garder ainsi.<br>**[B]** Demander la taille à chaque export. | Ta réponse : A ou B. | ✅ a |
| 9 | Question : choix fait sans toi.<br>Le SVG n'a jamais de fond.<br>**[A]** Garder ainsi.<br>**[B]** Proposer aussi un SVG avec le fond de l'écran. | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

---

## K67. LED rouge, araignée et châssis remis d'aplomb (v2026.10.0.197, Kompix Editor)

Point P31.9, ta réponse B en K36.11. Avant de commencer : fermer ces fichiers s'ils sont restés ouverts, sans les enregistrer.

Tes versions sont gardées dans [`kompix_editor\A Examiner\`](../Kablix/kompix_editor/A%20Examiner/), rangées dans les mêmes sous-dossiers.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\led.kompix`](../Kablix/kompix_editor/components/led.kompix). | La LED est rouge, avec ses longues pattes. | ✅ |
| 2 | Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix), bouton « Axes » enfoncé.<br>Déplier la plaque dans l'arbre des pièces. | L'axe d'essai `axe1` n'est plus là. | ✅ |
| 3 | Question : il reste huit fichiers que tu as modifiés sans les enregistrer.<br>Ils font échouer 32 lignes des tests automatiques.<br>Phototransistor : teinte bleu clair au lieu de transparent.<br>Pico et Pico 2 : barrettes soudées au départ, au lieu d'aucune.<br>Relais : 24 V au lieu de 5 V. Relais SRD : 60 V au lieu de 5 V.<br>LED RVB : pattes de 8 mm au lieu de 28.<br>Bras importé : coude à −60°. Projet du bras robot : réenregistré par Kablix, pièces décalées de 0,4 mm.<br>**[A]** Remettre les valeurs d'origine, tes versions copiées dans `A Examiner`.<br>**[B]** Garder tes valeurs : j'adapte les tests et les exemples. | Ta réponse : A ou B. Tu peux répondre fichier par fichier. | ✅ a<br>→ fait (v2026.10.0.208) |
| 4 | Question : même chose pour huit autres fichiers à toi, que ma question d'avant ne citait pas. Je n'y ai pas touché.<br>Ils font échouer 17 lignes des tests automatiques.<br>Bouton : jaune au lieu de vert. Photodiode : boîtier bleu au lieu de transparent.<br>Potentiomètres : 75, 80 et 71 % au lieu de 50 (`pot`, `pot-rot2`, `slide-pot`).<br>Transistor : PNP en TO-220 au lieu de NPN en TO-92.<br>[`araignee-assemblee.model3d.json`](../Kablix/kompix_editor/docs/exemples/araignee-assemblee.model3d.json) : pattes tournées.<br>`chassis-2-roues test.kompix` : ton essai, rangé avec les composants.<br>**[A]** Remettre les valeurs d'origine, tes versions copiées dans `A Examiner`. `chassis-2-roues test.kompix` y est déplacé.<br>**[B]** Garder tes valeurs : j'adapte les tests. | Ta réponse : A ou B. Tu peux répondre fichier par fichier. | ⬜ |

---

<!-- #region ✅ K68. Mouvements et assemblage : tes remarques de K31, K48 et K55 (v2026.10.0.198, Kompix Editor) : traité -->

## K68. Mouvements et assemblage : tes remarques de K31, K48 et K55 (v2026.10.0.198, Kompix Editor)

Point P31.10. Trois autres essais du même lot sont à leur place : K31.4, K32.1 et K48.5. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.198 ou plus), puis recharger la fenêtre de VS Code. Tout fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ta réponse B en K31.8.<br>Ouvrir [`kompix_editor\recette\bagues.model3d.json`](../Kablix/kompix_editor/recette/bagues.model3d.json).<br>**1.** Clic sur `bague-B` dans l'arbre (la grande).<br>**2.** Tirer une de ses flèches de déplacement. | Étape 1 : « 6 degrés de liberté » sous le symbole. Dans l'arbre, `bague-A` est rangée sous `bague-B`.<br>Étape 2 : les deux bagues se déplacent ensemble. | ✅ |
| 2 | Ta remarque de K55.1.<br>Ouvrir [`araignee.model3d.json`](../Kablix/kompix_editor/packages/kompix-core/test/fixtures/araignee.model3d.json) avec Kompix Editor.<br>**1.** Clic sur le titre `araignee-corps` dans l'arbre.<br>**2.** Bibliothèque, catégorie « Mécanique » : double-clic sur le moteur.<br>**3.** Même chose après un clic sur le titre `araignee-patte-femur`. | Étape 2 : un moteur apparaît, les pattes ne bougent pas.<br>Étape 3 : un moteur apparaît sur chaque patte, les pattes ne bougent pas. | ✅ |
| 3 | Ta remarque de K48.3.<br>Ouvrir [`Kablix-mecatronique\docs\exemples\recette\essai-montage-neuf.model3d.json`](docs/exemples/recette/essai-montage-neuf.model3d.json), clic sur le moteur.<br>Lire sous « Épaisseur (mm) », zone « Propriétés ». | Le champ reste gris, et une phrase dit pourquoi : « Taille donnée par le composant, qui n'a aucune propriété : ouvrir son paquet pour changer le volume. » | ✅ |
| 4 | Question : le motoréducteur TT est un modèle du commerce, d'une seule taille. Son épaisseur ne se règle donc pas.<br>**[A]** Garder ainsi.<br>**[B]** Ajouter des réglages de taille : dire lesquels (épaisseur, longueur, arbre…). | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

---

<!-- #region ✅ K69. Déplacer un groupe, déposer des fichiers (v2026.10.0.199, Kompix Editor) : traité -->

## K69. Déplacer un groupe, déposer des fichiers (v2026.10.0.199, Kompix Editor)

Point P31.11. Trois autres essais du même lot sont à leur place : K18.7, K29.6 et K36.2. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.199 ou plus), puis recharger la fenêtre de VS Code. Tout fermer à la fin sans enregistrer.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ta réponse B en K36.10.<br>Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>**1.** Cliquer dans la vue 3D, puis Ctrl+A.<br>**2.** Outil Déplacer actif, tirer une flèche.<br>**3.** Ctrl+Z, une seule fois. | Étape 1 : les flèches sont au centre du groupe.<br>Étape 2 : toutes les pièces avancent ensemble, leurs écarts ne changent pas.<br>Étape 3 : tout revient en place d'un coup. | ✅ |
| 2 | Dans le même fichier :<br>**1.** Punaiser la plaque (📌 au survol de sa ligne).<br>**2.** Cliquer dans la vue 3D, Ctrl+A, puis tirer une flèche. | Les équerres avancent ensemble, la plaque punaisée reste en place. | ✅ |
| 3 | Plusieurs fichiers d'un coup (pas essayé à la souris de mon côté).<br>**1.** Menu ☰, « Nouveau volume 3D (.model3d.json) ».<br>**2.** Dans l'Explorateur, clic sur [`kompix_editor\components\imports\meshes\608zz_ball_bearing.stl`](../Kablix/kompix_editor/components/imports/meshes/608zz_ball_bearing.stl), puis Ctrl+clic sur [`kompix_editor\components\imports\lcd\WC1602A.step`](../Kablix/kompix_editor/components/imports/lcd/WC1602A.step).<br>**3.** Glisser les deux sur la ligne « Déposer les fichiers ici » de « Importer dans Kompix Editor ». | Les deux arrivent dans l'éditeur, sans question. | ✅ |
| 4 | Question : la ligne « Importer dans Kompix Editor » prend un peu de place en bas de l'Explorateur, seulement quand un éditeur Kompix est ouvert.<br>**[A]** La garder.<br>**[B]** L'enlever : le clic droit et « Importer… » suffisent. | Ta réponse : A ou B. | ✅ a ou voir précédente remarque |

<!-- #endregion -->

---

## K70. Exporter, copie d'écran, nom d'un nouveau volume (v2026.10.0.203, Kompix Editor)

Point P32.1 : tes points neufs 4 et 5 du 01/01/2027, et ta demande en K62.3. Le menu ☰ et le trait de la barre sont en K25, ligne 19. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.203 ou plus), puis recharger la fenêtre de VS Code. Enregistrer les fichiers dans un dossier jetable, par exemple [`C:\tmp`](file:///C:/tmp/).

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Un seul « Exporter… ».<br>**1.** Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>**2.** ☰ → « Exporter… », choisir `plaque`.<br>**3.** Dérouler la liste des types, choisir STL, enregistrer.<br>**4.** Recommencer avec le type SVG ; à la question sur le trait de coupe, laisser 0,1. | Étape 2 : nom proposé `chassis-2-roues-plaque.3mf`.<br>Étape 3 : cinq types : 3MF, STL, SVG, DXF, FreeCAD. Le fichier `.stl` est écrit sans autre question.<br>Étape 4 : la largeur du trait est demandée après la boîte ; le fichier s'appelle `chassis-2-roues-plaque-kerf-01.svg`. | ⬜ |
| 2 | Même fichier : ☰ → « Exporter… », choisir « Ensemble entier ».<br>Dérouler la liste des types, puis annuler. | Trois types : 3MF, STL, FreeCAD.<br>Pas de SVG ni de DXF : un ensemble ne se découpe pas à plat. | ⬜ |
| 3 | Copie d'écran.<br>**1.** Même fichier : cliquer le bouton à l'appareil photo, juste à gauche de ☰.<br>**2.** Choisir « Dessin SVG », enregistrer, ouvrir le fichier dans Inkscape ou un navigateur.<br>**3.** ☰ → « Copie d'écran… ». | Étape 1 : quatre choix : image WebP ou dessin SVG, chacun avec le fond de l'écran ou sur fond transparent.<br>Étape 2 : le dessin a le fond de la vue (le SVG avec fond est nouveau).<br>Étape 3 : les mêmes quatre choix. | ⬜ |
| 4 | Cliquer Nouveau (première icône de la barre), lire le nom proposé, annuler.<br>Recommencer. | `nouveau-volume-` suivi de 11 chiffres : année (27), jour de l'année (002 le 2 janvier), heure, minute, seconde.<br>Le second nom est différent du premier. | ⬜ |

---

## K71. Enficher une carte capteur sur la platine (v2026.10.0.204, Kompix Editor)

Point P32.2 : ta question du point neuf 3, et le mode demandé au point neuf 6. Les lignes 1 à 4 sont le pas à pas complet. La Pico W, le DHT22 et la rotation d'un composant de ton choix sont en K61 et K64. Les fils sont en K72. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.204 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Préparer.<br>**1.** Bouton « Nouveau » de la barre, volume 3D, dans [`C:\tmp`](file:///C:/tmp/).<br>**2.** Depuis la bibliothèque, glisser la platine d'essai ([`breadboard.kompix`](../Kablix/kompix_editor/components/breadboard.kompix)).<br>**3.** Glisser à côté le capteur de flamme ([`flame.kompix`](../Kablix/kompix_editor/components/flame.kompix)). | Les deux composants sont posés côte à côte. | ⬜ |
| 2 | Cliquer le bouton « Assemblage électronique », à droite de « Liaison ». | « Contraindre » et « Liaison » disparaissent. « Câblage » apparaît (essai en K72).<br>Un panneau en bas de la vue dit quoi cliquer. | ⬜ |
| 3 | Viser.<br>**1.** Cliquer le capteur.<br>**2.** Passer la souris sur les trous de la platine, sans cliquer.<br>**3.** Appuyer sur `+`, puis sur `-`. | Étape 2 : le capteur se montre dans le trou visé.<br>Un anneau marque le trou de chaque patte : orange pour la patte 1, bleu pour les autres, rouge si une patte n'a pas de trou.<br>Étape 3 : il tourne de 90° autour de la patte 1, puis revient. | ⬜ |
| 4 | Poser : cliquer le trou voulu pour la patte 1. | Le capteur est enfiché. Les pattes restent dessinées jusqu'en bas, et le panneau donne le trou de chacune. | ⬜ |
| 5 | Déplacer la platine.<br>**1.** Cliquer la platine.<br>**2.** Tirer une de ses flèches.<br>**3.** Ctrl+Z. | Étape 2 : le capteur suit, chaque patte reste dans son trou.<br>Étape 3 : les deux reviennent ensemble. | ⬜ |
| 6 | Trou déjà pris.<br>**1.** Glisser un second capteur de flamme depuis la bibliothèque.<br>**2.** Le cliquer, puis cliquer un trou occupé par le premier.<br>**3.** Échap, deux fois. | Étape 2 : pose refusée, le panneau dit quels trous sont pris.<br>Étape 3 : le premier Échap repose le capteur à côté, le second quitte le mode et rend « Contraindre » et « Liaison ». | ⬜ |

---

## K72. Dessiner des fils en 3D (v2026.10.0.205, Kompix Editor)

Point P32.3 : la fin de ta question du point neuf 3, et le bouton « Câblage » du point neuf 6. À faire à la suite de K71, dans le même volume, capteur de flamme enfiché. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.205 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Premier fil.<br>**1.** Depuis la bibliothèque, glisser une carte Uno ([`arduino-uno.kompix`](../Kablix/kompix_editor/components/arduino-uno.kompix)) à côté de la platine.<br>**2.** Bouton « Assemblage électronique », puis bouton « Câblage ».<br>**3.** Passer la souris sur les connecteurs de la carte, puis cliquer le trou 5V.<br>**4.** Cliquer un trou libre de la platine, dans la colonne d'une patte du capteur. | Étape 2 : un panneau en bas de la vue montre dix couleurs.<br>Étape 3 : une bulle donne le nom du trou, le même que dans Kablix. Après le clic, un fil transparent suit la souris.<br>Étape 4 : un fil souple relie les deux trous. Le câblage reste allumé pour le fil suivant. | ⬜ |
| 2 | Trou déjà pris.<br>**1.** Cliquer un autre trou de la carte.<br>**2.** Cliquer le trou de la platine où arrive déjà le premier fil.<br>**3.** Échap. | Étape 2 : refusé, le panneau dit quel trou est pris.<br>Étape 3 : le fil commencé disparaît, le câblage reste allumé. | ⬜ |
| 3 | Couleur et suppression.<br>**1.** Cliquer le fil posé.<br>**2.** Cliquer la pastille bleue.<br>**3.** Touche Suppr.<br>**4.** Ctrl+Z. | Étape 1 : le fil est entouré, le panneau donne ses deux bouts.<br>Étape 2 : il devient bleu.<br>Étape 3 : il disparaît.<br>Étape 4 : il revient. | ⬜ |
| 4 | Le fil suit.<br>**1.** Échap jusqu'à éteindre « Câblage ».<br>**2.** Cliquer la platine, tirer une de ses flèches.<br>**3.** Enregistrer, fermer, rouvrir le volume. | Étape 2 : le fil s'étire et reste dans ses deux trous.<br>Étape 3 : il est toujours là, à la même place. | ⬜ |
| 5 | Question : la courbe des fils te convient-elle (hauteur, épaisseur, embouts noirs) ?<br>**A** : oui.<br>**B** : plus basse.<br>**C** : autre chose, à décrire. | Un fil long monte haut au-dessus des pièces. C'est mon choix, fait sans toi. | ⬜ |

---

## K73. Couper les pattes, résistance à cheval (v2026.10.0.206, Kompix Editor)

Point P32.4, ton point neuf 7 et ta demande en K64.1. Résistance, condensateur et diode sont redessinés : leur aspect se juge en L6.1, L6.2 et L6.3. Ici, seulement la longueur des pattes et la platine. Les autres composants à pattes suivent (P32.4a). Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.206 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Couper les pattes.<br>**1.** Ouvrir [`diode.kompix`](../Kablix/kompix_editor/components/diode.kompix).<br>**2.** Panneau Propriétés : « Longueur des pattes (mm) » à `3`.<br>**3.** La mettre à `28`.<br>**4.** Ctrl+Z deux fois. | Étape 2 : pattes courtes, le corps ne bouge pas.<br>Étape 3 : pattes longues, comme à l'achat.<br>Étape 4 : retour à 6. | ⬜ |
| 2 | Résistance couchée.<br>**1.** Bouton « Nouveau » de la barre, volume 3D.<br>**2.** Depuis la bibliothèque, glisser la platine d'essai ([`breadboard.kompix`](../Kablix/kompix_editor/components/breadboard.kompix)), puis la résistance ([`resistor.kompix`](../Kablix/kompix_editor/components/resistor.kompix)) à côté.<br>**3.** Bouton « Assemblage électronique », clic sur la résistance, clic sur le trou `a5`. | Patte 1 en `a5`, patte 2 en `a9`, chacune au centre de son trou.<br>Trois trous libres entre les deux, au lieu de cinq avant. | ⬜ |
| 3 | Résistance verticale, à cheval.<br>**1.** Même volume : glisser une seconde résistance, clic dessus.<br>**2.** Panneau Propriétés : « Pose » sur Verticale.<br>**3.** Bouton « Assemblage électronique », clic sur cette résistance, clic sur le trou `e20`.<br>**4.** Touche `+` jusqu'à ce que la seconde patte passe au-dessus de la rainure. | Une patte en `e20`, l'autre en `f20`, de part et d'autre de la rainure.<br>Le corps est debout, un fil en arceau par-dessus. | ⬜ |
| 4 | Question : la longueur de départ, 6 mm sous la carte, te convient-elle ?<br>**A** : oui.<br>**B** : une autre, à donner. | C'est mon choix, fait sans toi : il entre dans la platine sans la traverser. | ⬜ |

---

## K74. Bouton « Aide », aide générale et tuto (v2026.10.0.207, Kompix Editor)

Point P32.5, ton point neuf 2. Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.207 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Le bouton.<br>**1.** Ouvrir [`diode.kompix`](../Kablix/kompix_editor/components/diode.kompix).<br>**2.** Cliquer le point d'interrogation, à droite du menu ☰.<br>**3.** Cliquer le menu ☰.<br>**4.** Échap. | Étape 2 : deux lignes, « Aide générale » et « Tuto : construire un système ».<br>Étape 3 : l'aide se ferme, le menu ☰ s'ouvre.<br>Étape 4 : tout est fermé. | ⬜ |
| 2 | L'aide générale.<br>**1.** Bouton « Aide », « Aide générale ».<br>**2.** La parcourir.<br>**3.** Taper `epaisseur` dans « Chercher dans l'aide ».<br>**4.** Échap. | Étape 2 : toutes les images s'affichent, prises avec le thème fushia.<br>Étape 3 : seules les sections concernées restent, le mot est surligné.<br>Étape 4 : toute la fiche revient. | ⬜ |
| 3 | Le tuto.<br>**1.** Bouton « Aide », « Tuto : construire un système ».<br>**2.** Cliquer le lien qui copie les fichiers, choisir `C:	mp`.<br>**3.** Suivre les étapes 1 à 10 de la fiche. | Étape 2 : un dossier `bras-robot` apparaît dans `C:	mp`.<br>Étape 3 : chaque étape donne ce que montre son image. Noter l'étape où tu bloques. | ⬜ |
| 4 | Câbler et faire bouger.<br>**1.** Suivre les parties « Câbler » et « Faire bouger » du tuto. | Les images de Kablix ont le thème ice.<br>Le bras bouge dans la vue 3D de Kablix. | ⬜ |
| 5 | Question : ces fiches te conviennent-elles ?<br>**A** : oui.<br>**B** : trop longues, à raccourcir.<br>**C** : il manque quelque chose, à donner. | L'aide fait le tour des fonctions, le tuto suit un seul exemple. | ⬜ |

---

# L. Valider les composants, un par un (v2026.10.0.168, Kompix Editor)

Ta demande du 28/12 (point 3, P28.15) : un fichier 3D avec tous les composants et leur nom, et une rubrique par composant.

- **La planche** : L0. Les 78 composants à leur taille réelle, en sept familles.
- **Les rubriques** : L1 à L7, dans le même ordre que la planche. Un composant = une rubrique, un lien vers son paquet, une question.
- **Rien à enregistrer** : fermer chaque fichier sans enregistrer.
- **Les tailles** sont en millimètres : largeur × profondeur × hauteur.

<!-- #region ✅ L0. La planche de tous les composants : traité -->

## L0. La planche de tous les composants

Avant de commencer : installer un Kompix Editor à jour (v2026.10.0.168 ou plus), puis recharger la fenêtre de VS Code.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\recette\tous-les-composants.model3d.json`](../Kablix/kompix_editor/recette/tous-les-composants.model3d.json). | Tout apparaît en quelques secondes.<br>Sept planches claires, titrées L1 à L7, avec les composants posés dessus. | ✅ |
| 2 | Clic sur la face HAUT du cube, puis zoomer sur une planche. | Devant chaque composant : son nom en bleu foncé, et dessous son type en brun.<br>Rien ne se chevauche. | ✅ |
| 3 | Regarder l'arbre des pièces. | Un élément par composant, nommé par son type, rangé sous sa planche. | ✅ |
| 4 | Fermer le fichier sans enregistrer. | Rien n'est modifié. | ✅ |

<!-- #endregion -->

---

## L1. Mécanique et robots

### L1.1 Aimant néodyme 10 × 3 (aimant)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\aimant.kompix`](../Kablix/kompix_editor/components/meca/aimant.kompix).<br>Tourner autour du volume. | Disque plat, rouge dessus (nord), bleu dessous (sud).<br>Taille : environ 10 × 10 × 3 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Aimant néodyme couleur nickel avec un N sur une face un S sur l'autre. Forme cylindre, cylindre percé (bord à 45° ![L1-2-20270101-190856.png](recette-images/L1-2-20270101-190856.png))  ou paralépipede. dimensions ajustabler. bord arrondi |

### L1.2 Roulement (roulement)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\roulement.kompix`](../Kablix/kompix_editor/components/meca/roulement.kompix).<br>Tourner autour du volume. | Deux bagues grises, joint noir entre les deux, trou de 8 mm au centre.<br>Taille : environ 22 × 22 × 7 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ⬜ Dimensions ajustable |

### L1.3 Engrenage droit (module 1) (engrenage)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\engrenage.kompix`](../Kablix/kompix_editor/components/meca/engrenage.kompix).<br>Tourner autour du volume. | Roue dentée grise, 20 dents, trou de 5 mm au centre.<br>Taille : environ 22 × 22 × 5 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Dents » à `40`, puis « Épaisseur » à `10`, puis « Alésage » à `8`. | Diamètre : 42 mm.<br>Puis la roue est deux fois plus épaisse.<br>Puis le trou est plus grand. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ ajouter une propriété module, un  méplat réglable, un trou réctangulaire |

<!-- #region ✅ L1.4 Roue de robot (roue) : traité -->

### L1.4 Roue de robot (roue)

Détails, réglages et impression : K48 et K52. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\roue.kompix`](../Kablix/kompix_editor/components/meca/roue.kompix).<br>Tourner autour du volume. | Pneu noir cranté, jante jaune.<br>Taille : environ 29,1 × 65 × 65 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Diamètre » à `100`. | Roue plus haute, même largeur, même moyeu. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

<!-- #region ✅ L1.5 Roue folle (roue-folle) : traité -->

### L1.5 Roue folle (roue-folle)

Détails, axes et essais : K47. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\roue-folle.kompix`](../Kablix/kompix_editor/components/meca/roue-folle.kompix).<br>Tourner autour du volume. | Platine grise à quatre oreilles percées, chape grise, galet blanc.<br>Taille : environ 29,2 × 37,6 × 43,75 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

### L1.6 Servomoteur SG90 (servo)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\servo.kompix`](../Kablix/kompix_editor/components/meca/servo.kompix).<br>Tourner autour du volume. | Boîtier bleu à deux pattes de fixation, palonnier blanc sur le dessus.<br>Taille : environ 32,2 × 24,1 × 30,7 mm. | ⬜ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ⬜ |

<!-- #region ✅ L1.7 Motoréducteur TT (moteur-dc) : traité -->

### L1.7 Motoréducteur TT (moteur-dc)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\moteur-dc.kompix`](../Kablix/kompix_editor/components/meca/moteur-dc.kompix).<br>Tourner autour du volume. | Réducteur jaune, moteur gris, arbre blanc qui sort des deux côtés.<br>Taille : environ 36,8 × 64 × 22,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ a |

<!-- #endregion -->

<!-- #region ✅ L1.8 Ventilateur (ventilo) : traité -->

### L1.8 Ventilateur (ventilo)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\ventilo.kompix`](../Kablix/kompix_editor/components/ventilo.kompix).<br>Tourner autour du volume. | Cadre noir carré, hélice au milieu.<br>Taille : environ 51,7 × 48,8 × 10 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ à redessiner réaliste |

<!-- #endregion -->

<!-- #region ✅ L1.9 Fin de course (fin-de-course) : traité -->

### L1.9 Fin de course (fin-de-course)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\fin-de-course.kompix`](../Kablix/kompix_editor/components/meca/fin-de-course.kompix).<br>Tourner autour du volume. | Boîtier noir, levier gris avec un galet au bout, deux pattes dessous.<br>Taille : environ 22,9 × 6,4 × 20,3 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ a (maintenant ok = ok et nok = nok pas a ou b et nok je dis ce qui cloche |

<!-- #endregion -->

<!-- #region ✅ L1.10 Châssis 2 roues (chassis-2-roues) : traité -->

### L1.10 Châssis 2 roues (chassis-2-roues)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix).<br>Tourner autour du volume. | Plaque bleu clair à coins ronds.<br>Quatre équerres debout, un trou rond au centre, une découpe rectangulaire pour le servo.<br>Taille : environ 120 × 160 × 27 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L1.11 Plaque de corps de robot à pattes (plaque-corps) : traité -->

### L1.11 Plaque de corps de robot à pattes (plaque-corps)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\plaque-corps.kompix`](../Kablix/kompix_editor/components/meca/plaque-corps.kompix).<br>Tourner autour du volume. | Plaque bleu clair à coins ronds, quatre découpes de servo.<br>Taille : environ 70 × 140 × 3 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Longueur » à `200`, puis « Largeur » à `100`, puis « Épaisseur » à `5`. | La plaque prend ces cotes.<br>Les découpes de servo gardent leur taille. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L1.12 Fémur de patte de robot (femur) : traité -->

### L1.12 Fémur de patte de robot (femur)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\femur.kompix`](../Kablix/kompix_editor/components/meca/femur.kompix).<br>Tourner autour du volume. | Pièce bleu clair : une barre plate et un flasque pour le servo de genou.<br>Taille : environ 16 × 87 × 21 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Longueur » à `100`, puis « Épaisseur » à `5`. | La barre s'allonge.<br>Puis elle s'épaissit. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L1.13 Tibia de patte de robot (tibia) : traité -->

### L1.13 Tibia de patte de robot (tibia)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\tibia.kompix`](../Kablix/kompix_editor/components/meca/tibia.kompix).<br>Tourner autour du volume. | Barre plate bleu clair, debout.<br>Taille : environ 3 × 14 × 100 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Longueur » à `120`, puis « Largeur » à `20`. | Le tibia s'allonge.<br>Puis il s'élargit. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

### L1.14 Patte d'araignée (patte)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\patte.kompix`](../Kablix/kompix_editor/components/patte.kompix).<br>Tourner autour du volume. | Patte blanche, avec ses servos violet et vert.<br>Taille : environ 27,5 × 145,5 × 131,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ à refaire avec vrai servo et assemblage "H:\Nuage\2I2D\Projets\2-Araignée\Correction prof araignée - VFk\Araignée-2.FCStd" |

### L1.15 Robot araignée (araignee)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\araignee.kompix`](../Kablix/kompix_editor/components/araignee.kompix).<br>Tourner autour du volume. | Corps blanc ovale, quatre pattes.<br>Cartes vertes dessus, deux yeux rouges devant.<br>Taille : environ 197 × 286 × 136 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ à refaire avec vrai servo et assemblage "H:\Nuage\2I2D\Projets\2-Araignée\Correction prof araignée - VFk\Araignée-2.FCStd" sans les fils aevc les carte 3d et la batterie 3d |

---

## L2. Cartes

### L2.1 Carte Arduino Uno R3 (arduino-uno)

Détails, axes et essais : K43. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\arduino-uno.kompix`](../Kablix/kompix_editor/components/arduino-uno.kompix).<br>Tourner autour du volume. | Carte bleu-vert, prise USB grise, jack noir, barrettes noires.<br>Taille : environ 74,9 × 53,3 × 13,9 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ déja dit |

### L2.2 Carte Arduino Mega 2560 R3 (arduino-mega)

Détails, axes et essais : K43. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\arduino-mega.kompix`](../Kablix/kompix_editor/components/arduino-mega.kompix).<br>Tourner autour du volume. | Comme l'Uno, plus longue, avec une double barrette au bout.<br>Taille : environ 108 × 53,3 × 13,9 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ déja dit |

<!-- #region ✅ L2.3 Carte Arduino Nano (arduino-nano) : traité -->

### L2.3 Carte Arduino Nano (arduino-nano)

Détails, axes et essais : K44. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\arduino-nano.kompix`](../Kablix/kompix_editor/components/arduino-nano.kompix).<br>Tourner autour du volume. | Petite carte bleu-vert, deux rangées de broches dessous.<br>Taille : environ 45,1 × 17,8 × 18,6 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L2.4 Carte Raspberry Pi Pico (pico) : traité -->

### L2.4 Carte Raspberry Pi Pico (pico)

Détails, axes et essais : K44. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\pico.kompix`](../Kablix/kompix_editor/components/pico.kompix).<br>Tourner autour du volume. | Carte verte, bouton blanc, prise USB à un bout.<br>Taille : environ 52,3 × 21 × 3,7 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L2.5 Carte Raspberry Pi Pico W (picow) : traité -->

### L2.5 Carte Raspberry Pi Pico W (picow)

Détails, axes et essais : K44. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\picow.kompix`](../Kablix/kompix_editor/components/picow.kompix).<br>Tourner autour du volume. | Comme la Pico, avec un capot argenté (wifi).<br>Taille : environ 52,3 × 21 × 3,7 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L2.6 Carte Raspberry Pi Pico 2 (pico2) : traité -->

### L2.6 Carte Raspberry Pi Pico 2 (pico2)

Détails, axes et essais : K44. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\pico2.kompix`](../Kablix/kompix_editor/components/pico2.kompix).<br>Tourner autour du volume. | Carte verte, bouton blanc, prise USB à un bout.<br>Taille : environ 52,3 × 21 × 3,7 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L2.7 Carte Raspberry Pi Pico 2 W (pico2w) : traité -->

### L2.7 Carte Raspberry Pi Pico 2 W (pico2w)

Détails, axes et essais : K44. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\pico2w.kompix`](../Kablix/kompix_editor/components/pico2w.kompix).<br>Tourner autour du volume. | Comme la Pico 2, avec un capot argenté (wifi).<br>Taille : environ 52,3 × 21 × 3,7 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L2.8 Grove Shield (Uno) (grove-uno) : traité -->

### L2.8 Grove Shield (Uno) (grove-uno)

Détails, axes et essais : K46. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\grove-uno.kompix`](../Kablix/kompix_editor/components/grove-uno.kompix).<br>Tourner autour du volume. | Carte noire, seize prises blanches, barrettes bleues.<br>Taille : environ 68,6 × 54,5 × 19,9 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L2.9 Grove Shield (Pico) (grove-pico) : traité -->

### L2.9 Grove Shield (Pico) (grove-pico)

Détails, axes et essais : K45. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\grove-pico.kompix`](../Kablix/kompix_editor/components/grove-pico.kompix).<br>Tourner autour du volume. | Carte verte, dix prises blanches.<br>Taille : environ 57,8 × 62,8 × 11,4 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L2.10 Pilote PWM 16 canaux (PCA9685) (pca9685) : traité -->

### L2.10 Pilote PWM 16 canaux (PCA9685) (pca9685)

Détails, axes et essais : K42. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\pca9685.kompix`](../Kablix/kompix_editor/components/pca9685.kompix).<br>Tourner autour du volume. | Carte bleue, bornier orange, condensateur, rangées de broches pour les servos.<br>Taille : environ 68,5 × 48,2 × 17,7 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

### L2.11 Carte microSD (SPI) (microsd)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\microsd.kompix`](../Kablix/kompix_editor/components/microsd.kompix).<br>Tourner autour du volume. | Petite carte rouge, lecteur argenté.<br>Taille : environ 21,6 × 20,4 × 11,9 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ refaire réaliste |

<!-- #region ✅ L2.12 Platine d'essai (breadboard) : traité -->

### L2.12 Platine d'essai (breadboard)

Détails, axes et essais : K45. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\breadboard.kompix`](../Kablix/kompix_editor/components/breadboard.kompix).<br>Tourner autour du volume. | Platine crème, trous, rainure au milieu, rails rouges et bleus.<br>Taille : environ 83,4 × 51,9 × 8,6 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Taille » sur Mini, puis sur Grande. | Mini : 48,8 mm de long, sans rails.<br>Grande : 167,2 mm de long. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

---

## L3. LED et afficheurs

<!-- #region ✅ L3.1 LED (led) : traité -->

### L3.1 LED (led)

Détails, axes et essais : K34. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\led.kompix`](../Kablix/kompix_editor/components/led.kompix).<br>Tourner autour du volume. | Dôme rouge et lisse (blanchâtre avant la v2026.10.0.197), l'intérieur se voit.<br>Deux pattes, une plus longue.<br>Taille : environ 5,5 × 5,8 × 35,6 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : passer « Couleur » par ses sept valeurs.<br>Puis « Longueur des pattes (mm) » à `5`. | Le corps prend la couleur.<br>Puis les pattes raccourcissent. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L3.2 LED RGB (rgb-led) : traité -->

### L3.2 LED RGB (rgb-led)

Détails, axes et essais : K34. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\rgb-led.kompix`](../Kablix/kompix_editor/components/rgb-led.kompix).<br>Tourner autour du volume. | Dôme blanchâtre et lisse, quatre pattes.<br>Taille : environ 8,1 × 5,8 × 36,6 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Boîtier (3D) » sur Transparent.<br>Puis « Longueur des pattes (mm) » à `5`. | Le dôme devient clair.<br>Puis les pattes raccourcissent. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L3.3 Barre de LED (led-bar) : traité -->

### L3.3 Barre de LED (led-bar)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\led-bar.kompix`](../Kablix/kompix_editor/components/led-bar.kompix).<br>Tourner autour du volume. | Boîtier long, dix segments vert, jaune et rouge, deux rangées de broches.<br>Taille : environ 10,1 × 25,3 × 12,9 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : passer « Couleur » par toutes ses valeurs (VJR, rouge, vert, bleu, jaune). | Les dix segments prennent la couleur. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L3.4 Afficheur 7 segments (7seg) : traité -->

### L3.4 Afficheur 7 segments (7seg)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\7seg.kompix`](../Kablix/kompix_editor/components/7seg.kompix).<br>Tourner autour du volume. | Face noire, un chiffre rouge, un point.<br>Taille : environ 12,6 × 19 × 13,1 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Chiffres » sur 2, puis sur 4.<br>Ensuite « Deux-points (horloge) » sur sa seconde valeur.<br>Puis changer « Couleur ». | Deux chiffres, puis quatre.<br>Deux points au milieu.<br>Les segments changent de couleur. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L3.5 NeoPixel (neopixel) : traité -->

### L3.5 NeoPixel (neopixel)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\neopixel.kompix`](../Kablix/kompix_editor/components/neopixel.kompix).<br>Tourner autour du volume. | Petit carré blanc, puce visible au centre.<br>Taille : environ 5,4 × 5 × 1,6 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L3.6 Anneau NeoPixel (led-ring) : traité -->

### L3.6 Anneau NeoPixel (led-ring)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\led-ring.kompix`](../Kablix/kompix_editor/components/led-ring.kompix).<br>Tourner autour du volume. | Anneau noir, seize LED blanches.<br>Taille : environ 44,4 × 44,4 × 3,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L3.7 Matrice NeoPixel (neopixel-matrix) : traité -->

### L3.7 Matrice NeoPixel (neopixel-matrix)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\neopixel-matrix.kompix`](../Kablix/kompix_editor/components/neopixel-matrix.kompix).<br>Tourner autour du volume. | Carte carrée foncée, 8 × 8 LED blanches.<br>Taille : environ 71,1 × 71,1 × 3,1 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L3.8 Ruban de LED (led-strip) : traité -->

### L3.8 Ruban de LED (led-strip)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\led-strip.kompix`](../Kablix/kompix_editor/components/led-strip.kompix).<br>Tourner autour du volume. | Ruban noir enroulé en spirale, dix LED blanches.<br>Taille : environ 60,4 × 66,4 × 3 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Nombre de LED » à `50`. | La spirale grandit : environ 117 × 123 mm. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

### L3.9 LCD Texte (lcd)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\lcd.kompix`](../Kablix/kompix_editor/components/lcd.kompix).<br>Tourner autour du volume. | Carte verte, cadre noir, écran jaune-vert.<br>Taille : environ 86 × 36 × 17,4 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Taille » sur 20 × 4.<br>Puis « Interface » sur Parallèle. | Écran plus grand.<br>Puis la petite carte I²C du dos disparaît. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ refaire plus réaliste |

### L3.10 Écran OLED (SSD1306) (oled-ssd1306)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\oled-ssd1306.kompix`](../Kablix/kompix_editor/components/oled-ssd1306.kompix).<br>Tourner autour du volume. | Carte bleue, écran noir, une rangée de broches.<br>Taille : environ 35,1 × 35,6 × 9 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Interface » sur SPI. | Dans l'arbre, les broches changent de nom : SDA devient DATA, SCL devient CLK. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ refaire plus réaliste |

### L3.11 Écran TFT (ILI9341, SPI) (ili9341)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\ili9341.kompix`](../Kablix/kompix_editor/components/ili9341.kompix).<br>Tourner autour du volume. | Carte rouge, grand écran noir.<br>Taille : environ 43 × 77,5 × 11,9 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ refaire plus réaliste |

---

## L4. Capteurs

### L4.1 Capteur temp/humidité (DHT11) (dht11)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\dht11.kompix`](../Kablix/kompix_editor/components/dht11.kompix).<br>Tourner autour du volume. | Boîtier bleu à grille, quatre pattes.<br>Taille : environ 12 × 23,5 × 5,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ P10 dessiner son intérieur |

<!-- #region ✅ L4.2 Capteur temp/humidité (DHT22) (dht22) : traité -->

### L4.2 Capteur temp/humidité (DHT22) (dht22)

Détails, axes et essais : K38. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\dht22.kompix`](../Kablix/kompix_editor/components/dht22.kompix).<br>Tourner autour du volume. | Boîtier blanc à grille, marqué, quatre pattes.<br>Taille : environ 15,1 × 33,6 × 7,7 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L4.3 Capteur de température (NTC) (ntc-temp) : traité -->

### L4.3 Capteur de température (NTC) (ntc-temp)

Détails, axes et essais : K40. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\ntc-temp.kompix`](../Kablix/kompix_editor/components/ntc-temp.kompix).<br>Tourner autour du volume. | Petite carte bleue, thermistance en goutte au bout.<br>Taille : environ 31,6 × 15 × 6,4 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L4.4 Capteur de flamme (flame) : traité -->

### L4.4 Capteur de flamme (flame)

Détails, axes et essais : K39. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\flame.kompix`](../Kablix/kompix_editor/components/flame.kompix).<br>Tourner autour du volume. | Petite carte bleue, capteur noir couché au bout, réglage bleu.<br>Taille : environ 48,3 × 14 × 7,9 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L4.5 Capteur de lumière (photoresistor) : traité -->

### L4.5 Capteur de lumière (photoresistor)

Détails, axes et essais : K39. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\photoresistor.kompix`](../Kablix/kompix_editor/components/photoresistor.kompix).<br>Tourner autour du volume. | Petite carte bleue, photorésistance au bout, réglage bleu.<br>Taille : environ 42,8 × 14 × 7,9 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L4.6 Capteur de gaz (MQ) (gas-sensor) : traité -->

### L4.6 Capteur de gaz (MQ) (gas-sensor)

Détails, axes et essais : K39. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\gas-sensor.kompix`](../Kablix/kompix_editor/components/gas-sensor.kompix).<br>Tourner autour du volume. | Carte bleue, gros capteur cylindrique gris à grille.<br>Taille : environ 45,3 × 21 × 19,9 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L4.7 Capteur de son (sound) : traité -->

### L4.7 Capteur de son (sound)

Détails, axes et essais : K39. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\sound.kompix`](../Kablix/kompix_editor/components/sound.kompix).<br>Tourner autour du volume. | Carte rouge, micro cylindrique, réglage bleu.<br>Taille : environ 44,9 × 15 × 14,4 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

### L4.8 Capteur de pouls (heartbeat)

Détails, axes et essais : K40. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\heartbeat.kompix`](../Kablix/kompix_editor/components/heartbeat.kompix).<br>Tourner autour du volume. | Petite carte bleue, LED et capteur blancs au bout.<br>Taille : environ 25,8 × 21 × 8,8 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ P8 Voir précédente remarques |

### L4.9 Capteur d'inclinaison (tilt)

Détails, axes et essais : K40. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\tilt.kompix`](../Kablix/kompix_editor/components/tilt.kompix).<br>Tourner autour du volume. | Petite carte bleue, interrupteur à bille bleu, en biais.<br>Taille : environ 24,8 × 15 × 7,7 mm. | ⬜ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ⬜ |

### L4.10 Détecteur de mouvement (PIR) (pir)

Détails, axes et essais : K38. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\pir.kompix`](../Kablix/kompix_editor/components/pir.kompix).<br>Tourner autour du volume. | Carte bleue, dôme blanc laiteux à facettes (refait en v2026.10.0.202).<br>Taille : environ 35,6 × 32 × 20,7 mm, broches comprises. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Voir précédente remarques |

<!-- #region ✅ L4.11 Capteur à ultrasons HC-SR04 (hcsr04) : traité -->

### L4.11 Capteur à ultrasons HC-SR04 (hcsr04)

Détails, axes et essais : K37. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\hcsr04.kompix`](../Kablix/kompix_editor/components/meca/hcsr04.kompix).<br>Tourner autour du volume. | Carte bleue, deux cylindres en aluminium à grille noire fine, quatre broches coudées.<br>Circuits intégrés noirs au dos.<br>Taille : environ 45 × 26 × 16,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

### L4.12 Capteur à effet Hall (hall)

Détails, axes et essais : K42. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\meca\hall.kompix`](../Kablix/kompix_editor/components/meca/hall.kompix).<br>Tourner autour du volume. | Petit boîtier noir à face plate marquée, trois pattes.<br>Taille : environ 5,6 × 3,4 × 10,4 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Voir précédente remarques |

---

## L5. Boutons et réglages

### L5.1 Bouton (button)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\button.kompix`](../Kablix/kompix_editor/components/button.kompix).<br>Tourner autour du volume. | Capuchon rond vert, base noire carrée, quatre pattes.<br>Taille : environ 18,4 × 12 × 11 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : passer « Couleur » par toutes ses valeurs (vert, rouge, bleu, jaune, noir, blanc). | Le capuchon prend la couleur. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste |

### L5.2 Bouton poussoir (6 mm) (button-6mm)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\button-6mm.kompix`](../Kablix/kompix_editor/components/button-6mm.kompix).<br>Tourner autour du volume. | Petit bouton carré, poussoir rouge.<br>Taille : environ 8,2 × 6 × 8,5 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : passer « Couleur » par toutes ses valeurs (vert, rouge, bleu, jaune, noir, blanc). | Le poussoir prend la couleur. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste |

### L5.3 Interrupteur glissière (slide-switch)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\slide-switch.kompix`](../Kablix/kompix_editor/components/slide-switch.kompix).<br>Tourner autour du volume. | Boîtier gris, curseur noir, trois pattes.<br>Taille : environ 8,6 × 3,6 × 11 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste |

### L5.4 Interrupteur DIP ×8 (dip-switch)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\dip-switch.kompix`](../Kablix/kompix_editor/components/dip-switch.kompix).<br>Tourner autour du volume. | Boîtier rouge, huit leviers blancs.<br>Taille : environ 21,8 × 13 × 9,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste |

### L5.5 Potentiomètre (pot)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\pot.kompix`](../Kablix/kompix_editor/components/pot.kompix).<br>Tourner autour du volume. | Corps gris rond, axe long, trois pattes.<br>Taille : environ 16 × 18,2 × 30,5 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Position (%) » à `0`, puis `100`. | L'axe tourne : son méplat change de côté. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste |

### L5.6 Potentiomètre ajustable (pot-rot2)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\pot-rot2.kompix`](../Kablix/kompix_editor/components/pot-rot2.kompix).<br>Tourner autour du volume. | Petit boîtier gris, vis de réglage dessus.<br>Taille : environ 6,8 × 10,7 × 8,8 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Position (%) » à `0`, puis `100`. | La vis tourne. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste |

### L5.7 Potentiomètre glissière (slide-pot)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\slide-pot.kompix`](../Kablix/kompix_editor/components/slide-pot.kompix).<br>Tourner autour du volume. | Glissière grise, curseur foncé au milieu.<br>Taille : environ 53,3 × 7 × 18,5 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Position (%) » à `0`, puis `100`. | Le curseur va d'un bout à l'autre. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste |

### L5.8 Joystick analogique (joystick)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\joystick.kompix`](../Kablix/kompix_editor/components/joystick.kompix).<br>Tourner autour du volume. | Base noire, manette grise.<br>Taille : environ 25,5 × 31,7 × 24,6 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste |

### L5.9 Clavier matriciel (keypad)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\keypad.kompix`](../Kablix/kompix_editor/components/keypad.kompix).<br>Tourner autour du volume. | Feuille noire, touches bleues et rouges, nappe.<br>Taille : environ 67,5 × 80 × 2,5 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Colonnes » sur 3.<br>Puis cocher « Touches dures (au lieu de membrane) ». | Une colonne de moins.<br>Puis une carte plus épaisse, à vraies touches. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste |

---

## L6. Composants de base

### L6.1 Résistance (resistor)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\resistor.kompix`](../Kablix/kompix_editor/components/resistor.kompix).<br>Tourner autour du volume. | Corps beige à quatre anneaux, les trois premiers rouge, rouge, brun, deux pattes pliées.<br>Taille : environ 10,8 × 2,4 × 8,4 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Valeur (Ω) » à `4700`.<br>Puis « Pose » sur Verticale.<br>Puis « Boîtier » sur aluminium, puis sur céramique. | Anneaux jaune, violet, rouge.<br>Puis la résistance est debout.<br>Puis un boîtier à ailettes, puis un bloc de céramique. | ✅ |
| 3 | À refaire, volume redessiné (v2026.10.0.206 ou plus).<br>Rouvrir le fichier de la ligne 1, tourner autour du volume.<br>Essayer aussi les trois autres modèles de la ligne 2.<br>Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Corps renflé aux deux bouts, anneaux qui suivent sa forme, pattes rondes pliées près du corps.<br>Aluminium et céramique : pattes rondes aussi.<br>Ta réponse : A ou B. | ⬜ (ta réponse d'avant : ❌ voir remarques précédentes) |

### L6.2 Condensateur (condo-np)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\condo-np.kompix`](../Kablix/kompix_editor/components/condo-np.kompix).<br>Tourner autour du volume. | Petit boîtier bleu, deux pattes.<br>Taille : environ 5 × 2,6 × 12 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Type » sur Tantale, puis sur Chimique. | Une goutte.<br>Puis un cylindre debout. | ✅ |
| 3 | À refaire, volume redessiné (v2026.10.0.206 ou plus).<br>Rouvrir le fichier de la ligne 1, tourner autour du volume.<br>Refaire « Type » sur Tantale, puis sur Chimique.<br>Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Film : goutte plate bleue dont l'enrobage descend un peu sur les fils.<br>Tantale : goutte ocre, signe + d'un côté.<br>Chimique : bande claire et signe −, croix sur le couvercle.<br>Pattes rondes et droites.<br>Ta réponse : A ou B. | ⬜ (ta réponse d'avant : ❌ Refaire plus réaliste) |

### L6.3 Diode (diode)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\diode.kompix`](../Kablix/kompix_editor/components/diode.kompix).<br>Tourner autour du volume. | Corps noir couché, bague claire à un bout.<br>Taille : environ 11 × 2,7 × 8,7 mm. | ✅ |
| 2 | À refaire, volume redessiné (v2026.10.0.206 ou plus).<br>Rouvrir le fichier de la ligne 1, tourner autour du volume.<br>Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Cylindre noir aux arêtes douces, bague claire à un bout, pattes rondes pliées près du corps.<br>Ta réponse : A ou B. | ⬜ (ta réponse d'avant : ❌ Refaire plus réaliste) |

### L6.4 Photorésistance (LDR) (ldr)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\ldr.kompix`](../Kablix/kompix_editor/components/ldr.kompix).<br>Tourner autour du volume. | Pastille ronde à serpentin, deux pattes.<br>Taille : environ 20,9 × 4,3 × 13 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. Patte droite de longueur ajustable |

### L6.5 Thermistance CTN (ntc)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\ntc.kompix`](../Kablix/kompix_editor/components/ntc.kompix).<br>Tourner autour du volume. | Goutte verte, deux pattes.<br>Taille : environ 5,5 × 2,5 × 10,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. Patte droite de longueur ajustable |

### L6.6 Thermistance CTP (ptc)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\ptc.kompix`](../Kablix/kompix_editor/components/ptc.kompix).<br>Tourner autour du volume. | Goutte orangée, deux pattes.<br>Taille : environ 5,5 × 2,5 × 10,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. Patte droite de longueur ajustable |

<!-- #region ✅ L6.7 Photodiode (photodiode) : traité -->

### L6.7 Photodiode (photodiode)

Détails, axes et essais : K34. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\photodiode.kompix`](../Kablix/kompix_editor/components/photodiode.kompix).<br>Tourner autour du volume. | Dôme transparent, l'intérieur se voit, deux longues pattes.<br>Taille : environ 5,5 × 5,8 × 35,6 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : passer « Teinte du boîtier (3D) » par toutes ses valeurs. | Le dôme va du transparent au noir, en passant par trois bleus. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L6.8 Phototransistor (phototransistor) : traité -->

### L6.8 Phototransistor (phototransistor)

Détails, axes et essais : K34. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\phototransistor.kompix`](../Kablix/kompix_editor/components/phototransistor.kompix).<br>Tourner autour du volume. | Dôme transparent, l'intérieur se voit, deux longues pattes.<br>Taille : environ 5,5 × 5,8 × 35,6 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : passer « Teinte du boîtier (3D) » par toutes ses valeurs. | Le dôme va du transparent au noir, en passant par trois bleus. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

### L6.9 Transistor PN2222A (NPN) (pn2222a)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\pn2222a.kompix`](../Kablix/kompix_editor/components/pn2222a.kompix).<br>Tourner autour du volume. | Boîtier noir à face plate marquée, trois pattes.<br>Taille : environ 5,5 × 3,8 × 17,7 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❓ c'est juste un boitier to92 il faut marque le nom sur chaque en fonction  du choix |

### L6.10 Transistor (transistor)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\transistor.kompix`](../Kablix/kompix_editor/components/transistor.kompix).<br>Tourner autour du volume. | Boîtier noir à face plate, trois pattes.<br>Taille : environ 5,5 × 3,8 × 17,7 mm. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Boîtier » sur TO-220. | Boîtier plus gros, à languette de métal percée. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. Patte droite de longueur ajustable |

### L6.11 Buzzer (buzzer)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\buzzer.kompix`](../Kablix/kompix_editor/components/buzzer.kompix).<br>Tourner autour du volume. | Cylindre noir, deux pattes.<br>Taille : environ 12 × 12 × 25,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. Patte droite de longueur ajustable |

<!-- #region ✅ L6.12 Relais OMRON G5V (relais) : traité -->

### L6.12 Relais OMRON G5V (relais)

Détails, axes et essais : K41. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\relais.kompix`](../Kablix/kompix_editor/components/relais.kompix).<br>Tourner autour du volume. | Boîtier noir marqué.<br>Taille : environ 12,3 × 7,3 × 13,4 mm, pattes comprises. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Tension de commande (V) » sur 12. | Le marquage indique 12 V. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

<!-- #region ✅ L6.13 Relais SANYOU SRD (relais-srd) : traité -->

### L6.13 Relais SANYOU SRD (relais-srd)

Détails, axes et essais : K41. Ici, seulement l'avis d'ensemble.

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\relais-srd.kompix`](../Kablix/kompix_editor/components/relais-srd.kompix).<br>Tourner autour du volume. | Boîtier bleu marqué.<br>Taille : environ 19,6 × 15,4 × 19 mm, broches comprises. | ✅ |
| 2 | Même fichier.<br>Panneau Propriétés : « Tension de commande (V) » sur 12. | Le marquage indique 12 V. | ✅ |
| 3 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ✅ |

<!-- #endregion -->

---

## L7. Alimentations et appareils

### L7.1 Alimentation de laboratoire (alim)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\alim.kompix`](../Kablix/kompix_editor/components/alim.kompix).<br>Tourner autour du volume. | Boîtier gris, face jaune.<br>Taille : environ 74 × 68 × 29 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. Moins épais. |

### L7.2 Batterie externe (powerbank)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\powerbank.kompix`](../Kablix/kompix_editor/components/powerbank.kompix).<br>Tourner autour du volume. | Boîtier noir, quatre voyants, prise à droite.<br>Taille : environ 104,6 × 60,5 × 22,4 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. |

### L7.3 Générateur BF (gbf)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\gbf.kompix`](../Kablix/kompix_editor/components/gbf.kompix).<br>Tourner autour du volume. | Boîtier noir, face rouge, boutons bleus.<br>Taille : environ 39,4 × 68 × 35,5 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. Moins épais. |

### L7.4 Multimètre (multimetre)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\multimetre.kompix`](../Kablix/kompix_editor/components/multimetre.kompix).<br>Tourner autour du volume. | Boîtier gris, face bleue.<br>Taille : environ 67 × 68 × 22,2 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. Moins épais. |

### L7.5 Oscilloscope (oscillo)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\oscillo.kompix`](../Kablix/kompix_editor/components/oscillo.kompix).<br>Tourner autour du volume. | Boîtier noir, grand écran gris, boutons bleus.<br>Taille : environ 58,2 × 68 × 77,3 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. Moins épais. |

### L7.6 Sonde logique (sonde-logique)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| 1 | Ouvrir [`kompix_editor\components\sonde-logique.kompix`](../Kablix/kompix_editor/components/sonde-logique.kompix).<br>Tourner autour du volume. | Petite sonde vert clair.<br>Taille : environ 17,6 × 17,6 × 8 mm. | ✅ |
| 2 | Question : ce composant est-il validé ?<br>**[A]** Oui.<br>**[B]** Non : dire ce qui cloche. | Ta réponse : A ou B. | ❌ Refaire plus réaliste. |

---

<!-- #region ✅ C. Points en attente de Frank rencontrés pendant la recette : traité -->

# C. Points en attente de Frank rencontrés pendant la recette

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| C.1 | Question : les composants 3D portent la pastille « Béta » tant que tu ne les as pas validés.<br>Tu les juges un par un dans la partie L : une rubrique par composant.<br>Comment retirer « Béta » ?<br>**[A]** Un composant auquel tu réponds A dans la partie L est validé : je retire sa pastille.<br>**[B]** Tout reste en Béta jusqu'à ce que tu donnes l'ordre, en une fois. | Ta réponse : A ou B. | ✅ b                                                   |
| C.2 | Question : le capteur à ultrasons HC-SR04 dans la vue 3D.<br>Il mesure sur une seule ligne droite, devant lui.<br>Le vrai voit dans un cône d'environ 15°.<br>**[A]** Garder la ligne droite : simple, mais un objet un peu de côté n'est pas vu.<br>**[B]** Faire un cône, comme le vrai. | Ta réponse : A ou B. | ✅ b                                                                                                                                                                                       |
| C.2b | Question : le capteur Hall détecte l'aimant selon la distance entre leurs deux boîtes (les blocs qui les entourent), pas entre leurs centres.<br>**[A]** Garder.<br>**[B]** Mesurer de centre à centre. | Ta réponse : A ou B. | ✅ a |
| C.2c | Question : une pièce « miroir » est l'image de l'autre dans une glace, gauche et droite échangées.<br>Exemple : la patte droite de l'araignée faite à partir de la gauche.<br>**[A]** Garder : la glace est toujours placée au milieu de la pièce, entre sa gauche et sa droite.<br>**[B]** Pouvoir choisir le sens de la glace (gauche/droite, avant/arrière, haut/bas). | Ta réponse : A ou B. | ✅ a |
| C.3 | Question : Où les utilisateurs trouvent les paquets mécaniques (dépôt officiel ?). À trancher. | Ta réponse. | ✅ oui mais pas maintenant on les mettra à la fin |
| C.4 | Question : l'aimant et le capteur Hall. Aujourd'hui c'est tout ou rien : détecté, ou pas détecté.<br>C'est ce que fait le vrai A3144.<br>**[A]** Garder.<br>**[B]** Ajouter un second capteur, à sortie analogique, dont la tension monte quand l'aimant approche.<br>Il faudra que tu le dessines. | Ta réponse : A ou B. | ✅ b simplement tu met le même boitier avec uen  ref existante                                                          |
| C.5 | Question : la carte PCA9685 a six pastilles d'adresse, AD0 à AD5.<br>Dans Kablix, on y tape un texte : vide = 0, n'importe quoi d'autre = 1.<br>Piège : taper « 0 » donne 1. Dans Kompix Editor, ce sont des cases à cocher.<br>**[A]** Des cases à cocher partout.<br>**[B]** Garder les deux façons. | Ta réponse : A ou B. | ✅ a                                                   |
| C.6 | Question (P28.11) : tu as demandé une bulle x, y ou z sur les flèches de déplacement dans toutes les vues 3D.<br>C'est fait dans Kompix Editor (K36).<br>La vue 3D de Kablix n'a aucune flèche : on y regarde, et on déplace les composants sur la feuille.<br>**[A]** Garder ainsi : rien à faire.<br>**[B]** Ajouter dans la vue 3D de Kablix des flèches pour déplacer les pièces, avec leurs bulles.<br>**[C]** Tu parlais d'autre chose : dire où tu vois ces flèches. | Ta réponse : A, B ou C. | ✅ à |

<!-- #endregion -->

# D. Essais et questions repris de l'ancien todo (21/12/2026)

Les anciennes sections « Kablix » et « Kompix Editor » du `todo.md` portaient encore des « à vérifier par Frank » et des questions. Ceux qui n'avaient pas de ligne ici sont devenus les lignes ci-dessous ; le todo n'y renvoie plus que par « recette Dx.n ». Copie d'avant : [`A Examiner/todo 21-12-2026.md`](A%20Examiner/todo%2021-12-2026.md).

<!-- #region ✅ D1. Partie « Kablix » de l'ancien todo : traité -->

## D1. Partie « Kablix » de l'ancien todo

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| D1.1 | Cube de navigation façon FreeCAD, dans Kompix Editor ([`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix)) PUIS dans Kablix ([`Kablix-mecatronique\docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix`](docs/exemples/mecanique/robot-deux-roues/robot-deux-roues.projix), vue 3D) : survoler puis cliquer les faces, arêtes et coins du cube ;<br>cliquer les flèches courbes de rotation et le bouton cible (Recadrer) ;<br>essayer en thème clair puis sombre. | Dessin et taille façon FreeCAD, survol bleu, opacité 50 % au repos ;<br>chaque clic met la vue dans l'orientation visée ;<br>les flèches courbes tournent la vue de 90° (antihoraire à gauche, horaire à droite) ;<br>Recadrer cadre l'ensemble ;<br>couleurs fixes, identiques dans les deux thèmes. | ✅ |
| D1.2 | Question : les flèches de rotation du cube tournent la vue de 90° (pointes à gauche pour antihoraire, à droite pour horaire).<br>Est-ce bien ce que tu voulais, ou autre chose (angle libre, autres pointes) ? | Ta réponse. | ✅ |
| D1.3 | Question : après une rotation par flèche courbe (roulis), la rotation à la souris tourne autour du nouveau haut de l'écran, sans saut, jusqu'au prochain clic sur le cube ou sur la vue d'ensemble qui remettent Z en haut.<br>Ça te va ? | Ta réponse. | ✅ |
| D1.4 | Question : le projet [`Kablix-mecatronique\docs\exemples\mecanique\robot-step\robot-step.projix`](docs/exemples/mecanique/robot-step/robot-step.projix) montre un robot venu d'un fichier STEP.<br>Quand on lance la simulation, rien ne bouge en 3D : l'aimant est posé sur le châssis, pas sur le bras du servo.<br>**[A]** Accrocher l'aimant au bras du servo : il tournera pendant la simulation.<br>**[B]** Laisser immobile : c'est un simple exemple d'import. | Ta réponse : A ou B. | ✅ b                                                   |

<!-- #endregion -->

## D2. Partie « Kompix Editor » de l'ancien todo (points 1 à 174)

| # | Faire | Attendu | Résultat |
| --- | --- | --- | --- |
| D2.1 | Question : dans [`Kablix-mecatronique\docs\exemples\mecanique\robot-deux-roues\robot-deux-roues.projix`](docs/exemples/mecanique/robot-deux-roues/robot-deux-roues.projix), les moteurs sont placés par leur centre.<br>Les équerres du châssis sont là, mais les trous des moteurs ne sont pas alignés exprès sur les leurs.<br>**[A]** Refaire l'exemple : moteurs vissés sur les équerres, trou sur trou.<br>**[B]** Le garder tel quel. | Ta réponse : A ou B. | ✅ a et rajouter la roue folle                         |
| D2.2 | Question : un jour, un montage fait dans Kompix Editor (`.model3d.json`) pourra aller dans la vue 3D de Kablix.<br>Il contient des composants de la bibliothèque (moteur, roue…) et parfois des plaques que tu as dessinées.<br>Que faire de ces plaques ?<br>**[A]** Les emporter aussi : on les voit dans Kablix, elles bougent avec le reste.<br>**[B]** N'emporter que les composants de la bibliothèque. | Ta réponse : A ou B. | ✅ a                                                   |
| D2.3 | Question : confirmer le nom du rôle `ultrason` et la convention du faisceau (axe nommé `faisceau`, point = départ du rayon, rayon dans le sens positif de `dir`, `hcsr04` sans `faisceau` = capteur inerte). | Ta réponse. | ❓ pas compris |
| D2.4 | Question : confirmer les règles de conversion STEP de D8a, prises sans toi ([`kompix_editor\docs\step.md`](../Kablix/kompix_editor/docs/step.md)) : une pièce par nœud porteur, rôle sur un sous-assemblage = sous-arborescence fusionnée, maillage à rôle dans un nœud sans rôle = sa propre pièce, id dérivé du nom, pose nulle en coordonnées globales, `recentrer` = centre de la boîte, couleur dans `extra.couleur`. | Ta réponse. | ❓ pas compris |
| D2.5 | Question : confirmer les choix de D8b pris sans toi : jsDelivr puis unpkg, empreintes en dur, cache `globalStorage/occt/0.0.23/`, accord modal avant le téléchargement, `.projix` cible existant seulement, modale « Remplacer » si un montage existe, pose sans `recentrer`, problèmes dans le canal de sortie « Kompix », pas de repli sur unpkg quand l'empreinte de jsDelivr est fausse. | Ta réponse. | ⬜ |
| D2.6 | Question : nombre de LED de l'anneau réglable (12, 16, 24… comme les anneaux du commerce) ?<br>Kablix n'en expose pas : le paquet [`kompix_editor\components\led-ring.kompix`](../Kablix/kompix_editor/components/led-ring.kompix) garde 16 LED fixes.<br>Si oui, l'anneau passe en forme calculée (`shape.mjs`). | Ta réponse. | ⬜ |
| D2.7 | Question : taille de la matrice NeoPixel réglable (lignes, colonnes) et câblage en serpentin ?<br>Kablix n'en expose pas : [`kompix_editor\components\neopixel-matrix.kompix`](../Kablix/kompix_editor/components/neopixel-matrix.kompix) garde 8 × 8 fixes, ligne par ligne. | Ta réponse. | ⬜ |
| D2.8 | Question : nombre de chiffres quelconque (3, 6, 8…) pour [`kompix_editor\components\7seg.kompix`](../Kablix/kompix_editor/components/7seg.kompix) ?<br>Kablix n'a que 1, 2 et 4 ; toute autre valeur donne 1 chiffre. | Ta réponse. | ⬜ |
| D2.9 | Question : essai des segments dans l'éditeur (allumer A…G, DP comme l'essai des LED) pour [`kompix_editor\components\7seg.kompix`](../Kablix/kompix_editor/components/7seg.kompix) ?<br>Pas fait : les segments ne sont pas des `pixel`. | Ta réponse. | ⬜ |
| D2.10 | Question : broches de [`kompix_editor\components\lcd.kompix`](../Kablix/kompix_editor/components/lcd.kompix) parallèles au bord sud (comme le dessin de Kablix) ou au bord haut (modules du commerce) ? | Ta réponse. | ⬜ |
| D2.11 | Question : faut-il afficher le texte ou l'image de l'écran dans le volume 3D du LCD ([`kompix_editor\components\lcd.kompix`](../Kablix/kompix_editor/components/lcd.kompix)), de l'OLED ([`kompix_editor\components\oled-ssd1306.kompix`](../Kablix/kompix_editor/components/oled-ssd1306.kompix)) et du TFT ([`kompix_editor\components\ili9341.kompix`](../Kablix/kompix_editor/components/ili9341.kompix)) ?<br>Aujourd'hui : vitre ou dalle unie. | Ta réponse. | ⬜ |
| D2.12 | Question : ajouter la palette `BCYR` aux choix de [`kompix_editor\components\led-bar.kompix`](../Kablix/kompix_editor/components/led-bar.kompix) ?<br>Elle existe dans `<kablix-led-bar-graph>` mais pas dans le catalogue de Kablix. | Ta réponse. | ⬜ |
| D2.13 | Question : idées de simulation pilotant la scène 3D de Kablix (rien de fait), à retenir ou non : état incliné du `tilt` selon l'orientation de la pièce, contact du relais qui bascule, servo piloté par un canal du PCA9685, touches mobiles du clavier. | Ta réponse. | ⬜ |

## D3. Partie « Kompix Editor » de l'ancien todo (points 175 et suivants)

| #     | Faire                                                                                                                                                                                                                                                                                                                                                                                                   | Attendu                                                                                                                                                                                 | Résultat |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| D3.1  | Question : saisie des valeurs (résistance, potentiomètre, ajustable, glissière, photorésistance, thermistances, condensateur) : les suffixes SI (4k7, 1M, 10k) et le défaut de puissance selon le boîtier (`resistorDefaultPower`) ne sont pas portés par le format `.kompix` ([`kompix_editor\components\resistor.kompix`](../Kablix/kompix_editor/components/resistor.kompix)).<br>Ajouter un champ de format pour eux, ou les laisser à l'hôte (défaut ¼ W) ? | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.2  | Question : l'axe du potentiomètre ([`kompix_editor\components\pot.kompix`](../Kablix/kompix_editor/components/pot.kompix)), la vis de l'ajustable ([`kompix_editor\components\pot-rot2.kompix`](../Kablix/kompix_editor/components/pot-rot2.kompix)) et la manette de la glissière ([`kompix_editor\components\slide-pot.kompix`](../Kablix/kompix_editor/components/slide-pot.kompix)) suivent la position (calculés par la forme) ; aucun rôle mécanique.<br>Les garder mobiles ou les fixer ?                                                                         | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.3  | Question : valeurs par défaut du potentiomètre (constructeur de l'élément : max 1023, value 0 ; catalogue : max 100, value 50) et de la glissière (élément : value 0 ; catalogue : 50).<br>Le paquet suit le catalogue. Garder le catalogue ou suivre l'élément ?                                                                                                                                          | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.4  | Question : ordre des suivants proposés pour les transistors : prototypes `npn` / `pnp` (tout en propriétés, même module TO-92 que [`kompix_editor\components\pn2222a.kompix`](../Kablix/kompix_editor/components/pn2222a.kompix), même modèle `bjt`), puis `transistor` avec son sélecteur de références, puis le boîtier TO-220.<br>Garder cet ordre ou réordonner ?                                                                                           | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.5  | Question : inversion de la glissière ([`kompix_editor\components\slide-pot.kompix`](../Kablix/kompix_editor/components/slide-pot.kompix)) portée par une option `invert` (booléen) du modèle `potentiometer`, `pot` et `pot-rot2` inchangés.<br>Garder, ou faire un modèle à part ?                                                                                                                                                                               | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.6  | Question : pas des pattes du buzzer ([`kompix_editor\components\buzzer.kompix`](../Kablix/kompix_editor/components/buzzer.kompix)) en volume : le pas RÉEL (7,6 mm) ou celui du dessin de Kablix (10 px, 2,54 mm, pattes sous les pastilles) ?                                                                                                                                                                                                              | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.7  | Question : pas des pattes de la LED RVB ([`kompix_editor\components\rgb-led.kompix`](../Kablix/kompix_editor/components/rgb-led.kompix)) : celui du dessin (2,54 mm, pattes extrêmes hors de la collerette Ø 5,8) ou un pas réel plus serré (≈ 1,27) ?                                                                                                                                                                                                       | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.8  | Question : sens X du joystick ([`kompix_editor\components\joystick.kompix`](../Kablix/kompix_editor/components/joystick.kompix)) repris de Kablix (flèche gauche = x = 1, HORZ monte vers la gauche).<br>Garder ou inverser ?                                                                                                                                                                                                                                    | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.9  | Question : polarité de la photodiode ([`kompix_editor\components\photodiode.kompix`](../Kablix/kompix_editor/components/photodiode.kompix)) et du phototransistor ([`kompix_editor\components\phototransistor.kompix`](../Kablix/kompix_editor/components/phototransistor.kompix)) : non polarisés comme dans le moteur de Kablix (les deux sens essayés), ou polarisés comme le disent l'aide et le commentaire de l'élément (« cathode vers le plus ») ?                                                                   | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.10 | Question : résistance associée au phototransistor : 1 kΩ (banc de Kablix et paquet) ou 10 kΩ (aide et textes de défaut de Kablix) ?                                                                                                                                                                                                                                                                     | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.11 | Question : photorésistance ([`kompix_editor\components\ldr.kompix`](../Kablix/kompix_editor/components/ldr.kompix)) : NOUVEAU modèle `ldr` (Kablix ne contrôle pas le montage d'une LDR), ou modèle `photo-device` étendu ?                                                                                                                                                                                                                              | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.12 | Dans la visionneuse 3D, ouvrir [`kompix_editor\components\meca\chassis-2-roues.kompix`](../Kablix/kompix_editor/components/meca/chassis-2-roues.kompix), observer le cube de navigation (dessin façon FreeCAD, taille, survol bleu, opacité 50 % au repos, flèches courbes, bouton cible), en thème clair puis en thème sombre.                                                                                                                                           | Cube aux couleurs fixes de FreeCAD (sans suivre le thème), bloc de 132 px en haut à droite à 6 px du bord, survol bleu, flèches courbes et bouton cible fonctionnels.                   | ⬜        |
| D3.13 | Question : loi des thermistances reprise de Kablix : CTN ([`kompix_editor\components\ntc.kompix`](../Kablix/kompix_editor/components/ntc.kompix)) sans borne haute, `Infinity` au zéro absolu et à −273 et −272 °C par débordement de `exp` ; CTP ([`kompix_editor\components\ptc.kompix`](../Kablix/kompix_editor/components/ptc.kompix)) à 1 Ω sous 25 − 100/tc (−101,58 °C), `tc` ≤ 0 retombe sur 0,79.<br>Garder tel quel ou corriger côté Kablix ?                                                      | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.14 | Question : condensateur ([`kompix_editor\components\condo-np.kompix`](../Kablix/kompix_editor/components/condo-np.kompix)) : UN paquet à trois habillages (`ctype`) comme l'élément unique de Kablix, sans paquets `condo-p-1` / `condo-p-2` (un ancien projet se traduit en `condo-np` + `ctype`).<br>Garder cette structure ?                                                                                                                                  | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.15 | Question : écarts restants du cube à FreeCAD : pas des flèches 90° (FreeCAD : 45°, réglable) ;<br>pas de rond « retourner de 180° » ;<br>trièdre avec lettres X/Y/Z et nos couleurs de poignées ;<br>traits de 1 px (FreeCAD 1,1) ;<br>police Arial du navigateur ;<br>bouton cible au lieu du menu ;<br>libellés en majuscules traduits. Lesquels reprendre ?                                                            | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.16 | Question : choix faits sans toi pour le cube : couleurs fixes de FreeCAD (plus de suivi du thème VS Code) ;<br>bloc de 132 px en haut à droite à 6 px du bord ;<br>`setProjection()` gardé dans l'API sans bouton (plus de bascule orthographique / perspective à la souris).<br>Les garder ?                                                                                                                    | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.17 | Question : Vce(sat) du `pn2222a` ([`kompix_editor\components\pn2222a.kompix`](../Kablix/kompix_editor/components/pn2222a.kompix)) : 0,2 V (valeur de simulation de Kablix, prise par le paquet) ou 0,3 V (table des références de Kablix, `transistors.mts` l. 98) ?                                                                                                                                                                                         | Ta réponse.accueil                                                                                                                                                                      | ⬜        |
| D3.18 | Question : inscription « PN 2222A » absente du volume du `pn2222a` (seulement sur le dessin 2D) : la graver en creux, la poser en décalque, ou laisser ainsi ?                                                                                                                                                                                                                                          | Ta réponse.                                                                                                                                                                             | ⬜        |
| D3.19 | Après rechargement de la fenêtre VS Code, regarder la barre d'activité, puis ouvrir un `.kompix` (par ex. [`kompix_editor\components\pn2222a.kompix`](../Kablix/kompix_editor/components/pn2222a.kompix)) et regarder l'icône de son onglet.                                                                                                                                                                                                                 | Barre d'activité : icône de [`kompix_editor\docs\img\icone kompix editor.png`](../Kablix/kompix_editor/docs/img/icone%20kompix%20editor.png) (puce, trois axes, cube) lisible en masque à la couleur du thème.<br>Onglet : icône couleur de Kompix Editor. | ⬜        |
