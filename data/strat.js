var STRAT = [
  {
    "n": "Cénozoïque",
    "s": 66,
    "e": 0,
    "col": "#F2F91D",
    "rank": "era",
    "ev": "Diversification mammifères · Glaciations Quaternaire · Surrection Himalaya · Homo sapiens (300 ka)",
    "fossil": "Radiation des mammifères et angiospermes ; primates ; baleines ; graminées (34 Ma)",
    "orogen": "Himalaya, Alpes, Andes au paroxysme ; fermeture Téthys",
    "climat": "Optimum Éocène moyen → refroidissement progressif → glaciations quaternaires",
    "geomorph": "Rifts est-africain et Basin & Range ; incision fluviatile moderne"
  },
  {
    "n": "Quaternaire",
    "s": 2.58,
    "e": 0,
    "col": "#F9F97F",
    "rank": "period",
    "ev": "2,58 Ma–présent · Cycles glaciaires (41 ka puis 100 ka) · Homo sapiens · LGM (−120 m, 21 ka) · Extinction mégafaune",
    "fossil": "Mammouths, Homo sapiens, mégafaune (disparue 12-10 ka)",
    "orogen": "Surrection alpine et himalayenne continue ; isostasie post-glaciaire",
    "climat": "Cycles glaciaires 41→100 ka ; LGM −18°C globaux ; interglaciaires brefs",
    "geomorph": "Modelé glaciaire (moraines, fjords, drumlins) ; pédiplaines périglaciaires"
  },
  {
    "n": "Holocène",
    "s": 0.0117,
    "e": 0,
    "col": "#FEF2E0",
    "rank": "epoch",
    "ev": "11 700 BP–présent · Interglaciaire actuel · Néolithique, civilisations, anthropocène"
  },
  {
    "n": "Méghalayan",
    "s": 0.0042,
    "e": 0,
    "col": "#FEF2E0",
    "rank": "age",
    "ev": "4 200 BP–présent · Événement 4,2 ka (sécheresse) · Effondrement civilisations Bronze, début Age du Fer"
  },
  {
    "n": "Northgrippien",
    "s": 0.0082,
    "e": 0.0042,
    "col": "#FEF3E4",
    "rank": "age",
    "ev": "8 200–4 200 BP · Optimum climatique de l'Holocène · Désertification du Sahara (5-6 ka)"
  },
  {
    "n": "Groenlandien",
    "s": 0.0117,
    "e": 0.0082,
    "col": "#FEF4E8",
    "rank": "age",
    "ev": "11 700–8 200 BP · Sortie du Younger Dryas · Premières agricultures (Croissant fertile, Yangtsé)"
  },
  {
    "n": "Pléistocène",
    "s": 2.58,
    "e": 0.0117,
    "col": "#FFF2AE",
    "rank": "epoch",
    "ev": "2,58 Ma–11 700 BP · 20+ glaciations · Homo sapiens (≈300 ka) · LGM (26-19 ka, −120 m) · Extinction mégafaune"
  },
  {
    "n": "Pléistocène sup.",
    "s": 0.129,
    "e": 0.0117,
    "col": "#FFF5B8",
    "rank": "age",
    "ev": "129–11,7 ka · LGM (26-19 ka) · Homme de Néandertal · H. sapiens hors d'Afrique · Younger Dryas (12,9–11,7 ka)"
  },
  {
    "n": "Pléistocène moy.",
    "s": 0.774,
    "e": 0.129,
    "col": "#FFF8C0",
    "rank": "age",
    "ev": "774–129 ka · Mid-Pleistocene Transition (MPT) · Cycles 100 ka dominants · Homo heidelbergensis"
  },
  {
    "n": "Calabrien",
    "s": 1.8,
    "e": 0.774,
    "col": "#FFFACE",
    "rank": "age",
    "ev": "1,80–0,774 Ma · Glaciations 41 ka encore dominantes · H. heidelbergensis · Acheulean en expansion"
  },
  {
    "n": "Gélasien",
    "s": 2.58,
    "e": 1.8,
    "col": "#FFFBD8",
    "rank": "age",
    "ev": "2,58–1,80 Ma · Début grandes glaciations nord · Australopithecus → Homo habilis · Oldowan (Afrique)"
  },
  {
    "n": "Néogène",
    "s": 23.04,
    "e": 2.58,
    "col": "#FFE619",
    "rank": "period",
    "ev": "23–2,58 Ma · Surrection Himalaya-Tibet · Expansion graminées C4 · Fermeture Isthme de Panama (3 Ma) · Premiers hominidés",
    "fossil": "Hominidés (Ardipithecus, Australopithecus) ; cétacés modernes ; graminées",
    "orogen": "Fermeture Téthys ; collision Arabie-Eurasie ; orogène alpin au paroxysme",
    "climat": "Refroidissement global ; formation calotte antarctique permanente (≈14 Ma)",
    "geomorph": "Incision des grands fleuves ; soulèvement Tibétain ; ouverture Rift est-africain"
  },
  {
    "n": "Pliocène",
    "s": 5.333,
    "e": 2.58,
    "col": "#FFFF99",
    "rank": "epoch",
    "ev": "5,33–2,58 Ma · Refroidissement global · Homo habilis (2,8 Ma) · Fermeture Isthme Panama · Expansion glaces polaires"
  },
  {
    "n": "Piacenzien",
    "s": 3.6,
    "e": 2.58,
    "col": "#FFFFC0",
    "rank": "age",
    "ev": "3,60–2,58 Ma · Premiers Homo · Expansion Australopithecus africanus"
  },
  {
    "n": "Zancléen",
    "s": 5.333,
    "e": 3.6,
    "col": "#FFFFAA",
    "rank": "age",
    "ev": "5,33–3,60 Ma · Inondation Zanclean de la Méditerranée après la crise messinienne de salinité"
  },
  {
    "n": "Miocène",
    "s": 23.04,
    "e": 5.333,
    "col": "#FFFF00",
    "rank": "epoch",
    "ev": "23,04–5,33 Ma · Surrection Himalaya · Expansion C4 graminées · Diversification cétacés · Hominidés d'Afrique"
  },
  {
    "n": "Messinien",
    "s": 7.246,
    "e": 5.333,
    "col": "#FFFFAA",
    "rank": "age",
    "ev": "7,25–5,33 Ma · Crise messinienne de salinité (5,96 Ma) : Méditerranée desséchée → sel massif"
  },
  {
    "n": "Tortonien",
    "s": 11.63,
    "e": 7.246,
    "col": "#FFFFBB",
    "rank": "age",
    "ev": "11,63–7,25 Ma · Expansion prairie africaine · Premiers bipèdes probables · Événement Mi-6 (refroidissement)"
  },
  {
    "n": "Serravalien",
    "s": 13.82,
    "e": 11.63,
    "col": "#FFFFCC",
    "rank": "age",
    "ev": "13,82–11,63 Ma · Refroidissement Mi3-Mi4 · Diversification singe hominoïdes en Afrique et Eurasie"
  },
  {
    "n": "Langhien",
    "s": 15.98,
    "e": 13.82,
    "col": "#FFFFDD",
    "rank": "age",
    "ev": "15,98–13,82 Ma · Optimum climatique du Miocène moyen (MCO) · Forêts tropicales étendues · MECO (14,5 Ma)"
  },
  {
    "n": "Burdigalien",
    "s": 20.45,
    "e": 15.98,
    "col": "#FFFFEE",
    "rank": "age",
    "ev": "20,45–15,98 Ma · Diversification mysticètes (baleines à fanons) · Téthys presque fermée"
  },
  {
    "n": "Aquitanien",
    "s": 23.04,
    "e": 20.45,
    "col": "#FFFFF5",
    "rank": "age",
    "ev": "23,04–20,45 Ma · Base du Néogène · Diversification rongeurs et ruminants · Début régression téthysienne"
  },
  {
    "n": "Paléogène",
    "s": 66,
    "e": 23.04,
    "col": "#FD9A52",
    "rank": "period",
    "ev": "66–23 Ma · Diversification explosive mammifères · PETM (55,9 Ma, +5-8°C) · Premières baleines, primates, chevaux",
    "fossil": "Explosion des mammifères ; premières baleines (Archaeoceti) ; grands oiseaux non-volants",
    "orogen": "Collision Inde-Eurasie (≈50 Ma) ; début surrection Himalaya/Tibet",
    "climat": "Optimum thermique Éocène moyen (+8°C) puis refroidissement ; PETM (55,9 Ma)",
    "geomorph": "Ouverture Atlantique Sud ; séparation Australie/Antarctique"
  },
  {
    "n": "Oligocène",
    "s": 33.9,
    "e": 23.04,
    "col": "#FEB46E",
    "rank": "epoch",
    "ev": "33,9–23,04 Ma · Refroidissement global · Grande Coupure (renouvellement faunes) · Inlandsis antarctique permanent"
  },
  {
    "n": "Chattien",
    "s": 27.3,
    "e": 23.04,
    "col": "#FFC070",
    "rank": "age",
    "ev": "27,3–23,04 Ma · Inlandsis antarctique permanent · Régression marine · Diversification Mysticètes"
  },
  {
    "n": "Rupélien",
    "s": 33.9,
    "e": 27.3,
    "col": "#FFC878",
    "rank": "age",
    "ev": "33,9–27,3 Ma · Transition Éocène-Oligocène (Oi-1 glaciation) · Grande Coupure · Début inlandsis Antarctique"
  },
  {
    "n": "Éocène",
    "s": 56,
    "e": 33.9,
    "col": "#FDB462",
    "rank": "epoch",
    "ev": "56–33,9 Ma · PETM (+5-8°C, 55,9 Ma) · Premières baleines (Pakicetus) · Primates en diversification · Fermeture Téthys"
  },
  {
    "n": "Priabonien",
    "s": 37.71,
    "e": 33.9,
    "col": "#FDBA78",
    "rank": "age",
    "ev": "37,71–33,9 Ma · Refroidissement terminal éocène · Extinction mammifères primitifs européens · MECO inverse"
  },
  {
    "n": "Bartonien",
    "s": 41.03,
    "e": 37.71,
    "col": "#FDC080",
    "rank": "age",
    "ev": "41,03–37,71 Ma · Éocène moyen · Basilosaurus (baleine) · Première radiation chiroptères · MECO (40,1 Ma)"
  },
  {
    "n": "Lutétien",
    "s": 48.07,
    "e": 41.03,
    "col": "#FDC888",
    "rank": "age",
    "ev": "48,07–41,03 Ma · Nummulites abondantes · Paris sous les eaux (Mer lutétienne) · Premiers proboscidiens"
  },
  {
    "n": "Ypresien",
    "s": 56,
    "e": 48.07,
    "col": "#FDD090",
    "rank": "age",
    "ev": "56,0–48,07 Ma · PETM (55,9 Ma, +5-8°C en <20 ka) · ETM2 · Premières baleines primitives (Pakicetus)"
  },
  {
    "n": "Paléocène",
    "s": 66,
    "e": 56,
    "col": "#FDA75F",
    "rank": "epoch",
    "ev": "66–56 Ma · Récupération post K-Pg · Diversification mammifères primitifs · Mer de Téthys encore ouverte"
  },
  {
    "n": "Thanétien",
    "s": 59.24,
    "e": 56,
    "col": "#FDB068",
    "rank": "age",
    "ev": "59,24–56,0 Ma · Diversification placentaires · Mer de Téthys vaste · Juste avant PETM"
  },
  {
    "n": "Sélandien",
    "s": 61.66,
    "e": 59.24,
    "col": "#FDBA70",
    "rank": "age",
    "ev": "61,66–59,24 Ma · Diversification mammifères primitifs · Archonta, Condylarthres"
  },
  {
    "n": "Danien",
    "s": 66,
    "e": 61.66,
    "col": "#FDC278",
    "rank": "age",
    "ev": "66,0–61,66 Ma · Juste après K-Pg · Récupération faune marine · Nannofossiles NP1 · Craie de transition"
  },
  {
    "n": "Mésozoïque",
    "s": 251.902,
    "e": 66,
    "col": "#67C5CA",
    "rank": "era",
    "ev": "252–66 Ma · Trias–Jurassique–Crétacé · Règne des dinosaures · Premières fleurs (125 Ma) · Ouverture Atlantique",
    "fossil": "Dinosaures, céphalopodes (ammonites) ; premiers mammifères et oiseaux ; angiospermes",
    "orogen": "Fragmentation Pangée ; Laramide, Tethyan ; obduction ophiolites",
    "climat": "Serre global persistant ; CO₂ élevé ; pas de calottes permanentes",
    "geomorph": "Ouverture Atlantique ; Téthys ; transgressions majeures (Crétacé)"
  },
  {
    "n": "Crétacé",
    "s": 143.1,
    "e": 66,
    "col": "#7DC951",
    "rank": "period",
    "ev": "143–66 Ma · Angiospermes · Dinosaures au pic · Transgression mondiale (chalk) · Impact Chicxulub (66 Ma)",
    "fossil": "Angiospermes, dinosaures au pic (Tyrannosaurus, Triceratops) ; rudistes ; ammonites",
    "orogen": "Orogène laramidien (Rocheuses) ; subduction active Pacifique",
    "climat": "Serre (greenhouse) : pas de calottes polaires ; CO₂ 1000-2000 ppm ; mers épicontinentales",
    "geomorph": "Transgression mondiale (chalk) ; formation des ophiolites téthysiennes"
  },
  {
    "n": "Crétacé sup.",
    "s": 100.5,
    "e": 66,
    "col": "#70D050",
    "rank": "epoch",
    "ev": "100,5–66 Ma · Transgression maximale · Craie (chalk) · Hadrosaures, Tyrannosaures · Chute finale (66 Ma)"
  },
  {
    "n": "Maastrichtien",
    "s": 72.2,
    "e": 66,
    "col": "#84D952",
    "rank": "age",
    "ev": "72,2–66,0 Ma · Extinction K-Pg (Chicxulub 66 Ma + Deccan) · −75% espèces · Couche d'iridium mondiale"
  },
  {
    "n": "Campanien",
    "s": 83.6,
    "e": 72.2,
    "col": "#90DB5A",
    "rank": "age",
    "ev": "83,6–72,2 Ma · Pic diversité dinosaures · Mosasaures dominants · Chalk épais (N.-O. Europe)"
  },
  {
    "n": "Santonien",
    "s": 85.7,
    "e": 83.6,
    "col": "#9ADE62",
    "rank": "age",
    "ev": "85,7–83,6 Ma · Diversification angiospermes · Premiers serpents modernes (Madtsoïdes)"
  },
  {
    "n": "Coniacien",
    "s": 89.8,
    "e": 85.7,
    "col": "#A4E06A",
    "rank": "age",
    "ev": "89,8–85,7 Ma · OAE3 · Diversification raies et requins · Réduction des zones anoxiques océaniques"
  },
  {
    "n": "Turonien",
    "s": 93.9,
    "e": 89.8,
    "col": "#AEDF70",
    "rank": "age",
    "ev": "93,9–89,8 Ma · Post-OAE2 · Rétablissement océanique · Mosasaures · Transgression maximale"
  },
  {
    "n": "Cénomanien",
    "s": 100.5,
    "e": 93.9,
    "col": "#B8E078",
    "rank": "age",
    "ev": "100,5–93,9 Ma · OAE2 (94 Ma) : black shales mondiaux · Transgression maximale · Roche mère Cénomanien-Turonien"
  },
  {
    "n": "Crétacé inf.",
    "s": 143.1,
    "e": 100.5,
    "col": "#7DC951",
    "rank": "epoch",
    "ev": "143,1–100,5 Ma · Premières fleurs (Aptien, 125 Ma) · Séparation Gondwana · Iguanodons, Spinosauridés"
  },
  {
    "n": "Albien",
    "s": 113.2,
    "e": 100.5,
    "col": "#88C052",
    "rank": "age",
    "ev": "113,2–100,5 Ma · Explosion angiospermes · OAE1b · Premiers Hyménoptères sociaux · Ichtyosaures en déclin"
  },
  {
    "n": "Aptien",
    "s": 121.4,
    "e": 113.2,
    "col": "#92C058",
    "rank": "age",
    "ev": "121,4–113,2 Ma · OAE1a (Selli, Kerguelen LIP) · Premières fleurs documentées · Psittacosaurus · Base non ratifiée par GSSP (âge révisé post-2020)"
  },
  {
    "n": "Barremien",
    "s": 125.77,
    "e": 121.4,
    "col": "#9DC060",
    "rank": "age",
    "ev": "125,77–121,4 Ma · Dinosaures à plumes diversifiés (Psittacosaurus, Sinornithosaurus) · Premiers mammifères placentaires? · Limite sup. non ratifiée par GSSP (âge révisé post-2020)"
  },
  {
    "n": "Hauterivien",
    "s": 132.6,
    "e": 125.77,
    "col": "#A8C068",
    "rank": "age",
    "ev": "132,6–125,77 Ma · Ammonites abondantes · Diversification crocodiles · Refroidissement relatif"
  },
  {
    "n": "Valanginien",
    "s": 137.05,
    "e": 132.6,
    "col": "#B2C070",
    "rank": "age",
    "ev": "137,05–132,6 Ma · Diversification conifères et cycadales · Faunes marine diversifiées"
  },
  {
    "n": "Berriasien",
    "s": 143.1,
    "e": 137.05,
    "col": "#BCE078",
    "rank": "age",
    "ev": "143,1–137,05 Ma · Base Crétacé · Extinctions marines mineures · Renouvellement des groupes d'ammonites"
  },
  {
    "n": "Jurassique",
    "s": 201.4,
    "e": 143.1,
    "col": "#34B2C9",
    "rank": "period",
    "ev": "201–143 Ma · Dinosaures dominants · Premiers oiseaux (Archaeopteryx 150 Ma) · Ouverture Atlantique central",
    "fossil": "Dinosaures géants (Brachiosaurus) ; premiers oiseaux (Archaeopteryx) ; ammonites diversifiées",
    "orogen": "Début ouverture Atlantique central ; rifting Gondwana",
    "climat": "Chaud et humide ; pas de calottes ; CO₂ élevé ; variations eustatiques",
    "geomorph": "Fragmentation progressive de la Pangée ; formation du fond océanique atlantique naissant"
  },
  {
    "n": "Jur. supérieur",
    "s": 161.5,
    "e": 143.1,
    "col": "#40C0D0",
    "rank": "epoch",
    "ev": "161,5–143,1 Ma · Sauropodes géants · Archaeopteryx (150 Ma, Solnhofen) · Ammonites très diversifiées"
  },
  {
    "n": "Tithonien",
    "s": 149.2,
    "e": 143.1,
    "col": "#48C4D4",
    "rank": "age",
    "ev": "149,2–143,1 Ma · Solnhofen Lagerstätten (Archaeopteryx) · Titansosaures · Première radiation oiseaux"
  },
  {
    "n": "Kimméridgien",
    "s": 154.8,
    "e": 149.2,
    "col": "#50C8D8",
    "rank": "age",
    "ev": "154,8–149,2 Ma · Kimmeridge Clay (roche mère Mer du Nord, TOC 5-15%) · Diversification sauropodes"
  },
  {
    "n": "Oxfordien",
    "s": 161.5,
    "e": 154.8,
    "col": "#58CCDC",
    "rank": "age",
    "ev": "161,5–154,8 Ma · Diversification sauropodes · Transgression oxfordienne · Récifs coralliens étendus"
  },
  {
    "n": "Jur. moyen",
    "s": 174.7,
    "e": 161.5,
    "col": "#34B2C9",
    "rank": "epoch",
    "ev": "174,7–161,5 Ma · Diversification dinosaures · Séparation Gondwana nord/sud · Océan Téthys central"
  },
  {
    "n": "Callovien",
    "s": 165.3,
    "e": 161.5,
    "col": "#60D0E0",
    "rank": "age",
    "ev": "165,3–161,5 Ma · Megalosaurus, Stegosaurus · Transgression téthysienne · Ammonites calloviennes"
  },
  {
    "n": "Bathonien",
    "s": 168.2,
    "e": 165.3,
    "col": "#68D4E4",
    "rank": "age",
    "ev": "168,2–165,3 Ma · Grands sauropodes · Ornithopodes primitifs · Transgression marine européenne"
  },
  {
    "n": "Bajocien",
    "s": 170.9,
    "e": 168.2,
    "col": "#70D8E8",
    "rank": "age",
    "ev": "170,9–168,2 Ma · Diversification ammonites · Évolution oursins irréguliers · Céphalopodes abondants"
  },
  {
    "n": "Aalénien",
    "s": 174.7,
    "e": 170.9,
    "col": "#78DCEC",
    "rank": "age",
    "ev": "174,7–170,9 Ma · Base Jurassique moyen · Extension de la Téthys · Ophiolites de Tethys"
  },
  {
    "n": "Jur. inférieur",
    "s": 201.4,
    "e": 174.7,
    "col": "#34B2C9",
    "rank": "epoch",
    "ev": "201,4–174,7 Ma · Ouverture Atlantique central · Diversification dinosaures · Ichtyosaures et plésiosaures abondants"
  },
  {
    "n": "Toarcien",
    "s": 184.2,
    "e": 174.7,
    "col": "#80E0F0",
    "rank": "age",
    "ev": "184,2–174,7 Ma · OAE toarcien (183 Ma) : anoxie, −3°C, extinction bivalves · LIP Karoo-Ferrar"
  },
  {
    "n": "Pliensbachien",
    "s": 192.9,
    "e": 184.2,
    "col": "#88E4F4",
    "rank": "age",
    "ev": "192,9–184,2 Ma · Ichtyosaures · Diversification ammonites · Transgression téthysienne étendue"
  },
  {
    "n": "Sinémurien",
    "s": 199.5,
    "e": 192.9,
    "col": "#90E8F8",
    "rank": "age",
    "ev": "199,5–192,9 Ma · Après extinction T-J · Récupération écosystèmes marins · Ammonites arietitides"
  },
  {
    "n": "Hettangien",
    "s": 201.4,
    "e": 199.5,
    "col": "#98ECFC",
    "rank": "age",
    "ev": "201,4–199,5 Ma · Base Jurassique · Post-CAMP · Premières ammonites psiloceratides · Récupération"
  },
  {
    "n": "Trias",
    "s": 251.902,
    "e": 201.4,
    "col": "#812B92",
    "rank": "period",
    "ev": "252–201 Ma · Récupération post P-T · Premiers dinosaures (235 Ma) · Premiers mammifères (225 Ma) · CAMP → extinction T-J",
    "fossil": "Premiers dinosaures et mammifères ; reptiles marins (ichthyosaures) ; premières tortues",
    "orogen": "Pangée intacte ; rifting initial Téthys centrale",
    "climat": "Chaud et aride aux latitudes moyennes ; pas de calottes glaciaires",
    "geomorph": "Dépôts évaporitiques continentaux ; rifts intra-Pangée"
  },
  {
    "n": "Trias supérieur",
    "s": 237,
    "e": 201.4,
    "col": "#8B3A9C",
    "rank": "epoch",
    "ev": "237–201,4 Ma · Dinosaures dominants · Premiers mammifères · CAMP (201 Ma) → extinction T-J (−50% espèces)"
  },
  {
    "n": "Rhétien",
    "s": 205.7,
    "e": 201.4,
    "col": "#9444A6",
    "rank": "age",
    "ev": "205,7–201,4 Ma · Juste avant CAMP et extinction T-J · Premiers mammifères diversifiés · Plantes herbacées"
  },
  {
    "n": "Norien",
    "s": 227.3,
    "e": 205.7,
    "col": "#9C4EAF",
    "rank": "age",
    "ev": "227,3–205,7 Ma · Premiers mammifères vrais (Adelobasileus, 225 Ma) · Dinosaures diversifiés · Mers téthysiennes"
  },
  {
    "n": "Carnien",
    "s": 237,
    "e": 227.3,
    "col": "#A458B8",
    "rank": "age",
    "ev": "237–227,3 Ma · Épisode pluvieux carnien (CPE, 234 Ma) · Radiation des dinosaures · Premiers ptérosaures"
  },
  {
    "n": "Trias moyen",
    "s": 247,
    "e": 237,
    "col": "#7B3085",
    "rank": "epoch",
    "ev": "247–237 Ma · Récupération P-T · Premiers coraux scléractiniaires (240 Ma) · Nothosaures · Placodontes"
  },
  {
    "n": "Ladinien",
    "s": 241.464,
    "e": 237,
    "col": "#AC62C2",
    "rank": "age",
    "ev": "241,464–237 Ma · Récifs de coraux scléractiniaires · Ichtyosaures géants (Shonisaurus) · Nothosaures"
  },
  {
    "n": "Anisien",
    "s": 247,
    "e": 241.464,
    "col": "#B46CCB",
    "rank": "age",
    "ev": "247–241,464 Ma · Récupération marine · Premiers dinosauromorphes · Conodontes placodontiens"
  },
  {
    "n": "Trias inférieur",
    "s": 251.902,
    "e": 247,
    "col": "#7B2060",
    "rank": "epoch",
    "ev": "251,902–247 Ma · Récupération très lente post P-T · Écosystèmes très appauvris · \"Dead zone\""
  },
  {
    "n": "Olénékien",
    "s": 250.8,
    "e": 247,
    "col": "#BC76D4",
    "rank": "age",
    "ev": "250,8–247 Ma · Lente récupération · Ammonites claraidées · Premiers archosaures · Lystrosaure dominant"
  },
  {
    "n": "Induen",
    "s": 251.902,
    "e": 250.8,
    "col": "#C480DD",
    "rank": "age",
    "ev": "251,902–250,8 Ma · Juste après P-T · Biota très pauvre · Lystrosaure · Conodontes Hindeodus parvus"
  },
  {
    "n": "Paléozoïque",
    "s": 538.8,
    "e": 251.902,
    "col": "#99C5A0",
    "rank": "era",
    "ev": "539–252 Ma · Explosion cambrienne · Colonisation des terres · Forêts carbonifères · Extinction P-T (−96% espèces)",
    "fossil": "Explosion cambrienne → poissons → tétrapodes → reptiles amniotes ; extinctions majeures",
    "orogen": "Calédonien, Varisque/Hercynien, Acadien ; assemblage Pangée",
    "climat": "Chaud (Cambrien-Dévonien) → glaciations (Ordovicien fin, Carbonifère-Permien inf.)",
    "geomorph": "Plates-formes carbonatées tropicales ; bassins houillers ; évaporites"
  },
  {
    "n": "Permien",
    "s": 298.9,
    "e": 251.902,
    "col": "#F04028",
    "rank": "period",
    "ev": "299–252 Ma · Pangée complète · Grande extinction P-T (−96% espèces marines) · Trapps de Sibérie",
    "fossil": "Reptiles synapsides (Dimetrodon) ; fusulines ; extinction P-T : −96% espèces marines",
    "orogen": "Orogène varisque/hercynien en fin d'activité ; collision Sibérie-Kazakhstan",
    "climat": "Glaciation gondwanienne (Permien inf.) puis réchauffement brutal ; Trapps de Sibérie (252 Ma)",
    "geomorph": "Pangée complète ; déserts intérieurs ; dépôts glaciaires en Gondwana"
  },
  {
    "n": "Permien sup.",
    "s": 259.857,
    "e": 251.902,
    "col": "#F05030",
    "rank": "epoch",
    "ev": "259,857–251,902 Ma · Pangée stable · Volcanisme Trapps de Sibérie (252 Ma) → extinction P-T catastrophique"
  },
  {
    "n": "Changhsingien",
    "s": 254.14,
    "e": 251.902,
    "col": "#F26038",
    "rank": "age",
    "ev": "254,14–251,902 Ma · Trapps de Sibérie (252 Ma) · Extinction P-T = −96% espèces marines · Couche d'argile mondiale"
  },
  {
    "n": "Wuchiapingien",
    "s": 259.857,
    "e": 254.14,
    "col": "#F27040",
    "rank": "age",
    "ev": "259,857–254,1 Ma · Réchauffement progressif · Dernières faunes permien riches · Fusulinidés diversifiés"
  },
  {
    "n": "Permien moyen",
    "s": 274.4,
    "e": 259.857,
    "col": "#F04028",
    "rank": "epoch",
    "ev": "274,4–259,857 Ma · Pangée consolidée · Faunes de Glossopteris (Gondwana) · Glaciation en retrait"
  },
  {
    "n": "Capitanien",
    "s": 264.28,
    "e": 259.857,
    "col": "#F27848",
    "rank": "age",
    "ev": "264,28–259,857 Ma · Extinction capitanienne mineure · Récif de Guadalupe (Texas, USA) · Fusulinidés"
  },
  {
    "n": "Wordien",
    "s": 266.9,
    "e": 264.28,
    "col": "#F28050",
    "rank": "age",
    "ev": "266,9–264,28 Ma · Faunes de Téthys tropicale · Fusulinidés abondants · Récifs de spongiaires"
  },
  {
    "n": "Roadien",
    "s": 274.4,
    "e": 266.9,
    "col": "#F28858",
    "rank": "age",
    "ev": "274,4–266,9 Ma · Base Permien moyen · Post-glaciaire partiel · Diversification reptiles"
  },
  {
    "n": "Permien inf.",
    "s": 298.9,
    "e": 274.4,
    "col": "#F03018",
    "rank": "epoch",
    "ev": "298,9–274,4 Ma · Glaciation gondwanienne en déclin · Amniotes diversifiés · Pelycosaures (Dimetrodon)"
  },
  {
    "n": "Kungourien",
    "s": 283.3,
    "e": 274.4,
    "col": "#F29060",
    "rank": "age",
    "ev": "283,3–274,4 Ma · Période continentale · Reptiles pelycosaures (Dimetrodon) · Flore de Glossopteris"
  },
  {
    "n": "Artinskien",
    "s": 290.1,
    "e": 283.3,
    "col": "#F29868",
    "rank": "age",
    "ev": "290,1–283,3 Ma · Refroidissement Gondwana · Flore de Glossopteris en expansion · Amniotes diversifiés"
  },
  {
    "n": "Sakmarien",
    "s": 293.52,
    "e": 290.1,
    "col": "#F2A070",
    "rank": "age",
    "ev": "293,52–290,1 Ma · Post-glaciaire · Amniotes primitifs diversifiés · Récupération après glaciation"
  },
  {
    "n": "Assélien",
    "s": 298.9,
    "e": 293.52,
    "col": "#F2A878",
    "rank": "age",
    "ev": "298,9–293,52 Ma · Base Permien · Fusulinidés · Reptiles pélycosaures · Pangée presque assemblée"
  },
  {
    "n": "Carbonifère",
    "s": 358.86,
    "e": 298.9,
    "col": "#67A5A2",
    "rank": "period",
    "ev": "359–299 Ma · Forêts lycopsides (charbon) · Premiers reptiles · Pangée en formation · Glaciation gondwanienne",
    "fossil": "Forêts à lycopsides géants (Lepidodendron) ; premiers reptiles amniotes ; requins",
    "orogen": "Orogène varisque/hercynien (Europe-Amérique) au paroxysme",
    "climat": "Refroidissement progressif ; glaciation gondwanienne ; CO₂ bas (photosynthèse intense)",
    "geomorph": "Bassins houillers ; deltas côtiers de Laurussia ; marécages à charbon"
  },
  {
    "n": "Pennsylvanien",
    "s": 323.4,
    "e": 298.9,
    "col": "#78B0AC",
    "rank": "epoch",
    "ev": "323,4–298,9 Ma · Forêts carbonifères géantes (Lepidodendron) · Premiers reptiles (amniotes) · Glaciation gondwanienne"
  },
  {
    "n": "Gzhélien",
    "s": 303.7,
    "e": 298.9,
    "col": "#88BBB6",
    "rank": "age",
    "ev": "303,7–298,9 Ma · Maximum glaciation gondwanienne · Diversification pelycosaures"
  },
  {
    "n": "Kasimovien",
    "s": 307,
    "e": 303.7,
    "col": "#92C0BB",
    "rank": "age",
    "ev": "307–303,7 Ma · Refroidissement intense · Forêts en retrait · Reptiles amniotes répandus"
  },
  {
    "n": "Moscovien",
    "s": 315.2,
    "e": 307,
    "col": "#9CC5C0",
    "rank": "age",
    "ev": "315,2–307 Ma · Fusulinidés abondants · Grands marécages à Lepidodendron · Arthropleura (mille-pattes géant)"
  },
  {
    "n": "Bashkirien",
    "s": 323.4,
    "e": 315.2,
    "col": "#A6CAC5",
    "rank": "age",
    "ev": "323,4–315,2 Ma · Début glaciations gondwaniennes · Premiers arthropodes volants (Meganeura, 33 cm env.)"
  },
  {
    "n": "Mississippien",
    "s": 358.86,
    "e": 323.4,
    "col": "#80B0AE",
    "rank": "epoch",
    "ev": "358,86–323,4 Ma · Mers épicontinentales calcaires · Crinoïdes très abondants · Requins diversifiés"
  },
  {
    "n": "Serpukhovien",
    "s": 330.3,
    "e": 323.4,
    "col": "#B0D0CE",
    "rank": "age",
    "ev": "330,3–323,4 Ma · Début glaciation · Diversification fusulinidés · Refroidissement progressif"
  },
  {
    "n": "Viséen",
    "s": 346.7,
    "e": 330.3,
    "col": "#BAD5D3",
    "rank": "age",
    "ev": "346,7–330,3 Ma · Mers épicontinentales · Crinoïdes · Requins cténacanthe · Anthracosuridés"
  },
  {
    "n": "Tournaisien",
    "s": 358.86,
    "e": 346.7,
    "col": "#C4DAD8",
    "rank": "age",
    "ev": "358,86–346,7 Ma · Après extinction Frasnien-Famennien · Premières fougères arborescentes · Récupération"
  },
  {
    "n": "Dévonien",
    "s": 419.62,
    "e": 358.86,
    "col": "#CB8C37",
    "rank": "period",
    "ev": "420–359 Ma · Âge des poissons · Premières forêts · Tétrapodes · Extinction Frasnien-Famennien (−75%)",
    "fossil": "Poissons osseux ; premiers tétrapodes (Tiktaalik) ; forêts premières (Archaeopteris) ; ammonites",
    "orogen": "Orogène calédonien en fin d'activité ; collision Laurentia-Baltica-Avalonia",
    "climat": "Chaud ; début refroidissement tardif (extinction Dévonien −75%) ; CO₂ élevé puis bas",
    "geomorph": "Formation du Vieux Grès Rouge (ORS) ; rifts naissants ; récifs à stromatopores"
  },
  {
    "n": "Dév. supérieur",
    "s": 382.31,
    "e": 358.86,
    "col": "#D5963F",
    "rank": "epoch",
    "ev": "382,31–358,86 Ma · Tétrapodes (Tiktaalik 375 Ma, Acanthostega 365 Ma) · Extinction F-F (−75% espèces)"
  },
  {
    "n": "Famennien",
    "s": 372.15,
    "e": 358.86,
    "col": "#DFA048",
    "rank": "age",
    "ev": "372,15–358,86 Ma · Post-extinction F-F · Premiers amniotes? · Plantes à graines (gymnospermes)"
  },
  {
    "n": "Frasnien",
    "s": 382.31,
    "e": 372.15,
    "col": "#E9A850",
    "rank": "age",
    "ev": "382,31–372,15 Ma · Extinction F-F (2 pulses) · −75% espèces · Disparition récifs stromatoporidés"
  },
  {
    "n": "Dév. moyen",
    "s": 393.47,
    "e": 382.31,
    "col": "#CB8C37",
    "rank": "epoch",
    "ev": "393,47–382,31 Ma · Premières forêts (Archaeopteris, 380 Ma) · Tétrapodes primitifs · Poissons lobe-finned"
  },
  {
    "n": "Givétien",
    "s": 387.95,
    "e": 382.31,
    "col": "#D59040",
    "rank": "age",
    "ev": "387,95–382,31 Ma · Premières forêts · Poissons lobe-finned (Eusthenopteron) · Récifs coralliens"
  },
  {
    "n": "Éifélien",
    "s": 393.47,
    "e": 387.95,
    "col": "#DF9848",
    "rank": "age",
    "ev": "393,47–387,95 Ma · Coraux rugosas · Expansion plantes terrestres · Premiers tétrapodes potentiels"
  },
  {
    "n": "Dév. inférieur",
    "s": 419.62,
    "e": 393.47,
    "col": "#C58030",
    "rank": "epoch",
    "ev": "419,62–393,47 Ma · Premières plantes vasculaires arborescentes · Premiers insectes · Poissons placodermes"
  },
  {
    "n": "Emséen",
    "s": 410.62,
    "e": 393.47,
    "col": "#C98838",
    "rank": "age",
    "ev": "410,62–393,47 Ma · Premières plantes arborescentes · Poissons crossoptérygiens · Placodermes diversifiés"
  },
  {
    "n": "Praguien",
    "s": 413.02,
    "e": 410.62,
    "col": "#CE9040",
    "rank": "age",
    "ev": "413,02–410,62 Ma · Expansion plantes vasculaires · Poissons placodermes · Premières forêts basses"
  },
  {
    "n": "Lochkovien",
    "s": 419.62,
    "e": 413.02,
    "col": "#D39848",
    "rank": "age",
    "ev": "419,62–413,02 Ma · Base Dévonien · Premiers insectes primitifs · Expansion plantes terrestres"
  },
  {
    "n": "Silurien",
    "s": 443.1,
    "e": 419.62,
    "col": "#B3E1B6",
    "rank": "period",
    "ev": "443–420 Ma · Récupération post O-S · Premières plantes vasculaires (Cooksonia) · Récifs de tabulates et rugosas",
    "fossil": "Graptolites abondants ; premiers poissons à mâchoires ; plantes vasculaires terrestres (Cooksonia)",
    "orogen": "Fermeture océan Iapetus ; orogène calédonien",
    "climat": "Réchauffement après glaciation ordovicienne ; stable et chaud",
    "geomorph": "Transgression marine étendue ; récifs à coraux rugueux et tabulés"
  },
  {
    "n": "Pridolien",
    "s": 422.7,
    "e": 419.62,
    "col": "#BDE8C0",
    "rank": "epoch",
    "ev": "422,7–419,62 Ma · Premières plantes terrestres vasculaires vraies (Cooksonia) · Euryptérides (scorpions de mer)"
  },
  {
    "n": "Ludlow",
    "s": 426.7,
    "e": 422.7,
    "col": "#D5F3DC",
    "rank": "epoch",
    "ev": "426,7–422,7 Ma · Silurien supérieur · Étages Gorstien et Ludfordien",
    "fossil": "",
    "orogen": "",
    "climat": "",
    "geomorph": ""
  },
  {
    "n": "Ludfordien",
    "s": 425,
    "e": 422.7,
    "col": "#C7EFC8",
    "rank": "age",
    "ev": "425–422,7 Ma · Euryptérides abondants · Récifs stromatoporidés étendus · Poissons agnathes"
  },
  {
    "n": "Gorstien",
    "s": 426.7,
    "e": 425,
    "col": "#D1F6D0",
    "rank": "age",
    "ev": "426,7–425 Ma · Poissons agnathes diversifiés (Thélodontes) · Euryptérides géants · Récifs tabulates"
  },
  {
    "n": "Wenlockien",
    "s": 432.9,
    "e": 426.7,
    "col": "#D5F3DC",
    "rank": "epoch",
    "ev": "432,9–426,7 Ma · Récifs tabulates, rugosas et stromatoporidés · Premiers poissons à mâchoires (gnathostomes)"
  },
  {
    "n": "Homerian",
    "s": 430.6,
    "e": 426.7,
    "col": "#DFF8E4",
    "rank": "age",
    "ev": "430,6–426,7 Ma · Hunsruck Slate (Lagerstätten) · Diversification récifale · Brachiopodes pediculate"
  },
  {
    "n": "Sheinwoodien",
    "s": 432.9,
    "e": 430.6,
    "col": "#CCECD8",
    "rank": "age",
    "ev": "432,9–430,6 Ma · Premières Prasinophytes · Expansion récifale · Graptolites monogratus"
  },
  {
    "n": "Llandovery",
    "s": 443.1,
    "e": 432.9,
    "col": "#C3E8C8",
    "rank": "epoch",
    "ev": "443,1–432,9 Ma · Base Silurien · Récupération post O-S · Graptolites planctoniques"
  },
  {
    "n": "Telychien",
    "s": 438.6,
    "e": 432.9,
    "col": "#C3E8C8",
    "rank": "age",
    "ev": "438,6–432,9 Ma · Graptolites diversifiés · Premières plantes à spores · Diversification brachiopodes"
  },
  {
    "n": "Aéronien",
    "s": 440.5,
    "e": 438.6,
    "col": "#CDECD0",
    "rank": "age",
    "ev": "440,5–438,6 Ma · Récupération post extinction O-S · Faunes marines reconstituées · Tabulates"
  },
  {
    "n": "Rhuddanien",
    "s": 443.1,
    "e": 440.5,
    "col": "#D7F0D8",
    "rank": "age",
    "ev": "443,1–440,5 Ma · Base Silurien · Premières faunes de récupération · Graptolites akidographtus"
  },
  {
    "n": "Ordovicien",
    "s": 486.85,
    "e": 443.1,
    "col": "#009270",
    "rank": "period",
    "ev": "487–443 Ma · Grande diversification marine (GOBE) · Graptolites · Extinction O-S (−86% espèces, 443 Ma)",
    "fossil": "Radiation ordovicienne (GOBE) ; trilobites diversifiés ; graptolites ; échinodermes",
    "orogen": "Orogène taconique (Laurentia) ; fermeture partielle Iapetus",
    "climat": "Chaud tropical → glaciation terminale (fin Ord. : −86% espèces)",
    "geomorph": "Plates-formes carbonatées tropicales ; mer de Gondwana"
  },
  {
    "n": "Ord. supérieur",
    "s": 458.2,
    "e": 443.1,
    "col": "#109878",
    "rank": "epoch",
    "ev": "458,2–443,1 Ma · Extinction Hirnantien (−86%) · Glaciation soudaine Gondwana · Fin des faunes de Téthys"
  },
  {
    "n": "Hirnantien",
    "s": 445.2,
    "e": 443.1,
    "col": "#20A080",
    "rank": "age",
    "ev": "445,2–443,1 Ma · Extinction O-S (2e plus grande connue) · Glaciation soudaine · Chute niveau marin -100m"
  },
  {
    "n": "Katien",
    "s": 452.8,
    "e": 445.2,
    "col": "#30A888",
    "rank": "age",
    "ev": "452,8–445,2 Ma · Diversification maximale marines · Trilobites, brachiopodes, graptolites · Récifs de bryozoaires"
  },
  {
    "n": "Sandbian",
    "s": 458.2,
    "e": 452.8,
    "col": "#3AB090",
    "rank": "age",
    "ev": "458,2–452,8 Ma · GOBE · Diversification faunes tropicales · Récifs calcaires étendus · Céphalopodes"
  },
  {
    "n": "Ord. moyen",
    "s": 471.3,
    "e": 458.2,
    "col": "#009878",
    "rank": "epoch",
    "ev": "471,3–458,2 Ma · Grande Biodiversification Ordovicienne (GOBE) · Récifs de bryozoaires · Échinodermes"
  },
  {
    "n": "Darriwilien",
    "s": 469.4,
    "e": 458.2,
    "col": "#30B088",
    "rank": "age",
    "ev": "469,4–458,2 Ma · GOBE · Trilobites, échinodermes, brachiopodes, nautiles diversifiés · Graptolites planctiques"
  },
  {
    "n": "Dapingien",
    "s": 471.3,
    "e": 469.4,
    "col": "#40B890",
    "rank": "age",
    "ev": "471,3–469,4 Ma · Début GOBE · Premières faunes de récifs de bryozoaires · Conodontes abondants"
  },
  {
    "n": "Ord. inférieur",
    "s": 486.85,
    "e": 471.3,
    "col": "#00A070",
    "rank": "epoch",
    "ev": "486,85–471,3 Ma · Base Ordovicien · Conodontes · Graptolites planctoniques · Premières plantes terrestres?"
  },
  {
    "n": "Floien",
    "s": 477.1,
    "e": 471.3,
    "col": "#50C098",
    "rank": "age",
    "ev": "477,1–471,3 Ma · Diversification faunes marines · Trilobites aberrants · Graptolites didymograptus"
  },
  {
    "n": "Trémadocien",
    "s": 486.85,
    "e": 477.1,
    "col": "#60C8A0",
    "rank": "age",
    "ev": "486,85–477,1 Ma · Base Ordovicien · Premiers graptolites · Conodontes · Renouvellement faune cambrienne"
  },
  {
    "n": "Cambrien",
    "s": 538.8,
    "e": 486.85,
    "col": "#7FC64E",
    "rank": "period",
    "ev": "539–487 Ma · Explosion cambrienne · Trilobites, brachiopodes, échinodermes · Burgess Shale · Chengjiang",
    "fossil": "Explosion cambrienne : trilobites, brachiopodes, échinodermes, Burgess Shale",
    "orogen": "Orogène pan-africain en fin d'activité ; séparation Gondwana",
    "climat": "Chaud ; CO₂ élevé (~16× actuel) ; pas de calottes",
    "geomorph": "Transgression marine sur les cratons ; sédimentation carbonatée tropicale"
  },
  {
    "n": "Furongien",
    "s": 497,
    "e": 486.85,
    "col": "#8DD458",
    "rank": "epoch",
    "ev": "497–486,85 Ma · Diversification trilobites · Premiers nautiloides · Conodontes · Extinction terminale cambrienne"
  },
  {
    "n": "Cambrien âge 10",
    "s": 491,
    "e": 486.85,
    "col": "#9ADE60",
    "rank": "age",
    "ev": "491–486,85 Ma · Dernier étage du Cambrien, pas encore nommé",
    "fossil": "",
    "orogen": "",
    "climat": "",
    "geomorph": ""
  },
  {
    "n": "Jiangshanien",
    "s": 494,
    "e": 491,
    "col": "#9ADE60",
    "rank": "age",
    "ev": "494–491 Ma · Diversification brachiopodes · FAD trilobite Agnostotes orientalis (GSSP Duibian, Zhejiang, Chine)"
  },
  {
    "n": "Paibien",
    "s": 497,
    "e": 494,
    "col": "#A2E268",
    "rank": "age",
    "ev": "497–494 Ma · Extinction SPICE · Base du Furongien · FAD trilobite Glyptagnostus reticulatus (GSSP Paibi, Hunan, Chine)"
  },
  {
    "n": "Guzhangien",
    "s": 500.5,
    "e": 497,
    "col": "#AAE670",
    "rank": "age",
    "ev": "500,5–497 Ma · Diversification faune cambrienne tardive · FAD trilobite Lejopyge laevigata (GSSP Wangcun, Hunan, Chine)"
  },
  {
    "n": "Miaolingien",
    "s": 506.5,
    "e": 497,
    "col": "#88CC50",
    "rank": "epoch",
    "ev": "506,5–497 Ma · Burgess Shale (508 Ma) · Anomalocaris · Chengjiang en déclin · SPICE isotopique"
  },
  {
    "n": "Drumien",
    "s": 504.5,
    "e": 500.5,
    "col": "#90D458",
    "rank": "age",
    "ev": "504,5–500,5 Ma · Faune de Burgess Shale · Diversification panarthropodes · Premiers échinodermes vrais"
  },
  {
    "n": "Wuliuien",
    "s": 506.5,
    "e": 504.5,
    "col": "#98D860",
    "rank": "age",
    "ev": "506,5–504,5 Ma · Burgess Shale (508 Ma, Colombie-Brit.) · Opabinia, Anomalocaris, Wiwaxia"
  },
  {
    "n": "Cambrien 2",
    "s": 521,
    "e": 506.5,
    "col": "#7EC048",
    "rank": "epoch",
    "ev": "521–506,5 Ma · Chengjiang (520 Ma, Yunnan) · Premières biomineralizations calcium · Archéocyathes"
  },
  {
    "n": "Cambrien âge 4",
    "s": 514.5,
    "e": 506.5,
    "col": "#86C450",
    "rank": "age",
    "ev": "514,5–506,5 Ma · Trilobites déjà diversifiés · Premiers nautiloides primitifs · Disparition archéocyathes"
  },
  {
    "n": "Cambrien âge 3",
    "s": 521,
    "e": 514.5,
    "col": "#8EC858",
    "rank": "age",
    "ev": "521–514,5 Ma · Chengjiang (520 Ma) : faune à parties molles diverse · Vetulicolia, Myllokunmingia"
  },
  {
    "n": "Terreneuvien",
    "s": 538.8,
    "e": 521,
    "col": "#76B840",
    "rank": "epoch",
    "ev": "538,8–521 Ma · Premières faunes à squelettes · Anabarites, Cloudina · Archéocyathes primitifs"
  },
  {
    "n": "Cambrien âge 2",
    "s": 529,
    "e": 521,
    "col": "#7EC048",
    "rank": "age",
    "ev": "529–521 Ma · Premières biomineralizations multiples · Archéocyathes · Tommotien (Sibérie)"
  },
  {
    "n": "Fortunien",
    "s": 538.8,
    "e": 529,
    "col": "#86C450",
    "rank": "age",
    "ev": "538,8–529 Ma · Base Cambrien (GSSP Fortune Head, Terre-Neuve) · Treptichnus pedum · Premières traces complexes"
  },
  {
    "n": "Protérozoïque",
    "s": 2500,
    "e": 538.8,
    "col": "#F04028",
    "rank": "eon",
    "ev": "Grande Oxydation (2,4 Ga) · Snowball Earth (720–635 Ma) · Faune d'Édiacara · Premiers eucaryotes · Cratons formés"
  },
  {
    "n": "Néoprotérozoïque",
    "s": 1000,
    "e": 538.8,
    "col": "#F04028",
    "rank": "era",
    "ev": "1000–539 Ma · Snowball Earth × 2 (Sturtien 717 Ma, Marinoen 635 Ma) · Faune d'Édiacara · Excursion SHURAM",
    "fossil": "Faune d'Édiacara ; premiers métazoaires complexes",
    "orogen": "Pan-africain ; assemblage Gondwana ; dislocation Rodinia",
    "climat": "Snowball Earth (635-717 Ma) → sortie catastrophique",
    "geomorph": "Tillites et cap carbonates caractéristiques"
  },
  {
    "n": "Édiacarien",
    "s": 635,
    "e": 538.8,
    "col": "#FE2020",
    "rank": "period",
    "ev": "635–538,8 Ma · Faune d'Édiacara (Dickinsonia, Charnia) · Excursion SHURAM (−12‰ δ¹³C) · Premiers bilatéraux",
    "fossil": "Faune d'Édiacara (Dickinsonia, Charnia) : premiers métazoaires complexes mous",
    "orogen": "Fin orogène pan-africain ; assemblage Gondwana",
    "climat": "Sortie du Snowball Earth (635 Ma) → cap carbonates → réchauffement",
    "geomorph": "Cap carbonates post-glaciaires ; transgression marine globale"
  },
  {
    "n": "Cryogénien",
    "s": 720,
    "e": 635,
    "col": "#E22020",
    "rank": "period",
    "ev": "720–635 Ma · Snowball Earth (Sturtien 717 Ma, Marinoen 635 Ma) · BIF repris · Premiers métazoaires",
    "fossil": "Algues, bactéries ; rares acritarches",
    "orogen": "Dislocation du supercontinent Rodinia (≈750 Ma)",
    "climat": "Snowball Earth : deux glaciations globales (Sturtien 717 Ma ; Marinoen 635 Ma)",
    "geomorph": "Tillites équatoriales ; calottes de glace à basse latitude"
  },
  {
    "n": "Tonien",
    "s": 1000,
    "e": 720,
    "col": "#C82020",
    "rank": "period",
    "ev": "1000–720 Ma · Début rifting de Rodinia · Premiers eucaryotes multicellulaires · Algues rouges",
    "fossil": "Acritarches ; algues pluricellulaires",
    "orogen": "Assemblage du supercontinent Rodinia (~1,1 Ga)",
    "climat": "Stable ; refroidissement progressif vers la crise du Cryogénien",
    "geomorph": "Continents fusionnés (Rodinia) ; stabilité cratonique"
  },
  {
    "n": "Mésoprotérozoïque",
    "s": 1600,
    "e": 1000,
    "col": "#C82828",
    "rank": "era",
    "ev": "1600–1000 Ma · Rodinia assemblée · Eucaryotes unicellulaires · Bangiomorpha (1,05 Ga, algue rouge) · \"Boring Billion\"",
    "fossil": "Algues rouges (≈1,2 Ga) ; stromatolites ; acritarches",
    "orogen": "Assemblage Rodinia (Grenvillien, ≈1,1 Ga) ; Columbia en dislocation",
    "climat": "Relativement stable ; 'l'ennuyeux milliard' (Boring Billion)",
    "geomorph": "Continents stables ; cratons matures ; bassins intracratoniques"
  },
  {
    "n": "Sténien",
    "s": 1200,
    "e": 1000,
    "col": "#C83030",
    "rank": "period",
    "ev": "1200–1000 Ma · Assemblage final Rodinia · Premiers pluricellulaires (Bangiomorpha 1,05 Ga)"
  },
  {
    "n": "Ectasien",
    "s": 1400,
    "e": 1200,
    "col": "#CE3838",
    "rank": "period",
    "ev": "1400–1200 Ma · \"Boring Billion\" · Algues rouges et vertes · Peu de changements évolutifs majeurs"
  },
  {
    "n": "Calymmien",
    "s": 1600,
    "e": 1400,
    "col": "#D44040",
    "rank": "period",
    "ev": "1600–1400 Ma · Début Mésoprotérozoïque · Algues vertes · Cratons stables · Ceintures orogéniques"
  },
  {
    "n": "Paléoprotérozoïque",
    "s": 2500,
    "e": 1600,
    "col": "#DA4848",
    "rank": "era",
    "ev": "2500–1600 Ma · Grande Oxydation Event (GOE, 2,4 Ga) · BIF massifs · Premiers eucaryotes vrais (1,8 Ga)",
    "fossil": "Stromatolites ; premières cellules eucaryotes (≈2,1 Ga)",
    "orogen": "Supercontinent Columbia/Nuna assemblé (2,0-1,8 Ga)",
    "climat": "Grande Oxygénation (GOE, 2,4 Ga) → Snowball Huronien (2,4-2,1 Ga)",
    "geomorph": "Formation de la ceinture de fer rubanée (BIF) ; dépôts glaciaires tropicaux"
  },
  {
    "n": "Statérien",
    "s": 1800,
    "e": 1600,
    "col": "#E05050",
    "rank": "period",
    "ev": "1800–1600 Ma · Premiers eucaryotes unicellulaires confirmés · Continents anciens stables · Columbia"
  },
  {
    "n": "Orosirien",
    "s": 2050,
    "e": 1800,
    "col": "#E05858",
    "rank": "period",
    "ev": "2050–1800 Ma · Ceintures orogéniques majeures (Trans-Hudson, Penokean) · Impact Vredefort (2,02 Ga)"
  },
  {
    "n": "Rhyacien",
    "s": 2300,
    "e": 2050,
    "col": "#E86060",
    "rank": "period",
    "ev": "2300–2050 Ma · Oxygénation atmosphérique continue · BIF en fin de dépôt · Huronien (2,4 Ga)"
  },
  {
    "n": "Sidérien",
    "s": 2500,
    "e": 2300,
    "col": "#EE6868",
    "rank": "period",
    "ev": "2500–2300 Ma · Grande Oxydation Event (GOE, 2,45-2,32 Ga) · BIF massifs · Atmosphère oxydante"
  },
  {
    "n": "Archéen",
    "s": 4031,
    "e": 2500,
    "col": "#C17D3C",
    "rank": "eon",
    "ev": "4031–2500 Ma · Premiers crâtons stables · Gneiss d'Acasta (4,03 Ga) · Cyanobactéries · Komatiites · BIF"
  },
  {
    "n": "Néoarchéen",
    "s": 2800,
    "e": 2500,
    "col": "#D49644",
    "rank": "era",
    "ev": "2800–2500 Ma · Formation grands crâtons (Kaapvaal, Pilbara consolidés) · Premières ceintures orogéniques majeures"
  },
  {
    "n": "Mésoarchéen",
    "s": 3200,
    "e": 2800,
    "col": "#D09042",
    "rank": "era",
    "ev": "3200–2800 Ma · Cratons stables · Cyanobactéries primitives · BIF précurseurs · Stromatolites"
  },
  {
    "n": "Paléoarchéen",
    "s": 3600,
    "e": 3200,
    "col": "#CC8A40",
    "rank": "era",
    "ev": "3600–3200 Ma · Premiers stromatolites (Pilbara 3,48 Ga, Kaapvaal 3,42 Ga) · Ceintures vertes"
  },
  {
    "n": "Éoarchéen",
    "s": 4031,
    "e": 3600,
    "col": "#C8843E",
    "rank": "era",
    "ev": "4031–3600 Ma · Premières croûtes continentales préservées · Gneiss d'Isua (3,8 Ga) · Vie possible (C biogénique)"
  },
  {
    "n": "Hadéen",
    "s": 4567,
    "e": 4031,
    "col": "#8B5A2B",
    "rank": "eon",
    "ev": "4567–4031 Ma · Formation Terre et Lune (impact géant, 4,51 Ga) · Océan de magma · Zircon Jack Hills (4,4 Ga) = plus vieux minéral terrestre connu"
  }
];
