# GéoSciences Quiz

Ouvrir index.html avec ses dossiers voisins ou lancer `python3 -m http.server 8080` puis visiter http://localhost:8080/. En HTTPS et sur localhost, le site met ses ressources en cache après une première visite complète.

## Modifier le contenu

- `data/questions/` contient un fichier par thème. Les clés 0 à 4 représentent les niveaux. Chaque entrée possède un identifiant uid unique et permanent, à conserver lors des modifications. Elle contient la question `q`, les propositions `opts`, l'indice de la réponse `c` (0 pour A) et l'explication `e`. Les banques QDB et QDB_EN correspondent au français et à l'anglais.
- `data/` et `langues/en/` regroupent les autres ressources. Conserver les identifiants de thème pour la progression existante.
- `js/` contient les fonctionnalités. Les scripts classiques sont chargés dans l'ordre indiqué par index.html.
- `css/style.css` regroupe le style, le mode sombre et les adaptations mobiles.

## Préparer une publication

Depuis la racine, lancer `python3 build.py` après chaque modification. Inclure le fichier généré assets.js dans le commit pour actualiser le cache hors ligne. Le fichier autonome dist/geosciences-quiz.html peut être distribué seul. Le navigateur conserve la progression par origine. Utiliser l'export et l'import pour changer d'adresse ou d'appareil.
