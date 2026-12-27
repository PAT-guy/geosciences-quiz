# RévisTerre, le quiz des géosciences

Ouvrir index.html avec ses dossiers voisins ou lancer `python3 -m http.server 8080` puis visiter http://localhost:8080/. En HTTPS et sur localhost, le site met ses ressources en cache après une première visite complète.

## Modifier le contenu

- `data/questions/` contient un fichier par thème en français, et `langues/en/questions/` son équivalent anglais. Les clés 0 à 4 représentent les niveaux. Chaque entrée possède un identifiant uid unique et permanent, à conserver lors des modifications. Elle contient la question `q`, les propositions `opts`, l'indice de la réponse `c` (0 pour A) et l'explication `e`. Les banques QDB et QDB_EN correspondent au français et à l'anglais.
- `data/exercices.js` contient les questions sur figure, les calculs, les remises en ordre et les associations, dans les deux langues. `js/formats.js` les ajoute aux banques au chargement : ils passent donc aussi dans les quiz, l'examen, la révision espacée et l'historique. Le format de chaque entrée est décrit en tête de fichier. Un calcul tire ses valeurs dans `jeux` ; la réponse est acceptée dans la tolérance `tol`.
- Une explication vérifiée se termine par « Source : https://… » (« Source: https://… » en anglais) ; `js/corrige.js` rend l'adresse cliquable et affiche le bouton « Signaler une erreur ».
- `data/liens_cours.js` et `langues/en/liens_cours.js` relient une section du cours aux questions qu'elle éclaire. Mettre à jour le titre en cas de renommage d'une section ; un titre vide ouvre la fiche entière.
- `js/figures.js` dessine les figures en SVG. Ce sont des schémas, pas des photographies.
- `data/` et `langues/en/` regroupent les autres ressources. Conserver les identifiants de thème pour la progression existante.
- `js/` contient les fonctionnalités. Les scripts classiques sont chargés dans l'ordre indiqué par index.html.
- `js/attente.js` enregistre le quiz ou l'examen en cours (clé `geo_quiz`, sept jours), pour le reprendre après un rechargement. Il donne aussi une adresse à chaque section (`#glossary`, `#careers`…), ce qui fait fonctionner le bouton Retour.
- `js/recherche.js` cherche dans tout le site. Une nouvelle section de contenu s'y ajoute avec un appel à `add()`. `js/partage.js` crée et ouvre les séries partagées (`#serie=00-012.05-803`) : un code est l'identifiant d'une question sans sa langue, donc un identifiant publié ne doit jamais désigner une autre question.
- Les fichiers anglais, les cours, les fiches et la carte ne sont téléchargés qu'à la demande. index.html les déclare avec `data-pack` (nom du lot) et `data-src` ; `js/chargement.js` les lit au premier besoin. Un nouveau fichier anglais doit être déclaré de la même façon. Le lot `suite` réunit les questions, les données et les sections autres que l'accueil : il est téléchargé juste après l'affichage de l'accueil, et `gateSuite()` met en attente les actions lancées avant son arrivée. Le service worker met tout en cache après la première visite, pour l'usage hors ligne.
- `js/niveau.js` gère le niveau d'études choisi et regroupe les erreurs par section du cours (« Notions à revoir »).
- `images/partage.png` est l'image d'aperçu affichée quand on partage le lien du site.
- `icones/` contient les icônes PNG de l'application. iOS n'accepte pas le SVG.
- `css/style.css` regroupe le style, le mode sombre et les adaptations mobiles.

## Préparer une publication

Depuis la racine, lancer `python3 build.py` après chaque modification. Inclure le fichier généré assets.js dans le commit pour actualiser le cache hors ligne. Le fichier autonome dist/geosciences-quiz.html peut être distribué seul. Le navigateur conserve la progression par origine. Utiliser l'export et l'import pour changer d'adresse ou d'appareil. Si le navigateur refuse l'enregistrement, une alerte propose l'export. L'historique des erreurs enregistre l'uid et la réponse choisie ; l'énoncé et le corrigé viennent de la banque.

## Contrôles automatiques

GitHub Actions lance le workflow **Vérifier le quiz** à chaque push et pull request, ainsi que manuellement depuis l’onglet Actions. Il vérifie la banque française et anglaise, les identifiants uniques, les quatre propositions distinctes et non vides, l’indice correct, les énoncés et explications, les thèmes et niveaux, le chargement des fichiers de questions, la syntaxe des scripts et la construction du fichier autonome. Il refuse aussi un énoncé répété dans une langue et les indices de forme qui trahissent la bonne réponse : ponctuation finale isolée ou mots absolus (« uniquement », « jamais »…) dans les trois distracteurs. Chaque thème doit offrir au moins dix questions par niveau dans les deux langues, et chaque exercice doit donner un résultat exploitable pour toutes ses valeurs. Un distracteur contenant un mot absolu et une bonne réponse nettement plus longue que les distracteurs sont refusés ; les parenthèses isolées sont plafonnées par `CUE_LIMITS` dans `scripts/check.mjs`, à abaisser après chaque lot de réécriture. Il échoue également si `assets.js` n’a pas été régénéré après une modification.

Une seconde tâche ouvre le site dans Chromium et teste le quiz, tous les exercices, le clavier, le chargement à la demande, l’usage hors ligne, l’examen, l’historique des erreurs et la sauvegarde (`tests/navigateur/`). Ces tests utilisent Playwright, qui n’est pas une dépendance du site :

```sh
npm install --no-save playwright@1.63.0
npx playwright install chromium
python3 build.py
node --test tests/navigateur/*.test.mjs
```

Pour lancer les autres contrôles localement avec Node.js 22 ou plus récent et Python 3.12 :

```sh
node --test tests/*.test.mjs
python3 build.py
node scripts/check.mjs
git diff --exit-code -- assets.js
```

Si la dernière commande signale un changement après une modification du site, inclure le nouvel `assets.js` dans le commit. Les contrôles n’imposent pas le même nombre de questions dans les deux langues et ne valident pas leur exactitude scientifique. Le workflow signale les échecs ; leur blocage obligatoire avant fusion dépend des règles de protection de branche du dépôt.

## Licence

Le contenu est partagé sous licence Creative Commons BY-NC 4.0 (usage non commercial, avec attribution), comme l’indique la page À propos du site.
