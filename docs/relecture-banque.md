# Bilan de la révision de la banque

La banque comporte 1 720 questions françaises et 1 715 questions anglaises, soit 3 435 entrées. Depuis le début de la révision éditoriale (référence Git `d4b256b`), 1 591 entrées ont changé : 831 en français et 760 en anglais. Les formulations conservées ne nécessitent pas une réécriture systématique.

La révision porte sur la clarté des énoncés, les indices de longueur, les ambiguïtés identifiées, les explications trop absolues et plusieurs erreurs de fond. Elle inclut notamment la directive inondations, les missions géotechniques G4/G5, la projection UTM, la fossilisation, les isotopes du carbone et les modèles de migration planétaire. Les identifiants anglais et français ne désignent pas nécessairement les mêmes questions à suffixe égal.

Le corrigé de la directive 2007/60/CE a été rectifié dans les deux langues. Source institutionnelle : https://environment.ec.europa.eu/topics/water/floods_en.

L'historique des erreurs est resynchronisé avec la banque par identifiant et texte de réponse, sans supposer que les indices sont restés identiques après mélange. Les anciennes erreurs dont la réponse est désormais correcte ou n'est plus identifiable sont retirées de cette liste. Les autres progrès restent conservés.

Les contrôles automatiques vérifient les 3 435 identifiants uniques, quatre choix distincts par entrée, la présence d'un énoncé et d'une explication et la validité de l'indice correct. Les parcours fonctionnels sont vérifiés dans la version modulaire et la version HTML autonome : progression après rechargement, révision des erreurs, répétition espacée, navigation et correction différée de l'examen, expiration et annulation de son chronomètre.

Ces contrôles techniques ne constituent pas une certification scientifique indépendante. La révision n'impose pas des réponses de longueur égale : une différence de longueur peut être justifiée par le contenu. Certains seuils, classifications et interprétations scientifiques nécessitent toujours leur contexte et leurs sources.

## Indices de forme (décembre 2026)

Dans 689 questions françaises et 625 anglaises, seule la bonne réponse portait un point final. Ce signal a été supprimé. Les 183 questions françaises et 252 anglaises dont les trois distracteurs contenaient un mot absolu ont reçu de nouveaux distracteurs, et les parenthèses isolées ont été retirées des propositions ; le détail correspondant figure dans l'explication.

Les énoncés répétés ont été remplacés par de nouvelles questions, avec de nouveaux identifiants. Treize fiches de la carte des gisements ont été corrigées, sans que la carte entière ait été vérifiée source par source.

Il reste des mots absolus dans un ou deux distracteurs par question, ainsi que des bonnes réponses nettement plus longues. Les plafonds `CUE_LIMITS` de `scripts/check.mjs` empêchent leur nombre d'augmenter. Les réécritures n'ont pas fait l'objet d'une validation scientifique indépendante.
