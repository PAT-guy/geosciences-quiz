# Bilan de la révision de la banque

La banque comporte 1 810 questions françaises et 1 805 questions anglaises, soit 3 615 entrées, dont 86 exercices par langue. Depuis le début de la révision éditoriale (référence Git `d4b256b`), 1 591 entrées ont changé : 831 en français et 760 en anglais. Les formulations conservées ne nécessitent pas une réécriture systématique.

La révision porte sur la clarté des énoncés, les indices de longueur, les ambiguïtés identifiées, les explications trop absolues et plusieurs erreurs de fond. Elle inclut notamment la directive inondations, les missions géotechniques G4/G5, la projection UTM, la fossilisation, les isotopes du carbone et les modèles de migration planétaire. Les identifiants anglais et français ne désignent pas nécessairement les mêmes questions à suffixe égal.

Le corrigé de la directive 2007/60/CE a été rectifié dans les deux langues. Source institutionnelle : https://environment.ec.europa.eu/topics/water/floods_en.

L'historique des erreurs est resynchronisé avec la banque par identifiant et texte de réponse, sans supposer que les indices sont restés identiques après mélange. Les anciennes erreurs dont la réponse est désormais correcte ou n'est plus identifiable sont retirées de cette liste. Les autres progrès restent conservés.

Les contrôles automatiques vérifient les 3 615 identifiants uniques, quatre choix distincts par question à choix multiples, la présence d'un énoncé et d'une explication et la validité de l'indice correct. Les parcours fonctionnels sont vérifiés dans la version modulaire et la version HTML autonome : progression après rechargement, révision des erreurs, répétition espacée, navigation et correction différée de l'examen, expiration et annulation de son chronomètre.

Ces contrôles techniques ne constituent pas une certification scientifique indépendante. La révision n'impose pas des réponses de longueur égale : une différence de longueur peut être justifiée par le contenu. Certains seuils, classifications et interprétations scientifiques nécessitent toujours leur contexte et leurs sources.

## Indices de forme (décembre 2026)

Dans 689 questions françaises et 625 anglaises, seule la bonne réponse portait un point final. Ce signal a été supprimé. Les 183 questions françaises et 252 anglaises dont les trois distracteurs contenaient un mot absolu ont reçu de nouveaux distracteurs, et les parenthèses isolées ont été retirées des propositions ; le détail correspondant figure dans l'explication.

Les énoncés répétés ont été remplacés par de nouvelles questions, avec de nouveaux identifiants. Treize fiches de la carte des gisements ont été corrigées, sans que la carte entière ait été vérifiée source par source.

Un second lot a réécrit les distracteurs restants. Plus aucun distracteur ne contient un des mots absolus surveillés, et plus aucune bonne réponse ne dépasse de 15 % le distracteur le plus long. Environ 3 400 propositions ont changé, dont 509 bonnes réponses, le plus souvent raccourcies. Les commentaires collés à la fin de distracteurs (« ce qui reste débattu parmi les spécialistes »), les distracteurs au conditionnel et les tirets cadratins isolés ont été retirés quand ils étaient repérés. L'explication de la question en-12-065, qui traitait d'un autre sujet, a été réécrite.

Il reste 21 questions françaises et 26 anglaises où seule la bonne réponse contient une parenthèse, le plus souvent une formule. Des tournures catégoriques non surveillées subsistent (« strictement », « systématiquement », « quelle que soit ») : environ 210 distracteurs français et 190 anglais. Les plafonds `CUE_LIMITS` de `scripts/check.mjs` empêchent les indices surveillés de revenir. Les réécritures n'ont pas fait l'objet d'une validation scientifique indépendante.

## Exercices et niveaux (décembre 2026)

Chaque langue compte 86 nouveaux exercices : 24 questions à choix multiples sur figure, 33 calculs, 14 remises en ordre et 15 associations. Certains calculs et une remise en ordre s'appuient aussi sur une figure. Les 27 figures sont des schémas dessinés pour le site, simplifiés, et non des lames ou des diagraphies réelles.

Les thèmes 11 à 19 ont été répartis à nouveau entre les cinq niveaux, sans modifier le texte des questions ni leurs identifiants. La géochimie française passe de 2 à 13 questions au premier niveau, avec quatre nouvelles questions par langue. Tous les niveaux comptent désormais au moins dix questions. Le niveau attribué reste un jugement éditorial.

Le bouton « Revoir le cours » cherche la section du cours la plus proche par mots communs. Il en trouve une pour environ 22 % des questions et ouvre sinon la fiche entière du niveau. Sur l'échantillon relu, environ une section sur dix était hors sujet.

Trois textes par langue contenant un « < » collé à une lettre (« 0<b<1 », « ρ<eau ») étaient tronqués à l'affichage ; ils sont corrigés et le contrôle refuse désormais cette écriture. Les exercices n'ont pas été relus par un géologue.
