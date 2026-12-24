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

Il reste 21 questions françaises et 25 anglaises où seule la bonne réponse contient une parenthèse, le plus souvent une formule. Les plafonds `CUE_LIMITS` de `scripts/check.mjs` empêchent les indices surveillés de revenir. Les réécritures n'ont pas fait l'objet d'une validation scientifique indépendante.

## Exercices et niveaux (décembre 2026)

Chaque langue compte 86 nouveaux exercices : 24 questions à choix multiples sur figure, 33 calculs, 14 remises en ordre et 15 associations. Certains calculs et une remise en ordre s'appuient aussi sur une figure. Les 27 figures sont des schémas dessinés pour le site, simplifiés, et non des lames ou des diagraphies réelles.

Les thèmes 11 à 19 ont été répartis à nouveau entre les cinq niveaux, sans modifier le texte des questions ni leurs identifiants. La géochimie française passe de 2 à 13 questions au premier niveau, avec quatre nouvelles questions par langue. Tous les niveaux comptent désormais au moins dix questions. Le niveau attribué reste un jugement éditorial.

Le bouton « Revoir le cours » cherche la section du cours la plus proche par mots communs. Seule, cette recherche en trouvait une pour environ 22 % des questions, dont une sur dix environ hors sujet. Elle ne sert plus qu'à défaut d'un lien relu à la main (voir plus bas).

Trois textes par langue contenant un « < » collé à une lettre (« 0<b<1 », « ρ<eau ») étaient tronqués à l'affichage ; ils sont corrigés et le contrôle refuse désormais cette écriture. Les exercices n'ont pas été relus par un géologue.

## Vérification par les sources et qualité (décembre 2026)

Deux thèmes ont servi d'essai : la stratigraphie et les risques. Leurs 175 questions françaises ont été relues, et les valeurs, dates, seuils et règlements les plus risqués confrontés à des sources. Environ 41 corrigés français ont été modifiés, soit près d'un quart. Tous n'étaient pas faux : une partie était imprécise ou invérifiable. Parmi les erreurs nettes figurent la zone rouge du Vésuve (25 communes), l'âge du plus vieux zircon de Jack Hills et la réponse de en-04-082, qui contredisait la version française. Le contrôle a ensuite été étendu à la géotechnique, à l'hydrogéologie, à la géochimie et à la géophysique (voir plus bas). Les autres thèmes ne l'ont pas subi.

Trente-deux explications par langue se terminent par une source cliquable. Les sources ont été consultées surtout par des extraits de recherche, et non lues en entier. Les questions anglaises sans équivalent français ont été moins contrôlées. Ce travail ne remplace pas la relecture d'un géologue : le bouton « Signaler une erreur », sous chaque corrigé, sert à la recueillir.

Le même contrôle a été étendu à la géotechnique et à l'hydrogéologie : 160 questions françaises relues, 48 corrigés modifiés en français (30 %) et 46 en anglais, 30 explications sourcées en français et 29 en anglais. Erreurs nettes corrigées : les classes GTR, l'hypothèse de Bishop simplifié (ce sont les forces de cisaillement entre tranches qui sont négligées), l'accélération critique de Newmark, l'indice des vides nommé « porosité initiale », la limite de 2 500 µS/cm attribuée à tort à l'OMS, le domaine du ¹⁴C, TOUGH2 classé en éléments finis et le contenu de la seconde génération de l'Eurocode 7. La fiche d'hydrogéologie inversait les deux cas des puits images ; elle est corrigée dans les deux langues. Le coût de la sécheresse de 2022 a été aligné sur l'estimation de la CCR dans les données économiques. Les cours et fiches de ces thèmes n'ont été contrôlés que sur les points liés aux questions corrigées.

La géochimie et la géophysique ont suivi : 153 questions françaises relues, 26 modifiées en français et 23 en anglais, dont 11 explications sourcées par langue. Une partie des modifications porte sur la grammaire des énoncés. Erreurs nettes corrigées : la substitution couplée du plagioclase, dont les charges ne s'équilibraient pas, le signe des corrections à l'air libre et de terrain, l'effet du gaz sur la diagraphie de densité, le rapport CO₂/SO₂ avant une éruption, l'eau des MORB et la résistivité des argiles. Les fiches donnaient le sel comme exemple de roche dense et retranchaient la correction de terrain ; elles sont corrigées dans les deux langues.

Les distracteurs catégoriques ont été réécrits : 189 en français et 168 en anglais, puis quelques derniers cas. `scripts/check.mjs` refuse désormais ces tournures. « Identique » n'est pas surveillé, car il énonce souvent une affirmation scientifique précise. Cinquante-neuf questions presque identiques à une autre (28 en français, 31 en anglais) ont été remplacées par de nouvelles, avec un nouvel identifiant.

Les fichiers `liens_cours.js` relient à la main 374 questions françaises et 354 anglaises à une section du cours, ou indiquent qu'aucune section ne convient. Avec la recherche automatique, 43 % des questions françaises à choix multiples et 38 % des anglaises ouvrent une section précise. Les autres ouvrent la fiche entière, parce que le cours, court, ne traite pas leur sujet : seul un cours plus complet améliorerait ce chiffre.

## Relecture de fond des quinze thèmes restants (décembre 2026)

La bonne réponse et l'explication de toutes les questions à choix multiples des thèmes 00, 02, 03, 06, 07, 09, 10, 11, 12, 14, 17, 18, 19, 20 et 21 ont été relues. Plus de cent passages ont été corrigés, puis reportés en anglais quand la même erreur y figurait. Erreurs nettes : la direction d'une couche définie par la ligne de plus grande pente, le signe optique de l'olivine, l'illitisation dite productrice de potassium, l'équation de Peng-Robinson, le rayon équivalent d'une fracture, l'épaisseur des inlandsis donnée à 10 km, les traînées martiennes présentées comme la forme actuelle de l'eau et l'âge de 4 Ga attribué à Holmes en 1911.

Cinquante-huit questions qui en répétaient une autre (30 en français, 28 en anglais) ont été remplacées, avec un nouvel identifiant. Les énoncés qui parlaient de « paradoxe » sans en décrire un ont été reformulés. Quelques questions où la bonne réponse se reconnaissait à sa tournure grammaticale ont été réécrites.

Dix corrections ont été confrontées à une source, citée sous l'explication (dix-neuf explications, les deux langues comprises), le plus souvent par des extraits de recherche. Les autres reposent sur une relecture sans source et n'ont pas été validées par un géologue. Les distracteurs, laissés de côté à ce stade, ont été relus ensuite (section suivante).

## Relecture des distracteurs des quinze thèmes (décembre 2026)

Tous les choix faux des mêmes quinze thèmes ont été lus dans les deux langues. Ont été réécrits ceux qui étaient justes ou défendables, ceux qui répétaient un autre choix, ceux qui n'avaient pas de rapport avec la question et ceux dont la tournure ou le format isolait la bonne réponse. Exemples de choix comptés faux alors qu'ils étaient défendables : le refroidissement climatique dû aux grandes provinces magmatiques, l'impact géant comme origine de Phobos et Deimos, la silicification des carbonates comme origine de cherts, les logiciels généralistes capables de tracer un log stratigraphique et les forages océaniques qui montrent l'âge croissant du plancher.

Les identifiants des questions n'ont pas changé. Ces réécritures ne s'appuient sur aucune source citée et n'ont pas été validées par un géologue.
