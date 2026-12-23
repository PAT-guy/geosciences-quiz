var COURSES = [
  {
    "id": "terre-couches",
    "icon": "🌍",
    "color": "#2c6e8a",
    "title": "La Terre en couches",
    "desc": "Structure interne, tectonique des plaques, séismes et volcanisme",
    "modules": [
      {
        "level": "Débutant",
        "icon": "🟢",
        "sections": [
          {
            "title": "La structure de la Terre",
            "content": "La Terre est composée de couches concentriques comme un oignon. En partant du centre : le <strong>noyau interne</strong> (solide, fer-nickel, ~1 200 km), le <strong>noyau externe</strong> (liquide, à l'origine du champ magnétique), le <strong>manteau</strong> (roches solides qui coulent très lentement sur des millions d'années) et la <strong>croûte</strong> (la fine pellicule sur laquelle nous vivons, 7–70 km d'épaisseur).",
            "svg": "<svg viewBox=\"0 0 300 300\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\">\n<circle cx=\"150\" cy=\"150\" r=\"140\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1.5\"/>\n<circle cx=\"150\" cy=\"150\" r=\"110\" fill=\"#c0945a\"/>\n<circle cx=\"150\" cy=\"150\" r=\"70\" fill=\"#e05a1a\"/>\n<circle cx=\"150\" cy=\"150\" r=\"38\" fill=\"#f0a050\"/>\n<circle cx=\"150\" cy=\"150\" r=\"20\" fill=\"#f8d080\"/>\n<line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"290\" stroke=\"white\" stroke-width=\"0.8\" opacity=\"0.4\"/>\n<line x1=\"10\" y1=\"150\" x2=\"290\" y2=\"150\" stroke=\"white\" stroke-width=\"0.8\" opacity=\"0.4\"/>\n<text x=\"155\" y=\"40\" fill=\"white\" font-size=\"9\" font-family=\"sans-serif\">Croûte (7–70 km)</text>\n<text x=\"155\" y=\"90\" fill=\"white\" font-size=\"9\" font-family=\"sans-serif\">Manteau</text>\n<text x=\"155\" y=\"135\" fill=\"white\" font-size=\"9\" font-family=\"sans-serif\">Noyau ext.</text>\n<text x=\"135\" y=\"155\" fill=\"white\" font-size=\"8\" font-family=\"sans-serif\" text-anchor=\"middle\">Noyau int.</text>\n</svg>",
            "quiz": [
              {
                "q": "Quelle couche de la Terre est liquide ?",
                "opts": [
                  "La croûte",
                  "Le manteau supérieur",
                  "Le noyau externe",
                  "Le noyau interne"
                ],
                "c": 2,
                "e": "Le noyau externe (2 900–5 100 km) est liquide — les mouvements de métal en fusion génèrent le champ magnétique terrestre."
              },
              {
                "q": "L'épaisseur de la croûte océanique est d'environ :",
                "opts": [
                  "100 km",
                  "40 km",
                  "7 km",
                  "400 km"
                ],
                "c": 2,
                "e": "La croûte océanique (basalte) mesure 7–10 km d'épaisseur. La croûte continentale (granite) est plus épaisse : 30–70 km."
              },
              {
                "q": "Le manteau représente quelle fraction du volume de la Terre ?",
                "opts": [
                  "15%",
                  "45%",
                  "84%",
                  "60%"
                ],
                "c": 2,
                "e": "Le manteau (de 7 km à 2 900 km de profondeur) représente environ 84% du volume total de la Terre."
              }
            ]
          },
          {
            "title": "Les plaques tectoniques",
            "content": "La lithosphère (croûte + manteau supérieur rigide) est découpée en <strong>12 grandes plaques</strong> qui se déplacent de 1 à 20 cm par an sur l'asthénosphère ductile. Ces déplacements expliquent les séismes, les volcans, la formation des montagnes et la dérive des continents. Il existe 3 types de frontières : <strong>divergentes</strong> (les plaques s'écartent, dorsales océaniques), <strong>convergentes</strong> (une plaque plonge sous l'autre, subduction) et <strong>transformantes</strong> (glissement latéral, failles).",
            "svg": "<svg viewBox=\"0 0 320 180\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\">\n<rect width=\"320\" height=\"180\" fill=\"#e8f4f8\" rx=\"8\"/>\n<rect x=\"10\" y=\"70\" width=\"120\" height=\"40\" fill=\"#b87020\" rx=\"4\" opacity=\"0.8\"/>\n<rect x=\"190\" y=\"70\" width=\"120\" height=\"40\" fill=\"#5c3d1e\" rx=\"4\" opacity=\"0.8\"/>\n<text x=\"70\" y=\"94\" fill=\"white\" font-size=\"11\" text-anchor=\"middle\" font-family=\"sans-serif\">Plaque A</text>\n<text x=\"250\" y=\"94\" fill=\"white\" font-size=\"11\" text-anchor=\"middle\" font-family=\"sans-serif\">Plaque B</text>\n<path d=\"M130 90 L155 90\" stroke=\"#c0392b\" stroke-width=\"2\" marker-end=\"url(#arr)\"/>\n<path d=\"M190 90 L165 90\" stroke=\"#c0392b\" stroke-width=\"2\" marker-end=\"url(#arr2)\"/>\n<text x=\"160\" y=\"140\" fill=\"#2c6e8a\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">Dorsale (divergence)</text>\n<defs>\n<marker id=\"arr\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"3\" orient=\"auto\">\n<path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#c0392b\"/>\n</marker>\n<marker id=\"arr2\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"3\" orient=\"auto\">\n<path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#c0392b\"/>\n</marker>\n</defs>\n<path d=\"M130 155 Q160 125 190 155\" stroke=\"#b87020\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"4,3\"/>\n<text x=\"160\" y=\"172\" fill=\"#b87020\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Asthénosphère ductile</text>\n</svg>",
            "quiz": [
              {
                "q": "Combien de grandes plaques tectoniques existe-t-il ?",
                "opts": [
                  "3",
                  "7",
                  "12",
                  "25"
                ],
                "c": 2,
                "e": "Il y a environ 12 grandes plaques (Pacifique, Eurasiatique, Africaine, Nord-Américaine, Sud-Américaine, Antarctique, Australienne, Nazca, Caraïbes, Philippines, Arabie, Cocos) et plusieurs micro-plaques."
              },
              {
                "q": "Que se passe-t-il à une frontière convergente ?",
                "opts": [
                  "Les plaques s'écartent",
                  "Une plaque plonge sous l'autre (subduction)",
                  "Les plaques glissent latéralement",
                  "Rien — les frontières sont fixes"
                ],
                "c": 1,
                "e": "À une zone de subduction, la plaque océanique (plus dense) plonge sous la plaque continentale, créant des volcans et des séismes."
              },
              {
                "q": "La dérive des continents se fait à quelle vitesse ?",
                "opts": [
                  "1 m/jour",
                  "1 cm–20 cm par an",
                  "1 km par an",
                  "10 m par siècle"
                ],
                "c": 1,
                "e": "Les plaques se déplacent de 1 à 20 cm/an — comparable à la vitesse de croissance de vos ongles. En 50 Ma, l'Atlantique s'est élargi de ~1 000 km."
              }
            ]
          },
          {
            "title": "Les séismes : mesurer et localiser les secousses",
            "content": "Un séisme libère brutalement l'énergie accumulée par les frottements entre deux blocs rocheux le long d'une <strong>faille</strong>. Le point de départ de la rupture, en profondeur, est l'<strong>hypocentre</strong> (ou foyer) ; sa projection à la verticale à la surface est l'<strong>épicentre</strong>. Les sismographes enregistrent deux grandes familles d'ondes : les <strong>ondes P</strong> (compression, les plus rapides, traversent solides et liquides) et les <strong>ondes S</strong> (cisaillement, plus lentes, bloquées par les liquides). La <strong>magnitude</strong> mesure l'énergie libérée à la source ; l'<strong>intensité</strong> décrit les dégâts ressentis en un lieu donné — deux échelles complémentaires mais bien distinctes.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#f2ece0\"/>\n<line x1=\"10\" y1=\"55\" x2=\"290\" y2=\"55\" stroke=\"#5c3d1e\" stroke-width=\"2\"/>\n<text x=\"14\" y=\"46\" fill=\"#5c3d1e\" font-size=\"9\" font-family=\"sans-serif\">Surface</text>\n<circle cx=\"150\" cy=\"55\" r=\"5\" fill=\"#8b1a1a\"/>\n<text x=\"158\" y=\"50\" fill=\"#8b1a1a\" font-size=\"9\" font-family=\"sans-serif\" font-weight=\"bold\">Épicentre</text>\n<line x1=\"95\" y1=\"65\" x2=\"185\" y2=\"150\" stroke=\"#8b4513\" stroke-width=\"3\"/>\n<text x=\"55\" y=\"160\" fill=\"#5c3d1e\" font-size=\"8\" font-family=\"sans-serif\">Faille</text>\n<circle cx=\"168\" cy=\"128\" r=\"6\" fill=\"#2c6e8a\"/>\n<text x=\"178\" y=\"132\" fill=\"#2c6e8a\" font-size=\"9\" font-family=\"sans-serif\" font-weight=\"bold\">Hypocentre</text>\n<line x1=\"150\" y1=\"55\" x2=\"168\" y2=\"128\" stroke=\"#b8933a\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/>\n<path d=\"M168,128 Q159,105 150,90 Q141,75 150,55\" fill=\"none\" stroke=\"#d4ab52\" stroke-width=\"1.5\"/>\n<text x=\"100\" y=\"90\" fill=\"#8b6914\" font-size=\"8\" font-family=\"sans-serif\">Ondes P et S</text>\n</svg>",
            "quiz": [
              {
                "q": "Quelle est la différence entre l'hypocentre et l'épicentre d'un séisme ?",
                "opts": [
                  "L'hypocentre est en profondeur, l'épicentre est sa projection en surface",
                  "L'épicentre est en profondeur, l'hypocentre est en surface",
                  "Ce sont deux noms différents pour le même point",
                  "L'hypocentre mesure la magnitude, l'épicentre mesure l'intensité"
                ],
                "c": 0,
                "e": "L'hypocentre (ou foyer) est le point de rupture en profondeur sur la faille ; l'épicentre est le point de la surface terrestre situé à la verticale de l'hypocentre."
              },
              {
                "q": "Quelle onde sismique ne peut pas se propager dans le noyau externe liquide ?",
                "opts": [
                  "L'onde P",
                  "L'onde S",
                  "Les ondes P et S",
                  "Aucune des deux, elles se propagent toutes les deux"
                ],
                "c": 1,
                "e": "Les ondes S (cisaillement) ne se propagent pas dans les liquides, contrairement aux ondes P (compression) — c'est un argument clé ayant permis de démontrer que le noyau externe est liquide."
              },
              {
                "q": "Que mesure la magnitude d'un séisme, par opposition à son intensité ?",
                "opts": [
                  "L'énergie libérée à la source, alors que l'intensité décrit les dégâts ressentis localement",
                  "Les dégâts ressentis localement, alors que l'intensité mesure l'énergie à la source",
                  "La même chose : ce sont des synonymes",
                  "Uniquement la profondeur du foyer"
                ],
                "c": 0,
                "e": "La magnitude est une valeur unique par séisme liée à l'énergie libérée, tandis que l'intensité varie selon le lieu d'observation et décroît en général avec la distance à l'épicentre."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermédiaire",
        "icon": "🟡",
        "sections": [
          {
            "title": "Le volcanisme : magmas, viscosité et types d'éruptions",
            "content": "Le style d'une éruption volcanique dépend avant tout de la <strong>viscosité du magma</strong>, elle-même contrôlée par sa teneur en silice (SiO₂) et sa teneur en gaz dissous (H₂O, CO₂, SO₂). Les magmas <strong>basaltiques</strong> (45–52 % SiO₂) sont fluides et laissent les gaz s'échapper progressivement : ils donnent des éruptions <strong>effusives</strong>, en coulées régulières, typiques des volcans boucliers comme le Kilauea ou les volcans islandais. Les magmas <strong>andésitiques à rhyolitiques</strong> (>60 % SiO₂) sont visqueux : les gaz dissous ne peuvent s'échapper facilement pendant la remontée, la pression interne augmente jusqu'à une fragmentation brutale du magma en cendres et ponces — c'est l'éruption <strong>explosive</strong> de type plinien, caractéristique des stratovolcans des zones de subduction (Pinatubo 1991, Krakatoa 1883). L'intensité de ces éruptions est quantifiée par l'<strong>indice d'explosivité volcanique (VEI)</strong>, une échelle logarithmique de 0 à 8 fondée principalement sur le volume de matériaux émis : chaque degré représente environ un facteur 10 en volume. Le Pinatubo (1991) atteint un VEI 6 (~10 km³ de matériel émis), tandis que les plus grandes éruptions connues, dites supervolcaniques (Toba, il y a environ 74 000 ans), atteignent un VEI 8 (>1 000 km³).",
            "quiz": [
              {
                "q": "Pourquoi un magma rhyolitique donne-t-il plutôt des éruptions explosives qu'un magma basaltique ?",
                "opts": [
                  "Parce qu'il remonte plus lentement, ce qui le refroidit avant l'éruption",
                  "Parce qu'il ne contient aucun gaz dissous",
                  "Parce qu'il est toujours plus chaud que le magma basaltique",
                  "Parce qu'il est plus riche en silice, donc plus visqueux, ce qui piège les gaz dissous et favorise leur accumulation sous pression"
                ],
                "c": 3,
                "e": "La teneur élevée en silice augmente fortement la viscosité du magma rhyolitique ; les gaz dissous (H₂O, CO₂, SO₂) ne peuvent s'échapper facilement lors de la remontée, la pression interne s'accumule jusqu'à une fragmentation brutale — d'où le caractère explosif de l'éruption, contrairement au magma basaltique, fluide, qui laisse les gaz s'échapper progressivement."
              },
              {
                "q": "L'indice d'explosivité volcanique (VEI) est une échelle logarithmique. Que signifie concrètement le passage d'un VEI 5 à un VEI 6 ?",
                "opts": [
                  "Le nombre de victimes est multiplié par 6",
                  "Le volume de matériaux émis est environ multiplié par 10",
                  "Le volume de matériaux émis double seulement",
                  "La température du magma augmente de 100°C"
                ],
                "c": 1,
                "e": "Comme pour l'échelle de magnitude sismique, chaque incrément du VEI correspond approximativement à une multiplication par 10 du volume de matériaux émis : un VEI 6, comme le Pinatubo en 1991, correspond à environ 10 km³ de matériel, contre environ 1 km³ pour un VEI 5."
              },
              {
                "q": "Quel type de volcan correspond typiquement à une éruption effusive de magma basaltique fluide ?",
                "opts": [
                  "Le volcan bouclier, comme le Kilauea à Hawaï",
                  "Le supervolcan de type caldeira géante uniquement",
                  "Le maar phréatomagmatique uniquement",
                  "Le stratovolcan explosif en zone de subduction"
                ],
                "c": 0,
                "e": "Un magma basaltique fluide et pauvre en gaz piégés s'écoule en coulées relativement régulières, construisant un édifice à pente douce : le volcan bouclier, dont le Kilauea à Hawaï est l'exemple emblématique — à l'opposé des stratovolcans explosifs formés de magmas visqueux en zone de subduction."
              }
            ]
          },
          {
            "title": "Le champ magnétique terrestre et le paléomagnétisme",
            "content": "Le champ magnétique terrestre est généré par la <strong>géodynamo</strong> : les mouvements de convection du fer liquide dans le noyau externe, couplés à la rotation terrestre, entretiennent un champ globalement dipolaire. Ce champ n'est pas figé : il s'inverse de façon irrégulière au cours du temps géologique, alternant entre polarité <strong>normale</strong> (comme aujourd'hui) et polarité <strong>inverse</strong>, avec des chrons durant de quelques dizaines de milliers à plusieurs millions d'années. Lorsqu'un magma basaltique se refroidit au niveau d'une dorsale océanique, les minéraux ferromagnésiens qu'il contient (magnétite) s'orientent selon le champ ambiant et l'enregistrent — c'est le <strong>paléomagnétisme</strong>. Le résultat est un jeu de <strong>bandes magnétiques symétriques</strong> de part et d'autre de l'axe de la dorsale, alternant polarité normale et inverse comme un code-barres : cette découverte, formalisée par l'hypothèse de <strong>Vine, Matthews et Morley (1963)</strong>, a fourni la preuve décisive de l'expansion océanique et donc de la tectonique des plaques. La largeur de chaque bande, combinée à la durée connue du chron correspondant, permet même de calculer la <strong>vitesse d'expansion</strong> de la dorsale.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:340px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#f5f0e6\"/><rect x=\"0\" y=\"110\" width=\"400\" height=\"70\" fill=\"#dfe6e9\"/><g><rect x=\"200\" y=\"110\" width=\"12\" height=\"70\" fill=\"#2c6e8a\"/><rect x=\"188\" y=\"110\" width=\"12\" height=\"70\" fill=\"#2c6e8a\"/><rect x=\"212\" y=\"110\" width=\"20\" height=\"70\" fill=\"#e8ddc4\"/><rect x=\"156\" y=\"110\" width=\"20\" height=\"70\" fill=\"#e8ddc4\"/><rect x=\"232\" y=\"110\" width=\"16\" height=\"70\" fill=\"#2c6e8a\"/><rect x=\"140\" y=\"110\" width=\"16\" height=\"70\" fill=\"#2c6e8a\"/><rect x=\"248\" y=\"110\" width=\"28\" height=\"70\" fill=\"#e8ddc4\"/><rect x=\"112\" y=\"110\" width=\"28\" height=\"70\" fill=\"#e8ddc4\"/><rect x=\"276\" y=\"110\" width=\"18\" height=\"70\" fill=\"#2c6e8a\"/><rect x=\"94\" y=\"110\" width=\"18\" height=\"70\" fill=\"#2c6e8a\"/><rect x=\"294\" y=\"110\" width=\"34\" height=\"70\" fill=\"#e8ddc4\"/><rect x=\"60\" y=\"110\" width=\"34\" height=\"70\" fill=\"#e8ddc4\"/><rect x=\"328\" y=\"110\" width=\"20\" height=\"70\" fill=\"#2c6e8a\"/><rect x=\"40\" y=\"110\" width=\"20\" height=\"70\" fill=\"#2c6e8a\"/><rect x=\"348\" y=\"110\" width=\"52\" height=\"70\" fill=\"#e8ddc4\"/><rect x=\"0\" y=\"110\" width=\"40\" height=\"70\" fill=\"#e8ddc4\"/></g><path d=\"M190,110 L200,90 L210,110 Z\" fill=\"#b23a2e\"/><text x=\"200\" y=\"80\" font-size=\"10\" fill=\"#5c4a2a\" font-family=\"sans-serif\" text-anchor=\"middle\">Axe de la dorsale</text><rect x=\"30\" y=\"205\" width=\"12\" height=\"12\" fill=\"#2c6e8a\"/><text x=\"48\" y=\"215\" font-size=\"10\" fill=\"#333\" font-family=\"sans-serif\">Polarité normale</text><rect x=\"200\" y=\"205\" width=\"12\" height=\"12\" fill=\"#e8ddc4\" stroke=\"#8b6a3a\" stroke-width=\"0.5\"/><text x=\"218\" y=\"215\" font-size=\"10\" fill=\"#333\" font-family=\"sans-serif\">Polarité inverse</text><text x=\"200\" y=\"235\" font-size=\"10\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">Bandes magnétiques symétriques du plancher océanique</text></svg>",
            "quiz": [
              {
                "q": "Qu'est-ce qui génère le champ magnétique terrestre ?",
                "opts": [
                  "Le rayonnement solaire absorbé par l'atmosphère",
                  "La convection du fer liquide dans le noyau externe, couplée à la rotation de la Terre (géodynamo)",
                  "Le frottement de la croûte océanique sur le manteau",
                  "La fusion du manteau supérieur sous les dorsales"
                ],
                "c": 1,
                "e": "Le champ magnétique terrestre résulte de la géodynamo : les courants de convection dans le fer liquide du noyau externe, combinés à l'effet de la rotation terrestre, génèrent et entretiennent un champ globalement dipolaire."
              },
              {
                "q": "Comment les bandes magnétiques symétriques observées de part et d'autre d'une dorsale océanique ont-elles constitué une preuve décisive de la tectonique des plaques ?",
                "opts": [
                  "Elles montrent que le plancher océanique s'est formé progressivement à l'axe de la dorsale, en enregistrant les inversions successives du champ magnétique au fur et à mesure de son expansion",
                  "Elles montrent que le noyau terrestre est entièrement solide",
                  "Elles prouvent que le champ magnétique terrestre n'a jamais changé de polarité",
                  "Elles indiquent que les continents sont fixes et ne se déplacent pas"
                ],
                "c": 0,
                "e": "L'hypothèse de Vine, Matthews et Morley explique la symétrie des bandes par un enregistrement progressif des inversions du champ magnétique dans la nouvelle croûte océanique créée à l'axe de la dorsale : plus une bande est éloignée de l'axe, plus elle est ancienne, ce qui démontre directement l'expansion océanique continue."
              },
              {
                "q": "Que permet de calculer la largeur d'une bande magnétique océanique, combinée à la durée connue du chron correspondant ?",
                "opts": [
                  "La composition chimique exacte du basalte",
                  "La température exacte du magma au moment du refroidissement",
                  "La profondeur du foyer sismique le plus proche",
                  "La vitesse d'expansion de la dorsale océanique"
                ],
                "c": 3,
                "e": "En divisant la largeur d'une bande magnétique (distance) par la durée du chron de polarité correspondant (temps), on obtient directement la vitesse d'expansion de la dorsale océanique à cet endroit, un principe utilisé pour reconstruire l'histoire de l'ouverture des bassins océaniques."
              }
            ]
          },
          {
            "title": "Les frontières divergentes : dorsales océaniques et rifting continental",
            "content": "Aux <strong>frontières divergentes</strong>, deux plaques s'écartent et le manteau remonte pour combler l'espace créé, fondant partiellement par décompression. Sur le plancher océanique, ce processus forme les <strong>dorsales médio-océaniques</strong>, chaîne de montagnes sous-marines longue de plus de 60 000 km où naît une nouvelle croûte océanique basaltique. Sur un continent, l'amincissement de la lithosphère crée un <strong>rift continental</strong> (comme le Grand Rift est-africain) : la croûte s'étire, s'effondre en blocs le long de failles normales, et si l'extension se poursuit, un océan peut finir par s'ouvrir — c'est ainsi que naissent les océans, dans un cycle qui peut prendre des dizaines de millions d'années.",
            "quiz": [
              {
                "q": "Que se passe-t-il au niveau d'une dorsale médio-océanique ?",
                "opts": [
                  "De la nouvelle croûte océanique basaltique se forme par remontée et fusion du manteau",
                  "De la croûte océanique est détruite par subduction",
                  "Deux continents entrent en collision",
                  "Un point chaud perce la lithosphère"
                ],
                "c": 0,
                "e": "Aux dorsales, les plaques divergent, le manteau remonte et fond partiellement par décompression, produisant du magma basaltique qui crée en continu une nouvelle croûte océanique."
              },
              {
                "q": "Le Grand Rift est-africain est un exemple de :",
                "opts": [
                  "Subduction océanique",
                  "Rifting continental",
                  "Faille transformante",
                  "Point chaud intraplaque"
                ],
                "c": 1,
                "e": "Le Grand Rift est-africain illustre l'amincissement et l'étirement d'une lithosphère continentale, stade précoce qui peut, à terme, conduire à l'ouverture d'un nouvel océan."
              },
              {
                "q": "Quel type de faille borde typiquement les blocs effondrés d'un rift continental ?",
                "opts": [
                  "Faille inverse",
                  "Faille normale",
                  "Faille transformante décrochante",
                  "Chevauchement"
                ],
                "c": 1,
                "e": "L'extension crustale d'un rift s'accommode par des failles normales, qui abaissent des blocs (grabens) entre des zones restées plus hautes (horsts)."
              }
            ]
          }
        ]
      },
      {
        "level": "Avancé",
        "icon": "🔴",
        "sections": [
          {
            "title": "Tomographie sismique et discontinuités du manteau",
            "content": "La <strong>tomographie sismique</strong> reconstruit la structure tridimensionnelle de l'intérieur de la Terre à partir des temps de trajet et des résidus des ondes sismiques enregistrées par un réseau mondial de stations : une onde traversant une région plus chaude (donc moins rigide) ralentit légèrement, une onde traversant une région plus froide accélère. L'inversion statistique de milliers de trajets permet de cartographier ces anomalies de vitesse en profondeur. Le manteau est structuré par plusieurs <strong>discontinuités minéralogiques</strong> majeures, dues à des transitions de phase et non à des changements de composition chimique : à <strong>410 km</strong>, l'olivine se transforme en wadsleyite ; à <strong>660 km</strong>, la ringwoodite se dissocie en pérovskite silicatée (bridgmanite) et ferropériclase, marquant la limite entre manteau supérieur et manteau inférieur. Près de la base du manteau (~2 700–2 900 km), la <strong>couche D''</strong> est marquée par la transition post-pérovskite et abrite les <strong>LLSVP</strong> (Large Low Shear Velocity Provinces), deux vastes structures chaudes sous l'Afrique et le Pacifique identifiées par une forte baisse de vitesse des ondes de cisaillement, probablement à l'origine de nombreux panaches mantelliques.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:340px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#f5f0e6\"/><rect x=\"90\" y=\"15\" width=\"220\" height=\"10\" fill=\"#8b6a3a\"/><rect x=\"90\" y=\"25\" width=\"220\" height=\"55\" fill=\"#c9a35a\"/><rect x=\"90\" y=\"80\" width=\"220\" height=\"35\" fill=\"#d9b878\"/><rect x=\"90\" y=\"115\" width=\"220\" height=\"75\" fill=\"#a86b4a\"/><rect x=\"90\" y=\"190\" width=\"220\" height=\"18\" fill=\"#5c3a2a\"/><circle cx=\"200\" cy=\"228\" r=\"20\" fill=\"#b23a2e\"/><line x1=\"90\" y1=\"15\" x2=\"90\" y2=\"230\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"86\" y=\"20\" font-size=\"9\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"end\">0</text><text x=\"86\" y=\"82\" font-size=\"9\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"end\">410 km</text><text x=\"86\" y=\"117\" font-size=\"9\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"end\">660 km</text><text x=\"86\" y=\"192\" font-size=\"9\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"end\">2700 km</text><text x=\"86\" y=\"210\" font-size=\"9\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"end\">2900 km</text><text x=\"200\" y=\"48\" font-size=\"10\" fill=\"#4a3a1a\" font-family=\"sans-serif\" text-anchor=\"middle\">Manteau supérieur</text><text x=\"200\" y=\"99\" font-size=\"9\" fill=\"#4a3a1a\" font-family=\"sans-serif\" text-anchor=\"middle\">Zone de transition</text><text x=\"200\" y=\"155\" font-size=\"10\" fill=\"white\" font-family=\"sans-serif\" text-anchor=\"middle\">Manteau inférieur</text><text x=\"200\" y=\"200\" font-size=\"8\" fill=\"white\" font-family=\"sans-serif\" text-anchor=\"middle\">D'' (LLSVP)</text><text x=\"200\" y=\"232\" font-size=\"9\" fill=\"white\" font-family=\"sans-serif\" text-anchor=\"middle\">Noyau</text></svg>",
            "quiz": [
              {
                "q": "Sur quel principe physique repose la tomographie sismique pour cartographier les anomalies de température dans le manteau ?",
                "opts": [
                  "Les ondes sismiques ne peuvent traverser que les régions froides du manteau",
                  "Seules les ondes de compression P sont sensibles à la température, jamais les ondes S",
                  "La vitesse des ondes sismiques est indépendante de la température des roches traversées",
                  "Une onde sismique traversant une région plus chaude (donc moins rigide) se propage légèrement plus lentement qu'une onde traversant une région plus froide"
                ],
                "c": 3,
                "e": "Une région plus chaude est généralement moins rigide, ce qui ralentit légèrement la propagation des ondes sismiques qui la traversent ; l'inversion statistique de nombreux résidus de temps de trajet, enregistrés par un réseau mondial de stations, permet de cartographier ces anomalies de vitesse et donc de température en profondeur."
              },
              {
                "q": "Que représente la discontinuité sismique à 660 km de profondeur ?",
                "opts": [
                  "La dissociation de la ringwoodite en pérovskite silicatée et ferropériclase, marquant la limite entre manteau supérieur et manteau inférieur",
                  "Un changement de composition chimique majeur entre deux réservoirs distincts",
                  "La transformation du fer liquide en fer solide dans le noyau",
                  "La limite entre la croûte continentale et la croûte océanique"
                ],
                "c": 0,
                "e": "À 660 km, une transition de phase minéralogique (et non un changement de composition chimique) transforme la ringwoodite en un assemblage de pérovskite silicatée (bridgmanite) et de ferropériclase : cette discontinuité marque conventionnellement la limite entre le manteau supérieur et le manteau inférieur."
              },
              {
                "q": "Que sont les LLSVP (Large Low Shear Velocity Provinces) identifiées près de la base du manteau ?",
                "opts": [
                  "Des restes de croûte océanique jamais subduits depuis la formation de la Terre",
                  "Des zones où le manteau est totalement dépourvu de convection",
                  "Deux vastes structures chaudes, sous l'Afrique et le Pacifique, caractérisées par une forte baisse de vitesse des ondes de cisaillement",
                  "Des poches de fer liquide isolées dans le manteau inférieur"
                ],
                "c": 2,
                "e": "Les LLSVP sont deux vastes provinces situées près de la base du manteau, sous l'Afrique et sous le Pacifique, où les ondes de cisaillement se propagent nettement plus lentement : elles correspondent probablement à des matériaux chauds et/ou chimiquement distincts, et seraient à l'origine de nombreux panaches mantelliques remontant vers la surface."
              }
            ]
          },
          {
            "title": "La subduction : dynamique des slabs et volcanisme d'arc",
            "content": "La subduction est le principal moteur de la tectonique des plaques : la <strong>force de traction du panneau plongeant (slab pull)</strong>, liée à la densité négative de la lithosphère océanique froide et âgée par rapport au manteau environnant, dépasse largement les forces de poussée aux dorsales. La géométrie du plan de subduction est révélée par le <strong>plan de Wadati-Benioff</strong>, un alignement de foyers sismiques s'enfonçant en profondeur (jusqu'à ~700 km) le long du panneau plongeant. L'angle de plongement dépend de l'âge et donc de la densité de la lithosphère subduite : une plaque âgée et froide plonge abruptement, tandis qu'une plaque jeune plonge de façon plus plate ; ce plongement peut aussi évoluer par <strong>retrait du panneau (slab rollback)</strong>, qui ouvre des bassins d'arrière-arc en extension. Lors de sa descente, le panneau subduit se déshydrate progressivement (déstabilisation des minéraux hydratés comme la serpentine ou les amphiboles de la croûte océanique altérée) : l'eau libérée migre dans le <strong>coin mantellique</strong> sus-jacent et abaisse son point de fusion, déclenchant une <strong>fusion partielle par flux (flux melting)</strong> même sans augmentation de température. Ce magma, généralement andésitique, alimente les volcans d'arc qui dessinent la Ceinture de Feu du Pacifique.",
            "quiz": [
              {
                "q": "Quelle force est considérée comme le principal moteur de la tectonique des plaques ?",
                "opts": [
                  "La rotation de la Terre autour de son axe",
                  "L'attraction gravitationnelle de la Lune sur les plaques tectoniques",
                  "La poussée à l'axe des dorsales océaniques (ridge push), qui domine largement toutes les autres forces",
                  "La traction du panneau plongeant (slab pull), due à la densité négative de la lithosphère océanique froide par rapport au manteau"
                ],
                "c": 3,
                "e": "La lithosphère océanique, en refroidissant avec l'âge, devient plus dense que le manteau sous-jacent ; cette flottabilité négative crée une force de traction (slab pull) qui dépasse largement la poussée aux dorsales et constitue le principal moteur de la tectonique des plaques."
              },
              {
                "q": "Qu'est-ce que le plan de Wadati-Benioff ?",
                "opts": [
                  "Un alignement de foyers sismiques s'enfonçant en profondeur le long du panneau lithosphérique en subduction",
                  "Une couche de fusion partielle continue sous les dorsales",
                  "Le plan de faille d'une dorsale océanique en extension",
                  "La limite entre le manteau supérieur et le manteau inférieur à 660 km"
                ],
                "c": 0,
                "e": "Le plan de Wadati-Benioff est défini par l'alignement des foyers sismiques, de la surface jusqu'à plusieurs centaines de kilomètres de profondeur, qui matérialise la trajectoire du panneau lithosphérique subduit dans le manteau."
              },
              {
                "q": "Comment la déshydratation du panneau subduit déclenche-t-elle le volcanisme d'arc, sans nécessiter d'augmentation de température ?",
                "opts": [
                  "Le panneau subduit fond directement pour former le magma qui alimente les volcans d'arc",
                  "L'eau libérée réagit chimiquement pour transformer le magma en granite pur",
                  "La déshydratation refroidit le manteau et bloque toute fusion",
                  "L'eau libérée par les minéraux hydratés du panneau abaisse le point de fusion du coin mantellique sus-jacent, provoquant une fusion partielle par flux (flux melting)"
                ],
                "c": 3,
                "e": "L'ajout d'eau à une roche abaisse son point de fusion : lorsque le panneau subduit libère l'eau contenue dans ses minéraux hydratés, celle-ci migre dans le coin mantellique sus-jacent et y déclenche une fusion partielle (flux melting) à une température inférieure à celle du manteau anhydre, générant le magma andésitique des volcans d'arc."
              }
            ]
          },
          {
            "title": "Les grands cycles orogéniques : de la collision à l'érosion",
            "content": "Une <strong>orogenèse</strong> (formation de chaîne de montagnes) résulte le plus souvent de la fermeture d'un océan puis de la collision de deux masses continentales, comme dans l'Himalaya (collision Inde-Asie) ou les Alpes. La croûte, trop légère pour subducter, s'épaissit par empilement de nappes de charriage, se plisse et se métamorphise en profondeur. Ce raccourcissement crustal élève des reliefs qui sont ensuite attaqués par l'<strong>érosion</strong> : le cycle orogénique complet — collision, épaississement, exhumation par érosion et rebond isostatique — s'étend sur des dizaines à une centaine de millions d'années. Le <strong>rebond isostatique</strong> illustre l'équilibre de la lithosphère qui \"flotte\" sur l'asthénosphère : en s'allégeant par érosion, une chaîne remonte partiellement, comme un iceberg qui émerge davantage lorsqu'on le déleste.",
            "quiz": [
              {
                "q": "Pourquoi la croûte continentale ne subducte-t-elle généralement pas lors d'une collision ?",
                "opts": [
                  "Elle est trop dense par rapport au manteau",
                  "Elle est trop légère (moins dense) par rapport au manteau sous-jacent",
                  "Elle est toujours plus froide que la croûte océanique",
                  "Elle ne contient pas de silice"
                ],
                "c": 1,
                "e": "La croûte continentale, riche en éléments légers (silice, aluminium), est moins dense que le manteau : elle résiste à la subduction et s'épaissit plutôt en s'empilant lors d'une collision."
              },
              {
                "q": "Qu'est-ce que le rebond isostatique dans le contexte d'une chaîne de montagnes érodée ?",
                "opts": [
                  "Le soulèvement provoqué par une remontée du magma",
                  "La remontée partielle de la croûte allégée par l'érosion, en réponse à l'équilibre isostatique",
                  "L'effondrement de la chaîne sous son propre poids",
                  "Un type de séisme profond"
                ],
                "c": 1,
                "e": "Comme la lithosphère flotte en équilibre isostatique sur l'asthénosphère, retirer de la masse par érosion en surface entraîne une remontée compensatoire de la croûte, ralentissant l'aplanissement complet du relief."
              },
              {
                "q": "L'Himalaya résulte de la collision entre :",
                "opts": [
                  "L'Afrique et l'Europe",
                  "L'Inde et l'Asie",
                  "L'Amérique du Nord et l'Eurasie",
                  "L'Australie et l'Antarctique"
                ],
                "c": 1,
                "e": "L'Himalaya s'est formé par la collision continentale entre la plaque indienne et la plaque eurasiatique, initiée il y a environ 50 millions d'années et toujours active aujourd'hui."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "roches-mineraux",
    "icon": "🪨",
    "color": "#5c3d1e",
    "title": "Les roches et minéraux",
    "desc": "Cycle des roches, identification, classification QAPF et Dunham",
    "modules": [
      {
        "level": "Débutant",
        "icon": "🟢",
        "sections": [
          {
            "title": "Les 3 grandes familles de roches",
            "content": "Toutes les roches appartiennent à l'une de ces 3 familles. Les <strong>roches magmatiques</strong> (ignées) se forment par refroidissement du magma — plutoniques en profondeur (granite, gabbro) ou volcaniques en surface (basalte, rhyolite). Les <strong>roches sédimentaires</strong> résultent de l'accumulation de sédiments (grès, calcaire, argile, charbon). Les <strong>roches métamorphiques</strong> sont d'anciennes roches transformées par la chaleur et la pression (schiste, gneiss, marbre). Ces familles se transforment les unes en les autres : c'est le <strong>cycle des roches</strong>.",
            "svg": "<svg viewBox=\"0 0 320 220\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\">\n<rect width=\"320\" height=\"220\" fill=\"#f5f0e8\" rx=\"8\"/>\n<rect x=\"110\" y=\"10\" width=\"100\" height=\"36\" rx=\"6\" fill=\"#c0392b\"/>\n<text x=\"160\" y=\"32\" fill=\"white\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">Magmatiques</text>\n<rect x=\"10\" y=\"165\" width=\"110\" height=\"36\" rx=\"6\" fill=\"#2c6e8a\"/>\n<text x=\"65\" y=\"187\" fill=\"white\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">Sédimentaires</text>\n<rect x=\"200\" y=\"165\" width=\"110\" height=\"36\" rx=\"6\" fill=\"#4a7c59\"/>\n<text x=\"255\" y=\"187\" fill=\"white\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">Métamorphiques</text>\n<path d=\"M110 46 Q60 80 65 165\" stroke=\"#2c6e8a\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"5,3\" marker-end=\"url(#a4)\"/>\n<path d=\"M210 46 Q260 80 255 165\" stroke=\"#4a7c59\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"5,3\" marker-end=\"url(#a5)\"/>\n<path d=\"M120 165 Q160 120 200 165\" stroke=\"#b87020\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"5,3\" marker-end=\"url(#a6)\"/>\n<text x=\"45\" y=\"115\" fill=\"#2c6e8a\" font-size=\"8\" font-family=\"sans-serif\">érosion</text>\n<text x=\"240\" y=\"115\" fill=\"#4a7c59\" font-size=\"8\" font-family=\"sans-serif\">pression/T°</text>\n<text x=\"150\" y=\"152\" fill=\"#b87020\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">fusion partielle</text>\n<defs>\n<marker id=\"a4\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#2c6e8a\"/></marker>\n<marker id=\"a5\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#4a7c59\"/></marker>\n<marker id=\"a6\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#b87020\"/></marker>\n</defs>\n</svg>",
            "quiz": [
              {
                "q": "Le granite est une roche :",
                "opts": [
                  "Sédimentaire marine",
                  "Métamorphique de haute pression",
                  "Magmatique plutonique (refroidissement lent en profondeur)",
                  "Volcanique de surface"
                ],
                "c": 2,
                "e": "Le granite cristallise lentement en profondeur (des millions d'années) — ses grands cristaux visibles à l'œil nu le distinguent des roches volcaniques à texture fine."
              },
              {
                "q": "D'où vient le calcaire ?",
                "opts": [
                  "Du refroidissement du magma",
                  "De l'accumulation de coquilles et tests calcaires d'organismes marins",
                  "Du métamorphisme des granites",
                  "De la solidification de la lave sous l'eau"
                ],
                "c": 1,
                "e": "Le calcaire (CaCO₃) est une roche sédimentaire biochimique issue de l'accumulation de squelettes d'organismes calcaires (coraux, mollusques, foraminifères)."
              },
              {
                "q": "Quel est le cycle des roches ?",
                "opts": [
                  "Le chemin que l'eau fait dans le sol",
                  "La transformation continue des roches d'une famille à l'autre sur des millions d'années",
                  "La classification des roches en 3 couleurs",
                  "La séquence de cristallisation de Bowen"
                ],
                "c": 1,
                "e": "Le cycle des roches est permanent : un granite peut s'éroder en sédiments (grès), être enfoui et métamorphosé (gneiss), puis fondre et regénérer un magma."
              }
            ]
          },
          {
            "title": "Identifier les minéraux : critères physiques",
            "content": "Un <strong>minéral</strong> est un solide cristallin naturel de composition chimique définie. On en connaît plus de 5 000, mais une quinzaine dominent les roches de la croûte. L identification repose sur des critères physiques mesurables sur le terrain ou en labo. <br><br><strong>Dureté (échelle de Mohs 1–10) :</strong> L ongle raye jusqu à 2,5 ; le verre jusqu à 5,5 ; le quartz (7) raye la plupart des minéraux courants ; le corindon (9) raye tout sauf le diamant (10). <strong>Clivage :</strong> plans préférentiels de cassure liés à la structure cristalline. La calcite casse selon 3 plans à 75°, le mica selon 1 plan parfait, la hornblende selon 2 plans à 120°. <strong>Éclat :</strong> métallique (sulfures, oxydes métalliques), vitreux (quartz, feldspath), nacré (micas), résineux (soufre), soyeux (gypse fibreux). <strong>Trait :</strong> couleur de la poudre sur une plaquette de porcelaine. Plus fiable que la couleur apparente : l hématite a un trait rouge-brun même si la roche est grise.<br><br>Les <strong>silicates</strong> (95% de la croûte) sont classés par leur structure SiO₄ : isolée (nésosilicates : olivine, grenat), en chaîne simple (inosilicates : pyroxènes), en double chaîne (amphiboles), en feuillets (phyllosilicates : micas, argiles), en réseau 3D (tectosilicates : feldspaths, quartz).",
            "svg": "<svg viewBox=\"0 0 320 210\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\">\n<rect width=\"320\" height=\"210\" fill=\"#f2ece0\"/>\n<text x=\"160\" y=\"16\" fill=\"#1e1a14\" font-size=\"10\" text-anchor=\"middle\" font-family=\"serif\" font-weight=\"bold\">Échelle de Mohs</text>\n<rect x=\"8\" y=\"22\" width=\"27\" height=\"168\" fill=\"#4a7c59\" rx=\"2\"/><text x=\"21\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">1 Talc</text>\n<rect x=\"39\" y=\"52\" width=\"27\" height=\"138\" fill=\"#5c9e6a\" rx=\"2\"/><text x=\"52\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">2 Gypse</text>\n<rect x=\"70\" y=\"72\" width=\"27\" height=\"118\" fill=\"#b87020\" rx=\"2\"/><text x=\"83\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">3 Calcite</text>\n<rect x=\"101\" y=\"90\" width=\"27\" height=\"100\" fill=\"#c08030\" rx=\"2\"/><text x=\"114\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">4 Fluorite</text>\n<rect x=\"132\" y=\"104\" width=\"27\" height=\"86\" fill=\"#2c6e8a\" rx=\"2\"/><text x=\"145\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">5 Apatite</text>\n<rect x=\"163\" y=\"115\" width=\"27\" height=\"75\" fill=\"#3a7e9a\" rx=\"2\"/><text x=\"176\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">6 Orthose</text>\n<rect x=\"194\" y=\"124\" width=\"27\" height=\"66\" fill=\"#7a5c9e\" rx=\"2\"/><text x=\"207\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">7 Quartz</text>\n<rect x=\"225\" y=\"133\" width=\"27\" height=\"57\" fill=\"#8a6cae\" rx=\"2\"/><text x=\"238\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">8 Topaze</text>\n<rect x=\"256\" y=\"143\" width=\"27\" height=\"47\" fill=\"#c0392b\" rx=\"2\"/><text x=\"269\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">9 Corindon</text>\n<line x1=\"160\" y1=\"22\" x2=\"160\" y2=\"190\" stroke=\"#b8933a\" stroke-width=\"0.8\" stroke-dasharray=\"3,2\"/>\n<text x=\"163\" y=\"110\" fill=\"#b8933a\" font-size=\"7.5\" font-family=\"sans-serif\">verre = 5.5</text>\n<text x=\"163\" y=\"120\" fill=\"#888\" font-size=\"7\" font-family=\"sans-serif\">ongle = 2.5</text>\n</svg>",
            "quiz": [
              {
                "q": "Le trait (couleur de la poudre) de l'hématite est toujours :",
                "opts": [
                  "Gris métallique",
                  "Noir",
                  "Rouge-brun",
                  "Blanc"
                ],
                "c": 2,
                "e": "L'hématite (Fe₂O₃) peut apparaître grise ou noire en masse, mais son trait sur plaquette de porcelaine est rouge-brun caractéristique. Le trait est plus fiable que la couleur apparente pour l'identification."
              },
              {
                "q": "Un minéral à clivage parfait en une direction (feuillets) appartient probablement aux :",
                "opts": [
                  "Pyroxènes",
                  "Feldspaths",
                  "Phyllosilicates",
                  "Nésosilicates"
                ],
                "c": 2,
                "e": "Les phyllosilicates (micas, chlorite, argiles) ont une structure en feuillets de tétraèdres SiO₄ qui leur confère un clivage parfait basal — ils se séparent facilement en lamelles minces."
              },
              {
                "q": "Le quartz a une dureté de 7 sur l'échelle de Mohs. Il est donc rayé par :",
                "opts": [
                  "La topaze (8) et le corindon (9)",
                  "L'orthose (6)",
                  "La fluorite (4)",
                  "L'apatite (5)"
                ],
                "c": 0,
                "e": "Un minéral de dureté supérieure raye un minéral de dureté inférieure. La topaze (8) et le corindon (9) rayent le quartz (7). Inversement, le quartz raye le verre (5,5), l'orthose (6), et tous les minéraux de dureté < 7."
              }
            ]
          },
          {
            "title": "Le cycle des roches : de la fusion à la sédimentation",
            "content": "Aucune roche n est permanente — toutes évoluent dans le <strong>cycle des roches</strong>, processus continu sur des dizaines à des centaines de millions d années. <br><br><strong>Magmatisme :</strong> La fusion partielle du manteau (ou de la croûte inférieure) génère un magma. Ce magma peut cristalliser lentement en profondeur → <em>roche plutonique</em> à grands cristaux (granite : quartz + feldspath + mica), ou remonter rapidement en surface → <em>roche volcanique</em> à petits cristaux ou vitreuse (basalte : pyroxène + olivine + plagioclase). <br><br><strong>Altération et sédimentation :</strong> Les roches exposées en surface se fragmentent par altération mécanique (gel-dégel, expansion thermique) et chimique (hydrolyse des feldspaths → argiles + ions). Les particules sont transportées par les cours d eau, le vent ou la glace, et déposées dans des bassins (mers, lacs, deltas). La <em>diagenèse</em> les consolide : compaction + cimentation = roche sédimentaire. <br><br><strong>Métamorphisme :</strong> l enfouissement augmente P et T → recristallisation à l état solide. Chaque assemblage minéral définit un <em>faciès métamorphique</em> : schiste vert (200–400°C), amphibolite (500–650°C), granulite (>700°C), schiste bleu (haute P – subduction). La fusion partielle des roches métamorphiques (anatexie) referme le cycle en régénérant un magma.",
            "svg": "<svg viewBox=\"0 0 300 270\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"270\" fill=\"#f2ece0\"/>\n<rect x=\"95\" y=\"10\" width=\"110\" height=\"30\" rx=\"5\" fill=\"#c0392b\"/>\n<text x=\"150\" y=\"29\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Magmatiques</text>\n<rect x=\"5\" y=\"200\" width=\"105\" height=\"30\" rx=\"5\" fill=\"#2c6e8a\"/>\n<text x=\"57\" y=\"219\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Sédimentaires</text>\n<rect x=\"190\" y=\"200\" width=\"105\" height=\"30\" rx=\"5\" fill=\"#4a7c59\"/>\n<text x=\"242\" y=\"219\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Métamorphiques</text>\n<ellipse cx=\"150\" cy=\"255\" rx=\"40\" ry=\"13\" fill=\"#e05a1a\" opacity=\"0.75\"/>\n<text x=\"150\" y=\"259\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Magma</text>\n<path d=\"M145 40 Q80 120 55 200\" stroke=\"#2c6e8a\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#b1)\"/>\n<path d=\"M57 230 Q65 255 112 255\" stroke=\"#e05a1a\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#b2)\"/>\n<path d=\"M188 255 Q210 255 215 215\" stroke=\"#c0392b\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#b3)\"/>\n<path d=\"M242 200 Q258 130 208 40\" stroke=\"#4a7c59\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#b4)\"/>\n<path d=\"M110 200 Q150 200 190 200\" stroke=\"#999\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"4,3\" marker-end=\"url(#b5)\"/>\n<text x=\"28\" y=\"130\" fill=\"#2c6e8a\" font-size=\"7\" font-family=\"sans-serif\">Érosion +</text>\n<text x=\"28\" y=\"139\" fill=\"#2c6e8a\" font-size=\"7\" font-family=\"sans-serif\">transport</text>\n<text x=\"238\" y=\"130\" fill=\"#4a7c59\" font-size=\"7\" font-family=\"sans-serif\">Enfouiss.</text>\n<text x=\"238\" y=\"139\" fill=\"#4a7c59\" font-size=\"7\" font-family=\"sans-serif\">métamorph.</text>\n<text x=\"90\" y=\"252\" fill=\"#e05a1a\" font-size=\"7\" font-family=\"sans-serif\">Fusion</text>\n<text x=\"155\" y=\"128\" fill=\"#c0392b\" font-size=\"7\" font-family=\"sans-serif\">Cristallis.</text>\n<text x=\"118\" y=\"193\" fill=\"#888\" font-size=\"6.5\" font-family=\"sans-serif\">Enfouissement</text>\n<defs>\n<marker id=\"b1\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#2c6e8a\"/></marker>\n<marker id=\"b2\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#e05a1a\"/></marker>\n<marker id=\"b3\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#c0392b\"/></marker>\n<marker id=\"b4\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#4a7c59\"/></marker>\n<marker id=\"b5\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#999\"/></marker>\n</defs>\n</svg>",
            "quiz": [
              {
                "q": "La diagenèse transforme les sédiments en roche par :",
                "opts": [
                  "Fusion partielle",
                  "Compaction et cimentation",
                  "Métamorphisme",
                  "Déformation tectonique"
                ],
                "c": 1,
                "e": "La diagenèse regroupe la compaction (réduction de porosité par le poids des couches sus-jacentes) et la cimentation (précipitation de calcite, silice ou argile dans les pores). Elle consolide les sédiments meubles en roches sédimentaires."
              },
              {
                "q": "Le faciès schiste bleu (glaucophane) se forme dans quel contexte P-T ?",
                "opts": [
                  "Haute T / basse P (contact magmatique)",
                  "Basse T / haute P (zone de subduction)",
                  "Haute T / haute P (collision profonde)",
                  "Surface continentale"
                ],
                "c": 1,
                "e": "Le faciès schiste bleu est le marqueur des zones de subduction : températures modérées (300–500°C) mais pressions élevées (10–20 kbar = 35–70 km de profondeur). La glaucophane (amphibole bleue) est le minéral index de ce faciès."
              },
              {
                "q": "L'anatexie correspond à :",
                "opts": [
                  "La diagenèse des grès",
                  "La fusion partielle des roches métamorphiques",
                  "La solidification d'une lave",
                  "L'altération chimique des feldspaths"
                ],
                "c": 1,
                "e": "L'anatexie est la fusion partielle d'une roche métamorphique à haute température (>650°C), qui produit des migmatites — roches mixtes avec un leucosome granitique (fondu) et un mélasome résiduel sombre."
              }
            ]
          },
          {
            "title": "La classification des roches magmatiques : texture et composition",
            "content": "Une roche magmatique se classe selon deux critères simples : sa <strong>texture</strong> et sa <strong>composition chimique</strong>. La texture dépend de la vitesse de refroidissement : un magma qui refroidit lentement en profondeur (roche <strong>plutonique</strong>, comme le granite) forme de gros cristaux visibles à l'œil nu ; un magma qui refroidit vite en surface (roche <strong>volcanique</strong>, comme le basalte) forme des cristaux minuscules, voire du verre. La composition va des roches <strong>felsiques</strong> (claires, riches en silice et quartz, comme le granite ou la rhyolite) aux roches <strong>mafiques</strong> (sombres, riches en fer et magnésium, comme le gabbro ou le basalte), avec les roches <strong>intermédiaires</strong> (diorite, andésite) entre les deux.",
            "quiz": [
              {
                "q": "Pourquoi le granite a-t-il de gros cristaux visibles à l'œil nu ?",
                "opts": [
                  "Il a refroidi rapidement en surface",
                  "Il a refroidi lentement en profondeur, laissant le temps aux cristaux de croître",
                  "Il contient beaucoup de verre volcanique",
                  "Il s'est formé par métamorphisme"
                ],
                "c": 1,
                "e": "Le granite est une roche plutonique : son magma a refroidi lentement en profondeur, ce qui a permis à de gros cristaux de se former."
              },
              {
                "q": "Une roche mafique, comme le basalte, est caractérisée par :",
                "opts": [
                  "Une couleur claire et une richesse en silice",
                  "Une couleur sombre et une richesse en fer et magnésium",
                  "L'absence totale de cristaux",
                  "Une origine exclusivement sédimentaire"
                ],
                "c": 1,
                "e": "Les roches mafiques sont sombres et riches en fer (Fe) et magnésium (Mg) — d'où leur nom, contraction de 'MAgnésium' et 'Ferrique'."
              },
              {
                "q": "Quel équivalent volcanique correspond au gabbro (roche plutonique mafique) ?",
                "opts": [
                  "Le granite",
                  "La rhyolite",
                  "Le basalte",
                  "La diorite"
                ],
                "c": 2,
                "e": "Le basalte est l'équivalent volcanique (à grains fins) du gabbro (plutonique, à gros grains) : même composition mafique, texture différente selon la vitesse de refroidissement."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermédiaire",
        "icon": "🟡",
        "sections": [
          {
            "title": "Les roches sédimentaires détritiques : granulométrie et maturité",
            "content": "Les roches sédimentaires <strong>détritiques</strong> (ou clastiques) résultent de l'accumulation de fragments issus de l'érosion de roches préexistantes. Leur classification repose d'abord sur la taille des grains, selon l'<strong>échelle de Wentworth</strong> : blocs (>256 mm), galets (4–256 mm), graviers (2–4 mm), sables (0,0625–2 mm), silts (0,004–0,0625 mm) et argiles (<0,004 mm). Cette granulométrie renseigne directement sur l'énergie du milieu de transport et de dépôt : plus le courant est puissant, plus les particules transportées sont grossières. Deux critères qualifient la <strong>maturité</strong> d'un sédiment détritique. La maturité <strong>texturale</strong> décrit le <strong>tri</strong> (homogénéité de la taille des grains) et l'<strong>émoussé</strong> (arrondi des grains, acquis par abrasion lors d'un transport prolongé) : un sable bien trié et bien arrondi a subi un transport long et énergique (dune éolienne, plage). La maturité <strong>minéralogique</strong> évalue la proportion de quartz, minéral très stable, par rapport aux feldspaths et fragments lithiques, plus fragiles et altérables : un <strong>quartzite arénite</strong> (>95 % quartz) est minéralogiquement très mature, tandis qu'une <strong>arkose</strong> (riche en feldspath, érosion rapide d'un socle granitique proche) ou une <strong>grauwacke</strong> (riche en fragments lithiques et matrice argileuse, dépôt rapide en milieu turbiditique) sont immatures, signe d'une érosion et d'un transport courts.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:340px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#f5f0e6\"/><line x1=\"30\" y1=\"120\" x2=\"380\" y2=\"120\" stroke=\"#333\" stroke-width=\"1\"/><rect x=\"30\" y=\"90\" width=\"35\" height=\"30\" fill=\"#4a3a2a\"/><rect x=\"65\" y=\"90\" width=\"35\" height=\"30\" fill=\"#6b5238\"/><rect x=\"100\" y=\"90\" width=\"45\" height=\"30\" fill=\"#8b6a3a\"/><rect x=\"145\" y=\"90\" width=\"60\" height=\"30\" fill=\"#c9a35a\"/><rect x=\"205\" y=\"90\" width=\"75\" height=\"30\" fill=\"#d9b878\"/><rect x=\"280\" y=\"90\" width=\"100\" height=\"30\" fill=\"#e6cc9a\"/><text x=\"47\" y=\"80\" font-size=\"8.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">Blocs</text><text x=\"82\" y=\"80\" font-size=\"8.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">Galets</text><text x=\"122\" y=\"80\" font-size=\"8.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">Graviers</text><text x=\"175\" y=\"80\" font-size=\"8.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">Sables</text><text x=\"242\" y=\"80\" font-size=\"8.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">Silts</text><text x=\"330\" y=\"80\" font-size=\"8.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">Argiles</text><text x=\"47\" y=\"135\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">&gt;256 mm</text><text x=\"82\" y=\"135\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">4-256 mm</text><text x=\"122\" y=\"135\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">2-4 mm</text><text x=\"175\" y=\"135\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">0,0625-2 mm</text><text x=\"242\" y=\"135\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">0,004-0,0625</text><text x=\"330\" y=\"135\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">&lt;0,004 mm</text><text x=\"200\" y=\"20\" font-size=\"11\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">Échelle granulométrique de Wentworth</text><text x=\"200\" y=\"160\" font-size=\"9.5\" fill=\"#5c4a2a\" font-family=\"sans-serif\" text-anchor=\"middle\">Énergie du milieu de transport croissante →</text></svg>",
            "quiz": [
              {
                "q": "Qu'indique un sable détritique bien trié et bien arrondi quant à son histoire de transport ?",
                "opts": [
                  "Un transport prolongé et énergique, comme en milieu de plage ou de dune éolienne",
                  "Une origine exclusivement volcanique",
                  "Une cimentation par de la calcite uniquement",
                  "Un dépôt immédiat sans aucun transport"
                ],
                "c": 0,
                "e": "Le bon tri (grains de taille homogène) et le bon émoussé (grains arrondis par abrasion) sont acquis progressivement au cours d'un transport long et énergique, typique des environnements de plage ou de dune éolienne où les grains sont sans cesse remaniés."
              },
              {
                "q": "Pourquoi une arkose, riche en feldspath, est-elle considérée comme minéralogiquement immature ?",
                "opts": [
                  "Parce que le feldspath, moins stable chimiquement que le quartz, ne survit en grande quantité que si l'érosion et le transport ont été rapides, près d'un socle granitique",
                  "Parce qu'elle est systématiquement plus ancienne que les quartzites arénites",
                  "Parce qu'elle ne contient jamais de quartz",
                  "Parce qu'elle se forme uniquement par métamorphisme de contact"
                ],
                "c": 0,
                "e": "Le feldspath s'altère chimiquement plus facilement que le quartz ; sa préservation en grande proportion dans une arkose indique une érosion et un transport rapides depuis une source proche (souvent un socle granitique), sans le temps nécessaire à une altération poussée — d'où une maturité minéralogique faible."
              },
              {
                "q": "Selon l'échelle de Wentworth, dans quelle catégorie granulométrique se situe une particule de 0,5 mm ?",
                "opts": [
                  "Sable",
                  "Argile",
                  "Galet",
                  "Silt"
                ],
                "c": 0,
                "e": "L'échelle de Wentworth place les sables entre 0,0625 et 2 mm : une particule de 0,5 mm entre donc dans la catégorie des sables, plus grossière que les silts (0,004–0,0625 mm) et bien plus fine que les galets (4–256 mm)."
              }
            ]
          },
          {
            "title": "Le métamorphisme régional : zones, isogrades et série de Barrow",
            "content": "Dans une pile de roches pélitiques (argileuses) soumises à un métamorphisme régional progressif, comme dans les Highlands écossais étudiés par <strong>George Barrow</strong> au début du XXe siècle, l'intensité croissante de la température et de la pression fait apparaître successivement de nouveaux <strong>minéraux index</strong> : chlorite, puis biotite, grenat, staurotide, et enfin kyanite ou sillimanite aux plus hauts degrés. La ligne cartographique reliant les points où un minéral index apparaît pour la première fois s'appelle un <strong>isograde</strong> ; l'espace compris entre deux isogrades successifs définit une <strong>zone métamorphique</strong> (zone à chlorite, zone à biotite, etc.), permettant de cartographier l'intensité du métamorphisme à l'échelle régionale. Cette séquence, dite <strong>série de Barrow</strong>, correspond à un gradient P/T modéré, typique des zones internes des chaînes de collision. On distingue le <strong>métamorphisme régional</strong>, qui affecte de vastes volumes de croûte lors de l'orogenèse, du <strong>métamorphisme de contact</strong>, localisé et de faible extension (une <strong>auréole</strong> de quelques centaines de mètres à quelques kilomètres) autour d'une intrusion magmatique, où la pression reste faible mais la température peut être très élevée près du contact, produisant typiquement des <strong>cornéennes</strong> (hornfels).",
            "quiz": [
              {
                "q": "Qu'est-ce qu'un isograde en pétrologie métamorphique ?",
                "opts": [
                  "Un type de roche magmatique plutonique",
                  "Une faille normale associée à l'extension crustale",
                  "Une mesure directe de la vitesse de refroidissement d'une roche",
                  "Une ligne cartographique reliant les points où un minéral index apparaît pour la première fois"
                ],
                "c": 3,
                "e": "L'isograde matérialise sur une carte la première apparition d'un minéral index caractéristique d'un certain degré de métamorphisme ; il permet de délimiter des zones métamorphiques d'intensité croissante, comme l'ont fait les travaux pionniers de Barrow dans les Highlands écossais."
              },
              {
                "q": "Quelle séquence de minéraux index caractérise la série de Barrow, du degré métamorphique le plus faible au plus élevé, dans des roches pélitiques ?",
                "opts": [
                  "Calcite, dolomite, gypse, halite",
                  "Quartz, feldspath, olivine, pyroxène",
                  "Chlorite, biotite, grenat, staurotide, kyanite/sillimanite",
                  "Hématite, magnétite, pyrite, chalcopyrite"
                ],
                "c": 2,
                "e": "La série de Barrow décrit l'apparition progressive, avec l'augmentation du degré métamorphique, de la chlorite, puis de la biotite, du grenat, de la staurotide, et enfin de la kyanite ou de la sillimanite aux conditions les plus intenses — une séquence associée à un gradient P/T modéré typique des zones internes d'une chaîne de collision."
              },
              {
                "q": "En quoi le métamorphisme de contact autour d'une intrusion magmatique diffère-t-il typiquement du métamorphisme régional ?",
                "opts": [
                  "Il ne produit jamais de nouveaux minéraux",
                  "Il nécessite obligatoirement une subduction active",
                  "Il affecte systématiquement des milliers de kilomètres carrés de croûte continentale",
                  "Il est localisé dans une auréole de faible extension, avec une pression restant faible mais une température pouvant être très élevée près du contact"
                ],
                "c": 3,
                "e": "Le métamorphisme de contact reste confiné à une auréole de quelques centaines de mètres à quelques kilomètres autour de l'intrusion : la pression y demeure globalement faible, mais la chaleur apportée par le magma peut être très élevée près du contact, produisant des cornéennes (hornfels), à la différence du métamorphisme régional qui affecte de vastes volumes de croûte sous pression et température élevées lors de l'orogenèse."
              }
            ]
          },
          {
            "title": "Les environnements de dépôt sédimentaire : du continent à l'océan",
            "content": "Les sédiments s'accumulent dans des <strong>environnements de dépôt</strong> reconnaissables à leurs caractéristiques propres. En domaine <strong>continental</strong> : les rivières déposent des sédiments grossiers organisés en chenaux, les lacs des sédiments fins souvent laminés, les déserts des sables bien triés en dunes. En domaine <strong>transitionnel</strong> : les deltas mêlent apports fluviatiles et remaniement marin, les lagunes accumulent des sédiments fins et parfois des évaporites. En domaine <strong>marin</strong> : la plateforme continentale reçoit sables et carbonates, tandis que le talus et le bassin profond reçoivent des boues fines et, épisodiquement, des <strong>turbidites</strong> (dépôts de courants de turbidité). Reconnaître un environnement de dépôt, c'est reconstituer un paysage ancien à partir de la roche qui en subsiste.",
            "quiz": [
              {
                "q": "Quel type de dépôt caractérise typiquement le bassin marin profond lors d'un courant de turbidité ?",
                "opts": [
                  "Une dune de sable éolienne",
                  "Une turbidite",
                  "Une évaporite lagunaire",
                  "Un till glaciaire"
                ],
                "c": 1,
                "e": "Les turbidites sont des dépôts caractéristiques des environnements marins profonds, formés par des courants de turbidité qui transportent des sédiments depuis le talus continental vers le bassin."
              },
              {
                "q": "Qu'est-ce qui distingue un environnement de dépôt deltaïque ?",
                "opts": [
                  "Un mélange d'apports fluviatiles et de remaniement marin en bordure de côte",
                  "Un dépôt exclusivement d'origine éolienne",
                  "Un dépôt qui se forme uniquement en très grande profondeur océanique",
                  "L'absence totale de sédiments fins"
                ],
                "c": 0,
                "e": "Un delta se forme là où un fleuve débouche dans une mer ou un lac : les apports fluviatiles rencontrent et sont remaniés par les processus marins (vagues, marées, courants)."
              },
              {
                "q": "Les évaporites se forment préférentiellement dans quel type d'environnement ?",
                "opts": [
                  "Un torrent de montagne à forte pente",
                  "Une lagune ou un bassin confiné à forte évaporation",
                  "Un talus continental profond",
                  "Une dune désertique active"
                ],
                "c": 1,
                "e": "Les évaporites (gypse, halite) précipitent quand l'évaporation dépasse largement les apports d'eau, typiquement dans des lagunes ou des bassins confinés en climat aride."
              }
            ]
          }
        ]
      },
      {
        "level": "Avancé",
        "icon": "🔴",
        "sections": [
          {
            "title": "Diagrammes de phases binaires et cristallisation fractionnée",
            "content": "Un <strong>diagramme de phases binaire</strong> représente, en fonction de la température et de la composition d'un mélange à deux composants, les champs de stabilité du liquide, du solide et de leur coexistence. Dans un système à <strong>eutectique simple</strong> (par exemple diopside-anorthite), les courbes de <strong>liquidus</strong> partant des points de fusion des pôles purs se rejoignent au <strong>point eutectique</strong> E, température minimale à laquelle un liquide peut exister ; en dessous du <strong>solidus</strong> (ligne horizontale), tout est solide. Lorsqu'un magma de composition intermédiaire se refroidit, il commence à cristalliser le minéral dont le liquidus est atteint en premier ; le liquide résiduel s'enrichit alors en l'autre composant jusqu'à atteindre l'eutectique, où les deux phases cristallisent simultanément. Dans un système à <strong>solution solide continue</strong> comme les plagioclases (albite-anorthite), la composition du cristal en équilibre avec le liquide évolue continûment le long du <strong>solidus</strong> à mesure que le refroidissement progresse (série continue de Bowen) : les premiers cristaux sont plus riches en anorthite (pôle calcique, à plus haute température de fusion), les derniers plus riches en albite. La <strong>cristallisation fractionnée</strong> — lorsque les cristaux précoces sont extraits du liquide par gravité (sédimentation dans une chambre magmatique) avant réaction complète avec lui — éloigne le système de l'équilibre et produit une différenciation magmatique marquée, illustrée par les <strong>cumulats stratifiés</strong> des grandes intrusions litées comme le Skaergaard (Groenland) ou le Bushveld (Afrique du Sud).",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:340px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#f5f0e6\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"215\" stroke=\"#333\" stroke-width=\"1\"/><line x1=\"50\" y1=\"215\" x2=\"370\" y2=\"215\" stroke=\"#333\" stroke-width=\"1\"/><path d=\"M60,40 Q140,90 200,165\" fill=\"none\" stroke=\"#2c6e8a\" stroke-width=\"2.2\"/><path d=\"M360,35 Q280,95 200,165\" fill=\"none\" stroke=\"#b23a2e\" stroke-width=\"2.2\"/><line x1=\"50\" y1=\"180\" x2=\"360\" y2=\"180\" stroke=\"#5c4a2a\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"165\" r=\"4.5\" fill=\"#333\"/><text x=\"205\" y=\"158\" font-size=\"10\" fill=\"#333\" font-family=\"sans-serif\">E</text><text x=\"40\" y=\"35\" font-size=\"9.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"end\">T fusion A</text><text x=\"365\" y=\"30\" font-size=\"9.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"start\">T fusion B</text><text x=\"120\" y=\"90\" font-size=\"10\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">Liquide</text><text x=\"90\" y=\"150\" font-size=\"9.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">A + Liquide</text><text x=\"290\" y=\"150\" font-size=\"9.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">B + Liquide</text><text x=\"200\" y=\"200\" font-size=\"10\" fill=\"white\" font-family=\"sans-serif\" text-anchor=\"middle\">A + B (solide)</text><text x=\"50\" y=\"230\" font-size=\"9.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">100% A</text><text x=\"360\" y=\"230\" font-size=\"9.5\" fill=\"#333\" font-family=\"sans-serif\" text-anchor=\"middle\">100% B</text></svg>",
            "quiz": [
              {
                "q": "Dans un diagramme de phases binaire à eutectique simple, que représente le point eutectique E ?",
                "opts": [
                  "La température minimale à laquelle un liquide peut exister dans ce système, où les deux phases solides cristallisent simultanément",
                  "La température de fusion du composant pur le plus réfractaire",
                  "Le point où la composition du liquide est identique à celle du solide dans une solution solide continue",
                  "Une invariance de pression uniquement, sans lien avec la température"
                ],
                "c": 0,
                "e": "Le point eutectique correspond à l'intersection des deux courbes de liquidus : c'est la température la plus basse à laquelle un liquide peut encore exister dans ce système binaire, et à ce point précis, les deux phases solides cristallisent ensemble en proportions fixes."
              },
              {
                "q": "Dans la série continue des plagioclases (albite-anorthite), comment évolue la composition des premiers cristaux formés lors du refroidissement d'un magma ?",
                "opts": [
                  "Ils ont exactement la même composition que le liquide initial, sans aucune évolution",
                  "Ils sont systématiquement dépourvus de calcium et de sodium",
                  "Ils sont plus riches en albite, le pôle sodique",
                  "Ils sont plus riches en anorthite, le pôle calcique à plus haute température de fusion"
                ],
                "c": 3,
                "e": "Dans une solution solide continue comme celle des plagioclases, le pôle à plus haute température de fusion (l'anorthite, riche en calcium) cristallise préférentiellement en premier ; à mesure que le refroidissement se poursuit, la composition du solide en équilibre évolue continûment vers le pôle sodique (albite)."
              },
              {
                "q": "Pourquoi la cristallisation fractionnée, par extraction gravitaire des cristaux précoces, produit-elle une différenciation magmatique marquée ?",
                "opts": [
                  "Parce qu'en retirant les cristaux du contact avec le liquide, elle empêche toute réaction d'équilibre ultérieure, ce qui fait évoluer fortement la composition du liquide résiduel",
                  "Parce qu'elle fige instantanément la composition du liquide à sa valeur initiale",
                  "Parce qu'elle empêche toute formation de cumulat stratifié",
                  "Parce qu'elle ne concerne que les magmas granitiques et jamais les magmas basaltiques"
                ],
                "c": 0,
                "e": "Lorsque les cristaux formés précocement (souvent plus denses) sédimentent au fond de la chambre magmatique et se retrouvent isolés du liquide, ils ne peuvent plus réagir avec lui pour rétablir l'équilibre : le liquide résiduel s'enrichit alors progressivement en éléments incompatibles, ce qui produit une forte différenciation magmatique, visible dans les cumulats stratifiés d'intrusions comme le Skaergaard ou le Bushveld."
              }
            ]
          },
          {
            "title": "Géothermobarométrie et chemins P-T-t en pétrologie métamorphique",
            "content": "La <strong>géothermobarométrie</strong> quantifie les conditions de pression et de température auxquelles une roche métamorphique a atteint l'équilibre, à partir de la composition chimique de minéraux coexistants. Un <strong>géothermomètre</strong> exploite une réaction d'échange, sensible surtout à la température : l'échange Fe-Mg entre grenat et biotite, par exemple, dépend fortement de T mais peu de P. Un <strong>géobaromètre</strong> exploite une réaction nettement plus sensible à la pression : l'équilibre <strong>GASP</strong> (Grenat-Al₂SiO₅-Quartz-Plagioclase) est l'un des plus utilisés en pétrologie des roches pélitiques. Combinés, ces outils permettent de reconstruire un <strong>chemin P-T-t</strong> (pression-température-temps) retraçant l'histoire tectono-métamorphique complète d'une roche : dans un contexte orogénique de collision, le chemin est typiquement <strong>horaire (clockwise)</strong> — enfouissement rapide (la pression augmente plus vite que la température, faible gradient géothermique en profondeur), puis pic métamorphique, puis <strong>décompression quasi isotherme</strong> lors de l'exhumation tectonique (la roche remonte plus vite qu'elle ne refroidit). Les trois polymorphes du silicate d'alumine — andalousite (basse P), kyanite (haute P) et sillimanite (haute T) — définissent, via leurs limites de stabilité, un repère P-T essentiel pour situer un chemin métamorphique sur un diagramme, et des logiciels de modélisation thermodynamique comme <strong>THERMOCALC</strong> permettent aujourd'hui de calculer des <strong>grilles pétrogénétiques</strong> complètes plutôt que des équilibres isolés.",
            "quiz": [
              {
                "q": "Quelle est la différence fondamentale entre un géothermomètre et un géobaromètre en pétrologie métamorphique ?",
                "opts": [
                  "Le géothermomètre mesure directement l'âge de la roche, le géobaromètre sa composition chimique globale",
                  "Les deux mesurent exactement la même grandeur physique",
                  "Le géothermomètre repose sur une réaction d'échange surtout sensible à la température, tandis que le géobaromètre repose sur une réaction nettement plus sensible à la pression",
                  "Le géobaromètre ne peut s'appliquer qu'aux roches magmatiques, jamais aux roches métamorphiques"
                ],
                "c": 2,
                "e": "Un géothermomètre, comme l'échange Fe-Mg grenat-biotite, dépend fortement de la température et peu de la pression ; un géobaromètre, comme l'équilibre GASP (grenat-Al₂SiO₅-quartz-plagioclase), est au contraire nettement plus sensible aux variations de pression, ce qui permet, combinés, de contraindre indépendamment T et P."
              },
              {
                "q": "Qu'observe-t-on typiquement lors de la phase de décompression quasi isotherme d'un chemin P-T-t horaire (clockwise) en contexte orogénique de collision ?",
                "opts": [
                  "Aucune évolution de pression ni de température n'est enregistrée après le pic",
                  "La pression et la température augmentent simultanément et de façon identique",
                  "La roche remonte (la pression diminue) plus vite qu'elle ne refroidit, si bien que la température reste presque constante pendant l'exhumation",
                  "La roche continue de s'enfouir après le pic métamorphique"
                ],
                "c": 2,
                "e": "Dans un chemin P-T-t horaire typique d'une collision continentale, l'exhumation tectonique fait remonter la roche vers la surface plus rapidement qu'elle ne peut évacuer sa chaleur par conduction : la pression chute donc fortement alors que la température reste quasiment constante, d'où le terme de décompression quasi isotherme."
              },
              {
                "q": "À quoi servent les limites de stabilité entre andalousite, kyanite et sillimanite sur un diagramme P-T ?",
                "opts": [
                  "Elles permettent de mesurer directement la vitesse de subduction",
                  "Elles ne s'appliquent qu'aux roches carbonatées",
                  "Elles fournissent un repère essentiel pour situer et contraindre un chemin métamorphique, car chaque polymorphe du silicate d'alumine est stable dans un domaine P-T distinct",
                  "Elles indiquent uniquement l'âge radiométrique de la roche"
                ],
                "c": 2,
                "e": "Andalousite (basse pression), kyanite (haute pression) et sillimanite (haute température) sont trois polymorphes de même composition (Al₂SiO₅) stables dans des domaines P-T différents : leurs limites de stabilité, bien contraintes expérimentalement, servent de repères incontournables pour situer un chemin métamorphique observé sur un diagramme P-T."
              }
            ]
          },
          {
            "title": "La classification QAPF et les séries magmatiques",
            "content": "Le <strong>diagramme QAPF</strong> (Quartz, Alcalins, Plagioclase, Feldspathoïdes) est l'outil de référence de l'IUGS pour classer et nommer une roche magmatique grenue à partir des proportions modales de ses minéraux clairs. Il permet de distinguer, par exemple, un granite (riche en quartz et feldspath alcalin) d'une syénite (pauvre en quartz, riche en feldspath alcalin) ou d'une diorite (dominée par le plagioclase). Au-delà de la classification, les <strong>séries magmatiques</strong> — tholéiitique, calco-alcaline, alcaline — regroupent des suites de roches liées par un même magma parent évoluant par cristallisation fractionnée ou contamination crustale ; leur identification, via des diagrammes comme AFM ou TAS, renseigne directement sur le contexte géodynamique de formation (dorsale, arc volcanique, point chaud intraplaque).",
            "quiz": [
              {
                "q": "Sur quoi repose la classification QAPF d'une roche magmatique ?",
                "opts": [
                  "Les proportions modales de quartz, feldspaths alcalins, plagioclase et feldspathoïdes",
                  "La seule teneur en fer et magnésium",
                  "La vitesse de refroidissement du magma",
                  "La présence ou l'absence de minéraux métamorphiques"
                ],
                "c": 0,
                "e": "Le diagramme QAPF classe les roches grenues à partir des proportions modales (mesurées) de quatre familles de minéraux clairs : Quartz, feldspaths Alcalins, Plagioclase et Feldspathoïdes."
              },
              {
                "q": "Qu'indique l'appartenance d'une suite de roches à la série calco-alcaline ?",
                "opts": [
                  "Une formation en contexte de dorsale océanique uniquement",
                  "Un contexte géodynamique typique d'arc volcanique associé à une subduction",
                  "Une origine strictement sédimentaire",
                  "L'absence de toute évolution magmatique"
                ],
                "c": 1,
                "e": "La série calco-alcaline est caractéristique des zones de subduction (arcs volcaniques continentaux ou insulaires), où le magma se différencie fortement par cristallisation fractionnée et contamination crustale."
              },
              {
                "q": "Pourquoi le diagramme QAPF ne s'applique-t-il pas directement à une roche volcanique à grains fins ?",
                "opts": [
                  "Parce que les roches volcaniques n'ont pas de composition chimique",
                  "Parce que les minéraux y sont souvent trop petits pour être identifiés et comptés au microscope",
                  "Parce que les roches volcaniques ne contiennent jamais de quartz",
                  "Parce que le diagramme QAPF ne concerne que les roches sédimentaires"
                ],
                "c": 1,
                "e": "L'estimation modale du QAPF nécessite de distinguer et compter les minéraux ; sur une roche volcanique à grains fins ou vitreuse, on utilise plutôt une classification chimique comme le diagramme TAS."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "temps-geologique",
    "icon": "⏳",
    "color": "#7a5c9e",
    "title": "Le temps géologique",
    "desc": "Échelle des temps, fossiles, datation relative et absolue, stratigraphie",
    "modules": [
      {
        "level": "Débutant",
        "icon": "🟢",
        "sections": [
          {
            "title": "L'échelle des temps géologiques",
            "content": "La Terre a <strong>4,56 milliards d'années</strong>. Pour donner une échelle : si l'histoire de la Terre était ramenée à 24 heures, les humains n'apparaîtraient qu'à 23h59m55s ! Les géologues découpent ce temps en <strong>éons, ères, périodes, époques et âges</strong>. Les grandes divisions : <strong>Précambrien</strong> (88% du temps, de −4,56 Ga à −538 Ma), puis le <strong>Phanérozoïque</strong> (depuis 538 Ma), qui comprend le Paléozoïque, le Mésozoïque (ère des dinosaures) et le Cénozoïque (jusqu'à aujourd'hui). La stratigraphie utilise le principe de <strong>superposition</strong> : les couches du bas sont les plus anciennes.",
            "svg": "<svg viewBox=\"0 0 300 220\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"220\" fill=\"#1e1a14\" rx=\"8\"/>\n<text x=\"150\" y=\"16\" fill=\"#b8933a\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Frise chronologique</text>\n<rect x=\"20\" y=\"25\" width=\"170\" height=\"22\" rx=\"3\" fill=\"#3a2a4a\"/>\n<text x=\"105\" y=\"40\" fill=\"#d4b8f0\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Précambrien (−4560 à −538 Ma)</text>\n<rect x=\"190\" y=\"25\" width=\"92\" height=\"22\" rx=\"3\" fill=\"#2c6e8a\"/>\n<text x=\"236\" y=\"40\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Paléozoïque</text>\n<rect x=\"20\" y=\"55\" width=\"198\" height=\"22\" rx=\"3\" fill=\"#3a2a4a\" opacity=\"0.3\"/>\n<rect x=\"20\" y=\"58\" width=\"168\" height=\"16\" rx=\"2\" fill=\"#555\"/>\n<text x=\"104\" y=\"69\" fill=\"#aaa\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Précambrien = 88% du temps géologique</text>\n<rect x=\"190\" y=\"58\" width=\"92\" height=\"16\" rx=\"2\" fill=\"#2c6e8a\" opacity=\"0.5\"/>\n<rect x=\"20\" y=\"85\" width=\"260\" height=\"22\" rx=\"3\" fill=\"#1a3a2a\"/>\n<rect x=\"20\" y=\"85\" width=\"50\" height=\"22\" rx=\"3\" fill=\"#4a7c59\"/>\n<text x=\"45\" y=\"100\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Méso.</text>\n<rect x=\"72\" y=\"85\" width=\"78\" height=\"22\" rx=\"3\" fill=\"#c0392b\" opacity=\"0.8\"/>\n<text x=\"111\" y=\"100\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Cénozoïque</text>\n<rect x=\"152\" y=\"85\" width=\"128\" height=\"22\" rx=\"3\" fill=\"#555\" opacity=\"0.3\"/>\n<rect x=\"20\" y=\"120\" width=\"100\" height=\"18\" rx=\"2\" fill=\"#b87020\"/>\n<text x=\"70\" y=\"132\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Dinosaures (−252 à −66 Ma)</text>\n<rect x=\"125\" y=\"120\" width=\"60\" height=\"18\" rx=\"2\" fill=\"#8b1a1a\"/>\n<text x=\"155\" y=\"132\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Mammifères</text>\n<text x=\"20\" y=\"160\" fill=\"#b8933a\" font-size=\"8\" font-family=\"sans-serif\">← Plus vieux</text>\n<text x=\"240\" y=\"160\" fill=\"#b8933a\" font-size=\"8\" font-family=\"sans-serif\">Actuel →</text>\n<line x1=\"20\" y1=\"165\" x2=\"280\" y2=\"165\" stroke=\"#b8933a\" stroke-width=\"1\" marker-end=\"url(#a7)\"/>\n<defs><marker id=\"a7\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#b8933a\"/></marker></defs>\n</svg>",
            "quiz": [
              {
                "q": "Quel est l'âge de la Terre ?",
                "opts": [
                  "65 millions d'années",
                  "538 millions d'années",
                  "4,56 milliards d'années",
                  "13,8 milliards d'années (Big Bang)"
                ],
                "c": 2,
                "e": "La Terre s'est formée il y a 4,56 Ga (milliards d'années) par accrétion du nuage protosolaire. Les plus vieux minéraux connus (zircons de Jack Hills) datent de 4,4 Ga."
              },
              {
                "q": "Le Précambrien représente quelle fraction du temps géologique ?",
                "opts": [
                  "12%",
                  "50%",
                  "75%",
                  "88%"
                ],
                "c": 3,
                "e": "Le Précambrien (de −4 560 Ma à −538 Ma) couvre 88% de l'histoire terrestre. Le Phanérozoïque (avec toute la vie complexe visible) ne représente que les 12% restants."
              },
              {
                "q": "Le principe de superposition stipule que :",
                "opts": [
                  "Les couches les plus résistantes sont au sommet",
                  "Dans une série non déformée, les couches du bas sont les plus vieilles",
                  "Les fossiles datent toujours les roches",
                  "Les volcans se forment toujours au sommet des montagnes"
                ],
                "c": 1,
                "e": "Ce principe fondamental (Sténon, 1669) est la base de la stratigraphie relative — sauf si la série a été tectoniquement retournée."
              }
            ]
          },
          {
            "title": "Les fossiles stratigraphiques : des marqueurs du temps",
            "content": "Un <strong>fossile stratigraphique</strong> (ou fossile guide) est une espèce qui a existé pendant une courte durée géologique, s'est répandue sur une large zone géographique, et est facilement identifiable. Ces trois qualités en font un excellent outil de datation relative : retrouver le même fossile guide dans deux affleurements éloignés permet de dire qu'ils se sont formés à la même époque, même sans pouvoir mesurer un âge en années. Les <strong>ammonites</strong> et les <strong>trilobites</strong> sont des exemples classiques de fossiles stratigraphiques, largement utilisés pour dater les roches du Mésozoïque et du Paléozoïque.",
            "quiz": [
              {
                "q": "Quelles sont les trois qualités qui font d'une espèce un bon fossile stratigraphique ?",
                "opts": [
                  "Une très longue durée d'existence, une répartition locale et une identification difficile",
                  "Une courte durée d'existence, une large répartition géographique et une identification facile",
                  "Une grande taille, une couleur vive et une rareté extrême",
                  "Une origine uniquement marine et une forme symétrique"
                ],
                "c": 1,
                "e": "Un bon fossile stratigraphique doit avoir existé peu de temps (précision temporelle), s'être répandu largement (utilisable partout) et être facile à reconnaître (identification fiable)."
              },
              {
                "q": "À quoi sert principalement un fossile stratigraphique ?",
                "opts": [
                  "À mesurer un âge absolu en millions d'années",
                  "À corréler et dater relativement des couches géologiques éloignées",
                  "À déterminer la composition chimique d'une roche",
                  "À mesurer la vitesse de sédimentation"
                ],
                "c": 1,
                "e": "Un fossile stratigraphique permet la datation relative et la corrélation : si le même fossile guide apparaît dans deux endroits différents, ces couches sont considérées comme contemporaines."
              },
              {
                "q": "Les ammonites sont des fossiles stratigraphiques classiques de quelle ère ?",
                "opts": [
                  "Le Précambrien",
                  "Le Mésozoïque",
                  "Uniquement le Cénozoïque récent",
                  "Aucune ère en particulier, elles existent encore aujourd'hui"
                ],
                "c": 1,
                "e": "Les ammonites, mollusques marins à coquille enroulée, ont prospéré et beaucoup diversifié durant le Mésozoïque (ère des dinosaures), avant de s'éteindre à la fin du Crétacé."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermédiaire",
        "icon": "🟡",
        "sections": [
          {
            "title": "Les principes de la datation relative",
            "content": "Avant les méthodes radiométriques, les géologues établissaient déjà des chronologies fiables grâce à trois principes. Le <strong>principe de superposition</strong> (Sténon, 1669) : dans une série non perturbée, chaque couche est plus jeune que celle sur laquelle elle repose. Le <strong>principe de recoupement</strong> : une structure qui en traverse une autre (filon, faille) est forcément plus jeune que ce qu'elle recoupe. Le <strong>principe de succession des faunes</strong> (William Smith, ~1815) : les assemblages fossiles se succèdent dans un ordre fixe et reconnaissable, ce qui permet de corréler des couches séparées par des centaines de kilomètres sans contact direct.<br><br>En pratique, on combine ces principes en une chaîne de raisonnement. Exemple : des couches A, B puis C se déposent dans cet ordre (superposition) ; un filon de granite recoupe A, B et C, donc plus jeune que C ; une faille recoupe à son tour le filon, donc l'événement le plus récent. Cette logique relative, sans aucune date en années, reste la première étape de toute analyse de terrain avant d'y superposer des âges radiométriques.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#f4efe4\"/><rect x=\"60\" y=\"170\" width=\"280\" height=\"40\" fill=\"#c9a86a\" stroke=\"#7a5c2e\"/><rect x=\"60\" y=\"130\" width=\"280\" height=\"40\" fill=\"#dcc389\" stroke=\"#7a5c2e\"/><rect x=\"60\" y=\"90\" width=\"280\" height=\"40\" fill=\"#eeddb0\" stroke=\"#7a5c2e\"/><text x=\"345\" y=\"195\" font-size=\"11\" fill=\"#4a3a18\" font-family=\"sans-serif\">A (la plus ancienne)</text><text x=\"345\" y=\"155\" font-size=\"11\" fill=\"#4a3a18\" font-family=\"sans-serif\">B</text><text x=\"345\" y=\"115\" font-size=\"11\" fill=\"#4a3a18\" font-family=\"sans-serif\">C (la plus récente)</text><rect x=\"175\" y=\"40\" width=\"22\" height=\"170\" fill=\"#8b1a1a\" opacity=\"0.85\"/><text x=\"186\" y=\"35\" text-anchor=\"middle\" font-size=\"10\" fill=\"#8b1a1a\" font-family=\"sans-serif\">filon (recoupe A,B,C)</text><line x1=\"230\" y1=\"30\" x2=\"270\" y2=\"220\" stroke=\"#1e3a5c\" stroke-width=\"4\"/><text x=\"290\" y=\"55\" font-size=\"10\" fill=\"#1e3a5c\" font-family=\"sans-serif\">faille (recoupe le filon)</text></svg>",
            "quiz": [
              {
                "q": "Selon le principe de superposition énoncé par Sténon, dans une série sédimentaire non perturbée :",
                "opts": [
                  "Chaque couche est plus jeune que celle sur laquelle elle repose",
                  "La couche la plus jeune se trouve à la base de la série",
                  "Toutes les couches se sont déposées simultanément",
                  "L'âge des couches ne dépend que de leur composition minérale"
                ],
                "c": 0,
                "e": "Le principe de superposition stipule que, sauf perturbation tectonique postérieure, une couche repose toujours sur une couche plus ancienne qu'elle : l'ordre vertical traduit directement l'ordre chronologique de dépôt."
              },
              {
                "q": "Un filon de granite recoupe trois couches sédimentaires A, B et C. Que peut-on en conclure avec certitude ?",
                "opts": [
                  "L'âge du filon est indépendant de celui des couches recoupées",
                  "Le filon est plus ancien que A, B et C",
                  "Le filon s'est mis en place en même temps que C",
                  "Le filon est plus jeune que A, B et C"
                ],
                "c": 3,
                "e": "Le principe des relations de recoupement établit qu'une structure qui traverse des couches est nécessairement postérieure à leur dépôt : le filon ne peut pas être plus vieux que ce qu'il recoupe."
              },
              {
                "q": "Le principe de succession des faunes, formulé par William Smith, permet surtout de :",
                "opts": [
                  "Calculer la vitesse de sédimentation d'un bassin",
                  "Corréler des couches séparées géographiquement grâce à l'ordre reconnaissable des assemblages fossiles",
                  "Déterminer la composition chimique des fossiles retrouvés",
                  "Mesurer directement l'âge en millions d'années d'une couche"
                ],
                "c": 1,
                "e": "Les assemblages fossiles se succèdent dans un ordre fixe à l'échelle régionale voire mondiale, ce qui permet de reconnaître le même niveau stratigraphique dans des affleurements distants, sans datation absolue."
              }
            ]
          },
          {
            "title": "Les discordances : des lacunes dans l'enregistrement sédimentaire",
            "content": "Une <strong>discordance</strong> marque une interruption de la sédimentation, souvent accompagnée d'érosion, et représente donc une lacune de temps (hiatus) dans la série stratigraphique. On distingue trois types : la <strong>discordance parallèle</strong> (couches parallèles, interruption visible seulement en détail, par surface d'érosion ou changement de faune) ; la <strong>discordance angulaire</strong> (couches inférieures plissées ou basculées puis érodées avant le dépôt de couches horizontales) ; et le <strong>contact anormal sur socle</strong> (sédiments reposant directement sur un socle igné ou métamorphique ancien).<br><br>La durée du hiatus est très variable : de quelques milliers d'années à plusieurs centaines de millions d'années. La <strong>Grande Discordance</strong> du Grand Canyon sépare un socle daté à ~1,4 Ga de sédiments cambriens déposés vers 525 Ma : une lacune d'environ 900 millions d'années sans aucune roche conservée localement. Une discordance non identifiée peut fausser gravement l'estimation d'une vitesse de sédimentation ou d'un taux d'érosion.",
            "quiz": [
              {
                "q": "Qu'est-ce qu'une discordance angulaire ?",
                "opts": [
                  "Une surface séparant des couches inférieures plissées et érodées de couches supérieures horizontales",
                  "Une faille qui recoupe verticalement toute la série sédimentaire",
                  "Une surface où des couches horizontales reposent sur un socle igné sans interruption visible",
                  "Une surface où deux couches sédimentaires restent parfaitement parallèles sans érosion"
                ],
                "c": 0,
                "e": "La discordance angulaire témoigne d'un épisode de déformation (plissement ou basculement) suivi d'une érosion, avant le dépôt de nouvelles couches qui, elles, restent horizontales : l'angle entre les deux ensembles est la signature de cet événement."
              },
              {
                "q": "Que représente, en termes de temps, une discordance dans une série sédimentaire ?",
                "opts": [
                  "Une zone où la datation radiométrique est impossible à réaliser",
                  "Un changement de composition chimique sans interruption temporelle",
                  "Une accélération ponctuelle de la sédimentation",
                  "Une lacune de l'enregistrement, correspondant à une interruption du dépôt et souvent à une érosion"
                ],
                "c": 3,
                "e": "Une discordance correspond à un hiatus : une période durant laquelle il n'y a pas eu de dépôt conservé (érosion ou non-sédimentation), donc un manque d'information dans la colonne stratigraphique."
              },
              {
                "q": "La Grande Discordance du Grand Canyon, entre un socle à ~1,4 Ga et des sédiments cambriens à ~525 Ma, représente une lacune de temps d'environ :",
                "opts": [
                  "900 millions d'années",
                  "9 milliards d'années",
                  "9 millions d'années",
                  "90 000 ans"
                ],
                "c": 0,
                "e": "1 400 Ma − 525 Ma ≈ 875 Ma, arrondi à environ 900 millions d'années : c'est l'une des lacunes stratigraphiques les plus spectaculaires documentées à l'échelle mondiale."
              }
            ]
          },
          {
            "title": "La biostratigraphie et les corrélations entre bassins",
            "content": "La <strong>biostratigraphie</strong> utilise la succession des faunes et flores fossiles pour découper le temps en <strong>biozones</strong> — intervalles définis par l'apparition, l'abondance ou la disparition d'une ou plusieurs espèces. En comparant les biozones reconnues dans des bassins sédimentaires différents, parfois séparés par des océans, les géologues établissent des <strong>corrélations</strong> : deux couches contenant les mêmes assemblages fossiles sont considérées contemporaines, même si leur lithologie diffère radicalement (calcaire ici, grès là-bas). Cette méthode, historiquement à la base de l'échelle des temps géologiques, reste essentielle en exploration pétrolière pour corréler des puits de forage distants de plusieurs kilomètres.",
            "quiz": [
              {
                "q": "Qu'est-ce qu'une biozone en biostratigraphie ?",
                "opts": [
                  "Une zone géographique où vit une seule espèce aujourd'hui",
                  "Un intervalle de temps défini par l'apparition, l'abondance ou la disparition de fossiles",
                  "Une couche de roche sans aucun fossile",
                  "Un type de roche métamorphique"
                ],
                "c": 1,
                "e": "Une biozone est un intervalle stratigraphique caractérisé par un contenu fossile particulier — son apparition, son extension d'abondance ou sa disparition servent de repères temporels."
              },
              {
                "q": "Pourquoi peut-on corréler deux couches de lithologies très différentes (calcaire et grès) grâce à la biostratigraphie ?",
                "opts": [
                  "Parce que ces roches ont la même couleur",
                  "Parce qu'elles contiennent les mêmes assemblages de fossiles, indiquant qu'elles se sont déposées à la même époque",
                  "Parce qu'elles ont la même épaisseur",
                  "Parce que la lithologie détermine directement l'âge"
                ],
                "c": 1,
                "e": "La biostratigraphie se fonde sur le contenu fossile, indépendant de la lithologie : deux couches très différentes minéralogiquement peuvent être contemporaines si elles partagent les mêmes fossiles caractéristiques."
              },
              {
                "q": "Dans quel domaine industriel la biostratigraphie est-elle couramment utilisée aujourd'hui ?",
                "opts": [
                  "L'exploration pétrolière, pour corréler des puits de forage",
                  "La métallurgie du fer",
                  "La fabrication du ciment",
                  "L'ingénierie des structures en béton armé"
                ],
                "c": 0,
                "e": "La biostratigraphie reste un outil clé en exploration pétrolière pour établir des corrélations fiables entre puits distants, en s'appuyant notamment sur les microfossiles (foraminifères, palynomorphes)."
              }
            ]
          }
        ]
      },
      {
        "level": "Avancé",
        "icon": "🔴",
        "sections": [
          {
            "title": "Chronomètres radiométriques : demi-vie, résolution et température de fermeture",
            "content": "La datation radiométrique repose sur la loi N = N₀ · (1/2)^(t/t½), où t½ est la <strong>demi-vie</strong> de l'isotope parent. On mesure le rapport isotope fils / parent restant pour en déduire l'âge. Le couple <strong>U-Pb sur zircon</strong> combine deux chaînes indépendantes (²³⁸U→²⁰⁶Pb, t½ = 4,47 Ga ; ²³⁵U→²⁰⁷Pb, t½ = 704 Ma) qui doivent concorder sur un diagramme concordia, offrant un contrôle interne et une précision pouvant atteindre ±0,1 %. Le couple <strong>K-Ar / Ar-Ar</strong> (t½ = 1,25 Ga), utilisé sur roches volcaniques, souffre d'un défaut : l'argon gazeux peut s'échapper lors d'un réchauffement.<br><br>Cette fuite dépend d'une <strong>température de fermeture</strong> propre à chaque minéral (~350 °C pour la biotite) : au-dessus, l'horloge est remise à zéro. Un même échantillon peut donner des âges différents selon les minéraux datés, renseignant sur le refroidissement de la roche (thermochronologie) plutôt que sur sa seule cristallisation. La résolution dépend aussi de la fraction de demi-vie écoulée : une roche trop jeune n'a pas accumulé assez d'isotope fils pour être mesurée avec précision, ce qui explique pourquoi le ¹⁴C (t½ = 5 730 ans) est réservé aux derniers 50 000 ans.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#eef1f4\"/><line x1=\"50\" y1=\"210\" x2=\"370\" y2=\"210\" stroke=\"#37474f\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"210\" x2=\"50\" y2=\"30\" stroke=\"#37474f\" stroke-width=\"1.5\"/><path d=\"M50,30 C120,80 160,140 200,168 C260,205 320,208 370,209\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"120\" x2=\"370\" y2=\"120\" stroke=\"#999\" stroke-dasharray=\"3,3\"/><line x1=\"128\" y1=\"120\" x2=\"128\" y2=\"210\" stroke=\"#999\" stroke-dasharray=\"3,3\"/><text x=\"55\" y=\"25\" font-size=\"10\" fill=\"#37474f\" font-family=\"sans-serif\">N/N₀ = 1 (100% parent)</text><text x=\"45\" y=\"115\" text-anchor=\"end\" font-size=\"10\" fill=\"#666\" font-family=\"sans-serif\">0,5</text><text x=\"128\" y=\"225\" text-anchor=\"middle\" font-size=\"10\" fill=\"#666\" font-family=\"sans-serif\">1 demi-vie (t½)</text><text x=\"370\" y=\"225\" text-anchor=\"end\" font-size=\"10\" fill=\"#37474f\" font-family=\"sans-serif\">temps →</text></svg>",
            "quiz": [
              {
                "q": "Pourquoi le couple U-Pb sur zircon offre-t-il un contrôle de fiabilité que d'autres méthodes n'ont pas ?",
                "opts": [
                  "Parce que le zircon ne contient jamais d'uranium initial",
                  "Parce que le plomb radiogénique est visible au microscope optique",
                  "Parce que deux chaînes de désintégration indépendantes (²³⁸U→²⁰⁶Pb et ²³⁵U→²⁰⁷Pb) doivent donner des âges concordants sur le même échantillon",
                  "Parce que la demi-vie de l'uranium est plus courte que celle du potassium"
                ],
                "c": 2,
                "e": "Les deux chaînes U-Pb évoluent à des vitesses différentes mais doivent aboutir au même âge si le système est resté fermé ; une discordance entre les deux résultats révèle une perturbation (perte de plomb, réchauffement ultérieur, etc.)."
              },
              {
                "q": "Qu'appelle-t-on la 'température de fermeture' d'un minéral en géochronologie ?",
                "opts": [
                  "La température de cristallisation du magma parent",
                  "La température à laquelle le minéral fond et perd toute trace radioactive",
                  "La température ambiante de mesure en laboratoire",
                  "Le seuil au-dessous duquel l'isotope fils reste piégé dans le réseau cristallin, permettant à l'horloge isotopique de fonctionner"
                ],
                "c": 3,
                "e": "Au-dessus de la température de fermeture, l'isotope fils (souvent gazeux, comme l'argon) diffuse hors du minéral et l'horloge est remise à zéro ; en dessous, il reste piégé et l'âge mesuré devient interprétable."
              },
              {
                "q": "Pourquoi le K-Ar est-il mal adapté à la datation d'une roche volcanique âgée de seulement 20 000 ans ?",
                "opts": [
                  "Parce que les roches volcaniques ne contiennent jamais de potassium",
                  "Parce que le potassium est instable et se désintègre trop vite",
                  "Parce que l'argon est un isotope radioactif du potassium",
                  "Parce que la quantité d'argon accumulée est trop faible par rapport à la demi-vie de 1,25 Ga pour être mesurée avec précision"
                ],
                "c": 3,
                "e": "Avec une demi-vie de 1,25 milliard d'années, la fraction d'argon accumulée en seulement 20 000 ans est infime et noyée dans l'incertitude analytique ; d'autres méthodes (¹⁴C, séries de l'uranium) sont mieux adaptées aux âges très récents."
              }
            ]
          },
          {
            "title": "Le GSSP : définir formellement les limites du temps géologique",
            "content": "Les limites entre étages, périodes ou ères ne sont pas fixées arbitrairement : elles sont ratifiées par la Commission Internationale de Stratigraphie (ICS) sous la forme d'un <strong>GSSP</strong> (Global Boundary Stratotype Section and Point), un point de référence physique choisi dans un affleurement précis. Un bon candidat GSSP présente une sédimentation continue, un marqueur reconnaissable à l'échelle mondiale (fossile index, inversion magnétique, anomalie isotopique) et une accessibilité pour vérification. La base du Quaternaire est ainsi fixée au GSSP de Monte San Nicola (Sicile) à 2,58 Ma, calé sur l'inversion paléomagnétique Gauss-Matuyama qui marque le début des grands cycles glaciaires.<br><br>Certaines limites très anciennes, surtout dans le Précambrien, ne disposent d'aucune coupe rocheuse continue permettant un GSSP : elles sont alors définies par un <strong>GSSA</strong> (Global Standard Stratigraphic Age), un âge numérique fixé par convention — par exemple la base du Protérozoïque à 2 500 Ma. Le GSSP ancre les frontières du temps dans un objet géologique réel et vérifiable, tandis que le GSSA les ancre dans un nombre, faute d'enregistrement rocheux suffisant.",
            "quiz": [
              {
                "q": "Qu'est-ce qu'un GSSP en stratigraphie internationale ?",
                "opts": [
                  "Une méthode de datation radiométrique utilisée uniquement sur le socle précambrien",
                  "Un instrument de mesure du champ magnétique terrestre",
                  "Un point de référence physique dans un affleurement précis, ratifié par l'ICS, marquant la base d'une unité chronostratigraphique",
                  "Un âge numérique fixé par convention en l'absence de coupe rocheuse adéquate"
                ],
                "c": 2,
                "e": "Le GSSP (Global Boundary Stratotype Section and Point) est un lieu et un niveau précis, choisi dans un affleurement réel, qui matérialise officiellement la limite entre deux unités du temps géologique."
              },
              {
                "q": "Sur quel critère le GSSP de la base du Quaternaire (Monte San Nicola, Sicile, 2,58 Ma) est-il calé ?",
                "opts": [
                  "La première apparition de l'espèce humaine",
                  "L'inversion paléomagnétique Gauss-Matuyama, associée au début des grands cycles glaciaires",
                  "Le début de la sédimentation dans le bassin méditerranéen",
                  "Un pic mondial de concentration en CO₂ atmosphérique"
                ],
                "c": 1,
                "e": "Ce GSSP est calibré sur l'inversion du champ magnétique Gauss-Matuyama, un marqueur global synchrone quasi instantané à l'échelle géologique, qui coïncide avec l'intensification des cycles glaciaires du Quaternaire."
              },
              {
                "q": "Pourquoi certaines limites du Précambrien sont-elles définies par un GSSA plutôt que par un GSSP ?",
                "opts": [
                  "Parce que le GSSA est toujours plus précis qu'un GSSP",
                  "Parce que la loi interdit d'utiliser des affleurements précambriens comme référence",
                  "Parce que les roches précambriennes sont trop récentes pour être datées",
                  "Parce qu'il n'existe pas de coupe rocheuse continue et mondialement reconnaissable pour ces événements très anciens"
                ],
                "c": 3,
                "e": "Faute d'un enregistrement sédimentaire continu et repérable à l'échelle mondiale pour ces événements très anciens, l'ICS fixe alors un âge numérique conventionnel (GSSA) plutôt qu'un point stratotype physique."
              }
            ]
          },
          {
            "title": "La magnétostratigraphie et l'échelle des inversions du champ magnétique",
            "content": "Lorsqu'une roche se forme (cristallisation d'une lave, dépôt de sédiments fins), certains minéraux magnétiques s'alignent sur le champ magnétique terrestre du moment, enregistrant sa <strong>polarité</strong> — normale (comme aujourd'hui) ou inverse. Comme le champ magnétique terrestre s'inverse de façon globale et quasi instantanée à l'échelle géologique (en quelques milliers d'années), la succession d'intervalles à polarité normale et inverse dans une pile de roches forme une signature — la <strong>magnétostratigraphie</strong> — comparable à un code-barres. En la corrélant à l'<strong>échelle des inversions géomagnétiques</strong>, établie à l'échelle mondiale notamment grâce aux bandes symétriques du plancher océanique, on peut dater une séquence sédimentaire ou volcanique avec une précision qui complète utilement la biostratigraphie et la géochronologie radiométrique.",
            "quiz": [
              {
                "q": "Qu'enregistrent les minéraux magnétiques d'une roche lors de sa formation ?",
                "opts": [
                  "La température de formation uniquement",
                  "La polarité du champ magnétique terrestre au moment de la formation",
                  "La composition chimique de l'atmosphère",
                  "La pression lithostatique exacte"
                ],
                "c": 1,
                "e": "Certains minéraux magnétiques s'alignent sur le champ magnétique terrestre ambiant lors de la cristallisation ou du dépôt, enregistrant ainsi sa polarité (normale ou inverse) à cet instant."
              },
              {
                "q": "Sur quoi repose la datation par magnétostratigraphie ?",
                "opts": [
                  "La comparaison de la succession de polarités normales/inverses d'une roche avec l'échelle mondiale des inversions géomagnétiques",
                  "La mesure directe de la demi-vie d'un isotope radioactif",
                  "Le comptage des fossiles présents dans la roche",
                  "La texture cristalline de la roche"
                ],
                "c": 0,
                "e": "La magnétostratigraphie compare la séquence d'intervalles de polarité normale et inverse enregistrée dans une pile de roches à l'échelle des inversions géomagnétiques établie à l'échelle mondiale, permettant une corrélation temporelle précise."
              },
              {
                "q": "Quelle observation géologique a historiquement permis d'établir l'échelle des inversions géomagnétiques à l'échelle mondiale ?",
                "opts": [
                  "Les bandes magnétiques symétriques du plancher océanique de part et d'autre des dorsales",
                  "La composition chimique des météorites",
                  "L'orientation des failles continentales",
                  "La profondeur du Moho"
                ],
                "c": 0,
                "e": "Les bandes d'anomalies magnétiques symétriques enregistrées dans la croûte océanique de part et d'autre des dorsales médio-océaniques ont permis de reconstituer et calibrer l'échelle des inversions géomagnétiques, en plus d'apporter une preuve majeure de l'expansion des fonds océaniques."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ressources-terre",
    "icon": "💎",
    "color": "#4a7c59",
    "title": "La Terre et ses ressources",
    "desc": "Eau souterraine, hydrocarbures, minerais, SSP, carrières, géothermie, énergies",
    "modules": [
      {
        "level": "Débutant",
        "icon": "🟢",
        "sections": [
          {
            "title": "Les ressources du sous-sol",
            "content": "La géologie est au cœur de <strong>toutes les ressources naturelles</strong> que nous utilisons. L'<strong>eau souterraine</strong> (aquifères) alimente 3 milliards de personnes en eau potable. Les <strong>hydrocarbures</strong> (pétrole, gaz) sont piégés dans des réservoirs poreux sous couverture imperméable. Les <strong>minerais métalliques</strong> (cuivre, or, lithium, cobalt) concentrés par des processus géologiques alimentent notre industrie. Les <strong>matériaux de construction</strong> (calcaire, granite, sable, argile) sont extraits en carrières. La <strong>géothermie</strong> exploite la chaleur interne de la Terre pour produire énergie et chauffage.",
            "svg": "<svg viewBox=\"0 0 300 220\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"220\" fill=\"#e8f4f0\" rx=\"8\"/>\n<rect x=\"0\" y=\"100\" width=\"300\" height=\"120\" rx=\"0\" fill=\"#c8a878\"/>\n<rect x=\"0\" y=\"100\" width=\"300\" height=\"6\" fill=\"#8B6914\"/>\n<text x=\"150\" y=\"75\" fill=\"#2c6e8a\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">☁️ Précipitations</text>\n<path d=\"M60 95 Q60 130 60 160\" stroke=\"#2c6e8a\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/>\n<rect x=\"30\" y=\"158\" width=\"80\" height=\"20\" rx=\"4\" fill=\"#2c6e8a\" opacity=\"0.6\"/>\n<text x=\"70\" y=\"172\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Aquifère</text>\n<ellipse cx=\"200\" cy=\"155\" rx=\"50\" ry=\"20\" fill=\"#b87020\" opacity=\"0.6\"/>\n<text x=\"200\" y=\"159\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Réservoir HC</text>\n<rect x=\"170\" y=\"185\" width=\"60\" height=\"18\" rx=\"3\" fill=\"#4a7c59\" opacity=\"0.8\"/>\n<text x=\"200\" y=\"197\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Minerais</text>\n<text x=\"150\" y=\"215\" fill=\"#5c3d1e\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Coupe géologique schématique</text>\n</svg>",
            "quiz": [
              {
                "q": "Un aquifère est :",
                "opts": [
                  "Un lac souterrain",
                  "Une formation géologique poreuse et perméable contenant de l'eau exploitable",
                  "Une couche imperméable bloquant l'eau",
                  "Un gisement de pétrole en eau profonde"
                ],
                "c": 1,
                "e": "Un aquifère est une roche (sable, gravier, calcaire fissuré) suffisamment poreuse et perméable pour stocker et transmettre de l'eau. Il peut être libre (nappe phréatique) ou captif (sous pression)."
              },
              {
                "q": "De quoi a besoin un gisement de pétrole pour exister ?",
                "opts": [
                  "Uniquement une roche poreuse",
                  "Une roche mère (génération) + migration + réservoir poreux + couverture imperméable + piège géométrique",
                  "Uniquement une faille profonde",
                  "Une roche volcanique comme réservoir"
                ],
                "c": 1,
                "e": "Le système pétrolier complet nécessite ces 5 éléments simultanément. Sans couverture, le pétrole migre vers la surface et s'évapore."
              },
              {
                "q": "La géothermie exploite :",
                "opts": [
                  "L'énergie solaire stockée dans le sol",
                  "La chaleur interne de la Terre (radioactivité + chaleur primordiale)",
                  "Les marées pour chauffer les roches",
                  "Le frottement des plaques tectoniques exclusivement"
                ],
                "c": 1,
                "e": "La Terre produit ~47 TW de chaleur — radioactivité des éléments U, Th, K dans la croûte (~50%) + chaleur primordiale de formation (~50%). Ce flux est exploitable par géothermie."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermédiaire",
        "icon": "🟡",
        "sections": [
          {
            "title": "Sites et Sols Pollués (SSP) et ressources critiques",
            "content": "Les <strong>Sites et Sols Pollués (SSP)</strong> résultent d'activités industrielles passées (métaux lourds, hydrocarbures, solvants chlorés, PFAS). La réhabilitation suit 3 étapes : <strong>diagnostic</strong> (forages, analyses), <strong>évaluation des risques</strong> (IEM, EQRS) et <strong>plan de gestion</strong> (dépollution, confinement, surveillance). Les <strong>minerais critiques</strong> pour la transition énergétique — lithium (batteries), cobalt (EV), néodyme (aimants éoliens), tellure (photovoltaïque) — sont concentrés dans peu de pays, créant des risques géopolitiques. La France dispose de ressources en Li (Massif Central), Ni (Nouvelle-Calédonie) et géothermie profonde (Alsace, Auvergne).",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#f5f0e8\" rx=\"8\"/>\n<text x=\"150\" y=\"15\" fill=\"#5c3d1e\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Minerais critiques (transition énergétique)</text>\n<rect x=\"15\" y=\"25\" width=\"65\" height=\"50\" rx=\"5\" fill=\"#2c6e8a\"/>\n<text x=\"47\" y=\"48\" fill=\"white\" font-size=\"18\" text-anchor=\"middle\">🔋</text>\n<text x=\"47\" y=\"68\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Li / Co</text>\n<rect x=\"90\" y=\"25\" width=\"65\" height=\"50\" rx=\"5\" fill=\"#4a7c59\"/>\n<text x=\"122\" y=\"48\" fill=\"white\" font-size=\"18\" text-anchor=\"middle\">⚡</text>\n<text x=\"122\" y=\"68\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Cu / Si</text>\n<rect x=\"165\" y=\"25\" width=\"65\" height=\"50\" rx=\"5\" fill=\"#b87020\"/>\n<text x=\"197\" y=\"48\" fill=\"white\" font-size=\"18\" text-anchor=\"middle\">🌬️</text>\n<text x=\"197\" y=\"68\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Nd / Dy</text>\n<rect x=\"240\" y=\"25\" width=\"50\" height=\"50\" rx=\"5\" fill=\"#8b1a1a\"/>\n<text x=\"265\" y=\"48\" fill=\"white\" font-size=\"14\" text-anchor=\"middle\">☀️</text>\n<text x=\"265\" y=\"68\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Te / In</text>\n<rect x=\"15\" y=\"90\" width=\"270\" height=\"70\" rx=\"5\" fill=\"white\" stroke=\"#c0392b\" stroke-width=\"1.5\"/>\n<text x=\"150\" y=\"108\" fill=\"#c0392b\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Besoins × 3 à 6 d'ici 2040 (AIE)</text>\n<rect x=\"25\" y=\"115\" width=\"55\" height=\"16\" rx=\"3\" fill=\"#2c6e8a\" opacity=\"0.8\"/>\n<text x=\"52\" y=\"126\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Li × 6</text>\n<rect x=\"88\" y=\"115\" width=\"55\" height=\"16\" rx=\"3\" fill=\"#4a7c59\" opacity=\"0.8\"/>\n<text x=\"115\" y=\"126\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Co × 4</text>\n<rect x=\"151\" y=\"115\" width=\"55\" height=\"16\" rx=\"3\" fill=\"#b87020\" opacity=\"0.8\"/>\n<text x=\"178\" y=\"126\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">REE × 3</text>\n<rect x=\"214\" y=\"115\" width=\"55\" height=\"16\" rx=\"3\" fill=\"#8b1a1a\" opacity=\"0.8\"/>\n<text x=\"241\" y=\"126\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Cu × 3</text>\n</svg>",
            "quiz": [
              {
                "q": "Les PFAS (polyfluoroalkylés) posent un problème environnemental particulier car :",
                "opts": [
                  "Ils se dégradent en 24h",
                  "Ils sont indétectables dans l'eau",
                  "Ils sont extrêmement persistants, mobiles dans les aquifères et toxiques à très faibles concentrations",
                  "Ils ne contaminent que les sols argileux"
                ],
                "c": 2,
                "e": "Les PFAS ('forever chemicals') résistent à la biodégradation. Des concentrations > 0,1 µg/L (seuil OMS) sont détectées autour des bases militaires, aéroports et industries fluorochimiques — leur remédiation est extrêmement coûteuse."
              },
              {
                "q": "Quel minéral est indispensable aux batteries des véhicules électriques ?",
                "opts": [
                  "Le fer",
                  "Le lithium",
                  "Le silicium",
                  "L'aluminium"
                ],
                "c": 1,
                "e": "Le lithium-ion est la chimie dominante des batteries EV. La demande mondiale en Li devrait être multipliée par 6 d'ici 2040. 50% des réserves mondiales se trouvent dans le \"Triangle du lithium\" (Chili, Argentine, Bolivie)."
              },
              {
                "q": "Qu'est-ce qu'une évaluation de risques sanitaires (ERS) sur un site pollué ?",
                "opts": [
                  "Une simple analyse chimique du sol",
                  "Un calcul de la probabilité et de l'acceptabilité du risque pour la santé humaine selon les usages du site",
                  "Un permis de construire",
                  "Un diagnostic visuel de la pollution"
                ],
                "c": 1,
                "e": "L'ERS (méthodologie INERIS/BRGM) quantifie l'exposition aux polluants selon les voies de transfert (inhalation, ingestion, contact dermique) et compare aux valeurs de référence toxicologiques."
              }
            ]
          }
        ]
      },
      {
        "level": "Avancé",
        "icon": "🔴",
        "sections": [
          {
            "title": "Géothermie profonde, CCS et hydrogène géologique",
            "content": "La <strong>géothermie profonde EGS</strong> (Enhanced Geothermal Systems) fracture hydrauliquement le socle granitique pour créer un échangeur de chaleur artificiel — potentiel énorme mais risque de sismicité induite (Basel 2006 : M3,4, arrêt du projet). Le <strong>stockage géologique de CO₂</strong> (CCS) injecte le CO₂ supercritique (P > 7,4 MPa, profondeur > 800 m) dans des aquifères salins ou des réservoirs déplétés — l'intégrité du caprock et la surveillance sont critiques. L'<strong>hydrogène naturel</strong> (H₂ géologique, \"gold hydrogen\") est découvert dans des accumulations en Afrique de l'Ouest, Mali, Russie — formation par serpentinisation : 3FeO + H₂O → Fe₃O₄ + H₂. Potentiel énorme, explorations en cours en France (Lorraine).",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#1e1a14\" rx=\"8\"/>\n<text x=\"150\" y=\"15\" fill=\"#b8933a\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Stockage CO₂ (CCS) — Schéma</text>\n<rect x=\"0\" y=\"30\" width=\"300\" height=\"25\" rx=\"0\" fill=\"#4a7c59\" opacity=\"0.3\"/>\n<text x=\"150\" y=\"47\" fill=\"#4a7c59\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Couverture imperméable (caprock)</text>\n<rect x=\"0\" y=\"55\" width=\"300\" height=\"35\" rx=\"0\" fill=\"#2c6e8a\" opacity=\"0.4\"/>\n<text x=\"150\" y=\"77\" fill=\"#a0d0f0\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Aquifère salin profond (CO₂ supercritique)</text>\n<rect x=\"0\" y=\"90\" width=\"300\" height=\"30\" rx=\"0\" fill=\"#5c3d1e\" opacity=\"0.5\"/>\n<text x=\"150\" y=\"109\" fill=\"#c8a878\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Roche réservoir (porosité 15–30%)</text>\n<path d=\"M80 28 L80 90\" stroke=\"#c0392b\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/>\n<text x=\"65\" y=\"18\" fill=\"#c0392b\" font-size=\"7\" font-family=\"sans-serif\">CO₂ injecté</text>\n<path d=\"M200 55 Q230 65 240 75\" stroke=\"#f0a050\" stroke-width=\"1.5\" fill=\"none\"/>\n<text x=\"240\" y=\"55\" fill=\"#f0a050\" font-size=\"7\" font-family=\"sans-serif\">Piégeage</text>\n<text x=\"240\" y=\"65\" fill=\"#f0a050\" font-size=\"7\" font-family=\"sans-serif\">structural</text>\n<rect x=\"20\" y=\"135\" width=\"80\" height=\"30\" rx=\"4\" fill=\"#b87020\" opacity=\"0.7\"/>\n<text x=\"60\" y=\"153\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Piégeage minéral</text>\n<text x=\"60\" y=\"162\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">(carbonatation)</text>\n<rect x=\"110\" y=\"135\" width=\"80\" height=\"30\" rx=\"4\" fill=\"#7a5c9e\" opacity=\"0.7\"/>\n<text x=\"150\" y=\"153\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Piégeage résiduel</text>\n<text x=\"150\" y=\"162\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">(capillaire)</text>\n<rect x=\"200\" y=\"135\" width=\"80\" height=\"30\" rx=\"4\" fill=\"#4a7c59\" opacity=\"0.7\"/>\n<text x=\"240\" y=\"153\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Dissolution</text>\n<text x=\"240\" y=\"162\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">(eau de form.)</text>\n</svg>",
            "quiz": [
              {
                "q": "Pourquoi le CO₂ doit-il être stocké à plus de 800 m de profondeur ?",
                "opts": [
                  "Pour éviter la congélation du CO₂",
                  "Pour atteindre les conditions supercritiques (P > 7,4 MPa) où le CO₂ est dense et peu flottant",
                  "Pour éviter la contamination des nappes phréatiques superficielles uniquement",
                  "Parce que la réglementation l'impose sans raison physique"
                ],
                "c": 1,
                "e": "Au-delà de 800 m (P > 7,4 MPa, T > 31°C), le CO₂ est supercritique : densité ~600 kg/m³ (proche de l'eau), réduisant sa flottabilité et améliorant la sécurité du stockage à long terme."
              },
              {
                "q": "La serpentinisation peut produire de l'hydrogène naturel via la réaction :",
                "opts": [
                  "SiO₂ + H₂O → Si(OH)₄",
                  "3FeO + H₂O → Fe₃O₄ + H₂",
                  "CaCO₃ → CaO + CO₂",
                  "MgSiO₄ + CO₂ → MgCO₃ + SiO₂"
                ],
                "c": 1,
                "e": "La serpentinisation (hydratation des minéraux ferreux des péridotites) produit de la magnétite, de la chaleur et de l'hydrogène. Des accumulations naturelles de H₂ sont exploitées au Mali (Bourakébougou)."
              },
              {
                "q": "Le principal risque de la géothermie EGS par fracturation hydraulique est :",
                "opts": [
                  "La pollution des nappes phréatiques par les fluides géothermaux",
                  "La sismicité induite lors de la stimulation du réservoir artificiel",
                  "L'explosion du réservoir sous pression",
                  "La contamination radioactive des eaux"
                ],
                "c": 1,
                "e": "Le projet de Bâle (Suisse, 2006) a dû être stoppé après un M3,4 induit par la stimulation — compromettant tout le projet. La surveillance microsismique et les protocoles \"traffic light\" sont maintenant obligatoires."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "risques-amenagement",
    "icon": "⚠️",
    "color": "#c0392b",
    "title": "Risques et aménagement du territoire",
    "desc": "Aléas naturels, géotechnique, topographie, cartographie des risques, PPR",
    "modules": [
      {
        "level": "Débutant",
        "icon": "🟢",
        "sections": [
          {
            "title": "Risques naturels : aléa, enjeux, vulnérabilité",
            "content": "Le <strong>risque naturel</strong> est le produit de l'<strong>aléa</strong> (phénomène naturel dangereux : séisme, inondation, glissement) multiplié par les <strong>enjeux exposés</strong> (population, bâti, infrastructures) et la <strong>vulnérabilité</strong> (fragilité des enjeux). La France est exposée à tous les risques naturels majeurs : inondations (1er risque, 60% des communes), glissements de terrain, séismes (Antilles, Alpes, Pyrénées), avalanches, retrait-gonflement des argiles (RGA, 1er coût assurantiel). Les <strong>PPR</strong> (Plans de Prévention des Risques) délimitent les zones d'aléa et réglementent l'urbanisation.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#fff8f5\" rx=\"8\"/>\n<text x=\"150\" y=\"16\" fill=\"#c0392b\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Triangle du risque</text>\n<polygon points=\"150,30 50,170 250,170\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"2\"/>\n<circle cx=\"150\" cy=\"30\" r=\"22\" fill=\"#c0392b\" opacity=\"0.8\"/>\n<text x=\"150\" y=\"34\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">ALÉA</text>\n<circle cx=\"50\" cy=\"170\" r=\"22\" fill=\"#2c6e8a\" opacity=\"0.8\"/>\n<text x=\"50\" y=\"174\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">ENJEUX</text>\n<circle cx=\"250\" cy=\"170\" r=\"22\" fill=\"#4a7c59\" opacity=\"0.8\"/>\n<text x=\"250\" y=\"171\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">VULNÉRA-</text>\n<text x=\"250\" y=\"180\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">BILITÉ</text>\n<circle cx=\"150\" cy=\"120\" r=\"28\" fill=\"#b87020\" opacity=\"0.85\"/>\n<text x=\"150\" y=\"118\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">RISQUE</text>\n<text x=\"150\" y=\"130\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">= A × E × V</text>\n</svg>",
            "quiz": [
              {
                "q": "La différence entre aléa et risque est :",
                "opts": [
                  "Ils sont synonymes",
                  "L'aléa est le phénomène naturel ; le risque intègre aussi les enjeux humains exposés et leur vulnérabilité",
                  "Le risque est uniquement lié aux bâtiments",
                  "L'aléa se mesure en argent, le risque en probabilité"
                ],
                "c": 1,
                "e": "Cette distinction est fondamentale en gestion des risques — un séisme dans le désert (aléa fort, enjeux nuls) a un risque faible. Le même séisme sous Tokyo (enjeux immenses) est catastrophique."
              },
              {
                "q": "Quel est le premier risque naturel en coût d'indemnisation en France ?",
                "opts": [
                  "Les séismes",
                  "Les avalanches",
                  "Le retrait-gonflement des argiles (RGA) lié aux sécheresses",
                  "Les éruptions volcaniques"
                ],
                "c": 2,
                "e": "Le RGA a coûté environ 1,5 Md€ par an en France entre 2018 et 2022, selon la CCR, contre 375 M€ entre 1995 et 2015. Les argiles gonflantes (smectites) se rétractent en sécheresse (fissures) et gonflent lors de la réhumidification — affectant surtout les maisons individuelles à fondations superficielles."
              },
              {
                "q": "Le PPR (Plan de Prévention des Risques) est :",
                "opts": [
                  "Un plan d'évacuation d'urgence",
                  "Un document d'urbanisme réglementaire délimitant les zones d'aléa et les prescriptions constructives associées",
                  "Une carte topographique des zones inondables",
                  "Un plan de secours post-catastrophe"
                ],
                "c": 1,
                "e": "Le PPR (loi Barnier 1995) a force de servitude d'utilité publique — il s'impose au PLU. Les zones rouges peuvent interdire toute construction nouvelle, les zones bleues imposent des prescriptions techniques."
              }
            ]
          },
          {
            "title": "Les inondations et le ruissellement : comprendre l'aléa hydrologique",
            "content": "Une <strong>inondation</strong> survient quand un cours d'eau (ou le ruissellement urbain) dépasse la capacité d'écoulement normale du terrain. On distingue la <strong>crue de plaine</strong>, montée lente et prévisible d'une rivière qui déborde dans son lit majeur, de la <strong>crue rapide (\"éclair\")</strong>, provoquée par des pluies intenses sur un bassin versant petit ou imperméabilisé, avec une montée des eaux en quelques heures seulement. L'<strong>imperméabilisation des sols</strong> par l'urbanisation aggrave le ruissellement : l'eau qui aurait dû s'infiltrer ruisselle directement vers les points bas, accélérant et amplifiant les crues. La cartographie du <strong>lit majeur</strong> (zone inondable historique d'une rivière) est donc un outil essentiel pour l'aménagement du territoire.",
            "quiz": [
              {
                "q": "Quelle est la principale différence entre une crue de plaine et une crue rapide (\"éclair\") ?",
                "opts": [
                  "La crue de plaine est rapide et imprévisible, la crue rapide est lente",
                  "La crue de plaine monte lentement, la crue rapide monte en quelques heures suite à des pluies intenses",
                  "Elles sont identiques, seul le nom change selon la région",
                  "La crue rapide ne concerne que les zones désertiques"
                ],
                "c": 1,
                "e": "La crue de plaine résulte d'une montée progressive et souvent prévisible des eaux sur un grand bassin versant, tandis que la crue rapide (éclair) survient en quelques heures suite à des précipitations intenses sur un petit bassin ou une zone imperméabilisée."
              },
              {
                "q": "Comment l'urbanisation aggrave-t-elle généralement le risque d'inondation ?",
                "opts": [
                  "En augmentant l'infiltration de l'eau dans le sol",
                  "En imperméabilisant les sols, ce qui accélère le ruissellement vers les points bas",
                  "En réduisant systématiquement les précipitations locales",
                  "En n'ayant aucun effet sur le cycle de l'eau"
                ],
                "c": 1,
                "e": "L'imperméabilisation des sols (bitume, béton, toitures) empêche l'eau de s'infiltrer normalement : elle ruisselle directement en surface, ce qui accélère et amplifie les pics de crue."
              },
              {
                "q": "Qu'est-ce que le lit majeur d'une rivière ?",
                "opts": [
                  "Le chenal permanent où l'eau coule en temps normal",
                  "La zone inondable historique que la rivière occupe lors de crues importantes",
                  "Un ouvrage de protection artificiel contre les crues",
                  "La source de la rivière en amont"
                ],
                "c": 1,
                "e": "Le lit majeur est la zone que la rivière occupe lors des crues importantes, au-delà de son lit mineur habituel — sa cartographie est essentielle pour réglementer l'urbanisation en zone à risque."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermédiaire",
        "icon": "🟡",
        "sections": [
          {
            "title": "Aléa, enjeux, vulnérabilité : formaliser l'équation du risque",
            "content": "L'aléa lui-même se décompose en deux composantes : son <strong>intensité</strong> (accélération sismique, hauteur d'eau, volume d'un glissement) et sa <strong>probabilité d'occurrence</strong> (sa fréquence statistique). Les <strong>enjeux</strong> désignent ce qui est exposé au phénomène (population, bâti, réseaux, activités), tandis que la <strong>vulnérabilité</strong> exprime le degré de dommage attendu pour une intensité donnée : elle se formalise par une <strong>courbe de fragilité</strong>, qui relie l'intensité à une fraction de dommage comprise entre 0 (aucun dégât) et 1 (destruction totale) pour une typologie de bâtiment donnée.<br><br>Le risque résulte alors de la combinaison de ces trois termes, et peut s'exprimer de deux façons complémentaires : le <strong>risque déterministe</strong>, qui évalue les conséquences d'un scénario unique et défavorable (par exemple la crue de référence retenue dans un PPR), et le <strong>risque probabiliste</strong>, qui intègre l'ensemble des scénarios possibles pondérés par leur probabilité pour obtenir une <strong>perte annuelle moyenne attendue</strong>, indicateur de plus en plus utilisé en assurance et en aménagement du territoire pour comparer objectivement des risques de nature différente.",
            "quiz": [
              {
                "q": "En quoi consiste une courbe de fragilité (ou courbe de vulnérabilité) utilisée en analyse du risque ?",
                "opts": [
                  "Elle indique le coût total des travaux de réparation après une catastrophe",
                  "Elle représente la trajectoire géographique d'un phénomène naturel dans le temps",
                  "Elle mesure uniquement la probabilité d'occurrence d'un aléa, indépendamment des enjeux",
                  "Elle relie l'intensité d'un phénomène à la fraction de dommage attendue, entre 0 et 1, pour une typologie de bâtiment donnée"
                ],
                "c": 3,
                "e": "La courbe de fragilité formalise la vulnérabilité : pour une intensité donnée du phénomène, elle donne la fraction de dommage attendue (de 0, aucun dégât, à 1, destruction totale) pour une catégorie de bâti ou d'infrastructure."
              },
              {
                "q": "Quelle est la différence entre risque déterministe et risque probabiliste ?",
                "opts": [
                  "Le risque déterministe évalue un scénario unique défavorable, le risque probabiliste combine tous les scénarios possibles pondérés par leur probabilité",
                  "Le risque déterministe ignore totalement la vulnérabilité, le probabiliste l'intègre toujours",
                  "Le risque déterministe ne s'applique qu'aux séismes, le probabiliste qu'aux inondations",
                  "Les deux notions sont strictement équivalentes et interchangeables"
                ],
                "c": 0,
                "e": "Le risque déterministe se concentre sur un scénario de référence (souvent le plus défavorable retenu), tandis que le risque probabiliste agrège l'ensemble des scénarios possibles pour produire un indicateur comme la perte annuelle moyenne attendue."
              },
              {
                "q": "L'intensité et la probabilité d'occurrence sont deux composantes de quel terme de l'équation du risque ?",
                "opts": [
                  "Le facteur de sécurité",
                  "L'aléa",
                  "Les enjeux",
                  "La vulnérabilité"
                ],
                "c": 1,
                "e": "L'aléa décrit le phénomène naturel lui-même à travers son intensité physique (hauteur d'eau, accélération, etc.) et sa fréquence d'occurrence statistique, indépendamment de ce qui est exposé (enjeux) ou de sa fragilité (vulnérabilité)."
              }
            ]
          },
          {
            "title": "Périodes de retour et cartes d'aléa probabilistes",
            "content": "La <strong>période de retour</strong> T d'un événement est l'intervalle de temps moyen séparant deux occurrences d'une intensité égale ou supérieure ; elle s'estime par ajustement d'une loi statistique aux valeurs extrêmes (loi de Gumbel pour les débits de crue) sur les séries historiques et paléo-enregistrées. Elle ne garantit jamais qu'un événement ne se reproduira pas avant T années : la probabilité qu'il survienne au moins une fois sur n années vaut <strong>P = 1 − (1 − 1/T)ⁿ</strong>. Ainsi, une crue centennale (T = 100 ans) a environ <strong>26 %</strong> de chances de survenir au moins une fois sur 30 ans, loin d'être négligeable pour un prêt immobilier de cette durée.<br><br>En matière sismique, l'Eurocode 8 définit l'<strong>accélération de référence</strong> d'une zone pour une période de retour de <strong>475 ans</strong>, soit une probabilité de dépassement de 10 % sur 50 ans (durée de vie conventionnelle d'un bâtiment). Les cartes d'aléa des <strong>PPR</strong> combinent un scénario de référence probabiliste (souvent l'événement centennal) avec les données historiques et géomorphologiques disponibles, pour délimiter des zones de risque faible, moyen ou fort conditionnant les règles de construction.",
            "quiz": [
              {
                "q": "Une crue de période de retour 100 ans (crue centennale) a quelle probabilité approximative de survenir au moins une fois sur une période de 30 ans ?",
                "opts": [
                  "Environ 26 %",
                  "Environ 100 %",
                  "Environ 3 %",
                  "Environ 50 %"
                ],
                "c": 0,
                "e": "Avec P = 1 − (1 − 1/100)³⁰ ≈ 1 − 0,74 ≈ 0,26, soit environ 26 % : une période de retour de 100 ans ne signifie donc pas 'un événement tous les 100 ans exactement', mais une probabilité annuelle de 1 %."
              },
              {
                "q": "Selon l'Eurocode 8, l'accélération sismique de référence d'une zone correspond à une période de retour de :",
                "opts": [
                  "50 ans",
                  "475 ans",
                  "1 000 ans",
                  "100 ans"
                ],
                "c": 1,
                "e": "L'Eurocode 8 retient une période de retour de 475 ans pour l'accélération de référence, ce qui équivaut à une probabilité de dépassement de 10 % sur 50 ans, durée de vie conventionnelle d'un bâtiment courant."
              },
              {
                "q": "Sur quoi une carte d'aléa probabiliste utilisée dans un PPR s'appuie-t-elle principalement ?",
                "opts": [
                  "Sur le prix moyen de l'immobilier dans la zone concernée",
                  "Sur la seule couleur du sol observée par satellite",
                  "Sur un scénario de référence statistique (par exemple l'événement centennal), croisé avec les données historiques et géomorphologiques disponibles",
                  "Uniquement sur l'avis d'experts sans données historiques"
                ],
                "c": 2,
                "e": "Les cartes d'aléa des PPR combinent un scénario de référence probabiliste (ex. crue centennale) avec l'analyse des événements historiques et des indices géomorphologiques pour délimiter des zones de risque faible, moyen ou fort."
              }
            ]
          },
          {
            "title": "Les plans de prévention des risques (PPR) : de l'aléa à la réglementation",
            "content": "Un <strong>plan de prévention des risques (PPR)</strong> est un document réglementaire français qui traduit la connaissance d'un aléa (inondation, mouvement de terrain, séisme...) en <strong>règles d'urbanisme opposables</strong>. À partir d'une carte d'aléa, le PPR délimite des <strong>zonages</strong> : zone rouge où la construction est généralement interdite, zone bleue où elle est autorisée sous conditions (prescriptions techniques), zone blanche non réglementée. Annexé au plan local d'urbanisme (PLU), le PPR s'impose directement aux autorisations de construire : un permis de construire peut être refusé, ou soumis à des prescriptions (surélévation, fondations renforcées), sur son seul fondement. C'est l'outil qui fait le lien entre la science du risque et la décision d'aménagement.",
            "quiz": [
              {
                "q": "À quoi sert un plan de prévention des risques (PPR) ?",
                "opts": [
                  "À mesurer scientifiquement la magnitude des séismes",
                  "À traduire la connaissance d'un aléa en règles d'urbanisme opposables",
                  "À financer la reconstruction après une catastrophe",
                  "À prévoir la météo à court terme"
                ],
                "c": 1,
                "e": "Le PPR traduit une carte d'aléa en règles d'urbanisme concrètes, opposables aux autorisations de construire, faisant le lien entre connaissance scientifique du risque et aménagement du territoire."
              },
              {
                "q": "Que signifie généralement un classement en zone rouge dans un PPR ?",
                "opts": [
                  "La construction y est libre et sans condition",
                  "La construction y est généralement interdite en raison d'un aléa fort",
                  "C'est une zone sans aucun aléa identifié",
                  "C'est une zone réservée aux espaces verts uniquement"
                ],
                "c": 1,
                "e": "La zone rouge d'un PPR correspond typiquement à un aléa fort où la construction nouvelle est généralement interdite, afin de ne pas exposer de nouveaux enjeux au risque."
              },
              {
                "q": "Sur quoi un refus de permis de construire peut-il légalement s'appuyer, concernant les risques naturels ?",
                "opts": [
                  "Uniquement sur l'avis esthétique du maire",
                  "Sur les prescriptions du PPR applicable à la parcelle",
                  "Sur la couleur du bâti prévu",
                  "Sur aucun document réglementaire, c'est une décision libre"
                ],
                "c": 1,
                "e": "Le PPR, une fois approuvé, est directement opposable : il peut fonder légalement un refus de permis de construire ou imposer des prescriptions techniques spécifiques."
              }
            ]
          }
        ]
      },
      {
        "level": "Avancé",
        "icon": "🔴",
        "sections": [
          {
            "title": "Microzonage sismique et effets de site",
            "content": "Un même séisme peut provoquer des dégâts très différents selon la géologie locale : c'est l'<strong>effet de site</strong>. Le contraste d'impédance entre sédiments meubles et substratum rocheux amplifie et allonge la durée des vibrations. On estime la fréquence de résonance d'une couche meuble par l'approximation du quart d'onde : <strong>f₀ = Vs / (4H)</strong>, Vs étant la vitesse des ondes de cisaillement et H l'épaisseur de la couche. Le séisme de Mexico (1985, M 8,1), épicentre à ~400 km, a été amplifié d'un facteur 4 à 5 dans les argiles lacustres du centre-ville, avec des destructions sélectives sur les bâtiments dont la fréquence propre coïncidait avec celle du sol.<br><br>Pour cartographier ces effets sans attendre un séisme, la méthode <strong>H/V</strong> exploite le bruit de fond sismique ambiant pour estimer f₀ en tout point. Le <strong>microzonage sismique</strong> croise ces classes de réponse — définies par le <strong>Vs30</strong> de l'Eurocode 8 (vitesse moyenne sur les 30 premiers mètres, classes A à E) — avec l'aléa régional, pour produire une carte d'amplification qui calibre localement les spectres de dimensionnement.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#f3efe8\"/><rect x=\"40\" y=\"140\" width=\"320\" height=\"70\" fill=\"#d9c79a\" stroke=\"#7a5c2e\"/><text x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" fill=\"#4a3a18\" font-family=\"sans-serif\">sédiments meubles (Vs faible, épaisseur H)</text><rect x=\"40\" y=\"210\" width=\"320\" height=\"25\" fill=\"#5c5c5c\"/><text x=\"200\" y=\"227\" text-anchor=\"middle\" font-size=\"10\" fill=\"white\" font-family=\"sans-serif\">substratum rocheux (Vs élevée)</text><path d=\"M60,140 Q90,100 60,60 Q30,30 60,10\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"2\"/><text x=\"65\" y=\"30\" font-size=\"10\" fill=\"#8b1a1a\" font-family=\"sans-serif\">onde amplifiée en surface</text><line x1=\"300\" y1=\"235\" x2=\"300\" y2=\"140\" stroke=\"#1e3a5c\" stroke-width=\"1.2\" marker-end=\"url(#arr)\"/><text x=\"310\" y=\"175\" font-size=\"10\" fill=\"#1e3a5c\" font-family=\"sans-serif\">H</text></svg>",
            "quiz": [
              {
                "q": "Qu'est-ce qu'un effet de site en sismologie ?",
                "opts": [
                  "Une technique de forage utilisée pour l'exploration pétrolière",
                  "Une méthode de renforcement parasismique des bâtiments existants",
                  "Un phénomène qui ne se produit que sur le lieu exact de l'épicentre",
                  "Une modification de l'amplitude et de la durée des vibrations sismiques due à la géologie locale (sédiments meubles vs substratum rocheux)"
                ],
                "c": 3,
                "e": "L'effet de site désigne l'amplification et l'allongement des vibrations sismiques provoqués par le contraste d'impédance entre des sédiments meubles en surface et le substratum rocheux sous-jacent, indépendamment de la distance à l'épicentre."
              },
              {
                "q": "Pourquoi le séisme de Mexico (1985) a-t-il causé des destructions sélectives à environ 400 km de son épicentre ?",
                "opts": [
                  "Parce que tous les bâtiments de la ville avaient la même fréquence propre",
                  "Parce que les argiles lacustres du centre-ville ont amplifié les vibrations d'un facteur 4 à 5, en résonance avec certains bâtiments",
                  "Parce que le séisme a généré un tsunami ayant atteint la ville",
                  "Parce que l'épicentre s'est déplacé progressivement vers la capitale"
                ],
                "c": 1,
                "e": "Le contraste d'impédance entre les argiles lacustres meubles et le substratum a amplifié fortement les vibrations, avec des dégâts concentrés sur les immeubles dont la fréquence propre coïncidait avec la fréquence de résonance du sol."
              },
              {
                "q": "Que mesure la méthode H/V (Horizontal-to-Vertical Spectral Ratio) utilisée en microzonage sismique ?",
                "opts": [
                  "La fréquence de résonance du sol à partir du bruit de fond sismique ambiant, sans attendre un séisme",
                  "La profondeur du foyer sismique en kilomètres",
                  "La résistance mécanique du béton armé des bâtiments",
                  "La magnitude exacte du prochain séisme attendu"
                ],
                "c": 0,
                "e": "La méthode H/V exploite les vibrations ambiantes (bruit de fond) pour estimer la fréquence de résonance f₀ d'un site, ce qui permet de cartographier les effets de site sans nécessiter l'enregistrement d'un séisme réel."
              }
            ]
          },
          {
            "title": "Cartographie des mouvements de terrain et du retrait-gonflement des argiles dans les PPR",
            "content": "La méthodologie française de cartographie des mouvements de terrain dans les <strong>PPR</strong> combine trois approches : l'<strong>inventaire historique</strong> des événements passés (base de données nationale BDMvt), l'<strong>analyse géomorphologique</strong> (repérage sur photographies aériennes et données LiDAR des cicatrices, niveaux et bourrelets révélant des glissements anciens) et la <strong>modélisation géotechnique</strong>, qui calcule le facteur de sécurité d'une pente en croisant sa géométrie, les propriétés mécaniques des terrains et les conditions hydrogéologiques, pour produire un zonage en aléa faible, moyen ou fort.<br><br>Le <strong>retrait-gonflement des argiles</strong> (RGA) constitue à lui seul le premier poste d'indemnisation catastrophes naturelles hors inondation en France, avec plus de 10 milliards d'euros de sinistres cumulés depuis 1989. Sa cartographie, produite par le BRGM, croise la <strong>minéralogie argileuse</strong> (proportion d'argiles gonflantes comme la smectite) avec l'exposition à l'alternance de cycles secs et humides, pour établir un indice d'aléa faible/moyen/fort par commune. Depuis la loi ELAN (2020), toute construction ou vente de maison individuelle en zone d'aléa moyen ou fort impose une étude géotechnique préalable (mission G1 puis G2), afin d'adapter la profondeur des fondations au retrait-gonflement attendu.",
            "quiz": [
              {
                "q": "Sur quelles trois approches repose la méthodologie française de cartographie des mouvements de terrain dans les PPR ?",
                "opts": [
                  "La seule imagerie satellite en très haute résolution",
                  "Uniquement la modélisation numérique par intelligence artificielle",
                  "L'inventaire historique, l'analyse géomorphologique et la modélisation géotechnique du facteur de sécurité",
                  "Le seul témoignage des riverains sans données instrumentales"
                ],
                "c": 2,
                "e": "Cette méthodologie combine les événements historiques recensés (BDMvt), la lecture géomorphologique du relief (photos aériennes, LiDAR) et des calculs géotechniques de stabilité pour produire un zonage d'aléa fiable."
              },
              {
                "q": "Pourquoi le retrait-gonflement des argiles (RGA) est-il considéré comme le premier poste d'indemnisation catastrophes naturelles hors inondation en France ?",
                "opts": [
                  "Parce qu'il provoque systématiquement l'effondrement total des bâtiments concernés",
                  "Parce qu'il ne touche qu'un très petit nombre de communes isolées",
                  "Parce qu'il a généré plus de 10 milliards d'euros de sinistres cumulés depuis 1989, en raison de l'alternance de cycles secs et humides sur les argiles gonflantes",
                  "Parce qu'il n'est couvert par aucune assurance, ce qui gonfle artificiellement les statistiques"
                ],
                "c": 2,
                "e": "Le RGA endommage les fondations par des mouvements différentiels du sol liés à l'alternance retrait (sécheresse) et gonflement (humidité) des argiles, un phénomène diffus mais très coûteux à l'échelle nationale, plus de 10 milliards d'euros depuis 1989."
              },
              {
                "q": "Depuis la loi ELAN (2020), quelle obligation s'applique à la construction d'une maison individuelle en zone d'aléa RGA moyen ou fort ?",
                "opts": [
                  "Une autorisation spéciale du ministère de l'Environnement",
                  "Une interdiction totale de construire dans ces zones",
                  "Une étude géotechnique préalable (missions G1 puis G2) pour adapter la profondeur des fondations",
                  "Le seul recours à des fondations en bois"
                ],
                "c": 2,
                "e": "La loi ELAN impose depuis 2020 une étude géotechnique (G1 puis G2) avant toute construction ou vente de maison individuelle dans une zone d'aléa RGA moyen ou fort, afin d'adapter la conception des fondations au risque local."
              }
            ]
          },
          {
            "title": "La vulnérabilité sismique du bâti et les normes parasismiques",
            "content": "La <strong>vulnérabilité sismique</strong> d'un bâtiment décrit sa propension à subir des dommages pour un niveau de secousse donné : elle dépend de sa structure (béton armé, maçonnerie chaînée, ossature bois), de sa régularité en plan et en élévation, et de la qualité de sa construction. Les <strong>normes parasismiques</strong> (en Europe, l'<strong>Eurocode 8</strong>) fixent des exigences de conception selon la zone de sismicité et la catégorie d'importance du bâtiment (habitation, hôpital, caserne de pompiers) : elles imposent notamment une ductilité suffisante pour dissiper l'énergie sismique sans effondrement brutal, même si des dommages structurels sont acceptés. Le risque sismique global résultant du croisement aléa × vulnérabilité × enjeux explique pourquoi deux séismes de même magnitude peuvent avoir des conséquences humaines radicalement différentes selon le pays touché.",
            "quiz": [
              {
                "q": "De quoi dépend principalement la vulnérabilité sismique d'un bâtiment ?",
                "opts": [
                  "Uniquement de sa couleur extérieure",
                  "De sa structure, sa régularité géométrique et la qualité de sa construction",
                  "Uniquement de son altitude au-dessus du niveau de la mer",
                  "Du nombre d'occupants présents au moment du séisme"
                ],
                "c": 1,
                "e": "La vulnérabilité sismique dépend de facteurs structurels intrinsèques au bâtiment : type de structure, régularité en plan et en élévation, qualité d'exécution — indépendamment de l'aléa sismique lui-même."
              },
              {
                "q": "Que vise principalement l'Eurocode 8 pour un bâtiment courant en zone sismique ?",
                "opts": [
                  "Garantir l'absence totale de dommages, même structurels",
                  "Assurer une ductilité suffisante pour éviter l'effondrement brutal, en acceptant des dommages structurels",
                  "Interdire toute construction en zone sismique",
                  "Ne réglementer que la hauteur maximale des bâtiments"
                ],
                "c": 1,
                "e": "L'Eurocode 8 vise avant tout la protection des vies humaines : pour un bâtiment courant, l'objectif est d'éviter l'effondrement (dissipation ductile de l'énergie), tout en acceptant que la structure soit endommagée."
              },
              {
                "q": "Pourquoi deux séismes de magnitude identique peuvent-ils causer des dégâts humains très différents selon le pays ?",
                "opts": [
                  "Parce que la magnitude varie en réalité selon le pays",
                  "Parce que le risque global dépend aussi de la vulnérabilité du bâti et des enjeux exposés, pas seulement de l'aléa",
                  "Parce que les lois de la physique diffèrent d'un pays à l'autre",
                  "Parce que seule la profondeur du foyer compte, jamais la magnitude"
                ],
                "c": 1,
                "e": "Le risque résulte du croisement aléa × vulnérabilité × enjeux : à aléa sismique égal, un pays avec un bâti mal construit et une forte densité de population subira des conséquences bien plus lourdes qu'un pays aux normes parasismiques strictes."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "petrole-gisements",
    "icon": "🛢️",
    "color": "#b8860b",
    "title": "Géologie Pétrolière et Gisements",
    "desc": "Roche mère, migration, pièges et réservoirs : comprendre la formation des gisements d'hydrocarbures",
    "modules": [
      {
        "level": "Découverte",
        "icon": "🟢",
        "sections": [
          {
            "title": "D'où vient le pétrole ?",
            "content": "Le pétrole et le gaz naturel proviennent de la <strong>matière organique</strong> (plancton, algues microscopiques) accumulée au fond d'anciennes mers ou lacs, mélangée à des sédiments fins. Enfouie progressivement sous des couches de plus en plus épaisses, cette matière organique subit, sur des <strong>millions d'années</strong>, une hausse de température et de pression qui la transforme lentement en pétrole et en gaz — un peu comme une soupe organique qui mijoterait très lentement dans un four naturel souterrain. La roche riche en matière organique où se produit cette transformation est appelée <strong>roche mère</strong>.",
            "svg": "<svg viewBox=\"0 0 300 220\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"220\" fill=\"#eaf2f5\" rx=\"8\"/>\n<rect x=\"0\" y=\"0\" width=\"300\" height=\"34\" fill=\"#7fb8cc\"/>\n<text x=\"150\" y=\"21\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Mer ancienne — plancton &amp; algues</text>\n<rect x=\"0\" y=\"34\" width=\"300\" height=\"40\" fill=\"#8a9e5e\"/>\n<text x=\"150\" y=\"58\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Boue organique déposée au fond</text>\n<rect x=\"0\" y=\"74\" width=\"300\" height=\"45\" fill=\"#6b5636\"/>\n<text x=\"150\" y=\"100\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Enfouissement — quelques millions d'années</text>\n<rect x=\"0\" y=\"119\" width=\"300\" height=\"50\" fill=\"#3b2a1a\"/>\n<text x=\"150\" y=\"147\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Chaleur + pression → transformation</text>\n<rect x=\"0\" y=\"169\" width=\"300\" height=\"51\" fill=\"#1a1a1a\"/>\n<text x=\"150\" y=\"192\" fill=\"#f0a050\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Roche mère + pétrole/gaz</text>\n<circle cx=\"70\" cy=\"205\" r=\"4\" fill=\"#c8860d\"/><circle cx=\"150\" cy=\"208\" r=\"4\" fill=\"#c8860d\"/><circle cx=\"225\" cy=\"205\" r=\"4\" fill=\"#c8860d\"/>\n<line x1=\"282\" y1=\"10\" x2=\"282\" y2=\"210\" stroke=\"#555\" stroke-width=\"1.5\" marker-end=\"url(#arr1)\"/>\n<text x=\"286\" y=\"115\" fill=\"#555\" font-size=\"7\" font-family=\"sans-serif\" transform=\"rotate(90 286 115)\">Profondeur / Temps</text>\n<defs><marker id=\"arr1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#555\"/></marker></defs>\n</svg>",
            "quiz": [
              {
                "q": "Quelle est la matière première à l'origine du pétrole ?",
                "opts": [
                  "Des débris de roches volcaniques",
                  "De la matière organique (plancton, algues) accumulée dans les sédiments",
                  "Du sel marin cristallisé",
                  "Des cendres issues d'éruptions"
                ],
                "c": 1,
                "e": "Le pétrole provient de la transformation de matière organique (plancton, algues) piégée dans des sédiments fins riches en carbone."
              },
              {
                "q": "Sur quelle échelle de temps se forme le pétrole dans le sous-sol ?",
                "opts": [
                  "Quelques années à quelques décennies",
                  "Quelques siècles",
                  "Des millions d'années",
                  "Quelques heures, lors d'un séisme"
                ],
                "c": 2,
                "e": "La transformation de la matière organique en hydrocarbures est un processus très lent, qui se déroule typiquement sur plusieurs millions d'années sous l'effet de l'enfouissement."
              },
              {
                "q": "Comment appelle-t-on la roche riche en matière organique où se forment le pétrole et le gaz ?",
                "opts": [
                  "La roche réservoir",
                  "La roche mère",
                  "La roche de couverture",
                  "La roche magmatique"
                ],
                "c": 1,
                "e": "La roche mère est une roche sédimentaire fine (souvent une argile ou un schiste) riche en matière organique, où se produit la génération du pétrole et du gaz."
              }
            ]
          },
          {
            "title": "Les bassins sédimentaires : berceaux du pétrole",
            "content": "Un <strong>bassin sédimentaire</strong> est une vaste dépression de la croûte terrestre où s'accumulent, sur des millions d'années, d'épaisses piles de sédiments. C'est dans ces bassins que se réunissent les trois ingrédients indispensables à la formation du pétrole : une <strong>roche mère</strong> riche en matière organique, un enfouissement suffisant pour la chauffer, et une histoire géologique assez longue et stable pour que le pétrole formé migre et s'accumule sans être détruit. Tous les bassins sédimentaires ne sont pas pétroliers : il faut la bonne combinaison de sédimentation, de température et de temps — c'est pourquoi l'exploration commence toujours par une étude approfondie du bassin dans son ensemble, avant de cibler un prospect précis.",
            "quiz": [
              {
                "q": "Qu'est-ce qu'un bassin sédimentaire ?",
                "opts": [
                  "Une chaîne de montagnes récente",
                  "Une vaste dépression de la croûte où s'accumulent d'épaisses piles de sédiments",
                  "Un type de roche magmatique",
                  "Un gisement de pétrole déjà découvert"
                ],
                "c": 1,
                "e": "Un bassin sédimentaire est une zone de subsidence de la croûte terrestre qui accumule des sédiments sur de longues périodes, créant les conditions nécessaires à la formation d'hydrocarbures."
              },
              {
                "q": "Pourquoi tous les bassins sédimentaires ne contiennent-ils pas de pétrole ?",
                "opts": [
                  "Parce que le pétrole ne se forme que dans les océans actuels",
                  "Parce qu'il faut la bonne combinaison de roche mère, d'enfouissement et de temps géologique",
                  "Parce que seuls les bassins situés sous un désert en contiennent",
                  "Parce que le pétrole nécessite obligatoirement la présence de volcans actifs"
                ],
                "c": 1,
                "e": "La formation du pétrole nécessite une roche mère riche en matière organique, un enfouissement suffisant pour la chauffer, et une histoire géologique stable permettant la migration et la préservation des hydrocarbures — tous les bassins ne réunissent pas ces conditions."
              },
              {
                "q": "Par quoi commence généralement l'exploration pétrolière dans une nouvelle région ?",
                "opts": [
                  "Le forage direct d'un puits d'exploitation",
                  "L'étude d'ensemble du bassin sédimentaire avant de cibler un prospect précis",
                  "La construction d'une raffinerie",
                  "L'achat de droits d'exploitation sans étude géologique"
                ],
                "c": 1,
                "e": "L'exploration démarre toujours par une compréhension régionale du bassin sédimentaire (son histoire, ses roches mères potentielles) avant de resserrer la recherche sur des prospects précis susceptibles de contenir un piège pétrolier."
              }
            ]
          }
        ]
      },
      {
        "level": "Lycée / Prépa",
        "icon": "🔵",
        "sections": [
          {
            "title": "De la roche mère au réservoir : la migration",
            "content": "Une fois formés dans la roche mère, le pétrole et le gaz sont plus légers que l'eau qui remplit les pores des roches environnantes : ils ont donc tendance à <strong>remonter</strong>, un peu comme des gouttes d'huile qui remontent dans un verre d'eau. Ce déplacement, appelé <strong>migration</strong>, se fait d'abord hors de la roche mère (migration primaire), puis à travers des roches poreuses et perméables (migration secondaire), jusqu'à ce que les hydrocarbures rencontrent une <strong>roche de couverture</strong> imperméable qui bloque leur ascension. Ils s'accumulent alors dans une <strong>roche réservoir</strong> poreuse, sous cette couverture, au sein d'une configuration géologique appelée <strong>piège</strong>.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#f4f0e6\" rx=\"8\"/>\n<rect x=\"0\" y=\"0\" width=\"300\" height=\"30\" fill=\"#4a4a4a\"/>\n<text x=\"150\" y=\"19\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Couverture imperméable</text>\n<path d=\"M0 60 Q150 30 300 60 L300 30 Q150 5 0 30 Z\" fill=\"#4a4a4a\" opacity=\"0.9\"/>\n<path d=\"M40 90 Q150 65 260 90 Q150 115 40 90 Z\" fill=\"#d9b26a\" stroke=\"#8B6914\" stroke-width=\"1\"/>\n<text x=\"150\" y=\"93\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Réservoir (piège)</text>\n<rect x=\"0\" y=\"150\" width=\"300\" height=\"50\" fill=\"#2b2216\"/>\n<text x=\"150\" y=\"178\" fill=\"#f0a050\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Roche mère (génération)</text>\n<path d=\"M60 150 C55 130 70 115 90 100\" stroke=\"#c8860d\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#arr2)\"/>\n<path d=\"M150 150 C150 130 150 118 150 108\" stroke=\"#c8860d\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#arr2)\"/>\n<path d=\"M230 150 C232 130 220 115 205 100\" stroke=\"#c8860d\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#arr2)\"/>\n<text x=\"150\" y=\"145\" fill=\"#8b5a2b\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\" font-style=\"italic\">migration (flottabilité)</text>\n<defs><marker id=\"arr2\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#c8860d\"/></marker></defs>\n</svg>",
            "quiz": [
              {
                "q": "Pourquoi le pétrole et le gaz migrent-ils vers le haut dans le sous-sol ?",
                "opts": [
                  "Parce qu'ils sont plus légers (moins denses) que l'eau interstitielle",
                  "Parce que la Terre tourne sur elle-même",
                  "Parce que la pression atmosphérique les attire",
                  "Parce que les failles les repoussent systématiquement vers la surface"
                ],
                "c": 0,
                "e": "Le pétrole et le gaz étant moins denses que l'eau qui sature les roches, ils remontent par flottabilité à travers les roches poreuses jusqu'à être bloqués par une couverture imperméable."
              },
              {
                "q": "Quel rôle joue la roche de couverture dans un gisement ?",
                "opts": [
                  "Elle génère le pétrole",
                  "Elle stocke le pétrole dans ses pores",
                  "Elle bloque la migration en formant un écran imperméable au-dessus du réservoir",
                  "Elle sert uniquement à dater le gisement"
                ],
                "c": 2,
                "e": "La roche de couverture est imperméable : elle empêche les hydrocarbures ayant migré de continuer à remonter, ce qui permet leur accumulation dans le réservoir sous-jacent."
              },
              {
                "q": "Que signifie l'expression « migration secondaire » ?",
                "opts": [
                  "Le déplacement des hydrocarbures à travers les roches poreuses et perméables, depuis leur lieu d'expulsion de la roche mère jusqu'au piège",
                  "Le second forage réalisé sur un même gisement",
                  "La migration des populations humaines liée à l'exploitation pétrolière",
                  "Le déplacement du pétrole après extraction, dans les pipelines"
                ],
                "c": 0,
                "e": "La migration secondaire correspond au trajet des hydrocarbures à travers les roches poreuses et perméables, après leur expulsion (migration primaire) hors de la roche mère, jusqu'au piège."
              }
            ]
          },
          {
            "title": "Le réservoir : une éponge géante",
            "content": "La <strong>roche réservoir</strong> se comporte comme une éponge géante : elle doit être <strong>poreuse</strong> (elle contient de nombreux petits espaces vides entre ses grains ou ses cristaux, capables de stocker des fluides) et <strong>perméable</strong> (ces espaces sont connectés entre eux, ce qui permet aux fluides de circuler). Les grès (roches sédimentaires détritiques à grains de sable) et certains calcaires fissurés ou récifaux sont les roches réservoir les plus courantes. À l'intérieur du réservoir, les fluides se répartissent selon leur densité : le <strong>gaz</strong> (le plus léger) au sommet, le <strong>pétrole</strong> au milieu, et l'<strong>eau</strong> (la plus dense) à la base.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"190\" fill=\"#efe6d3\" rx=\"8\"/>\n<text x=\"150\" y=\"16\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Roche réservoir (grès) — vue rapprochée</text>\n<g fill=\"#c8a878\" stroke=\"#8B6914\" stroke-width=\"1\">\n<circle cx=\"45\" cy=\"60\" r=\"22\"/><circle cx=\"95\" cy=\"55\" r=\"20\"/><circle cx=\"145\" cy=\"65\" r=\"24\"/>\n<circle cx=\"200\" cy=\"55\" r=\"21\"/><circle cx=\"250\" cy=\"62\" r=\"20\"/>\n<circle cx=\"55\" cy=\"110\" r=\"23\"/><circle cx=\"110\" cy=\"115\" r=\"21\"/><circle cx=\"165\" cy=\"108\" r=\"22\"/>\n<circle cx=\"215\" cy=\"118\" r=\"20\"/><circle cx=\"260\" cy=\"112\" r=\"21\"/>\n<circle cx=\"80\" cy=\"160\" r=\"21\"/><circle cx=\"135\" cy=\"163\" r=\"22\"/><circle cx=\"190\" cy=\"160\" r=\"20\"/><circle cx=\"240\" cy=\"163\" r=\"21\"/>\n</g>\n<circle cx=\"120\" cy=\"88\" r=\"6\" fill=\"#1a3a5c\" opacity=\"0.85\"/>\n<circle cx=\"180\" cy=\"90\" r=\"5\" fill=\"#1a3a5c\" opacity=\"0.85\"/>\n<circle cx=\"70\" cy=\"135\" r=\"5\" fill=\"#c8860d\"/>\n<circle cx=\"150\" cy=\"135\" r=\"6\" fill=\"#c8860d\"/>\n<circle cx=\"225\" cy=\"138\" r=\"5\" fill=\"#c8860d\"/>\n<path d=\"M20 90 Q150 100 280 88\" stroke=\"#1a3a5c\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"3,3\" marker-end=\"url(#arr3)\"/>\n<text x=\"150\" y=\"182\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">grains = porosité · espaces reliés = perméabilité</text>\n<defs><marker id=\"arr3\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L5,0 L2.5,5 z\" fill=\"#1a3a5c\"/></marker></defs>\n</svg>",
            "quiz": [
              {
                "q": "Quelle est la différence entre porosité et perméabilité ?",
                "opts": [
                  "La porosité mesure le volume de vides, la perméabilité mesure la capacité de ces vides à laisser circuler les fluides",
                  "Ce sont deux termes strictement synonymes",
                  "La porosité concerne le gaz, la perméabilité concerne le pétrole",
                  "La perméabilité est toujours supérieure à la porosité en valeur numérique"
                ],
                "c": 0,
                "e": "La porosité est le pourcentage d'espace vide dans la roche (capacité de stockage), tandis que la perméabilité décrit la connectivité de ces vides, donc la facilité avec laquelle les fluides peuvent s'y déplacer."
              },
              {
                "q": "Quelles roches constituent les réservoirs pétroliers les plus fréquents ?",
                "opts": [
                  "Les granites et les basaltes massifs",
                  "Les grès et certains calcaires poreux ou fissurés",
                  "Les argiles compactes imperméables",
                  "Les roches métamorphiques comme le gneiss"
                ],
                "c": 1,
                "e": "Les grès (grains de sable cimentés) et les calcaires poreux, fissurés ou récifaux offrent la porosité et la perméabilité nécessaires pour stocker et laisser circuler les hydrocarbures."
              },
              {
                "q": "Dans un réservoir contenant du gaz, du pétrole et de l'eau, comment ces fluides se répartissent-ils ?",
                "opts": [
                  "Le gaz en haut, le pétrole au milieu, l'eau en bas",
                  "L'eau en haut, le pétrole au milieu, le gaz en bas",
                  "Un mélange homogène des trois fluides",
                  "Le pétrole en haut, l'eau et le gaz mélangés en bas"
                ],
                "c": 0,
                "e": "La répartition se fait par densité décroissante du bas vers le haut : l'eau (la plus dense) en bas, le pétrole au-dessus, et le gaz (le plus léger) au sommet du réservoir."
              }
            ]
          }
        ]
      },
      {
        "level": "Licence",
        "icon": "🟠",
        "sections": [
          {
            "title": "Les principaux types de pièges pétroliers",
            "content": "Un <strong>piège</strong> est une configuration géologique qui arrête la migration des hydrocarbures et permet leur accumulation. On distingue notamment le <strong>piège anticlinal</strong> (les couches sont plissées vers le haut en forme de dôme, et les hydrocarbures s'accumulent au sommet de ce pli sous la couverture), le <strong>piège de faille</strong> (une faille juxtapose une couche imperméable contre le réservoir, bloquant la migration latérale), le <strong>piège stratigraphique</strong> (un changement latéral de nature de la roche, ou une discordance, fait disparaître la perméabilité du réservoir sur son parcours) et le <strong>piège lié à un dôme de sel</strong> (une masse de sel, plus légère que les roches environnantes, remonte et déforme les couches, créant des pièges autour et au-dessus d'elle).",
            "svg": "<svg viewBox=\"0 0 300 240\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"240\" fill=\"#f4f0e6\" rx=\"8\"/>\n<!-- anticlinal -->\n<g>\n<rect x=\"6\" y=\"16\" width=\"138\" height=\"98\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1\"/>\n<path d=\"M6 70 Q75 30 144 70\" stroke=\"#4a4a4a\" stroke-width=\"3\" fill=\"none\"/>\n<path d=\"M6 90 Q75 55 144 90\" stroke=\"#8B6914\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M20 78 Q75 48 130 78 Q75 66 20 78 Z\" fill=\"#c8860d\"/>\n<text x=\"75\" y=\"108\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">1. Piège anticlinal</text>\n</g>\n<!-- fault trap -->\n<g>\n<rect x=\"156\" y=\"16\" width=\"138\" height=\"98\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1\"/>\n<path d=\"M156 40 L225 40 L225 100 L294 100\" stroke=\"#4a4a4a\" stroke-width=\"3\" fill=\"none\"/>\n<path d=\"M156 62 L225 62 L225 110\" stroke=\"#8B6914\" stroke-width=\"2\" fill=\"none\"/>\n<line x1=\"225\" y1=\"16\" x2=\"225\" y2=\"114\" stroke=\"#c0392b\" stroke-width=\"2\"/>\n<path d=\"M200 50 L225 50 L225 60 L200 60 Z\" fill=\"#c8860d\"/>\n<text x=\"225\" y=\"108\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">2. Piège de faille</text>\n</g>\n<!-- stratigraphic -->\n<g>\n<rect x=\"6\" y=\"126\" width=\"138\" height=\"98\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1\"/>\n<path d=\"M6 170 L100 170 L144 150\" stroke=\"#4a4a4a\" stroke-width=\"3\" fill=\"none\"/>\n<path d=\"M6 190 L90 190 L144 172\" stroke=\"#8B6914\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M40 172 L90 172 L90 188 L40 188 Z\" fill=\"#c8860d\"/>\n<text x=\"75\" y=\"218\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">3. Piège stratigraphique</text>\n</g>\n<!-- salt dome -->\n<g>\n<rect x=\"156\" y=\"126\" width=\"138\" height=\"98\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1\"/>\n<path d=\"M225 220 C215 190 215 150 225 140 C235 150 235 190 225 220 Z\" fill=\"#e6d9f0\" stroke=\"#812b92\" stroke-width=\"1.5\"/>\n<path d=\"M156 200 Q195 195 210 190\" stroke=\"#4a4a4a\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M240 190 Q265 195 294 200\" stroke=\"#4a4a4a\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M195 188 Q205 178 212 172 L212 190 Z\" fill=\"#c8860d\"/>\n<text x=\"225\" y=\"218\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">4. Dôme de sel</text>\n</g>\n</svg>",
            "quiz": [
              {
                "q": "Dans un piège anticlinal, où s'accumulent préférentiellement les hydrocarbures ?",
                "opts": [
                  "Au fond de la structure plissée",
                  "Au sommet du pli, sous la couverture imperméable",
                  "Uniquement le long de la faille bordière",
                  "À l'extérieur du pli, dans les roches encaissantes"
                ],
                "c": 1,
                "e": "Dans un pli anticlinal (convexe vers le haut), les hydrocarbures, plus légers que l'eau, migrent et s'accumulent au point le plus haut de la structure, retenus par la couverture."
              },
              {
                "q": "Qu'est-ce qui caractérise un piège de faille ?",
                "opts": [
                  "Une faille met en contact latéral une roche imperméable et le réservoir, bloquant la migration",
                  "L'absence totale de faille dans la structure",
                  "Un pli symétrique sans aucune cassure",
                  "Une roche magmatique injectée dans le réservoir"
                ],
                "c": 0,
                "e": "Dans un piège de faille, le déplacement le long de la faille place une couche imperméable face au réservoir, ce qui arrête la migration latérale des hydrocarbures."
              },
              {
                "q": "Comment se forme un piège associé à un dôme de sel ?",
                "opts": [
                  "Le sel, moins dense que les roches encaissantes, remonte et déforme les couches, créant des pièges autour de lui",
                  "Le sel dissout la roche réservoir et crée ainsi de la porosité",
                  "Le sel agit uniquement comme roche mère génératrice d'hydrocarbures",
                  "Le sel bloque toute migration à l'échelle du bassin"
                ],
                "c": 0,
                "e": "Le sel a une densité plus faible que la plupart des roches sédimentaires : il remonte lentement (diapirisme), déformant et fracturant les couches sus-jacentes, ce qui crée des pièges variés en périphérie et au sommet du dôme."
              }
            ]
          },
          {
            "title": "L'exploration sismique : voir sous la surface",
            "content": "Avant de forer, les géologues utilisent la <strong>sismique réflexion</strong> pour imager le sous-sol : une source (camion vibrant, canon à air en mer) envoie des ondes qui se réfléchissent partiellement à chaque limite entre deux couches de roches différentes, un peu comme un <strong>sonar</strong> qui cartographierait les couches sous nos pieds. Ces échos sont enregistrés par des capteurs (géophones ou hydrophones) puis traités informatiquement pour reconstituer une coupe du sous-sol, révélant plis, failles et pièges potentiels. Cette méthode réduit le risque et le coût de l'exploration en orientant le choix des sites de forage, mais seul un <strong>forage</strong> peut confirmer la présence effective d'hydrocarbures.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#eaf2f5\" rx=\"8\"/>\n<rect x=\"0\" y=\"30\" width=\"300\" height=\"8\" fill=\"#2c6e8a\"/>\n<circle cx=\"150\" cy=\"18\" r=\"8\" fill=\"#c0392b\"/>\n<text x=\"150\" y=\"10\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">source vibratoire</text>\n<g stroke=\"#2c6e8a\" stroke-width=\"1\" fill=\"none\" opacity=\"0.7\">\n<path d=\"M150 26 Q110 60 60 95\"/><path d=\"M150 26 Q130 65 100 105\"/><path d=\"M150 26 Q150 65 150 110\"/>\n<path d=\"M150 26 Q170 65 200 105\"/><path d=\"M150 26 Q190 60 240 95\"/>\n</g>\n<rect x=\"0\" y=\"95\" width=\"300\" height=\"30\" fill=\"#c8a878\"/>\n<rect x=\"0\" y=\"125\" width=\"300\" height=\"30\" fill=\"#8a6a3e\"/>\n<rect x=\"0\" y=\"155\" width=\"300\" height=\"30\" fill=\"#5c3d1e\"/>\n<path d=\"M0 118 Q150 108 300 120\" stroke=\"#3b2a1a\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"2,2\"/>\n<g stroke=\"#c0392b\" stroke-width=\"1\" fill=\"none\" opacity=\"0.6\">\n<path d=\"M60 95 Q90 65 130 30\"/><path d=\"M150 110 Q150 70 150 30\"/><path d=\"M240 95 Q210 65 170 30\"/>\n</g>\n<g fill=\"#3b2a1a\">\n<rect x=\"10\" y=\"17\" width=\"3\" height=\"10\"/><rect x=\"45\" y=\"17\" width=\"3\" height=\"10\"/><rect x=\"80\" y=\"17\" width=\"3\" height=\"10\"/>\n<rect x=\"220\" y=\"17\" width=\"3\" height=\"10\"/><rect x=\"255\" y=\"17\" width=\"3\" height=\"10\"/><rect x=\"290\" y=\"17\" width=\"3\" height=\"10\"/>\n</g>\n<text x=\"150\" y=\"192\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">ondes réfléchies aux limites de couches → image du sous-sol</text>\n</svg>",
            "quiz": [
              {
                "q": "Sur quel principe physique repose la sismique réflexion ?",
                "opts": [
                  "La mesure du champ magnétique terrestre",
                  "La réflexion partielle des ondes envoyées dans le sol aux limites entre couches de roches différentes",
                  "La détection de la radioactivité naturelle des roches",
                  "La mesure directe de la température du sous-sol"
                ],
                "c": 1,
                "e": "Une partie de l'énergie des ondes émises se réfléchit à chaque contact entre deux couches de propriétés différentes ; l'analyse de ces échos permet de reconstituer la géométrie du sous-sol."
              },
              {
                "q": "Que permet principalement la sismique réflexion en exploration pétrolière ?",
                "opts": [
                  "De confirmer avec certitude la présence de pétrole sans forage",
                  "D'imager les structures du sous-sol (plis, failles, pièges) pour orienter le forage",
                  "De mesurer directement la composition chimique du pétrole",
                  "De remplacer totalement le besoin de forer"
                ],
                "c": 1,
                "e": "La sismique donne une image des structures géologiques en profondeur, ce qui permet de cibler les zones les plus favorables ; seul le forage peut ensuite confirmer la présence réelle d'hydrocarbures."
              },
              {
                "q": "Quel est l'intérêt économique principal de la sismique avant de forer ?",
                "opts": [
                  "Elle est obligatoire sur le plan réglementaire uniquement",
                  "Elle permet de réduire le risque et le coût de l'exploration en ciblant les meilleurs sites",
                  "Elle remplace l'analyse des échantillons de roche",
                  "Elle permet de calculer directement le prix de vente du baril"
                ],
                "c": 1,
                "e": "En révélant les structures les plus favorables avant de forer, la sismique diminue le nombre de forages infructueux, ce qui réduit fortement le coût global de l'exploration."
              }
            ]
          }
        ]
      },
      {
        "level": "Master / Ingénieur",
        "icon": "🟣",
        "sections": [
          {
            "title": "Le système pétrolier : une approche intégrée",
            "content": "Le concept de <strong>système pétrolier</strong> décrit l'ensemble des éléments et processus nécessaires à la formation d'un gisement : une roche mère suffisamment riche en matière organique (mesurée par le <strong>carbone organique total</strong>, ou COT), portée à une maturation thermique suffisante pour générer des hydrocarbures. Selon le type de <strong>kérogène</strong> (type I, II ou III, qui dépend de la nature de la matière organique d'origine), la roche mère entre dans la <strong>fenêtre à huile</strong> (environ 60–120 °C) puis, à plus grande profondeur et température, dans la <strong>fenêtre à gaz</strong>. Un système pétrolier complet exige aussi que la génération, la migration et la formation du piège soient correctement <strong>synchronisées dans le temps</strong> : un piège qui se forme après que les hydrocarbures ont déjà migré ailleurs reste vide.",
            "svg": "<svg viewBox=\"0 0 300 210\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"210\" fill=\"#f4f0e6\" rx=\"8\"/>\n<line x1=\"55\" y1=\"15\" x2=\"55\" y2=\"185\" stroke=\"#555\" stroke-width=\"1\"/>\n<line x1=\"55\" y1=\"185\" x2=\"285\" y2=\"185\" stroke=\"#555\" stroke-width=\"1\"/>\n<text x=\"10\" y=\"30\" fill=\"#555\" font-size=\"7\" font-family=\"sans-serif\">peu</text>\n<text x=\"10\" y=\"180\" fill=\"#555\" font-size=\"7\" font-family=\"sans-serif\">enfoui</text>\n<text x=\"160\" y=\"200\" fill=\"#555\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Température croissante →</text>\n<rect x=\"55\" y=\"60\" width=\"230\" height=\"45\" fill=\"#8a9e5e\" opacity=\"0.55\"/>\n<text x=\"170\" y=\"82\" fill=\"#2b3a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Fenêtre à huile (~60–120 °C)</text>\n<rect x=\"55\" y=\"105\" width=\"230\" height=\"45\" fill=\"#c0392b\" opacity=\"0.45\"/>\n<text x=\"170\" y=\"130\" fill=\"#5c1a12\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Fenêtre à gaz (&gt;120 °C)</text>\n<path d=\"M55 40 C120 45 170 70 200 100 C230 130 250 150 270 165\" stroke=\"#1a1a1a\" stroke-width=\"2.5\" fill=\"none\"/>\n<text x=\"70\" y=\"45\" fill=\"#1a1a1a\" font-size=\"7\" font-family=\"sans-serif\">immature</text>\n<text x=\"245\" y=\"172\" fill=\"#1a1a1a\" font-size=\"7\" font-family=\"sans-serif\">surmature</text>\n<circle cx=\"150\" cy=\"80\" r=\"3.5\" fill=\"#c8860d\"/>\n<circle cx=\"205\" cy=\"118\" r=\"3.5\" fill=\"#c8860d\"/>\n</svg>",
            "quiz": [
              {
                "q": "Que mesure le carbone organique total (COT) d'une roche mère ?",
                "opts": [
                  "Sa perméabilité",
                  "Sa richesse en matière organique, donc son potentiel générateur d'hydrocarbures",
                  "Sa teneur en sel",
                  "Sa résistance mécanique"
                ],
                "c": 1,
                "e": "Le COT quantifie la proportion de matière organique dans la roche ; plus il est élevé, plus le potentiel de génération d'hydrocarbures de la roche mère est important."
              },
              {
                "q": "Que se passe-t-il lorsqu'une roche mère franchit la fenêtre à huile pour atteindre des profondeurs et températures plus élevées ?",
                "opts": [
                  "Elle redevient immature",
                  "Elle entre dans la fenêtre à gaz, où le kérogène restant se craque en gaz",
                  "Elle se transforme instantanément en roche réservoir",
                  "Elle perd toute sa matière organique sans production d'hydrocarbures"
                ],
                "c": 1,
                "e": "Au-delà d'un certain seuil thermique, le craquage thermique se poursuit et transforme préférentiellement la matière organique restante en gaz : c'est la fenêtre à gaz."
              },
              {
                "q": "Pourquoi le facteur « timing » (synchronisation) est-il essentiel dans un système pétrolier ?",
                "opts": [
                  "Il ne joue aucun rôle si la roche mère est riche",
                  "Le piège doit exister avant ou pendant la migration des hydrocarbures pour pouvoir les retenir",
                  "Il concerne uniquement la vitesse de forage",
                  "Il déterminera uniquement la couleur du pétrole produit"
                ],
                "c": 1,
                "e": "Si le piège se forme après que la migration a déjà eu lieu, les hydrocarbures se sont dispersés ou ont atteint la surface : sans synchronisation entre génération, migration et formation du piège, aucune accumulation ne peut se conserver."
              }
            ]
          },
          {
            "title": "Ressources conventionnelles et non conventionnelles",
            "content": "Dans un gisement <strong>conventionnel</strong>, les hydrocarbures ont migré hors de la roche mère et se sont accumulés dans une roche réservoir poreuse et perméable, piégée sous une couverture — un puits vertical classique suffit alors à les produire. Dans les ressources <strong>non conventionnelles</strong> (huile et gaz de schiste), les hydrocarbures restent piégés directement dans la roche mère elle-même (souvent une argile ou un schiste très peu perméable), qui joue alors à la fois le rôle de roche mère et de réservoir. Leur exploitation nécessite un <strong>forage horizontal</strong> pour maximiser le contact avec la couche, associé à une <strong>fracturation hydraulique</strong> (injection d'eau, de sable et d'additifs sous haute pression) qui crée un réseau de fractures artificielles pour permettre l'écoulement des fluides. Ces techniques, développées à grande échelle notamment dans le bassin Permien (États-Unis) ou la formation Vaca Muerta (Argentine), ont profondément modifié le marché mondial des hydrocarbures, tout en soulevant des débats environnementaux (consommation d'eau, sismicité induite, gestion des eaux usées).",
            "svg": "<svg viewBox=\"0 0 300 210\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"210\" fill=\"#eaf2f5\" rx=\"8\"/>\n<line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"200\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n<text x=\"75\" y=\"18\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Conventionnel</text>\n<text x=\"225\" y=\"18\" font-size=\"8\" text-anchor=\"middle\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Non conventionnel</text>\n<rect x=\"10\" y=\"30\" width=\"130\" height=\"16\" fill=\"#4a4a4a\"/>\n<path d=\"M15 60 Q75 40 135 60 Q75 78 15 60 Z\" fill=\"#c8860d\"/>\n<rect x=\"10\" y=\"90\" width=\"130\" height=\"90\" fill=\"#2b2216\"/>\n<line x1=\"60\" y1=\"30\" x2=\"60\" y2=\"65\" stroke=\"#555\" stroke-width=\"4\"/>\n<text x=\"75\" y=\"150\" fill=\"#f0a050\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">roche mère</text>\n<text x=\"75\" y=\"72\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">réservoir classique</text>\n<rect x=\"160\" y=\"90\" width=\"130\" height=\"90\" fill=\"#2b2216\"/>\n<text x=\"225\" y=\"112\" fill=\"#f0a050\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">roche mère = réservoir</text>\n<line x1=\"225\" y1=\"30\" x2=\"225\" y2=\"130\" stroke=\"#555\" stroke-width=\"4\"/>\n<line x1=\"180\" y1=\"130\" x2=\"270\" y2=\"130\" stroke=\"#555\" stroke-width=\"4\"/>\n<g stroke=\"#c0392b\" stroke-width=\"1.5\">\n<line x1=\"190\" y1=\"122\" x2=\"190\" y2=\"140\"/><line x1=\"205\" y1=\"122\" x2=\"205\" y2=\"140\"/>\n<line x1=\"245\" y1=\"122\" x2=\"245\" y2=\"140\"/><line x1=\"260\" y1=\"122\" x2=\"260\" y2=\"140\"/>\n</g>\n<text x=\"225\" y=\"160\" fill=\"#c0392b\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">fractures induites</text>\n<text x=\"75\" y=\"195\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">puits vertical + piège</text>\n<text x=\"225\" y=\"195\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">forage horizontal + fracturation</text>\n</svg>",
            "quiz": [
              {
                "q": "Quelle est la différence fondamentale entre un gisement conventionnel et un gisement non conventionnel de type schiste ?",
                "opts": [
                  "Dans le non conventionnel, la roche mère joue aussi le rôle de réservoir, sans migration significative vers un piège distinct",
                  "Le non conventionnel ne contient jamais de matière organique",
                  "Le conventionnel ne nécessite jamais de roche de couverture",
                  "Le non conventionnel se forme uniquement en mer profonde"
                ],
                "c": 0,
                "e": "Dans les ressources non conventionnelles de type schiste, les hydrocarbures restent piégés dans la roche mère elle-même, très peu perméable, au lieu d'avoir migré vers une roche réservoir distincte comme dans un gisement conventionnel."
              },
              {
                "q": "Pourquoi la fracturation hydraulique est-elle nécessaire pour exploiter le gaz ou l'huile de schiste ?",
                "opts": [
                  "Pour augmenter artificiellement la perméabilité d'une roche naturellement très peu perméable",
                  "Pour transformer chimiquement le gaz en pétrole",
                  "Pour créer la matière organique nécessaire à la génération",
                  "Pour remplacer entièrement le besoin de forer"
                ],
                "c": 0,
                "e": "La roche mère des gisements de schiste étant très peu perméable, il faut créer un réseau de fractures artificielles (par injection sous pression) pour permettre aux hydrocarbures de s'écouler jusqu'au puits."
              },
              {
                "q": "Pourquoi combine-t-on souvent forage horizontal et fracturation hydraulique dans l'exploitation des schistes ?",
                "opts": [
                  "Le forage horizontal maximise la longueur de contact avec la couche mère peu épaisse, augmentant la surface exposée aux fractures créées",
                  "Le forage horizontal sert uniquement à réduire les coûts de transport en surface",
                  "Cette combinaison est utilisée uniquement pour l'exploration sismique",
                  "Le forage horizontal remplace la nécessité d'une roche mère riche en matière organique"
                ],
                "c": 0,
                "e": "Comme les couches de schiste productrices sont souvent fines mais étendues latéralement, un puits horizontal permet de rester plus longtemps dans la couche cible, ce qui augmente la surface totale traitée par la fracturation hydraulique."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ingenierie-forage",
    "icon": "🏗️",
    "color": "#37474f",
    "title": "Ingénierie Pétrolière",
    "desc": "Forage, tubage, BOP, diagraphies et complétion : comprendre comment on construit, sécurise et met en production un puits pétrolier",
    "modules": [
      {
        "level": "Découverte",
        "icon": "🟢",
        "sections": [
          {
            "title": "Forer un puits : le principe du forage rotary",
            "content": "Une plate-forme de forage fait tourner un long train de tiges d'acier — la <strong>garniture de forage</strong> — au bout duquel un <strong>trépan</strong> attaque la roche en profondeur. Mais la rotation seule ne suffirait pas : un fluide appelé <strong>boue de forage</strong> circule en circuit fermé, un peu comme un système sanguin. Elle descend par l'intérieur des tiges, traverse le trépan, puis remonte à la surface par l'espace entre les tiges et la paroi du puits (l'<strong>espace annulaire</strong>), en entraînant avec elle les débris de roche. Cette boue remplit en réalité <strong>quatre fonctions</strong> à la fois : évacuer les débris vers la surface, contrôler la pression du sous-sol, refroidir et lubrifier le trépan, et stabiliser les parois du trou.",
            "svg": "<svg viewBox=\"0 0 300 220\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"220\" fill=\"#eef2f0\" rx=\"8\"/><rect x=\"0\" y=\"90\" width=\"300\" height=\"130\" fill=\"#d9c9a3\"/><line x1=\"0\" y1=\"90\" x2=\"300\" y2=\"90\" stroke=\"#8a6a3e\" stroke-width=\"2\"/><polygon points=\"120,15 180,15 168,80 132,80\" fill=\"none\" stroke=\"#4a4a4a\" stroke-width=\"2\"/><rect x=\"140\" y=\"90\" width=\"24\" height=\"120\" fill=\"#6b6b6b\"/><line x1=\"152\" y1=\"80\" x2=\"152\" y2=\"205\" stroke=\"#2c2c2c\" stroke-width=\"5\"/><polygon points=\"144,205 160,205 152,218\" fill=\"#1a1a1a\"/><rect x=\"20\" y=\"150\" width=\"55\" height=\"32\" fill=\"#2c6e8a\" rx=\"4\"/><text x=\"47\" y=\"170\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Pompe à boue</text><rect x=\"225\" y=\"150\" width=\"60\" height=\"32\" fill=\"#8a9e5e\" rx=\"4\"/><text x=\"255\" y=\"167\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"white\" font-family=\"sans-serif\">Tamis vibrant</text><text x=\"255\" y=\"177\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"white\" font-family=\"sans-serif\">(retour boue)</text><path d=\"M75 158 L140 158\" stroke=\"#2c6e8a\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#iefA1)\"/><path d=\"M164 158 L225 158\" stroke=\"#8b5a2b\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#iefA2)\"/><path d=\"M147 100 L147 178\" stroke=\"#2c6e8a\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#iefA1)\"/><path d=\"M159 178 L159 100\" stroke=\"#8b5a2b\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#iefA2)\"/><text x=\"105\" y=\"150\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#2c6e8a\" font-family=\"sans-serif\">boue propre</text><text x=\"195\" y=\"150\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#8b5a2b\" font-family=\"sans-serif\">boue + débris</text><defs><marker id=\"iefA1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#2c6e8a\"/></marker><marker id=\"iefA2\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#8b5a2b\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "Comment appelle-t-on l'ensemble des tiges d'acier qui relient la surface au trépan ?",
                "opts": [
                  "Le tubing",
                  "La garniture de forage (train de tiges)",
                  "Le casing",
                  "Le BOP"
                ],
                "c": 1,
                "e": "La garniture de forage est le train de tiges d'acier qui transmet la rotation depuis la surface jusqu'au trépan, en profondeur."
              },
              {
                "q": "Par où remonte la boue chargée de débris de roche jusqu'à la surface ?",
                "opts": [
                  "Par l'espace annulaire, entre les tiges et la paroi du puits",
                  "Par un second trou de forage indépendant",
                  "Elle ne remonte jamais, elle reste au fond",
                  "Par l'intérieur des tiges, comme à la descente"
                ],
                "c": 0,
                "e": "La boue descend à l'intérieur des tiges, traverse le trépan, puis remonte à la surface par l'espace annulaire en entraînant les débris de roche (cuttings)."
              },
              {
                "q": "Quelle affirmation décrit correctement une fonction de la boue de forage ?",
                "opts": [
                  "Elle stabilise les parois du puits et évacue les débris de roche vers la surface",
                  "Elle sert uniquement à lubrifier les tiges en surface avant le forage",
                  "Elle remplace le casing dans les puits peu profonds",
                  "Elle n'est injectée qu'une fois le forage terminé"
                ],
                "c": 0,
                "e": "Parmi ses quatre fonctions, la boue stabilise les parois du trou et remonte les débris ; elle joue aussi un rôle de refroidissement du trépan et de contrôle de la pression."
              }
            ]
          },
          {
            "title": "Les fluides de forage : la boue, alliée invisible du foreur",
            "content": "Le <strong>fluide de forage</strong> (ou \"boue\") est injecté en continu dans le puits pendant le forage : il remonte en surface en emportant les <strong>déblais de roche</strong> découpés par l'outil, refroidit et lubrifie le trépan, et exerce une pression hydrostatique qui contient les fluides de la formation pour éviter une éruption incontrôlée. Sa <strong>densité</strong> est ajustée avec précision : trop faible, elle ne contient pas la pression du réservoir ; trop forte, elle peut fracturer la roche et provoquer des pertes de boue. Une boue à base d'eau est la plus courante et la plus simple à gérer sur le plan environnemental ; une boue à l'huile offre de meilleures performances techniques dans certaines formations difficiles, au prix d'une gestion des déchets plus stricte.",
            "quiz": [
              {
                "q": "Quel est le premier rôle du fluide de forage lorsqu'il remonte en surface ?",
                "opts": [
                  "Remplacer le tubage du puits",
                  "Évacuer les déblais de roche découpés par l'outil",
                  "Produire directement le pétrole",
                  "Mesurer la température du réservoir"
                ],
                "c": 1,
                "e": "En circulant en continu, le fluide de forage remonte en surface en entraînant avec lui les déblais de roche coupés par le trépan, nettoyant ainsi le fond du puits en permanence."
              },
              {
                "q": "Pourquoi la densité du fluide de forage doit-elle être ajustée avec précision ?",
                "opts": [
                  "Pour des raisons purement esthétiques",
                  "Pour contenir la pression de formation sans fracturer la roche par une pression trop élevée",
                  "Parce qu'elle n'a aucun effet sur la sécurité du puits",
                  "Pour accélérer artificiellement la vitesse de forage sans autre conséquence"
                ],
                "c": 1,
                "e": "Une densité trop faible ne contient pas la pression des fluides de formation (risque d'éruption), tandis qu'une densité trop forte peut fracturer la roche et provoquer des pertes de boue dans la formation."
              },
              {
                "q": "Quel avantage principal présente une boue à base d'eau par rapport à une boue à l'huile ?",
                "opts": [
                  "Une meilleure lubrification dans toutes les formations sans exception",
                  "Une gestion environnementale plus simple",
                  "Un coût toujours plus élevé",
                  "Une densité impossible à ajuster"
                ],
                "c": 1,
                "e": "La boue à base d'eau est généralement plus simple et moins coûteuse à gérer sur le plan environnemental que la boue à l'huile, même si cette dernière offre parfois de meilleures performances techniques dans des formations difficiles."
              }
            ]
          }
        ]
      },
      {
        "level": "Lycée / Prépa",
        "icon": "🔵",
        "sections": [
          {
            "title": "Le tubage et la cimentation : bâtir un puits solide",
            "content": "Le forage progresse par étapes : après chaque intervalle, un tube d'acier (le <strong>casing</strong>) est descendu puis <strong>cimenté</strong> contre la paroi, avant de poursuivre plus profond avec un diamètre plus étroit — d'où l'aspect télescopique du puits terminé. Cette stratégie n'est pas qu'une question de solidité mécanique : chaque tubage isole une zone géologique problématique (une nappe d'eau à protéger, une formation instable, une zone à pression anormale) avant que le forage n'attaque la suivante avec une boue plus dense. Le <strong>ciment</strong>, injecté dans l'espace annulaire entre le casing et la roche, remplit un double rôle : il fixe mécaniquement le tube et surtout il assure l'<strong>étanchéité</strong> entre les couches traversées, empêchant les fluides de migrer d'une formation à l'autre le long du puits.",
            "svg": "<svg viewBox=\"0 0 260 260\" style=\"width:100%;max-width:260px;display:block;margin:12px auto\"><rect width=\"260\" height=\"260\" fill=\"#f4f0e6\" rx=\"8\"/><circle cx=\"130\" cy=\"130\" r=\"110\" fill=\"#c9b896\" stroke=\"#8a6a3e\" stroke-width=\"1\"/><circle cx=\"130\" cy=\"130\" r=\"80\" fill=\"#9aa89a\" stroke=\"#5c6b5c\" stroke-width=\"1\"/><circle cx=\"130\" cy=\"130\" r=\"63\" fill=\"#5c5c5c\" stroke=\"#2c2c2c\" stroke-width=\"1\"/><circle cx=\"130\" cy=\"130\" r=\"50\" fill=\"#2c6e8a\"/><line x1=\"130\" y1=\"130\" x2=\"232\" y2=\"70\" stroke=\"#3b2a1a\" stroke-width=\"0.8\"/><text x=\"175\" y=\"55\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Formation (roche)</text><line x1=\"130\" y1=\"130\" x2=\"200\" y2=\"196\" stroke=\"#3b2a1a\" stroke-width=\"0.8\"/><text x=\"205\" y=\"210\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Ciment</text><line x1=\"130\" y1=\"130\" x2=\"180\" y2=\"213\" stroke=\"#3b2a1a\" stroke-width=\"0.8\"/><text x=\"185\" y=\"228\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Casing (acier)</text><text x=\"130\" y=\"133\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Fluide</text><text x=\"130\" y=\"20\" text-anchor=\"middle\" font-size=\"8\" fill=\"#3b2a1a\" font-family=\"sans-serif\" font-weight=\"bold\">Coupe radiale du puits cimenté</text></svg>",
            "quiz": [
              {
                "q": "Que pompe-t-on dans l'espace annulaire entre le casing et la paroi du puits ?",
                "opts": [
                  "De l'air comprimé",
                  "Du ciment",
                  "Du sable calibré seul",
                  "De la boue légère uniquement"
                ],
                "c": 1,
                "e": "Le ciment est injecté dans l'espace annulaire entre le casing et la formation ; il fixe le tube et assure l'étanchéité entre les couches traversées."
              },
              {
                "q": "Quel est l'intérêt principal de la stratégie de tubage télescopique (diamètre décroissant avec la profondeur) ?",
                "opts": [
                  "Réduire le poids total de l'appareil de forage",
                  "Isoler successivement les zones géologiques problématiques avant de poursuivre plus profond avec une boue adaptée",
                  "Permettre l'installation de plusieurs trépans en même temps",
                  "Éviter d'avoir à cimenter le puits"
                ],
                "c": 1,
                "e": "Chaque tubage isole une zone à risque (nappe, formation instable, pression anormale) rencontrée avant de continuer plus profond avec une densité de boue adaptée à la zone suivante."
              },
              {
                "q": "Quel risque la cimentation permet-elle d'éviter entre deux formations traversées par le puits ?",
                "opts": [
                  "La migration de fluides d'une formation à l'autre le long du puits",
                  "L'augmentation de la température du sous-sol",
                  "La formation de kérogène dans le casing",
                  "La corrosion du trépan"
                ],
                "c": 0,
                "e": "Un ciment bien réparti crée une barrière étanche continue qui empêche les fluides de circuler verticalement le long du casing, d'une formation à une autre."
              }
            ]
          },
          {
            "title": "Le contrôle du puits : BOP et culture de la sécurité",
            "content": "Le <strong>contrôle du puits</strong> repose d'abord sur un équilibre des pressions : tant que la pression exercée par la colonne de boue (qui dépend de sa densité) reste supérieure à la pression des fluides contenus dans la roche, aucun fluide de formation ne peut entrer dans le puits — c'est la <strong>barrière primaire</strong>. Si cet équilibre est rompu (formation plus pressurisée que prévu, perte de boue...), un afflux incontrôlé de fluide appelé <strong>venue</strong> peut se produire. Le <strong>BOP</strong> (Blowout Preventer), empilement de vannes hydrauliques installé en tête de puits, constitue alors la <strong>barrière secondaire</strong> : il peut fermer hermétiquement l'espace annulaire, voire sectionner et obturer le puits en quelques secondes. Cette logique de <strong>double barrière indépendante</strong>, vérifiée avant toute opération sensible, est au cœur de la culture de sécurité de l'industrie — un rappel que la marge d'erreur, dans ce métier, est réduite.",
            "svg": "<svg viewBox=\"0 0 220 260\" style=\"width:100%;max-width:220px;display:block;margin:12px auto\"><rect width=\"220\" height=\"260\" fill=\"#eaf2f5\" rx=\"8\"/><line x1=\"0\" y1=\"40\" x2=\"220\" y2=\"40\" stroke=\"#8a6a3e\" stroke-width=\"2\"/><text x=\"110\" y=\"30\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Plancher de forage</text><rect x=\"100\" y=\"10\" width=\"20\" height=\"230\" fill=\"#2c2c2c\"/><rect x=\"55\" y=\"60\" width=\"110\" height=\"35\" fill=\"#c0392b\" stroke=\"#7a1f16\" stroke-width=\"1.5\"/><text x=\"110\" y=\"81\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Obturateur annulaire</text><rect x=\"55\" y=\"100\" width=\"110\" height=\"35\" fill=\"#8b8b8b\" stroke=\"#4a4a4a\" stroke-width=\"1.5\"/><text x=\"110\" y=\"121\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Mâchoires (pipe rams)</text><rect x=\"55\" y=\"140\" width=\"110\" height=\"35\" fill=\"#4a4a4a\" stroke=\"#1a1a1a\" stroke-width=\"1.5\"/><text x=\"110\" y=\"161\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"white\" font-family=\"sans-serif\">Mâchoires obturatrices</text><rect x=\"55\" y=\"180\" width=\"110\" height=\"30\" fill=\"#2c6e8a\" stroke=\"#1a3a5c\" stroke-width=\"1.5\"/><text x=\"110\" y=\"199\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Tête de puits</text><line x1=\"35\" y1=\"117\" x2=\"55\" y2=\"117\" stroke=\"#c0392b\" stroke-width=\"2\" marker-end=\"url(#iefB1)\"/><line x1=\"185\" y1=\"117\" x2=\"165\" y2=\"117\" stroke=\"#c0392b\" stroke-width=\"2\" marker-end=\"url(#iefB1)\"/><text x=\"110\" y=\"240\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Fermeture en quelques secondes en cas de venue</text><defs><marker id=\"iefB1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#c0392b\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "Que représente la « barrière primaire » dans le contrôle d'un puits en cours de forage ?",
                "opts": [
                  "Le BOP, fermé en permanence pendant le forage",
                  "La pression hydrostatique de la colonne de boue, supérieure à la pression de formation",
                  "Le casing de production",
                  "Le tubing installé après la mise en production"
                ],
                "c": 1,
                "e": "La barrière primaire est l'équilibre des pressions : la densité de la boue est choisie pour que sa pression hydrostatique dépasse la pression des fluides de formation."
              },
              {
                "q": "Que se passe-t-il lors d'une « venue » (kick) ?",
                "opts": [
                  "Un afflux incontrôlé de fluide de formation entre dans le puits car l'équilibre des pressions est rompu",
                  "Le trépan remonte automatiquement à la surface",
                  "La boue devient plus dense sans aucune intervention",
                  "Le casing se dilate sous l'effet de la température"
                ],
                "c": 0,
                "e": "Une venue survient quand la pression de formation dépasse localement la pression exercée par la boue, permettant à un fluide de formation de pénétrer dans le puits."
              },
              {
                "q": "Pourquoi la double barrière indépendante (boue + BOP) est-elle un principe central de la sécurité en forage ?",
                "opts": [
                  "Elle garantit qu'une défaillance unique ne suffit pas à provoquer un accident majeur",
                  "Elle permet de forer deux fois plus vite",
                  "Elle remplace la nécessité de cimenter le casing",
                  "Elle sert uniquement à réduire les coûts de forage"
                ],
                "c": 0,
                "e": "En exigeant deux barrières indépendantes (contrôle par la boue, puis BOP en secours), l'industrie s'assure qu'une seule défaillance ne conduit pas directement à un accident majeur."
              }
            ]
          }
        ]
      },
      {
        "level": "Licence",
        "icon": "🟠",
        "sections": [
          {
            "title": "Les diagraphies : lire le sous-sol à travers un câble",
            "content": "Une fois le puits foré, des outils de mesure sont descendus au bout d'un câble (ou intégrés à la garniture) pour enregistrer en continu les propriétés physiques des roches traversées : ce sont les <strong>diagraphies</strong>. Le <strong>gamma-ray</strong> mesure la radioactivité naturelle des roches, plus élevée dans les argiles que dans les grès ou les carbonates propres — il permet de distinguer les couches réservoirs des barrières imperméables. La <strong>résistivité</strong> exploite un contraste physique essentiel : l'eau salée conduit bien le courant électrique, alors que le pétrole et le gaz sont isolants ; une zone très résistive dans un réservoir poreux est donc un signal fort de présence d'hydrocarbures. Enfin, les outils <strong>neutron</strong> et <strong>densité</strong>, combinés, permettent d'estimer la <strong>porosité totale</strong> de la roche, c'est-à-dire sa capacité de stockage. Superposées sur une même profondeur, ces mesures forment la carte d'identité pétrophysique du puits.",
            "svg": "<svg viewBox=\"0 0 280 220\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"220\" fill=\"#f2ece0\" rx=\"8\"/><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"200\" stroke=\"#555\" stroke-width=\"1\"/><text x=\"20\" y=\"18\" font-size=\"6.5\" fill=\"#555\" font-family=\"sans-serif\">Prof.</text><line x1=\"150\" y1=\"20\" x2=\"150\" y2=\"200\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><text x=\"90\" y=\"16\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Gamma-ray</text><text x=\"215\" y=\"16\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Résistivité</text><rect x=\"40\" y=\"95\" width=\"110\" height=\"35\" fill=\"#e8c988\" opacity=\"0.5\"/><rect x=\"150\" y=\"95\" width=\"110\" height=\"35\" fill=\"#e8c988\" opacity=\"0.5\"/><path d=\"M55 25 C70 45 75 70 60 95 C50 115 75 140 65 165 C58 180 70 195 62 200\" stroke=\"#2c6e8a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M235 25 C220 50 225 75 200 95 C190 112 245 125 232 150 C225 165 240 185 228 200\" stroke=\"#c0392b\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"105\" y=\"115\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#7a1f16\" font-family=\"sans-serif\" font-weight=\"bold\">Zone réservoir</text><text x=\"105\" y=\"212\" text-anchor=\"middle\" font-size=\"6\" fill=\"#3b2a1a\" font-family=\"sans-serif\">GR faible + résistivité élevée</text></svg>",
            "quiz": [
              {
                "q": "Que mesure principalement l'outil gamma-ray en diagraphie ?",
                "opts": [
                  "La radioactivité naturelle des roches, utile pour distinguer argiles et réservoirs propres",
                  "La température du fluide dans le puits",
                  "La vitesse de rotation du trépan",
                  "La salinité de l'eau de formation"
                ],
                "c": 0,
                "e": "Le gamma-ray enregistre la radioactivité naturelle des roches, plus forte dans les argiles, ce qui permet de repérer les couches réservoirs propres."
              },
              {
                "q": "Pourquoi une résistivité élevée dans un réservoir poreux est-elle un bon indice de présence d'hydrocarbures ?",
                "opts": [
                  "Parce que le pétrole et le gaz sont peu conducteurs alors que l'eau salée conduit bien le courant",
                  "Parce que le pétrole est naturellement radioactif",
                  "Parce que la résistivité mesure directement la porosité de la roche",
                  "Parce que les hydrocarbures augmentent la densité de la roche"
                ],
                "c": 0,
                "e": "L'eau salée, bonne conductrice, donne une résistivité faible ; à l'inverse, une zone poreuse saturée en hydrocarbures (isolants) présente une résistivité nettement plus élevée."
              },
              {
                "q": "À quoi servent conjointement les outils neutron et densité ?",
                "opts": [
                  "À estimer la porosité totale de la roche",
                  "À mesurer la vitesse de forage",
                  "À détecter un casing corrodé",
                  "À calculer la profondeur exacte du puits"
                ],
                "c": 0,
                "e": "Combinées, les mesures neutron et densité permettent d'estimer la porosité totale de la roche, c'est-à-dire sa capacité à stocker des fluides."
              }
            ]
          },
          {
            "title": "La complétion : perforer et faire produire le puits",
            "content": "Une fois le casing de production cimenté face au réservoir, celui-ci reste isolé du puits par une paroi d'acier et de ciment : il faut donc créer un chemin. Des <strong>charges perforantes</strong> sont descendues dans le puits puis mises à feu : elles percent le casing et le ciment, et pénètrent sur quelques centimètres à quelques dizaines de centimètres dans la roche réservoir, créant des <strong>tunnels de perforation</strong> qui mettent enfin le réservoir en communication directe avec le puits. Si la pression du réservoir suffit à elle seule à faire remonter les fluides jusqu'en surface, le puits produit en <strong>éruption naturelle</strong>. Mais souvent, en particulier lorsque la pression décline avec le temps, un système d'<strong>activation artificielle</strong> devient nécessaire : une pompe mécanique (comme la pompe à balancier, avec son mouvement de bascule visible en surface) ou une injection de gaz dans le tubing (<strong>gas-lift</strong>, qui allège la colonne de fluide) permettent alors de maintenir, voire de relancer, la production.",
            "svg": "<svg viewBox=\"0 0 280 200\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"200\" fill=\"#eef2f0\" rx=\"8\"/><line x1=\"0\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"#8a6a3e\" stroke-width=\"2\"/><polygon points=\"150,170 170,60 190,170\" fill=\"#8b8b8b\"/><circle cx=\"170\" cy=\"60\" r=\"5\" fill=\"#2c2c2c\"/><line x1=\"70\" y1=\"45\" x2=\"230\" y2=\"75\" stroke=\"#4a4a4a\" stroke-width=\"6\"/><path d=\"M55,40 Q40,55 55,70 L70,70 L70,45 Z\" fill=\"#2c2c2c\"/><line x1=\"62\" y1=\"70\" x2=\"62\" y2=\"150\" stroke=\"#2c2c2c\" stroke-width=\"4\"/><rect x=\"52\" y=\"150\" width=\"20\" height=\"20\" fill=\"#2c6e8a\"/><rect x=\"215\" y=\"65\" width=\"30\" height=\"35\" fill=\"#5c3d1e\"/><rect x=\"150\" y=\"150\" width=\"40\" height=\"20\" fill=\"#c0392b\"/><text x=\"62\" y=\"30\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Tête de cheval</text><text x=\"62\" y=\"185\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Tête de puits</text><text x=\"230\" y=\"112\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Contrepoids</text><text x=\"170\" y=\"185\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Moteur / réducteur</text><text x=\"140\" y=\"15\" text-anchor=\"middle\" font-size=\"8\" fill=\"#3b2a1a\" font-family=\"sans-serif\" font-weight=\"bold\">Pompe à balancier</text></svg>",
            "quiz": [
              {
                "q": "Quel est le rôle des charges perforantes lors de la complétion d'un puits ?",
                "opts": [
                  "Créer des tunnels traversant le casing et le ciment pour connecter le réservoir au puits",
                  "Cimenter définitivement le casing de production",
                  "Mesurer la résistivité de la roche réservoir",
                  "Remplacer le trépan pour approfondir le puits"
                ],
                "c": 0,
                "e": "Les charges perforantes percent le casing, le ciment et pénètrent dans la roche, créant les tunnels par lesquels les hydrocarbures peuvent atteindre le puits."
              },
              {
                "q": "Quand un puits produit-il en « éruption naturelle » ?",
                "opts": [
                  "Lorsque la pression du réservoir seule suffit à faire remonter les fluides en surface",
                  "Lorsque le BOP reste fermé en permanence",
                  "Lorsque la boue de forage circule encore dans le puits",
                  "Uniquement pendant la phase d'exploration sismique"
                ],
                "c": 0,
                "e": "Tant que la pression de réservoir dépasse la pression nécessaire pour pousser les fluides jusqu'en surface, aucune aide mécanique n'est nécessaire : c'est l'éruption naturelle."
              },
              {
                "q": "Quel est le principe du gas-lift comme méthode d'activation artificielle ?",
                "opts": [
                  "Injecter du gaz dans le tubing pour alléger la colonne de fluide et faciliter sa remontée",
                  "Injecter du ciment supplémentaire dans le casing",
                  "Remplacer la boue de forage par du gaz",
                  "Augmenter la pression atmosphérique en surface"
                ],
                "c": 0,
                "e": "En injectant du gaz dans le tubing, on réduit la densité moyenne de la colonne de fluide, ce qui diminue la pression nécessaire pour la faire remonter en surface."
              }
            ]
          }
        ]
      },
      {
        "level": "Master / Ingénieur",
        "icon": "🟣",
        "sections": [
          {
            "title": "Forage horizontal et complétion multistage : l'ingénierie du contact réservoir",
            "content": "Contrairement à un puits vertical, un puits horizontal doit d'abord être <strong>construit</strong> en trajectoire : après un tronçon vertical, une section incurvée (le <strong>build-up</strong>) fait pivoter progressivement l'inclinaison jusqu'à atteindre l'horizontale au point d'entrée dans la couche cible (le <strong>landing</strong>), avant de suivre cette couche sur plusieurs kilomètres dans le <strong>drain horizontal</strong>. Ce drain est ensuite découpé en plusieurs dizaines de <strong>stages</strong> traités successivement, en général du fond du puits vers la tête (<strong>toe-to-heel</strong>) : une méthode courante, le <strong>plug-and-perf</strong>, consiste à isoler chaque stage avec un bouchon, à perforer un nouveau cluster, puis à injecter le mélange eau + sable (<strong>proppant</strong>) + additifs sous haute pression avant de passer au stage suivant. Des systèmes alternatifs à manchons coulissants, actionnés par bille ou par outil, permettent de traiter certains stages sans perforation répétée. Le proppant, une fois en place, maintient les fractures ouvertes après la chute de pression, garantissant un chemin conducteur durable vers le puits.",
            "svg": "<svg viewBox=\"0 0 300 170\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"170\" fill=\"#f2ece0\" rx=\"8\"/><rect x=\"15\" y=\"55\" width=\"270\" height=\"30\" fill=\"#5c5c5c\"/><line x1=\"15\" y1=\"55\" x2=\"15\" y2=\"85\" stroke=\"#2c2c2c\" stroke-width=\"2\"/><line x1=\"69\" y1=\"50\" x2=\"69\" y2=\"90\" stroke=\"#c0392b\" stroke-width=\"3\"/><line x1=\"123\" y1=\"50\" x2=\"123\" y2=\"90\" stroke=\"#c0392b\" stroke-width=\"3\"/><line x1=\"177\" y1=\"50\" x2=\"177\" y2=\"90\" stroke=\"#c0392b\" stroke-width=\"3\"/><line x1=\"231\" y1=\"50\" x2=\"231\" y2=\"90\" stroke=\"#c0392b\" stroke-width=\"3\"/><g stroke=\"#e8c988\" stroke-width=\"2\"><line x1=\"40\" y1=\"60\" x2=\"40\" y2=\"80\"/><line x1=\"48\" y1=\"60\" x2=\"48\" y2=\"80\"/><line x1=\"94\" y1=\"60\" x2=\"94\" y2=\"80\"/><line x1=\"102\" y1=\"60\" x2=\"102\" y2=\"80\"/><line x1=\"148\" y1=\"60\" x2=\"148\" y2=\"80\"/><line x1=\"156\" y1=\"60\" x2=\"156\" y2=\"80\"/><line x1=\"202\" y1=\"60\" x2=\"202\" y2=\"80\"/><line x1=\"210\" y1=\"60\" x2=\"210\" y2=\"80\"/><line x1=\"256\" y1=\"60\" x2=\"256\" y2=\"80\"/><line x1=\"264\" y1=\"60\" x2=\"264\" y2=\"80\"/></g><text x=\"42\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 5</text><text x=\"96\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 4</text><text x=\"150\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 3</text><text x=\"204\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 2</text><text x=\"258\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 1</text><path d=\"M20 130 L280 130\" stroke=\"#4a4a4a\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#iefC1)\"/><text x=\"40\" y=\"145\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Toe (fond du drain)</text><text x=\"210\" y=\"145\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Heel (vers la tête)</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" font-size=\"8\" fill=\"#3b2a1a\" font-family=\"sans-serif\" font-weight=\"bold\">Complétion multistage (plugs + clusters perforés)</text><defs><marker id=\"iefC1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#4a4a4a\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "Que désigne le point de « landing » dans la construction d'un puits horizontal ?",
                "opts": [
                  "Le point où le puits atteint l'horizontale à l'entrée de la couche cible",
                  "Le point où le trépan touche le fond du puits pour la première fois",
                  "Le point où le BOP est installé",
                  "Le point où débute la cimentation du casing de surface"
                ],
                "c": 0,
                "e": "Le landing correspond au point, après la section courbe (build-up), où la trajectoire devient horizontale à l'entrée de la couche réservoir visée."
              },
              {
                "q": "Dans la méthode « plug-and-perf », que fait-on avant d'injecter le mélange eau/sable/additifs d'un nouveau stage ?",
                "opts": [
                  "On isole le stage précédent avec un bouchon puis on perfore un nouveau cluster",
                  "On retire complètement le casing du puits",
                  "On remplace le trépan PDC par un tricône",
                  "On referme définitivement le puits avec le BOP"
                ],
                "c": 0,
                "e": "Chaque stage est traité isolément : un bouchon (plug) sépare le stage déjà fracturé du reste du puits, puis un nouveau cluster est perforé avant l'injection suivante."
              },
              {
                "q": "Quel est le rôle du proppant (sable ou céramique) injecté lors de la fracturation ?",
                "opts": [
                  "Maintenir les fractures ouvertes après la chute de pression, pour garantir un chemin conducteur",
                  "Cimenter le casing de production",
                  "Remplacer la boue de forage pendant le forage horizontal",
                  "Mesurer la résistivité du réservoir"
                ],
                "c": 0,
                "e": "Sans proppant, les fractures créées sous pression se refermeraient une fois la pression relâchée ; le proppant les maintient ouvertes pour laisser passer les hydrocarbures durablement."
              }
            ]
          },
          {
            "title": "De la performance à l'intégrité : IPR, effet de peau et culture du risque",
            "content": "Pour un ingénieur de production, la question centrale est : quel débit peut-on obtenir avec quelle pression de fond ? La relation entre les deux, une courbe décroissante, est appelée <strong>IPR</strong> (Inflow Performance Relationship) : plus on abaisse la pression de fond en produisant plus fort, plus le débit augmente, jusqu'à un maximum théorique atteint à pression de fond nulle, l'<strong>AOF</strong> (Absolute Open Flow). Un puits dont l'abord immédiat est endommagé (dépôts, invasion de boue, fines mobilisées) présente un <strong>effet de peau</strong> supplémentaire : pour un même débit, il faut alors abaisser davantage la pression de fond que dans un puits « propre », ce qui se traduit sur la courbe IPR par un débit systématiquement inférieur à pression égale. Cette performance n'est cependant qu'une partie de l'équation : un puits qui produit bien mais dont les <strong>barrières</strong> (casing, ciment, bouchons, tête de puits) ne sont plus surveillées dans le temps devient un risque. L'<strong>intégrité du puits</strong>, vérifiée sur toute sa durée de vie, du forage jusqu'à l'abandon définitif, reste, dans une industrie où une défaillance peut avoir des conséquences graves, aussi importante que sa performance productive.",
            "svg": "<svg viewBox=\"0 0 280 200\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"200\" fill=\"#f2ece0\" rx=\"8\"/><line x1=\"45\" y1=\"20\" x2=\"45\" y2=\"170\" stroke=\"#555\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"170\" x2=\"260\" y2=\"170\" stroke=\"#555\" stroke-width=\"1.2\"/><text x=\"12\" y=\"28\" font-size=\"6.5\" fill=\"#555\" font-family=\"sans-serif\">Pwf</text><text x=\"235\" y=\"185\" font-size=\"6.5\" fill=\"#555\" font-family=\"sans-serif\">Débit Q</text><path d=\"M45 30 Q140 60 240 165\" stroke=\"#2c6e8a\" stroke-width=\"2\" fill=\"none\"/><path d=\"M45 30 Q100 70 160 165\" stroke=\"#c0392b\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4,2\"/><circle cx=\"45\" cy=\"30\" r=\"3\" fill=\"#3b2a1a\"/><text x=\"75\" y=\"25\" font-size=\"6.5\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Pression de gisement (Pres)</text><text x=\"195\" y=\"158\" font-size=\"6.5\" fill=\"#2c6e8a\" font-family=\"sans-serif\">puits sans skin</text><text x=\"115\" y=\"148\" font-size=\"6.5\" fill=\"#c0392b\" font-family=\"sans-serif\">avec skin (S positif)</text><text x=\"235\" y=\"178\" font-size=\"6.5\" fill=\"#3b2a1a\" font-family=\"sans-serif\">AOF</text></svg>",
            "quiz": [
              {
                "q": "Que représente la courbe IPR (Inflow Performance Relationship) d'un puits producteur ?",
                "opts": [
                  "La relation entre le débit produit et la pression de fond, généralement décroissante",
                  "La relation entre la profondeur du puits et la température du réservoir",
                  "La relation entre la densité de boue et la vitesse de forage",
                  "La relation entre la résistivité et la porosité du réservoir"
                ],
                "c": 0,
                "e": "L'IPR relie le débit produit à la pression de fond nécessaire pour l'obtenir : plus on abaisse cette pression, plus le débit augmente, jusqu'à l'AOF."
              },
              {
                "q": "Comment un effet de peau (skin) positif se traduit-il sur la courbe IPR ?",
                "opts": [
                  "Pour une même pression de fond, le débit obtenu est inférieur à celui d'un puits non endommagé",
                  "Le débit maximal théorique (AOF) devient infini",
                  "La courbe IPR devient une droite horizontale",
                  "Le puits produit systématiquement plus qu'un puits propre"
                ],
                "c": 0,
                "e": "Un skin positif ajoute une chute de pression supplémentaire près du puits : pour atteindre le même débit, il faut abaisser davantage la pression de fond, ce qui abaisse la courbe IPR."
              },
              {
                "q": "Pourquoi l'intégrité du puits doit-elle être surveillée sur toute sa durée de vie, et pas seulement pendant le forage ?",
                "opts": [
                  "Parce que les barrières (casing, ciment, bouchons) peuvent se dégrader avec le temps et représenter un risque si elles ne sont plus fiables",
                  "Parce que la performance IPR d'un puits ne varie jamais avec le temps",
                  "Parce que le BOP reste installé en permanence après la mise en production",
                  "Parce que la réglementation n'impose un contrôle qu'à l'abandon du puits"
                ],
                "c": 0,
                "e": "Les barrières physiques d'un puits peuvent se dégrader avec les années (corrosion, fissuration du ciment) ; leur surveillance continue fait partie intégrante de la culture de sécurité, jusqu'à l'abandon du puits."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "geologie-ingenieur",
    "icon": "🧱",
    "color": "#823560",
    "title": "Géotechnique",
    "desc": "Fondations, stabilité des pentes, essais géotechniques et soutènement : appliquer la géologie à la construction et aux ouvrages souterrains",
    "modules": [
      {
        "level": "Découverte",
        "icon": "🟢",
        "sections": [
          {
            "title": "Le sol et la roche : connaître le terrain avant de construire",
            "content": "Avant de dessiner les plans d'un immeuble, d'un pont ou d'un tunnel, l'ingénieur géologue doit répondre à une question simple : <strong>le terrain va-t-il tenir</strong> ? C'est le rôle de l'étude géotechnique, une sorte de bilan de santé du sous-sol réalisé par forages et sondages avant les premiers coups de pelle. Deux grandes familles de terrains se comportent très différemment sous une charge. Un <strong>sol meuble</strong> (sable, argile, limon) est fait de grains ou de particules peu liés entre eux : il peut se comprimer et se tasser progressivement sous le poids d'un bâtiment. Une <strong>roche dure</strong> (granite, calcaire compact) résiste beaucoup mieux à la compression, mais elle peut être traversée de fractures qui fragilisent localement le massif. Ignorer cette étape peut coûter très cher : un bâtiment mal fondé peut se fissurer, s'incliner, voire s'effondrer, des années après sa construction.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#f2ece0\" rx=\"8\"/><line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"195\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"75\" y=\"16\" fill=\"#5c3d1e\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Sol meuble</text><text x=\"225\" y=\"16\" fill=\"#4a4a4a\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Roche dure</text><rect x=\"10\" y=\"130\" width=\"130\" height=\"60\" fill=\"#c9b896\"/><rect x=\"160\" y=\"130\" width=\"130\" height=\"60\" fill=\"#8a8a8a\"/><g transform=\"translate(60,130) rotate(8)\"><rect x=\"-20\" y=\"-90\" width=\"40\" height=\"90\" fill=\"#b8933a\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><line x1=\"-20\" y1=\"-60\" x2=\"20\" y2=\"-50\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><line x1=\"-20\" y1=\"-30\" x2=\"20\" y2=\"-18\" stroke=\"#c0392b\" stroke-width=\"1.5\"/></g><rect x=\"205\" y=\"40\" width=\"40\" height=\"90\" fill=\"#7fb8cc\" stroke=\"#2c6e8a\" stroke-width=\"1\"/><text x=\"75\" y=\"185\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">tassement → inclinaison, fissures</text><text x=\"225\" y=\"185\" fill=\"#2b2b2b\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">bonne portance, structure stable</text></svg>",
            "quiz": [
              {
                "q": "Que permet une étude géotechnique réalisée avant la construction ?",
                "opts": [
                  "De déterminer la couleur des matériaux à utiliser",
                  "D'évaluer si le sol et la roche du site pourront supporter l'ouvrage prévu",
                  "De fixer le prix de vente du terrain",
                  "De remplacer entièrement les plans d'architecture"
                ],
                "c": 1,
                "e": "L'étude géotechnique consiste à sonder et forer le terrain avant construction pour vérifier que le sol et la roche pourront supporter durablement l'ouvrage, sans tassement ni rupture excessifs."
              },
              {
                "q": "Quelle est la principale différence de comportement entre un sol meuble et une roche dure sous une charge ?",
                "opts": [
                  "Le sol meuble peut se tasser progressivement, la roche dure résiste mieux mais peut être fracturée",
                  "Le sol meuble est toujours plus résistant que la roche dure",
                  "La roche dure se tasse plus vite que le sol meuble",
                  "Les deux se comportent toujours de façon strictement identique"
                ],
                "c": 0,
                "e": "Un sol meuble (sable, argile) se comprime et se tasse sous le poids d'une construction, tandis qu'une roche dure résiste beaucoup mieux à la compression mais peut présenter des fractures qui la fragilisent."
              },
              {
                "q": "Que peut-il se passer si l'on construit sans étude géotechnique sur un sol mal identifié ?",
                "opts": [
                  "Rien, le poids du bâtiment n'a aucune influence sur le sol",
                  "Le bâtiment peut se tasser, s'incliner ou se fissurer avec le temps",
                  "Le sol devient automatiquement plus résistant après la construction",
                  "Le bâtiment change immédiatement de couleur"
                ],
                "c": 1,
                "e": "Sans reconnaissance préalable du sol, un bâtiment posé sur un terrain peu portant peut subir des tassements différentiels qui provoquent inclinaison et fissuration, parfois des années après la fin du chantier."
              }
            ]
          },
          {
            "title": "La reconnaissance géotechnique : sondages et essais in situ",
            "content": "Avant tout projet de construction, une <strong>reconnaissance géotechnique</strong> permet de caractériser le sol et le sous-sol sur le site. Elle combine des <strong>sondages</strong> — carottés (échantillons continus remontés intacts) ou destructifs (analyse des paramètres de forage en temps réel) — et des <strong>essais in situ</strong> réalisés directement dans le terrain, comme le <strong>pénétromètre</strong> (qui mesure la résistance du sol à l'enfoncement d'une pointe) ou le <strong>pressiomètre</strong> (qui mesure la déformabilité du sol sous une pression appliquée latéralement). Ces données, complétées par des essais de laboratoire sur les échantillons prélevés, permettent de choisir un type de fondation adapté et d'anticiper les risques (tassements, glissements, liquéfaction) avant même le premier coup de pelle.",
            "quiz": [
              {
                "q": "Quelle est la différence entre un sondage carotté et un sondage destructif ?",
                "opts": [
                  "Le carotté ramène des échantillons continus intacts, le destructif analyse les paramètres de forage en temps réel",
                  "Le destructif est toujours plus précis que le carotté",
                  "Ce sont deux noms différents pour la même méthode",
                  "Le carotté ne peut se faire que dans le roc, jamais dans le sol"
                ],
                "c": 0,
                "e": "Un sondage carotté prélève des échantillons continus et intacts du terrain, tandis qu'un sondage destructif détruit la roche ou le sol traversé et ne fournit des informations qu'à travers les paramètres de forage enregistrés."
              },
              {
                "q": "Que mesure un essai au pénétromètre ?",
                "opts": [
                  "La température du sol en profondeur",
                  "La résistance du sol à l'enfoncement d'une pointe",
                  "La composition chimique de l'eau souterraine",
                  "La vitesse des ondes sismiques"
                ],
                "c": 1,
                "e": "Le pénétromètre mesure la résistance qu'oppose le sol à l'enfoncement d'une pointe (statique ou dynamique), donnant une indication rapide de la portance et de la consistance du terrain en fonction de la profondeur."
              },
              {
                "q": "Pourquoi réalise-t-on une reconnaissance géotechnique avant un projet de construction ?",
                "opts": [
                  "Uniquement pour respecter une formalité administrative sans réelle utilité technique",
                  "Pour choisir un type de fondation adapté et anticiper les risques géotechniques",
                  "Parce que la loi l'exige dans tous les pays sans exception",
                  "Pour remplacer entièrement les essais de laboratoire"
                ],
                "c": 1,
                "e": "La reconnaissance géotechnique fournit les données nécessaires pour dimensionner les fondations et anticiper des risques comme les tassements, les glissements de terrain ou la liquéfaction, avant le début des travaux."
              }
            ]
          }
        ]
      },
      {
        "level": "Lycée / Prépa",
        "icon": "🔵",
        "sections": [
          {
            "title": "Fondations superficielles ou profondes : où transmettre la charge ?",
            "content": "Une fondation a un rôle simple mais essentiel : répartir le poids d'une construction sur le sol sans dépasser sa capacité portante. Lorsque les couches proches de la surface sont suffisamment résistantes, on utilise des <strong>fondations superficielles</strong> (semelles isolées ou filantes, radier) : elles élargissent la base de l'ouvrage pour répartir la charge sur une plus grande surface de sol, un peu comme des raquettes à neige qui évitent de s'enfoncer. Lorsque le sol de surface est trop compressible ou trop faible, on descend plus profondément avec des <strong>fondations profondes</strong>, le plus souvent des <strong>pieux</strong> : de longs éléments enfoncés ou forés jusqu'à une couche résistante, qui transmettent la charge par la <strong>pointe</strong> (appui direct sur une couche dure) et par le <strong>frottement latéral</strong> le long du fût. Le choix entre ces deux solutions dépend directement de ce que révèle l'étude géotechnique.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#eef2ee\" rx=\"8\"/><line x1=\"150\" y1=\"8\" x2=\"150\" y2=\"196\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"75\" y=\"18\" fill=\"#2c6e8a\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Fondation superficielle</text><text x=\"225\" y=\"18\" fill=\"#5c3d1e\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Fondation profonde (pieu)</text><rect x=\"10\" y=\"50\" width=\"130\" height=\"140\" fill=\"#dccdae\"/><rect x=\"45\" y=\"48\" width=\"60\" height=\"12\" fill=\"#6b6b6b\"/><line x1=\"75\" y1=\"20\" x2=\"75\" y2=\"46\" stroke=\"#1e1a14\" stroke-width=\"2\" marker-end=\"url(#eiA)\"/><path d=\"M40 62 Q75 110 110 62\" fill=\"none\" stroke=\"#2c6e8a\" stroke-width=\"1.3\" stroke-dasharray=\"3,2\"/><path d=\"M25 62 Q75 140 125 62\" fill=\"none\" stroke=\"#2c6e8a\" stroke-width=\"1\" stroke-dasharray=\"3,2\" opacity=\"0.55\"/><text x=\"75\" y=\"180\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">charge répartie sur une large base</text><rect x=\"160\" y=\"50\" width=\"130\" height=\"100\" fill=\"#dccdae\"/><rect x=\"160\" y=\"150\" width=\"130\" height=\"40\" fill=\"#4a4030\"/><rect x=\"218\" y=\"60\" width=\"14\" height=\"90\" fill=\"#6b6b6b\"/><line x1=\"225\" y1=\"20\" x2=\"225\" y2=\"58\" stroke=\"#1e1a14\" stroke-width=\"2\" marker-end=\"url(#eiA)\"/><line x1=\"218\" y1=\"95\" x2=\"206\" y2=\"88\" stroke=\"#8B6914\" stroke-width=\"1.3\" marker-end=\"url(#eiB)\"/><line x1=\"232\" y1=\"95\" x2=\"244\" y2=\"88\" stroke=\"#8B6914\" stroke-width=\"1.3\" marker-end=\"url(#eiB)\"/><line x1=\"218\" y1=\"130\" x2=\"206\" y2=\"123\" stroke=\"#8B6914\" stroke-width=\"1.3\" marker-end=\"url(#eiB)\"/><line x1=\"232\" y1=\"130\" x2=\"244\" y2=\"123\" stroke=\"#8B6914\" stroke-width=\"1.3\" marker-end=\"url(#eiB)\"/><text x=\"225\" y=\"180\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">frottement latéral + appui de pointe</text><defs><marker id=\"eiA\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 Z\" fill=\"#1e1a14\"/></marker><marker id=\"eiB\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 Z\" fill=\"#8B6914\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "Quand privilégie-t-on une fondation superficielle (semelle) plutôt qu'une fondation profonde ?",
                "opts": [
                  "Quand le sol proche de la surface est suffisamment résistant pour porter la charge",
                  "Quand il n'y a pas de sol du tout sous le bâtiment",
                  "Uniquement pour les bâtiments de plus de 50 étages",
                  "Quand le budget du chantier est illimité"
                ],
                "c": 0,
                "e": "Une fondation superficielle n'est adaptée que si les couches de sol proches de la surface ont une capacité portante suffisante ; sinon, il faut descendre en profondeur avec des pieux."
              },
              {
                "q": "Comment un pieu transmet-il la charge d'un bâtiment au sol environnant ?",
                "opts": [
                  "Uniquement par sa base, jamais par ses côtés",
                  "Par frottement latéral le long du fût et par appui à la pointe",
                  "En flottant librement dans le sol sans aucun contact",
                  "En pompant l'eau du sol environnant"
                ],
                "c": 1,
                "e": "Un pieu reprend la charge de deux façons complémentaires : le frottement latéral mobilisé le long de son fût, et l'appui direct de sa pointe sur une couche résistante en profondeur."
              },
              {
                "q": "Pourquoi une semelle de fondation est-elle élargie par rapport à la structure qu'elle porte ?",
                "opts": [
                  "Pour des raisons esthétiques uniquement",
                  "Pour répartir la charge sur une plus grande surface de sol et réduire la pression transmise",
                  "Pour empêcher toute circulation d'eau souterraine",
                  "Parce que la réglementation l'exige sans aucune raison technique"
                ],
                "c": 1,
                "e": "En élargissant la base en contact avec le sol, la semelle répartit le poids de l'ouvrage sur une plus grande surface, ce qui réduit la pression exercée sur chaque point du sol."
              }
            ]
          },
          {
            "title": "Classer les sols : taille des grains et plasticité",
            "content": "Pour décrire un sol, le géotechnicien commence par regarder la taille de ses particules : des <strong>graviers</strong> et <strong>sables</strong> (grains visibles à l'œil, sols dits grenus) jusqu'aux <strong>limons</strong> et <strong>argiles</strong> (particules microscopiques, sols dits fins). Cette granulométrie conditionne déjà beaucoup de choses : un sable draine bien l'eau et se tasse rapidement, une argile la retient et se tasse plus lentement mais sur une durée bien plus longue. Pour les sols fins, un second critère s'ajoute : la <strong>plasticité</strong>, c'est-à-dire la capacité du sol à se déformer sans se rompre lorsqu'il contient de l'eau, un peu comme de la pâte à modeler humide comparée à du sable sec qui s'effrite entre les doigts. Les <strong>limites d'Atterberg</strong> définissent les teneurs en eau qui marquent le passage d'un état solide à un état plastique, puis liquide, et permettent de comparer objectivement la plasticité de deux argiles.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"190\" fill=\"#f4f0e6\" rx=\"8\"/><text x=\"150\" y=\"14\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Granulométrie : du grain grossier au grain fin</text><rect x=\"10\" y=\"24\" width=\"70\" height=\"60\" fill=\"#e8dcc0\"/><rect x=\"80\" y=\"24\" width=\"70\" height=\"60\" fill=\"#e2d6ba\"/><rect x=\"150\" y=\"24\" width=\"70\" height=\"60\" fill=\"#d8c8a8\"/><rect x=\"220\" y=\"24\" width=\"70\" height=\"60\" fill=\"#c8a878\"/><circle cx=\"30\" cy=\"55\" r=\"9\" fill=\"#8a8a8a\"/><circle cx=\"55\" cy=\"60\" r=\"7\" fill=\"#8a8a8a\"/><circle cx=\"100\" cy=\"55\" r=\"4.5\" fill=\"#b8933a\"/><circle cx=\"118\" cy=\"62\" r=\"3.5\" fill=\"#b8933a\"/><circle cx=\"135\" cy=\"52\" r=\"4\" fill=\"#b8933a\"/><circle cx=\"170\" cy=\"55\" r=\"1.6\" fill=\"#6b5636\"/><circle cx=\"182\" cy=\"60\" r=\"1.4\" fill=\"#6b5636\"/><circle cx=\"195\" cy=\"52\" r=\"1.5\" fill=\"#6b5636\"/><circle cx=\"205\" cy=\"63\" r=\"1.3\" fill=\"#6b5636\"/><circle cx=\"240\" cy=\"55\" r=\"0.6\" fill=\"#3b2a1a\"/><circle cx=\"250\" cy=\"60\" r=\"0.5\" fill=\"#3b2a1a\"/><circle cx=\"260\" cy=\"52\" r=\"0.55\" fill=\"#3b2a1a\"/><circle cx=\"270\" cy=\"63\" r=\"0.5\" fill=\"#3b2a1a\"/><circle cx=\"255\" cy=\"68\" r=\"0.5\" fill=\"#3b2a1a\"/><text x=\"45\" y=\"96\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Gravier</text><text x=\"115\" y=\"96\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Sable</text><text x=\"185\" y=\"96\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Limon</text><text x=\"255\" y=\"96\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Argile</text><text x=\"150\" y=\"118\" fill=\"#5c3d1e\" font-size=\"7.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Plasticité d'un sol fin (limites d'Atterberg)</text><rect x=\"20\" y=\"130\" width=\"260\" height=\"16\" fill=\"#c9b896\"/><line x1=\"120\" y1=\"126\" x2=\"120\" y2=\"150\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"126\" x2=\"200\" y2=\"150\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><text x=\"70\" y=\"142\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">solide</text><text x=\"160\" y=\"142\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">plastique</text><text x=\"240\" y=\"142\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">liquide</text><text x=\"120\" y=\"160\" fill=\"#c0392b\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">wP</text><text x=\"200\" y=\"160\" fill=\"#c0392b\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">wL</text><text x=\"150\" y=\"176\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">teneur en eau croissante →</text></svg>",
            "quiz": [
              {
                "q": "Sur quel critère repose la classification granulométrique d'un sol ?",
                "opts": [
                  "La couleur des particules",
                  "La taille des particules, du gravier grossier à l'argile microscopique",
                  "La température du sol",
                  "La date à laquelle le sol s'est déposé"
                ],
                "c": 1,
                "e": "La granulométrie classe les sols selon la taille de leurs grains, des graviers et sables (sols grenus) aux limons et argiles (sols fins, particules microscopiques)."
              },
              {
                "q": "Que mesurent les limites d'Atterberg ?",
                "opts": [
                  "La résistance à la compression d'une roche",
                  "Les teneurs en eau marquant le passage d'un sol fin entre état solide, plastique et liquide",
                  "La perméabilité d'un gravier",
                  "La vitesse du vent en surface"
                ],
                "c": 1,
                "e": "Les limites d'Atterberg (limite de plasticité wP, limite de liquidité wL) délimitent les teneurs en eau auxquelles un sol fin change d'état, ce qui permet de quantifier sa plasticité."
              },
              {
                "q": "Pourquoi une argile se tasse-t-elle généralement plus lentement qu'un sable sous une même charge ?",
                "opts": [
                  "Parce que l'argile est toujours plus légère que le sable",
                  "Parce que ses grains très fins retiennent l'eau, qui s'évacue lentement sous la charge",
                  "Parce que l'argile ne contient jamais d'eau",
                  "Parce que le sable est totalement imperméable"
                ],
                "c": 1,
                "e": "Les grains fins de l'argile emprisonnent l'eau interstitielle ; sous une charge, cette eau ne s'évacue que très lentement, ce qui étale le tassement sur une longue durée, contrairement au sable qui draine vite."
              }
            ]
          }
        ]
      },
      {
        "level": "Licence",
        "icon": "🟠",
        "sections": [
          {
            "title": "RQD, GSI et stabilité des pentes : évaluer la qualité du terrain",
            "content": "Un massif rocheux n'est presque jamais une roche parfaitement saine : il est traversé de fractures, de joints et de discontinuités qui réduisent sa résistance globale. Le <strong>RQD</strong> (Rock Quality Designation) donne une première mesure quantitative : lors d'un carottage, on calcule le pourcentage de carotte récupérée en morceaux sains de plus de 10 cm sur la longueur totale forée — un RQD élevé signale un massif peu fracturé, un RQD faible un massif très découpé. Le <strong>GSI</strong> (Geological Strength Index) complète cette approche par une évaluation qualitative sur le terrain, sur une échelle de 10 (massif très dégradé) à 100 (roche pratiquement intacte), tenant compte à la fois de la structure du massif et de l'état des discontinuités. Ces indices influencent directement la <strong>stabilité des pentes</strong> : sur un versant, les forces qui poussent la masse vers le bas (son propre poids, l'eau infiltrée) s'opposent aux forces qui la retiennent (frottement et cohésion le long d'une surface de rupture potentielle). Le rapport entre ces deux forces définit le <strong>facteur de sécurité FS</strong> : au-dessus de 1, la pente est stable ; en dessous de 1, la rupture devient probable — et un massif de mauvaise qualité (RQD ou GSI faible) réduit fortement ce facteur.",
            "svg": "<svg viewBox=\"0 0 300 175\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"175\" fill=\"#f4f0e6\" rx=\"8\"/><text x=\"150\" y=\"16\" fill=\"#3b2a1a\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Carotte de forage — principe du RQD</text><rect x=\"15\" y=\"38\" width=\"270\" height=\"26\" fill=\"#e8e0ce\" stroke=\"#8a8a8a\" stroke-width=\"1\"/><rect x=\"15\" y=\"38\" width=\"70\" height=\"26\" fill=\"#4a7c59\"/><rect x=\"85\" y=\"38\" width=\"15\" height=\"26\" fill=\"#cfcfcf\"/><rect x=\"100\" y=\"38\" width=\"45\" height=\"26\" fill=\"#4a7c59\"/><rect x=\"145\" y=\"38\" width=\"10\" height=\"26\" fill=\"#cfcfcf\"/><rect x=\"155\" y=\"38\" width=\"20\" height=\"26\" fill=\"#cfcfcf\"/><rect x=\"175\" y=\"38\" width=\"55\" height=\"26\" fill=\"#4a7c59\"/><rect x=\"230\" y=\"38\" width=\"55\" height=\"26\" fill=\"#4a7c59\"/><text x=\"150\" y=\"80\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">longueur totale forée</text><rect x=\"20\" y=\"98\" width=\"12\" height=\"10\" fill=\"#4a7c59\"/><text x=\"38\" y=\"107\" fill=\"#3b2a1a\" font-size=\"6.5\" font-family=\"sans-serif\">morceau sain &gt; 10 cm → compté dans le RQD</text><rect x=\"20\" y=\"114\" width=\"12\" height=\"10\" fill=\"#cfcfcf\"/><text x=\"38\" y=\"123\" fill=\"#3b2a1a\" font-size=\"6.5\" font-family=\"sans-serif\">morceau &lt; 10 cm ou fracturé → non compté</text><text x=\"150\" y=\"145\" fill=\"#4a7c59\" font-size=\"7.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">RQD (%) = Σ morceaux sains &gt; 10 cm / longueur forée × 100</text><text x=\"150\" y=\"162\" fill=\"#5c3d1e\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">RQD élevé → massif peu fracturé · RQD faible → massif très découpé</text></svg>",
            "quiz": [
              {
                "q": "Comment calcule-t-on le RQD à partir d'une carotte de forage ?",
                "opts": [
                  "En comptant le nombre total de forages réalisés sur le site",
                  "En rapportant la somme des morceaux sains de plus de 10 cm à la longueur totale forée",
                  "En mesurant uniquement la couleur de la roche extraite",
                  "En calculant la vitesse de forage en mètres par heure"
                ],
                "c": 1,
                "e": "Le RQD est le pourcentage obtenu en divisant la longueur cumulée des morceaux de carotte sains de plus de 10 cm par la longueur totale forée."
              },
              {
                "q": "Que représente le GSI (Geological Strength Index) ?",
                "opts": [
                  "Une simple mesure de la température du massif rocheux",
                  "Une évaluation qualitative de la qualité du massif rocheux, de 10 (très dégradé) à 100 (roche intacte)",
                  "Le taux d'humidité de la roche",
                  "La profondeur maximale atteinte par un forage"
                ],
                "c": 1,
                "e": "Le GSI note la qualité globale d'un massif rocheux fracturé sur une échelle de 10 à 100, à partir de son observation sur le terrain (structure du massif, état des discontinuités)."
              },
              {
                "q": "Dans l'analyse de la stabilité d'une pente, à quoi correspond le facteur de sécurité FS ?",
                "opts": [
                  "Au rapport entre les forces résistantes (frottement, cohésion) et les forces motrices (poids, eau)",
                  "Au nombre d'années avant l'effondrement de la pente",
                  "À la hauteur totale du versant en mètres",
                  "À la vitesse du glissement de terrain en cas de rupture"
                ],
                "c": 0,
                "e": "Le facteur de sécurité FS compare les forces qui retiennent la masse (frottement, cohésion le long de la surface de rupture) aux forces qui la poussent vers le bas (poids, eau infiltrée) ; FS>1 signifie pente stable."
              }
            ]
          },
          {
            "title": "Essais de laboratoire et contrainte effective : mesurer ce qu'on ne voit pas",
            "content": "Pour dimensionner un ouvrage, l'ingénieur a besoin de valeurs chiffrées, pas seulement d'observations de terrain. L'<strong>essai triaxial</strong> consiste à placer un échantillon cylindrique de sol dans une cellule où l'on applique une pression de confinement latérale puis une charge axiale croissante jusqu'à la rupture : on en déduit la <strong>cohésion (c)</strong> et l'<strong>angle de frottement interne (φ)</strong>, les deux paramètres qui gouvernent la résistance au cisaillement du sol. L'<strong>essai oedométrique</strong>, lui, mesure la compressibilité d'un sol fin sous des paliers de charge successifs, en laissant l'eau interstitielle s'évacuer progressivement : c'est ce phénomène que <strong>Terzaghi</strong> a formalisé avec le concept de <strong>contrainte effective</strong>. Il a montré que la contrainte totale appliquée à un sol saturé se répartit entre la pression de l'eau dans les pores (qui ne transmet aucune résistance mécanique) et la contrainte effective, réellement supportée par le squelette de grains — c'est cette dernière, et elle seule, qui contrôle la résistance et le tassement du sol.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#eaf2f5\" rx=\"8\"/><text x=\"150\" y=\"16\" fill=\"#2c6e8a\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">L'analogie du ressort de Terzaghi</text><line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"22\" stroke=\"#1e1a14\" stroke-width=\"2\" marker-end=\"url(#trA)\"/><text x=\"150\" y=\"9\" fill=\"#1e1a14\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">σ (contrainte totale)</text><rect x=\"80\" y=\"24\" width=\"140\" height=\"130\" fill=\"#bcd8e6\" stroke=\"#2c6e8a\" stroke-width=\"1.5\"/><rect x=\"80\" y=\"24\" width=\"140\" height=\"14\" fill=\"#4a4a4a\"/><path d=\"M150 38 L140 50 L160 58 L140 68 L160 78 L140 88 L160 98 L150 110\" fill=\"none\" stroke=\"#5c3d1e\" stroke-width=\"2.5\"/><text x=\"150\" y=\"122\" fill=\"#5c3d1e\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">σ' — squelette de grains (ressort)</text><circle cx=\"100\" cy=\"60\" r=\"2.2\" fill=\"#2c6e8a\"/><circle cx=\"200\" cy=\"70\" r=\"2.2\" fill=\"#2c6e8a\"/><circle cx=\"95\" cy=\"95\" r=\"2\" fill=\"#2c6e8a\"/><circle cx=\"205\" cy=\"100\" r=\"2\" fill=\"#2c6e8a\"/><text x=\"150\" y=\"140\" fill=\"#2c6e8a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">u — pression de l'eau interstitielle</text><rect x=\"220\" y=\"140\" width=\"14\" height=\"8\" fill=\"#555\"/><path d=\"M234 144 L250 144\" stroke=\"#2c6e8a\" stroke-width=\"1.5\" marker-end=\"url(#trB)\"/><circle cx=\"256\" cy=\"144\" r=\"2\" fill=\"#2c6e8a\"/><circle cx=\"262\" cy=\"150\" r=\"1.6\" fill=\"#2c6e8a\"/><text x=\"150\" y=\"170\" fill=\"#1e1a14\" font-size=\"7.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">σ = σ' + u</text><text x=\"150\" y=\"185\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">seule σ' contrôle la résistance et le tassement</text><defs><marker id=\"trA\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 Z\" fill=\"#1e1a14\"/></marker><marker id=\"trB\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#2c6e8a\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "Que permet de déterminer un essai triaxial sur un échantillon de sol ?",
                "opts": [
                  "Sa couleur et sa texture visuelle",
                  "Sa cohésion (c) et son angle de frottement interne (φ), qui gouvernent sa résistance au cisaillement",
                  "Sa température interne",
                  "Sa capacité à conduire l'électricité"
                ],
                "c": 1,
                "e": "En imposant un confinement puis une charge axiale croissante jusqu'à la rupture, l'essai triaxial permet de déterminer la cohésion et l'angle de frottement interne, paramètres clés de la résistance au cisaillement."
              },
              {
                "q": "Selon le concept de contrainte effective de Terzaghi, quelle partie de la contrainte totale contrôle réellement la résistance d'un sol saturé ?",
                "opts": [
                  "La pression de l'eau interstitielle u, seule",
                  "La contrainte effective σ', supportée par le squelette de grains",
                  "La température du sol",
                  "Le poids volumique de l'eau uniquement"
                ],
                "c": 1,
                "e": "Terzaghi a montré que la contrainte totale se décompose en pression de l'eau (u) et contrainte effective (σ'), et que seule cette dernière, transmise par le squelette de grains, gouverne la résistance et le tassement."
              },
              {
                "q": "Que mesure un essai oedométrique ?",
                "opts": [
                  "La résistance électrique du sol",
                  "La compressibilité d'un sol fin sous des charges successives, avec évacuation progressive de l'eau interstitielle",
                  "La vitesse de propagation des ondes sismiques",
                  "La perméabilité d'une roche fissurée uniquement"
                ],
                "c": 1,
                "e": "L'essai oedométrique applique des paliers de charge successifs à un échantillon de sol fin confiné, permettant d'étudier sa compressibilité et la cinétique de consolidation liée au drainage de l'eau interstitielle."
              }
            ]
          }
        ]
      },
      {
        "level": "Master / Ingénieur",
        "icon": "🟣",
        "sections": [
          {
            "title": "La liquéfaction des sols sous séisme",
            "content": "Certains sables lâches et saturés d'eau peuvent, en quelques secondes, perdre presque toute leur résistance lors d'un séisme : c'est le phénomène de <strong>liquéfaction</strong>. À l'état normal, les grains de sable se touchent et se transmettent les efforts par leurs contacts, ce qui donne au sol sa résistance au cisaillement. Les secousses sismiques répétées font vibrer cet assemblage de grains, qui a tendance à se resserrer ; comme l'eau interstitielle ne peut pas s'évacuer assez vite, elle se retrouve comprimée et sa <strong>pression augmente fortement</strong>. D'après le principe de contrainte effective, si la pression de l'eau (u) augmente jusqu'à approcher la contrainte totale (σ), la contrainte effective (σ') qui maintenait les grains en contact tend vers zéro : les grains perdent le contact entre eux et le sol se comporte alors, pendant quelques instants, comme un <strong>liquide</strong>. Les conséquences peuvent être spectaculaires : tassements différentiels, inclinaison ou enfoncement de bâtiments, remontée d'objets enterrés plus légers que le sol liquéfié (canalisations, cuves), voire éjection de sable et d'eau en surface.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"190\" fill=\"#eef2ee\" rx=\"8\"/><line x1=\"150\" y1=\"8\" x2=\"150\" y2=\"182\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"75\" y=\"16\" fill=\"#4a7c59\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Avant le séisme</text><text x=\"225\" y=\"16\" fill=\"#c0392b\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Pendant la liquéfaction</text><rect x=\"15\" y=\"24\" width=\"120\" height=\"120\" fill=\"#dccdae\"/><g fill=\"#8a8a8a\" stroke=\"#5c3d1e\" stroke-width=\"0.6\"><circle cx=\"35\" cy=\"45\" r=\"8\"/><circle cx=\"55\" cy=\"45\" r=\"8\"/><circle cx=\"75\" cy=\"45\" r=\"8\"/><circle cx=\"95\" cy=\"45\" r=\"8\"/><circle cx=\"115\" cy=\"45\" r=\"8\"/><circle cx=\"45\" cy=\"61\" r=\"8\"/><circle cx=\"65\" cy=\"61\" r=\"8\"/><circle cx=\"85\" cy=\"61\" r=\"8\"/><circle cx=\"105\" cy=\"61\" r=\"8\"/><circle cx=\"35\" cy=\"77\" r=\"8\"/><circle cx=\"55\" cy=\"77\" r=\"8\"/><circle cx=\"75\" cy=\"77\" r=\"8\"/><circle cx=\"95\" cy=\"77\" r=\"8\"/><circle cx=\"115\" cy=\"77\" r=\"8\"/><circle cx=\"45\" cy=\"93\" r=\"8\"/><circle cx=\"65\" cy=\"93\" r=\"8\"/><circle cx=\"85\" cy=\"93\" r=\"8\"/><circle cx=\"105\" cy=\"93\" r=\"8\"/></g><rect x=\"55\" y=\"14\" width=\"30\" height=\"10\" fill=\"#6b6b6b\"/><text x=\"70\" y=\"140\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">grains en contact → résistance normale</text><rect x=\"165\" y=\"24\" width=\"120\" height=\"120\" fill=\"#7fa8bb\"/><g fill=\"#8a8a8a\" stroke=\"#5c3d1e\" stroke-width=\"0.6\" opacity=\"0.9\"><circle cx=\"190\" cy=\"50\" r=\"7\"/><circle cx=\"220\" cy=\"42\" r=\"7\"/><circle cx=\"250\" cy=\"55\" r=\"7\"/><circle cx=\"200\" cy=\"80\" r=\"7\"/><circle cx=\"235\" cy=\"75\" r=\"7\"/><circle cx=\"265\" cy=\"90\" r=\"7\"/><circle cx=\"185\" cy=\"105\" r=\"7\"/><circle cx=\"215\" cy=\"115\" r=\"7\"/><circle cx=\"255\" cy=\"120\" r=\"7\"/></g><rect x=\"205\" y=\"55\" width=\"30\" height=\"10\" fill=\"#6b6b6b\" transform=\"rotate(9 220 60)\"/><text x=\"225\" y=\"140\" fill=\"white\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">grains dispersés dans l'eau → résistance ≈ 0</text></svg>",
            "quiz": [
              {
                "q": "Quel type de sol est le plus sensible à la liquéfaction sous séisme ?",
                "opts": [
                  "Un gravier sec et compact",
                  "Un sable lâche et saturé d'eau",
                  "Une argile très plastique et sèche",
                  "Un granite fracturé"
                ],
                "c": 1,
                "e": "Les sables lâches et saturés d'eau sont les plus sensibles : leurs grains peu serrés se réarrangent sous les secousses, ce qui fait monter fortement la pression de l'eau piégée entre eux."
              },
              {
                "q": "Que devient la contrainte effective d'un sol lorsqu'il se liquéfie ?",
                "opts": [
                  "Elle augmente fortement",
                  "Elle tend vers zéro, car la pression de l'eau interstitielle augmente jusqu'à approcher la contrainte totale",
                  "Elle reste rigoureusement constante",
                  "Elle devient négative de façon permanente"
                ],
                "c": 1,
                "e": "Selon le principe de contrainte effective, si la pression de l'eau interstitielle rejoint la contrainte totale, la contrainte effective qui maintenait les grains en contact chute vers zéro et le sol perd sa résistance."
              },
              {
                "q": "Quelle conséquence typique peut-on observer en surface après une liquéfaction de sol ?",
                "opts": [
                  "Un assèchement immédiat et durable du sol",
                  "Des tassements différentiels, l'inclinaison de bâtiments et parfois des éjections de sable et d'eau",
                  "Une augmentation immédiate de la résistance du sol",
                  "La disparition totale et définitive de la nappe phréatique"
                ],
                "c": 1,
                "e": "La perte brutale de résistance du sol liquéfié provoque des tassements différentiels et peut incliner ou enfoncer des bâtiments, tandis que la surpression d'eau peut s'échapper en surface en entraînant du sable."
              }
            ]
          },
          {
            "title": "Le soutènement des tunnels : boulons, béton projeté et équilibre convergence-confinement",
            "content": "Creuser une galerie, c'est retirer localement le soutien qu'apportait la roche ou le sol en place : les contraintes qui s'exerçaient autrefois sur ce volume doivent désormais se redistribuer autour du vide créé. Sans intervention, les parois se déforment vers l'intérieur — on parle de <strong>convergence</strong> — et peuvent finir par s'effondrer si le massif est de mauvaise qualité. Deux techniques de soutènement, souvent combinées, limitent cette déformation : les <strong>boulons d'ancrage</strong>, de longues tiges métalliques scellées dans des forages radiaux, qui relient les blocs de roche entre eux et renforcent directement la résistance du massif environnant ; et le <strong>béton projeté</strong> (shotcrete), une fine couche de béton pulvérisée immédiatement sur la paroi, qui confine la surface et limite les chutes de blocs. L'art de l'ingénieur consiste à trouver le bon <strong>équilibre convergence-confinement</strong> : poser le soutènement trop tard laisse le massif se déformer excessivement, voire se rompre ; le poser trop tôt et trop rigide lui fait porter une charge inutilement élevée. L'objectif est d'installer le soutènement au moment où la courbe de réaction du massif et celle du soutènement s'équilibrent, à une déformation acceptable.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#f4f0e6\" rx=\"8\"/><text x=\"150\" y=\"16\" fill=\"#3b2a1a\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Courbes convergence-confinement</text><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"170\" stroke=\"#1e1a14\" stroke-width=\"1.2\"/><line x1=\"40\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"#1e1a14\" stroke-width=\"1.2\"/><text x=\"15\" y=\"30\" fill=\"#1e1a14\" font-size=\"7\" font-family=\"sans-serif\">pression</text><text x=\"170\" y=\"185\" fill=\"#1e1a14\" font-size=\"7\" font-family=\"sans-serif\">convergence (déformation) →</text><path d=\"M45 35 Q100 40 140 90 Q180 140 260 160\" fill=\"none\" stroke=\"#5c3d1e\" stroke-width=\"2\"/><text x=\"225\" y=\"152\" fill=\"#5c3d1e\" font-size=\"6.5\" font-family=\"sans-serif\">courbe du massif (sans soutènement)</text><path d=\"M100 165 L170 95\" fill=\"none\" stroke=\"#2c6e8a\" stroke-width=\"2\"/><text x=\"70\" y=\"88\" fill=\"#2c6e8a\" font-size=\"6.5\" font-family=\"sans-serif\">réaction du soutènement</text><text x=\"70\" y=\"98\" fill=\"#2c6e8a\" font-size=\"6.5\" font-family=\"sans-serif\">(boulons + béton projeté)</text><circle cx=\"152\" cy=\"112\" r=\"4\" fill=\"#c0392b\"/><text x=\"195\" y=\"110\" fill=\"#c0392b\" font-size=\"7\" font-family=\"sans-serif\" font-weight=\"bold\">équilibre</text><line x1=\"100\" y1=\"165\" x2=\"100\" y2=\"170\" stroke=\"#2c6e8a\" stroke-width=\"1.5\"/><text x=\"100\" y=\"182\" fill=\"#2c6e8a\" font-size=\"6\" text-anchor=\"middle\" font-family=\"sans-serif\">pose du soutènement</text></svg>",
            "quiz": [
              {
                "q": "Que représente la « convergence » lors du creusement d'une galerie ?",
                "opts": [
                  "L'augmentation de la température du massif rocheux",
                  "La déformation des parois de l'excavation vers l'intérieur après le creusement",
                  "Le volume total de terre excavée",
                  "La vitesse d'avancement du tunnelier"
                ],
                "c": 1,
                "e": "La convergence désigne le déplacement des parois de la galerie vers l'intérieur du vide créé, conséquence de la redistribution des contraintes autour de l'excavation."
              },
              {
                "q": "Quel est le rôle principal des boulons d'ancrage dans un tunnel ?",
                "opts": [
                  "Décorer la paroi de la galerie",
                  "Relier les blocs de roche entre eux et renforcer directement la résistance du massif environnant",
                  "Empêcher toute circulation d'air dans la galerie",
                  "Mesurer la température du massif"
                ],
                "c": 1,
                "e": "Scellés radialement dans le massif, les boulons d'ancrage solidarisent les blocs de roche entre eux, ce qui augmente la résistance globale du massif autour de l'excavation."
              },
              {
                "q": "Pourquoi l'ingénieur cherche-t-il un équilibre entre la courbe de réaction du massif et celle du soutènement, plutôt que d'installer un soutènement très rigide dès le début ?",
                "opts": [
                  "Uniquement pour économiser sur les boulons, sans autre raison technique",
                  "Un soutènement posé trop tôt et trop rigide reprend une charge inutilement élevée, alors qu'un léger relâchement contrôlé réduit la pression sur le soutènement",
                  "Parce que le béton projeté ne peut jamais être appliqué rapidement",
                  "Parce que la convergence est toujours nulle en présence de soutènement"
                ],
                "c": 1,
                "e": "La méthode convergence-confinement montre qu'un soutènement installé trop tôt et trop rigide supporte une charge excessive, alors qu'un relâchement contrôlé du massif avant la pose réduit la pression finale sur le soutènement, jusqu'à un point d'équilibre optimal."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ingenierie-miniere",
    "icon": "⛏️",
    "color": "#e65100",
    "title": "Ingénierie Minière",
    "desc": "De la fosse à ciel ouvert au remblai en pâte : exploiter un gisement de façon sûre et rentable",
    "modules": [
      {
        "level": "Découverte",
        "icon": "🟢",
        "sections": [
          {
            "title": "Ciel ouvert ou souterrain : qui décide ?",
            "content": "Face à un gisement, l'ingénieur minier doit choisir entre deux grandes stratégies d'exploitation : la <strong>fosse à ciel ouvert</strong> (creuser depuis la surface, en gradins successifs) ou la <strong>mine souterraine</strong> (galeries et puits menant directement au minerai). Ce choix dépend de trois facteurs principaux : la <strong>profondeur</strong> du gisement, sa <strong>géométrie</strong> (large et tabulaire, ou étroit et filonien) et sa <strong>teneur</strong> en métal. <br><br>En surface, une fosse permet d'extraire de grands volumes à faible coût par tonne — mais plus on descend, plus il faut retirer de roche stérile pour atteindre chaque tonne de minerai, un peu comme vider tout un lac pour récupérer une pièce tombée au fond. Passé un certain seuil de profondeur, ce <strong>rapport stérile/minerai</strong> devient trop coûteux : il devient alors plus économique de rejoindre directement le gisement par des galeries souterraines, plus sélectives mais plus chères à la tonne extraite.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#eef1ec\"/><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"170\" stroke=\"#333\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"#333\" stroke-width=\"1.5\"/><path d=\"M40,160 Q120,150 170,110 Q220,60 260,25\" fill=\"none\" stroke=\"#37474f\" stroke-width=\"2.5\"/><line x1=\"40\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"#8b1a1a\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><text x=\"150\" y=\"90\" text-anchor=\"middle\" font-size=\"7\" fill=\"#8b1a1a\" font-family=\"sans-serif\">seuil économique</text><text x=\"90\" y=\"150\" text-anchor=\"middle\" font-size=\"7\" fill=\"#2c6e8a\" font-family=\"sans-serif\">ciel ouvert rentable</text><text x=\"200\" y=\"45\" text-anchor=\"middle\" font-size=\"7\" fill=\"#5c3d1e\" font-family=\"sans-serif\">passage au souterrain</text><text x=\"160\" y=\"188\" text-anchor=\"middle\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\">Profondeur du gisement</text><text x=\"14\" y=\"100\" font-size=\"7\" fill=\"#333\" font-family=\"sans-serif\" transform=\"rotate(-90 14 100)\">Stérile extrait / tonne de minerai</text></svg>",
            "quiz": [
              {
                "q": "Quel facteur pousse le plus, avec la profondeur, à préférer une mine souterraine à une fosse à ciel ouvert ?",
                "opts": [
                  "Le rapport stérile/minerai à retirer pour atteindre chaque tonne de minerai",
                  "La couleur du minerai observée en surface",
                  "La distance au port d'exportation le plus proche",
                  "Le nombre d'employés disponibles sur le site"
                ],
                "c": 0,
                "e": "Plus on creuse profond dans une fosse, plus il faut retirer de roche stérile pour atteindre chaque tonne de minerai ; passé un certain seuil, ce surcoût rend le souterrain plus économique."
              },
              {
                "q": "Quel type de gisement se prête le mieux à une exploitation à ciel ouvert ?",
                "opts": [
                  "Un filon étroit et très profond",
                  "Un gisement large, tabulaire et proche de la surface",
                  "Un gisement uniquement accessible par bateau",
                  "Un gisement situé sous une nappe phréatique profonde"
                ],
                "c": 1,
                "e": "Un gisement large et proche de la surface permet d'extraire de grands volumes à faible coût par tonne avec une fosse, sans nécessiter un rapport stérile/minerai excessif."
              },
              {
                "q": "Pourquoi la mine souterraine reste-t-elle intéressante pour un gisement profond et étroit, malgré un coût à la tonne plus élevé ?",
                "opts": [
                  "Parce qu'elle ne nécessite aucun soutènement",
                  "Parce qu'elle produit toujours plus de tonnes par jour qu'une fosse",
                  "Parce qu'elle évite de devoir retirer un volume énorme de roche stérile sus-jacente",
                  "Parce qu'elle ne dépend pas de la teneur du gisement"
                ],
                "c": 2,
                "e": "En allant directement au gisement par des galeries, on évite d'avoir à retirer la masse de stérile qu'imposerait une fosse aussi profonde, même si l'extraction y est plus sélective et plus coûteuse à la tonne."
              }
            ]
          },
          {
            "title": "Ressource, réserve et teneur de coupure",
            "content": "Deux mots que l'on confond souvent en exploitation minière : la <strong>ressource</strong> et la <strong>réserve</strong>. La ressource est une estimation purement géologique de la quantité de métal présente dans le sol, obtenue à partir de sondages et de modèles — un peu comme le solde total affiché sur un relevé bancaire, sans tenir compte de ce qu'on peut réellement retirer. <br><br>La réserve, elle, ne retient que la part de cette ressource qu'il est <strong>économiquement et techniquement viable</strong> d'extraire avec les prix, les coûts et les technologies actuels : c'est l'argent que l'on peut vraiment dépenser aujourd'hui. Ce tri s'appuie sur la <strong>teneur de coupure</strong> : la concentration minimale en métal en dessous de laquelle extraire et traiter le minerai coûte plus cher que ce qu'il rapporte. Comme elle dépend du prix du métal, la teneur de coupure — et donc la taille de la réserve — varie avec le marché : une hausse du prix de l'or peut transformer une ressource jusque-là trop pauvre en réserve rentable, sans qu'un seul gramme de métal supplémentaire n'ait été découvert.",
            "svg": "<svg viewBox=\"0 0 280 200\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"200\" fill=\"#f4f2ec\"/><path d=\"M20,30 L260,30 L200,150 L80,150 Z\" fill=\"#cdd6d6\" stroke=\"#37474f\" stroke-width=\"1.2\"/><path d=\"M80,150 L200,150 L180,182 L100,182 Z\" fill=\"#37474f\" opacity=\"0.85\"/><line x1=\"30\" y1=\"100\" x2=\"250\" y2=\"100\" stroke=\"#8b1a1a\" stroke-width=\"1.2\" stroke-dasharray=\"5,3\"/><text x=\"253\" y=\"98\" font-size=\"6.5\" fill=\"#8b1a1a\" font-family=\"sans-serif\">teneur de coupure</text><text x=\"140\" y=\"55\" text-anchor=\"middle\" font-size=\"8\" fill=\"#1e1a14\" font-family=\"sans-serif\">RESSOURCE</text><text x=\"140\" y=\"68\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"#1e1a14\" font-family=\"sans-serif\">inférée / indiquée / mesurée</text><text x=\"140\" y=\"168\" text-anchor=\"middle\" font-size=\"8\" fill=\"white\" font-family=\"sans-serif\">RÉSERVE</text><text x=\"140\" y=\"177\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">viable économiquement</text></svg>",
            "quiz": [
              {
                "q": "Quelle est la différence essentielle entre une ressource et une réserve minière ?",
                "opts": [
                  "Ce sont deux termes strictement interchangeables",
                  "La ressource concerne uniquement l'or, la réserve tous les autres métaux",
                  "La réserve est toujours plus grande que la ressource",
                  "La réserve est la part de la ressource jugée économiquement et techniquement extractible"
                ],
                "c": 3,
                "e": "La ressource est une estimation géologique brute ; la réserve n'en retient que la part rentable et faisable avec les conditions économiques et techniques actuelles."
              },
              {
                "q": "Que représente la teneur de coupure ?",
                "opts": [
                  "La teneur minimale en métal au-dessus de laquelle l'extraction reste rentable",
                  "La teneur maximale tolérée avant que le minerai devienne toxique",
                  "La teneur moyenne mesurée sur l'ensemble du gisement",
                  "La teneur exigée par la réglementation environnementale"
                ],
                "c": 0,
                "e": "En dessous de la teneur de coupure, le coût d'extraction et de traitement dépasse la valeur du métal récupéré : ce n'est plus rentable de l'exploiter."
              },
              {
                "q": "Pourquoi une hausse du prix d'un métal peut-elle transformer une ressource en réserve sans nouvelle découverte ?",
                "opts": [
                  "Parce qu'elle augmente automatiquement la quantité de métal présente dans le sol",
                  "Parce qu'elle abaisse la teneur de coupure, rendant rentable une partie du gisement auparavant trop pauvre",
                  "Parce qu'elle réduit la teneur de coupure à zéro",
                  "Parce qu'elle transforme la roche stérile en minerai par réaction chimique"
                ],
                "c": 1,
                "e": "Un prix plus élevé permet de rentabiliser des teneurs plus faibles : la teneur de coupure baisse, et une partie de la ressource jusque-là non rentable devient réserve."
              }
            ]
          },
          {
            "title": "Le cycle de vie d'une mine : de l'exploration à la fermeture",
            "content": "Une mine traverse plusieurs <strong>phases</strong> bien distinctes, souvent étalées sur plusieurs décennies. L'<strong>exploration</strong> identifie et quantifie le gisement. L'<strong>étude de faisabilité</strong> évalue sa rentabilité technique et économique avant tout investissement majeur. La <strong>construction</strong> bâtit les infrastructures (accès, usine de traitement, logements). L'<strong>exploitation</strong>, phase productive, peut durer de quelques années à plusieurs décennies selon la taille du gisement. Enfin, la <strong>fermeture et réhabilitation</strong> remettent le site en état — revégétalisation, gestion à long terme des résidus, surveillance de la qualité de l'eau — une obligation légale et environnementale de plus en plus intégrée dès la conception du projet, et non plus traitée comme une simple formalité de fin de vie.",
            "quiz": [
              {
                "q": "Quelles sont, dans l'ordre, les grandes phases du cycle de vie d'une mine ?",
                "opts": [
                  "Exploitation, exploration, fermeture, faisabilité",
                  "Exploration, étude de faisabilité, construction, exploitation, fermeture et réhabilitation",
                  "Construction, fermeture, exploration, exploitation",
                  "Fermeture, construction, exploration, exploitation"
                ],
                "c": 1,
                "e": "Le cycle de vie type d'une mine suit cet ordre logique : exploration du gisement, étude de sa faisabilité économique, construction des infrastructures, exploitation productive, puis fermeture et réhabilitation du site."
              },
              {
                "q": "À quoi sert l'étude de faisabilité dans un projet minier ?",
                "opts": [
                  "À extraire les premières tonnes de minerai",
                  "À évaluer la rentabilité technique et économique du projet avant l'investissement majeur",
                  "À réhabiliter le site après la fermeture",
                  "À former les futurs employés de la mine"
                ],
                "c": 1,
                "e": "L'étude de faisabilité permet de vérifier, avant d'engager des investissements massifs, que le gisement peut être exploité de façon techniquement réalisable et économiquement rentable."
              },
              {
                "q": "Comment la phase de fermeture et réhabilitation d'une mine est-elle aujourd'hui généralement traitée ?",
                "opts": [
                  "Comme une simple formalité administrative de fin de projet, sans budget dédié",
                  "Comme une obligation intégrée dès la conception du projet, avec revégétalisation et surveillance à long terme",
                  "Elle n'existe pas dans la réglementation minière moderne",
                  "Elle ne concerne que les mines à ciel ouvert, jamais les mines souterraines"
                ],
                "c": 1,
                "e": "La réglementation minière moderne impose d'anticiper la fermeture et la réhabilitation dès la conception du projet (provisions financières, plan de revégétalisation, surveillance à long terme de la qualité de l'eau), plutôt que de la traiter comme une formalité de fin de vie."
              }
            ]
          }
        ]
      },
      {
        "level": "Lycée / Prépa",
        "icon": "🔵",
        "sections": [
          {
            "title": "Sous terre : méthodes d'exploitation et qualité du massif",
            "content": "Une fois sous terre, plusieurs <strong>méthodes d'exploitation</strong> permettent de récupérer le minerai selon la forme du gisement et la résistance de la roche. La méthode <strong>chambres-et-piliers</strong> laisse des colonnes de roche en place pour soutenir le toit, adaptée aux gisements plats comme le charbon ou la potasse. Le <strong>sous-niveaux abattus</strong> (sublevel stoping) fore de longs trous depuis des galeries intermédiaires pour abattre de grands volumes de minerai dans des filons plus verticaux. Le <strong>block caving</strong> provoque, à la base d'un gisement massif, un effondrement contrôlé qui se propage vers le haut sous son propre poids — le minerai fragmenté est récupéré par des points de soutirage. <br><br>Le choix entre ces méthodes dépend directement de la <strong>qualité du massif rocheux</strong>, évaluée sur le terrain grâce à l'indice <strong>RQD</strong> (Rock Quality Designation) : on additionne la longueur des morceaux de carotte de forage supérieurs à 10 cm, puis on divise par la longueur totale forée. Un RQD élevé (roche peu fracturée) autorise de grandes excavations ouvertes ; un RQD faible impose un soutènement renforcé ou des méthodes plus prudentes.",
            "svg": "<svg viewBox=\"0 0 300 150\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"150\" fill=\"#f2ece0\"/><rect x=\"4\" y=\"8\" width=\"88\" height=\"118\" fill=\"#e4d9bd\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><rect x=\"14\" y=\"18\" width=\"12\" height=\"88\" fill=\"#8b6a3a\"/><rect x=\"42\" y=\"18\" width=\"12\" height=\"88\" fill=\"#8b6a3a\"/><rect x=\"70\" y=\"18\" width=\"12\" height=\"88\" fill=\"#8b6a3a\"/><text x=\"48\" y=\"132\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"#1e1a14\" font-family=\"sans-serif\">Chambres-et-piliers</text><rect x=\"106\" y=\"8\" width=\"88\" height=\"118\" fill=\"#e4d9bd\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><line x1=\"112\" y1=\"30\" x2=\"194\" y2=\"30\" stroke=\"#5c3d1e\" stroke-width=\"2\"/><line x1=\"112\" y1=\"70\" x2=\"194\" y2=\"70\" stroke=\"#5c3d1e\" stroke-width=\"2\"/><line x1=\"112\" y1=\"110\" x2=\"194\" y2=\"110\" stroke=\"#5c3d1e\" stroke-width=\"2\"/><rect x=\"130\" y=\"32\" width=\"40\" height=\"36\" fill=\"#3a2c1a\"/><text x=\"150\" y=\"132\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">Sous-niveaux abattus</text><rect x=\"208\" y=\"8\" width=\"88\" height=\"118\" fill=\"#e4d9bd\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><path d=\"M215,20 L289,20 L265,90 L239,90 Z\" fill=\"#3a2c1a\"/><circle cx=\"252\" cy=\"112\" r=\"6\" fill=\"#8b1a1a\"/><text x=\"252\" y=\"132\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">Block caving</text></svg>",
            "quiz": [
              {
                "q": "Quelle méthode souterraine laisse des colonnes de roche en place pour soutenir le toit ?",
                "opts": [
                  "Block caving",
                  "Lixiviation en tas",
                  "Chambres-et-piliers",
                  "Foration diamantée"
                ],
                "c": 2,
                "e": "La méthode chambres-et-piliers alterne chambres vidées et piliers de roche laissés en place pour soutenir le toit, typique des gisements plats comme le charbon ou la potasse."
              },
              {
                "q": "Sur quel principe repose le block caving ?",
                "opts": [
                  "Le remplissage systématique de toutes les galeries par du béton",
                  "L'extraction du minerai uniquement par forage horizontal en surface",
                  "La dissolution chimique du minerai directement en place",
                  "Un effondrement contrôlé du massif rocheux qui se propage vers le haut sous son propre poids"
                ],
                "c": 3,
                "e": "Le sous-cavage initial déclenche un effondrement progressif et gravitaire du massif sus-jacent, qui se fragmente naturellement et est récupéré par des points de soutirage en base."
              },
              {
                "q": "Que mesure l'indice RQD ?",
                "opts": [
                  "La proportion de carotte de forage fragmentée en morceaux supérieurs à 10 cm, donc la fracturation du massif",
                  "La teneur en métal précieux du minerai",
                  "La profondeur exacte du gisement",
                  "La résistance chimique de la roche à l'acide"
                ],
                "c": 0,
                "e": "Le RQD divise la longueur des fragments de carotte supérieurs à 10 cm par la longueur totale forée : plus il est élevé, moins le massif est fracturé."
              }
            ]
          },
          {
            "title": "Du minerai au métal : traitement et drainage minier acide",
            "content": "Le minerai extrait n'est pas du métal pur : il faut d'abord le préparer. Le <strong>concassage</strong> réduit les blocs de plusieurs dizaines de centimètres en fragments centimétriques, puis le <strong>broyage</strong> les transforme en une poudre fine, libérant les grains du minéral utile emprisonnés dans la gangue. Vient ensuite la <strong>concentration</strong>, qui sépare le minéral valorisable de la roche stérile : la <strong>flottation</strong> exploite des bulles d'air et des réactifs chimiques pour faire flotter sélectivement les grains de sulfures (cuivre, plomb, zinc) tandis que la gangue coule, produisant un concentré riche et des résidus (stériles) stockés dans des bassins. <br><br>Ce sont justement ces résidus qui posent le principal risque environnemental du site : lorsqu'ils contiennent de la <strong>pyrite</strong> (FeS₂), son contact avec l'eau et l'oxygène de l'air déclenche une réaction d'oxydation qui produit une eau très acide chargée en métaux dissous — le <strong>drainage minier acide</strong> (DMA). Cette réaction, souvent accélérée par des bactéries, peut se poursuivre pendant des décennies après la fermeture d'une mine si les résidus ne sont pas correctement confinés.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"190\" fill=\"#eef1ec\"/><rect x=\"6\" y=\"15\" width=\"60\" height=\"34\" fill=\"#8b7355\" stroke=\"#5c3d1e\"/><text x=\"36\" y=\"35\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Minerai brut</text><rect x=\"82\" y=\"15\" width=\"60\" height=\"34\" fill=\"#6b5636\" stroke=\"#5c3d1e\"/><text x=\"112\" y=\"35\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Concassage</text><rect x=\"158\" y=\"15\" width=\"60\" height=\"34\" fill=\"#4a3a24\" stroke=\"#5c3d1e\"/><text x=\"188\" y=\"35\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Broyage</text><rect x=\"234\" y=\"15\" width=\"60\" height=\"34\" fill=\"#2c5c7a\" stroke=\"#1e3a4a\"/><text x=\"264\" y=\"30\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">Concentration</text><text x=\"264\" y=\"40\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">flottation</text><defs><marker id=\"minA1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#333\"/></marker><marker id=\"minA2\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#8b1a1a\"/></marker><marker id=\"minA3\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#2c6e2c\"/></marker></defs><path d=\"M66,32 L80,32\" stroke=\"#333\" stroke-width=\"1.5\" marker-end=\"url(#minA1)\"/><path d=\"M142,32 L156,32\" stroke=\"#333\" stroke-width=\"1.5\" marker-end=\"url(#minA1)\"/><path d=\"M218,32 L232,32\" stroke=\"#333\" stroke-width=\"1.5\" marker-end=\"url(#minA1)\"/><path d=\"M244,49 L120,62\" stroke=\"#2c6e2c\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#minA3)\"/><rect x=\"40\" y=\"64\" width=\"90\" height=\"28\" fill=\"#2c6e2c\"/><text x=\"85\" y=\"82\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Concentré (métal)</text><path d=\"M264,49 L264,75\" stroke=\"#333\" stroke-width=\"1.5\" marker-end=\"url(#minA1)\"/><rect x=\"220\" y=\"80\" width=\"88\" height=\"28\" fill=\"#8b6a3a\"/><text x=\"264\" y=\"98\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">Résidus + pyrite</text><path d=\"M264,108 L264,128\" stroke=\"#8b1a1a\" stroke-width=\"1.5\" marker-end=\"url(#minA2)\"/><text x=\"264\" y=\"140\" text-anchor=\"middle\" font-size=\"6\" fill=\"#8b1a1a\" font-family=\"sans-serif\">+ O₂ + H₂O</text><rect x=\"180\" y=\"148\" width=\"115\" height=\"32\" fill=\"#5c1a1a\"/><text x=\"237\" y=\"163\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Eau acide (DMA)</text><text x=\"237\" y=\"174\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">pH bas, métaux dissous</text></svg>",
            "quiz": [
              {
                "q": "Dans quel ordre le minerai brut est-il préparé avant la concentration ?",
                "opts": [
                  "Broyage, puis concassage",
                  "Concassage, puis broyage",
                  "Flottation, puis concassage",
                  "Lixiviation, puis broyage"
                ],
                "c": 1,
                "e": "On réduit d'abord la taille des blocs par concassage, puis on affine en poudre fine par broyage, afin de libérer les grains du minéral utile avant la concentration."
              },
              {
                "q": "Sur quel principe repose la flottation utilisée pour concentrer des sulfures comme ceux du cuivre ou du zinc ?",
                "opts": [
                  "Un aimant puissant attire uniquement les sulfures métalliques",
                  "Une centrifugation sépare les particules selon leur couleur",
                  "Des bulles d'air et des réactifs font flotter sélectivement les grains du minéral utile tandis que la gangue coule",
                  "Une chauffe intense fait fondre uniquement le minéral utile"
                ],
                "c": 2,
                "e": "La flottation exploite l'hydrophobicité sélective des sulfures : des réactifs les rendent flottables au contact de bulles d'air, alors que la gangue, plus hydrophile, reste dans la pulpe et coule."
              },
              {
                "q": "Quelle réaction est à l'origine du drainage minier acide sur des résidus contenant de la pyrite ?",
                "opts": [
                  "La dissolution du concentré métallique dans l'eau de pluie",
                  "La fermentation de la matière organique contenue dans le minerai",
                  "La cristallisation du sel présent dans les eaux souterraines",
                  "L'oxydation de la pyrite (FeS₂) au contact de l'eau et de l'oxygène de l'air"
                ],
                "c": 3,
                "e": "La pyrite exposée à l'air et à l'eau s'oxyde, libérant des ions Fe²⁺, des sulfates et des protons H⁺ : c'est cette acidification, souvent accélérée par des bactéries, qui définit le drainage minier acide."
              }
            ]
          }
        ]
      },
      {
        "level": "Licence",
        "icon": "🟠",
        "sections": [
          {
            "title": "Piliers, contraintes et qualité du massif",
            "content": "Lorsqu'on retire du minerai en profondeur, le poids des terrains sus-jacents ne disparaît pas : il se redistribue sur les piliers et les parois restants, provoquant une <strong>concentration de contraintes</strong> — un peu comme lorsqu'on retire une pierre d'un pont en pierres sèches, le poids du pont se reporte sur les pierres voisines. Plus un pilier est étroit par rapport à la hauteur excavée, plus la contrainte qu'il supporte augmente ; le dimensionner correctement (largeur, hauteur, disposition) est essentiel pour éviter un écrasement brutal. <br><br>Cette conception s'appuie sur des systèmes de <strong>classification du massif rocheux</strong> comme le <strong>RMR</strong> (Rock Mass Rating) ou le <strong>GSI</strong> (Geological Strength Index) de Hoek, qui combinent la résistance de la roche intacte, l'espacement et l'état des fractures pour attribuer une note de qualité — d'environ 10 (massif très dégradé) à 100 (roche pratiquement intacte). Cette note conditionne directement les paramètres de résistance utilisés dans les calculs de stabilité, et donc la taille des piliers ou le soutènement nécessaire pour une excavation donnée.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"190\" fill=\"#f2ece0\"/><rect x=\"0\" y=\"0\" width=\"300\" height=\"20\" fill=\"#8b7355\"/><text x=\"150\" y=\"14\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">terrains sus-jacents</text><rect x=\"0\" y=\"130\" width=\"60\" height=\"50\" fill=\"#5c4030\"/><rect x=\"240\" y=\"130\" width=\"60\" height=\"50\" fill=\"#5c4030\"/><text x=\"30\" y=\"158\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\" transform=\"rotate(-90 30 158)\">pilier</text><text x=\"270\" y=\"158\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\" transform=\"rotate(-90 270 158)\">pilier</text><path d=\"M60,130 Q150,40 240,130\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"2\"/><path d=\"M75,130 Q150,60 225,130\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"1.5\" opacity=\".7\"/><path d=\"M90,130 Q150,80 210,130\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"1.2\" opacity=\".5\"/><text x=\"150\" y=\"55\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"#8b1a1a\" font-family=\"sans-serif\">report des contraintes en arche</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"#1e1a14\" font-family=\"sans-serif\">chambre vide</text><rect x=\"60\" y=\"165\" width=\"180\" height=\"8\" fill=\"url(#gsigrad)\"/><defs><linearGradient id=\"gsigrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8b1a1a\"/><stop offset=\"1\" stop-color=\"#2c6e2c\"/></linearGradient></defs><text x=\"55\" y=\"178\" text-anchor=\"end\" font-size=\"6\" fill=\"#333\" font-family=\"sans-serif\">GSI 10</text><text x=\"245\" y=\"178\" font-size=\"6\" fill=\"#333\" font-family=\"sans-serif\">GSI 100</text></svg>",
            "quiz": [
              {
                "q": "Que se passe-t-il pour les contraintes autour d'une excavation souterraine lorsqu'on retire du minerai ?",
                "opts": [
                  "Elles se redistribuent sur les piliers et parois environnants, qui se concentrent davantage",
                  "Elles disparaissent totalement autour du vide créé",
                  "Elles se répartissent uniformément dans toute la croûte terrestre",
                  "Elles diminuent proportionnellement à la profondeur"
                ],
                "c": 0,
                "e": "Le poids des terrains ne disparaît pas avec le vide créé : il se reporte sur les structures restantes (piliers, parois), qui subissent alors une concentration de contraintes plus forte."
              },
              {
                "q": "Que combinent des systèmes comme le RMR ou le GSI pour noter la qualité d'un massif rocheux ?",
                "opts": [
                  "Uniquement la teneur en métal du gisement",
                  "La résistance de la roche intacte et l'état/espacement des fractures",
                  "Uniquement la profondeur du massif rocheux",
                  "Le coût de forage et le prix du carburant"
                ],
                "c": 1,
                "e": "Le RMR et le GSI combinent la résistance de la matrice rocheuse et les caractéristiques des fractures (espacement, état) pour attribuer une note de qualité au massif, utilisée ensuite dans les calculs de stabilité."
              },
              {
                "q": "Pourquoi un pilier très étroit par rapport à la hauteur excavée est-il plus à risque ?",
                "opts": [
                  "Parce qu'il contient toujours moins de minerai valorisable",
                  "Parce qu'il est systématiquement plus riche en pyrite",
                  "Parce qu'il concentre une contrainte plus élevée sur une plus petite section",
                  "Parce qu'il empêche la ventilation de la mine"
                ],
                "c": 2,
                "e": "Le rapport largeur/hauteur d'un pilier gouverne la contrainte qu'il supporte : plus il est étroit pour une même hauteur excavée, plus la contrainte concentrée sur sa section est élevée, ce qui augmente le risque d'écrasement."
              }
            ]
          },
          {
            "title": "Pourquoi une fosse a une taille limite",
            "content": "Une fosse à ciel ouvert ne peut pas s'agrandir indéfiniment : chaque tonne de minerai supplémentaire récupérée au fond de la fosse impose de retirer davantage de roche stérile sur des pentes de plus en plus vastes pour rester stable. Il existe donc une <strong>limite économique de la fosse</strong> : le contour au-delà duquel creuser plus profond coûterait plus cher (en stérile à enlever) que ce que rapporterait le minerai supplémentaire récupéré. <br><br>Pour trouver ce contour optimal, les ingénieurs découpent le gisement en un <strong>modèle de blocs</strong> (des milliers de petits volumes, chacun avec sa teneur estimée et sa valeur économique nette), puis cherchent l'ensemble de blocs à extraire qui maximise la valeur totale, tout en respectant les pentes maximales stables. L'algorithme de <strong>Lerchs-Grossman</strong>, historiquement le premier à résoudre ce problème de façon rigoureuse, transforme cette recherche en un problème de graphe : il trouve la combinaison de blocs qui donne la plus grande valeur cumulée possible, un peu comme on chercherait le chemin le plus rentable dans un réseau de possibilités plutôt que de tester toutes les combinaisons une par une.",
            "svg": "<svg viewBox=\"0 0 280 200\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"200\" fill=\"#eef1ec\"/><path d=\"M140,20 L230,60 L230,150 L140,190 L50,150 L50,60 Z\" fill=\"none\" stroke=\"#9aa8a0\" stroke-width=\"1.5\"/><path d=\"M140,45 L205,75 L205,140 L140,168 L75,140 L75,75 Z\" fill=\"none\" stroke=\"#5c8a6a\" stroke-width=\"1.5\"/><path d=\"M140,68 L182,88 L182,128 L140,148 L98,128 L98,88 Z\" fill=\"none\" stroke=\"#37474f\" stroke-width=\"2.2\"/><text x=\"232\" y=\"58\" font-size=\"6.3\" fill=\"#7a8a82\" font-family=\"sans-serif\">contour à prix élevé</text><text x=\"207\" y=\"76\" font-size=\"6.3\" fill=\"#4a6e58\" font-family=\"sans-serif\">contour intermédiaire</text><text x=\"140\" y=\"108\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#37474f\" font-family=\"sans-serif\" font-weight=\"bold\">fosse optimale</text><text x=\"140\" y=\"120\" text-anchor=\"middle\" font-size=\"6\" fill=\"#37474f\" font-family=\"sans-serif\">VAN maximale</text></svg>",
            "quiz": [
              {
                "q": "Pourquoi une fosse à ciel ouvert ne peut-elle pas s'agrandir indéfiniment ?",
                "opts": [
                  "Parce que la loi limite la taille des fosses à 300 mètres de profondeur",
                  "Parce que le minerai devient chimiquement instable en profondeur",
                  "Parce que les pentes deviennent automatiquement verticales",
                  "Parce qu'au-delà d'une certaine limite, le coût du stérile supplémentaire dépasse la valeur du minerai récupéré"
                ],
                "c": 3,
                "e": "Chaque extension de la fosse impose de retirer plus de stérile sur des pentes plus vastes ; passé un certain contour, ce coût supplémentaire dépasse la valeur du minerai gagné, ce qui définit la limite économique."
              },
              {
                "q": "Sur quoi repose un modèle de blocs utilisé pour l'optimisation de fosse ?",
                "opts": [
                  "Le découpage du gisement en petits volumes, chacun associé à une teneur estimée et une valeur économique nette",
                  "Une moyenne unique de teneur appliquée à tout le gisement",
                  "Le nombre d'employés disponibles pour chaque équipe",
                  "La couleur visuelle du minerai observée en surface"
                ],
                "c": 0,
                "e": "Le modèle de blocs discrétise le gisement en milliers de petits volumes, chacun avec sa propre teneur estimée et sa valeur économique nette, ce qui permet d'optimiser le contour de la fosse bloc par bloc."
              },
              {
                "q": "Que cherche à résoudre l'algorithme de Lerchs-Grossman ?",
                "opts": [
                  "Le nombre optimal de camions à acheter pour la mine",
                  "L'ensemble de blocs à extraire qui maximise la valeur totale sous contrainte de pentes stables",
                  "La composition chimique exacte du minerai",
                  "Le meilleur emplacement pour le bureau administratif du site"
                ],
                "c": 1,
                "e": "Lerchs-Grossman reformule la recherche du contour optimal comme un problème de graphe, identifiant la combinaison de blocs qui maximise la valeur cumulée tout en respectant les contraintes de pente."
              }
            ]
          }
        ]
      },
      {
        "level": "Master / Ingénieur",
        "icon": "🟣",
        "sections": [
          {
            "title": "Lerchs-Grossman en rigueur : de l'intuition au graphe économique",
            "content": "Formalisé, le problème de la fosse ultime consiste à choisir, parmi tous les sous-ensembles possibles de blocs du modèle économique, celui qui maximise la somme des valeurs nettes des blocs extraits, sous la contrainte que chaque bloc retiré ne déstabilise pas les pentes des blocs situés au-dessus de lui. Lerchs et Grossman (1965) ont montré que ce problème combinatoire, en apparence intraitable à l'échelle d'un gisement réel (des millions de blocs), pouvait se reformuler comme la recherche d'une <strong>coupe de valeur maximale</strong> dans un graphe orienté : chaque bloc devient un sommet, et des arcs relient chaque bloc aux blocs sus-jacents nécessaires à son accès selon l'angle de pente retenu. <br><br>Résoudre ce problème de graphe (équivalent à un problème de flot maximal / coupe minimale) donne la <strong>fosse optimale unique</strong> pour un scénario économique donné (prix, coûts, teneurs). En pratique, on fait varier ces paramètres pour générer une famille de fosses imbriquées, qui servent ensuite à construire le <strong>séquencement d'exploitation</strong> (pushback design) dans le temps, en combinant souvent programmation linéaire et méta-heuristiques pour intégrer les contraintes de capacité de traitement et de taux de production.",
            "svg": "<svg viewBox=\"0 0 280 190\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"190\" fill=\"#eef1ec\"/><rect x=\"10\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"60\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"110\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"160\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"210\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"10\" y=\"50\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"60\" y=\"50\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"110\" y=\"50\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"160\" y=\"50\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"210\" y=\"50\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"10\" y=\"90\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"60\" y=\"90\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"110\" y=\"90\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"160\" y=\"90\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"210\" y=\"90\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"10\" y=\"130\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".3\"/><rect x=\"60\" y=\"130\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".3\"/><rect x=\"110\" y=\"130\" width=\"48\" height=\"38\" fill=\"#2c6e2c\" opacity=\".6\"/><rect x=\"160\" y=\"130\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".3\"/><rect x=\"210\" y=\"130\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".3\"/><rect x=\"6\" y=\"6\" width=\"256\" height=\"126\" fill=\"none\" stroke=\"#37474f\" stroke-width=\"3\"/><rect x=\"106\" y=\"126\" width=\"56\" height=\"46\" fill=\"none\" stroke=\"#333\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><text x=\"140\" y=\"184\" text-anchor=\"middle\" font-size=\"6\" fill=\"#333\" font-family=\"sans-serif\">fosse optimale (trait épais) — bloc riche isolé laissé en place (pointillé)</text></svg>",
            "quiz": [
              {
                "q": "Comment Lerchs et Grossman ont-ils reformulé le problème du contour de fosse optimal ?",
                "opts": [
                  "Comme un simple calcul de moyenne pondérée des teneurs du gisement",
                  "Comme un problème de programmation dynamique appliqué uniquement au prix du carburant",
                  "Comme la recherche d'une coupe de valeur maximale dans un graphe orienté reliant chaque bloc aux blocs nécessaires à son accès",
                  "Comme une équation différentielle décrivant la propagation des fractures"
                ],
                "c": 2,
                "e": "Lerchs et Grossman ont montré que le choix optimal de blocs se ramène à un problème de graphe (coupe de valeur maximale), soluble efficacement même sur un modèle de blocs comportant des millions d'éléments."
              },
              {
                "q": "Dans le modèle de blocs illustré, pourquoi un bloc de minerai profond peut-il rester non extrait par la fosse optimale ?",
                "opts": [
                  "Parce que sa teneur est automatiquement nulle en profondeur",
                  "Parce que la réglementation interdit de dépasser une certaine profondeur en fosse",
                  "Parce que les blocs profonds ne peuvent jamais être valorisés, même en souterrain",
                  "Parce que le stérile à retirer pour y accéder coûterait plus que la valeur du minerai récupéré"
                ],
                "c": 3,
                "e": "Un bloc de valeur positive peut rester en dehors de la fosse optimale si l'algorithme détermine que le stérile nécessaire pour y accéder, compte tenu des pentes stables, coûte plus que ce bloc ne rapporte."
              },
              {
                "q": "Que permet de construire la génération de plusieurs fosses imbriquées à différents scénarios économiques ?",
                "opts": [
                  "Le séquencement d'exploitation dans le temps (pushback design)",
                  "Le calcul direct du prix de vente final du métal",
                  "La composition chimique exacte de chaque bloc",
                  "Le nombre total d'employés nécessaires sur le site"
                ],
                "c": 0,
                "e": "En faisant varier les hypothèses économiques, on obtient une famille de fosses imbriquées qui servent de base au séquencement (pushback design), combiné à de la programmation mathématique et des méta-heuristiques."
              }
            ]
          },
          {
            "title": "Remblayer pour mieux extraire : le remblai en pâte cimentée",
            "content": "Une fois un chantier souterrain vidé de son minerai, le laisser béant n'est pas anodin : il fragilise les piliers voisins et peut favoriser la <strong>subsidence</strong> (affaissement en surface). Le <strong>remblai cimenté en pâte</strong> (CPB, paste backfill) répond à ce problème en recyclant directement les résidus de traitement (les mêmes stériles fins évoqués plus haut) mélangés à un liant (3 à 6 % de ciment) pour obtenir une pâte épaisse, pompée dans le chantier vide où elle durcit en quelques jours ou semaines, atteignant une résistance de l'ordre de 0,5 à 5 MPa. <br><br>Ce remblai joue plusieurs rôles à la fois : il soutient les parois et limite la convergence des piliers, il permet souvent de <strong>récupérer une partie du minerai laissé dans les piliers</strong> une fois les chantiers voisins consolidés — un minerai autrement définitivement perdu — et, en confinant les résidus sulfurés sous terre plutôt qu'en surface, il réduit fortement l'exposition à l'oxygène et à l'eau de pluie, donc le risque de drainage minier acide. C'est un exemple typique où une contrainte environnementale (gérer les résidus) devient un levier technique et économique (soutènement, récupération de minerai).",
            "svg": "<svg viewBox=\"0 0 300 150\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"150\" fill=\"#f2ece0\"/><rect x=\"4\" y=\"10\" width=\"88\" height=\"110\" fill=\"#dcd0b0\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><rect x=\"18\" y=\"20\" width=\"20\" height=\"90\" fill=\"#5c4030\"/><rect x=\"58\" y=\"20\" width=\"20\" height=\"90\" fill=\"#5c4030\"/><text x=\"48\" y=\"128\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">1. chantier vidé</text><rect x=\"106\" y=\"10\" width=\"88\" height=\"110\" fill=\"#dcd0b0\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><rect x=\"120\" y=\"20\" width=\"20\" height=\"90\" fill=\"#5c4030\"/><rect x=\"160\" y=\"20\" width=\"20\" height=\"90\" fill=\"#5c4030\"/><rect x=\"140\" y=\"20\" width=\"20\" height=\"90\" fill=\"#c0945a\"/><text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">2. remblai en pâte</text><rect x=\"208\" y=\"10\" width=\"88\" height=\"110\" fill=\"#dcd0b0\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><rect x=\"222\" y=\"20\" width=\"20\" height=\"90\" fill=\"#c0945a\"/><rect x=\"242\" y=\"20\" width=\"20\" height=\"90\" fill=\"#c0945a\"/><rect x=\"262\" y=\"20\" width=\"20\" height=\"90\" fill=\"#3a2c1a\" opacity=\".3\"/><text x=\"252\" y=\"128\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">3. pilier récupéré</text></svg>",
            "quiz": [
              {
                "q": "Quel est le rôle principal du remblai cimenté en pâte (CPB) dans un chantier souterrain vidé ?",
                "opts": [
                  "Remplacer entièrement le besoin de creuser de nouvelles galeries",
                  "Soutenir les parois, limiter la convergence des piliers et permettre de récupérer une partie du minerai des piliers voisins",
                  "Servir uniquement de voie de circulation pour les engins",
                  "Augmenter la teneur en métal du minerai restant en place"
                ],
                "c": 1,
                "e": "Le CPB soutient mécaniquement le chantier remblayé, ce qui permet ensuite d'exploiter en toute sécurité les piliers voisins auparavant laissés en place pour le soutènement."
              },
              {
                "q": "Pourquoi le remblai en pâte réduit-il le risque de drainage minier acide ?",
                "opts": [
                  "Parce qu'il neutralise chimiquement toute la pyrite avant remblayage",
                  "Parce qu'il empêche définitivement toute infiltration d'eau dans la mine",
                  "Parce qu'il confine les résidus sulfurés sous terre, loin de l'oxygène et de l'eau de pluie",
                  "Parce qu'il transforme les résidus en minerai valorisable"
                ],
                "c": 2,
                "e": "En plaçant les résidus sulfurés sous terre plutôt qu'en surface, on limite fortement leur exposition à l'oxygène atmosphérique et à l'eau de pluie, deux conditions nécessaires à l'oxydation de la pyrite."
              },
              {
                "q": "D'où provient la matière première du remblai en pâte cimentée ?",
                "opts": [
                  "De roches stériles importées d'une autre mine",
                  "Du minerai brut non traité",
                  "De sable de rivière prélevé en surface",
                  "Des résidus de traitement du minerai (tailings), mélangés à un liant"
                ],
                "c": 3,
                "e": "Le CPB recycle directement les résidus fins issus de la concentration du minerai, auxquels on ajoute 3 à 6 % de liant pour obtenir une pâte pompable qui durcit une fois en place."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "hydrogeologie",
    "icon": "💧",
    "color": "#1565c0",
    "title": "Hydrogéologie",
    "desc": "Écoulements souterrains, loi de Darcy, essais de pompage et protection des captages : comprendre et gérer la ressource en eau souterraine",
    "modules": [
      {
        "level": "Découverte",
        "icon": "🟢",
        "sections": [
          {
            "title": "Qu'est-ce qu'un aquifère ?",
            "content": "Sous nos pieds, la roche et le sol contiennent souvent de l'eau : c'est ce qu'on appelle un <strong>aquifère</strong>, une couche capable de stocker de l'eau dans ses pores ou ses fissures et de la laisser circuler. La première nappe rencontrée sous la surface s'appelle la <strong>nappe phréatique</strong>. Sa limite supérieure est la surface libre : au-dessus, le sol contient à la fois de l'air et de l'eau, c'est la zone non saturée ; au-dessous, tous les vides sont remplis d'eau, c'est la zone saturée. Cette eau ne vient pas de nulle part : dans le <strong>cycle de l'eau</strong>, une partie de la pluie s'infiltre lentement à travers le sol jusqu'à atteindre la nappe, un processus appelé <strong>recharge</strong>. C'est cette réserve souterraine, invisible mais immense, qui alimente les puits, les sources naturelles et une grande partie de l'eau potable consommée dans le monde.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:360px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#eaf2f8\" rx=\"8\"/><rect x=\"0\" y=\"60\" width=\"400\" height=\"190\" fill=\"#d9c9a3\"/><rect x=\"0\" y=\"150\" width=\"400\" height=\"100\" fill=\"#7fb3d5\"/><rect x=\"0\" y=\"150\" width=\"400\" height=\"100\" fill=\"#5499c7\" opacity=\"0.4\"/><line x1=\"0\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"#1565c0\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><text x=\"330\" y=\"145\" fill=\"#1565c0\" font-size=\"11\" font-family=\"sans-serif\" font-weight=\"bold\">Nappe (eau)</text><rect x=\"185\" y=\"20\" width=\"14\" height=\"150\" fill=\"#7a7a7a\"/><rect x=\"178\" y=\"10\" width=\"28\" height=\"14\" fill=\"#4a4a4a\"/><line x1=\"192\" y1=\"34\" x2=\"192\" y2=\"150\" stroke=\"#333\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><text x=\"215\" y=\"30\" fill=\"#3b2a1a\" font-size=\"10\" font-family=\"sans-serif\">Puits</text><text x=\"20\" y=\"80\" fill=\"#3b2a1a\" font-size=\"10\" font-family=\"sans-serif\">Zone non saturée</text><text x=\"20\" y=\"200\" fill=\"#0d3d61\" font-size=\"10\" font-family=\"sans-serif\" font-weight=\"bold\">Zone saturée (aquifère)</text><path d=\"M60,10 C65,25 55,30 60,40\" stroke=\"#1565c0\" stroke-width=\"2\" fill=\"none\"/><path d=\"M100,10 C105,25 95,30 100,40\" stroke=\"#1565c0\" stroke-width=\"2\" fill=\"none\"/><text x=\"45\" y=\"10\" fill=\"#1565c0\" font-size=\"9\" font-family=\"sans-serif\">infiltration</text></svg>",
            "quiz": [
              {
                "q": "Qu'appelle-t-on un aquifère ?",
                "opts": [
                  "Un lac souterrain entièrement vide entre deux couches de roche imperméable",
                  "Une rivière qui coule uniquement sous la surface du sol",
                  "Une couche de roche ou de sol capable de stocker de l'eau et de la laisser circuler",
                  "Un réservoir artificiel construit pour stocker l'eau potable"
                ],
                "c": 2,
                "e": "Un aquifère est une formation géologique (sable, grès, calcaire fracturé...) dont les pores ou les fissures sont suffisamment nombreux et connectés pour stocker de l'eau et permettre son écoulement, contrairement à une roche imperméable."
              },
              {
                "q": "Que représente la surface libre de la nappe phréatique ?",
                "opts": [
                  "La quantité totale d'eau douce disponible sur un continent",
                  "La profondeur maximale à laquelle un puits peut être creusé",
                  "La couche de roche imperméable qui empêche toute infiltration",
                  "La limite supérieure de la zone saturée en eau, sous laquelle tous les vides sont remplis d'eau"
                ],
                "c": 3,
                "e": "Au-dessus de la surface libre, le sol contient de l'air et de l'eau (zone non saturée) ; au-dessous, tous les vides sont remplis d'eau (zone saturée). C'est cette limite que touche un puits qui commence à donner de l'eau."
              },
              {
                "q": "Comment l'eau de pluie rejoint-elle généralement une nappe souterraine ?",
                "opts": [
                  "Elle rejoint directement la nappe uniquement par les cours d'eau de surface",
                  "Elle ruisselle toujours vers la mer sans jamais s'infiltrer dans le sol",
                  "Elle s'infiltre lentement à travers le sol jusqu'à atteindre la nappe, lors de la recharge",
                  "Elle s'évapore systématiquement avant de pouvoir atteindre le sous-sol"
                ],
                "c": 2,
                "e": "La recharge correspond à l'infiltration lente d'une partie des précipitations à travers le sol et la zone non saturée ; c'est ce mécanisme, réparti sur l'ensemble du territoire, qui renouvelle en permanence les réserves souterraines."
              }
            ]
          },
          {
            "title": "Le cycle de l'eau et la recharge des nappes",
            "content": "Le <strong>cycle de l'eau</strong> décrit le mouvement continu de l'eau entre l'atmosphère, la surface et le sous-sol. Une partie des précipitations ruisselle vers les rivières, une autre s'évapore ou est absorbée par les plantes (évapotranspiration), et une dernière partie s'<strong>infiltre</strong> dans le sol pour rejoindre, en profondeur, la <strong>nappe d'eau souterraine</strong> — c'est la <strong>recharge</strong>. Cette part infiltrée dépend fortement de la nature du sol (perméable ou imperméable), de la pente du terrain, de la végétation et de l'intensité des pluies. Une nappe se recharge donc lentement, souvent sur plusieurs mois voire plusieurs années entre la pluie et son arrivée effective dans l'aquifère, ce qui explique l'inertie caractéristique des ressources en eau souterraine face aux sécheresses ou aux pluies exceptionnelles.",
            "quiz": [
              {
                "q": "Que désigne la 'recharge' d'une nappe d'eau souterraine ?",
                "opts": [
                  "Le pompage de l'eau pour l'irrigation",
                  "L'infiltration de l'eau de pluie qui rejoint la nappe en profondeur",
                  "L'évaporation de l'eau de surface",
                  "La pollution progressive de l'aquifère"
                ],
                "c": 1,
                "e": "La recharge correspond à la part des précipitations qui s'infiltre à travers le sol et atteint la nappe souterraine, réalimentant ainsi le réservoir en eau."
              },
              {
                "q": "De quoi dépend principalement la part des précipitations qui s'infiltre dans le sol ?",
                "opts": [
                  "Uniquement de la température de l'air",
                  "De la nature du sol, de la pente, de la végétation et de l'intensité des pluies",
                  "Uniquement de la couleur du sol",
                  "De la position géographique par rapport à l'équateur uniquement"
                ],
                "c": 1,
                "e": "L'infiltration dépend de plusieurs facteurs combinés : perméabilité du sol, pente du terrain, couverture végétale et intensité des précipitations — un sol imperméable ou une pluie très intense favorisent plutôt le ruissellement."
              },
              {
                "q": "Pourquoi les nappes souterraines réagissent-elles avec un temps de retard aux sécheresses ou aux fortes pluies ?",
                "opts": [
                  "Parce que l'eau souterraine ne bouge jamais",
                  "Parce que l'infiltration et le trajet de l'eau vers la nappe prennent du temps, parfois plusieurs mois à plusieurs années",
                  "Parce que les nappes sont totalement indépendantes du climat",
                  "Parce que la recharge se produit instantanément, sans aucun délai"
                ],
                "c": 1,
                "e": "L'eau infiltrée met du temps à traverser la zone non saturée avant d'atteindre la nappe : ce délai, qui peut s'étendre sur plusieurs mois ou années, donne aux ressources souterraines une inertie caractéristique face aux variations climatiques."
              }
            ]
          }
        ]
      },
      {
        "level": "Lycée / Prépa",
        "icon": "🔵",
        "sections": [
          {
            "title": "Aquifères libres, captifs et perchés",
            "content": "Tous les aquifères ne se comportent pas de la même façon. Un <strong>aquifère libre</strong> (ou phréatique) a sa surface supérieure directement en contact avec l'air à travers le sol : c'est le cas le plus courant, celui des nappes peu profondes. Un <strong>aquifère captif</strong> est au contraire coincé entre deux couches imperméables et reste sous pression ; un forage qui l'atteint peut voir l'eau y remonter, parfois jaillir seule si la pression est suffisante. Un <strong>aquifère perché</strong> désigne une petite poche d'eau retenue temporairement par une lentille imperméable, au-dessus de la nappe principale. Ces trois types partagent deux propriétés essentielles mais bien distinctes : la <strong>porosité</strong>, qui mesure le volume de vides pouvant stocker de l'eau, et la <strong>perméabilité</strong>, qui mesure la facilité avec laquelle cette eau peut circuler à travers la roche. Une argile est ainsi très poreuse mais peu perméable, tandis qu'un gravier est moins poreux mais bien plus perméable.",
            "quiz": [
              {
                "q": "Qu'est-ce qui distingue un aquifère captif d'un aquifère libre ?",
                "opts": [
                  "L'aquifère captif se trouve toujours à moins de cinq mètres de profondeur",
                  "L'aquifère captif ne peut être exploité que par des sources naturelles en surface",
                  "L'aquifère captif ne peut jamais contenir d'eau douce potable",
                  "L'aquifère captif est emprisonné sous pression entre deux couches imperméables, contrairement à l'aquifère libre"
                ],
                "c": 3,
                "e": "Un aquifère libre a sa surface en contact avec l'air à travers le sol, alors qu'un aquifère captif est coincé entre deux couches imperméables et reste sous pression, ce qui peut le rendre artésien lors d'un forage."
              },
              {
                "q": "Un aquifère perché se caractérise par quoi ?",
                "opts": [
                  "Une lentille imperméable qui retient temporairement une poche d'eau au-dessus de la nappe principale",
                  "Une nappe unique qui s'étend uniformément sur plusieurs centaines de kilomètres",
                  "Un aquifère qui n'existe qu'en haute montagne, au-dessus de deux mille mètres",
                  "Une couche rocheuse totalement imperméable qui ne contient jamais d'eau"
                ],
                "c": 0,
                "e": "Une lentille imperméable de faible extension peut retenir localement une poche d'eau au-dessus du niveau de la nappe principale : c'est un aquifère perché, souvent temporaire et de faible volume."
              },
              {
                "q": "Quelle est la différence fondamentale entre porosité et perméabilité ?",
                "opts": [
                  "La porosité mesure le volume de vides pouvant stocker l'eau, la perméabilité mesure la facilité de circulation de cette eau",
                  "La porosité et la perméabilité désignent exactement la même propriété physique du matériau",
                  "La porosité ne s'applique qu'aux roches dures, la perméabilité uniquement aux sols meubles",
                  "La porosité mesure la vitesse d'écoulement, la perméabilité mesure le volume d'eau stocké"
                ],
                "c": 0,
                "e": "Une argile a une porosité élevée (beaucoup de vides) mais une perméabilité très faible car ces vides sont mal connectés ; un gravier a l'inverse une porosité plus modeste mais une excellente perméabilité, l'eau y circulant facilement."
              }
            ]
          },
          {
            "title": "Puits, rabattement et sources",
            "content": "Quand on pompe de l'eau dans un puits, le niveau de la nappe baisse localement autour de l'ouvrage : c'est le <strong>rabattement</strong>, qui dessine un entonnoir invisible appelé cône de dépression. Plus le pompage est intense, plus ce cône s'élargit et s'approfondit, jusqu'à atteindre un équilibre entre l'eau prélevée et l'eau apportée par l'aquifère environnant. Une <strong>source</strong> fonctionne à l'inverse d'un puits : c'est un point où l'eau souterraine émerge naturellement à la surface, parce que la nappe rencontre une topographie qui l'oblige à ressortir, par exemple au contact entre une roche perméable et une couche imperméable sous-jacente. Sur un versant, l'alignement de plusieurs sources à la même altitude trahit souvent une limite géologique invisible autrement.",
            "quiz": [
              {
                "q": "Qu'appelle-t-on le rabattement d'un puits en cours de pompage ?",
                "opts": [
                  "La baisse locale du niveau de la nappe autour du puits, formant un cône de dépression",
                  "La quantité totale d'eau extraite depuis la mise en service du puits",
                  "La profondeur totale du forage jusqu'à la roche imperméable sous-jacente",
                  "La remontée du niveau d'eau dans le puits après l'arrêt du pompage"
                ],
                "c": 0,
                "e": "Le pompage fait baisser localement le niveau piézométrique autour de l'ouvrage, dessinant un cône de dépression dont l'ampleur dépend du débit prélevé et des propriétés de l'aquifère."
              },
              {
                "q": "Comment se forme le plus souvent une source naturelle ?",
                "opts": [
                  "Là où l'eau souterraine rencontre une topographie ou un contact géologique qui l'oblige à ressortir en surface",
                  "Uniquement au sommet des montagnes, là où la pression atmosphérique est la plus faible",
                  "Exclusivement le long des failles actives au moment précis d'un séisme",
                  "Par évaporation de l'eau de pluie qui retomberait ensuite sous forme liquide au même endroit"
                ],
                "c": 0,
                "e": "Une source apparaît souvent au contact entre une roche perméable et une couche imperméable sous-jacente, ou lorsque la topographie recoupe le niveau de la nappe, forçant l'eau souterraine à émerger."
              },
              {
                "q": "Que se passe-t-il généralement si l'on augmente fortement le débit de pompage d'un puits ?",
                "opts": [
                  "Aucun changement n'est jamais observable sur le niveau piézométrique environnant",
                  "Le niveau de la nappe remonte immédiatement tout autour du puits concerné",
                  "La perméabilité de l'aquifère augmente proportionnellement au débit prélevé",
                  "Le cône de dépression s'élargit et s'approfondit jusqu'à un nouvel équilibre avec l'aquifère environnant"
                ],
                "c": 3,
                "e": "Un débit plus élevé accentue le déséquilibre entre l'eau prélevée et l'eau apportée par l'aquifère : le cône de dépression s'étend, en surface comme en profondeur, jusqu'à ce qu'un nouvel équilibre s'installe."
              }
            ]
          }
        ]
      },
      {
        "level": "Licence",
        "icon": "🟠",
        "sections": [
          {
            "title": "La loi de Darcy : calculer un débit souterrain",
            "content": "La <strong>loi de Darcy</strong>, établie en 1856 par l'ingénieur Henry Darcy en étudant les fontaines de Dijon, relie le débit d'un écoulement souterrain aux propriétés du milieu qu'il traverse : Q = -K × A × (dh/dl). Le débit Q dépend de la <strong>conductivité hydraulique</strong> K du matériau (grande pour un gravier, très faible pour une argile), de la section A traversée par l'écoulement et du <strong>gradient hydraulique</strong> dh/dl, c'est-à-dire de la pente de la nappe entre deux points. Le signe négatif rappelle simplement que l'eau s'écoule des charges hydrauliques élevées vers les charges plus faibles, jamais l'inverse. Pour un aquifère d'épaisseur saturée b, on définit la <strong>transmissivité</strong> T = K × b, qui représente le débit que peut transmettre toute l'épaisseur de l'aquifère pour un gradient donné : c'est cette grandeur que les hydrogéologues mesurent réellement sur le terrain, car elle intègre à la fois la nature de la roche et sa géométrie réelle.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:360px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#f4f1ea\" rx=\"8\"/><rect x=\"60\" y=\"60\" width=\"280\" height=\"90\" fill=\"#c9b896\" stroke=\"#8a6d3b\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"30\" x2=\"90\" y2=\"60\" stroke=\"#1565c0\" stroke-width=\"3\"/><line x1=\"70\" y1=\"30\" x2=\"110\" y2=\"30\" stroke=\"#1565c0\" stroke-width=\"2\"/><text x=\"60\" y=\"20\" fill=\"#1565c0\" font-size=\"10\" font-family=\"sans-serif\">Charge h1 (haute)</text><line x1=\"310\" y1=\"70\" x2=\"310\" y2=\"150\" stroke=\"#1565c0\" stroke-width=\"3\"/><line x1=\"290\" y1=\"150\" x2=\"330\" y2=\"150\" stroke=\"#1565c0\" stroke-width=\"2\"/><text x=\"270\" y=\"170\" fill=\"#1565c0\" font-size=\"10\" font-family=\"sans-serif\">Charge h2 (basse)</text><line x1=\"100\" y1=\"100\" x2=\"300\" y2=\"100\" stroke=\"#c0392b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><defs><marker id=\"arrow\" markerWidth=\"8\" markerHeight=\"8\" refX=\"4\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#c0392b\"/></marker></defs><text x=\"150\" y=\"90\" fill=\"#c0392b\" font-size=\"10\" font-family=\"sans-serif\">Écoulement Q</text><text x=\"120\" y=\"130\" fill=\"#3b2a1a\" font-size=\"10\" font-family=\"sans-serif\">Milieu poreux (K, A)</text><text x=\"60\" y=\"200\" fill=\"#333\" font-size=\"12\" font-family=\"sans-serif\" font-weight=\"bold\">Q = -K × A × (dh/dl)</text></svg>",
            "quiz": [
              {
                "q": "Que représente le terme K dans la loi de Darcy Q = -K × A × (dh/dl) ?",
                "opts": [
                  "La différence de charge hydraulique entre deux points de mesure",
                  "La conductivité hydraulique du matériau traversé par l'écoulement souterrain",
                  "Le volume total d'eau contenu dans l'ensemble de l'aquifère",
                  "La section transversale de l'aquifère perpendiculaire à l'écoulement"
                ],
                "c": 1,
                "e": "K, la conductivité hydraulique (en m/s), traduit la facilité avec laquelle l'eau traverse un matériau donné : elle est très élevée pour un gravier et extrêmement faible pour une argile."
              },
              {
                "q": "Pourquoi la loi de Darcy comporte-t-elle un signe négatif ?",
                "opts": [
                  "Parce que le débit calculé par cette loi n'a aucune réalité physique mesurable",
                  "Parce que l'eau s'écoule des zones de charge hydraulique élevée vers les zones de charge plus faible",
                  "Parce que la conductivité hydraulique est par convention toujours négative",
                  "Parce que l'écoulement souterrain s'effectue nécessairement vers le haut"
                ],
                "c": 1,
                "e": "Le gradient dh/dl est orienté dans le sens des charges croissantes, alors que l'écoulement réel se fait des charges hautes vers les charges basses : le signe négatif rend la loi cohérente avec ce sens physique."
              },
              {
                "q": "Pourquoi les hydrogéologues préfèrent-ils mesurer la transmissivité T plutôt que la seule conductivité hydraulique K ?",
                "opts": [
                  "Parce que T se mesure directement en laboratoire sur un simple échantillon de roche",
                  "Parce que T est toujours numériquement égale à K, quelle que soit l'épaisseur de l'aquifère",
                  "Parce que T ne dépend d'aucune propriété du matériau, contrairement à K",
                  "Parce que T = K × b intègre à la fois la nature du matériau et l'épaisseur réelle de l'aquifère traversée"
                ],
                "c": 3,
                "e": "La transmissivité combine la conductivité hydraulique et l'épaisseur saturée de l'aquifère : deux aquifères de même K mais d'épaisseurs différentes n'auront pas la même capacité à transmettre un débit."
              }
            ]
          },
          {
            "title": "Essais de pompage et transport des contaminants",
            "content": "Sur le terrain, on ne mesure jamais directement la transmissivité T et le <strong>coefficient d'emmagasinement</strong> S d'un aquifère : on les déduit d'un <strong>essai de pompage</strong>. On pompe un puits à débit constant pendant plusieurs heures ou plusieurs jours, tout en mesurant le rabattement dans des piézomètres voisins au fil du temps. La forme de la courbe de rabattement, comparée à des courbes théoriques comme celle de Theis, permet de retrouver T et S sans avoir à creuser l'ensemble de l'aquifère. Une fois l'eau souterraine mise en mouvement, un polluant dissous ne reste jamais parfaitement groupé : il se déplace par <strong>advection</strong>, entraîné à la vitesse moyenne de l'écoulement, mais il s'étale aussi progressivement autour de cette trajectoire moyenne, un phénomène appelé <strong>dispersion</strong>. Résultat : un panache de pollution s'allonge et s'élargit avec le temps, ce qui complique à la fois sa détection et son traitement, longtemps après le rejet initial du polluant.",
            "quiz": [
              {
                "q": "À quoi sert principalement un essai de pompage mené sur un aquifère ?",
                "opts": [
                  "À vider complètement l'aquifère afin d'en mesurer directement le volume total",
                  "À déduire la transmissivité et le coefficient d'emmagasinement de l'aquifère à partir de la courbe de rabattement mesurée",
                  "À déterminer uniquement la composition chimique de l'eau souterraine pompée",
                  "À remplacer la construction de piézomètres autour du site étudié"
                ],
                "c": 1,
                "e": "En comparant l'évolution mesurée du rabattement à des courbes théoriques comme celle de Theis, on retrouve les paramètres T et S de l'aquifère sans avoir besoin de le mettre à nu."
              },
              {
                "q": "Qu'appelle-t-on l'advection dans le transport d'un polluant dissous en aquifère ?",
                "opts": [
                  "L'étalement progressif du polluant tout autour de sa trajectoire moyenne",
                  "La dégradation chimique du polluant par les micro-organismes du sous-sol",
                  "La fixation définitive et irréversible du polluant sur les grains de la roche",
                  "Le déplacement du polluant entraîné à la vitesse moyenne de l'écoulement souterrain"
                ],
                "c": 3,
                "e": "L'advection correspond au simple entraînement du polluant par l'écoulement moyen de l'eau souterraine ; elle se distingue de la dispersion, qui décrit l'étalement autour de cette trajectoire moyenne."
              },
              {
                "q": "Pourquoi un panache de pollution s'élargit-il et s'allonge-t-il avec le temps ?",
                "opts": [
                  "Parce que le débit de la nappe s'inverse périodiquement au fil des saisons",
                  "Parce que la dispersion étale progressivement le polluant autour de la trajectoire moyenne imposée par l'advection",
                  "Parce que le polluant remonte systématiquement vers la surface sous l'effet de la gravité",
                  "Parce que la conductivité hydraulique de l'aquifère diminue continuellement avec le temps"
                ],
                "c": 1,
                "e": "L'advection déplace le centre du panache, tandis que la dispersion hydrodynamique l'étale progressivement autour de cette trajectoire, ce qui explique l'allongement et l'élargissement observés avec le temps."
              }
            ]
          }
        ]
      },
      {
        "level": "Master / Ingénieur",
        "icon": "🟣",
        "sections": [
          {
            "title": "Modéliser un aquifère : mailles et conditions aux limites",
            "content": "Pour prévoir l'effet d'un pompage, d'une sécheresse ou d'un aménagement sur un aquifère réel, l'ingénieur construit un <strong>modèle numérique</strong>. Le domaine étudié est découpé en un maillage de cellules (différences finies, comme dans le logiciel MODFLOW) ou d'éléments (éléments finis), chacun recevant ses propres valeurs de conductivité hydraulique, de porosité et de recharge. Le logiciel résout ensuite, cellule par cellule, l'équation qui relie ces paramètres à la charge hydraulique, pour reconstituer l'écoulement sur l'ensemble du domaine. Un modèle n'a de sens que si ses <strong>conditions aux limites</strong> sont bien choisies : une limite à charge imposée fixe le niveau de la nappe sur un bord (par exemple au contact d'une rivière), une limite à flux imposé fixe un débit entrant ou sortant (comme une zone de recharge), et une limite étanche interdit tout échange d'eau à travers elle (comme un massif rocheux imperméable). Mal poser une seule de ces limites peut fausser l'ensemble des résultats du modèle, même si le maillage intérieur est parfaitement calé sur les mesures de terrain disponibles.",
            "quiz": [
              {
                "q": "Dans un modèle numérique d'aquifère du type MODFLOW, à quoi correspond le maillage du domaine étudié ?",
                "opts": [
                  "Une simple photographie aérienne du site géoréférencée à l'intérieur du logiciel",
                  "Un découpage en cellules, chacune affectée de ses propres valeurs de conductivité hydraulique, de porosité et de recharge",
                  "Un tableau des débits mesurés lors des essais de pompage passés sur le site",
                  "Une liste des puits existants sans aucune information géologique associée"
                ],
                "c": 1,
                "e": "Le maillage découpe le domaine en cellules ou en éléments, chacun portant ses propres paramètres hydrogéologiques ; le logiciel résout ensuite l'équation d'écoulement cellule par cellule pour reconstituer la charge hydraulique sur tout le domaine."
              },
              {
                "q": "Que fixe une condition aux limites de type \"charge imposée\" dans un modèle d'aquifère ?",
                "opts": [
                  "Un débit d'eau entrant ou sortant constant tout au long de la simulation",
                  "Le niveau de la nappe sur un bord du domaine, par exemple au contact d'une rivière",
                  "La valeur moyenne de la conductivité hydraulique sur l'ensemble du domaine",
                  "L'interdiction totale de tout échange d'eau à travers cette limite"
                ],
                "c": 1,
                "e": "Une limite à charge imposée impose directement le niveau piézométrique sur un bord du modèle, à la différence d'une limite à flux imposé (qui fixe un débit) ou d'une limite étanche (qui interdit tout échange)."
              },
              {
                "q": "Pourquoi le choix des conditions aux limites est-il aussi déterminant que le maillage intérieur d'un modèle d'aquifère ?",
                "opts": [
                  "Parce qu'une limite mal posée peut fausser l'ensemble des résultats, même avec un maillage intérieur bien calé sur les mesures de terrain",
                  "Parce que les conditions aux limites remplacent entièrement le besoin de mesures de terrain",
                  "Parce qu'un modèle sans conditions aux limites converge toujours plus vite qu'un modèle correctement posé",
                  "Parce qu'elles déterminent seules la porosité totale de l'aquifère modélisé"
                ],
                "c": 0,
                "e": "Les conditions aux limites fixent le comportement de l'aquifère sur les bords du domaine simulé ; une erreur à ce niveau se propage à l'ensemble de la solution, quelle que soit la qualité du maillage intérieur."
              }
            ]
          },
          {
            "title": "Intrusion saline, recharge artificielle et protection réglementaire",
            "content": "Sur le littoral, l'eau douce d'un aquifère flotte sur l'eau de mer plus dense, l'interface entre les deux se situant en profondeur selon le rapport de leurs densités respectives. Un pompage excessif abaisse le niveau de la nappe douce et permet à l'eau salée de progresser vers l'intérieur des terres : c'est l'<strong>intrusion saline</strong>, qui peut rendre un captage définitivement impropre à la consommation. Pour restaurer des aquifères surexploités sans attendre la seule recharge naturelle, on pratique parfois la <strong>recharge artificielle des nappes</strong> (MAR) : injection d'eau traitée par puits, infiltration par bassins ou plaines inondables aménagées à cet effet. En France, la gestion de la ressource en eau souterraine s'inscrit dans le cadre des <strong>SDAGE</strong> (schémas directeurs d'aménagement et de gestion des eaux), déclinés par grand bassin hydrographique. Autour de chaque <strong>captage</strong> d'eau potable, la loi impose des <strong>périmètres de protection</strong> : un périmètre immédiat, clos et inaccessible au public, un périmètre rapproché où certaines activités polluantes sont interdites, et parfois un périmètre éloigné pour surveiller les usages du sol environnant. Ce dispositif réglementaire vise à sécuriser durablement l'alimentation en eau potable des populations desservies.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:360px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#eaf2f8\" rx=\"8\"/><rect x=\"0\" y=\"40\" width=\"400\" height=\"210\" fill=\"#d9c9a3\"/><path d=\"M0,120 Q150,120 220,180 Q280,220 400,230 L400,250 L0,250 Z\" fill=\"#5499c7\"/><path d=\"M0,100 Q120,100 180,140 Q260,190 400,200 L400,120 Q260,110 180,120 Q120,140 0,150 Z\" fill=\"#aed6f1\"/><line x1=\"250\" y1=\"0\" x2=\"250\" y2=\"40\" stroke=\"#0d3d61\" stroke-width=\"3\"/><polygon points=\"230,0 270,0 250,-15\" fill=\"#0d3d61\"/><rect x=\"230\" y=\"-15\" width=\"40\" height=\"15\" fill=\"#5d6d7e\"/><text x=\"200\" y=\"20\" fill=\"#0d3d61\" font-size=\"9\" font-family=\"sans-serif\">Pompage côtier</text><text x=\"30\" y=\"90\" fill=\"#0d3d61\" font-size=\"10\" font-family=\"sans-serif\" font-weight=\"bold\">Eau douce</text><text x=\"270\" y=\"230\" fill=\"#08306b\" font-size=\"10\" font-family=\"sans-serif\" font-weight=\"bold\">Eau salée</text><text x=\"130\" y=\"160\" fill=\"#333\" font-size=\"9\" font-family=\"sans-serif\">interface (Ghyben-Herzberg)</text><line x1=\"0\" y1=\"40\" x2=\"400\" y2=\"40\" stroke=\"#1a5276\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"10\" y=\"35\" fill=\"#1a5276\" font-size=\"9\" font-family=\"sans-serif\">mer</text></svg>",
            "quiz": [
              {
                "q": "Que déclenche un pompage excessif dans un aquifère côtier proche du littoral ?",
                "opts": [
                  "Une augmentation immédiate de la porosité totale de l'aquifère pompé",
                  "Une remontée automatique du niveau de la nappe douce au-dessus de son niveau initial",
                  "Une intrusion saline, l'eau de mer plus dense progressant vers l'intérieur des terres à mesure que la nappe douce s'abaisse",
                  "Une diminution progressive de la densité de l'eau de mer environnante"
                ],
                "c": 2,
                "e": "L'eau douce et l'eau salée d'un aquifère côtier restent en équilibre selon leurs densités respectives ; abaisser la nappe douce par surpompage déplace cet équilibre et laisse l'eau salée progresser vers l'intérieur."
              },
              {
                "q": "Quel est l'objectif principal de la recharge artificielle des nappes (MAR) ?",
                "opts": [
                  "Augmenter durablement la salinité d'un aquifère côtier pour stabiliser l'interface eau douce/eau salée",
                  "Restaurer les réserves d'un aquifère surexploité en y injectant ou en y infiltrant volontairement de l'eau",
                  "Remplacer entièrement les réseaux existants de distribution d'eau potable",
                  "Réduire la conductivité hydraulique naturelle de l'aquifère traité"
                ],
                "c": 1,
                "e": "La recharge artificielle (injection par puits, infiltration par bassins ou plaines inondables aménagées) apporte volontairement de l'eau à un aquifère, pour compenser un déficit lié à une exploitation trop intense."
              },
              {
                "q": "Autour d'un captage d'eau potable en France, à quoi correspond le périmètre de protection immédiat ?",
                "opts": [
                  "Une zone où seules les activités industrielles les plus lourdes sont interdites",
                  "L'ensemble du bassin versant alimentant l'aquifère, sans aucune restriction d'usage",
                  "Une zone clôturée et inaccessible au public, directement autour de l'ouvrage de captage",
                  "Le périmètre défini par le SDAGE pour l'ensemble du bassin hydrographique concerné"
                ],
                "c": 2,
                "e": "Le périmètre de protection immédiat, clos et propriété du maître d'ouvrage, protège l'ouvrage lui-même ; les périmètres rapproché et éloigné, plus vastes, encadrent les activités susceptibles de polluer la ressource."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "geophysique",
    "icon": "📡",
    "color": "#00838f",
    "title": "Géophysique",
    "desc": "Mesurer depuis la surface pour imager, sans creuser, la structure et les propriétés physiques du sous-sol",
    "modules": [
      {
        "level": "Découverte",
        "icon": "🟢",
        "sections": [
          {
            "title": "Voir sous la surface sans creuser",
            "content": "La <strong>géophysique</strong> consiste à explorer le sous-sol sans creuser, en mesurant depuis la surface des grandeurs physiques qui varient selon les roches et les fluides rencontrés en profondeur : vitesse d'une onde, intensité de la gravité, champ magnétique ou capacité à conduire le courant électrique. On distingue quatre grandes familles de méthodes. La <strong>sismique</strong> envoie des ondes dans le sol et enregistre leurs échos. La <strong>gravimétrie</strong> détecte de minuscules variations de gravité liées à la densité des roches. Le <strong>magnétisme</strong> repère les minéraux magnétiques comme la magnétite. L'<strong>électrique</strong> exploite la façon dont chaque roche conduit, ou non, le courant. <br><br>Ces méthodes servent aussi bien à l'exploration pétrolière et minière qu'aux études de sol en génie civil, par exemple pour détecter une cavité avant de construire, ou à l'archéologie, pour repérer des vestiges enfouis sans fouille destructrice.",
            "quiz": [
              {
                "q": "Quel est le principe commun à toutes les méthodes géophysiques ?",
                "opts": [
                  "Analyser uniquement la composition chimique des roches en laboratoire",
                  "Mesurer depuis la surface une grandeur physique qui varie selon les roches en profondeur",
                  "Forer systématiquement un puits avant toute mesure",
                  "Observer la végétation de surface pour en déduire la roche sous-jacente"
                ],
                "c": 1,
                "e": "La géophysique explore le sous-sol sans creuser en mesurant en surface des grandeurs physiques (vitesse d'onde, gravité, champ magnétique, résistivité électrique) sensibles à la nature des roches rencontrées."
              },
              {
                "q": "Sur quelle propriété des roches la méthode gravimétrique est-elle fondée ?",
                "opts": [
                  "La conductivité électrique",
                  "La susceptibilité magnétique",
                  "La densité",
                  "La vitesse des ondes sismiques"
                ],
                "c": 2,
                "e": "La gravimétrie mesure de très faibles variations locales de la gravité, provoquées par des contrastes de densité entre les roches du sous-sol."
              },
              {
                "q": "Laquelle de ces situations illustre un usage typique de la géophysique en génie civil ?",
                "opts": [
                  "Compter le nombre d'espèces végétales présentes sur un terrain",
                  "Peser directement un échantillon de roche au laboratoire",
                  "Mesurer la température de l'air en surface",
                  "Détecter une cavité souterraine avant de construire un bâtiment"
                ],
                "c": 3,
                "e": "Repérer une cavité ou une zone de sol dégradé avant travaux est une application courante des méthodes géophysiques (souvent électrique ou sismique) en reconnaissance de site."
              }
            ]
          },
          {
            "title": "Les grandes familles de méthodes géophysiques : un aperçu",
            "content": "La géophysique regroupe des méthodes très variées, chacune sensible à une <strong>propriété physique</strong> différente du sous-sol. Les méthodes <strong>sismiques</strong> exploitent la propagation d'ondes mécaniques pour imager les structures géologiques. Les méthodes <strong>potentielles</strong> (gravimétrie, magnétisme) mesurent des variations naturelles de la gravité ou du champ magnétique liées à la densité ou à la composition des roches. Les méthodes <strong>électriques et électromagnétiques</strong> exploitent la résistivité des roches, très sensible à la présence d'eau, d'argile ou de minerais conducteurs. Enfin, les <strong>diagraphies</strong> mesurent directement les propriétés physiques le long d'un forage. Le choix d'une méthode — ou souvent leur combinaison — dépend de la question posée, de la profondeur visée et du contraste physique recherché entre la cible et son environnement.",
            "quiz": [
              {
                "q": "Sur quoi reposent les méthodes géophysiques dites 'potentielles' comme la gravimétrie et le magnétisme ?",
                "opts": [
                  "La propagation d'ondes mécaniques dans le sous-sol",
                  "Les variations naturelles de la gravité ou du champ magnétique liées aux roches",
                  "La résistivité électrique des roches",
                  "Les mesures réalisées uniquement à l'intérieur d'un forage"
                ],
                "c": 1,
                "e": "Les méthodes potentielles mesurent des variations de champs naturels (gravité, magnétisme) causées par des contrastes de densité ou de composition minéralogique dans le sous-sol, sans qu'il soit nécessaire d'émettre un signal actif."
              },
              {
                "q": "À quoi les méthodes électriques et électromagnétiques sont-elles particulièrement sensibles ?",
                "opts": [
                  "À la couleur des roches en surface",
                  "À la résistivité des roches, influencée notamment par la présence d'eau ou d'argile",
                  "Uniquement à la température du sous-sol",
                  "À la vitesse de rotation de la Terre"
                ],
                "c": 1,
                "e": "Les méthodes électriques et électromagnétiques exploitent les contrastes de résistivité des roches, qui varient fortement selon leur teneur en eau, en argile ou en minéraux conducteurs comme certains sulfures métalliques."
              },
              {
                "q": "Qu'est-ce qui distingue une diagraphie des autres méthodes géophysiques citées ?",
                "opts": [
                  "Elle mesure les propriétés physiques directement le long d'un forage, et non depuis la surface",
                  "Elle ne peut jamais être combinée à d'autres méthodes",
                  "Elle ne s'applique qu'à l'exploration spatiale",
                  "Elle mesure uniquement la couleur des roches en profondeur"
                ],
                "c": 0,
                "e": "Contrairement aux méthodes de surface (sismique, gravimétrie, électrique), la diagraphie descend un capteur dans un forage pour mesurer directement les propriétés physiques des formations traversées, avec une résolution verticale très fine."
              }
            ]
          }
        ]
      },
      {
        "level": "Lycée / Prépa",
        "icon": "🔵",
        "sections": [
          {
            "title": "Ondes P, ondes S : sonder le sous-sol par le son",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:340px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#eef1ec\"/><rect x=\"0\" y=\"0\" width=\"400\" height=\"110\" fill=\"#dce8ea\"/><rect x=\"0\" y=\"110\" width=\"400\" height=\"70\" fill=\"#cdd6bd\"/><rect x=\"0\" y=\"180\" width=\"400\" height=\"70\" fill=\"#b8ab8a\"/><text x=\"10\" y=\"20\" font-size=\"9\" fill=\"#2c6e8a\" font-family=\"sans-serif\">Vp1, Vs1 (couche 1)</text><text x=\"10\" y=\"130\" font-size=\"9\" fill=\"#5c6e3d\" font-family=\"sans-serif\">Vp2, Vs2 (couche 2, Vp2&gt;Vp1)</text><text x=\"10\" y=\"200\" font-size=\"9\" fill=\"#5c3d1e\" font-family=\"sans-serif\">Vp3, Vs3 (couche 3)</text><circle cx=\"60\" cy=\"15\" r=\"6\" fill=\"#8b1a1a\"/><text x=\"72\" y=\"19\" font-size=\"8\" fill=\"#8b1a1a\" font-family=\"sans-serif\">source</text><path d=\"M60,20 L150,110\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"2\"/><path d=\"M150,110 L230,20\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"2\" stroke-dasharray=\"0\"/><text x=\"150\" y=\"105\" font-size=\"7.5\" fill=\"#8b1a1a\" font-family=\"sans-serif\" text-anchor=\"middle\">onde réfléchie</text><path d=\"M150,110 L210,180\" fill=\"none\" stroke=\"#2c6e2c\" stroke-width=\"2\"/><path d=\"M210,180 L330,220\" fill=\"none\" stroke=\"#2c6e2c\" stroke-width=\"2\"/><text x=\"225\" y=\"175\" font-size=\"7.5\" fill=\"#2c6e2c\" font-family=\"sans-serif\">onde réfractée (critique)</text><circle cx=\"330\" cy=\"220\" r=\"4\" fill=\"#37474f\"/><line x1=\"30\" y1=\"230\" x2=\"380\" y2=\"230\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"200\" y=\"245\" text-anchor=\"middle\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\">récepteurs en surface</text></svg>",
            "content": "Une source sismique (marteau, explosif, vibrateur) envoie dans le sol deux grandes familles d'ondes. L'<strong>onde P</strong> (de compression) fait vibrer la matière dans le sens de sa propagation, comme un accordéon ; elle traverse aussi bien les solides que les fluides et arrive toujours la première. L'<strong>onde S</strong> (de cisaillement) fait vibrer la matière perpendiculairement à sa direction de propagation ; elle ne peut pas traverser les fluides, qui n'opposent aucune résistance au cisaillement. <br><br>Chaque onde voyage à une vitesse qui dépend de la rigidité et de la densité du milieu. À une interface entre deux couches de vitesses différentes, une partie de l'énergie se <strong>réfléchit</strong> vers la surface et une partie se <strong>réfracte</strong>, comme un rayon lumineux passant de l'air à l'eau : ce contraste de vitesse rend les couches visibles sur un enregistrement sismique.",
            "quiz": [
              {
                "q": "Pourquoi l'onde P arrive-t-elle toujours avant l'onde S à un même récepteur ?",
                "opts": [
                  "Parce qu'elle est émise plusieurs secondes avant l'onde S",
                  "Parce que l'onde S ne se propage que la nuit",
                  "Parce qu'elle parcourt toujours un trajet plus court",
                  "Parce qu'elle se propage à une vitesse supérieure dans un même milieu"
                ],
                "c": 3,
                "e": "Dans un même milieu, l'onde de compression (P) se propage toujours plus vite que l'onde de cisaillement (S), ce qui explique son arrivée systématiquement plus précoce."
              },
              {
                "q": "Pourquoi l'onde S ne peut-elle pas traverser un fluide comme l'eau ou le pétrole ?",
                "opts": [
                  "Parce qu'un fluide absorbe totalement toute onde sismique",
                  "Parce qu'un fluide n'oppose aucune résistance au cisaillement",
                  "Parce que la vitesse d'une onde S y devient infinie",
                  "Parce que la densité d'un fluide est toujours nulle"
                ],
                "c": 1,
                "e": "L'onde S nécessite une résistance au cisaillement pour se propager ; un fluide se déforme librement sous cisaillement sans opposer de force de rappel, l'onde S ne peut donc pas s'y propager."
              },
              {
                "q": "Que se produit-il lorsqu'une onde sismique rencontre une interface séparant deux couches de vitesses différentes ?",
                "opts": [
                  "Une partie de l'énergie se réfléchit et une partie se réfracte",
                  "Elle se transforme intégralement en onde électromagnétique",
                  "Elle continue sa route sans aucun changement",
                  "Elle disparaît totalement"
                ],
                "c": 0,
                "e": "Comme un rayon lumineux passant d'un milieu à un autre, l'onde sismique partage son énergie entre une composante réfléchie vers la surface et une composante réfractée qui change de direction."
              }
            ]
          },
          {
            "title": "Gravimétrie et magnétisme : peser et aimanter le sous-sol",
            "content": "La <strong>gravimétrie</strong> mesure de minuscules variations de l'intensité de la gravité terrestre. Une roche plus dense que son environnement produit une légère surintensité de gravité ; une roche moins dense (cavité, sel) produit un déficit. Avant d'interpréter ces variations, il faut retirer les effets sans lien géologique : c'est le rôle de la <strong>correction de Bouguer</strong>, qui compense l'altitude du point de mesure et la masse de roche interposée, pour ne garder que l'<strong>anomalie de Bouguer</strong>, liée aux contrastes de densité en profondeur. <br><br>La méthode <strong>magnétique</strong> suit une logique proche : elle mesure les faibles distorsions du champ magnétique dues à des roches riches en minéraux magnétiques comme la magnétite, dont la <strong>susceptibilité magnétique</strong> dépasse largement celle des roches voisines. Rapides et peu coûteuses, ces deux méthodes localisent souvent une cible avant de la sonder plus finement.",
            "quiz": [
              {
                "q": "Qu'est-ce que l'anomalie de Bouguer met en évidence, une fois les corrections appliquées ?",
                "opts": [
                  "La température moyenne du sous-sol",
                  "Les seuls effets de l'altitude du point de mesure",
                  "Les contrastes de densité des roches en profondeur",
                  "La composition chimique exacte des roches en surface"
                ],
                "c": 2,
                "e": "Après avoir retiré les effets liés à l'altitude et à la masse de roche interposée, l'anomalie de Bouguer résiduelle reflète les variations de densité du sous-sol, la grandeur réellement recherchée."
              },
              {
                "q": "Que mesure une prospection magnétique appliquée à un terrain géologique ?",
                "opts": [
                  "Les variations de la pesanteur terrestre",
                  "Les distorsions du champ magnétique terrestre liées à la susceptibilité magnétique des roches",
                  "La résistance électrique du sol au passage du courant",
                  "La vitesse de propagation des ondes de compression"
                ],
                "c": 1,
                "e": "Les roches riches en minéraux magnétiques, comme la magnétite, présentent une susceptibilité magnétique élevée qui déforme localement le champ magnétique terrestre mesuré en surface."
              },
              {
                "q": "Pourquoi la correction de Bouguer est-elle nécessaire avant d'interpréter une mesure gravimétrique ?",
                "opts": [
                  "Pour convertir la mesure de gravité en mesure magnétique",
                  "Pour amplifier artificiellement le signal mesuré",
                  "Pour retirer les effets liés à l'altitude et à la masse de roche entre le point de mesure et un niveau de référence",
                  "Pour éliminer tout effet de la densité des roches"
                ],
                "c": 2,
                "e": "Sans cette correction, l'altitude du point de mesure et la masse de roche sous-jacente fausseraient la lecture ; la corriger permet d'isoler la seule anomalie liée aux contrastes de densité profonds."
              }
            ]
          }
        ]
      },
      {
        "level": "Licence",
        "icon": "🟠",
        "sections": [
          {
            "title": "Réflexion et réfraction sismique : deux usages des mêmes ondes",
            "content": "La <strong>sismique réflexion</strong> et la <strong>sismique réfraction</strong> exploitent les mêmes ondes, avec des géométries d'acquisition et des objectifs différents. En réflexion, les récepteurs restent proches de la source et l'on s'intéresse aux ondes qui reviennent vers la surface après avoir rebondi sur les interfaces profondes ; le temps d'aller-retour de chaque écho permet de reconstituer, couche après couche, la géométrie du sous-sol sur plusieurs kilomètres. C'est la méthode de référence de l'exploration pétrolière. <br><br>En réfraction, on éloigne beaucoup plus les récepteurs de la source : au-delà d'une certaine distance, l'onde ayant voyagé le long d'une interface profonde et rapide arrive avant l'onde directe, un phénomène appelé <strong>réfraction critique</strong>. Sur un diagramme temps-distance, la pente de chaque segment donne l'inverse de la vitesse de la couche traversée, et le croisement de deux segments renseigne sur la profondeur de l'interface. Plus légère à mettre en œuvre, la réfraction est surtout utilisée en génie civil pour caractériser les premiers mètres du sous-sol, par exemple pour localiser le toit du rocher sain sous des sols meubles.",
            "quiz": [
              {
                "q": "Quelle information la sismique réflexion permet-elle de reconstituer à partir du temps d'aller-retour des échos ?",
                "opts": [
                  "La température des roches en profondeur",
                  "La composition chimique exacte du sous-sol",
                  "La géométrie détaillée des couches du sous-sol",
                  "L'âge absolu des roches traversées"
                ],
                "c": 2,
                "e": "En mesurant le temps d'aller-retour de l'écho renvoyé par chaque interface, on reconstitue progressivement, couche après couche, la géométrie du sous-sol le long du profil."
              },
              {
                "q": "Sur quel phénomène repose la sismique réfraction pour déterminer la vitesse d'une couche profonde ?",
                "opts": [
                  "La réfraction critique, où l'onde ayant voyagé le long d'une interface rapide dépasse l'onde directe au-delà d'une certaine distance",
                  "La conversion systématique de toute onde P en onde S à l'interface",
                  "L'absorption complète de l'énergie sismique par la couche profonde",
                  "La disparition totale de l'onde directe dès la source"
                ],
                "c": 0,
                "e": "Au-delà d'une certaine distance source-récepteur, l'onde réfractée le long d'une interface rapide arrive plus tôt que l'onde directe ; ce croisement des temps d'arrivée est la base de la méthode."
              },
              {
                "q": "Que représente la pente d'un segment sur un diagramme temps-distance en sismique réfraction ?",
                "opts": [
                  "La profondeur absolue de la surface du sol",
                  "La susceptibilité magnétique moyenne du sous-sol",
                  "La densité de la couche traversée",
                  "L'inverse de la vitesse de la couche traversée par cette onde"
                ],
                "c": 3,
                "e": "Sur un diagramme temps-distance, chaque segment correspond à une onde ayant voyagé à vitesse constante ; sa pente est l'inverse de cette vitesse, ce qui permet de la déduire directement."
              }
            ]
          },
          {
            "title": "La résistivité électrique : dispositifs Wenner et Schlumberger",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:340px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#f4f2ec\"/><line x1=\"30\" y1=\"60\" x2=\"370\" y2=\"60\" stroke=\"#333\" stroke-width=\"1.5\"/><circle cx=\"80\" cy=\"60\" r=\"7\" fill=\"#8b1a1a\"/><text x=\"80\" y=\"42\" text-anchor=\"middle\" font-size=\"9\" fill=\"#8b1a1a\" font-family=\"sans-serif\">A</text><circle cx=\"180\" cy=\"60\" r=\"7\" fill=\"#2c6e2c\"/><text x=\"180\" y=\"42\" text-anchor=\"middle\" font-size=\"9\" fill=\"#2c6e2c\" font-family=\"sans-serif\">M</text><circle cx=\"280\" cy=\"60\" r=\"7\" fill=\"#2c6e2c\"/><text x=\"280\" y=\"42\" text-anchor=\"middle\" font-size=\"9\" fill=\"#2c6e2c\" font-family=\"sans-serif\">N</text><circle cx=\"380\" cy=\"60\" r=\"7\" fill=\"#8b1a1a\"/><text x=\"380\" y=\"42\" text-anchor=\"middle\" font-size=\"9\" fill=\"#8b1a1a\" font-family=\"sans-serif\">B</text><text x=\"80\" y=\"80\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#333\" font-family=\"sans-serif\">injection</text><text x=\"380\" y=\"80\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#333\" font-family=\"sans-serif\">injection</text><text x=\"180\" y=\"80\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#333\" font-family=\"sans-serif\">mesure V</text><text x=\"280\" y=\"80\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#333\" font-family=\"sans-serif\">mesure V</text><path d=\"M80,67 Q230,140 380,67\" fill=\"none\" stroke=\"#37474f\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><text x=\"230\" y=\"150\" text-anchor=\"middle\" font-size=\"8\" fill=\"#37474f\" font-family=\"sans-serif\">lignes de courant en profondeur</text><rect x=\"30\" y=\"170\" width=\"340\" height=\"60\" fill=\"#cdd6d6\" opacity=\"0.6\"/><circle cx=\"230\" cy=\"200\" r=\"18\" fill=\"#5c3d1e\" opacity=\"0.8\"/><text x=\"230\" y=\"204\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">cible</text><text x=\"60\" y=\"245\" font-size=\"7.5\" fill=\"#333\" font-family=\"sans-serif\">a</text><line x1=\"80\" y1=\"240\" x2=\"180\" y2=\"240\" stroke=\"#333\" stroke-width=\"0.8\"/></svg>",
            "content": "La <strong>méthode de résistivité électrique</strong> consiste à injecter un courant dans le sol par deux électrodes (A et B) et à mesurer la différence de potentiel qui en résulte entre deux autres électrodes (M et N). La résistivité apparente calculée dépend de la résistivité réelle des terrains traversés : une nappe conductrice fait chuter fortement la résistivité, tandis qu'une cavité vide ou un massif sain la fait au contraire fortement augmenter. <br><br>Deux dispositifs d'électrodes sont particulièrement utilisés. Le dispositif <strong>Wenner</strong> place les quatre électrodes à intervalles réguliers et égaux ; il est simple et sensible aux variations verticales. Le dispositif <strong>Schlumberger</strong> garde M et N rapprochées du centre tandis que A et B s'écartent progressivement ; cette géométrie demande moins de déplacements d'électrodes et offre souvent une meilleure résolution verticale. Dans les deux cas, augmenter l'écartement fait pénétrer le courant plus profondément, ce qui permet de sonder des profondeurs croissantes et de localiser, par exemple, le sommet d'une nappe aquifère ou une cavité karstique.",
            "quiz": [
              {
                "q": "Que mesure-t-on entre les électrodes M et N dans un dispositif de résistivité électrique ?",
                "opts": [
                  "La susceptibilité magnétique du terrain",
                  "L'intensité du courant injecté",
                  "La température du sol à cet endroit",
                  "La différence de potentiel résultant de l'injection de courant par les électrodes A et B"
                ],
                "c": 3,
                "e": "Le courant est injecté par A et B ; la différence de potentiel mesurée entre M et N permet de calculer la résistivité apparente du sous-sol traversé par les lignes de courant."
              },
              {
                "q": "Quelle différence géométrique distingue principalement le dispositif Schlumberger du dispositif Wenner ?",
                "opts": [
                  "Wenner ne permet aucune mesure de résistivité en profondeur",
                  "Dans Schlumberger, les électrodes de mesure restent proches du centre alors que les électrodes d'injection s'écartent progressivement",
                  "Schlumberger n'utilise que deux électrodes au total",
                  "Schlumberger injecte du courant alternatif uniquement"
                ],
                "c": 1,
                "e": "Contrairement au Wenner, où les quatre électrodes restent régulièrement espacées, le Schlumberger garde M et N rapprochées du centre pendant que A et B s'écartent, ce qui limite les déplacements d'électrodes."
              },
              {
                "q": "Pourquoi la présence d'une nappe aquifère conductrice fait-elle chuter la résistivité apparente mesurée en surface ?",
                "opts": [
                  "Parce que l'eau souterraine facilite la circulation du courant électrique dans les terrains saturés",
                  "Parce que l'eau bloque totalement le passage du courant",
                  "Parce que l'eau augmente systématiquement la susceptibilité magnétique du sol",
                  "Parce que l'eau annule tout signal sismique dans la zone"
                ],
                "c": 0,
                "e": "L'eau, surtout chargée en sels dissous, conduit bien mieux le courant que la roche sèche environnante, ce qui fait chuter localement la résistivité apparente mesurée en surface."
              }
            ]
          }
        ]
      },
      {
        "level": "Master / Ingénieur",
        "icon": "🟣",
        "sections": [
          {
            "title": "Inversion sismique et modélisation de corps minéralisés",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:340px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#eef1ec\"/><rect x=\"0\" y=\"0\" width=\"400\" height=\"250\" fill=\"#e4dfd0\"/><ellipse cx=\"200\" cy=\"150\" rx=\"70\" ry=\"55\" fill=\"#5c3d1e\"/><text x=\"200\" y=\"153\" text-anchor=\"middle\" font-size=\"8\" fill=\"white\" font-family=\"sans-serif\">corps minéralisé (dense, magnétique)</text><path d=\"M20,60 Q100,40 200,55 Q300,40 380,60\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"2\"/><text x=\"200\" y=\"35\" text-anchor=\"middle\" font-size=\"8\" fill=\"#8b1a1a\" font-family=\"sans-serif\">anomalie de gravité observée</text><path d=\"M20,95 Q100,110 200,100 Q300,110 380,95\" fill=\"none\" stroke=\"#2c6e2c\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><text x=\"330\" y=\"112\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#2c6e2c\" font-family=\"sans-serif\">modèle inversé</text><line x1=\"20\" y1=\"130\" x2=\"380\" y2=\"130\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"30\" y=\"125\" font-size=\"7.5\" fill=\"#333\" font-family=\"sans-serif\">surface</text></svg>",
            "content": "Là où l'interprétation sismique classique se contente de repérer la position des réflecteurs, l'<strong>inversion sismique</strong> va plus loin : elle cherche, à partir des amplitudes enregistrées, les propriétés physiques des roches elles-mêmes (impédance acoustique, puis porosité ou lithologie). Le principe est de construire un modèle du sous-sol, de simuler la réponse qu'il produirait, puis d'ajuster ce modèle jusqu'à ce que la réponse simulée colle aux données mesurées : c'est un <strong>problème inverse</strong>, généralement mal posé, qui nécessite des contraintes additionnelles pour converger vers une solution géologiquement raisonnable. <br><br>Le même raisonnement s'applique en gravimétrie et en magnétisme pour modéliser un <strong>corps minéralisé</strong> : on construit un modèle de sous-sol (forme, densité ou susceptibilité magnétique d'un corps supposé), on calcule l'anomalie théorique qu'il produirait, puis on ajuste ses propriétés jusqu'à retrouver l'anomalie observée. Cette inversion n'a toutefois jamais de solution unique : des corps de forme et de profondeur différentes peuvent produire une anomalie quasiment identique, un problème de <strong>non-unicité</strong> qui impose de contraindre le modèle par d'autres informations géologiques.",
            "quiz": [
              {
                "q": "En quoi l'inversion sismique va-t-elle plus loin que la simple interprétation des réflecteurs ?",
                "opts": [
                  "Elle remplace entièrement l'acquisition sismique par des mesures gravimétriques",
                  "Elle se limite à positionner les réflecteurs dans l'espace",
                  "Elle cherche à estimer les propriétés physiques des roches à partir des amplitudes enregistrées",
                  "Elle ne s'applique qu'aux données de puits, jamais aux données de surface"
                ],
                "c": 2,
                "e": "Plutôt que de se limiter à la position des réflecteurs, l'inversion exploite les amplitudes sismiques pour estimer des propriétés physiques comme l'impédance acoustique, base de déductions ultérieures sur la lithologie ou la porosité."
              },
              {
                "q": "Pourquoi l'inversion gravimétrique ou magnétique d'un corps minéralisé n'aboutit-elle jamais à une solution unique ?",
                "opts": [
                  "Parce que la gravité terrestre change trop vite pour être mesurée",
                  "Parce qu'un corps minéralisé ne produit jamais d'anomalie mesurable",
                  "Parce que les gravimètres modernes sont trop imprécis pour toute mesure fiable",
                  "Parce que plusieurs géométries et propriétés différentes peuvent produire une anomalie de surface quasiment identique"
                ],
                "c": 3,
                "e": "C'est le problème de non-unicité : des corps de forme, profondeur ou propriétés différentes peuvent reproduire la même anomalie observée en surface, d'où le besoin de contraintes géologiques additionnelles."
              },
              {
                "q": "Que fait-on concrètement pour tester un modèle de sous-sol dans une démarche d'inversion ?",
                "opts": [
                  "On remplace le modèle par une moyenne statistique des mesures voisines",
                  "On ignore les données mesurées et on ne retient que le modèle théorique",
                  "On simule la réponse géophysique que ce modèle produirait, puis on la compare aux données mesurées",
                  "On mesure directement la composition minéralogique du corps supposé par forage systématique"
                ],
                "c": 2,
                "e": "L'inversion ajuste itérativement un modèle de sous-sol en comparant la réponse qu'il produirait par simulation à la réponse réellement observée, jusqu'à convergence vers un ajustement satisfaisant."
              }
            ]
          },
          {
            "title": "Diagraphies de puits et inversion conjointe",
            "content": "Une fois un puits foré, on peut y descendre des sondes qui mesurent en continu des propriétés physiques des roches traversées : ce sont les <strong>diagraphies</strong> (ou logs de puits). Le <strong>log de densité</strong> déduit la densité de la roche de l'atténuation d'un rayonnement gamma ; le <strong>log de résistivité</strong> mesure la résistance des terrains au courant, très sensible à la présence d'eau ou d'hydrocarbures dans les pores ; le <strong>log sonique</strong> mesure le temps que met une onde acoustique à traverser un intervalle de roche, ce qui donne accès à sa vitesse et, indirectement, à sa porosité. Combinées, ces diagraphies caractérisent un réservoir au droit exact du puits : zones poreuses et perméables, saturation en fluides, réservoir productif ou roche stérile. <br><br>Mais un puits ne renseigne qu'un point du sous-sol, alors que la sismique de surface couvre un grand volume avec une résolution plus grossière. L'<strong>inversion conjointe</strong> combine ces deux échelles dans un même processus : les diagraphies calibrent localement le modèle de vitesse et de densité utilisé pour l'inversion sismique, tandis que la sismique propage cette information à l'ensemble du réservoir. Le résultat, plus contraint que chaque méthode prise séparément, réduit la non-unicité et donne une image plus fiable du réservoir entre les puits forés.",
            "quiz": [
              {
                "q": "Que mesure un log sonique lors d'une diagraphie de puits ?",
                "opts": [
                  "Le temps que met une onde acoustique à traverser un intervalle de roche",
                  "La température exacte du fluide dans le puits",
                  "L'intensité du champ magnétique terrestre à cette profondeur",
                  "La composition chimique complète du fluide de forage"
                ],
                "c": 0,
                "e": "Le log sonique mesure le temps de parcours d'une onde acoustique sur un intervalle donné, ce qui permet de calculer la vitesse de la roche et, indirectement, sa porosité."
              },
              {
                "q": "Pourquoi le log de résistivité est-il particulièrement utile pour caractériser un réservoir pétrolier ?",
                "opts": [
                  "Parce qu'il est très sensible à la présence d'eau ou d'hydrocarbures dans les pores de la roche",
                  "Parce qu'il donne la composition minéralogique exacte de la roche",
                  "Parce qu'il mesure directement la pression du réservoir",
                  "Parce qu'il ne dépend jamais de la salinité de l'eau de formation"
                ],
                "c": 0,
                "e": "L'eau salée conduit bien le courant alors que les hydrocarbures sont peu conducteurs ; le contraste de résistivité qui en résulte aide à distinguer les zones à hydrocarbures des zones aquifères."
              },
              {
                "q": "Quel est l'apport principal de l'inversion conjointe combinant diagraphies de puits et sismique de surface ?",
                "opts": [
                  "Elle remplace totalement le besoin de forer de nouveaux puits",
                  "Elle calibre localement le modèle sismique grâce aux puits, puis propage cette information calibrée à l'ensemble du réservoir, réduisant la non-unicité",
                  "Elle ne s'applique qu'à la prospection minière, jamais aux réservoirs pétroliers",
                  "Elle élimine toute incertitude sur la porosité du réservoir"
                ],
                "c": 1,
                "e": "En combinant l'information ponctuelle mais précise des puits avec la couverture spatiale de la sismique, l'inversion conjointe contraint mieux le modèle final et réduit l'ambiguïté propre à chaque méthode prise isolément."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "teledetection-sig",
    "icon": "🛰️",
    "color": "#303f9f",
    "title": "Télédétection & SIG",
    "desc": "Observer, mesurer et cartographier la surface terrestre depuis l'espace : capteurs optiques et radar, indices spectraux et systèmes d'information géographique au service de la géologie",
    "modules": [
      {
        "level": "Découverte",
        "icon": "🟢",
        "sections": [
          {
            "title": "Voir et cartographier la Terre à distance",
            "content": "La <strong>télédétection</strong> consiste à observer et mesurer la surface de la Terre sans contact direct, en captant le rayonnement électromagnétique réfléchi ou émis par le sol, l'eau ou la végétation depuis un satellite, un avion ou un drone. Un <strong>SIG</strong> (système d'information géographique) est le logiciel qui organise ensuite ces observations en <strong>couches</strong> superposées et géoréférencées — topographie, géologie, hydrographie, occupation du sol — que l'on peut croiser pour répondre à une question spatiale.<br><br>En géologie, ces outils permettent de cartographier de vastes zones inaccessibles à pied, de repérer des affleurements ou des failles depuis l'espace, de surveiller un volcan ou un glissement de terrain dans le temps, et de préparer une mission de terrain en ciblant à l'avance les secteurs les plus intéressants.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#eef1ec\"/><rect x=\"60\" y=\"140\" width=\"180\" height=\"24\" fill=\"#8d6e63\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"150\" y=\"156\" text-anchor=\"middle\" font-size=\"9\" fill=\"#fff\" font-family=\"sans-serif\">Géologie</text><rect x=\"60\" y=\"112\" width=\"180\" height=\"24\" fill=\"#4a90c4\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"9\" fill=\"#fff\" font-family=\"sans-serif\">Hydrographie</text><rect x=\"60\" y=\"84\" width=\"180\" height=\"24\" fill=\"#8bc34a\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"150\" y=\"100\" text-anchor=\"middle\" font-size=\"9\" fill=\"#fff\" font-family=\"sans-serif\">Occupation du sol</text><rect x=\"60\" y=\"56\" width=\"180\" height=\"24\" fill=\"#9575cd\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"150\" y=\"72\" text-anchor=\"middle\" font-size=\"9\" fill=\"#fff\" font-family=\"sans-serif\">Topographie</text><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"52\" stroke=\"#303f9f\" stroke-width=\"2\"/><polygon points=\"144,48 156,48 150,58\" fill=\"#303f9f\"/><text x=\"150\" y=\"20\" text-anchor=\"middle\" font-size=\"9\" fill=\"#303f9f\" font-family=\"sans-serif\">SIG : superposition de couches</text></svg>",
            "quiz": [
              {
                "q": "La télédétection consiste principalement à :",
                "opts": [
                  "Analyser en laboratoire la composition chimique d'un échantillon de roche prélevé sur le terrain",
                  "Capter à distance, depuis un satellite, un avion ou un drone, le rayonnement réfléchi ou émis par la surface terrestre",
                  "Simuler par ordinateur l'évolution du climat sans utiliser aucune donnée d'observation réelle",
                  "Mesurer directement au sol la position d'un point à l'aide d'un récepteur GPS"
                ],
                "c": 1,
                "e": "La télédétection observe la surface terrestre sans contact direct, en mesurant le rayonnement électromagnétique reçu par un capteur embarqué."
              },
              {
                "q": "Un système d'information géographique (SIG) sert avant tout à :",
                "opts": [
                  "Stocker uniquement des photographies aériennes, sans possibilité d'analyse supplémentaire",
                  "Calculer automatiquement l'âge d'une roche à partir de sa seule position géographique",
                  "Remplacer entièrement les missions de terrain par des simulations numériques",
                  "Superposer et croiser plusieurs couches de données géoréférencées pour répondre à une question spatiale"
                ],
                "c": 3,
                "e": "Le SIG organise les données en couches (géologie, hydrographie, occupation du sol...) que l'on peut combiner et interroger spatialement."
              },
              {
                "q": "Parmi ces applications, laquelle relève typiquement de la télédétection en géologie ?",
                "opts": [
                  "La datation radiométrique précise d'un échantillon prélevé en affleurement",
                  "L'analyse pétrographique d'une lame mince observée au microscope polarisant",
                  "La surveillance, sur de vastes zones difficiles d'accès, des mouvements de terrain dans le temps",
                  "La mesure directe de la porosité d'une carotte de forage en laboratoire"
                ],
                "c": 2,
                "e": "La télédétection excelle pour suivre dans le temps de grandes surfaces peu accessibles, comme des versants instables ou des édifices volcaniques."
              }
            ]
          },
          {
            "title": "Qu'est-ce qu'un SIG ? Superposer des cartes pour comprendre un territoire",
            "content": "Un <strong>Système d'Information Géographique (SIG)</strong> est un logiciel qui organise, superpose et analyse des données <strong>géoréférencées</strong> — c'est-à-dire localisées précisément sur Terre grâce à des coordonnées. Chaque type d'information (géologie, relief, hydrographie, routes, zones à risque) forme une <strong>couche</strong> indépendante ; en superposant plusieurs couches, un SIG permet de croiser des informations qui seraient invisibles séparément, par exemple pour identifier les zones où un aléa géologique recoupe une zone urbanisée. Contrairement à une simple image ou carte papier, chaque objet d'un SIG (un point, une ligne, un polygone) est associé à une <strong>base de données attributaire</strong> : on peut ainsi interroger la carte (\"quelles communes sont en zone inondable ?\") et pas seulement la regarder.",
            "quiz": [
              {
                "q": "Que signifie 'géoréférencé' pour une donnée utilisée dans un SIG ?",
                "opts": [
                  "La donnée est stockée au format image uniquement",
                  "La donnée est localisée précisément sur Terre grâce à un système de coordonnées",
                  "La donnée provient obligatoirement d'un satellite",
                  "La donnée ne peut pas être modifiée une fois créée"
                ],
                "c": 1,
                "e": "Une donnée géoréférencée est associée à des coordonnées géographiques précises, ce qui lui permet d'être positionnée correctement et superposée à d'autres données dans un même espace."
              },
              {
                "q": "Quel est l'intérêt principal de superposer plusieurs couches dans un SIG ?",
                "opts": [
                  "Réduire la taille des fichiers informatiques",
                  "Croiser des informations qui seraient invisibles si on les regardait séparément",
                  "Remplacer entièrement le travail de terrain",
                  "Améliorer uniquement l'esthétique de la carte"
                ],
                "c": 1,
                "e": "En superposant des couches indépendantes (géologie, relief, occupation du sol, zones à risque...), un SIG révèle des relations spatiales qui ne seraient pas visibles en observant chaque couche isolément."
              },
              {
                "q": "Qu'est-ce qui distingue fondamentalement un SIG d'une simple carte papier ?",
                "opts": [
                  "Un SIG associe à chaque objet une base de données attributaire interrogeable",
                  "Un SIG ne peut représenter qu'une seule couche d'information à la fois",
                  "Une carte papier contient toujours plus d'informations qu'un SIG",
                  "Un SIG ne peut pas représenter le relief"
                ],
                "c": 0,
                "e": "Dans un SIG, chaque objet géographique est lié à des attributs stockés dans une base de données : on peut interroger la carte (filtrer, sélectionner, croiser des critères), ce qu'une carte papier statique ne permet pas."
              }
            ]
          }
        ]
      },
      {
        "level": "Lycée / Prépa",
        "icon": "🔵",
        "sections": [
          {
            "title": "Le spectre électromagnétique : des couleurs invisibles à l'œil",
            "content": "Un capteur de télédétection n'enregistre pas qu'une image en couleurs naturelles : il mesure l'énergie réfléchie ou émise par la surface dans différentes portions du <strong>spectre électromagnétique</strong>, classées par longueur d'onde croissante. Le <strong>visible</strong> restitue les couleurs perçues par l'œil ; le <strong>proche infrarouge (PIR)</strong> est fortement réfléchi par la végétation saine, contrairement au sol nu ou à la roche ; l'<strong>infrarouge à ondes courtes (SWIR)</strong> et l'<strong>infrarouge thermique</strong> renseignent respectivement sur la composition minérale et la température de surface ; les <strong>micro-ondes</strong> (radar) traversent les nuages.<br><br>Une roche claire et un sol sombre, même exposés au même soleil, restituent la chaleur emmagasinée le jour à des vitesses différentes la nuit : cette <strong>inertie thermique</strong> propre à chaque matériau est une signature supplémentaire exploitable en infrarouge thermique.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:400px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#eef1ec\"/><rect x=\"30\" y=\"100\" width=\"55\" height=\"40\" fill=\"#7b1fa2\"/><rect x=\"85\" y=\"100\" width=\"55\" height=\"40\" fill=\"#c62828\"/><rect x=\"140\" y=\"100\" width=\"55\" height=\"40\" fill=\"#ef6c00\"/><rect x=\"195\" y=\"100\" width=\"70\" height=\"40\" fill=\"#8d6e63\"/><rect x=\"265\" y=\"100\" width=\"60\" height=\"40\" fill=\"#455a64\"/><rect x=\"325\" y=\"100\" width=\"55\" height=\"40\" fill=\"#1565c0\"/><text x=\"57\" y=\"125\" text-anchor=\"middle\" font-size=\"8\" fill=\"#fff\" font-family=\"sans-serif\">UV</text><text x=\"112\" y=\"125\" text-anchor=\"middle\" font-size=\"8\" fill=\"#fff\" font-family=\"sans-serif\">Visible</text><text x=\"167\" y=\"125\" text-anchor=\"middle\" font-size=\"8\" fill=\"#fff\" font-family=\"sans-serif\">PIR</text><text x=\"230\" y=\"120\" text-anchor=\"middle\" font-size=\"8\" fill=\"#fff\" font-family=\"sans-serif\">SWIR</text><text x=\"295\" y=\"120\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#fff\" font-family=\"sans-serif\">Thermique</text><text x=\"352\" y=\"125\" text-anchor=\"middle\" font-size=\"8\" fill=\"#fff\" font-family=\"sans-serif\">Radar</text><line x1=\"30\" y1=\"160\" x2=\"380\" y2=\"160\" stroke=\"#333\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><polygon points=\"380,155 392,160 380,165\" fill=\"#333\"/><text x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"9\" fill=\"#333\" font-family=\"sans-serif\">Longueur d’onde croissante</text><text x=\"200\" y=\"30\" text-anchor=\"middle\" font-size=\"10\" fill=\"#303f9f\" font-family=\"sans-serif\">Spectre électromagnétique utilisé en télédétection</text></svg>",
            "quiz": [
              {
                "q": "Une roche calcaire claire et un sol sombre humide, exposés au même ensoleillement, présentent souvent une signature très différente en infrarouge thermique la nuit car :",
                "opts": [
                  "Le sol humide émet systématiquement un signal radar plus intense que la roche calcaire",
                  "Leur inertie thermique diffère : ils emmagasinent et restituent la chaleur du jour à des vitesses différentes",
                  "Seule la roche calcaire réfléchit la lumière visible reçue pendant la journée",
                  "Le sol humide absorbe la totalité des micro-ondes émises par un capteur radar"
                ],
                "c": 1,
                "e": "L'inertie thermique, propre à chaque matériau, explique les écarts de température de surface observés en infrarouge thermique nocturne entre deux matériaux exposés au même soleil."
              },
              {
                "q": "Sur une image satellite dans le proche infrarouge (PIR), une végétation saine apparaît généralement :",
                "opts": [
                  "Beaucoup plus sombre qu'un sol nu ou qu'un affleurement rocheux voisin",
                  "Avec la même valeur de réflectance qu'un plan d'eau libre adjacent",
                  "Nettement plus claire (forte réflectance) qu'un sol nu ou qu'un affleurement rocheux voisin",
                  "Invisible, car la chlorophylle n'a aucune influence dans cette bande spectrale"
                ],
                "c": 2,
                "e": "La structure cellulaire des feuilles saines réfléchit fortement le proche infrarouge, contrairement au sol nu ou à la roche, moins réfléchissants dans cette bande."
              },
              {
                "q": "Un capteur satellite conçu pour une résolution spatiale très fine (par exemple 0,3 m) doit le plus souvent accepter en contrepartie :",
                "opts": [
                  "Une couverture nuageuse permanente empêchant toute acquisition optique",
                  "Un nombre de bandes spectrales enregistrées réduit ou une fréquence de revisite plus faible",
                  "L'impossibilité totale d'être orthorectifié après acquisition",
                  "Une orbite exclusivement géostationnaire à 36 000 km d'altitude"
                ],
                "c": 1,
                "e": "Les capteurs à très haute résolution spatiale limitent souvent leurs bandes spectrales ou leur fréquence de revisite, faute de pouvoir tout optimiser simultanément."
              }
            ]
          },
          {
            "title": "Résolutions et systèmes de coordonnées : lire une image correctement",
            "content": "Comparer deux images ou mesurer une surface exige de connaître plusieurs paramètres du capteur : la <strong>résolution spatiale</strong> (taille du pixel au sol), <strong>spectrale</strong> (nombre et largeur des bandes), <strong>temporelle</strong> (fréquence de revisite) et <strong>radiométrique</strong> (nombre de niveaux d'intensité distinguables). Ces résolutions ne sont pas indépendantes : un même capteur peut avoir une résolution spatiale différente selon la bande considérée.<br><br>Une fois l'image acquise, sa position doit être exprimée dans un <strong>système de coordonnées</strong> : le système <strong>géographique</strong> (latitude/longitude, en degrés sur un ellipsoïde) situe un point sur le globe, tandis qu'un système <strong>projeté</strong> (comme l'UTM, en mètres) le reporte sur un plan, seul moyen de calculer directement des distances et des surfaces sans déformation excessive.",
            "quiz": [
              {
                "q": "On ne peut pas calculer directement une surface en km² à partir de simples coordonnées en latitude/longitude parce que :",
                "opts": [
                  "Les coordonnées géographiques ne sont définies que pour l'hémisphère nord",
                  "Le SIG ne peut afficher que des données raster, jamais des entités vectorielles",
                  "Un degré de longitude ne correspond pas à une distance constante au sol : il diminue en s'approchant des pôles",
                  "La latitude et la longitude ne sont exprimées qu'en unités radar, incompatibles avec un calcul de surface"
                ],
                "c": 2,
                "e": "Sur un ellipsoïde, un degré de longitude représente une distance au sol variable selon la latitude, contrairement à une projection métrique comme l'UTM."
              },
              {
                "q": "La différence essentielle entre un système de coordonnées géographique (WGS84 en degrés) et un système projeté (UTM en mètres) est que :",
                "opts": [
                  "Le système géographique n'existe que pour des cartes topographiques anciennes, jamais pour des données numériques",
                  "Le système géographique repère la position en angles sur une sphère ou un ellipsoïde, le système projeté la reporte sur un plan en unités métriques",
                  "Le système projeté ne peut être utilisé que pour des données radar, jamais pour des images optiques",
                  "Les deux systèmes désignent en réalité exactement la même notion, sans aucune différence pratique"
                ],
                "c": 1,
                "e": "Un système géographique localise un point par des angles sur un ellipsoïde de référence ; un système projeté le reporte sur un plan, permettant des mesures métriques directes."
              },
              {
                "q": "Le capteur Sentinel-2 acquiert certaines bandes à 10 m de résolution spatiale et d'autres, dans le SWIR, à 20 m. Cela illustre le fait que :",
                "opts": [
                  "La résolution spatiale d'un capteur ne dépend que de son altitude orbitale, jamais de la bande spectrale considérée",
                  "Toutes les bandes d'un même capteur ont nécessairement la même résolution spatiale",
                  "La résolution spectrale et la résolution spatiale désignent exactement la même caractéristique du capteur",
                  "La résolution spatiale d'un capteur peut varier d'une bande spectrale à l'autre, et non être une valeur unique"
                ],
                "c": 3,
                "e": "Un même satellite peut offrir des résolutions spatiales différentes selon les bandes ; la résolution spatiale n'est donc pas toujours une valeur unique pour tout un capteur."
              }
            ]
          }
        ]
      },
      {
        "level": "Licence",
        "icon": "🟠",
        "sections": [
          {
            "title": "Des indices spectraux pour cartographier les minéraux",
            "content": "Certains rapports entre bandes spectrales, appelés <strong>indices</strong>, mettent en évidence une propriété précise de la surface. Le plus connu, le <strong>NDVI</strong> (PIR−Rouge)/(PIR+Rouge), quantifie la vigueur de la végétation à partir du contraste entre forte réflectance en proche infrarouge et faible réflectance dans le rouge, absorbé par la chlorophylle ; ses valeurs élevées trahissent une couverture végétale dense et saine.<br><br>Pour la géologie, des indices équivalents exploitent le <strong>SWIR</strong> : un <strong>indice d'argile</strong> compare deux bandes SWIR pour repérer les minéraux argileux et l'altération hydrothermale, tandis qu'un <strong>indice d'oxyde de fer</strong> (rapport rouge/bleu ou rouge/vert) souligne les zones oxydées, souvent associées à des gisements métalliques ou à des zones de faille altérées. Combinés sur une même carte, ces indices orientent efficacement une campagne de prospection minière avant même la première mission de terrain.",
            "quiz": [
              {
                "q": "Une valeur de NDVI proche de zéro, voire négative, sur une image satellite correspond en général à :",
                "opts": [
                  "Une forêt tropicale dense en pleine croissance",
                  "Une culture agricole en plein développement végétatif",
                  "Une surface sans végétation active : sol nu, roche, eau libre ou zone bâtie",
                  "Un couvert nuageux épais masquant totalement le sol"
                ],
                "c": 2,
                "e": "Le NDVI est bas ou négatif quand la réflectance rouge et proche infrarouge sont proches, ce qui caractérise l'absence de végétation active (sol nu, roche, eau, bâti)."
              },
              {
                "q": "Un indice construit à partir de deux bandes SWIR, utilisé pour repérer les argiles et l'altération hydrothermale, est utile en prospection minière parce que :",
                "opts": [
                  "L'altération argileuse hydrothermale accompagne fréquemment la formation de certains gisements métalliques",
                  "Toutes les roches, sans exception, contiennent la même proportion d'argile en profondeur",
                  "Le SWIR ne fournit d'information que sur la température de surface, jamais sur la minéralogie",
                  "Cet indice remplace entièrement l'analyse chimique des échantillons prélevés sur le terrain"
                ],
                "c": 0,
                "e": "L'altération argileuse hydrothermale est souvent un indicateur indirect de systèmes minéralisés, ce que l'indice SWIR permet de cartographier à distance."
              },
              {
                "q": "Avant une campagne de prospection minérale, on combine souvent plusieurs indices spectraux (végétation, argile, oxyde de fer) sur une même carte afin de :",
                "opts": [
                  "Remplacer totalement la nécessité d'envoyer une équipe sur le terrain",
                  "Cibler à l'avance les secteurs anormaux les plus prometteurs et limiter le temps passé sur le terrain",
                  "Réduire artificiellement la résolution spatiale des images utilisées pour l'analyse",
                  "Uniformiser la couleur de l'ensemble de la carte avant son impression finale"
                ],
                "c": 1,
                "e": "La combinaison d'indices permet de prioriser les zones anormales à vérifier, rendant la campagne de terrain plus efficace et ciblée."
              }
            ]
          },
          {
            "title": "Du MNT à la carte : pente, courbure et ombrage du relief",
            "content": "Un <strong>modèle numérique de terrain (MNT)</strong> est une grille régulière de valeurs d'altitude, obtenue par photogrammétrie, LiDAR ou interférométrie radar. À partir de cette seule grille, un SIG dérive automatiquement plusieurs cartes utiles : la <strong>pente</strong> (variation d'altitude entre pixels voisins, en degrés ou en pourcentage), essentielle pour repérer les secteurs instables ; la <strong>courbure</strong> du terrain, qui distingue les zones convexes des zones concaves où l'eau et les matériaux tendent à s'accumuler ; et l'<strong>ombrage</strong> (hillshade), une image en niveaux de gris simulant l'éclairement du relief sous un angle solaire choisi, qui fait ressortir visuellement les failles, les crêtes et les vallées masquées sur une carte topographique classique.<br><br>Ces produits dérivés, une fois superposés dans un SIG à la géologie de surface, guident directement l'identification des zones à risque de mouvement de terrain.",
            "svg": "<svg viewBox=\"0 0 400 250\" style=\"width:100%;max-width:400px;display:block;margin:12px auto\"><rect width=\"400\" height=\"250\" fill=\"#eef1ec\"/><polygon points=\"20,200 90,140 140,175 200,90 260,160 310,120 380,200\" fill=\"#8d9e7a\" stroke=\"#4a5c3a\" stroke-width=\"1.5\"/><line x1=\"60\" y1=\"30\" x2=\"200\" y2=\"90\" stroke=\"#ffb300\" stroke-width=\"2\" stroke-dasharray=\"3,2\"/><polygon points=\"55,20 65,20 60,32\" fill=\"#ffb300\"/><text x=\"60\" y=\"15\" text-anchor=\"middle\" font-size=\"9\" fill=\"#8a6d00\" font-family=\"sans-serif\">Soleil</text><polygon points=\"90,140 140,175 200,90\" fill=\"#4a5c3a\" opacity=\"0.55\"/><text x=\"150\" y=\"230\" text-anchor=\"middle\" font-size=\"9\" fill=\"#333\" font-family=\"sans-serif\">Ombrage (hillshade) selon l’angle d’éclairement</text><text x=\"120\" y=\"120\" text-anchor=\"middle\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\">versant éclairé</text><text x=\"150\" y=\"165\" text-anchor=\"middle\" font-size=\"8\" fill=\"#fff\" font-family=\"sans-serif\">versant à l’ombre</text></svg>",
            "quiz": [
              {
                "q": "Une carte de pente dérivée d'un MNT est calculée pour chaque pixel à partir de :",
                "opts": [
                  "La densité de points LiDAR ayant servi à construire le MNT à cet endroit",
                  "La seule valeur d'altitude absolue de ce pixel, indépendamment de ses voisins",
                  "La résolution spectrale du capteur ayant fourni les données d'altitude",
                  "La variation d'altitude entre ce pixel et ses pixels voisins immédiats"
                ],
                "c": 3,
                "e": "La pente mesure le taux de variation d'altitude entre un pixel et son voisinage immédiat sur la grille du MNT."
              },
              {
                "q": "Une carte d'ombrage (hillshade) dérivée d'un MNT est principalement utilisée pour :",
                "opts": [
                  "Mesurer directement la température de surface du terrain représenté",
                  "Faire apparaître visuellement le relief (failles, crêtes, vallées) sous un éclairage artificiel choisi",
                  "Remplacer systématiquement la carte de pente dans les calculs de stabilité",
                  "Corriger automatiquement les erreurs d'altitude présentes dans le MNT d'origine"
                ],
                "c": 1,
                "e": "Le hillshade simule un éclairage du relief pour en révéler visuellement les structures, souvent invisibles sur une carte topographique plane."
              },
              {
                "q": "Sur un MNT, une zone de courbure concave (en forme de creux) est généralement associée à :",
                "opts": [
                  "Une roche systématiquement plus résistante à l'érosion que ses alentours",
                  "Une valeur de pente obligatoirement nulle en tout point de cette zone",
                  "Une tendance à l'accumulation de l'eau et des matériaux transportés",
                  "Une résolution spatiale automatiquement réduite à cet endroit du MNT"
                ],
                "c": 2,
                "e": "Les zones concaves du relief favorisent la convergence des écoulements et l'accumulation de matériaux, contrairement aux zones convexes qui les dispersent."
              }
            ]
          }
        ]
      },
      {
        "level": "Master / Ingénieur",
        "icon": "🟣",
        "sections": [
          {
            "title": "L'InSAR : mesurer des déformations millimétriques depuis l'espace",
            "content": "L'<strong>interférométrie radar (InSAR)</strong> compare la phase de deux images radar acquises depuis la même orbite à des dates différentes : tout déplacement du sol entre les deux passages — même de quelques millimètres — modifie légèrement le trajet parcouru par l'onde et se traduit par un décalage de phase mesurable. Cette technique cartographie ainsi la <strong>subsidence</strong> de bassins sédimentaires ou de zones minières, le glissement lent de versants instables, ou le gonflement d'un édifice volcanique avant une éruption, sur de vastes surfaces et sans capteur au sol.<br><br>Sa limite principale est la <strong>décorrélation</strong> : lorsque la surface change trop entre deux acquisitions (végétation, labour, neige), le signal perd sa cohérence et la mesure devient impossible. Les approches multi-temporelles combinent alors de nombreuses paires d'images pour isoler des pixels stables dans le temps et suivre leur déformation sur plusieurs années avec une précision millimétrique, même lorsque des interférogrammes isolés restent bruités.",
            "quiz": [
              {
                "q": "Le principe physique à la base d'une mesure InSAR repose sur :",
                "opts": [
                  "La comparaison de la phase de deux ondes radar réfléchies depuis la même zone à deux dates différentes",
                  "La comparaison de deux images optiques en couleurs naturelles prises à des dates différentes",
                  "La mesure directe de la température de surface entre deux passages successifs du satellite",
                  "Le comptage du nombre de pixels ayant changé de classe d'occupation du sol entre deux dates"
                ],
                "c": 0,
                "e": "L'InSAR exploite le décalage de phase entre deux acquisitions radar de la même zone pour détecter un déplacement du sol, même millimétrique."
              },
              {
                "q": "Une mesure InSAR devient peu fiable ou impossible entre deux acquisitions lorsque :",
                "opts": [
                  "Le satellite radar est passé exactement à la même heure solaire lors des deux acquisitions",
                  "La zone étudiée est parfaitement plane et dépourvue de tout relief",
                  "La surface a trop changé entre les deux dates (végétation, neige, labour), ce qui fait perdre la cohérence du signal",
                  "Les deux images ont été acquises par le tout même satellite radar"
                ],
                "c": 2,
                "e": "La décorrélation temporelle survient quand la surface se modifie trop entre deux passages, empêchant une mesure de phase fiable."
              },
              {
                "q": "Un gonflement progressif détecté par InSAR à la surface d'un édifice volcanique traduit typiquement :",
                "opts": [
                  "Un tassement du sol dû exclusivement à l'extraction d'eau souterraine environnante",
                  "Une accumulation de magma ou de fluides en profondeur, pouvant précéder une éruption",
                  "Une simple erreur de calibration récurrente du capteur radar utilisé",
                  "Un phénomène de subsidence minière totalement indépendant de l'activité volcanique"
                ],
                "c": 1,
                "e": "Le gonflement (inflation) d'un volcan mesuré par InSAR reflète généralement une accumulation de magma ou de fluides en profondeur, signe précurseur possible."
              }
            ]
          },
          {
            "title": "Hyperspectral, apprentissage automatique et chaîne géorisque intégrée",
            "content": "L'imagerie <strong>hyperspectrale</strong> multiplie les bandes spectrales étroites et contiguës (parfois plusieurs centaines), donnant à chaque pixel un spectre de réflectance quasi continu suffisamment détaillé pour identifier directement certains minéraux par leur signature d'absorption, là où l'imagerie multispectrale classique ne fait que les suggérer.<br><br>Les algorithmes d'<strong>apprentissage automatique</strong> (forêts aléatoires, réseaux de neurones) exploitent ces signatures conjointement à d'autres couches — géologie connue, MNT, indices spectraux — pour produire des cartes de probabilité lithologique ou de susceptibilité aux mouvements de terrain, plus rapides à mettre à jour qu'une cartographie manuelle.<br><br>Une évaluation de géorisque complète assemble ainsi, dans un même SIG, l'imagerie optique et radar, l'InSAR pour la déformation active, le MNT et ses dérivées pour la morphologie, et la classification automatique pour la lithologie — chaque couche contraignant et validant les autres avant qu'une équipe ne se rende sur le terrain pour vérifier les secteurs jugés les plus critiques.",
            "quiz": [
              {
                "q": "L'imagerie hyperspectrale permet d'identifier directement certains minéraux parce que :",
                "opts": [
                  "Elle acquiert systématiquement les images de nuit à l'aide d'un capteur thermique dédié",
                  "Elle remplace toute nécessité de connaître au préalable la géologie de la zone étudiée",
                  "Elle mesure uniquement la déformation du sol entre deux dates d'acquisition successives",
                  "Elle mesure un spectre de réflectance quasi continu sur des centaines de bandes étroites, suffisant pour distinguer des signatures d'absorption spécifiques"
                ],
                "c": 3,
                "e": "Les centaines de bandes contiguës de l'hyperspectral fournissent un spectre détaillé permettant de reconnaître des minéraux par leur signature d'absorption propre."
              },
              {
                "q": "Dans une carte de susceptibilité aux mouvements de terrain produite par apprentissage automatique, les données d'entrée typiques comprennent :",
                "opts": [
                  "Uniquement la fréquence de revisite du satellite ayant acquis les images utilisées",
                  "Exclusivement des mesures ponctuelles de température de l'air relevées au sol",
                  "Des variables dérivées du MNT (pente, courbure), des indices spectraux et la géologie connue de la zone",
                  "Uniquement des archives historiques, sans intégrer aucune donnée récente"
                ],
                "c": 2,
                "e": "Ces modèles combinent typiquement des variables topographiques, spectrales et géologiques comme variables explicatives de la susceptibilité."
              },
              {
                "q": "Dans une évaluation de géorisque intégrée combinant plusieurs couches de télédétection dans un SIG, l'objectif principal de croiser ces couches est de :",
                "opts": [
                  "Remplacer totalement la nécessité d'une visite de terrain, quelle que soit la situation étudiée",
                  "Réduire artificiellement le nombre de bandes spectrales nécessaires à l'analyse finale",
                  "Uniformiser automatiquement la résolution spatiale de toutes les couches utilisées",
                  "Faire converger plusieurs sources d'information indépendantes pour prioriser les secteurs à vérifier sur le terrain"
                ],
                "c": 3,
                "e": "Le croisement de couches indépendantes (optique, radar, InSAR, MNT) renforce la confiance dans les zones anormales et oriente efficacement les vérifications de terrain."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sedimentologie",
    "icon": "📚",
    "color": "#a9762d",
    "title": "Sédimentologie",
    "desc": "Formation, transport et dépôt des sédiments : lire l'histoire d'un paysage dans la roche",
    "modules": [
      {
        "level": "Débutant",
        "icon": "🟢",
        "sections": [
          {
            "title": "De la roche mère au sédiment : altération et érosion",
            "content": "Tout sédiment commence par la destruction d'une roche préexistante. L'<strong>altération</strong> désigne sa décomposition sur place, sous l'effet du climat : l'altération <strong>physique</strong> (gel-dégel, variations de température) fragmente la roche sans changer sa composition, tandis que l'altération <strong>chimique</strong> (dissolution, hydrolyse, oxydation) transforme certains minéraux en de nouveaux produits, comme les argiles issues de l'altération des feldspaths. L'<strong>érosion</strong> prend ensuite le relais pour arracher et déplacer ces particules. Le résultat de cette chaîne de processus est un mélange de grains détritiques (quartz, argiles, fragments de roche) qui sera transporté, puis déposé plus loin — le point de départ de tout le cycle sédimentaire.",
            "svg": "<svg viewBox=\"0 0 300 180\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"180\" fill=\"#f2ece0\"/>\n<polygon points=\"20,150 70,60 120,150\" fill=\"#8b6f47\" stroke=\"#5c3d1e\" stroke-width=\"1.5\"/>\n<text x=\"45\" y=\"165\" fill=\"#5c3d1e\" font-size=\"8\" font-family=\"sans-serif\" text-anchor=\"middle\">Roche mère</text>\n<circle cx=\"150\" cy=\"110\" r=\"4\" fill=\"#b8933a\"/>\n<circle cx=\"160\" cy=\"125\" r=\"3\" fill=\"#8b6914\"/>\n<circle cx=\"145\" cy=\"130\" r=\"3.5\" fill=\"#a9762d\"/>\n<text x=\"150\" y=\"95\" fill=\"#5c3d1e\" font-size=\"8\" font-family=\"sans-serif\" text-anchor=\"middle\">Altération</text>\n<path d=\"M180,130 Q220,140 260,155\" fill=\"none\" stroke=\"#2c6e8a\" stroke-width=\"2\"/>\n<text x=\"230\" y=\"120\" fill=\"#2c6e8a\" font-size=\"8\" font-family=\"sans-serif\" text-anchor=\"middle\">Érosion et transport</text>\n<circle cx=\"260\" cy=\"158\" r=\"2.5\" fill=\"#d4ab52\"/>\n<circle cx=\"268\" cy=\"160\" r=\"2\" fill=\"#8b6914\"/>\n<circle cx=\"252\" cy=\"162\" r=\"2\" fill=\"#a9762d\"/>\n</svg>",
            "quiz": [
              {
                "q": "Quelle est la différence entre altération physique et altération chimique ?",
                "opts": [
                  "La physique fragmente la roche sans changer sa composition, la chimique transforme les minéraux",
                  "La chimique fragmente sans changer la composition, la physique transforme les minéraux",
                  "Ce sont deux noms pour le même processus",
                  "L'altération physique ne se produit que sous l'eau"
                ],
                "c": 0,
                "e": "L'altération physique désagrège mécaniquement la roche (gel-dégel, variations thermiques) sans en changer la composition minéralogique, tandis que l'altération chimique transforme certains minéraux en de nouveaux produits (comme les argiles)."
              },
              {
                "q": "Quel minéral secondaire résulte typiquement de l'altération chimique des feldspaths ?",
                "opts": [
                  "Le quartz",
                  "Les argiles",
                  "L'olivine",
                  "Le diamant"
                ],
                "c": 1,
                "e": "L'hydrolyse des feldspaths, un processus d'altération chimique courant, produit des minéraux argileux, très abondants dans les sédiments et les sols."
              },
              {
                "q": "Quel rôle joue l'érosion dans le cycle sédimentaire, après l'altération ?",
                "opts": [
                  "Elle recristallise directement la roche en profondeur",
                  "Elle arrache et déplace les particules produites par l'altération",
                  "Elle remplace entièrement le besoin d'altération",
                  "Elle ne concerne que les roches magmatiques"
                ],
                "c": 1,
                "e": "Une fois la roche fragmentée ou transformée par l'altération, l'érosion prend le relais pour arracher les particules et amorcer leur transport vers un lieu de dépôt."
              }
            ]
          },
          {
            "title": "Le transport sédimentaire : agents et tri granulométrique",
            "content": "Les sédiments sont transportés par différents <strong>agents</strong> — l'eau (fleuves, courants marins), le vent, la glace (glaciers) ou la gravité (éboulements) — chacun laissant une signature reconnaissable. Pendant le transport, les particules subissent un <strong>tri granulométrique</strong> : plus la distance et l'énergie du transport sont importantes, plus les grains les plus fins restent en suspension longtemps tandis que les grains grossiers se déposent rapidement. Ce tri s'accompagne d'un <strong>arrondissement</strong> et d'une <strong>usure</strong> progressive des grains par frottement. Un sable éolien de dune, trié et arrondi sur de longues distances, se distingue ainsi facilement d'un sédiment glaciaire (till), non trié et anguleux, transporté sans tri par la glace.",
            "quiz": [
              {
                "q": "Qu'est-ce que le tri granulométrique pendant le transport sédimentaire ?",
                "opts": [
                  "La séparation progressive des grains selon leur taille en fonction de l'énergie du transport",
                  "La coloration progressive des grains",
                  "La fusion des grains entre eux",
                  "La disparition totale des minéraux lourds"
                ],
                "c": 0,
                "e": "Le tri granulométrique résulte de la relation entre l'énergie du milieu de transport et la taille des grains : les particules fines restent en suspension plus longtemps que les grains grossiers, qui se déposent plus rapidement."
              },
              {
                "q": "Pourquoi un sédiment glaciaire (till) est-il typiquement mal trié et anguleux ?",
                "opts": [
                  "Parce que la glace trie parfaitement les grains par taille",
                  "Parce que la glace transporte les particules en masse, sans tri ni arrondissement significatif",
                  "Parce que le till ne contient que des grains fins",
                  "Parce que le vent a préalablement arrondi tous les grains"
                ],
                "c": 1,
                "e": "Contrairement à l'eau ou au vent, la glace transporte les sédiments en masse sans les trier ni les user significativement, produisant un dépôt hétérogène (till) avec des grains anguleux de toutes tailles mélangés."
              },
              {
                "q": "Quel agent de transport est le plus efficace pour arrondir et bien trier des grains de sable sur de longues distances ?",
                "opts": [
                  "La gravité (éboulement)",
                  "Le vent, notamment dans les dunes désertiques",
                  "La glace glaciaire",
                  "Aucun agent ne peut arrondir les grains"
                ],
                "c": 1,
                "e": "Le transport éolien, par le mécanisme de saltation sur de longues distances et de longues durées, produit des grains de sable particulièrement bien triés et arrondis, caractéristiques des dunes désertiques."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermédiaire",
        "icon": "🟡",
        "sections": [
          {
            "title": "Les structures sédimentaires : lire le sens de dépôt dans la roche",
            "content": "Les <strong>structures sédimentaires</strong> sont des figures visibles dans la roche qui renseignent directement sur les conditions de dépôt. La <strong>stratification entrecroisée</strong> (litages obliques) enregistre la migration de dunes ou de rides sous l'action du vent ou de courants, et indique la direction du paléo-courant. Le <strong>granoclassement</strong> (grading), avec des grains qui s'affinent vers le haut d'une couche, marque une diminution progressive de l'énergie, typique d'une turbidite. Les <strong>rides de courant</strong> et les <strong>fentes de dessiccation</strong> (polygones formés par un sol qui sèche et se craquelle) renseignent respectivement sur l'hydrodynamisme et sur des périodes d'exondation. Ces structures permettent aux géologues de reconstituer non seulement l'environnement de dépôt, mais aussi le sens \"vers le haut\" d'une couche, essentiel dans les terrains fortement déformés.",
            "quiz": [
              {
                "q": "Que révèle la stratification entrecroisée (litages obliques) ?",
                "opts": [
                  "La composition chimique exacte du sédiment",
                  "La migration de dunes ou de rides et la direction du paléo-courant",
                  "L'âge absolu de la roche en années",
                  "La température de l'eau au moment du dépôt"
                ],
                "c": 1,
                "e": "La stratification entrecroisée enregistre la progression de dunes ou de rides sédimentaires : l'orientation des litages obliques indique directement la direction du courant ou du vent qui les a formées."
              },
              {
                "q": "Qu'indique un granoclassement typique d'une turbidite, avec des grains qui s'affinent vers le haut ?",
                "opts": [
                  "Une augmentation continue de l'énergie du dépôt",
                  "Une diminution progressive de l'énergie du courant au cours du dépôt",
                  "L'absence totale de courant",
                  "Un dépôt exclusivement éolien"
                ],
                "c": 1,
                "e": "Le granoclassement normal (grains grossiers à la base, fins au sommet) traduit une décélération progressive du courant de turbidité, les particules les plus grosses se déposant en premier."
              },
              {
                "q": "À quoi servent les fentes de dessiccation pour un géologue ?",
                "opts": [
                  "À mesurer la profondeur exacte de l'eau lors du dépôt",
                  "À identifier une période d'exondation (sol exposé à l'air et asséché)",
                  "À dater précisément la roche en millions d'années",
                  "À indiquer un environnement de dépôt exclusivement océanique profond"
                ],
                "c": 1,
                "e": "Les fentes de dessiccation se forment quand un sédiment fin, saturé en eau, est exposé à l'air et sèche en se craquelant en polygones — elles indiquent donc une période d'exondation temporaire, typique de milieux comme les plaines d'inondation ou les lagunes."
              }
            ]
          },
          {
            "title": "La diagenèse : de la vase à la roche dure",
            "content": "La <strong>diagenèse</strong> regroupe l'ensemble des transformations physiques, chimiques et biologiques qui convertissent un sédiment meuble en <strong>roche sédimentaire consolidée</strong>, sous l'effet de l'enfouissement. La <strong>compaction</strong> réduit la porosité par le poids des sédiments sus-jacents, expulsant l'eau interstitielle. La <strong>cimentation</strong> précipite des minéraux (calcite, silice, oxydes de fer) dans les pores restants, soudant les grains entre eux. D'autres processus, comme la <strong>dissolution</strong> de certains grains ou la <strong>recristallisation</strong> de minéraux instables, accompagnent souvent ces transformations. La diagenèse s'arrête, par définition, avant le métamorphisme (qui commence à des températures et pressions plus élevées) : la limite entre les deux reste néanmoins progressive plutôt que brutale.",
            "quiz": [
              {
                "q": "Que fait la compaction lors de la diagenèse ?",
                "opts": [
                  "Elle ajoute de nouveaux minéraux dans les pores du sédiment",
                  "Elle réduit la porosité par le poids des sédiments sus-jacents, expulsant l'eau interstitielle",
                  "Elle fond partiellement la roche",
                  "Elle transforme la roche en minéral unique"
                ],
                "c": 1,
                "e": "La compaction est un processus mécanique : le poids croissant des sédiments accumulés au-dessus tasse les grains, réduit l'espace poreux et chasse l'eau interstitielle contenue dans les pores."
              },
              {
                "q": "Quel processus diagénétique soude directement les grains entre eux par précipitation de minéraux ?",
                "opts": [
                  "La compaction",
                  "La cimentation",
                  "L'altération météorique",
                  "La fusion partielle"
                ],
                "c": 1,
                "e": "La cimentation consiste en la précipitation de minéraux (souvent calcite, silice ou oxydes de fer) dans les espaces poreux restants, créant un ciment qui lie durablement les grains entre eux."
              },
              {
                "q": "Où se situe la limite entre diagenèse et métamorphisme ?",
                "opts": [
                  "Il n'y a aucune limite, ce sont des synonymes",
                  "La diagenèse s'arrête, par définition, avant les températures et pressions plus élevées où commence le métamorphisme",
                  "Le métamorphisme précède toujours la diagenèse",
                  "La diagenèse ne concerne que les roches magmatiques"
                ],
                "c": 1,
                "e": "Par définition, la diagenèse regroupe les transformations à relativement basse température et pression subies par un sédiment ; au-delà d'un certain seuil de température/pression, on entre dans le domaine du métamorphisme, la transition étant progressive plutôt que nette."
              }
            ]
          }
        ]
      },
      {
        "level": "Avancé",
        "icon": "🔴",
        "sections": [
          {
            "title": "La stratigraphie séquentielle : cycles eustatiques et cortèges sédimentaires",
            "content": "La <strong>stratigraphie séquentielle</strong> interprète l'empilement des sédiments comme la réponse aux variations du <strong>niveau marin relatif</strong>, combinant les fluctuations eustatiques (globales) et la subsidence locale du bassin. Une <strong>séquence de dépôt</strong> se découpe en <strong>cortèges sédimentaires</strong> : le cortège de bas niveau marin (dépôts grossiers proches du bord de plateforme, souvent en éventails sous-marins), le cortège transgressif (le niveau marin monte, la sédimentation grossière recule vers la côte), et le cortège de haut niveau marin (progradation renouvelée une fois le niveau marin stabilisé). Les <strong>surfaces de discontinuité</strong> qui séparent ces cortèges — notamment la surface d'inondation maximale et la surface de régression forcée — sont corrélables à l'échelle du bassin, voire au-delà, faisant de la stratigraphie séquentielle un outil puissant de prédiction en exploration pétrolière.",
            "quiz": [
              {
                "q": "Sur quoi repose fondamentalement la stratigraphie séquentielle ?",
                "opts": [
                  "La composition minéralogique exacte de chaque couche",
                  "La réponse de l'empilement sédimentaire aux variations du niveau marin relatif",
                  "La seule présence de fossiles guides",
                  "La couleur des roches affleurantes"
                ],
                "c": 1,
                "e": "La stratigraphie séquentielle analyse comment la géométrie et l'empilement des dépôts sédimentaires répondent aux variations du niveau marin relatif, combinaison de l'eustatisme global et de la subsidence locale du bassin."
              },
              {
                "q": "Que caractérise le cortège sédimentaire de bas niveau marin ?",
                "opts": [
                  "Une sédimentation fine déposée loin de toute source détritique",
                  "Des dépôts souvent grossiers proches du bord de plateforme, parfois en éventails sous-marins",
                  "Une progradation uniquement en fin de cycle",
                  "L'absence totale de sédimentation"
                ],
                "c": 1,
                "e": "Lors d'un bas niveau marin, le trait de côte recule vers le large et les rivières peuvent transporter des sédiments grossiers directement au bord de la plateforme, voire au-delà en éventails sous-marins (turbidites)."
              },
              {
                "q": "Pourquoi la stratigraphie séquentielle est-elle un outil précieux en exploration pétrolière ?",
                "opts": [
                  "Parce qu'elle permet de dater les roches en années absolues avec précision",
                  "Parce que ses surfaces de discontinuité sont corrélables à l'échelle du bassin et aident à prédire la position des réservoirs et des roches mères",
                  "Parce qu'elle remplace entièrement la sismique",
                  "Parce qu'elle ne s'applique qu'aux roches magmatiques"
                ],
                "c": 1,
                "e": "Les surfaces clés de la stratigraphie séquentielle (surface d'inondation maximale, discontinuités) sont souvent corrélables sur de grandes distances, ce qui aide à prédire la répartition des réservoirs, des roches mères et des couvertures dans un bassin peu ou mal foré."
              }
            ]
          },
          {
            "title": "Les carbonates et la diagenèse précoce en contexte de plateforme",
            "content": "Contrairement aux roches détritiques, les <strong>roches carbonatées</strong> se forment le plus souvent <strong>in situ</strong>, par précipitation biologique (récifs coralliens, organismes à squelette calcaire) ou physico-chimique directe en eau peu profonde et chaude. Cette origine biologique rend les carbonates extrêmement sensibles à la <strong>diagenèse précoce</strong> : la dissolution sélective de l'aragonite (instable) au profit de la calcite (plus stable) peut créer une importante <strong>porosité secondaire</strong>, tandis que la <strong>dolomitisation</strong> (remplacement de la calcite par de la dolomite, riche en magnésium) modifie fortement la texture et les propriétés réservoir de la roche. Ces transformations précoces, qui peuvent se produire en quelques milliers d'années seulement en contexte de plateforme peu profonde, expliquent pourquoi la qualité réservoir d'un carbonate dépend autant de son histoire diagénétique que de sa texture de dépôt initiale.",
            "quiz": [
              {
                "q": "En quoi l'origine d'une roche carbonatée diffère-t-elle typiquement de celle d'une roche détritique ?",
                "opts": [
                  "Le carbonate se forme le plus souvent in situ par précipitation biologique ou physico-chimique, sans transport de grains détritiques sur de longues distances",
                  "Le carbonate provient toujours de l'érosion d'une roche magmatique lointaine",
                  "Les deux se forment exactement de la même façon",
                  "Le carbonate ne peut se former qu'en contexte glaciaire"
                ],
                "c": 0,
                "e": "Contrairement aux roches détritiques issues du transport de particules érodées ailleurs, les carbonates se forment généralement sur place, par activité biologique (récifs, organismes calcaires) ou précipitation physico-chimique en eau chaude peu profonde."
              },
              {
                "q": "Que provoque la dissolution sélective de l'aragonite au profit de la calcite dans un carbonate ?",
                "opts": [
                  "Une diminution systématique de la porosité",
                  "Une porosité secondaire potentiellement importante",
                  "La transformation du carbonate en roche magmatique",
                  "Aucun changement mesurable"
                ],
                "c": 1,
                "e": "L'aragonite, minéralogiquement instable, se dissout préférentiellement lors de la diagenèse précoce, créant des vides (porosité secondaire) qui peuvent significativement améliorer les propriétés réservoir de la roche."
              },
              {
                "q": "Qu'est-ce que la dolomitisation ?",
                "opts": [
                  "La transformation de la calcite en dolomite par enrichissement en magnésium",
                  "La fusion partielle d'un carbonate sous forte pression",
                  "Le dépôt initial de sédiments calcaires en milieu marin",
                  "Un processus qui ne modifie jamais les propriétés réservoir"
                ],
                "c": 0,
                "e": "La dolomitisation est un processus diagénétique qui remplace la calcite par de la dolomite (riche en magnésium), modifiant souvent significativement la texture, la porosité et la perméabilité de la roche carbonatée."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "geologie-structurale",
    "icon": "📐",
    "color": "#33691e",
    "title": "Géologie Structurale",
    "desc": "Plis, failles et déformation des roches : lire les forces qui ont façonné la croûte",
    "modules": [
      {
        "level": "Débutant",
        "icon": "🟢",
        "sections": [
          {
            "title": "Contrainte et déformation : comment une roche se déforme",
            "content": "Quand une roche est soumise à une <strong>contrainte</strong> (une force rapportée à une surface), elle répond par une <strong>déformation</strong> qui suit typiquement trois stades. Le domaine <strong>élastique</strong> : la roche se déforme mais reprend sa forme initiale si la contrainte cesse. Si la contrainte augmente au-delà d'une limite (la <strong>limite d'élasticité</strong>), la déformation devient <strong>permanente</strong> — elle peut être <strong>ductile</strong> (la roche s'écoule sans se rompre, comme de la pâte à modeler) ou <strong>cassante</strong> (la roche se fracture brutalement). Le comportement d'une roche dépend de sa nature, de la température, de la pression de confinement et de la vitesse de déformation : une même roche peut se comporter de façon cassante en surface et ductile en profondeur, où température et pression sont plus élevées.",
            "quiz": [
              {
                "q": "Que se passe-t-il si une roche déformée élastiquement voit la contrainte cesser ?",
                "opts": [
                  "Elle garde sa forme déformée en permanence",
                  "Elle reprend sa forme initiale",
                  "Elle se brise immédiatement",
                  "Elle fond"
                ],
                "c": 1,
                "e": "Dans le domaine élastique, la déformation est réversible : la roche retrouve sa forme d'origine dès que la contrainte qui la déforme disparaît, sans dommage permanent."
              },
              {
                "q": "Quelle est la différence entre une déformation ductile et une déformation cassante ?",
                "opts": [
                  "La ductile brise la roche instantanément, la cassante la fait s'écouler",
                  "La ductile fait s'écouler la roche sans rupture, la cassante la fracture brutalement",
                  "Ce sont deux termes équivalents",
                  "La déformation cassante ne se produit jamais en profondeur"
                ],
                "c": 1,
                "e": "La déformation ductile correspond à un écoulement continu de la roche sans rupture nette (plis), tandis que la déformation cassante correspond à une rupture brutale avec perte de cohésion (failles, fractures)."
              },
              {
                "q": "Pourquoi une même roche peut-elle se comporter de façon cassante en surface et ductile en profondeur ?",
                "opts": [
                  "Parce que la composition chimique change automatiquement avec la profondeur",
                  "Parce que la température et la pression de confinement, plus élevées en profondeur, favorisent un comportement ductile",
                  "Parce que la gravité est plus faible en profondeur",
                  "Parce que les roches en profondeur ne sont jamais soumises à des contraintes"
                ],
                "c": 1,
                "e": "Le comportement mécanique d'une roche dépend fortement des conditions de température et de pression : en profondeur, ces conditions plus élevées favorisent un écoulement ductile, alors qu'en surface, à froid, la roche a tendance à se comporter de façon cassante."
              }
            ]
          },
          {
            "title": "Les plis : anticlinaux, synclinaux et éléments géométriques",
            "content": "Un <strong>pli</strong> est une ondulation d'une ou plusieurs couches rocheuses sous l'effet d'une déformation ductile. On distingue l'<strong>anticlinal</strong>, plié en forme de voûte convexe vers le haut (les couches les plus anciennes se trouvent au cœur du pli), du <strong>synclinal</strong>, plié en forme de cuvette (les couches les plus jeunes au cœur). Chaque pli se décrit par des éléments géométriques précis : la <strong>charnière</strong> (zone de courbure maximale), le <strong>plan axial</strong> (surface imaginaire qui divise le pli symétriquement) et les <strong>flancs</strong> (les portions de couche de part et d'autre de la charnière). En prospection pétrolière, les anticlinaux jouent un rôle particulièrement important : leur géométrie convexe peut piéger des hydrocarbures qui migrent vers le sommet de la structure.",
            "quiz": [
              {
                "q": "Comment distingue-t-on un anticlinal d'un synclinal ?",
                "opts": [
                  "L'anticlinal a les couches les plus anciennes au cœur, le synclinal a les couches les plus jeunes au cœur",
                  "Ce sont deux noms pour la même structure",
                  "L'anticlinal ne se forme que sous l'eau",
                  "Le synclinal ne contient jamais de roches sédimentaires"
                ],
                "c": 0,
                "e": "Dans un anticlinal, le pli forme une voûte convexe et les couches les plus anciennes se retrouvent exposées au cœur de la structure ; dans un synclinal, le pli forme une cuvette et ce sont les couches les plus jeunes qui occupent le cœur."
              },
              {
                "q": "Qu'est-ce que la charnière d'un pli ?",
                "opts": [
                  "La base du pli, toujours horizontale",
                  "La zone de courbure maximale du pli",
                  "Le nom donné uniquement aux plis synclinaux",
                  "Une couche qui n'est jamais plissée"
                ],
                "c": 1,
                "e": "La charnière est la partie du pli où la courbure est la plus prononcée, séparant les deux flancs qui s'étendent de part et d'autre."
              },
              {
                "q": "Pourquoi les anticlinaux sont-ils particulièrement recherchés en exploration pétrolière ?",
                "opts": [
                  "Parce qu'ils ne contiennent jamais d'eau",
                  "Parce que leur géométrie convexe peut piéger les hydrocarbures qui migrent vers le sommet de la structure",
                  "Parce qu'ils sont toujours associés à des roches magmatiques",
                  "Parce qu'ils sont plus faciles à forer que les synclinaux"
                ],
                "c": 1,
                "e": "Les hydrocarbures, plus légers que l'eau, migrent vers le haut : la forme convexe d'un anticlinal, si elle est surmontée d'une couverture imperméable, forme un piège structural classique où le pétrole ou le gaz peuvent s'accumuler."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermédiaire",
        "icon": "🟡",
        "sections": [
          {
            "title": "Les failles : normales, inverses et décrochantes",
            "content": "Une <strong>faille</strong> est une fracture le long de laquelle un déplacement relatif des deux blocs (compartiments) a eu lieu. Trois grandes familles existent, selon le régime de contraintes. La <strong>faille normale</strong> résulte d'une <strong>extension</strong> : le compartiment supérieur (toit) descend par rapport au compartiment inférieur (mur). La <strong>faille inverse</strong> résulte d'une <strong>compression</strong> : le toit monte par rapport au mur, avec un plan de faille généralement incliné à plus de 45°, tandis qu'un <strong>chevauchement</strong> désigne une faille inverse à faible pendage. La <strong>faille décrochante</strong> (ou transformante) accommode un <strong>cisaillement horizontal</strong> : les deux blocs coulissent latéralement l'un par rapport à l'autre, sans mouvement vertical significatif. Reconnaître le type de faille permet de déduire directement le régime tectonique régional.",
            "quiz": [
              {
                "q": "Quel régime de contraintes produit typiquement une faille normale ?",
                "opts": [
                  "La compression",
                  "L'extension",
                  "Le cisaillement horizontal pur",
                  "La rotation uniquement"
                ],
                "c": 1,
                "e": "Une faille normale se forme sous un régime en extension : le compartiment supérieur (toit) s'abaisse par rapport au compartiment inférieur (mur), la croûte s'étirant globalement."
              },
              {
                "q": "Comment distingue-t-on un chevauchement d'une simple faille inverse ?",
                "opts": [
                  "Le chevauchement est une faille inverse à faible pendage, alors qu'une faille inverse classique est plus redressée",
                  "Le chevauchement ne peut jamais déplacer de roches sédimentaires",
                  "Ce sont deux processus tectoniques totalement indépendants",
                  "Le chevauchement ne se forme qu'en contexte d'extension"
                ],
                "c": 0,
                "e": "Le chevauchement est un cas particulier de faille inverse caractérisé par un plan de faille à faible pendage (souvent inférieur à 45°, parfois presque horizontal), pouvant transporter des masses rocheuses sur de grandes distances horizontales."
              },
              {
                "q": "Quel mouvement caractérise une faille décrochante ?",
                "opts": [
                  "Un déplacement vertical uniquement",
                  "Un coulissement latéral horizontal des deux blocs, sans mouvement vertical significatif",
                  "Une rotation complète du bloc autour d'un axe vertical",
                  "Une fusion des deux blocs le long du plan de faille"
                ],
                "c": 1,
                "e": "Une faille décrochante (ou transformante) accommode un cisaillement essentiellement horizontal : les deux compartiments glissent latéralement l'un contre l'autre, sans soulèvement ni affaissement marqué."
              }
            ]
          },
          {
            "title": "Mesurer une structure : direction, pendage et la boussole de géologue",
            "content": "Pour décrire l'orientation d'une couche ou d'un plan de faille sur le terrain, le géologue mesure deux valeurs avec une <strong>boussole de géologue</strong>. La <strong>direction</strong> (ou azimut) est l'orientation de la ligne d'intersection du plan avec un plan horizontal, exprimée en degrés par rapport au nord. Le <strong>pendage</strong> est l'angle d'inclinaison du plan par rapport à l'horizontale, mesuré perpendiculairement à la direction, ainsi que son sens (le pendage \"pointe\" toujours vers le bas de la pente du plan incliné). Ces mesures, reportées sur une carte à l'aide d'un symbole normalisé (un té avec un chiffre indiquant l'angle de pendage), permettent de reconstituer en trois dimensions la géométrie souterraine d'un pli ou d'une faille à partir d'observations ponctuelles en surface — la base de toute carte géologique structurale.",
            "quiz": [
              {
                "q": "Que mesure la direction (ou azimut) d'un plan géologique ?",
                "opts": [
                  "L'angle d'inclinaison du plan par rapport à l'horizontale",
                  "L'orientation de la ligne d'intersection du plan avec un plan horizontal, par rapport au nord",
                  "La profondeur du plan sous la surface",
                  "La composition minéralogique du plan"
                ],
                "c": 1,
                "e": "La direction correspond à l'orientation, exprimée en degrés par rapport au nord, de la ligne horizontale contenue dans le plan mesuré — c'est-à-dire l'intersection de ce plan avec un plan horizontal."
              },
              {
                "q": "Dans quelle direction, par rapport à la direction (azimut), le pendage est-il mesuré ?",
                "opts": [
                  "Dans la même direction que l'azimut",
                  "Perpendiculairement à la direction",
                  "Toujours plein nord, indépendamment de la structure",
                  "Le pendage n'a pas de direction propre"
                ],
                "c": 1,
                "e": "Le pendage se mesure dans le plan perpendiculaire à la direction (l'azimut) : c'est l'angle maximal d'inclinaison du plan par rapport à l'horizontale, associé à un sens d'inclinaison."
              },
              {
                "q": "À quoi servent les mesures de direction et de pendage reportées sur une carte géologique ?",
                "opts": [
                  "Uniquement à décorer la carte sans utilité scientifique",
                  "À reconstituer en trois dimensions la géométrie souterraine d'un pli ou d'une faille à partir d'observations ponctuelles",
                  "À mesurer l'âge absolu des roches",
                  "À remplacer entièrement les données de forage"
                ],
                "c": 1,
                "e": "En combinant de nombreuses mesures ponctuelles de direction et de pendage sur le terrain, le géologue peut extrapoler la géométrie tridimensionnelle des structures en profondeur, bien au-delà des points d'observation directs."
              }
            ]
          }
        ]
      },
      {
        "level": "Avancé",
        "icon": "🔴",
        "sections": [
          {
            "title": "Les indicateurs cinématiques dans les zones de cisaillement ductile",
            "content": "Dans une <strong>zone de cisaillement ductile</strong>, les roches s'écoulent plastiquement sans rupture nette, mais développent des structures internes qui permettent de déterminer le <strong>sens de cisaillement</strong>. Les <strong>sigma-clasts</strong> et <strong>delta-clasts</strong> — des grains rigides entourés d'une traîne asymétrique de matériau plus ductile — pointent dans le sens du mouvement relatif. La <strong>foliation mylonitique (S)</strong> et les <strong>bandes de cisaillement (C)</strong> forment ensemble le <strong>fabric S-C</strong> : l'angle aigu entre ces deux familles de plans indique directement le sens du cisaillement. À l'échelle du grain, l'<strong>extinction oblique</strong> de certains minéraux (quartz, micas) sous lumière polarisée révèle une rotation cristalline cohérente avec le sens de déformation. Combinés, ces indicateurs permettent de reconstituer avec confiance la cinématique d'une zone de cisaillement, essentielle pour comprendre l'évolution tectonique d'une chaîne de montagnes.",
            "quiz": [
              {
                "q": "Que sont les sigma-clasts et delta-clasts dans une zone de cisaillement ductile ?",
                "opts": [
                  "Des minéraux exclusivement magmatiques sans lien avec la déformation",
                  "Des grains rigides entourés d'une traîne asymétrique de matériau ductile, indiquant le sens du mouvement",
                  "Des fossiles caractéristiques de ces zones",
                  "Des cavités vides laissées par la dissolution"
                ],
                "c": 1,
                "e": "Les sigma-clasts et delta-clasts sont des porphyroclastes (grains résistants) dont la traîne de recristallisation asymétrique pointe dans le sens du cisaillement, servant d'indicateur cinématique fiable."
              },
              {
                "q": "Comment le fabric S-C permet-il de déterminer le sens de cisaillement ?",
                "opts": [
                  "En mesurant uniquement la couleur de la roche",
                  "Par l'angle aigu entre la foliation mylonitique (S) et les bandes de cisaillement (C)",
                  "En comptant le nombre de minéraux présents",
                  "Le fabric S-C ne donne aucune information cinématique"
                ],
                "c": 1,
                "e": "L'angle aigu formé entre les plans de foliation S et les bandes de cisaillement C, orienté de façon cohérente à travers la zone, indique directement le sens du cisaillement subi par la roche."
              },
              {
                "q": "Que révèle l'extinction oblique observée au microscope polarisant sur certains minéraux d'une mylonite ?",
                "opts": [
                  "La température exacte de formation de la roche",
                  "Une rotation cristalline cohérente avec le sens de la déformation",
                  "L'âge absolu du minéral",
                  "La composition chimique du minéral uniquement"
                ],
                "c": 1,
                "e": "L'extinction oblique traduit une déformation interne du réseau cristallin (rotation progressive), dont l'orientation cohérente à l'échelle de l'échantillon confirme le sens de cisaillement déduit des autres indicateurs."
              }
            ]
          },
          {
            "title": "Les bassins en extension et la tectonique salifère",
            "content": "Dans un <strong>bassin en extension</strong>, l'amincissement crustal s'accompagne souvent d'un dépôt épais d'évaporites (sel), qui présente une propriété mécanique unique : sous l'effet de la charge sédimentaire ultérieure, le sel se comporte comme un fluide très visqueux et s'écoule (<strong>halocinèse</strong>), plutôt que de se déformer comme une roche classique. Ce comportement engendre des structures spectaculaires : des <strong>diapirs de sel</strong> qui percent verticalement les couches sus-jacentes, des <strong>minibassins</strong> qui s'enfoncent entre les diapirs à mesure que le sel migre latéralement, et des failles de croissance associées à la <strong>tectonique salifère</strong>. Ces structures ont une importance économique considérable : les flancs des diapirs et les pièges sous-salifères concentrent une part significative des réserves pétrolières découvertes dans des bassins comme le Golfe du Mexique ou le bassin de Santos, au large du Brésil.",
            "quiz": [
              {
                "q": "Pourquoi le sel se comporte-t-il différemment des autres roches sédimentaires sous charge ?",
                "opts": [
                  "Parce qu'il est toujours plus dense que les roches environnantes",
                  "Parce qu'il se comporte comme un fluide très visqueux et peut s'écouler plutôt que se fracturer",
                  "Parce qu'il ne contient aucun minéral cristallisé",
                  "Parce qu'il ne réagit à aucune contrainte mécanique"
                ],
                "c": 1,
                "e": "Le sel, contrairement à la plupart des roches sédimentaires, a une résistance mécanique très faible et une densité qui ne change pas avec l'enfouissement : sous charge, il tend à s'écouler comme un fluide visqueux plutôt qu'à se comporter de façon cassante ou à se compacter normalement."
              },
              {
                "q": "Qu'est-ce qu'un diapir de sel ?",
                "opts": [
                  "Une couche de sel horizontale et non déformée",
                  "Une intrusion verticale de sel qui perce les couches sédimentaires sus-jacentes",
                  "Un type de faille normale uniquement",
                  "Un minéral rare associé au sel gemme"
                ],
                "c": 1,
                "e": "Un diapir de sel est une structure formée par la remontée du sel, moins dense et plus mobile mécaniquement que les sédiments environnants, qui perce verticalement les couches situées au-dessus."
              },
              {
                "q": "Pourquoi la tectonique salifère revêt-elle une importance économique majeure dans certains bassins pétroliers ?",
                "opts": [
                  "Parce que le sel lui-même est une source d'hydrocarbures",
                  "Parce que les structures associées (flancs de diapirs, pièges sous-salifères) concentrent une part importante des réserves découvertes",
                  "Parce qu'elle empêche systématiquement toute accumulation de pétrole",
                  "Parce qu'elle ne concerne que des bassins sans intérêt pétrolier"
                ],
                "c": 1,
                "e": "Les mouvements du sel créent des pièges structuraux variés (contre les flancs de diapirs, sous des nappes de sel) qui ont permis la découverte de réserves pétrolières majeures dans des bassins comme le Golfe du Mexique ou le bassin de Santos."
              }
            ]
          }
        ]
      }
    ]
  }
];
