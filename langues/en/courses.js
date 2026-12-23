window.COURSES_EN = [
  {
    "id": "terre-couches",
    "icon": "🌍",
    "color": "#2c6e8a",
    "title": "Earth in Layers",
    "desc": "Internal structure, plate tectonics, earthquakes and volcanism",
    "modules": [
      {
        "level": "Beginner",
        "icon": "🟢",
        "sections": [
          {
            "title": "The Structure of the Earth",
            "content": "The Earth is made up of concentric layers, like an onion. Starting from the center: the <strong>inner core</strong> (solid, iron-nickel, ~1,200 km), the <strong>outer core</strong> (liquid, source of the magnetic field), the <strong>mantle</strong> (solid rock that flows very slowly over millions of years), and the <strong>crust</strong> (the thin layer we live on, 7–70 km thick).",
            "svg": "<svg viewBox=\"0 0 300 300\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\">\n<circle cx=\"150\" cy=\"150\" r=\"140\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1.5\"/>\n<circle cx=\"150\" cy=\"150\" r=\"110\" fill=\"#c0945a\"/>\n<circle cx=\"150\" cy=\"150\" r=\"70\" fill=\"#e05a1a\"/>\n<circle cx=\"150\" cy=\"150\" r=\"38\" fill=\"#f0a050\"/>\n<circle cx=\"150\" cy=\"150\" r=\"20\" fill=\"#f8d080\"/>\n<line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"290\" stroke=\"white\" stroke-width=\"0.8\" opacity=\"0.4\"/>\n<line x1=\"10\" y1=\"150\" x2=\"290\" y2=\"150\" stroke=\"white\" stroke-width=\"0.8\" opacity=\"0.4\"/>\n<text x=\"155\" y=\"40\" fill=\"white\" font-size=\"9\" font-family=\"sans-serif\">Crust (7–70 km)</text>\n<text x=\"155\" y=\"90\" fill=\"white\" font-size=\"9\" font-family=\"sans-serif\">Mantle</text>\n<text x=\"155\" y=\"135\" fill=\"white\" font-size=\"9\" font-family=\"sans-serif\">Outer core</text>\n<text x=\"135\" y=\"155\" fill=\"white\" font-size=\"8\" font-family=\"sans-serif\" text-anchor=\"middle\">Inner core</text>\n</svg>",
            "quiz": [
              {
                "q": "Which layer of the Earth is liquid?",
                "opts": [
                  "The crust",
                  "The upper mantle",
                  "The outer core",
                  "The inner core"
                ],
                "c": 2,
                "e": "The outer core (2,900–5,100 km) is liquid — the movements of molten metal generate the Earth's magnetic field."
              },
              {
                "q": "The thickness of oceanic crust is approximately:",
                "opts": [
                  "100 km",
                  "40 km",
                  "7 km",
                  "400 km"
                ],
                "c": 2,
                "e": "Oceanic crust (basalt) is 7–10 km thick. Continental crust (granite) is thicker: 30–70 km."
              },
              {
                "q": "What fraction of the Earth's volume does the mantle represent?",
                "opts": [
                  "15%",
                  "45%",
                  "84%",
                  "60%"
                ],
                "c": 2,
                "e": "The mantle (from 7 km to 2,900 km depth) represents about 84% of the Earth's total volume."
              }
            ]
          },
          {
            "title": "Tectonic Plates",
            "content": "The lithosphere (crust + rigid upper mantle) is divided into <strong>12 major plates</strong> that move 1 to 20 cm per year over the ductile asthenosphere. These movements explain earthquakes, volcanoes, mountain building, and continental drift. There are 3 types of boundaries: <strong>divergent</strong> (plates move apart, oceanic ridges), <strong>convergent</strong> (one plate sinks beneath another, subduction), and <strong>transform</strong> (lateral sliding, faults).",
            "svg": "<svg viewBox=\"0 0 320 180\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\">\n<rect width=\"320\" height=\"180\" fill=\"#e8f4f8\" rx=\"8\"/>\n<rect x=\"10\" y=\"70\" width=\"120\" height=\"40\" fill=\"#b87020\" rx=\"4\" opacity=\"0.8\"/>\n<rect x=\"190\" y=\"70\" width=\"120\" height=\"40\" fill=\"#5c3d1e\" rx=\"4\" opacity=\"0.8\"/>\n<text x=\"70\" y=\"94\" fill=\"white\" font-size=\"11\" text-anchor=\"middle\" font-family=\"sans-serif\">Plate A</text>\n<text x=\"250\" y=\"94\" fill=\"white\" font-size=\"11\" text-anchor=\"middle\" font-family=\"sans-serif\">Plate B</text>\n<path d=\"M130 90 L155 90\" stroke=\"#c0392b\" stroke-width=\"2\" marker-end=\"url(#arr)\"/>\n<path d=\"M190 90 L165 90\" stroke=\"#c0392b\" stroke-width=\"2\" marker-end=\"url(#arr2)\"/>\n<text x=\"160\" y=\"140\" fill=\"#2c6e8a\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">Ridge (divergence)</text>\n<defs>\n<marker id=\"arr\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"3\" orient=\"auto\">\n<path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#c0392b\"/>\n</marker>\n<marker id=\"arr2\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"3\" orient=\"auto\">\n<path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#c0392b\"/>\n</marker>\n</defs>\n<path d=\"M130 155 Q160 125 190 155\" stroke=\"#b87020\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"4,3\"/>\n<text x=\"160\" y=\"172\" fill=\"#b87020\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Ductile asthenosphere</text>\n</svg>",
            "quiz": [
              {
                "q": "How many major tectonic plates are there?",
                "opts": [
                  "3",
                  "7",
                  "12",
                  "25"
                ],
                "c": 2,
                "e": "There are about 12 major plates (Pacific, Eurasian, African, North American, South American, Antarctic, Australian, Nazca, Caribbean, Philippine, Arabian, Cocos) and several microplates."
              },
              {
                "q": "What happens at a convergent boundary?",
                "opts": [
                  "The plates move apart",
                  "One plate sinks beneath the other (subduction)",
                  "The plates slide laterally past each other",
                  "Nothing — plate boundaries are fixed"
                ],
                "c": 1,
                "e": "At a subduction zone, the (denser) oceanic plate sinks beneath the continental plate, generating volcanoes and earthquakes."
              },
              {
                "q": "At what speed does continental drift occur?",
                "opts": [
                  "1 m/day",
                  "1 cm–20 cm per year",
                  "1 km per year",
                  "10 m per century"
                ],
                "c": 1,
                "e": "Plates move at 1 to 20 cm/year — comparable to the growth rate of your fingernails. Over 50 Ma, the Atlantic has widened by ~1,000 km."
              }
            ]
          },
          {
            "title": "Earthquakes: measuring and locating tremors",
            "content": "An earthquake suddenly releases the energy built up by friction between two rock blocks along a <strong>fault</strong>. The starting point of the rupture, at depth, is the <strong>hypocenter</strong> (or focus); its vertical projection at the surface is the <strong>epicenter</strong>. Seismographs record two main families of waves: <strong>P waves</strong> (compression, the fastest, travel through solids and liquids) and <strong>S waves</strong> (shear, slower, blocked by liquids). <strong>Magnitude</strong> measures the energy released at the source; <strong>intensity</strong> describes the damage felt at a given location — two complementary but distinct scales.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#f2ece0\"/>\n<line x1=\"10\" y1=\"55\" x2=\"290\" y2=\"55\" stroke=\"#5c3d1e\" stroke-width=\"2\"/>\n<text x=\"14\" y=\"46\" fill=\"#5c3d1e\" font-size=\"9\" font-family=\"sans-serif\">Surface</text>\n<circle cx=\"150\" cy=\"55\" r=\"5\" fill=\"#8b1a1a\"/>\n<text x=\"158\" y=\"50\" fill=\"#8b1a1a\" font-size=\"9\" font-family=\"sans-serif\" font-weight=\"bold\">Epicenter</text>\n<line x1=\"95\" y1=\"65\" x2=\"185\" y2=\"150\" stroke=\"#8b4513\" stroke-width=\"3\"/>\n<text x=\"55\" y=\"160\" fill=\"#5c3d1e\" font-size=\"8\" font-family=\"sans-serif\">Fault</text>\n<circle cx=\"168\" cy=\"128\" r=\"6\" fill=\"#2c6e8a\"/>\n<text x=\"178\" y=\"132\" fill=\"#2c6e8a\" font-size=\"9\" font-family=\"sans-serif\" font-weight=\"bold\">Hypocenter</text>\n<line x1=\"150\" y1=\"55\" x2=\"168\" y2=\"128\" stroke=\"#b8933a\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/>\n<path d=\"M168,128 Q159,105 150,90 Q141,75 150,55\" fill=\"none\" stroke=\"#d4ab52\" stroke-width=\"1.5\"/>\n<text x=\"100\" y=\"90\" fill=\"#8b6914\" font-size=\"8\" font-family=\"sans-serif\">P and S waves</text>\n</svg>",
            "quiz": [
              {
                "q": "What is the difference between an earthquake's hypocenter and epicenter?",
                "opts": [
                  "The hypocenter is at depth, the epicenter is its surface projection",
                  "The epicenter is at depth, the hypocenter is at the surface",
                  "They are two names for the same point",
                  "The hypocenter measures magnitude, the epicenter measures intensity"
                ],
                "c": 0,
                "e": "The hypocenter (or focus) is the point of rupture at depth along the fault; the epicenter is the point on Earth's surface directly above the hypocenter."
              },
              {
                "q": "Which seismic wave cannot travel through the liquid outer core?",
                "opts": [
                  "The P wave",
                  "The S wave",
                  "Both P and S waves",
                  "Neither — both travel through it"
                ],
                "c": 1,
                "e": "S waves (shear waves) cannot travel through liquids, unlike P waves (compression waves) — this was key evidence that the outer core is liquid."
              },
              {
                "q": "What does an earthquake's magnitude measure, as opposed to its intensity?",
                "opts": [
                  "The energy released at the source, while intensity describes locally felt damage",
                  "The locally felt damage, while intensity measures the energy at the source",
                  "The same thing — they are synonyms",
                  "Only the depth of the focus"
                ],
                "c": 0,
                "e": "Magnitude is a single value per earthquake tied to the released energy, while intensity varies by location and generally decreases with distance from the epicenter."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermediate",
        "icon": "🟡",
        "sections": [
          {
            "title": "Earthquakes: From Fault to Seismogram",
            "content": "An earthquake originates in the <strong>brittle lithosphere</strong> when tectonic stress exceeds rock strength. The rupture releases elastic energy as <strong>seismic waves</strong>. The <strong>focus</strong> (hypocenter) is the point of rupture at depth; the <strong>epicenter</strong> is the point on the surface directly above it. <strong>P</strong> waves (primary, compressional) arrive first; <strong>S</strong> waves (secondary, shear) follow. Magnitude (Mw) measures the energy released — each unit represents ~30× more energy.",
            "svg": "<svg viewBox=\"0 0 320 200\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\">\n<rect width=\"320\" height=\"200\" fill=\"#f5f0e8\" rx=\"8\"/>\n<path d=\"M0 140 Q80 120 160 140 Q240 160 320 140\" stroke=\"#b87020\" stroke-width=\"2\" fill=\"none\"/>\n<ellipse cx=\"160\" cy=\"140\" rx=\"12\" ry=\"8\" fill=\"#c0392b\" opacity=\"0.8\"/>\n<text x=\"160\" y=\"134\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Epi</text>\n<ellipse cx=\"160\" cy=\"170\" rx=\"8\" ry=\"8\" fill=\"#8b1a1a\"/>\n<text x=\"160\" y=\"173\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Focus</text>\n<line x1=\"160\" y1=\"148\" x2=\"160\" y2=\"162\" stroke=\"#8b1a1a\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n<path d=\"M20 50 Q30 30 40 50 Q50 70 60 50 Q70 30 80 50 Q90 70 100 60\" stroke=\"#2c6e8a\" stroke-width=\"1.5\" fill=\"none\"/>\n<text x=\"12\" y=\"45\" fill=\"#2c6e8a\" font-size=\"8\" font-family=\"sans-serif\">P</text>\n<path d=\"M20 95 Q35 60 50 95 Q65 130 80 95 Q95 60 110 95\" stroke=\"#4a7c59\" stroke-width=\"1.5\" fill=\"none\"/>\n<text x=\"12\" y=\"95\" fill=\"#4a7c59\" font-size=\"8\" font-family=\"sans-serif\">S</text>\n<text x=\"160\" y=\"20\" fill=\"#5c3d1e\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Simplified seismogram</text>\n</svg>",
            "quiz": [
              {
                "q": "Which seismic wave arrives first at the recording station?",
                "opts": [
                  "The S wave",
                  "The surface wave",
                  "The P wave",
                  "The Love wave"
                ],
                "c": 2,
                "e": "The P wave (primary, compressional) travels at ~6–8 km/s in the crust. The S wave (secondary) arrives later because it is slower (~3.5–4.5 km/s)."
              },
              {
                "q": "When Mw magnitude increases by one unit, the energy released is multiplied by:",
                "opts": [
                  "2",
                  "10",
                  "30",
                  "100"
                ],
                "c": 2,
                "e": "Each additional magnitude unit corresponds to ~31.6× more energy. An M7 releases ~1,000× more energy than an M5."
              },
              {
                "q": "What is the focal depth of an earthquake?",
                "opts": [
                  "The height of the destroyed buildings",
                  "The distance to the nearest station",
                  "The depth of the focus below the surface",
                  "The intensity at the epicenter"
                ],
                "c": 2,
                "e": "Focal depth (10–700 km) affects the damage caused: a shallow earthquake (<30 km) is more destructive than a deep one of the same magnitude."
              }
            ]
          },
          {
            "title": "Divergent boundaries: mid-ocean ridges and continental rifting",
            "content": "At <strong>divergent boundaries</strong>, two plates pull apart and the mantle rises to fill the gap, partially melting by decompression. On the ocean floor, this process forms the <strong>mid-ocean ridges</strong>, an underwater mountain chain over 60,000 km long where new basaltic oceanic crust is born. On a continent, thinning of the lithosphere creates a <strong>continental rift</strong> (such as the East African Rift): the crust stretches and collapses into blocks along normal faults, and if extension continues, an ocean can eventually open — this is how oceans are born, in a cycle that can take tens of millions of years.",
            "quiz": [
              {
                "q": "What happens at a mid-ocean ridge?",
                "opts": [
                  "New basaltic oceanic crust forms as the mantle rises and melts",
                  "Oceanic crust is destroyed by subduction",
                  "Two continents collide",
                  "A hotspot pierces the lithosphere"
                ],
                "c": 0,
                "e": "At ridges, plates diverge, the mantle rises and partially melts by decompression, producing basaltic magma that continuously creates new oceanic crust."
              },
              {
                "q": "The East African Rift is an example of:",
                "opts": [
                  "Oceanic subduction",
                  "Continental rifting",
                  "A transform fault",
                  "An intraplate hotspot"
                ],
                "c": 1,
                "e": "The East African Rift illustrates the thinning and stretching of continental lithosphere, an early stage that can eventually lead to the opening of a new ocean."
              },
              {
                "q": "What type of fault typically bounds the collapsed blocks of a continental rift?",
                "opts": [
                  "Reverse fault",
                  "Normal fault",
                  "Transform (strike-slip) fault",
                  "Thrust fault"
                ],
                "c": 1,
                "e": "Crustal extension in a rift is accommodated by normal faults, which drop blocks (grabens) down relative to areas that remain higher (horsts)."
              }
            ]
          }
        ]
      },
      {
        "level": "Advanced",
        "icon": "🔴",
        "sections": [
          {
            "title": "Mantle Rheology and Dynamics",
            "content": "The mantle is solid on a human timescale but <strong>ductile on a geological timescale</strong>. Its viscosity (~10²⁰–10²¹ Pa·s) allows slow convection (~cm/yr) that drives the plates. <strong>Dynamic topography</strong> results from surface uplift or subsidence caused by mantle density anomalies. <strong>Mantle plumes</strong> rise from the core-mantle boundary (2,900 km) and feed hotspots (Hawaii, Iceland, Réunion). The key parameter is the <strong>potential temperature Tp</strong> (~1,350°C for normal mantle, ~1,500–1,600°C for plumes).",
            "svg": "<svg viewBox=\"0 0 300 220\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"220\" fill=\"#1a1014\" rx=\"8\"/>\n<ellipse cx=\"150\" cy=\"195\" rx=\"80\" ry=\"15\" fill=\"#f0a050\" opacity=\"0.6\"/>\n<path d=\"M150 195 Q140 150 130 100 Q120 60 150 30 Q180 60 170 100 Q160 150 150 195\" fill=\"#e05a1a\" opacity=\"0.7\"/>\n<path d=\"M150 195 Q155 155 148 105 Q142 65 150 30\" stroke=\"#f8d080\" stroke-width=\"2\" fill=\"none\" opacity=\"0.8\"/>\n<text x=\"150\" y=\"25\" fill=\"#f8d080\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Hotspot</text>\n<text x=\"150\" y=\"208\" fill=\"#f0a050\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Core-mantle boundary</text>\n<text x=\"240\" y=\"120\" fill=\"#b87020\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Mantle plume</text>\n<path d=\"M210 118 L175 110\" stroke=\"#b87020\" stroke-width=\"1\" marker-end=\"url(#a3)\"/>\n<defs><marker id=\"a3\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#b87020\"/></marker></defs>\n</svg>",
            "quiz": [
              {
                "q": "The viscosity of the mantle is on the order of:",
                "opts": [
                  "10⁻³ Pa·s (water)",
                  "10⁶ Pa·s (bitumen)",
                  "10²¹ Pa·s",
                  "10³⁵ Pa·s"
                ],
                "c": 2,
                "e": "10²¹ Pa·s — millions of trillions of times more viscous than water. This is what allows the mantle to be solid in the short term but flow over millions of years."
              },
              {
                "q": "Where do mantle plumes originate from?",
                "opts": [
                  "The continental crust",
                  "The upper mantle",
                  "The core-mantle boundary at 2,900 km",
                  "The inner core"
                ],
                "c": 2,
                "e": "Mantle plumes rise from the D'' layer at the core-mantle boundary (CMB, 2,900 km) and ascend over ~100 Ma to feed hotspots."
              },
              {
                "q": "The potential temperature Tp of a mantle plume is:",
                "opts": [
                  "~800°C",
                  "~1,350°C (identical to normal mantle)",
                  "~1,500–1,600°C",
                  "~3,500°C (close to the core)"
                ],
                "c": 2,
                "e": "Tp is the temperature the material would have at the surface without adiabatic cooling. Plumes (~1,500°C) are hotter than normal mantle (~1,350°C) — so they melt more easily."
              }
            ]
          },
          {
            "title": "Major orogenic cycles: from collision to erosion",
            "content": "An <strong>orogeny</strong> (mountain-building event) most often results from the closing of an ocean followed by the collision of two continental masses, as in the Himalayas (India-Asia collision) or the Alps. The crust, too buoyant to subduct, thickens by stacking thrust sheets, folds, and metamorphoses at depth. This crustal shortening raises relief that is then attacked by <strong>erosion</strong>: the full orogenic cycle — collision, thickening, exhumation by erosion, and isostatic rebound — spans tens to about a hundred million years. <strong>Isostatic rebound</strong> illustrates the equilibrium of the lithosphere, which \"floats\" on the asthenosphere: as a range is lightened by erosion, it partially rises again, like an iceberg emerging further when unloaded.",
            "quiz": [
              {
                "q": "Why does continental crust generally not subduct during a collision?",
                "opts": [
                  "It is too dense compared to the mantle",
                  "It is too buoyant (less dense) compared to the underlying mantle",
                  "It is always colder than oceanic crust",
                  "It contains no silica"
                ],
                "c": 1,
                "e": "Continental crust, rich in light elements (silica, aluminum), is less dense than the mantle: it resists subduction and instead thickens by stacking during a collision."
              },
              {
                "q": "What is isostatic rebound in the context of an eroded mountain range?",
                "opts": [
                  "Uplift caused by rising magma",
                  "The partial rise of crust lightened by erosion, in response to isostatic equilibrium",
                  "The collapse of a range under its own weight",
                  "A type of deep earthquake"
                ],
                "c": 1,
                "e": "Because the lithosphere floats in isostatic equilibrium on the asthenosphere, removing mass at the surface through erosion causes a compensating rise of the crust, slowing the complete flattening of the relief."
              },
              {
                "q": "The Himalayas resulted from the collision between:",
                "opts": [
                  "Africa and Europe",
                  "India and Asia",
                  "North America and Eurasia",
                  "Australia and Antarctica"
                ],
                "c": 1,
                "e": "The Himalayas formed through the continental collision between the Indian and Eurasian plates, which began around 50 million years ago and is still active today."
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
    "title": "Rocks and Minerals",
    "desc": "Rock cycle, identification, QAPF and Dunham classification",
    "modules": [
      {
        "level": "Beginner",
        "icon": "🟢",
        "sections": [
          {
            "title": "The 3 Main Rock Families",
            "content": "Every rock belongs to one of these 3 families. <strong>Igneous rocks</strong> form by the cooling of magma — plutonic at depth (granite, gabbro) or volcanic at the surface (basalt, rhyolite). <strong>Sedimentary rocks</strong> result from the accumulation of sediment (sandstone, limestone, clay, coal). <strong>Metamorphic rocks</strong> are older rocks transformed by heat and pressure (schist, gneiss, marble). These families transform into one another: this is the <strong>rock cycle</strong>.",
            "svg": "<svg viewBox=\"0 0 320 220\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\">\n<rect width=\"320\" height=\"220\" fill=\"#f5f0e8\" rx=\"8\"/>\n<rect x=\"110\" y=\"10\" width=\"100\" height=\"36\" rx=\"6\" fill=\"#c0392b\"/>\n<text x=\"160\" y=\"32\" fill=\"white\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">Igneous</text>\n<rect x=\"10\" y=\"165\" width=\"110\" height=\"36\" rx=\"6\" fill=\"#2c6e8a\"/>\n<text x=\"65\" y=\"187\" fill=\"white\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">Sedimentary</text>\n<rect x=\"200\" y=\"165\" width=\"110\" height=\"36\" rx=\"6\" fill=\"#4a7c59\"/>\n<text x=\"255\" y=\"187\" fill=\"white\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">Metamorphic</text>\n<path d=\"M110 46 Q60 80 65 165\" stroke=\"#2c6e8a\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"5,3\" marker-end=\"url(#a4)\"/>\n<path d=\"M210 46 Q260 80 255 165\" stroke=\"#4a7c59\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"5,3\" marker-end=\"url(#a5)\"/>\n<path d=\"M120 165 Q160 120 200 165\" stroke=\"#b87020\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"5,3\" marker-end=\"url(#a6)\"/>\n<text x=\"45\" y=\"115\" fill=\"#2c6e8a\" font-size=\"8\" font-family=\"sans-serif\">erosion</text>\n<text x=\"240\" y=\"115\" fill=\"#4a7c59\" font-size=\"8\" font-family=\"sans-serif\">pressure/T°</text>\n<text x=\"150\" y=\"152\" fill=\"#b87020\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">partial melting</text>\n<defs>\n<marker id=\"a4\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#2c6e8a\"/></marker>\n<marker id=\"a5\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#4a7c59\"/></marker>\n<marker id=\"a6\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#b87020\"/></marker>\n</defs>\n</svg>",
            "quiz": [
              {
                "q": "Granite is a rock that is:",
                "opts": [
                  "Marine sedimentary",
                  "High-pressure metamorphic",
                  "Plutonic igneous (slow cooling at depth)",
                  "Surface volcanic"
                ],
                "c": 2,
                "e": "Granite crystallizes slowly at depth (over millions of years) — its large, visible crystals distinguish it from fine-textured volcanic rocks."
              },
              {
                "q": "Where does limestone come from?",
                "opts": [
                  "The cooling of magma",
                  "The accumulation of shells and calcareous tests of marine organisms",
                  "The metamorphism of granites",
                  "The solidification of lava underwater"
                ],
                "c": 1,
                "e": "Limestone (CaCO₃) is a biochemical sedimentary rock formed from the accumulation of skeletons of calcareous organisms (corals, mollusks, foraminifera)."
              },
              {
                "q": "What is the rock cycle?",
                "opts": [
                  "The path water takes through the ground",
                  "The continuous transformation of rocks from one family to another over millions of years",
                  "The classification of rocks into 3 colors",
                  "Bowen's crystallization sequence"
                ],
                "c": 1,
                "e": "The rock cycle is ongoing: a granite can erode into sediment (sandstone), be buried and metamorphosed (gneiss), and then melt to regenerate a magma."
              }
            ]
          },
          {
            "title": "Identifying Minerals: Physical Criteria",
            "content": "A <strong>mineral</strong> is a naturally occurring crystalline solid of defined chemical composition. More than 5,000 are known, but about fifteen dominate the rocks of the crust. Identification relies on physical criteria that can be measured in the field or in the lab. <br><br><strong>Hardness (Mohs scale 1–10):</strong> a fingernail scratches up to 2.5; glass up to 5.5; quartz (7) scratches most common minerals; corundum (9) scratches everything except diamond (10). <strong>Cleavage:</strong> preferred planes of breakage related to crystal structure. Calcite breaks along 3 planes at 75°, mica along 1 perfect plane, hornblende along 2 planes at 120°. <strong>Luster:</strong> metallic (sulfides, metallic oxides), vitreous (quartz, feldspar), pearly (micas), resinous (sulfur), silky (fibrous gypsum). <strong>Streak:</strong> the color of the powder on an unglazed porcelain plate. More reliable than apparent color: hematite has a red-brown streak even when the rock itself is gray.<br><br>The <strong>silicates</strong> (95% of the crust) are classified by their SiO₄ structure: isolated (nesosilicates: olivine, garnet), single chain (inosilicates: pyroxenes), double chain (amphiboles), sheets (phyllosilicates: micas, clays), 3D framework (tectosilicates: feldspars, quartz).",
            "svg": "<svg viewBox=\"0 0 320 210\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\">\n<rect width=\"320\" height=\"210\" fill=\"#f2ece0\"/>\n<text x=\"160\" y=\"16\" fill=\"#1e1a14\" font-size=\"10\" text-anchor=\"middle\" font-family=\"serif\" font-weight=\"bold\">Mohs Scale</text>\n<rect x=\"8\" y=\"22\" width=\"27\" height=\"168\" fill=\"#4a7c59\" rx=\"2\"/><text x=\"21\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">1 Talc</text>\n<rect x=\"39\" y=\"52\" width=\"27\" height=\"138\" fill=\"#5c9e6a\" rx=\"2\"/><text x=\"52\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">2 Gypsum</text>\n<rect x=\"70\" y=\"72\" width=\"27\" height=\"118\" fill=\"#b87020\" rx=\"2\"/><text x=\"83\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">3 Calcite</text>\n<rect x=\"101\" y=\"90\" width=\"27\" height=\"100\" fill=\"#c08030\" rx=\"2\"/><text x=\"114\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">4 Fluorite</text>\n<rect x=\"132\" y=\"104\" width=\"27\" height=\"86\" fill=\"#2c6e8a\" rx=\"2\"/><text x=\"145\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">5 Apatite</text>\n<rect x=\"163\" y=\"115\" width=\"27\" height=\"75\" fill=\"#3a7e9a\" rx=\"2\"/><text x=\"176\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">6 Orthoclase</text>\n<rect x=\"194\" y=\"124\" width=\"27\" height=\"66\" fill=\"#7a5c9e\" rx=\"2\"/><text x=\"207\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">7 Quartz</text>\n<rect x=\"225\" y=\"133\" width=\"27\" height=\"57\" fill=\"#8a6cae\" rx=\"2\"/><text x=\"238\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">8 Topaz</text>\n<rect x=\"256\" y=\"143\" width=\"27\" height=\"47\" fill=\"#c0392b\" rx=\"2\"/><text x=\"269\" y=\"205\" fill=\"#333\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">9 Corundum</text>\n<line x1=\"160\" y1=\"22\" x2=\"160\" y2=\"190\" stroke=\"#b8933a\" stroke-width=\"0.8\" stroke-dasharray=\"3,2\"/>\n<text x=\"163\" y=\"110\" fill=\"#b8933a\" font-size=\"7.5\" font-family=\"sans-serif\">glass = 5.5</text>\n<text x=\"163\" y=\"120\" fill=\"#888\" font-size=\"7\" font-family=\"sans-serif\">nail = 2.5</text>\n</svg>",
            "quiz": [
              {
                "q": "The streak (color of the powder) of hematite is always:",
                "opts": [
                  "Metallic gray",
                  "Black",
                  "Red-brown",
                  "White"
                ],
                "c": 2,
                "e": "Hematite (Fe₂O₃) can appear gray or black in bulk, but its streak on an unglazed porcelain plate is a characteristic red-brown. Streak is more reliable than apparent color for identification."
              },
              {
                "q": "A mineral with perfect cleavage in one direction (sheets) most likely belongs to the:",
                "opts": [
                  "Pyroxenes",
                  "Feldspars",
                  "Phyllosilicates",
                  "Nesosilicates"
                ],
                "c": 2,
                "e": "Phyllosilicates (micas, chlorite, clays) have a sheet structure of SiO₄ tetrahedra that gives them perfect basal cleavage — they easily split into thin flakes."
              },
              {
                "q": "Quartz has a hardness of 7 on the Mohs scale. It is therefore scratched by:",
                "opts": [
                  "Topaz (8) and corundum (9)",
                  "Orthoclase (6)",
                  "Fluorite (4)",
                  "Apatite (5)"
                ],
                "c": 0,
                "e": "A mineral of higher hardness scratches one of lower hardness. Topaz (8) and corundum (9) scratch quartz (7). Conversely, quartz scratches glass (5.5), orthoclase (6), and all minerals with hardness < 7."
              }
            ]
          },
          {
            "title": "The Rock Cycle: From Melting to Sedimentation",
            "content": "No rock is permanent — all of them evolve within the <strong>rock cycle</strong>, a continuous process spanning tens to hundreds of millions of years. <br><br><strong>Magmatism:</strong> Partial melting of the mantle (or the lower crust) generates a magma. This magma can crystallize slowly at depth → <em>plutonic rock</em> with large crystals (granite: quartz + feldspar + mica), or rise rapidly to the surface → <em>volcanic rock</em> with small crystals or a glassy texture (basalt: pyroxene + olivine + plagioclase). <br><br><strong>Weathering and sedimentation:</strong> Rocks exposed at the surface break down through mechanical weathering (freeze-thaw, thermal expansion) and chemical weathering (hydrolysis of feldspars → clays + ions). Particles are transported by rivers, wind, or ice, and deposited in basins (seas, lakes, deltas). <em>Diagenesis</em> consolidates them: compaction + cementation = sedimentary rock. <br><br><strong>Metamorphism:</strong> burial increases P and T → solid-state recrystallization. Each mineral assemblage defines a <em>metamorphic facies</em>: greenschist (200–400°C), amphibolite (500–650°C), granulite (>700°C), blueschist (high P – subduction). Partial melting of metamorphic rocks (anatexis) closes the cycle by regenerating a magma.",
            "svg": "<svg viewBox=\"0 0 300 270\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"270\" fill=\"#f2ece0\"/>\n<rect x=\"95\" y=\"10\" width=\"110\" height=\"30\" rx=\"5\" fill=\"#c0392b\"/>\n<text x=\"150\" y=\"29\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Igneous</text>\n<rect x=\"5\" y=\"200\" width=\"105\" height=\"30\" rx=\"5\" fill=\"#2c6e8a\"/>\n<text x=\"57\" y=\"219\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Sedimentary</text>\n<rect x=\"190\" y=\"200\" width=\"105\" height=\"30\" rx=\"5\" fill=\"#4a7c59\"/>\n<text x=\"242\" y=\"219\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Metamorphic</text>\n<ellipse cx=\"150\" cy=\"255\" rx=\"40\" ry=\"13\" fill=\"#e05a1a\" opacity=\"0.75\"/>\n<text x=\"150\" y=\"259\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Magma</text>\n<path d=\"M145 40 Q80 120 55 200\" stroke=\"#2c6e8a\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#b1)\"/>\n<path d=\"M57 230 Q65 255 112 255\" stroke=\"#e05a1a\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#b2)\"/>\n<path d=\"M188 255 Q210 255 215 215\" stroke=\"#c0392b\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#b3)\"/>\n<path d=\"M242 200 Q258 130 208 40\" stroke=\"#4a7c59\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#b4)\"/>\n<path d=\"M110 200 Q150 200 190 200\" stroke=\"#999\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"4,3\" marker-end=\"url(#b5)\"/>\n<text x=\"28\" y=\"130\" fill=\"#2c6e8a\" font-size=\"7\" font-family=\"sans-serif\">Erosion +</text>\n<text x=\"28\" y=\"139\" fill=\"#2c6e8a\" font-size=\"7\" font-family=\"sans-serif\">transport</text>\n<text x=\"238\" y=\"130\" fill=\"#4a7c59\" font-size=\"7\" font-family=\"sans-serif\">Burial +</text>\n<text x=\"238\" y=\"139\" fill=\"#4a7c59\" font-size=\"7\" font-family=\"sans-serif\">metamorph.</text>\n<text x=\"90\" y=\"252\" fill=\"#e05a1a\" font-size=\"7\" font-family=\"sans-serif\">Melting</text>\n<text x=\"155\" y=\"128\" fill=\"#c0392b\" font-size=\"7\" font-family=\"sans-serif\">Crystalliz.</text>\n<text x=\"118\" y=\"193\" fill=\"#888\" font-size=\"6.5\" font-family=\"sans-serif\">Burial</text>\n<defs>\n<marker id=\"b1\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#2c6e8a\"/></marker>\n<marker id=\"b2\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#e05a1a\"/></marker>\n<marker id=\"b3\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#c0392b\"/></marker>\n<marker id=\"b4\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#4a7c59\"/></marker>\n<marker id=\"b5\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#999\"/></marker>\n</defs>\n</svg>",
            "quiz": [
              {
                "q": "Diagenesis transforms sediment into rock through:",
                "opts": [
                  "Partial melting",
                  "Compaction and cementation",
                  "Metamorphism",
                  "Tectonic deformation"
                ],
                "c": 1,
                "e": "Diagenesis includes compaction (porosity reduction from the weight of overlying layers) and cementation (precipitation of calcite, silica, or clay within the pores). It consolidates loose sediment into sedimentary rock."
              },
              {
                "q": "The blueschist facies (glaucophane) forms under which P-T conditions?",
                "opts": [
                  "High T / low P (magmatic contact)",
                  "Low T / high P (subduction zone)",
                  "High T / high P (deep collision)",
                  "Continental surface"
                ],
                "c": 1,
                "e": "The blueschist facies is the marker of subduction zones: moderate temperatures (300–500°C) but high pressures (10–20 kbar = 35–70 km depth). Glaucophane (a blue amphibole) is the index mineral of this facies."
              },
              {
                "q": "Anatexis corresponds to:",
                "opts": [
                  "The diagenesis of sandstones",
                  "The partial melting of metamorphic rocks",
                  "The solidification of a lava flow",
                  "The chemical weathering of feldspars"
                ],
                "c": 1,
                "e": "Anatexis is the partial melting of a metamorphic rock at high temperature (>650°C), which produces migmatites — mixed rocks with a granitic leucosome (melt) and a dark residual melanosome."
              }
            ]
          },
          {
            "title": "Classifying igneous rocks: texture and composition",
            "content": "An igneous rock is classified using two simple criteria: its <strong>texture</strong> and its <strong>chemical composition</strong>. Texture depends on cooling rate: magma that cools slowly at depth (a <strong>plutonic</strong> rock, like granite) forms large crystals visible to the naked eye; magma that cools quickly at the surface (a <strong>volcanic</strong> rock, like basalt) forms tiny crystals, or even glass. Composition ranges from <strong>felsic</strong> rocks (light-colored, rich in silica and quartz, like granite or rhyolite) to <strong>mafic</strong> rocks (dark, rich in iron and magnesium, like gabbro or basalt), with <strong>intermediate</strong> rocks (diorite, andesite) in between.",
            "quiz": [
              {
                "q": "Why does granite have large crystals visible to the naked eye?",
                "opts": [
                  "It cooled quickly at the surface",
                  "It cooled slowly at depth, giving crystals time to grow",
                  "It contains a lot of volcanic glass",
                  "It formed through metamorphism"
                ],
                "c": 1,
                "e": "Granite is a plutonic rock: its magma cooled slowly at depth, allowing large crystals to form."
              },
              {
                "q": "A mafic rock, such as basalt, is characterized by:",
                "opts": [
                  "Light color and richness in silica",
                  "Dark color and richness in iron and magnesium",
                  "A total absence of crystals",
                  "An exclusively sedimentary origin"
                ],
                "c": 1,
                "e": "Mafic rocks are dark and rich in iron (Fe) and magnesium (Mg) — hence the name, a contraction of 'MAgnesium' and 'Ferric'."
              },
              {
                "q": "Which volcanic equivalent corresponds to gabbro (a mafic plutonic rock)?",
                "opts": [
                  "Granite",
                  "Rhyolite",
                  "Basalt",
                  "Diorite"
                ],
                "c": 2,
                "e": "Basalt is the fine-grained volcanic equivalent of gabbro (coarse-grained, plutonic): same mafic composition, different texture due to cooling rate."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermediate",
        "icon": "🟡",
        "sections": [
          {
            "title": "Identifying a Rock in the Field",
            "content": "In the field, identification relies on <strong>5 criteria</strong> observable without equipment. <strong>Texture</strong>: coarse-grained (visible crystals) → plutonic; microlithic (fine texture) → volcanic; graded → turbidite. <strong>Color</strong>: dark (mafic, Fe-Mg-rich) vs. light (felsic, Si-Al-rich). <strong>Visible minerals</strong>: quartz (vitreous), feldspar (white/pink, brittle), mica (shiny), pyroxene (dull black), olivine (green). <strong>Reaction to HCl</strong>: effervescence = carbonate. <strong>Hardness</strong>: fingernail < 2.5 < glass < 5.5 < steel < 7 (quartz).",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#f5f0e8\" rx=\"8\"/>\n<text x=\"150\" y=\"20\" fill=\"#5c3d1e\" font-size=\"11\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Simplified identification key</text>\n<rect x=\"100\" y=\"35\" width=\"100\" height=\"28\" rx=\"4\" fill=\"#b87020\"/>\n<text x=\"150\" y=\"53\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Visible crystals?</text>\n<rect x=\"10\" y=\"90\" width=\"90\" height=\"25\" rx=\"4\" fill=\"#c0392b\"/>\n<text x=\"55\" y=\"107\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">YES → Plutonic</text>\n<rect x=\"200\" y=\"90\" width=\"90\" height=\"25\" rx=\"4\" fill=\"#2c6e8a\"/>\n<text x=\"245\" y=\"107\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">NO → Volcanic</text>\n<line x1=\"130\" y1=\"63\" x2=\"55\" y2=\"90\" stroke=\"#b87020\" stroke-width=\"1.5\"/>\n<line x1=\"170\" y1=\"63\" x2=\"245\" y2=\"90\" stroke=\"#b87020\" stroke-width=\"1.5\"/>\n<rect x=\"20\" y=\"140\" width=\"80\" height=\"22\" rx=\"3\" fill=\"#8b1a1a\" opacity=\"0.8\"/>\n<text x=\"60\" y=\"155\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Quartz → Granite</text>\n<rect x=\"105\" y=\"140\" width=\"80\" height=\"22\" rx=\"3\" fill=\"#7a5c9e\" opacity=\"0.8\"/>\n<text x=\"145\" y=\"155\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">No quartz → Gabbro</text>\n<rect x=\"200\" y=\"140\" width=\"85\" height=\"22\" rx=\"3\" fill=\"#4a7c59\" opacity=\"0.8\"/>\n<text x=\"242\" y=\"155\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Fine → Basalt/Rhyo</text>\n<line x1=\"30\" y1=\"115\" x2=\"60\" y2=\"140\" stroke=\"#8b1a1a\" stroke-width=\"1\"/>\n<line x1=\"80\" y1=\"115\" x2=\"145\" y2=\"140\" stroke=\"#7a5c9e\" stroke-width=\"1\"/>\n<line x1=\"245\" y1=\"115\" x2=\"242\" y2=\"140\" stroke=\"#4a7c59\" stroke-width=\"1\"/>\n</svg>",
            "quiz": [
              {
                "q": "Which rock reacts with hydrochloric acid?",
                "opts": [
                  "Granite",
                  "Basalt",
                  "Limestone",
                  "Gneiss"
                ],
                "c": 2,
                "e": "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ — effervescence is characteristic of carbonates (limestone, dolomite). Quick and reliable in the field."
              },
              {
                "q": "A mineral that scratches glass has a hardness of:",
                "opts": [
                  "< 2.5 (fingernail)",
                  "< 5.5 (glass)",
                  "> 5.5 (harder than glass)",
                  "Equal to that of iron"
                ],
                "c": 2,
                "e": "The Mohs scale runs from 1 (talc) to 10 (diamond). Glass is ~5.5. A mineral that scratches glass is hard (quartz=7, feldspar=6, pyroxene=6)."
              },
              {
                "q": "Olivine is characterized by:",
                "opts": [
                  "Its white color and pearly luster",
                  "Its green color and lack of cleavage (conchoidal fracture)",
                  "Its black color and silvery sheen",
                  "Its pink color and vitreous luster"
                ],
                "c": 1,
                "e": "Olivine ((Mg,Fe)₂SiO₄) is typically green to yellow-green, with no distinct cleavage. It is abundant in basalts and peridotites (mantle)."
              }
            ]
          },
          {
            "title": "Sedimentary depositional environments: from land to ocean",
            "content": "Sediments accumulate in <strong>depositional environments</strong> recognizable by their own distinct characteristics. In the <strong>continental</strong> realm: rivers deposit coarse sediment organized into channels, lakes deposit fine, often laminated sediment, and deserts deposit well-sorted sand in dunes. In the <strong>transitional</strong> realm: deltas mix river input with marine reworking, and lagoons accumulate fine sediment and sometimes evaporites. In the <strong>marine</strong> realm: the continental shelf receives sand and carbonates, while the slope and deep basin receive fine mud and, episodically, <strong>turbidites</strong> (deposits from turbidity currents). Recognizing a depositional environment means reconstructing an ancient landscape from the rock that remains of it.",
            "quiz": [
              {
                "q": "What type of deposit typically characterizes the deep marine basin during a turbidity current?",
                "opts": [
                  "An aeolian sand dune",
                  "A turbidite",
                  "A lagoonal evaporite",
                  "A glacial till"
                ],
                "c": 1,
                "e": "Turbidites are characteristic deposits of deep marine environments, formed by turbidity currents that carry sediment from the continental slope into the basin."
              },
              {
                "q": "What distinguishes a deltaic depositional environment?",
                "opts": [
                  "A mix of river input and marine reworking at the coast",
                  "A deposit of exclusively aeolian origin",
                  "A deposit that forms only at very great ocean depth",
                  "A total absence of fine sediment"
                ],
                "c": 0,
                "e": "A delta forms where a river meets a sea or lake: river input meets and is reworked by marine processes (waves, tides, currents)."
              },
              {
                "q": "Evaporites preferentially form in which type of environment?",
                "opts": [
                  "A steep mountain torrent",
                  "A lagoon or confined basin with strong evaporation",
                  "A deep continental slope",
                  "An active desert dune"
                ],
                "c": 1,
                "e": "Evaporites (gypsum, halite) precipitate when evaporation greatly exceeds water input, typically in lagoons or confined basins under an arid climate."
              }
            ]
          }
        ]
      },
      {
        "level": "Advanced",
        "icon": "🔴",
        "sections": [
          {
            "title": "QAPF Classification and Thermodynamics",
            "content": "The <strong>QAPF</strong> classification (Streckeisen) classifies plutonic rocks according to the modal proportions of Quartz (Q), Alkali Feldspar (A), Plagioclase (P), and Feldspathoid (F). Bowen's reaction series predicts the order of crystallization: olivine → pyroxene → amphibole → biotite (discontinuous series) and An100 → Ab100 (plagioclases, continuous series). <strong>Oxygen fugacity</strong> fO₂ controls the Fe²⁺/Fe³⁺ ratio and the crystallization of oxides. A basalt's liquidus temperature (~1,200°C) is ~400°C higher than a granite's (~800°C) because basalts have lower SiO₂ contents — the less polymerized silicate network lowers viscosity and the solidus.",
            "svg": "<svg viewBox=\"0 0 280 240\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\">\n<rect width=\"280\" height=\"240\" fill=\"#1e1a14\" rx=\"8\"/>\n<text x=\"140\" y=\"18\" fill=\"#b8933a\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Simplified QAPF diagram</text>\n<polygon points=\"140,30 30,200 250,200\" fill=\"none\" stroke=\"#b8933a\" stroke-width=\"1.5\"/>\n<text x=\"140\" y=\"26\" fill=\"#f5f0e8\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Q</text>\n<text x=\"24\" y=\"210\" fill=\"#f5f0e8\" font-size=\"8\" font-family=\"sans-serif\">A</text>\n<text x=\"248\" y=\"210\" fill=\"#f5f0e8\" font-size=\"8\" font-family=\"sans-serif\">P</text>\n<line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"200\" stroke=\"#b8933a\" stroke-width=\"0.8\" stroke-dasharray=\"3,3\"/>\n<line x1=\"85\" y1=\"115\" x2=\"195\" y2=\"115\" stroke=\"#b8933a\" stroke-width=\"0.8\" stroke-dasharray=\"3,3\"/>\n<rect x=\"108\" y=\"60\" width=\"65\" height=\"20\" fill=\"#8b1a1a\" opacity=\"0.7\" rx=\"3\"/>\n<text x=\"140\" y=\"74\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Granite</text>\n<rect x=\"60\" y=\"150\" width=\"60\" height=\"20\" fill=\"#7a5c9e\" opacity=\"0.7\" rx=\"3\"/>\n<text x=\"90\" y=\"164\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Syenite</text>\n<rect x=\"160\" y=\"150\" width=\"70\" height=\"20\" fill=\"#4a7c59\" opacity=\"0.7\" rx=\"3\"/>\n<text x=\"195\" y=\"164\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Tonalite</text>\n<rect x=\"100\" y=\"118\" width=\"80\" height=\"20\" fill=\"#b87020\" opacity=\"0.7\" rx=\"3\"/>\n<text x=\"140\" y=\"132\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Granodiorite</text>\n</svg>",
            "quiz": [
              {
                "q": "A granite contains >35% modal quartz and A/(A+P) > 0.65. What is it called in the QAPF classification?",
                "opts": [
                  "Granodiorite",
                  "Granite s.s. (sensu stricto)",
                  "Syenogranite",
                  "Monzogranite"
                ],
                "c": 1,
                "e": "In the QAPF diagram, granite s.s. has Q between 20–60% and A/(A+P) > 0.65. When A/(A+P) is between 0.35 and 0.65, it is a monzogranite."
              },
              {
                "q": "Bowen's series predicts that olivine crystallizes first because:",
                "opts": [
                  "It is the most abundant mineral in the magma",
                  "Its melting point (~1,890°C) is the highest of the ferromagnesian silicates",
                  "It is the least dense of the magmatic minerals",
                  "It becomes enriched in silica during crystallization"
                ],
                "c": 1,
                "e": "Bowen's discontinuous series is an order of thermal crystallization — olivine crystallizes above 1,600°C, biotite around 700°C."
              },
              {
                "q": "Why are basalts less viscous than rhyolites?",
                "opts": [
                  "Because they contain more water",
                  "Because their SiO₂ content (~50%) creates a less polymerized silicate network than rhyolites (~75%)",
                  "Because they are simply hotter",
                  "Because they crystallize faster"
                ],
                "c": 1,
                "e": "Viscosity increases exponentially with SiO₂ and decreases with T° and H₂O. η(basalt) ≈ 10¹–10³ Pa·s vs. η(rhyolite) ≈ 10⁸–10¹⁴ Pa·s."
              }
            ]
          },
          {
            "title": "The QAPF classification and magmatic series",
            "content": "The <strong>QAPF diagram</strong> (Quartz, Alkali feldspar, Plagioclase, Feldspathoids) is the IUGS reference tool for classifying and naming a coarse-grained igneous rock from the modal proportions of its light-colored minerals. It distinguishes, for example, a granite (rich in quartz and alkali feldspar) from a syenite (poor in quartz, rich in alkali feldspar) or a diorite (dominated by plagioclase). Beyond classification, <strong>magmatic series</strong> — tholeiitic, calc-alkaline, alkaline — group rock suites linked by a shared parent magma evolving through fractional crystallization or crustal contamination; identifying them, via diagrams such as AFM or TAS, directly informs the geodynamic setting of formation (ridge, volcanic arc, intraplate hotspot).",
            "quiz": [
              {
                "q": "What is the QAPF classification of an igneous rock based on?",
                "opts": [
                  "The modal proportions of quartz, alkali feldspar, plagioclase and feldspathoids",
                  "Iron and magnesium content alone",
                  "The cooling rate of the magma",
                  "The presence or absence of metamorphic minerals"
                ],
                "c": 0,
                "e": "The QAPF diagram classifies coarse-grained rocks from the modal (measured) proportions of four light-mineral families: Quartz, Alkali feldspar, Plagioclase and Feldspathoids."
              },
              {
                "q": "What does membership of a rock suite in the calc-alkaline series indicate?",
                "opts": [
                  "Formation exclusively at a mid-ocean ridge",
                  "A geodynamic setting typical of a volcanic arc associated with subduction",
                  "A strictly sedimentary origin",
                  "An absence of any magmatic evolution"
                ],
                "c": 1,
                "e": "The calc-alkaline series is characteristic of subduction zones (continental or island volcanic arcs), where magma differentiates strongly through fractional crystallization and crustal contamination."
              },
              {
                "q": "Why doesn't the QAPF diagram apply directly to a fine-grained volcanic rock?",
                "opts": [
                  "Because volcanic rocks have no chemical composition",
                  "Because the minerals are often too small to identify and count under the microscope",
                  "Because volcanic rocks never contain quartz",
                  "Because the QAPF diagram only applies to sedimentary rocks"
                ],
                "c": 1,
                "e": "QAPF modal estimation requires distinguishing and counting minerals; for a fine-grained or glassy volcanic rock, a chemical classification such as the TAS diagram is used instead."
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
    "title": "Geological Time",
    "desc": "Time scale, fossils, relative and absolute dating, stratigraphy",
    "modules": [
      {
        "level": "Beginner",
        "icon": "🟢",
        "sections": [
          {
            "title": "The Geological Time Scale",
            "content": "The Earth is <strong>4.56 billion years old</strong>. To put this in perspective: if Earth's history were compressed into 24 hours, humans would only appear at 11:59:55 PM! Geologists divide this time into <strong>eons, eras, periods, epochs, and ages</strong>. The major divisions: the <strong>Precambrian</strong> (88% of the time, from −4.56 Ga to −538 Ma), then the <strong>Phanerozoic</strong> (since 538 Ma), which includes the Paleozoic, the Mesozoic (the age of dinosaurs), and the Cenozoic (up to today). Stratigraphy uses the principle of <strong>superposition</strong>: the lower layers are the oldest.",
            "svg": "<svg viewBox=\"0 0 300 220\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"220\" fill=\"#1e1a14\" rx=\"8\"/>\n<text x=\"150\" y=\"16\" fill=\"#b8933a\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Timeline</text>\n<rect x=\"20\" y=\"25\" width=\"170\" height=\"22\" rx=\"3\" fill=\"#3a2a4a\"/>\n<text x=\"105\" y=\"40\" fill=\"#d4b8f0\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Precambrian (−4560 to −538 Ma)</text>\n<rect x=\"190\" y=\"25\" width=\"92\" height=\"22\" rx=\"3\" fill=\"#2c6e8a\"/>\n<text x=\"236\" y=\"40\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Paleozoic</text>\n<rect x=\"20\" y=\"55\" width=\"198\" height=\"22\" rx=\"3\" fill=\"#3a2a4a\" opacity=\"0.3\"/>\n<rect x=\"20\" y=\"58\" width=\"168\" height=\"16\" rx=\"2\" fill=\"#555\"/>\n<text x=\"104\" y=\"69\" fill=\"#aaa\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Precambrian = 88% of geological time</text>\n<rect x=\"190\" y=\"58\" width=\"92\" height=\"16\" rx=\"2\" fill=\"#2c6e8a\" opacity=\"0.5\"/>\n<rect x=\"20\" y=\"85\" width=\"260\" height=\"22\" rx=\"3\" fill=\"#1a3a2a\"/>\n<rect x=\"20\" y=\"85\" width=\"50\" height=\"22\" rx=\"3\" fill=\"#4a7c59\"/>\n<text x=\"45\" y=\"100\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Meso.</text>\n<rect x=\"72\" y=\"85\" width=\"78\" height=\"22\" rx=\"3\" fill=\"#c0392b\" opacity=\"0.8\"/>\n<text x=\"111\" y=\"100\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Cenozoic</text>\n<rect x=\"152\" y=\"85\" width=\"128\" height=\"22\" rx=\"3\" fill=\"#555\" opacity=\"0.3\"/>\n<rect x=\"20\" y=\"120\" width=\"100\" height=\"18\" rx=\"2\" fill=\"#b87020\"/>\n<text x=\"70\" y=\"132\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Dinosaurs (−252 to −66 Ma)</text>\n<rect x=\"125\" y=\"120\" width=\"60\" height=\"18\" rx=\"2\" fill=\"#8b1a1a\"/>\n<text x=\"155\" y=\"132\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Mammals</text>\n<text x=\"20\" y=\"160\" fill=\"#b8933a\" font-size=\"8\" font-family=\"sans-serif\">← Older</text>\n<text x=\"240\" y=\"160\" fill=\"#b8933a\" font-size=\"8\" font-family=\"sans-serif\">Present →</text>\n<line x1=\"20\" y1=\"165\" x2=\"280\" y2=\"165\" stroke=\"#b8933a\" stroke-width=\"1\" marker-end=\"url(#a7)\"/>\n<defs><marker id=\"a7\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L5,2.5 L0,5 Z\" fill=\"#b8933a\"/></marker></defs>\n</svg>",
            "quiz": [
              {
                "q": "What is the age of the Earth?",
                "opts": [
                  "65 million years",
                  "538 million years",
                  "4.56 billion years",
                  "13.8 billion years (Big Bang)"
                ],
                "c": 2,
                "e": "The Earth formed 4.56 Ga (billion years) ago through accretion from the protosolar cloud. The oldest known minerals (Jack Hills zircons) date to 4.4 Ga."
              },
              {
                "q": "What fraction of geological time does the Precambrian represent?",
                "opts": [
                  "12%",
                  "50%",
                  "75%",
                  "88%"
                ],
                "c": 3,
                "e": "The Precambrian (from −4,560 Ma to −538 Ma) covers 88% of Earth's history. The Phanerozoic (with all visible complex life) makes up only the remaining 12%."
              },
              {
                "q": "The principle of superposition states that:",
                "opts": [
                  "The most resistant layers are at the top",
                  "In an undeformed sequence, the lower layers are the oldest",
                  "Fossils always date the rocks",
                  "Volcanoes always form at mountain summits"
                ],
                "c": 1,
                "e": "This fundamental principle (Steno, 1669) is the basis of relative stratigraphy — unless the sequence has been tectonically overturned."
              }
            ]
          },
          {
            "title": "Index fossils: markers of geological time",
            "content": "An <strong>index fossil</strong> (or guide fossil) is a species that existed for a short geological time span, spread over a wide geographic area, and is easy to identify. These three qualities make it an excellent tool for relative dating: finding the same index fossil in two distant outcrops shows that they formed at the same time, even without measuring an age in years. <strong>Ammonites</strong> and <strong>trilobites</strong> are classic examples of index fossils, widely used to date rocks of the Mesozoic and Paleozoic.",
            "quiz": [
              {
                "q": "What three qualities make a species a good index fossil?",
                "opts": [
                  "A very long existence, a local distribution, and difficult identification",
                  "A short existence, a wide geographic distribution, and easy identification",
                  "Large size, bright color, and extreme rarity",
                  "A strictly marine origin and a symmetric shape"
                ],
                "c": 1,
                "e": "A good index fossil must have existed briefly (time precision), spread widely (usable everywhere), and be easy to recognize (reliable identification)."
              },
              {
                "q": "What is an index fossil mainly used for?",
                "opts": [
                  "Measuring an absolute age in millions of years",
                  "Correlating and relatively dating distant geological layers",
                  "Determining a rock's chemical composition",
                  "Measuring the sedimentation rate"
                ],
                "c": 1,
                "e": "An index fossil enables relative dating and correlation: if the same guide fossil appears in two different places, those layers are considered contemporaneous."
              },
              {
                "q": "Ammonites are classic index fossils of which era?",
                "opts": [
                  "The Precambrian",
                  "The Mesozoic",
                  "Only the recent Cenozoic",
                  "No particular era — they still exist today"
                ],
                "c": 1,
                "e": "Ammonites, coiled-shell marine mollusks, thrived and diversified greatly during the Mesozoic (the age of dinosaurs), before going extinct at the end of the Cretaceous."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermediate",
        "icon": "🟡",
        "sections": [
          {
            "title": "Absolute Dating: Radiochronology",
            "content": "<strong>Radiochronology</strong> uses radioactive decay to measure the absolute age of rocks. An unstable parent isotope decays into a stable daughter isotope at a known rate (half-life t½). By measuring the parent/daughter ratio with a <strong>mass spectrometer</strong>, the age can be calculated. Common systems include: <strong>U-Pb on zircon</strong> (t½ = 4.47 Ga for ²³⁸U→²⁰⁶Pb) — the most precise, ±0.1%; <strong>K-Ar and Ar-Ar</strong> for volcanic rocks (t½ = 1.25 Ga); <strong>¹⁴C</strong> for recent organic matter (<50,000 years, t½ = 5,730 years); <strong>Rb-Sr and Sm-Nd</strong> for metamorphic rocks and eclogites.",
            "svg": "<svg viewBox=\"0 0 300 180\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"180\" fill=\"#f5f0e8\" rx=\"8\"/>\n<text x=\"150\" y=\"16\" fill=\"#5c3d1e\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Radioactive decay</text>\n<line x1=\"30\" y1=\"150\" x2=\"280\" y2=\"150\" stroke=\"#5c3d1e\" stroke-width=\"1.5\"/>\n<line x1=\"30\" y1=\"25\" x2=\"30\" y2=\"155\" stroke=\"#5c3d1e\" stroke-width=\"1.5\"/>\n<path d=\"M30 35 Q80 35 130 92 Q180 150 280 155\" stroke=\"#c0392b\" stroke-width=\"2\" fill=\"none\"/>\n<text x=\"35\" y=\"30\" fill=\"#c0392b\" font-size=\"8\" font-family=\"sans-serif\">N₀ (100%)</text>\n<line x1=\"30\" y1=\"92\" x2=\"130\" y2=\"92\" stroke=\"#b87020\" stroke-width=\"0.8\" stroke-dasharray=\"3,2\"/>\n<line x1=\"130\" y1=\"92\" x2=\"130\" y2=\"150\" stroke=\"#b87020\" stroke-width=\"0.8\" stroke-dasharray=\"3,2\"/>\n<text x=\"45\" y=\"90\" fill=\"#b87020\" font-size=\"8\" font-family=\"sans-serif\">N₀/2 (50%)</text>\n<text x=\"120\" y=\"165\" fill=\"#b87020\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">t½</text>\n<text x=\"265\" y=\"165\" fill=\"#5c3d1e\" font-size=\"8\" font-family=\"sans-serif\">time</text>\n<text x=\"150\" y=\"60\" fill=\"#2c6e8a\" font-size=\"8\" font-family=\"sans-serif\">Parent isotope</text>\n<text x=\"220\" y=\"135\" fill=\"#4a7c59\" font-size=\"8\" font-family=\"sans-serif\">→ Daughter isotope</text>\n</svg>",
            "quiz": [
              {
                "q": "Why is zircon ideal for U-Pb dating?",
                "opts": [
                  "It is very abundant in all rock types",
                  "It incorporates U but excludes Pb during crystallization, and resists thermal diffusion up to >900°C",
                  "It has a very short half-life, allowing recent events to be dated",
                  "It crystallizes only in volcanic basalts"
                ],
                "c": 1,
                "e": "Zircon (ZrSiO₄) incorporates U (similar to Zr) but excludes Pb during crystallization — all measured Pb comes from decay. Its high closure temperature (>900°C) preserves the system even through metamorphism."
              },
              {
                "q": "¹⁴C dating can be used for materials up to:",
                "opts": [
                  "500 years",
                  "10,000 years",
                  "~50,000 years",
                  "500,000 years"
                ],
                "c": 2,
                "e": "The half-life of ¹⁴C is 5,730 years — after ~8–10 half-lives (~50,000 years), the residual amount is too small to measure precisely, even by AMS."
              },
              {
                "q": "What is the half-life of an isotope?",
                "opts": [
                  "The time for the isotope to completely disappear",
                  "The time for half of the parent atoms to decay into daughter atoms",
                  "The formation time of the rock",
                  "The average age of the studied rock"
                ],
                "c": 1,
                "e": "The half-life is constant and independent of temperature, pressure, and chemical environment — which is what makes radiochronology a reliable clock."
              }
            ]
          },
          {
            "title": "Biostratigraphy and correlation between basins",
            "content": "<strong>Biostratigraphy</strong> uses the succession of fossil faunas and floras to divide time into <strong>biozones</strong> — intervals defined by the appearance, abundance, or disappearance of one or more species. By comparing biozones recognized in different sedimentary basins, sometimes separated by oceans, geologists establish <strong>correlations</strong>: two layers containing the same fossil assemblages are considered contemporaneous, even if their lithology differs radically (limestone here, sandstone there). This method, historically the basis of the geological time scale, remains essential in petroleum exploration for correlating boreholes several kilometers apart.",
            "quiz": [
              {
                "q": "What is a biozone in biostratigraphy?",
                "opts": [
                  "A geographic area where a single species lives today",
                  "A time interval defined by the appearance, abundance, or disappearance of fossils",
                  "A rock layer with no fossils at all",
                  "A type of metamorphic rock"
                ],
                "c": 1,
                "e": "A biozone is a stratigraphic interval characterized by a particular fossil content — its appearance, range of abundance, or disappearance serves as a time marker."
              },
              {
                "q": "Why can two layers of very different lithology (limestone and sandstone) be correlated using biostratigraphy?",
                "opts": [
                  "Because these rocks have the same color",
                  "Because they contain the same fossil assemblages, indicating they were deposited at the same time",
                  "Because they have the same thickness",
                  "Because lithology directly determines age"
                ],
                "c": 1,
                "e": "Biostratigraphy relies on fossil content, independent of lithology: two mineralogically very different layers can be contemporaneous if they share the same characteristic fossils."
              },
              {
                "q": "In what industrial field is biostratigraphy commonly used today?",
                "opts": [
                  "Petroleum exploration, to correlate boreholes",
                  "Iron metallurgy",
                  "Cement manufacturing",
                  "Reinforced concrete structural engineering"
                ],
                "c": 0,
                "e": "Biostratigraphy remains a key tool in petroleum exploration for establishing reliable correlations between distant wells, relying notably on microfossils (foraminifera, palynomorphs)."
              }
            ]
          }
        ]
      },
      {
        "level": "Advanced",
        "icon": "🔴",
        "sections": [
          {
            "title": "Sequence Stratigraphy and Cyclostratigraphy",
            "content": "<strong>Sequence stratigraphy</strong> (Vail, 1977) analyzes sedimentary sequences bounded by discontinuities (unconformities) controlled by eustasy, tectonics, and sediment supply. A sequence is divided into: the <strong>LST</strong> (Lowstand Systems Tract), the <strong>TST</strong> (Transgressive Systems Tract), and the <strong>HST</strong> (Highstand Systems Tract). <strong>Cyclostratigraphy</strong> calibrates sequences against Milankovitch cycles — eccentricity (100 ka, 405 ka), obliquity (41 ka), precession (21 ka) — allowing a precision of ±20 ka over the last 65 Ma. The maximum flooding surface (MFS) is often a <strong>condensed section</strong> rich in organic matter (a potential petroleum seal or source).",
            "svg": "<svg viewBox=\"0 0 320 200\" style=\"width:100%;max-width:320px;display:block;margin:12px auto\">\n<rect width=\"320\" height=\"200\" fill=\"#1e1a14\" rx=\"8\"/>\n<text x=\"160\" y=\"15\" fill=\"#b8933a\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Sedimentary sequence (Vail)</text>\n<rect x=\"20\" y=\"170\" width=\"280\" height=\"12\" rx=\"2\" fill=\"#5c3d1e\"/>\n<text x=\"160\" y=\"180\" fill=\"#f5f0e8\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Basal unconformity (SB)</text>\n<rect x=\"20\" y=\"140\" width=\"120\" height=\"28\" rx=\"2\" fill=\"#2c6e8a\" opacity=\"0.7\"/>\n<text x=\"80\" y=\"158\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">LST (lowstand)</text>\n<rect x=\"142\" y=\"100\" width=\"80\" height=\"38\" rx=\"2\" fill=\"#4a7c59\" opacity=\"0.8\"/>\n<text x=\"182\" y=\"123\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">TST</text>\n<rect x=\"224\" y=\"70\" width=\"76\" height=\"68\" rx=\"2\" fill=\"#c0392b\" opacity=\"0.7\"/>\n<text x=\"262\" y=\"108\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">HST</text>\n<path d=\"M20 130 Q80 80 160 78 Q220 76 300 60\" stroke=\"#b8933a\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"4,2\"/>\n<text x=\"160\" y=\"72\" fill=\"#b8933a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">MFS (Max Flooding)</text>\n<text x=\"20\" y=\"200\" fill=\"#b87020\" font-size=\"7\" font-family=\"sans-serif\">← Past</text>\n<text x=\"270\" y=\"200\" fill=\"#b87020\" font-size=\"7\" font-family=\"sans-serif\">Recent →</text>\n</svg>",
            "quiz": [
              {
                "q": "In sequence stratigraphy, the maximum flooding surface (MFS) marks:",
                "opts": [
                  "The base of the sequence (unconformity)",
                  "The lowest sea level",
                  "The moment when the rate of sea-level rise exceeds the sedimentation rate — the point of maximum transgression",
                  "The boundary between the TST and the LST"
                ],
                "c": 2,
                "e": "The MFS separates the TST (transgression) from the HST (regression). It is often represented by a condensed section rich in organic matter — a potential petroleum source rock."
              },
              {
                "q": "The 100 ka Milankovitch cycle corresponds to:",
                "opts": [
                  "The precession of the equinoxes",
                  "The obliquity of Earth's axis",
                  "The eccentricity of Earth's orbit",
                  "Variation in the solar constant"
                ],
                "c": 2,
                "e": "Eccentricity (the shape of the orbit, ~100 ka and ~405 ka) is the most recognizable cycle in Pleistocene marine sedimentary records."
              },
              {
                "q": "What does GSSP mean in stratigraphy?",
                "opts": [
                  "Global Stratigraphic Standard Point",
                  "Global Boundary Stratotype Section and Point — the \"golden spike\" defining a chronostratigraphic boundary",
                  "Geological Survey of Stratigraphic Profiles",
                  "Global Sedimentation and Sequence Program"
                ],
                "c": 1,
                "e": "GSSPs are ratified by the ICS and define the boundaries between geological stages in physical reference sections, with a precise marker (bio-, chemo-, or magnetostratigraphic)."
              }
            ]
          },
          {
            "title": "Magnetostratigraphy and the geomagnetic polarity time scale",
            "content": "When a rock forms (lava crystallization, deposition of fine sediment), certain magnetic minerals align with the Earth's magnetic field at that moment, recording its <strong>polarity</strong> — normal (as today) or reversed. Because Earth's magnetic field reverses globally and almost instantaneously on a geological scale (within a few thousand years), the succession of normal- and reversed-polarity intervals in a rock pile forms a signature — <strong>magnetostratigraphy</strong> — comparable to a barcode. By correlating it to the <strong>geomagnetic polarity time scale</strong>, established worldwide notably through the symmetric stripes of the ocean floor, a sedimentary or volcanic sequence can be dated with a precision that usefully complements biostratigraphy and radiometric geochronology.",
            "quiz": [
              {
                "q": "What do a rock's magnetic minerals record when it forms?",
                "opts": [
                  "Only the formation temperature",
                  "The polarity of Earth's magnetic field at the time of formation",
                  "The chemical composition of the atmosphere",
                  "The exact lithostatic pressure"
                ],
                "c": 1,
                "e": "Certain magnetic minerals align with the ambient Earth's magnetic field during crystallization or deposition, thereby recording its polarity (normal or reversed) at that moment."
              },
              {
                "q": "What is magnetostratigraphic dating based on?",
                "opts": [
                  "Comparing a rock's succession of normal/reversed polarity with the global geomagnetic polarity time scale",
                  "Direct measurement of a radioactive isotope's half-life",
                  "Counting the fossils present in the rock",
                  "The rock's crystal texture"
                ],
                "c": 0,
                "e": "Magnetostratigraphy compares the sequence of normal- and reversed-polarity intervals recorded in a rock pile with the globally established geomagnetic polarity time scale, enabling precise time correlation."
              },
              {
                "q": "Which geological observation historically allowed the geomagnetic polarity time scale to be established worldwide?",
                "opts": [
                  "The symmetric magnetic stripes of the ocean floor on either side of ridges",
                  "The chemical composition of meteorites",
                  "The orientation of continental faults",
                  "The depth of the Moho"
                ],
                "c": 0,
                "e": "The symmetric magnetic anomaly stripes recorded in oceanic crust on either side of mid-ocean ridges allowed the geomagnetic polarity time scale to be reconstructed and calibrated, in addition to providing major evidence for seafloor spreading."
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
    "title": "Earth and Its Resources",
    "desc": "Groundwater, hydrocarbons, ores, contaminated sites, quarries, geothermal energy, energy resources",
    "modules": [
      {
        "level": "Beginner",
        "icon": "🟢",
        "sections": [
          {
            "title": "Subsurface Resources",
            "content": "Geology lies at the heart of <strong>all the natural resources</strong> we use. <strong>Groundwater</strong> (aquifers) supplies drinking water to 3 billion people. <strong>Hydrocarbons</strong> (oil, gas) are trapped in porous reservoirs beneath an impermeable seal. <strong>Metallic ores</strong> (copper, gold, lithium, cobalt), concentrated by geological processes, supply our industries. <strong>Construction materials</strong> (limestone, granite, sand, clay) are extracted from quarries. <strong>Geothermal energy</strong> taps the Earth's internal heat to produce power and heating.",
            "svg": "<svg viewBox=\"0 0 300 220\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"220\" fill=\"#e8f4f0\" rx=\"8\"/>\n<rect x=\"0\" y=\"100\" width=\"300\" height=\"120\" rx=\"0\" fill=\"#c8a878\"/>\n<rect x=\"0\" y=\"100\" width=\"300\" height=\"6\" fill=\"#8B6914\"/>\n<text x=\"150\" y=\"75\" fill=\"#2c6e8a\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">☁️ Precipitation</text>\n<path d=\"M60 95 Q60 130 60 160\" stroke=\"#2c6e8a\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/>\n<rect x=\"30\" y=\"158\" width=\"80\" height=\"20\" rx=\"4\" fill=\"#2c6e8a\" opacity=\"0.6\"/>\n<text x=\"70\" y=\"172\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Aquifer</text>\n<ellipse cx=\"200\" cy=\"155\" rx=\"50\" ry=\"20\" fill=\"#b87020\" opacity=\"0.6\"/>\n<text x=\"200\" y=\"159\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">HC Reservoir</text>\n<rect x=\"170\" y=\"185\" width=\"60\" height=\"18\" rx=\"3\" fill=\"#4a7c59\" opacity=\"0.8\"/>\n<text x=\"200\" y=\"197\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Ores</text>\n<text x=\"150\" y=\"215\" fill=\"#5c3d1e\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Schematic geological cross-section</text>\n</svg>",
            "quiz": [
              {
                "q": "An aquifer is:",
                "opts": [
                  "An underground lake",
                  "A porous and permeable geological formation containing usable water",
                  "An impermeable layer that blocks water",
                  "A deep-water oil field"
                ],
                "c": 1,
                "e": "An aquifer is a rock (sand, gravel, fractured limestone) porous and permeable enough to store and transmit water. It can be unconfined (water table) or confined (under pressure)."
              },
              {
                "q": "What does an oil field need to exist?",
                "opts": [
                  "Only a porous rock",
                  "A source rock (generation) + migration + porous reservoir + impermeable seal + geometric trap",
                  "Only a deep fault",
                  "A volcanic rock as reservoir"
                ],
                "c": 1,
                "e": "A complete petroleum system requires all 5 of these elements simultaneously. Without a seal, the oil migrates to the surface and evaporates."
              },
              {
                "q": "Geothermal energy taps:",
                "opts": [
                  "Solar energy stored in the ground",
                  "The Earth's internal heat (radioactivity + primordial heat)",
                  "Tides to heat rocks",
                  "Friction between tectonic plates exclusively"
                ],
                "c": 1,
                "e": "The Earth produces ~47 TW of heat — radioactivity of U, Th, K elements in the crust (~50%) + primordial heat from formation (~50%). This flux is exploitable through geothermal energy."
              }
            ]
          },
          {
            "title": "Industrial rocks and construction materials: everyday resources",
            "content": "Beyond metals and hydrocarbons, <strong>industrial rocks and minerals</strong> are the geological resources consumed in the greatest volume day to day. <strong>Limestone</strong> and <strong>clay</strong> are used to make cement; <strong>sand</strong> and <strong>gravel</strong> (aggregates) form concrete and roads; <strong>gypsum</strong> becomes plaster; <strong>rock salt</strong> (halite) supplies the chemical industry. Extracted from quarries rather than deep mines, these materials weigh heavily: a person in an industrialized country consumes on average several tonnes of aggregates per year, just for buildings and infrastructure — an invisible but essential resource.",
            "quiz": [
              {
                "q": "Which rocks are mainly used to make cement?",
                "opts": [
                  "Limestone and clay",
                  "Gold and silver",
                  "Oil and natural gas",
                  "Diamond and corundum"
                ],
                "c": 0,
                "e": "Cement is made by firing a mixture of limestone (a source of calcium) and clay (a source of silica, alumina, and iron) at high temperature."
              },
              {
                "q": "What does the term 'aggregates' refer to in resource geology?",
                "opts": [
                  "Euhedral quartz crystals",
                  "Sand and gravel used for concrete and roads",
                  "Raw metallic ores",
                  "Polished ornamental rocks"
                ],
                "c": 1,
                "e": "Aggregates (sand, gravel, crushed stone) are inert materials extracted from quarries, essential for making concrete and building roads."
              },
              {
                "q": "How are industrial rocks like limestone generally extracted?",
                "opts": [
                  "By deep petroleum drilling",
                  "In open-pit quarries",
                  "Only by underwater dredging in all cases",
                  "By in-situ chemical dissolution in all cases"
                ],
                "c": 1,
                "e": "Industrial rocks, consumed in very large volumes, are most often extracted from open-pit quarries close to consumption sites to limit transport costs."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermediate",
        "icon": "🟡",
        "sections": [
          {
            "title": "Contaminated Sites and Soils and Critical Resources",
            "content": "<strong>Contaminated sites and soils</strong> result from past industrial activity (heavy metals, hydrocarbons, chlorinated solvents, PFAS). Remediation follows 3 steps: <strong>diagnosis</strong> (drilling, analysis), <strong>risk assessment</strong> (site history review, quantitative risk assessment), and a <strong>management plan</strong> (remediation, containment, monitoring). <strong>Critical minerals</strong> for the energy transition — lithium (batteries), cobalt (EVs), neodymium (wind turbine magnets), tellurium (photovoltaics) — are concentrated in few countries, creating geopolitical risks. France has resources in Li (Massif Central), Ni (New Caledonia), and deep geothermal energy (Alsace, Auvergne).",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#f5f0e8\" rx=\"8\"/>\n<text x=\"150\" y=\"15\" fill=\"#5c3d1e\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Critical minerals (energy transition)</text>\n<rect x=\"15\" y=\"25\" width=\"65\" height=\"50\" rx=\"5\" fill=\"#2c6e8a\"/>\n<text x=\"47\" y=\"48\" fill=\"white\" font-size=\"18\" text-anchor=\"middle\">🔋</text>\n<text x=\"47\" y=\"68\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Li / Co</text>\n<rect x=\"90\" y=\"25\" width=\"65\" height=\"50\" rx=\"5\" fill=\"#4a7c59\"/>\n<text x=\"122\" y=\"48\" fill=\"white\" font-size=\"18\" text-anchor=\"middle\">⚡</text>\n<text x=\"122\" y=\"68\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Cu / Si</text>\n<rect x=\"165\" y=\"25\" width=\"65\" height=\"50\" rx=\"5\" fill=\"#b87020\"/>\n<text x=\"197\" y=\"48\" fill=\"white\" font-size=\"18\" text-anchor=\"middle\">🌬️</text>\n<text x=\"197\" y=\"68\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Nd / Dy</text>\n<rect x=\"240\" y=\"25\" width=\"50\" height=\"50\" rx=\"5\" fill=\"#8b1a1a\"/>\n<text x=\"265\" y=\"48\" fill=\"white\" font-size=\"14\" text-anchor=\"middle\">☀️</text>\n<text x=\"265\" y=\"68\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Te / In</text>\n<rect x=\"15\" y=\"90\" width=\"270\" height=\"70\" rx=\"5\" fill=\"white\" stroke=\"#c0392b\" stroke-width=\"1.5\"/>\n<text x=\"150\" y=\"108\" fill=\"#c0392b\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Demand × 3 to 6 by 2040 (IEA)</text>\n<rect x=\"25\" y=\"115\" width=\"55\" height=\"16\" rx=\"3\" fill=\"#2c6e8a\" opacity=\"0.8\"/>\n<text x=\"52\" y=\"126\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Li × 6</text>\n<rect x=\"88\" y=\"115\" width=\"55\" height=\"16\" rx=\"3\" fill=\"#4a7c59\" opacity=\"0.8\"/>\n<text x=\"115\" y=\"126\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Co × 4</text>\n<rect x=\"151\" y=\"115\" width=\"55\" height=\"16\" rx=\"3\" fill=\"#b87020\" opacity=\"0.8\"/>\n<text x=\"178\" y=\"126\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">REE × 3</text>\n<rect x=\"214\" y=\"115\" width=\"55\" height=\"16\" rx=\"3\" fill=\"#8b1a1a\" opacity=\"0.8\"/>\n<text x=\"241\" y=\"126\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Cu × 3</text>\n</svg>",
            "quiz": [
              {
                "q": "Why do PFAS (per- and polyfluoroalkyl substances) pose a particular environmental problem?",
                "opts": [
                  "They degrade within 24 hours",
                  "They are undetectable in water",
                  "They are extremely persistent, mobile in aquifers, and toxic at very low concentrations",
                  "They only contaminate clay soils"
                ],
                "c": 2,
                "e": "PFAS (\"forever chemicals\") resist biodegradation. Concentrations above 0.1 µg/L (WHO threshold) are detected around military bases, airports, and fluorochemical plants — their remediation is extremely costly."
              },
              {
                "q": "Which mineral is essential for electric vehicle batteries?",
                "opts": [
                  "Iron",
                  "Lithium",
                  "Silicon",
                  "Aluminum"
                ],
                "c": 1,
                "e": "Lithium-ion is the dominant chemistry for EV batteries. Global demand for Li is expected to increase sixfold by 2040. 50% of world reserves are found in the \"Lithium Triangle\" (Chile, Argentina, Bolivia)."
              },
              {
                "q": "What is a health risk assessment on a contaminated site?",
                "opts": [
                  "A simple chemical analysis of the soil",
                  "A calculation of the probability and acceptability of the risk to human health, based on the site's uses",
                  "A building permit",
                  "A visual inspection of the contamination"
                ],
                "c": 1,
                "e": "The health risk assessment methodology quantifies exposure to pollutants via transfer pathways (inhalation, ingestion, dermal contact) and compares them to toxicological reference values."
              }
            ]
          },
          {
            "title": "Mineral exploration: from geochemical clues to drilling",
            "content": "Finding a workable deposit is a progressive process that gradually reduces uncertainty. It starts with <strong>regional reconnaissance</strong> (geological mapping, satellite imagery, airborne geophysics) to identify favorable areas. Next comes <strong>geochemical sampling</strong> of soils, stream sediments, or rocks, looking for anomalies in indicator elements. Ground <strong>geophysical surveys</strong> (magnetics, gravimetry, induced polarization) then refine the target at depth. Finally, <strong>exploration drilling</strong> — core drilling or destructive drilling with cuttings sampling — confirms (or rules out) the presence, thickness, and grade of the mineralized body, the only direct proof allowing a promising target to become a quantified resource under international standards.",
            "quiz": [
              {
                "q": "In what order does a mineral exploration campaign typically proceed?",
                "opts": [
                  "Drilling first, then regional mapping, then geochemistry",
                  "Regional mapping, then geochemistry, then geophysics, then drilling",
                  "Geophysics only, with no other steps",
                  "Drilling only, with no prior reconnaissance"
                ],
                "c": 1,
                "e": "Exploration proceeds from general to specific: regional reconnaissance, geochemical sampling, targeted geophysical surveys, then drilling to confirm and quantify the target."
              },
              {
                "q": "Why is exploration drilling considered the only direct proof of a deposit?",
                "opts": [
                  "Because it physically samples the rock at depth and measures its actual grade",
                  "Because it is cheaper than geophysics",
                  "Because it entirely replaces geological mapping",
                  "Because it requires no laboratory analysis"
                ],
                "c": 0,
                "e": "Unlike surface geochemistry or geophysics, which give only indirect clues, drilling brings back physical samples (cores or cuttings) that allow direct measurement of grade and thickness at depth."
              },
              {
                "q": "What is a geochemical anomaly in an exploration context?",
                "opts": [
                  "A grade in indicator elements significantly higher than the regional background",
                  "A systematic measurement error to be corrected",
                  "A rare type of igneous rock",
                  "An area where magnetism is zero"
                ],
                "c": 0,
                "e": "A geochemical anomaly is a concentration of indicator elements (for example copper, gold, arsenic) markedly above the local background, suggesting the proximity of a mineralized source."
              }
            ]
          }
        ]
      },
      {
        "level": "Advanced",
        "icon": "🔴",
        "sections": [
          {
            "title": "Deep Geothermal Energy, CCS, and Geological Hydrogen",
            "content": "<strong>Deep EGS geothermal energy</strong> (Enhanced Geothermal Systems) hydraulically fractures granitic basement to create an artificial heat exchanger — enormous potential but a risk of induced seismicity (Basel, 2006: M3.4, project halted). <strong>Geological CO₂ storage</strong> (CCS) injects supercritical CO₂ (P > 7.4 MPa, depth > 800 m) into saline aquifers or depleted reservoirs — caprock integrity and monitoring are critical. <strong>Natural hydrogen</strong> (geological H₂, \"gold hydrogen\") has been discovered in accumulations in West Africa, Mali, and Russia — formed by serpentinization: 3FeO + H₂O → Fe₃O₄ + H₂. Huge potential, with exploration underway in France (Lorraine).",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#1e1a14\" rx=\"8\"/>\n<text x=\"150\" y=\"15\" fill=\"#b8933a\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">CO₂ Storage (CCS) — Diagram</text>\n<rect x=\"0\" y=\"30\" width=\"300\" height=\"25\" rx=\"0\" fill=\"#4a7c59\" opacity=\"0.3\"/>\n<text x=\"150\" y=\"47\" fill=\"#4a7c59\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Impermeable seal (caprock)</text>\n<rect x=\"0\" y=\"55\" width=\"300\" height=\"35\" rx=\"0\" fill=\"#2c6e8a\" opacity=\"0.4\"/>\n<text x=\"150\" y=\"77\" fill=\"#a0d0f0\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Deep saline aquifer (supercritical CO₂)</text>\n<rect x=\"0\" y=\"90\" width=\"300\" height=\"30\" rx=\"0\" fill=\"#5c3d1e\" opacity=\"0.5\"/>\n<text x=\"150\" y=\"109\" fill=\"#c8a878\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Reservoir rock (porosity 15–30%)</text>\n<path d=\"M80 28 L80 90\" stroke=\"#c0392b\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/>\n<text x=\"65\" y=\"18\" fill=\"#c0392b\" font-size=\"7\" font-family=\"sans-serif\">Injected CO₂</text>\n<path d=\"M200 55 Q230 65 240 75\" stroke=\"#f0a050\" stroke-width=\"1.5\" fill=\"none\"/>\n<text x=\"240\" y=\"55\" fill=\"#f0a050\" font-size=\"7\" font-family=\"sans-serif\">Structural</text>\n<text x=\"240\" y=\"65\" fill=\"#f0a050\" font-size=\"7\" font-family=\"sans-serif\">trapping</text>\n<rect x=\"20\" y=\"135\" width=\"80\" height=\"30\" rx=\"4\" fill=\"#b87020\" opacity=\"0.7\"/>\n<text x=\"60\" y=\"153\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Mineral trapping</text>\n<text x=\"60\" y=\"162\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">(carbonation)</text>\n<rect x=\"110\" y=\"135\" width=\"80\" height=\"30\" rx=\"4\" fill=\"#7a5c9e\" opacity=\"0.7\"/>\n<text x=\"150\" y=\"153\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Residual trapping</text>\n<text x=\"150\" y=\"162\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">(capillary)</text>\n<rect x=\"200\" y=\"135\" width=\"80\" height=\"30\" rx=\"4\" fill=\"#4a7c59\" opacity=\"0.7\"/>\n<text x=\"240\" y=\"153\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Dissolution</text>\n<text x=\"240\" y=\"162\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">(formation water)</text>\n</svg>",
            "quiz": [
              {
                "q": "Why must CO₂ be stored below 800 m depth?",
                "opts": [
                  "To prevent the CO₂ from freezing",
                  "To reach supercritical conditions (P > 7.4 MPa) where CO₂ is dense and has low buoyancy",
                  "Only to avoid contaminating shallow water tables",
                  "Because regulations require it without any physical reason"
                ],
                "c": 1,
                "e": "Beyond 800 m (P > 7.4 MPa, T > 31°C), CO₂ is supercritical: density ~600 kg/m³ (close to water), reducing its buoyancy and improving long-term storage security."
              },
              {
                "q": "Serpentinization can produce natural hydrogen via the reaction:",
                "opts": [
                  "SiO₂ + H₂O → Si(OH)₄",
                  "3FeO + H₂O → Fe₃O₄ + H₂",
                  "CaCO₃ → CaO + CO₂",
                  "MgSiO₄ + CO₂ → MgCO₃ + SiO₂"
                ],
                "c": 1,
                "e": "Serpentinization (hydration of iron-bearing minerals in peridotites) produces magnetite, heat, and hydrogen. Natural H₂ accumulations are exploited in Mali (Bourakébougou)."
              },
              {
                "q": "The main risk of EGS geothermal energy from hydraulic fracturing is:",
                "opts": [
                  "Contamination of aquifers by geothermal fluids",
                  "Induced seismicity during stimulation of the artificial reservoir",
                  "Explosion of the pressurized reservoir",
                  "Radioactive contamination of water"
                ],
                "c": 1,
                "e": "The Basel project (Switzerland, 2006) had to be halted after an M3.4 event induced by stimulation — jeopardizing the entire project. Microseismic monitoring and \"traffic light\" protocols are now mandatory."
              }
            ]
          },
          {
            "title": "Environmental footprint and the life cycle of raw materials",
            "content": "<strong>Life cycle assessment (LCA)</strong> evaluates the environmental impact of a raw material from extraction to the product's end of life, passing through refining, processing, use, and transport (\"cradle to grave\"). For a metal, this footprint notably includes the <strong>embodied energy</strong> needed for extraction and metallurgy, water consumption, the production of waste rock and tailings, and greenhouse gas emissions. Recycling radically changes this balance: producing aluminum from recycled scrap consumes about 95% less energy than producing it from bauxite. LCA thus guides industrial choices between primary extraction, recycling, and substitution with lower-impact materials.",
            "quiz": [
              {
                "q": "What does the phrase 'cradle to grave' mean in life cycle assessment?",
                "opts": [
                  "The analysis covers only the extraction phase",
                  "The analysis covers all stages, from extraction to the product's end of life",
                  "The analysis concerns only mining waste",
                  "The analysis is limited to ore transport"
                ],
                "c": 1,
                "e": "'Cradle to grave' LCA accounts for a material's entire life cycle: extraction, processing, use, and end of life, in order to assess its overall environmental impact."
              },
              {
                "q": "Why does recycling aluminum consume much less energy than primary production?",
                "opts": [
                  "Because recycled aluminum is chemically different from primary aluminum",
                  "Because it avoids the energy-intensive electrolytic reduction of bauxite into metallic aluminum",
                  "Because recycling requires no melting of the metal at all",
                  "Because bauxite is rarer than recycled aluminum"
                ],
                "c": 1,
                "e": "Primary aluminum production requires very energy-intensive electrolysis to reduce alumina extracted from bauxite; recycling merely remelts an already-reduced metal, saving about 95% of the energy."
              },
              {
                "q": "What is meant by a metal's 'embodied energy'?",
                "opts": [
                  "Only the electrical energy consumed during its final use",
                  "The total energy needed for its extraction, processing, and delivery",
                  "Energy lost as heat during transport",
                  "A unit measuring metal grade"
                ],
                "c": 1,
                "e": "Embodied energy refers to all the energy consumed throughout a material's production cycle — extraction, processing, transport — even before it is used."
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
    "title": "Hazards and Land-Use Planning",
    "desc": "Natural hazards, geotechnics, topography, hazard mapping, risk prevention plans",
    "modules": [
      {
        "level": "Beginner",
        "icon": "🟢",
        "sections": [
          {
            "title": "Natural Hazards: Hazard, Exposure, Vulnerability",
            "content": "<strong>Natural risk</strong> is the product of the <strong>hazard</strong> (a dangerous natural phenomenon: earthquake, flood, landslide) multiplied by the <strong>exposed assets</strong> (population, buildings, infrastructure) and their <strong>vulnerability</strong> (fragility of these assets). France is exposed to all major natural hazards: floods (the leading risk, affecting 60% of municipalities), landslides, earthquakes (Antilles, Alps, Pyrenees), avalanches, and clay shrink-swell (the leading cause of insurance losses). <strong>Risk prevention plans</strong> (PPR) delineate hazard zones and regulate development.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#fff8f5\" rx=\"8\"/>\n<text x=\"150\" y=\"16\" fill=\"#c0392b\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">The risk triangle</text>\n<polygon points=\"150,30 50,170 250,170\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"2\"/>\n<circle cx=\"150\" cy=\"30\" r=\"22\" fill=\"#c0392b\" opacity=\"0.8\"/>\n<text x=\"150\" y=\"34\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">HAZARD</text>\n<circle cx=\"50\" cy=\"170\" r=\"22\" fill=\"#2c6e8a\" opacity=\"0.8\"/>\n<text x=\"50\" y=\"174\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">EXPOSURE</text>\n<circle cx=\"250\" cy=\"170\" r=\"22\" fill=\"#4a7c59\" opacity=\"0.8\"/>\n<text x=\"250\" y=\"171\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">VULNERA-</text>\n<text x=\"250\" y=\"180\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">BILITY</text>\n<circle cx=\"150\" cy=\"120\" r=\"28\" fill=\"#b87020\" opacity=\"0.85\"/>\n<text x=\"150\" y=\"118\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">RISK</text>\n<text x=\"150\" y=\"130\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">= H × E × V</text>\n</svg>",
            "quiz": [
              {
                "q": "The difference between hazard and risk is:",
                "opts": [
                  "They are synonyms",
                  "The hazard is the natural phenomenon; the risk also incorporates the exposed human assets and their vulnerability",
                  "Risk relates only to buildings",
                  "Hazard is measured in money, risk in probability"
                ],
                "c": 1,
                "e": "This distinction is fundamental in risk management — an earthquake in the desert (high hazard, no exposure) carries low risk. The same earthquake beneath Tokyo (massive exposure) is catastrophic."
              },
              {
                "q": "What is the leading natural hazard in terms of insurance payouts in France?",
                "opts": [
                  "Earthquakes",
                  "Avalanches",
                  "Clay shrink-swell (RGA) linked to droughts",
                  "Volcanic eruptions"
                ],
                "c": 2,
                "e": "Clay shrink-swell cost about €1.5 billion a year in France between 2018 and 2022, according to the reinsurer CCR, up from €375 million between 1995 and 2015. Expansive clays (smectites) shrink during droughts (cracking) and swell upon rewetting — mainly affecting individual homes with shallow foundations."
              },
              {
                "q": "The risk prevention plan (PPR) is:",
                "opts": [
                  "An emergency evacuation plan",
                  "A regulatory land-use planning document delineating hazard zones and associated building requirements",
                  "A topographic map of flood-prone areas",
                  "A post-disaster relief plan"
                ],
                "c": 1,
                "e": "The PPR (Barnier Law, 1995) carries the force of a public-utility easement — it overrides local zoning plans. Red zones may prohibit any new construction, while blue zones impose technical requirements."
              }
            ]
          },
          {
            "title": "Floods and runoff: understanding hydrological hazard",
            "content": "A <strong>flood</strong> occurs when a watercourse (or urban runoff) exceeds the normal flow capacity of the land. A distinction is made between a <strong>river flood</strong>, a slow and predictable rise of a river overflowing into its floodplain, and a <strong>flash flood</strong>, caused by intense rainfall over a small or impervious watershed, with water levels rising within just a few hours. <strong>Soil sealing</strong> from urbanization worsens runoff: water that should have infiltrated instead flows directly toward low points, accelerating and amplifying floods. Mapping the <strong>floodplain</strong> (a river's historical flood-prone zone) is therefore an essential tool for land-use planning.",
            "quiz": [
              {
                "q": "What is the main difference between a river flood and a flash flood?",
                "opts": [
                  "A river flood is fast and unpredictable, a flash flood is slow",
                  "A river flood rises slowly, a flash flood rises within hours following intense rainfall",
                  "They are identical, only the name changes by region",
                  "A flash flood only affects desert areas"
                ],
                "c": 1,
                "e": "A river flood results from a gradual, often predictable rise in water over a large watershed, while a flash flood occurs within a few hours following intense rainfall over a small or impervious area."
              },
              {
                "q": "How does urbanization generally worsen flood risk?",
                "opts": [
                  "By increasing water infiltration into the soil",
                  "By sealing soils, which speeds up runoff toward low points",
                  "By systematically reducing local rainfall",
                  "By having no effect on the water cycle at all"
                ],
                "c": 1,
                "e": "Soil sealing (asphalt, concrete, rooftops) prevents water from infiltrating normally: it runs off directly at the surface, which accelerates and amplifies flood peaks."
              },
              {
                "q": "What is a river's floodplain?",
                "opts": [
                  "The permanent channel where water flows under normal conditions",
                  "The historical flood-prone zone the river occupies during major floods",
                  "An artificial flood-protection structure",
                  "The river's source upstream"
                ],
                "c": 1,
                "e": "The floodplain is the area a river occupies during major floods, beyond its usual channel — mapping it is essential for regulating urbanization in at-risk zones."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermediate",
        "icon": "🟡",
        "sections": [
          {
            "title": "Geotechnics and Soil Investigation",
            "content": "<strong>Geotechnics</strong> studies the mechanical behavior of soils and rocks for construction. The <strong>G1</strong> mission (preliminary study) precedes G2 (design), G3 (construction monitoring) under the French NF P 94-500 standard. Key tests: the <strong>SPT</strong> (Standard Penetration Test, N blows per 30 cm, correlated with sand strength), the <strong>Ménard pressuremeter</strong> (modulus EM and limit pressure pL for foundations), and the <strong>CPT/CPTU</strong> (static cone penetrometer, continuous profile). <strong>Terzaghi's consolidation theory</strong> describes the delayed settlement of clays under load. <strong>Liquefaction</strong> of saturated sands during an earthquake eliminates effective stress and destroys shear strength.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#f5f0e8\" rx=\"8\"/>\n<text x=\"150\" y=\"15\" fill=\"#5c3d1e\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Typical geotechnical cross-section</text>\n<rect x=\"20\" y=\"25\" width=\"260\" height=\"20\" rx=\"2\" fill=\"#8B6914\" opacity=\"0.6\"/>\n<text x=\"150\" y=\"39\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Fill / topsoil</text>\n<rect x=\"20\" y=\"47\" width=\"260\" height=\"30\" rx=\"2\" fill=\"#c8a060\" opacity=\"0.7\"/>\n<text x=\"150\" y=\"65\" fill=\"#3a2010\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Sandy alluvium (SPT N = 10–20)</text>\n<rect x=\"20\" y=\"79\" width=\"260\" height=\"35\" rx=\"2\" fill=\"#7a6a50\" opacity=\"0.6\"/>\n<text x=\"150\" y=\"100\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Soft clays (Cu = 15–30 kPa)</text>\n<rect x=\"20\" y=\"116\" width=\"260\" height=\"20\" rx=\"2\" fill=\"#4a7c59\" opacity=\"0.7\"/>\n<text x=\"150\" y=\"129\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Water table</text>\n<rect x=\"20\" y=\"138\" width=\"260\" height=\"40\" rx=\"2\" fill=\"#5c3d1e\" opacity=\"0.8\"/>\n<text x=\"150\" y=\"162\" fill=\"#f5f0e8\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Rock substratum (RQD > 70%)</text>\n<line x1=\"110\" y1=\"25\" x2=\"110\" y2=\"178\" stroke=\"#c0392b\" stroke-width=\"1.5\" stroke-dasharray=\"4,2\"/>\n<circle cx=\"110\" cy=\"65\" r=\"5\" fill=\"#c0392b\"/>\n<text x=\"116\" y=\"60\" fill=\"#c0392b\" font-size=\"7\" font-family=\"sans-serif\">SPT</text>\n<circle cx=\"110\" cy=\"100\" r=\"5\" fill=\"#2c6e8a\"/>\n<text x=\"116\" y=\"96\" fill=\"#2c6e8a\" font-size=\"7\" font-family=\"sans-serif\">Pressuremeter</text>\n</svg>",
            "quiz": [
              {
                "q": "Terzaghi's consolidation theory describes:",
                "opts": [
                  "The instantaneous strength of a clay under load",
                  "The delayed settlement of a saturated clay due to the progressive dissipation of excess pore pressure",
                  "The liquefaction of sands during an earthquake",
                  "The swelling of smectitic clays upon rewetting"
                ],
                "c": 1,
                "e": "Consolidation (Terzaghi, 1923) is the progressive transfer of load from pore water to the solid skeleton. In a low-permeability clay, this process can take years or even decades."
              },
              {
                "q": "The factor of safety (FS) of a slope is:",
                "opts": [
                  "Always equal to 2 for natural terrain",
                  "The ratio of resisting forces to driving forces — FS < 1 = failure, FS > 1.3 = stable depending on the application",
                  "The shear strength of the rock in MPa",
                  "The percentage of clay in the soil"
                ],
                "c": 1,
                "e": "FS = available shear strength / mobilized shear stress. FS = 1: limit-equilibrium state. FS = 1.3 is generally required for road embankments; FS = 1.5 for dams."
              },
              {
                "q": "The RQD index measures:",
                "opts": [
                  "The compressive strength of rocks",
                  "The quality of the rock mass: % of core pieces > 10 cm over the drilled length",
                  "The porosity of the rock",
                  "The water content of the soil"
                ],
                "c": 1,
                "e": "RQD (Deere, 1963): 0–25% = very poor, 25–50% = poor, 50–75% = fair, 75–90% = good, 90–100% = excellent. Used in the RMR and Q classifications to design support systems for underground structures."
              }
            ]
          },
          {
            "title": "Risk prevention plans: from hazard to regulation",
            "content": "A <strong>risk prevention plan (PPR)</strong> is a French regulatory document that translates knowledge of a hazard (flood, ground movement, earthquake...) into <strong>legally binding land-use rules</strong>. Based on a hazard map, the PPR defines <strong>zoning</strong>: a red zone where construction is generally prohibited, a blue zone where it is allowed under conditions (technical requirements), and an unregulated white zone. Attached to the local urban plan, the PPR directly applies to building permits: a permit can be refused, or made subject to requirements (raised foundations, reinforced footings), on this basis alone. It is the tool that links risk science to land-use decisions.",
            "quiz": [
              {
                "q": "What is a risk prevention plan (PPR) used for?",
                "opts": [
                  "Scientifically measuring earthquake magnitude",
                  "Translating hazard knowledge into legally binding land-use rules",
                  "Financing reconstruction after a disaster",
                  "Short-term weather forecasting"
                ],
                "c": 1,
                "e": "A PPR translates a hazard map into concrete land-use rules that apply to building permits, linking scientific risk knowledge to land-use planning."
              },
              {
                "q": "What does a red-zone classification generally mean in a PPR?",
                "opts": [
                  "Construction is free and unconditional there",
                  "Construction is generally prohibited there due to a high hazard level",
                  "It is a zone with no identified hazard at all",
                  "It is a zone reserved exclusively for green spaces"
                ],
                "c": 1,
                "e": "A PPR's red zone typically corresponds to a high hazard level where new construction is generally prohibited, to avoid exposing new assets to the risk."
              },
              {
                "q": "What can a building permit refusal legally be based on, regarding natural hazards?",
                "opts": [
                  "Only the mayor's aesthetic opinion",
                  "The requirements of the PPR applicable to the plot",
                  "The planned building's color",
                  "No regulatory document — it is a free decision"
                ],
                "c": 1,
                "e": "Once approved, a PPR is directly enforceable: it can legally justify refusing a building permit or impose specific technical requirements."
              }
            ]
          }
        ]
      },
      {
        "level": "Advanced",
        "icon": "🔴",
        "sections": [
          {
            "title": "Topography, GIS, and Hazard Mapping",
            "content": "<strong>Digital topography</strong> (national LiDAR, 1 m resolution, >5 points/m²) reveals micro-relief hidden beneath vegetation — old landslides, faults, karst dolines. <strong>Bare-earth LiDAR</strong> has revolutionized hazard mapping by identifying thousands of previously unmapped dormant landslides. <strong>InSAR</strong> (Sentinel-1 radar interferometry) measures surface deformation with a sensitivity of a few mm/year across millions of pixels simultaneously. In France, the seismic hazard map (<strong>PS92 zoning</strong>, later EC8, zones 1 to 5) classifies the territory according to the design ground acceleration ag. <strong>Hydraulic modeling</strong> (HEC-RAS 2D) simulates floods for flood risk prevention plans (PPRi).",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#1e1a14\" rx=\"8\"/>\n<text x=\"150\" y=\"15\" fill=\"#b8933a\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Landslide susceptibility map</text>\n<rect x=\"20\" y=\"25\" width=\"260\" height=\"140\" rx=\"4\" fill=\"#2a1a0a\"/>\n<path d=\"M20 120 Q80 80 140 90 Q200 100 260 70\" stroke=\"#4a7c59\" stroke-width=\"2\" fill=\"none\"/>\n<circle cx=\"80\" cy=\"95\" r=\"18\" fill=\"#c0392b\" opacity=\"0.6\"/>\n<text x=\"80\" y=\"98\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">High</text>\n<circle cx=\"160\" cy=\"100\" r=\"14\" fill=\"#b87020\" opacity=\"0.6\"/>\n<text x=\"160\" y=\"103\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Medium</text>\n<circle cx=\"230\" cy=\"85\" r=\"10\" fill=\"#4a7c59\" opacity=\"0.6\"/>\n<text x=\"230\" y=\"88\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Low</text>\n<path d=\"M40 130 Q80 110 120 125 Q160 140 200 120 Q240 100 260 110\" stroke=\"#2c6e8a\" stroke-width=\"1.5\" fill=\"#2c6e8a\" fill-opacity=\"0.15\"/>\n<text x=\"150\" y=\"152\" fill=\"#2c6e8a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Flood zone (T100)</text>\n<rect x=\"20\" y=\"170\" width=\"260\" height=\"20\" rx=\"2\" fill=\"#1a1a1a\"/>\n<rect x=\"25\" y=\"173\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#c0392b\"/>\n<text x=\"44\" y=\"183\" fill=\"#f5f0e8\" font-size=\"7\" font-family=\"sans-serif\">High hazard</text>\n<rect x=\"85\" y=\"173\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#b87020\"/>\n<text x=\"104\" y=\"183\" fill=\"#f5f0e8\" font-size=\"7\" font-family=\"sans-serif\">Medium</text>\n<rect x=\"150\" y=\"173\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#4a7c59\"/>\n<text x=\"169\" y=\"183\" fill=\"#f5f0e8\" font-size=\"7\" font-family=\"sans-serif\">Low</text>\n<rect x=\"215\" y=\"173\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#2c6e8a\"/>\n<text x=\"234\" y=\"183\" fill=\"#f5f0e8\" font-size=\"7\" font-family=\"sans-serif\">Flood</text>\n</svg>",
            "quiz": [
              {
                "q": "Bare-earth LiDAR is revolutionizing hazard mapping because:",
                "opts": [
                  "It measures the chemical composition of the soil",
                  "It reveals topography beneath vegetation at 1 m resolution, identifying old landslides and hidden geological structures",
                  "It entirely replaces geotechnical studies",
                  "It measures only floods"
                ],
                "c": 1,
                "e": "The national LiDAR survey (IGN, >5 pts/m²) has made it possible to identify thousands of dormant landslides in France that are not visible in satellite imagery or under forest cover. Combined with InSAR, it reveals active deformation at the millimeter-per-year scale."
              },
              {
                "q": "Sentinel-1 InSAR measures ground deformation with a sensitivity of:",
                "opts": [
                  "±10 m",
                  "±1 m",
                  "A few mm/year",
                  "±10 cm (standard GPS level)"
                ],
                "c": 2,
                "e": "SAR interferometry (phase difference between 2 satellite passes 6–12 days apart) detects displacements of a few millimeters — enabling monitoring of active landslides, subsidence, and volcanic activity."
              },
              {
                "q": "The EC8 (Eurocode 8) seismic zoning in France classifies the territory into:",
                "opts": [
                  "2 zones (seismic / non-seismic)",
                  "5 zones (1 = very low to 5 = high) based on the design ground acceleration ag for earthquake-resistant construction",
                  "10 risk levels calibrated on historical earthquakes",
                  "Zones by département with no intensity gradient"
                ],
                "c": 1,
                "e": "EC8 zones (ag from 0.4 m/s² in zone 1 to >3.0 m/s² in zone 5) govern the earthquake-resistant building codes — the Antilles (zone 5), the Alps, and the Pyrenees (zones 3–4) are the most exposed areas of France."
              }
            ]
          },
          {
            "title": "Seismic vulnerability of buildings and earthquake-resistant design codes",
            "content": "A building's <strong>seismic vulnerability</strong> describes its propensity to suffer damage for a given level of shaking: it depends on its structure (reinforced concrete, confined masonry, timber frame), its regularity in plan and elevation, and the quality of its construction. <strong>Earthquake-resistant design codes</strong> (in Europe, <strong>Eurocode 8</strong>) set design requirements according to the seismic zone and the building's importance category (housing, hospital, fire station): they notably require sufficient ductility to dissipate seismic energy without sudden collapse, even though structural damage is accepted. The overall seismic risk, resulting from the combination of hazard × vulnerability × exposed assets, explains why two earthquakes of the same magnitude can have radically different human consequences depending on the country affected.",
            "quiz": [
              {
                "q": "What does a building's seismic vulnerability mainly depend on?",
                "opts": [
                  "Only its exterior color",
                  "Its structure, geometric regularity, and construction quality",
                  "Only its altitude above sea level",
                  "The number of occupants present at the time of the earthquake"
                ],
                "c": 1,
                "e": "Seismic vulnerability depends on factors intrinsic to the building's structure: structural type, regularity in plan and elevation, and quality of execution — independent of the seismic hazard itself."
              },
              {
                "q": "What does Eurocode 8 mainly aim for in an ordinary building in a seismic zone?",
                "opts": [
                  "Guaranteeing a total absence of damage, even structural",
                  "Ensuring sufficient ductility to avoid sudden collapse, while accepting structural damage",
                  "Banning all construction in seismic zones",
                  "Regulating only the maximum height of buildings"
                ],
                "c": 1,
                "e": "Eurocode 8 primarily aims to protect human life: for an ordinary building, the goal is to avoid collapse (ductile energy dissipation), while accepting that the structure may be damaged."
              },
              {
                "q": "Why can two earthquakes of identical magnitude cause very different human casualties depending on the country?",
                "opts": [
                  "Because magnitude actually varies by country",
                  "Because overall risk also depends on building vulnerability and exposed assets, not just the hazard",
                  "Because the laws of physics differ from one country to another",
                  "Because only focal depth matters, never magnitude"
                ],
                "c": 1,
                "e": "Risk results from the combination of hazard × vulnerability × exposed assets: for the same seismic hazard, a country with poorly built structures and high population density will suffer far heavier consequences than one with strict earthquake-resistant codes."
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
    "title": "Petroleum Geology and Deposits",
    "desc": "Source rock, migration, traps and reservoirs: understanding how hydrocarbon deposits form",
    "modules": [
      {
        "level": "Discovery",
        "icon": "🟢",
        "sections": [
          {
            "title": "Where does oil come from?",
            "content": "Oil and natural gas originate from <strong>organic matter</strong> (plankton, microscopic algae) that accumulated on the floor of ancient seas or lakes, mixed with fine sediment. Progressively buried under increasingly thick layers, this organic matter undergoes, over <strong>millions of years</strong>, a rise in temperature and pressure that slowly transforms it into oil and gas — a bit like an organic soup simmering very slowly in a natural underground oven. The organic-rich rock where this transformation takes place is called the <strong>source rock</strong>.",
            "svg": "<svg viewBox=\"0 0 300 220\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"220\" fill=\"#eaf2f5\" rx=\"8\"/>\n<rect x=\"0\" y=\"0\" width=\"300\" height=\"34\" fill=\"#7fb8cc\"/>\n<text x=\"150\" y=\"21\" fill=\"white\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">Ancient sea — plankton &amp; algae</text>\n<rect x=\"0\" y=\"34\" width=\"300\" height=\"40\" fill=\"#8a9e5e\"/>\n<text x=\"150\" y=\"58\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Organic mud deposited on the seafloor</text>\n<rect x=\"0\" y=\"74\" width=\"300\" height=\"45\" fill=\"#6b5636\"/>\n<text x=\"150\" y=\"100\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Burial — a few million years</text>\n<rect x=\"0\" y=\"119\" width=\"300\" height=\"50\" fill=\"#3b2a1a\"/>\n<text x=\"150\" y=\"147\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Heat + pressure → transformation</text>\n<rect x=\"0\" y=\"169\" width=\"300\" height=\"51\" fill=\"#1a1a1a\"/>\n<text x=\"150\" y=\"192\" fill=\"#f0a050\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Source rock + oil/gas</text>\n<circle cx=\"70\" cy=\"205\" r=\"4\" fill=\"#c8860d\"/><circle cx=\"150\" cy=\"208\" r=\"4\" fill=\"#c8860d\"/><circle cx=\"225\" cy=\"205\" r=\"4\" fill=\"#c8860d\"/>\n<line x1=\"282\" y1=\"10\" x2=\"282\" y2=\"210\" stroke=\"#555\" stroke-width=\"1.5\" marker-end=\"url(#arr1)\"/>\n<text x=\"286\" y=\"115\" fill=\"#555\" font-size=\"7\" font-family=\"sans-serif\" transform=\"rotate(90 286 115)\">Depth / Time</text>\n<defs><marker id=\"arr1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#555\"/></marker></defs>\n</svg>",
            "quiz": [
              {
                "q": "What is the raw material at the origin of oil?",
                "opts": [
                  "Debris from volcanic rocks",
                  "Organic matter (plankton, algae) accumulated in sediments",
                  "Crystallized sea salt",
                  "Ash from volcanic eruptions"
                ],
                "c": 1,
                "e": "Oil originates from the transformation of organic matter (plankton, algae) trapped in fine, carbon-rich sediments."
              },
              {
                "q": "Over what timescale does oil form in the subsurface?",
                "opts": [
                  "A few years to a few decades",
                  "A few centuries",
                  "Millions of years",
                  "A few hours, during an earthquake"
                ],
                "c": 2,
                "e": "The transformation of organic matter into hydrocarbons is a very slow process, typically taking place over several million years as a result of burial."
              },
              {
                "q": "What is the organic-rich rock where oil and gas form called?",
                "opts": [
                  "The reservoir rock",
                  "The source rock",
                  "The cap rock",
                  "The igneous rock"
                ],
                "c": 1,
                "e": "The source rock is a fine-grained sedimentary rock (often a clay or shale) rich in organic matter, where the generation of oil and gas takes place."
              }
            ]
          },
          {
            "title": "Sedimentary basins: cradles of petroleum",
            "content": "A <strong>sedimentary basin</strong> is a vast depression in the Earth's crust where thick piles of sediment accumulate over millions of years. It is within these basins that the three essential ingredients for petroleum formation come together: a <strong>source rock</strong> rich in organic matter, enough burial to heat it, and a geological history long and stable enough for the petroleum formed to migrate and accumulate without being destroyed. Not every sedimentary basin is petroleum-bearing: the right combination of sedimentation, temperature, and time is required — which is why exploration always begins with a thorough study of the basin as a whole, before targeting a specific prospect.",
            "quiz": [
              {
                "q": "What is a sedimentary basin?",
                "opts": [
                  "A recent mountain range",
                  "A vast depression in the crust where thick piles of sediment accumulate",
                  "A type of igneous rock",
                  "An oil field that has already been discovered"
                ],
                "c": 1,
                "e": "A sedimentary basin is a subsiding area of Earth's crust that accumulates sediment over long periods, creating the conditions needed for hydrocarbon formation."
              },
              {
                "q": "Why don't all sedimentary basins contain petroleum?",
                "opts": [
                  "Because petroleum only forms in today's oceans",
                  "Because the right combination of source rock, burial, and geological time is needed",
                  "Because only basins beneath a desert contain it",
                  "Because petroleum requires the presence of active volcanoes"
                ],
                "c": 1,
                "e": "Petroleum formation requires an organic-rich source rock, enough burial to heat it, and a stable geological history enabling migration and preservation of hydrocarbons — not all basins meet these conditions."
              },
              {
                "q": "What does petroleum exploration in a new region generally start with?",
                "opts": [
                  "Directly drilling a production well",
                  "A basin-wide study before targeting a specific prospect",
                  "Building a refinery",
                  "Buying exploration rights without any geological study"
                ],
                "c": 1,
                "e": "Exploration always starts with a regional understanding of the sedimentary basin (its history, potential source rocks) before narrowing the search to specific prospects likely to hold a petroleum trap."
              }
            ]
          }
        ]
      },
      {
        "level": "High School / Prep",
        "icon": "🔵",
        "sections": [
          {
            "title": "From source rock to reservoir: migration",
            "content": "Once formed in the source rock, oil and gas are lighter than the water filling the pores of the surrounding rocks: they therefore tend to <strong>rise</strong>, much like drops of oil rising in a glass of water. This movement, called <strong>migration</strong>, first takes the hydrocarbons out of the source rock (primary migration), then through porous and permeable rocks (secondary migration), until they meet an impermeable <strong>cap rock</strong> that blocks their ascent. They then accumulate in a porous <strong>reservoir rock</strong>, beneath this seal, within a geological configuration called a <strong>trap</strong>.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#f4f0e6\" rx=\"8\"/>\n<rect x=\"0\" y=\"0\" width=\"300\" height=\"30\" fill=\"#4a4a4a\"/>\n<text x=\"150\" y=\"19\" fill=\"white\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Impermeable cap rock</text>\n<path d=\"M0 60 Q150 30 300 60 L300 30 Q150 5 0 30 Z\" fill=\"#4a4a4a\" opacity=\"0.9\"/>\n<path d=\"M40 90 Q150 65 260 90 Q150 115 40 90 Z\" fill=\"#d9b26a\" stroke=\"#8B6914\" stroke-width=\"1\"/>\n<text x=\"150\" y=\"93\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Reservoir (trap)</text>\n<rect x=\"0\" y=\"150\" width=\"300\" height=\"50\" fill=\"#2b2216\"/>\n<text x=\"150\" y=\"178\" fill=\"#f0a050\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Source rock (generation)</text>\n<path d=\"M60 150 C55 130 70 115 90 100\" stroke=\"#c8860d\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#arr2)\"/>\n<path d=\"M150 150 C150 130 150 118 150 108\" stroke=\"#c8860d\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#arr2)\"/>\n<path d=\"M230 150 C232 130 220 115 205 100\" stroke=\"#c8860d\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#arr2)\"/>\n<text x=\"150\" y=\"145\" fill=\"#8b5a2b\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\" font-style=\"italic\">migration (buoyancy)</text>\n<defs><marker id=\"arr2\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#c8860d\"/></marker></defs>\n</svg>",
            "quiz": [
              {
                "q": "Why do oil and gas migrate upward in the subsurface?",
                "opts": [
                  "Because they are lighter (less dense) than the interstitial water",
                  "Because the Earth rotates on its axis",
                  "Because atmospheric pressure attracts them",
                  "Because faults systematically push them toward the surface"
                ],
                "c": 0,
                "e": "Since oil and gas are less dense than the water saturating the rocks, they rise by buoyancy through porous rocks until they are blocked by an impermeable cap rock."
              },
              {
                "q": "What role does the cap rock play in a deposit?",
                "opts": [
                  "It generates the oil",
                  "It stores the oil in its pores",
                  "It blocks migration by forming an impermeable barrier above the reservoir",
                  "It is used only to date the deposit"
                ],
                "c": 2,
                "e": "The cap rock is impermeable: it prevents hydrocarbons that have migrated from continuing to rise, allowing them to accumulate in the underlying reservoir."
              },
              {
                "q": "What does the term \"secondary migration\" mean?",
                "opts": [
                  "The movement of hydrocarbons through porous and permeable rocks, from their point of expulsion from the source rock to the trap",
                  "The second well drilled on the same field",
                  "The migration of human populations linked to oil exploitation",
                  "The movement of oil after extraction, through pipelines"
                ],
                "c": 0,
                "e": "Secondary migration corresponds to the path of hydrocarbons through porous and permeable rocks, after their expulsion (primary migration) from the source rock, up to the trap."
              }
            ]
          },
          {
            "title": "The reservoir: a giant sponge",
            "content": "The <strong>reservoir rock</strong> behaves like a giant sponge: it must be <strong>porous</strong> (it contains numerous small void spaces between its grains or crystals, capable of storing fluids) and <strong>permeable</strong> (these spaces are connected to one another, allowing fluids to flow). Sandstones (detrital sedimentary rocks made of sand grains) and certain fractured or reefal limestones are the most common reservoir rocks. Inside the reservoir, the fluids arrange themselves by density: <strong>gas</strong> (the lightest) at the top, <strong>oil</strong> in the middle, and <strong>water</strong> (the densest) at the base.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"190\" fill=\"#efe6d3\" rx=\"8\"/>\n<text x=\"150\" y=\"16\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Reservoir rock (sandstone) — close-up view</text>\n<g fill=\"#c8a878\" stroke=\"#8B6914\" stroke-width=\"1\">\n<circle cx=\"45\" cy=\"60\" r=\"22\"/><circle cx=\"95\" cy=\"55\" r=\"20\"/><circle cx=\"145\" cy=\"65\" r=\"24\"/>\n<circle cx=\"200\" cy=\"55\" r=\"21\"/><circle cx=\"250\" cy=\"62\" r=\"20\"/>\n<circle cx=\"55\" cy=\"110\" r=\"23\"/><circle cx=\"110\" cy=\"115\" r=\"21\"/><circle cx=\"165\" cy=\"108\" r=\"22\"/>\n<circle cx=\"215\" cy=\"118\" r=\"20\"/><circle cx=\"260\" cy=\"112\" r=\"21\"/>\n<circle cx=\"80\" cy=\"160\" r=\"21\"/><circle cx=\"135\" cy=\"163\" r=\"22\"/><circle cx=\"190\" cy=\"160\" r=\"20\"/><circle cx=\"240\" cy=\"163\" r=\"21\"/>\n</g>\n<circle cx=\"120\" cy=\"88\" r=\"6\" fill=\"#1a3a5c\" opacity=\"0.85\"/>\n<circle cx=\"180\" cy=\"90\" r=\"5\" fill=\"#1a3a5c\" opacity=\"0.85\"/>\n<circle cx=\"70\" cy=\"135\" r=\"5\" fill=\"#c8860d\"/>\n<circle cx=\"150\" cy=\"135\" r=\"6\" fill=\"#c8860d\"/>\n<circle cx=\"225\" cy=\"138\" r=\"5\" fill=\"#c8860d\"/>\n<path d=\"M20 90 Q150 100 280 88\" stroke=\"#1a3a5c\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"3,3\" marker-end=\"url(#arr3)\"/>\n<text x=\"150\" y=\"182\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">grains = porosity · connected spaces = permeability</text>\n<defs><marker id=\"arr3\" markerWidth=\"5\" markerHeight=\"5\" refX=\"2.5\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L5,0 L2.5,5 z\" fill=\"#1a3a5c\"/></marker></defs>\n</svg>",
            "quiz": [
              {
                "q": "What is the difference between porosity and permeability?",
                "opts": [
                  "Porosity measures the volume of void space, permeability measures the ability of that void space to let fluids flow",
                  "They are strictly synonymous terms",
                  "Porosity concerns gas, permeability concerns oil",
                  "Permeability is always numerically greater than porosity"
                ],
                "c": 0,
                "e": "Porosity is the percentage of void space in the rock (storage capacity), while permeability describes the connectivity of that void space, i.e. how easily fluids can move through it."
              },
              {
                "q": "Which rocks make up the most common petroleum reservoirs?",
                "opts": [
                  "Massive granites and basalts",
                  "Sandstones and certain porous or fractured limestones",
                  "Impermeable, compact clays",
                  "Metamorphic rocks such as gneiss"
                ],
                "c": 1,
                "e": "Sandstones (cemented sand grains) and porous, fractured or reefal limestones offer the porosity and permeability needed to store and let hydrocarbons flow."
              },
              {
                "q": "In a reservoir containing gas, oil and water, how do these fluids arrange themselves?",
                "opts": [
                  "Gas on top, oil in the middle, water at the bottom",
                  "Water on top, oil in the middle, gas at the bottom",
                  "A homogeneous mixture of the three fluids",
                  "Oil on top, water and gas mixed at the bottom"
                ],
                "c": 0,
                "e": "The fluids arrange themselves by decreasing density from bottom to top: water (the densest) at the bottom, oil above it, and gas (the lightest) at the top of the reservoir."
              }
            ]
          }
        ]
      },
      {
        "level": "Bachelor's",
        "icon": "🟠",
        "sections": [
          {
            "title": "The main types of petroleum traps",
            "content": "A <strong>trap</strong> is a geological configuration that stops the migration of hydrocarbons and allows them to accumulate. Notable types include the <strong>anticlinal trap</strong> (the layers are folded upward into a dome shape, and hydrocarbons accumulate at the crest of this fold beneath the seal), the <strong>fault trap</strong> (a fault juxtaposes an impermeable layer against the reservoir, blocking lateral migration), the <strong>stratigraphic trap</strong> (a lateral change in rock type, or an unconformity, causes the reservoir's permeability to disappear along its path) and the <strong>salt-dome trap</strong> (a mass of salt, lighter than the surrounding rocks, rises and deforms the layers, creating traps around and above it).",
            "svg": "<svg viewBox=\"0 0 300 240\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"240\" fill=\"#f4f0e6\" rx=\"8\"/>\n<!-- anticlinal -->\n<g>\n<rect x=\"6\" y=\"16\" width=\"138\" height=\"98\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1\"/>\n<path d=\"M6 70 Q75 30 144 70\" stroke=\"#4a4a4a\" stroke-width=\"3\" fill=\"none\"/>\n<path d=\"M6 90 Q75 55 144 90\" stroke=\"#8B6914\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M20 78 Q75 48 130 78 Q75 66 20 78 Z\" fill=\"#c8860d\"/>\n<text x=\"75\" y=\"108\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">1. Anticlinal trap</text>\n</g>\n<!-- fault trap -->\n<g>\n<rect x=\"156\" y=\"16\" width=\"138\" height=\"98\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1\"/>\n<path d=\"M156 40 L225 40 L225 100 L294 100\" stroke=\"#4a4a4a\" stroke-width=\"3\" fill=\"none\"/>\n<path d=\"M156 62 L225 62 L225 110\" stroke=\"#8B6914\" stroke-width=\"2\" fill=\"none\"/>\n<line x1=\"225\" y1=\"16\" x2=\"225\" y2=\"114\" stroke=\"#c0392b\" stroke-width=\"2\"/>\n<path d=\"M200 50 L225 50 L225 60 L200 60 Z\" fill=\"#c8860d\"/>\n<text x=\"225\" y=\"108\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">2. Fault trap</text>\n</g>\n<!-- stratigraphic -->\n<g>\n<rect x=\"6\" y=\"126\" width=\"138\" height=\"98\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1\"/>\n<path d=\"M6 170 L100 170 L144 150\" stroke=\"#4a4a4a\" stroke-width=\"3\" fill=\"none\"/>\n<path d=\"M6 190 L90 190 L144 172\" stroke=\"#8B6914\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M40 172 L90 172 L90 188 L40 188 Z\" fill=\"#c8860d\"/>\n<text x=\"75\" y=\"218\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">3. Stratigraphic trap</text>\n</g>\n<!-- salt dome -->\n<g>\n<rect x=\"156\" y=\"126\" width=\"138\" height=\"98\" fill=\"#e8e0ce\" stroke=\"#b8933a\" stroke-width=\"1\"/>\n<path d=\"M225 220 C215 190 215 150 225 140 C235 150 235 190 225 220 Z\" fill=\"#e6d9f0\" stroke=\"#812b92\" stroke-width=\"1.5\"/>\n<path d=\"M156 200 Q195 195 210 190\" stroke=\"#4a4a4a\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M240 190 Q265 195 294 200\" stroke=\"#4a4a4a\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M195 188 Q205 178 212 172 L212 190 Z\" fill=\"#c8860d\"/>\n<text x=\"225\" y=\"218\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">4. Salt dome</text>\n</g>\n</svg>",
            "quiz": [
              {
                "q": "In an anticlinal trap, where do hydrocarbons preferentially accumulate?",
                "opts": [
                  "At the base of the folded structure",
                  "At the crest of the fold, beneath the impermeable seal",
                  "Only along the bounding fault",
                  "Outside the fold, in the surrounding country rock"
                ],
                "c": 1,
                "e": "In an anticline (convex upward), hydrocarbons, being lighter than water, migrate and accumulate at the highest point of the structure, held there by the seal."
              },
              {
                "q": "What characterizes a fault trap?",
                "opts": [
                  "A fault places an impermeable rock laterally against the reservoir, blocking migration",
                  "The total absence of any fault in the structure",
                  "A symmetrical fold with no fracturing at all",
                  "An igneous rock injected into the reservoir"
                ],
                "c": 0,
                "e": "In a fault trap, displacement along the fault places an impermeable layer opposite the reservoir, which stops the lateral migration of hydrocarbons."
              },
              {
                "q": "How does a trap associated with a salt dome form?",
                "opts": [
                  "Salt, less dense than the surrounding rocks, rises and deforms the layers, creating traps around it",
                  "Salt dissolves the reservoir rock and thereby creates porosity",
                  "Salt acts only as a source rock generating hydrocarbons",
                  "Salt blocks all migration at the basin scale"
                ],
                "c": 0,
                "e": "Salt has a lower density than most sedimentary rocks: it rises slowly (diapirism), deforming and fracturing the overlying layers, which creates a variety of traps around and above the dome."
              }
            ]
          },
          {
            "title": "Seismic exploration: seeing beneath the surface",
            "content": "Before drilling, geologists use <strong>seismic reflection</strong> to image the subsurface: a source (vibrating truck, air gun at sea) sends out waves that partially reflect at every boundary between two different rock layers, much like a <strong>sonar</strong> mapping the layers beneath our feet. These echoes are recorded by sensors (geophones or hydrophones) and then processed by computer to reconstruct a cross-section of the subsurface, revealing folds, faults and potential traps. This method reduces the risk and cost of exploration by guiding the choice of drilling sites, but only <strong>drilling</strong> can confirm the actual presence of hydrocarbons.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"200\" fill=\"#eaf2f5\" rx=\"8\"/>\n<rect x=\"0\" y=\"30\" width=\"300\" height=\"8\" fill=\"#2c6e8a\"/>\n<circle cx=\"150\" cy=\"18\" r=\"8\" fill=\"#c0392b\"/>\n<text x=\"150\" y=\"10\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">vibrating source</text>\n<g stroke=\"#2c6e8a\" stroke-width=\"1\" fill=\"none\" opacity=\"0.7\">\n<path d=\"M150 26 Q110 60 60 95\"/><path d=\"M150 26 Q130 65 100 105\"/><path d=\"M150 26 Q150 65 150 110\"/>\n<path d=\"M150 26 Q170 65 200 105\"/><path d=\"M150 26 Q190 60 240 95\"/>\n</g>\n<rect x=\"0\" y=\"95\" width=\"300\" height=\"30\" fill=\"#c8a878\"/>\n<rect x=\"0\" y=\"125\" width=\"300\" height=\"30\" fill=\"#8a6a3e\"/>\n<rect x=\"0\" y=\"155\" width=\"300\" height=\"30\" fill=\"#5c3d1e\"/>\n<path d=\"M0 118 Q150 108 300 120\" stroke=\"#3b2a1a\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"2,2\"/>\n<g stroke=\"#c0392b\" stroke-width=\"1\" fill=\"none\" opacity=\"0.6\">\n<path d=\"M60 95 Q90 65 130 30\"/><path d=\"M150 110 Q150 70 150 30\"/><path d=\"M240 95 Q210 65 170 30\"/>\n</g>\n<g fill=\"#3b2a1a\">\n<rect x=\"10\" y=\"17\" width=\"3\" height=\"10\"/><rect x=\"45\" y=\"17\" width=\"3\" height=\"10\"/><rect x=\"80\" y=\"17\" width=\"3\" height=\"10\"/>\n<rect x=\"220\" y=\"17\" width=\"3\" height=\"10\"/><rect x=\"255\" y=\"17\" width=\"3\" height=\"10\"/><rect x=\"290\" y=\"17\" width=\"3\" height=\"10\"/>\n</g>\n<text x=\"150\" y=\"192\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">waves reflected at layer boundaries → subsurface image</text>\n</svg>",
            "quiz": [
              {
                "q": "What physical principle does seismic reflection rely on?",
                "opts": [
                  "Measuring the Earth's magnetic field",
                  "The partial reflection of waves sent into the ground at boundaries between different rock layers",
                  "Detecting the natural radioactivity of rocks",
                  "Directly measuring the temperature of the subsurface"
                ],
                "c": 1,
                "e": "Part of the energy of the emitted waves reflects at every contact between two layers with different properties; analyzing these echoes allows the geometry of the subsurface to be reconstructed."
              },
              {
                "q": "What is the main benefit of seismic reflection in petroleum exploration?",
                "opts": [
                  "Confirming with certainty the presence of oil without drilling",
                  "Imaging subsurface structures (folds, faults, traps) to guide drilling",
                  "Directly measuring the chemical composition of the oil",
                  "Completely replacing the need to drill"
                ],
                "c": 1,
                "e": "Seismic surveys provide an image of geological structures at depth, which helps target the most promising areas; only drilling can then confirm the actual presence of hydrocarbons."
              },
              {
                "q": "What is the main economic benefit of running seismic surveys before drilling?",
                "opts": [
                  "It is only a regulatory requirement",
                  "It reduces exploration risk and cost by targeting the best sites",
                  "It replaces rock sample analysis",
                  "It directly calculates the sale price of a barrel"
                ],
                "c": 1,
                "e": "By revealing the most promising structures before drilling, seismic surveys reduce the number of unsuccessful wells, which greatly lowers the overall cost of exploration."
              }
            ]
          }
        ]
      },
      {
        "level": "Master's / Engineering",
        "icon": "🟣",
        "sections": [
          {
            "title": "The petroleum system: an integrated approach",
            "content": "The concept of a <strong>petroleum system</strong> describes the full set of elements and processes needed to form a deposit: a source rock rich enough in organic matter (measured by <strong>total organic carbon</strong>, or TOC), brought to a level of thermal maturity sufficient to generate hydrocarbons. Depending on the type of <strong>kerogen</strong> (type I, II or III, which depends on the nature of the original organic matter), the source rock enters the <strong>oil window</strong> (roughly 60–120°C) and then, at greater depth and temperature, the <strong>gas window</strong>. A complete petroleum system also requires that generation, migration and trap formation be properly <strong>synchronized in time</strong>: a trap that forms after the hydrocarbons have already migrated elsewhere remains empty.",
            "svg": "<svg viewBox=\"0 0 300 210\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"210\" fill=\"#f4f0e6\" rx=\"8\"/>\n<line x1=\"55\" y1=\"15\" x2=\"55\" y2=\"185\" stroke=\"#555\" stroke-width=\"1\"/>\n<line x1=\"55\" y1=\"185\" x2=\"285\" y2=\"185\" stroke=\"#555\" stroke-width=\"1\"/>\n<text x=\"10\" y=\"30\" fill=\"#555\" font-size=\"7\" font-family=\"sans-serif\">shallow</text>\n<text x=\"10\" y=\"180\" fill=\"#555\" font-size=\"7\" font-family=\"sans-serif\">buried</text>\n<text x=\"160\" y=\"200\" fill=\"#555\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Increasing temperature →</text>\n<rect x=\"55\" y=\"60\" width=\"230\" height=\"45\" fill=\"#8a9e5e\" opacity=\"0.55\"/>\n<text x=\"170\" y=\"82\" fill=\"#2b3a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Oil window (~60–120°C)</text>\n<rect x=\"55\" y=\"105\" width=\"230\" height=\"45\" fill=\"#c0392b\" opacity=\"0.45\"/>\n<text x=\"170\" y=\"130\" fill=\"#5c1a12\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Gas window (&gt;120°C)</text>\n<path d=\"M55 40 C120 45 170 70 200 100 C230 130 250 150 270 165\" stroke=\"#1a1a1a\" stroke-width=\"2.5\" fill=\"none\"/>\n<text x=\"70\" y=\"45\" fill=\"#1a1a1a\" font-size=\"7\" font-family=\"sans-serif\">immature</text>\n<text x=\"245\" y=\"172\" fill=\"#1a1a1a\" font-size=\"7\" font-family=\"sans-serif\">overmature</text>\n<circle cx=\"150\" cy=\"80\" r=\"3.5\" fill=\"#c8860d\"/>\n<circle cx=\"205\" cy=\"118\" r=\"3.5\" fill=\"#c8860d\"/>\n</svg>",
            "quiz": [
              {
                "q": "What does the total organic carbon (TOC) of a source rock measure?",
                "opts": [
                  "Its permeability",
                  "Its richness in organic matter, and thus its hydrocarbon-generating potential",
                  "Its salt content",
                  "Its mechanical strength"
                ],
                "c": 1,
                "e": "TOC quantifies the proportion of organic matter in the rock; the higher it is, the greater the source rock's hydrocarbon-generating potential."
              },
              {
                "q": "What happens when a source rock passes beyond the oil window to greater depths and temperatures?",
                "opts": [
                  "It becomes immature again",
                  "It enters the gas window, where the remaining kerogen cracks into gas",
                  "It instantly turns into a reservoir rock",
                  "It loses all its organic matter without producing hydrocarbons"
                ],
                "c": 1,
                "e": "Beyond a certain thermal threshold, ongoing thermal cracking preferentially converts the remaining organic matter into gas: this is the gas window."
              },
              {
                "q": "Why is the \"timing\" factor (synchronization) essential in a petroleum system?",
                "opts": [
                  "It plays no role if the source rock is rich",
                  "The trap must exist before or during hydrocarbon migration in order to hold them",
                  "It only concerns the speed of drilling",
                  "It determines only the color of the produced oil"
                ],
                "c": 1,
                "e": "If the trap forms after migration has already occurred, the hydrocarbons have dispersed or reached the surface: without synchronization between generation, migration and trap formation, no accumulation can be preserved."
              }
            ]
          },
          {
            "title": "Conventional and unconventional resources",
            "content": "In a <strong>conventional</strong> deposit, hydrocarbons have migrated out of the source rock and accumulated in a porous and permeable reservoir rock, trapped beneath a seal — a classic vertical well is then enough to produce them. In <strong>unconventional</strong> resources (shale oil and shale gas), the hydrocarbons remain trapped directly within the source rock itself (often a very low-permeability clay or shale), which then acts as both source rock and reservoir. Producing them requires <strong>horizontal drilling</strong> to maximize contact with the layer, combined with <strong>hydraulic fracturing</strong> (injecting water, sand and additives under high pressure) which creates a network of artificial fractures to allow the fluids to flow. These techniques, developed at large scale notably in the Permian Basin (United States) or the Vaca Muerta formation (Argentina), have profoundly reshaped the global hydrocarbon market, while also raising environmental debates (water consumption, induced seismicity, wastewater management).",
            "svg": "<svg viewBox=\"0 0 300 210\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"210\" fill=\"#eaf2f5\" rx=\"8\"/>\n<line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"200\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n<text x=\"75\" y=\"18\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\">Conventional</text>\n<text x=\"225\" y=\"18\" font-size=\"8\" text-anchor=\"middle\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Unconventional</text>\n<rect x=\"10\" y=\"30\" width=\"130\" height=\"16\" fill=\"#4a4a4a\"/>\n<path d=\"M15 60 Q75 40 135 60 Q75 78 15 60 Z\" fill=\"#c8860d\"/>\n<rect x=\"10\" y=\"90\" width=\"130\" height=\"90\" fill=\"#2b2216\"/>\n<line x1=\"60\" y1=\"30\" x2=\"60\" y2=\"65\" stroke=\"#555\" stroke-width=\"4\"/>\n<text x=\"75\" y=\"150\" fill=\"#f0a050\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">source rock</text>\n<text x=\"75\" y=\"72\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">conventional reservoir</text>\n<rect x=\"160\" y=\"90\" width=\"130\" height=\"90\" fill=\"#2b2216\"/>\n<text x=\"225\" y=\"112\" fill=\"#f0a050\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">source rock = reservoir</text>\n<line x1=\"225\" y1=\"30\" x2=\"225\" y2=\"130\" stroke=\"#555\" stroke-width=\"4\"/>\n<line x1=\"180\" y1=\"130\" x2=\"270\" y2=\"130\" stroke=\"#555\" stroke-width=\"4\"/>\n<g stroke=\"#c0392b\" stroke-width=\"1.5\">\n<line x1=\"190\" y1=\"122\" x2=\"190\" y2=\"140\"/><line x1=\"205\" y1=\"122\" x2=\"205\" y2=\"140\"/>\n<line x1=\"245\" y1=\"122\" x2=\"245\" y2=\"140\"/><line x1=\"260\" y1=\"122\" x2=\"260\" y2=\"140\"/>\n</g>\n<text x=\"225\" y=\"160\" fill=\"#c0392b\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">induced fractures</text>\n<text x=\"75\" y=\"195\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">vertical well + trap</text>\n<text x=\"225\" y=\"195\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">horizontal drilling + fracturing</text>\n</svg>",
            "quiz": [
              {
                "q": "What is the fundamental difference between a conventional deposit and an unconventional shale-type deposit?",
                "opts": [
                  "In unconventional deposits, the source rock also acts as the reservoir, with no significant migration to a separate trap",
                  "Unconventional deposits never contain organic matter",
                  "Conventional deposits never require a cap rock",
                  "Unconventional deposits form only in deep sea environments"
                ],
                "c": 0,
                "e": "In shale-type unconventional resources, hydrocarbons remain trapped within the source rock itself, which has very low permeability, instead of having migrated to a separate reservoir rock as in a conventional deposit."
              },
              {
                "q": "Why is hydraulic fracturing necessary to produce shale gas or shale oil?",
                "opts": [
                  "To artificially increase the permeability of a naturally very low-permeability rock",
                  "To chemically transform gas into oil",
                  "To create the organic matter needed for generation",
                  "To completely eliminate the need to drill"
                ],
                "c": 0,
                "e": "Since the source rock of shale deposits has very low permeability, a network of artificial fractures must be created (by pressurized injection) to allow hydrocarbons to flow to the well."
              },
              {
                "q": "Why are horizontal drilling and hydraulic fracturing often combined when producing shale resources?",
                "opts": [
                  "Horizontal drilling maximizes the length of contact with the thin source layer, increasing the surface area exposed to the created fractures",
                  "Horizontal drilling is used only to reduce surface transport costs",
                  "This combination is used only for seismic exploration",
                  "Horizontal drilling removes the need for an organic-rich source rock"
                ],
                "c": 0,
                "e": "Since productive shale layers are often thin but laterally extensive, a horizontal well allows the wellbore to stay within the target layer much longer, increasing the total surface area treated by hydraulic fracturing."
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
    "title": "Petroleum Engineering",
    "desc": "Drilling, casing, BOP, well logs and completion: understanding how a petroleum well is built, secured and brought into production",
    "modules": [
      {
        "level": "Discovery",
        "icon": "🟢",
        "sections": [
          {
            "title": "Drilling a well: the rotary drilling principle",
            "content": "A drilling rig rotates a long string of steel pipe — the <strong>drill string</strong> — at the end of which a <strong>drill bit</strong> attacks the rock at depth. But rotation alone would not be enough: a fluid called <strong>drilling mud</strong> circulates in a closed loop, much like a circulatory system. It flows down the inside of the pipe, passes through the bit, then returns to the surface through the space between the pipe and the borehole wall (the <strong>annulus</strong>), carrying the rock cuttings with it. This mud actually performs <strong>four functions</strong> at once: carrying cuttings to the surface, controlling downhole pressure, cooling and lubricating the bit, and stabilizing the borehole walls.",
            "svg": "<svg viewBox=\"0 0 300 220\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"220\" fill=\"#eef2f0\" rx=\"8\"/><rect x=\"0\" y=\"90\" width=\"300\" height=\"130\" fill=\"#d9c9a3\"/><line x1=\"0\" y1=\"90\" x2=\"300\" y2=\"90\" stroke=\"#8a6a3e\" stroke-width=\"2\"/><polygon points=\"120,15 180,15 168,80 132,80\" fill=\"none\" stroke=\"#4a4a4a\" stroke-width=\"2\"/><rect x=\"140\" y=\"90\" width=\"24\" height=\"120\" fill=\"#6b6b6b\"/><line x1=\"152\" y1=\"80\" x2=\"152\" y2=\"205\" stroke=\"#2c2c2c\" stroke-width=\"5\"/><polygon points=\"144,205 160,205 152,218\" fill=\"#1a1a1a\"/><rect x=\"20\" y=\"150\" width=\"55\" height=\"32\" fill=\"#2c6e8a\" rx=\"4\"/><text x=\"47\" y=\"170\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Mud pump</text><rect x=\"225\" y=\"150\" width=\"60\" height=\"32\" fill=\"#8a9e5e\" rx=\"4\"/><text x=\"255\" y=\"167\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"white\" font-family=\"sans-serif\">Shale shaker</text><text x=\"255\" y=\"177\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"white\" font-family=\"sans-serif\">(mud return)</text><path d=\"M75 158 L140 158\" stroke=\"#2c6e8a\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#iefA1)\"/><path d=\"M164 158 L225 158\" stroke=\"#8b5a2b\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#iefA2)\"/><path d=\"M147 100 L147 178\" stroke=\"#2c6e8a\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#iefA1)\"/><path d=\"M159 178 L159 100\" stroke=\"#8b5a2b\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#iefA2)\"/><text x=\"105\" y=\"150\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#2c6e8a\" font-family=\"sans-serif\">clean mud</text><text x=\"195\" y=\"150\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#8b5a2b\" font-family=\"sans-serif\">mud + cuttings</text><defs><marker id=\"iefA1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#2c6e8a\"/></marker><marker id=\"iefA2\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#8b5a2b\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "What is the string of steel pipe connecting the surface to the drill bit called?",
                "opts": [
                  "The tubing",
                  "The drill string (pipe string)",
                  "The casing",
                  "The BOP"
                ],
                "c": 1,
                "e": "The drill string is the string of steel pipe that transmits rotation from the surface down to the drill bit at depth."
              },
              {
                "q": "How does mud loaded with rock cuttings return to the surface?",
                "opts": [
                  "Through the annulus, between the pipe and the borehole wall",
                  "Through a second, independent borehole",
                  "It never returns, it stays downhole",
                  "Through the inside of the pipe, just as it went down"
                ],
                "c": 0,
                "e": "The mud flows down the inside of the pipe, passes through the bit, then returns to the surface through the annulus, carrying the rock cuttings with it."
              },
              {
                "q": "Which statement correctly describes a function of drilling mud?",
                "opts": [
                  "It stabilizes the borehole walls and carries rock cuttings to the surface",
                  "It is used only to lubricate the pipe at the surface before drilling",
                  "It replaces the casing in shallow wells",
                  "It is only injected once drilling is complete"
                ],
                "c": 0,
                "e": "Among its four functions, the mud stabilizes the borehole walls and carries up the cuttings; it also cools the bit and helps control pressure."
              }
            ]
          },
          {
            "title": "Drilling fluids: mud, the driller's invisible ally",
            "content": "<strong>Drilling fluid</strong> (or \"mud\") is continuously pumped into the well during drilling: it returns to the surface carrying the <strong>rock cuttings</strong> cut by the bit, cools and lubricates the bit, and exerts a hydrostatic pressure that contains formation fluids to prevent an uncontrolled blowout. Its <strong>density</strong> is precisely adjusted: too low, and it fails to contain reservoir pressure; too high, and it can fracture the rock and cause mud losses. Water-based mud is the most common and the simplest to manage environmentally; oil-based mud offers better technical performance in certain difficult formations, at the cost of stricter waste management.",
            "quiz": [
              {
                "q": "What is the first role of drilling fluid as it returns to the surface?",
                "opts": [
                  "Replacing the well's casing",
                  "Carrying away the rock cuttings cut by the bit",
                  "Directly producing the oil",
                  "Measuring the reservoir temperature"
                ],
                "c": 1,
                "e": "Circulating continuously, drilling fluid returns to the surface carrying with it the rock cuttings cut by the bit, thereby continuously cleaning the bottom of the well."
              },
              {
                "q": "Why must drilling fluid density be precisely adjusted?",
                "opts": [
                  "For purely aesthetic reasons",
                  "To contain formation pressure without fracturing the rock through excessive pressure",
                  "Because it has no effect on well safety",
                  "To artificially speed up drilling with no other consequence"
                ],
                "c": 1,
                "e": "Too low a density fails to contain formation fluid pressure (blowout risk), while too high a density can fracture the rock and cause mud losses into the formation."
              },
              {
                "q": "What is the main advantage of water-based mud over oil-based mud?",
                "opts": [
                  "Better lubrication in every formation without exception",
                  "Simpler environmental management",
                  "An always higher cost",
                  "A density that cannot be adjusted"
                ],
                "c": 1,
                "e": "Water-based mud is generally simpler and cheaper to manage environmentally than oil-based mud, even though the latter sometimes offers better technical performance in difficult formations."
              }
            ]
          }
        ]
      },
      {
        "level": "High School / Prep",
        "icon": "🔵",
        "sections": [
          {
            "title": "Casing and cementing: building a solid well",
            "content": "Drilling proceeds in stages: after each interval, a steel pipe (the <strong>casing</strong>) is run into the hole and then <strong>cemented</strong> against the wall, before drilling continues deeper with a narrower diameter — hence the telescoping shape of the finished well. This strategy is not just about mechanical strength: each casing string isolates a problematic geological zone (an aquifer to protect, an unstable formation, an abnormally pressured zone) before drilling tackles the next one with a denser mud. The <strong>cement</strong>, pumped into the annulus between the casing and the rock, serves a dual purpose: it mechanically anchors the pipe and, above all, ensures <strong>isolation</strong> between the layers penetrated, preventing fluids from migrating from one formation to another along the well.",
            "svg": "<svg viewBox=\"0 0 260 260\" style=\"width:100%;max-width:260px;display:block;margin:12px auto\"><rect width=\"260\" height=\"260\" fill=\"#f4f0e6\" rx=\"8\"/><circle cx=\"130\" cy=\"130\" r=\"110\" fill=\"#c9b896\" stroke=\"#8a6a3e\" stroke-width=\"1\"/><circle cx=\"130\" cy=\"130\" r=\"80\" fill=\"#9aa89a\" stroke=\"#5c6b5c\" stroke-width=\"1\"/><circle cx=\"130\" cy=\"130\" r=\"63\" fill=\"#5c5c5c\" stroke=\"#2c2c2c\" stroke-width=\"1\"/><circle cx=\"130\" cy=\"130\" r=\"50\" fill=\"#2c6e8a\"/><line x1=\"130\" y1=\"130\" x2=\"232\" y2=\"70\" stroke=\"#3b2a1a\" stroke-width=\"0.8\"/><text x=\"175\" y=\"55\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Formation (rock)</text><line x1=\"130\" y1=\"130\" x2=\"200\" y2=\"196\" stroke=\"#3b2a1a\" stroke-width=\"0.8\"/><text x=\"205\" y=\"210\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Cement</text><line x1=\"130\" y1=\"130\" x2=\"180\" y2=\"213\" stroke=\"#3b2a1a\" stroke-width=\"0.8\"/><text x=\"185\" y=\"228\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Casing (steel)</text><text x=\"130\" y=\"133\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Fluid</text><text x=\"130\" y=\"20\" text-anchor=\"middle\" font-size=\"8\" fill=\"#3b2a1a\" font-family=\"sans-serif\" font-weight=\"bold\">Radial cross-section of the cemented well</text></svg>",
            "quiz": [
              {
                "q": "What is pumped into the annulus between the casing and the borehole wall?",
                "opts": [
                  "Compressed air",
                  "Cement",
                  "Sized sand alone",
                  "Light mud only"
                ],
                "c": 1,
                "e": "Cement is pumped into the annulus between the casing and the formation; it anchors the pipe and ensures isolation between the layers penetrated."
              },
              {
                "q": "What is the main benefit of the telescoping casing strategy (decreasing diameter with depth)?",
                "opts": [
                  "Reducing the total weight of the drilling rig",
                  "Successively isolating problematic geological zones before continuing deeper with a suitable mud",
                  "Allowing several drill bits to be installed at the same time",
                  "Avoiding the need to cement the well"
                ],
                "c": 1,
                "e": "Each casing string isolates a risky zone (aquifer, unstable formation, abnormal pressure) encountered so far, before drilling continues deeper with a mud density suited to the next zone."
              },
              {
                "q": "What risk does cementing help prevent between two formations crossed by the well?",
                "opts": [
                  "Fluid migration from one formation to another along the well",
                  "An increase in subsurface temperature",
                  "Kerogen formation inside the casing",
                  "Corrosion of the drill bit"
                ],
                "c": 0,
                "e": "A well-distributed cement job creates a continuous, tight barrier that prevents fluids from flowing vertically along the casing, from one formation to another."
              }
            ]
          },
          {
            "title": "Well control: the BOP and a culture of safety",
            "content": "<strong>Well control</strong> first relies on a balance of pressures: as long as the pressure exerted by the mud column (which depends on its density) remains greater than the pressure of the fluids contained in the rock, no formation fluid can enter the well — this is the <strong>primary barrier</strong>. If this balance is upset (a more highly pressured formation than expected, mud losses...), an uncontrolled influx of fluid called a <strong>kick</strong> can occur. The <strong>BOP</strong> (Blowout Preventer), a stack of hydraulic valves installed at the wellhead, then serves as the <strong>secondary barrier</strong>: it can seal off the annulus completely, or even shear and seal the well within seconds. This <strong>independent double-barrier</strong> principle, verified before any sensitive operation, lies at the heart of the industry's safety culture — a reminder that the margin for error, in this line of work, is slim.",
            "svg": "<svg viewBox=\"0 0 220 260\" style=\"width:100%;max-width:220px;display:block;margin:12px auto\"><rect width=\"220\" height=\"260\" fill=\"#eaf2f5\" rx=\"8\"/><line x1=\"0\" y1=\"40\" x2=\"220\" y2=\"40\" stroke=\"#8a6a3e\" stroke-width=\"2\"/><text x=\"110\" y=\"30\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Drill floor</text><rect x=\"100\" y=\"10\" width=\"20\" height=\"230\" fill=\"#2c2c2c\"/><rect x=\"55\" y=\"60\" width=\"110\" height=\"35\" fill=\"#c0392b\" stroke=\"#7a1f16\" stroke-width=\"1.5\"/><text x=\"110\" y=\"81\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Annular preventer</text><rect x=\"55\" y=\"100\" width=\"110\" height=\"35\" fill=\"#8b8b8b\" stroke=\"#4a4a4a\" stroke-width=\"1.5\"/><text x=\"110\" y=\"121\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Pipe rams</text><rect x=\"55\" y=\"140\" width=\"110\" height=\"35\" fill=\"#4a4a4a\" stroke=\"#1a1a1a\" stroke-width=\"1.5\"/><text x=\"110\" y=\"161\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"white\" font-family=\"sans-serif\">Blind rams</text><rect x=\"55\" y=\"180\" width=\"110\" height=\"30\" fill=\"#2c6e8a\" stroke=\"#1a3a5c\" stroke-width=\"1.5\"/><text x=\"110\" y=\"199\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">Wellhead</text><line x1=\"35\" y1=\"117\" x2=\"55\" y2=\"117\" stroke=\"#c0392b\" stroke-width=\"2\" marker-end=\"url(#iefB1)\"/><line x1=\"185\" y1=\"117\" x2=\"165\" y2=\"117\" stroke=\"#c0392b\" stroke-width=\"2\" marker-end=\"url(#iefB1)\"/><text x=\"110\" y=\"240\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Closes within seconds in the event of a kick</text><defs><marker id=\"iefB1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#c0392b\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "What does the \"primary barrier\" represent in the control of a well being drilled?",
                "opts": [
                  "The BOP, kept closed at all times during drilling",
                  "The hydrostatic pressure of the mud column, greater than the formation pressure",
                  "The production casing",
                  "The tubing installed once the well is put into production"
                ],
                "c": 1,
                "e": "The primary barrier is the balance of pressures: the mud density is chosen so that its hydrostatic pressure exceeds the pressure of the formation fluids."
              },
              {
                "q": "What happens during a \"kick\"?",
                "opts": [
                  "An uncontrolled influx of formation fluid enters the well because the pressure balance has been upset",
                  "The drill bit automatically returns to the surface",
                  "The mud becomes denser without any intervention",
                  "The casing expands due to temperature"
                ],
                "c": 0,
                "e": "A kick occurs when the formation pressure locally exceeds the pressure exerted by the mud, allowing formation fluid to enter the well."
              },
              {
                "q": "Why is the independent double-barrier principle (mud + BOP) a central safety principle in drilling?",
                "opts": [
                  "It ensures that a single failure is not enough to cause a major accident",
                  "It allows drilling twice as fast",
                  "It removes the need to cement the casing",
                  "It is used only to reduce drilling costs"
                ],
                "c": 0,
                "e": "By requiring two independent barriers (control by the mud, then the BOP as backup), the industry ensures that a single failure does not directly lead to a major accident."
              }
            ]
          }
        ]
      },
      {
        "level": "Bachelor's",
        "icon": "🟠",
        "sections": [
          {
            "title": "Well logging: reading the subsurface through a cable",
            "content": "Once the well is drilled, measurement tools are lowered on a cable (or built into the drill string) to continuously record the physical properties of the rocks penetrated: these are <strong>well logs</strong>. The <strong>gamma-ray</strong> log measures the natural radioactivity of the rocks, higher in clays than in clean sandstones or carbonates — it helps distinguish reservoir layers from impermeable barriers. <strong>Resistivity</strong> exploits an essential physical contrast: salt water conducts electric current well, whereas oil and gas are insulators; a highly resistive zone within a porous reservoir is therefore a strong signal of hydrocarbon presence. Finally, the <strong>neutron</strong> and <strong>density</strong> tools, combined, allow the <strong>total porosity</strong> of the rock to be estimated, i.e. its storage capacity. Overlaid at the same depth, these measurements form the well's petrophysical identity card.",
            "svg": "<svg viewBox=\"0 0 280 220\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"220\" fill=\"#f2ece0\" rx=\"8\"/><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"200\" stroke=\"#555\" stroke-width=\"1\"/><text x=\"20\" y=\"18\" font-size=\"6.5\" fill=\"#555\" font-family=\"sans-serif\">Depth</text><line x1=\"150\" y1=\"20\" x2=\"150\" y2=\"200\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><text x=\"90\" y=\"16\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Gamma-ray</text><text x=\"215\" y=\"16\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Resistivity</text><rect x=\"40\" y=\"95\" width=\"110\" height=\"35\" fill=\"#e8c988\" opacity=\"0.5\"/><rect x=\"150\" y=\"95\" width=\"110\" height=\"35\" fill=\"#e8c988\" opacity=\"0.5\"/><path d=\"M55 25 C70 45 75 70 60 95 C50 115 75 140 65 165 C58 180 70 195 62 200\" stroke=\"#2c6e8a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M235 25 C220 50 225 75 200 95 C190 112 245 125 232 150 C225 165 240 185 228 200\" stroke=\"#c0392b\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"105\" y=\"115\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#7a1f16\" font-family=\"sans-serif\" font-weight=\"bold\">Reservoir zone</text><text x=\"105\" y=\"212\" text-anchor=\"middle\" font-size=\"6\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Low GR + high resistivity</text></svg>",
            "quiz": [
              {
                "q": "What does the gamma-ray tool mainly measure in well logging?",
                "opts": [
                  "The natural radioactivity of the rocks, useful for distinguishing clays from clean reservoirs",
                  "The temperature of the fluid in the well",
                  "The rotation speed of the drill bit",
                  "The salinity of the formation water"
                ],
                "c": 0,
                "e": "The gamma-ray log records the natural radioactivity of the rocks, which is higher in clays, allowing clean reservoir layers to be identified."
              },
              {
                "q": "Why is high resistivity in a porous reservoir a good indicator of hydrocarbon presence?",
                "opts": [
                  "Because oil and gas are poor conductors, whereas salt water conducts current well",
                  "Because oil is naturally radioactive",
                  "Because resistivity directly measures the porosity of the rock",
                  "Because hydrocarbons increase the density of the rock"
                ],
                "c": 0,
                "e": "Salt water, a good conductor, gives a low resistivity; conversely, a porous zone saturated with hydrocarbons (insulators) shows a markedly higher resistivity."
              },
              {
                "q": "What are the neutron and density tools used together for?",
                "opts": [
                  "To estimate the total porosity of the rock",
                  "To measure the drilling rate",
                  "To detect corroded casing",
                  "To calculate the exact depth of the well"
                ],
                "c": 0,
                "e": "Combined, the neutron and density measurements allow the total porosity of the rock to be estimated, i.e. its ability to store fluids."
              }
            ]
          },
          {
            "title": "Completion: perforating and bringing the well into production",
            "content": "Once the production casing is cemented across the reservoir, the reservoir remains isolated from the well by a wall of steel and cement: a path must therefore be created. <strong>Perforating charges</strong> are lowered into the well and then fired: they punch through the casing and cement, and penetrate a few centimeters to a few tens of centimeters into the reservoir rock, creating <strong>perforation tunnels</strong> that finally put the reservoir in direct communication with the well. If reservoir pressure alone is enough to lift the fluids to the surface, the well produces by <strong>natural flow</strong>. But often, especially as pressure declines over time, an <strong>artificial lift</strong> system becomes necessary: a mechanical pump (such as the beam pump, with its visible rocking motion at the surface) or gas injection into the tubing (<strong>gas lift</strong>, which lightens the fluid column) can then maintain, or even revive, production.",
            "svg": "<svg viewBox=\"0 0 280 200\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"200\" fill=\"#eef2f0\" rx=\"8\"/><line x1=\"0\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"#8a6a3e\" stroke-width=\"2\"/><polygon points=\"150,170 170,60 190,170\" fill=\"#8b8b8b\"/><circle cx=\"170\" cy=\"60\" r=\"5\" fill=\"#2c2c2c\"/><line x1=\"70\" y1=\"45\" x2=\"230\" y2=\"75\" stroke=\"#4a4a4a\" stroke-width=\"6\"/><path d=\"M55,40 Q40,55 55,70 L70,70 L70,45 Z\" fill=\"#2c2c2c\"/><line x1=\"62\" y1=\"70\" x2=\"62\" y2=\"150\" stroke=\"#2c2c2c\" stroke-width=\"4\"/><rect x=\"52\" y=\"150\" width=\"20\" height=\"20\" fill=\"#2c6e8a\"/><rect x=\"215\" y=\"65\" width=\"30\" height=\"35\" fill=\"#5c3d1e\"/><rect x=\"150\" y=\"150\" width=\"40\" height=\"20\" fill=\"#c0392b\"/><text x=\"62\" y=\"30\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Horse head</text><text x=\"62\" y=\"185\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Wellhead</text><text x=\"230\" y=\"112\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Counterweight</text><text x=\"170\" y=\"185\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Motor / gearbox</text><text x=\"140\" y=\"15\" text-anchor=\"middle\" font-size=\"8\" fill=\"#3b2a1a\" font-family=\"sans-serif\" font-weight=\"bold\">Beam pump (pumpjack)</text></svg>",
            "quiz": [
              {
                "q": "What is the role of perforating charges during well completion?",
                "opts": [
                  "Creating tunnels through the casing and cement to connect the reservoir to the well",
                  "Permanently cementing the production casing",
                  "Measuring the resistivity of the reservoir rock",
                  "Replacing the drill bit to deepen the well"
                ],
                "c": 0,
                "e": "Perforating charges punch through the casing and cement and penetrate into the rock, creating the tunnels through which hydrocarbons can reach the well."
              },
              {
                "q": "When does a well produce by \"natural flow\"?",
                "opts": [
                  "When reservoir pressure alone is enough to lift the fluids to the surface",
                  "When the BOP remains closed at all times",
                  "When drilling mud is still circulating in the well",
                  "Only during the seismic exploration phase"
                ],
                "c": 0,
                "e": "As long as reservoir pressure exceeds the pressure needed to push fluids up to the surface, no mechanical assistance is needed: this is natural flow."
              },
              {
                "q": "What is the principle behind gas lift as an artificial-lift method?",
                "opts": [
                  "Injecting gas into the tubing to lighten the fluid column and help it rise",
                  "Injecting additional cement into the casing",
                  "Replacing the drilling mud with gas",
                  "Increasing atmospheric pressure at the surface"
                ],
                "c": 0,
                "e": "By injecting gas into the tubing, the average density of the fluid column is reduced, which lowers the pressure needed to lift it to the surface."
              }
            ]
          }
        ]
      },
      {
        "level": "Master's / Engineering",
        "icon": "🟣",
        "sections": [
          {
            "title": "Horizontal drilling and multistage completion: engineering reservoir contact",
            "content": "Unlike a vertical well, a horizontal well must first be <strong>built</strong> along a trajectory: after a vertical section, a curved section (the <strong>build-up</strong>) progressively rotates the inclination until it reaches horizontal at the entry point into the target layer (the <strong>landing</strong>), before following that layer for several kilometers along the <strong>horizontal lateral</strong>. This lateral is then divided into several dozen <strong>stages</strong> treated successively, generally from the far end of the well toward the wellhead (<strong>toe-to-heel</strong>): a common method, <strong>plug-and-perf</strong>, consists of isolating each stage with a plug, perforating a new cluster, then injecting the water + sand (<strong>proppant</strong>) + additives mixture at high pressure before moving on to the next stage. Alternative sliding-sleeve systems, actuated by ball or by tool, allow certain stages to be treated without repeated perforation. Once in place, the proppant keeps the fractures open after the pressure drops, ensuring a durable conductive path to the well.",
            "svg": "<svg viewBox=\"0 0 300 170\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"170\" fill=\"#f2ece0\" rx=\"8\"/><rect x=\"15\" y=\"55\" width=\"270\" height=\"30\" fill=\"#5c5c5c\"/><line x1=\"15\" y1=\"55\" x2=\"15\" y2=\"85\" stroke=\"#2c2c2c\" stroke-width=\"2\"/><line x1=\"69\" y1=\"50\" x2=\"69\" y2=\"90\" stroke=\"#c0392b\" stroke-width=\"3\"/><line x1=\"123\" y1=\"50\" x2=\"123\" y2=\"90\" stroke=\"#c0392b\" stroke-width=\"3\"/><line x1=\"177\" y1=\"50\" x2=\"177\" y2=\"90\" stroke=\"#c0392b\" stroke-width=\"3\"/><line x1=\"231\" y1=\"50\" x2=\"231\" y2=\"90\" stroke=\"#c0392b\" stroke-width=\"3\"/><g stroke=\"#e8c988\" stroke-width=\"2\"><line x1=\"40\" y1=\"60\" x2=\"40\" y2=\"80\"/><line x1=\"48\" y1=\"60\" x2=\"48\" y2=\"80\"/><line x1=\"94\" y1=\"60\" x2=\"94\" y2=\"80\"/><line x1=\"102\" y1=\"60\" x2=\"102\" y2=\"80\"/><line x1=\"148\" y1=\"60\" x2=\"148\" y2=\"80\"/><line x1=\"156\" y1=\"60\" x2=\"156\" y2=\"80\"/><line x1=\"202\" y1=\"60\" x2=\"202\" y2=\"80\"/><line x1=\"210\" y1=\"60\" x2=\"210\" y2=\"80\"/><line x1=\"256\" y1=\"60\" x2=\"256\" y2=\"80\"/><line x1=\"264\" y1=\"60\" x2=\"264\" y2=\"80\"/></g><text x=\"42\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 5</text><text x=\"96\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 4</text><text x=\"150\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 3</text><text x=\"204\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 2</text><text x=\"258\" y=\"105\" text-anchor=\"middle\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Stage 1</text><path d=\"M20 130 L280 130\" stroke=\"#4a4a4a\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#iefC1)\"/><text x=\"40\" y=\"145\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Toe (far end of the lateral)</text><text x=\"210\" y=\"145\" font-size=\"7\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Heel (toward the wellhead)</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" font-size=\"8\" fill=\"#3b2a1a\" font-family=\"sans-serif\" font-weight=\"bold\">Multistage completion (plugs + perforated clusters)</text><defs><marker id=\"iefC1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 z\" fill=\"#4a4a4a\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "What does the \"landing\" point refer to in the construction of a horizontal well?",
                "opts": [
                  "The point where the well reaches horizontal at the entry into the target layer",
                  "The point where the drill bit first touches the bottom of the well",
                  "The point where the BOP is installed",
                  "The point where cementing of the surface casing begins"
                ],
                "c": 0,
                "e": "The landing point corresponds to the point, after the curved build-up section, where the trajectory becomes horizontal at the entry into the targeted reservoir layer."
              },
              {
                "q": "In the \"plug-and-perf\" method, what is done before injecting the water/sand/additives mixture for a new stage?",
                "opts": [
                  "The previous stage is isolated with a plug, then a new cluster is perforated",
                  "The casing is completely removed from the well",
                  "The PDC bit is replaced with a tricone bit",
                  "The well is permanently sealed with the BOP"
                ],
                "c": 0,
                "e": "Each stage is treated in isolation: a plug separates the already-fractured stage from the rest of the well, then a new cluster is perforated before the next injection."
              },
              {
                "q": "What is the role of the proppant (sand or ceramic) injected during fracturing?",
                "opts": [
                  "Keeping the fractures open after the pressure drops, to ensure a conductive path",
                  "Cementing the production casing",
                  "Replacing the drilling mud during horizontal drilling",
                  "Measuring the resistivity of the reservoir"
                ],
                "c": 0,
                "e": "Without proppant, the fractures created under pressure would close again once the pressure is released; the proppant keeps them open to allow hydrocarbons to flow through over the long term."
              }
            ]
          },
          {
            "title": "From performance to integrity: IPR, skin effect and risk culture",
            "content": "For a production engineer, the central question is: what flow rate can be achieved at what bottomhole pressure? The relationship between the two, a decreasing curve, is called the <strong>IPR</strong> (Inflow Performance Relationship): the lower the bottomhole pressure is driven by producing harder, the higher the flow rate rises, up to a theoretical maximum reached at zero bottomhole pressure, the <strong>AOF</strong> (Absolute Open Flow). A well whose immediate vicinity is damaged (deposits, mud invasion, mobilized fines) shows an additional <strong>skin effect</strong>: for the same flow rate, the bottomhole pressure must then be lowered further than in a \"clean\" well, which on the IPR curve translates into a systematically lower flow rate at a given pressure. This performance, however, is only part of the equation: a well that produces well but whose <strong>barriers</strong> (casing, cement, plugs, wellhead) are no longer monitored over time becomes a liability. <strong>Well integrity</strong>, checked throughout its entire lifetime, from drilling to final abandonment, remains, in an industry where a single failure can have serious consequences, just as important as its production performance.",
            "svg": "<svg viewBox=\"0 0 280 200\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"200\" fill=\"#f2ece0\" rx=\"8\"/><line x1=\"45\" y1=\"20\" x2=\"45\" y2=\"170\" stroke=\"#555\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"170\" x2=\"260\" y2=\"170\" stroke=\"#555\" stroke-width=\"1.2\"/><text x=\"12\" y=\"28\" font-size=\"6.5\" fill=\"#555\" font-family=\"sans-serif\">Pwf</text><text x=\"235\" y=\"185\" font-size=\"6.5\" fill=\"#555\" font-family=\"sans-serif\">Flow rate Q</text><path d=\"M45 30 Q140 60 240 165\" stroke=\"#2c6e8a\" stroke-width=\"2\" fill=\"none\"/><path d=\"M45 30 Q100 70 160 165\" stroke=\"#c0392b\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4,2\"/><circle cx=\"45\" cy=\"30\" r=\"3\" fill=\"#3b2a1a\"/><text x=\"75\" y=\"25\" font-size=\"6.5\" fill=\"#3b2a1a\" font-family=\"sans-serif\">Reservoir pressure (Pres)</text><text x=\"195\" y=\"158\" font-size=\"6.5\" fill=\"#2c6e8a\" font-family=\"sans-serif\">well without skin</text><text x=\"115\" y=\"148\" font-size=\"6.5\" fill=\"#c0392b\" font-family=\"sans-serif\">with skin (positive S)</text><text x=\"235\" y=\"178\" font-size=\"6.5\" fill=\"#3b2a1a\" font-family=\"sans-serif\">AOF</text></svg>",
            "quiz": [
              {
                "q": "What does the IPR (Inflow Performance Relationship) curve of a producing well represent?",
                "opts": [
                  "The relationship between the flow rate produced and the bottomhole pressure, generally decreasing",
                  "The relationship between well depth and reservoir temperature",
                  "The relationship between mud density and drilling rate",
                  "The relationship between resistivity and reservoir porosity"
                ],
                "c": 0,
                "e": "The IPR relates the produced flow rate to the bottomhole pressure needed to achieve it: the lower this pressure is driven, the higher the flow rate rises, up to the AOF."
              },
              {
                "q": "How does a positive skin effect show up on the IPR curve?",
                "opts": [
                  "For the same bottomhole pressure, the resulting flow rate is lower than that of an undamaged well",
                  "The theoretical maximum flow rate (AOF) becomes infinite",
                  "The IPR curve becomes a horizontal straight line",
                  "The well systematically produces more than a clean well"
                ],
                "c": 0,
                "e": "A positive skin adds an extra pressure drop near the wellbore: to reach the same flow rate, the bottomhole pressure must be lowered further, which pulls the IPR curve downward."
              },
              {
                "q": "Why must well integrity be monitored throughout its entire lifetime, and not only during drilling?",
                "opts": [
                  "Because the barriers (casing, cement, plugs) can degrade over time and pose a risk if they are no longer reliable",
                  "Because a well's IPR performance never changes over time",
                  "Because the BOP remains installed permanently after production starts",
                  "Because regulations only require a check when the well is abandoned"
                ],
                "c": 0,
                "e": "A well's physical barriers can degrade over the years (corrosion, cement cracking); their continuous monitoring is an integral part of the safety culture, all the way through to well abandonment."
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
    "title": "Geotechnical Engineering",
    "desc": "Foundations, slope stability, geotechnical tests and ground support: applying geology to construction and underground structures",
    "modules": [
      {
        "level": "Discovery",
        "icon": "🟢",
        "sections": [
          {
            "title": "Soil and rock: knowing the ground before you build",
            "content": "Before drawing up the plans for a building, a bridge or a tunnel, the geotechnical engineer must answer a simple question: <strong>will the ground hold</strong>? That is the role of the geotechnical investigation, a kind of health check of the subsurface carried out with borings and soundings before the first strike of the shovel. Two broad families of ground behave very differently under load. A <strong>loose soil</strong> (sand, clay, silt) is made of grains or particles that are weakly bonded to one another: it can compress and settle progressively under the weight of a building. A <strong>hard rock</strong> (granite, compact limestone) resists compression much better, but it may be crossed by fractures that locally weaken the rock mass. Skipping this step can be very costly: a poorly founded building can crack, tilt, or even collapse, years after it was built.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#f2ece0\" rx=\"8\"/><line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"195\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"75\" y=\"16\" fill=\"#5c3d1e\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Loose soil</text><text x=\"225\" y=\"16\" fill=\"#4a4a4a\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Hard rock</text><rect x=\"10\" y=\"130\" width=\"130\" height=\"60\" fill=\"#c9b896\"/><rect x=\"160\" y=\"130\" width=\"130\" height=\"60\" fill=\"#8a8a8a\"/><g transform=\"translate(60,130) rotate(8)\"><rect x=\"-20\" y=\"-90\" width=\"40\" height=\"90\" fill=\"#b8933a\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><line x1=\"-20\" y1=\"-60\" x2=\"20\" y2=\"-50\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><line x1=\"-20\" y1=\"-30\" x2=\"20\" y2=\"-18\" stroke=\"#c0392b\" stroke-width=\"1.5\"/></g><rect x=\"205\" y=\"40\" width=\"40\" height=\"90\" fill=\"#7fb8cc\" stroke=\"#2c6e8a\" stroke-width=\"1\"/><text x=\"75\" y=\"185\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">settlement → tilting, cracking</text><text x=\"225\" y=\"185\" fill=\"#2b2b2b\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">good bearing capacity, stable structure</text></svg>",
            "quiz": [
              {
                "q": "What does a geotechnical investigation carried out before construction allow you to do?",
                "opts": [
                  "Determine the color of the materials to be used",
                  "Assess whether the site's soil and rock will be able to support the planned structure",
                  "Set the sale price of the land",
                  "Entirely replace the architectural plans"
                ],
                "c": 1,
                "e": "The geotechnical investigation involves sounding and boring the ground before construction to check that the soil and rock can durably support the structure, without excessive settlement or failure."
              },
              {
                "q": "What is the main difference in behavior between a loose soil and a hard rock under load?",
                "opts": [
                  "Loose soil can settle progressively, while hard rock resists better but may be fractured",
                  "Loose soil is always stronger than hard rock",
                  "Hard rock settles faster than loose soil",
                  "Both always behave in a strictly identical way"
                ],
                "c": 0,
                "e": "A loose soil (sand, clay) compresses and settles under the weight of a construction, while a hard rock resists compression much better but may contain fractures that weaken it."
              },
              {
                "q": "What can happen if you build without a geotechnical investigation on poorly identified ground?",
                "opts": [
                  "Nothing, the weight of the building has no influence on the ground",
                  "The building can settle, tilt or crack over time",
                  "The ground automatically becomes stronger after construction",
                  "The building immediately changes color"
                ],
                "c": 1,
                "e": "Without prior ground investigation, a building placed on ground with poor bearing capacity can undergo differential settlement that causes tilting and cracking, sometimes years after the end of construction."
              }
            ]
          },
          {
            "title": "Geotechnical site investigation: boreholes and in-situ tests",
            "content": "Before any construction project, a <strong>geotechnical site investigation</strong> characterizes the soil and subsurface at the site. It combines <strong>boreholes</strong> — cored (continuous samples brought up intact) or destructive (real-time analysis of drilling parameters) — with <strong>in-situ tests</strong> performed directly in the ground, such as the <strong>penetrometer</strong> (which measures soil resistance to a probe being pushed in) or the <strong>pressuremeter</strong> (which measures soil deformability under laterally applied pressure). This data, supplemented by laboratory tests on the collected samples, allows engineers to choose a suitable foundation type and anticipate risks (settlement, landslides, liquefaction) before the first shovel even hits the ground.",
            "quiz": [
              {
                "q": "What is the difference between a cored borehole and a destructive borehole?",
                "opts": [
                  "The cored one brings up continuous, intact samples; the destructive one analyzes drilling parameters in real time",
                  "The destructive one is always more accurate than the cored one",
                  "They are two names for the same method",
                  "Coring can only be done in rock, never in soil"
                ],
                "c": 0,
                "e": "A cored borehole collects continuous, intact samples of the ground, while a destructive borehole destroys the rock or soil it passes through and only provides information through recorded drilling parameters."
              },
              {
                "q": "What does a penetrometer test measure?",
                "opts": [
                  "The soil temperature at depth",
                  "The soil's resistance to a probe being pushed in",
                  "The chemical composition of groundwater",
                  "The speed of seismic waves"
                ],
                "c": 1,
                "e": "The penetrometer measures the resistance the soil offers to a probe (static or dynamic) being pushed in, giving a quick indication of bearing capacity and soil consistency with depth."
              },
              {
                "q": "Why is a geotechnical site investigation carried out before a construction project?",
                "opts": [
                  "Only to comply with an administrative formality with no real technical use",
                  "To choose a suitable foundation type and anticipate geotechnical risks",
                  "Because the law requires it in every country without exception",
                  "To entirely replace laboratory testing"
                ],
                "c": 1,
                "e": "A geotechnical site investigation provides the data needed to design foundations and anticipate risks such as settlement, landslides, or liquefaction, before work begins."
              }
            ]
          }
        ]
      },
      {
        "level": "High School / Prep",
        "icon": "🔵",
        "sections": [
          {
            "title": "Shallow or deep foundations: where to transfer the load?",
            "content": "A foundation has a simple but essential role: distribute the weight of a structure onto the ground without exceeding its bearing capacity. When the layers near the surface are strong enough, <strong>shallow foundations</strong> are used (isolated or strip footings, raft foundations): they widen the base of the structure to spread the load over a larger area of soil, somewhat like snowshoes that keep you from sinking in. When the surface soil is too compressible or too weak, engineers go deeper with <strong>deep foundations</strong>, most often <strong>piles</strong>: long elements driven or drilled down to a resistant layer, which transfer the load through <strong>end bearing</strong> (direct support on a hard layer) and through <strong>skin friction</strong> along the shaft. The choice between these two solutions depends directly on what the geotechnical investigation reveals.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#eef2ee\" rx=\"8\"/><line x1=\"150\" y1=\"8\" x2=\"150\" y2=\"196\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"75\" y=\"18\" fill=\"#2c6e8a\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Shallow foundation</text><text x=\"225\" y=\"18\" fill=\"#5c3d1e\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Deep foundation (pile)</text><rect x=\"10\" y=\"50\" width=\"130\" height=\"140\" fill=\"#dccdae\"/><rect x=\"45\" y=\"48\" width=\"60\" height=\"12\" fill=\"#6b6b6b\"/><line x1=\"75\" y1=\"20\" x2=\"75\" y2=\"46\" stroke=\"#1e1a14\" stroke-width=\"2\" marker-end=\"url(#eiA)\"/><path d=\"M40 62 Q75 110 110 62\" fill=\"none\" stroke=\"#2c6e8a\" stroke-width=\"1.3\" stroke-dasharray=\"3,2\"/><path d=\"M25 62 Q75 140 125 62\" fill=\"none\" stroke=\"#2c6e8a\" stroke-width=\"1\" stroke-dasharray=\"3,2\" opacity=\"0.55\"/><text x=\"75\" y=\"180\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">load spread over a wide base</text><rect x=\"160\" y=\"50\" width=\"130\" height=\"100\" fill=\"#dccdae\"/><rect x=\"160\" y=\"150\" width=\"130\" height=\"40\" fill=\"#4a4030\"/><rect x=\"218\" y=\"60\" width=\"14\" height=\"90\" fill=\"#6b6b6b\"/><line x1=\"225\" y1=\"20\" x2=\"225\" y2=\"58\" stroke=\"#1e1a14\" stroke-width=\"2\" marker-end=\"url(#eiA)\"/><line x1=\"218\" y1=\"95\" x2=\"206\" y2=\"88\" stroke=\"#8B6914\" stroke-width=\"1.3\" marker-end=\"url(#eiB)\"/><line x1=\"232\" y1=\"95\" x2=\"244\" y2=\"88\" stroke=\"#8B6914\" stroke-width=\"1.3\" marker-end=\"url(#eiB)\"/><line x1=\"218\" y1=\"130\" x2=\"206\" y2=\"123\" stroke=\"#8B6914\" stroke-width=\"1.3\" marker-end=\"url(#eiB)\"/><line x1=\"232\" y1=\"130\" x2=\"244\" y2=\"123\" stroke=\"#8B6914\" stroke-width=\"1.3\" marker-end=\"url(#eiB)\"/><text x=\"225\" y=\"180\" fill=\"white\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">skin friction + end bearing</text><defs><marker id=\"eiA\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 Z\" fill=\"#1e1a14\"/></marker><marker id=\"eiB\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 Z\" fill=\"#8B6914\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "When is a shallow foundation (footing) preferred over a deep foundation?",
                "opts": [
                  "When the soil near the surface is strong enough to carry the load",
                  "When there is no soil at all beneath the building",
                  "Only for buildings taller than 50 stories",
                  "When the construction budget is unlimited"
                ],
                "c": 0,
                "e": "A shallow foundation is only suitable if the soil layers near the surface have sufficient bearing capacity; otherwise, deep foundations with piles are needed."
              },
              {
                "q": "How does a pile transfer a building's load to the surrounding ground?",
                "opts": [
                  "Only through its base, never through its sides",
                  "Through skin friction along the shaft and end bearing at the tip",
                  "By floating freely in the ground with no contact at all",
                  "By pumping water out of the surrounding ground"
                ],
                "c": 1,
                "e": "A pile carries the load in two complementary ways: the skin friction mobilized along its shaft, and the direct bearing of its tip on a resistant layer at depth."
              },
              {
                "q": "Why is a footing widened relative to the structure it supports?",
                "opts": [
                  "For aesthetic reasons only",
                  "To spread the load over a larger area of soil and reduce the transmitted pressure",
                  "To prevent any groundwater circulation",
                  "Because regulations require it for no technical reason"
                ],
                "c": 1,
                "e": "By widening the base in contact with the ground, the footing spreads the weight of the structure over a larger surface area, which reduces the pressure exerted on each point of the soil."
              }
            ]
          },
          {
            "title": "Classifying soils: grain size and plasticity",
            "content": "To describe a soil, the geotechnical engineer starts by looking at the size of its particles: from <strong>gravels</strong> and <strong>sands</strong> (grains visible to the naked eye, so-called coarse-grained soils) to <strong>silts</strong> and <strong>clays</strong> (microscopic particles, so-called fine-grained soils). This grain-size distribution already governs a great deal: a sand drains water well and settles quickly, while a clay retains it and settles more slowly but over a much longer period. For fine-grained soils, a second criterion is added: <strong>plasticity</strong>, meaning the soil's ability to deform without breaking when it contains water, somewhat like wet modeling clay compared to dry sand that crumbles between your fingers. The <strong>Atterberg limits</strong> define the water contents that mark the transition from a solid state to a plastic state, then to a liquid state, and allow the plasticity of two clays to be compared objectively.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"190\" fill=\"#f4f0e6\" rx=\"8\"/><text x=\"150\" y=\"14\" fill=\"#3b2a1a\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Grain size: from coarse to fine grains</text><rect x=\"10\" y=\"24\" width=\"70\" height=\"60\" fill=\"#e8dcc0\"/><rect x=\"80\" y=\"24\" width=\"70\" height=\"60\" fill=\"#e2d6ba\"/><rect x=\"150\" y=\"24\" width=\"70\" height=\"60\" fill=\"#d8c8a8\"/><rect x=\"220\" y=\"24\" width=\"70\" height=\"60\" fill=\"#c8a878\"/><circle cx=\"30\" cy=\"55\" r=\"9\" fill=\"#8a8a8a\"/><circle cx=\"55\" cy=\"60\" r=\"7\" fill=\"#8a8a8a\"/><circle cx=\"100\" cy=\"55\" r=\"4.5\" fill=\"#b8933a\"/><circle cx=\"118\" cy=\"62\" r=\"3.5\" fill=\"#b8933a\"/><circle cx=\"135\" cy=\"52\" r=\"4\" fill=\"#b8933a\"/><circle cx=\"170\" cy=\"55\" r=\"1.6\" fill=\"#6b5636\"/><circle cx=\"182\" cy=\"60\" r=\"1.4\" fill=\"#6b5636\"/><circle cx=\"195\" cy=\"52\" r=\"1.5\" fill=\"#6b5636\"/><circle cx=\"205\" cy=\"63\" r=\"1.3\" fill=\"#6b5636\"/><circle cx=\"240\" cy=\"55\" r=\"0.6\" fill=\"#3b2a1a\"/><circle cx=\"250\" cy=\"60\" r=\"0.5\" fill=\"#3b2a1a\"/><circle cx=\"260\" cy=\"52\" r=\"0.55\" fill=\"#3b2a1a\"/><circle cx=\"270\" cy=\"63\" r=\"0.5\" fill=\"#3b2a1a\"/><circle cx=\"255\" cy=\"68\" r=\"0.5\" fill=\"#3b2a1a\"/><text x=\"45\" y=\"96\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Gravel</text><text x=\"115\" y=\"96\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Sand</text><text x=\"185\" y=\"96\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Silt</text><text x=\"255\" y=\"96\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">Clay</text><text x=\"150\" y=\"118\" fill=\"#5c3d1e\" font-size=\"7.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Plasticity of a fine-grained soil (Atterberg limits)</text><rect x=\"20\" y=\"130\" width=\"260\" height=\"16\" fill=\"#c9b896\"/><line x1=\"120\" y1=\"126\" x2=\"120\" y2=\"150\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"126\" x2=\"200\" y2=\"150\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><text x=\"70\" y=\"142\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">solid</text><text x=\"160\" y=\"142\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">plastic</text><text x=\"240\" y=\"142\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">liquid</text><text x=\"120\" y=\"160\" fill=\"#c0392b\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">wP</text><text x=\"200\" y=\"160\" fill=\"#c0392b\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">wL</text><text x=\"150\" y=\"176\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">increasing water content →</text></svg>",
            "quiz": [
              {
                "q": "What criterion is the grain-size classification of a soil based on?",
                "opts": [
                  "The color of the particles",
                  "The size of the particles, from coarse gravel to microscopic clay",
                  "The temperature of the soil",
                  "The date on which the soil was deposited"
                ],
                "c": 1,
                "e": "Grain-size distribution classifies soils by grain size, from gravels and sands (coarse-grained soils) to silts and clays (fine-grained soils, microscopic particles)."
              },
              {
                "q": "What do the Atterberg limits measure?",
                "opts": [
                  "The compressive strength of a rock",
                  "The water contents marking the transition of a fine-grained soil between solid, plastic and liquid states",
                  "The permeability of a gravel",
                  "The wind speed at the surface"
                ],
                "c": 1,
                "e": "The Atterberg limits (plastic limit wP, liquid limit wL) delimit the water contents at which a fine-grained soil changes state, which makes it possible to quantify its plasticity."
              },
              {
                "q": "Why does a clay generally settle more slowly than a sand under the same load?",
                "opts": [
                  "Because clay is always lighter than sand",
                  "Because its very fine grains retain water, which drains away slowly under the load",
                  "Because clay never contains water",
                  "Because sand is completely impermeable"
                ],
                "c": 1,
                "e": "The fine grains of clay trap pore water; under a load, this water only drains away very slowly, which spreads the settlement over a long period, unlike sand, which drains quickly."
              }
            ]
          }
        ]
      },
      {
        "level": "Bachelor's",
        "icon": "🟠",
        "sections": [
          {
            "title": "RQD, GSI and slope stability: assessing the quality of the ground",
            "content": "A rock mass is almost never a perfectly sound rock: it is crossed by fractures, joints and discontinuities that reduce its overall strength. The <strong>RQD</strong> (Rock Quality Designation) provides a first quantitative measure: during a core drilling, the percentage of recovered core in sound pieces longer than 10 cm is calculated over the total drilled length — a high RQD indicates a lightly fractured rock mass, a low RQD a heavily broken-up one. The <strong>GSI</strong> (Geological Strength Index) complements this approach with a qualitative field assessment, on a scale from 10 (very degraded rock mass) to 100 (practically intact rock), taking into account both the structure of the rock mass and the condition of the discontinuities. These indices directly influence <strong>slope stability</strong>: on a slope, the forces pushing the mass downward (its own weight, infiltrated water) are opposed by the forces holding it back (friction and cohesion along a potential failure surface). The ratio between these two forces defines the <strong>factor of safety FS</strong>: above 1, the slope is stable; below 1, failure becomes likely — and a poor-quality rock mass (low RQD or GSI) strongly reduces this factor.",
            "svg": "<svg viewBox=\"0 0 300 175\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"175\" fill=\"#f4f0e6\" rx=\"8\"/><text x=\"150\" y=\"16\" fill=\"#3b2a1a\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Drill core — RQD principle</text><rect x=\"15\" y=\"38\" width=\"270\" height=\"26\" fill=\"#e8e0ce\" stroke=\"#8a8a8a\" stroke-width=\"1\"/><rect x=\"15\" y=\"38\" width=\"70\" height=\"26\" fill=\"#4a7c59\"/><rect x=\"85\" y=\"38\" width=\"15\" height=\"26\" fill=\"#cfcfcf\"/><rect x=\"100\" y=\"38\" width=\"45\" height=\"26\" fill=\"#4a7c59\"/><rect x=\"145\" y=\"38\" width=\"10\" height=\"26\" fill=\"#cfcfcf\"/><rect x=\"155\" y=\"38\" width=\"20\" height=\"26\" fill=\"#cfcfcf\"/><rect x=\"175\" y=\"38\" width=\"55\" height=\"26\" fill=\"#4a7c59\"/><rect x=\"230\" y=\"38\" width=\"55\" height=\"26\" fill=\"#4a7c59\"/><text x=\"150\" y=\"80\" fill=\"#3b2a1a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">total drilled length</text><rect x=\"20\" y=\"98\" width=\"12\" height=\"10\" fill=\"#4a7c59\"/><text x=\"38\" y=\"107\" fill=\"#3b2a1a\" font-size=\"6.5\" font-family=\"sans-serif\">sound piece &gt; 10 cm → counted in the RQD</text><rect x=\"20\" y=\"114\" width=\"12\" height=\"10\" fill=\"#cfcfcf\"/><text x=\"38\" y=\"123\" fill=\"#3b2a1a\" font-size=\"6.5\" font-family=\"sans-serif\">piece &lt; 10 cm or fractured → not counted</text><text x=\"150\" y=\"145\" fill=\"#4a7c59\" font-size=\"7.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">RQD (%) = Σ sound pieces &gt; 10 cm / drilled length × 100</text><text x=\"150\" y=\"162\" fill=\"#5c3d1e\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">High RQD → lightly fractured mass · Low RQD → heavily broken-up mass</text></svg>",
            "quiz": [
              {
                "q": "How is the RQD calculated from a drill core?",
                "opts": [
                  "By counting the total number of boreholes drilled on the site",
                  "By dividing the sum of sound pieces longer than 10 cm by the total drilled length",
                  "By measuring only the color of the extracted rock",
                  "By calculating the drilling speed in meters per hour"
                ],
                "c": 1,
                "e": "The RQD is the percentage obtained by dividing the cumulative length of sound core pieces longer than 10 cm by the total drilled length."
              },
              {
                "q": "What does the GSI (Geological Strength Index) represent?",
                "opts": [
                  "A simple measurement of the rock mass temperature",
                  "A qualitative assessment of rock mass quality, from 10 (very degraded) to 100 (intact rock)",
                  "The moisture content of the rock",
                  "The maximum depth reached by a borehole"
                ],
                "c": 1,
                "e": "The GSI rates the overall quality of a fractured rock mass on a scale from 10 to 100, based on field observation (rock mass structure, condition of discontinuities)."
              },
              {
                "q": "In slope stability analysis, what does the factor of safety FS correspond to?",
                "opts": [
                  "The ratio between resisting forces (friction, cohesion) and driving forces (weight, water)",
                  "The number of years before the slope collapses",
                  "The total height of the slope in meters",
                  "The speed of the landslide in the event of failure"
                ],
                "c": 0,
                "e": "The factor of safety FS compares the forces holding the mass back (friction, cohesion along the failure surface) with the forces pushing it downward (weight, infiltrated water); FS > 1 means a stable slope."
              }
            ]
          },
          {
            "title": "Laboratory tests and effective stress: measuring what you cannot see",
            "content": "To design a structure, the engineer needs numerical values, not just field observations. The <strong>triaxial test</strong> consists of placing a cylindrical soil sample in a cell where a lateral confining pressure is applied, followed by an increasing axial load until failure: this yields the <strong>cohesion (c)</strong> and the <strong>internal friction angle (φ)</strong>, the two parameters governing the soil's shear strength. The <strong>oedometer test</strong>, meanwhile, measures the compressibility of a fine-grained soil under successive load increments, allowing the pore water to drain progressively: it is this phenomenon that <strong>Terzaghi</strong> formalized with the concept of <strong>effective stress</strong>. He showed that the total stress applied to a saturated soil is split between the pore water pressure (which transmits no mechanical strength) and the effective stress, actually carried by the grain skeleton — it is this latter one, and this one alone, that controls the strength and settlement of the soil.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#eaf2f5\" rx=\"8\"/><text x=\"150\" y=\"16\" fill=\"#2c6e8a\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Terzaghi's spring analogy</text><line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"22\" stroke=\"#1e1a14\" stroke-width=\"2\" marker-end=\"url(#trA)\"/><text x=\"150\" y=\"9\" fill=\"#1e1a14\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">σ (total stress)</text><rect x=\"80\" y=\"24\" width=\"140\" height=\"130\" fill=\"#bcd8e6\" stroke=\"#2c6e8a\" stroke-width=\"1.5\"/><rect x=\"80\" y=\"24\" width=\"140\" height=\"14\" fill=\"#4a4a4a\"/><path d=\"M150 38 L140 50 L160 58 L140 68 L160 78 L140 88 L160 98 L150 110\" fill=\"none\" stroke=\"#5c3d1e\" stroke-width=\"2.5\"/><text x=\"150\" y=\"122\" fill=\"#5c3d1e\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">σ' — grain skeleton (spring)</text><circle cx=\"100\" cy=\"60\" r=\"2.2\" fill=\"#2c6e8a\"/><circle cx=\"200\" cy=\"70\" r=\"2.2\" fill=\"#2c6e8a\"/><circle cx=\"95\" cy=\"95\" r=\"2\" fill=\"#2c6e8a\"/><circle cx=\"205\" cy=\"100\" r=\"2\" fill=\"#2c6e8a\"/><text x=\"150\" y=\"140\" fill=\"#2c6e8a\" font-size=\"7\" text-anchor=\"middle\" font-family=\"sans-serif\">u — pore water pressure</text><rect x=\"220\" y=\"140\" width=\"14\" height=\"8\" fill=\"#555\"/><path d=\"M234 144 L250 144\" stroke=\"#2c6e8a\" stroke-width=\"1.5\" marker-end=\"url(#trB)\"/><circle cx=\"256\" cy=\"144\" r=\"2\" fill=\"#2c6e8a\"/><circle cx=\"262\" cy=\"150\" r=\"1.6\" fill=\"#2c6e8a\"/><text x=\"150\" y=\"170\" fill=\"#1e1a14\" font-size=\"7.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">σ = σ' + u</text><text x=\"150\" y=\"185\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">only σ' controls strength and settlement</text><defs><marker id=\"trA\" markerWidth=\"6\" markerHeight=\"6\" refX=\"3\" refY=\"5\" orient=\"auto\"><path d=\"M0,0 L6,0 L3,6 Z\" fill=\"#1e1a14\"/></marker><marker id=\"trB\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#2c6e8a\"/></marker></defs></svg>",
            "quiz": [
              {
                "q": "What does a triaxial test on a soil sample allow you to determine?",
                "opts": [
                  "Its color and visual texture",
                  "Its cohesion (c) and internal friction angle (φ), which govern its shear strength",
                  "Its internal temperature",
                  "Its ability to conduct electricity"
                ],
                "c": 1,
                "e": "By applying confinement followed by an increasing axial load until failure, the triaxial test makes it possible to determine the cohesion and internal friction angle, key parameters of shear strength."
              },
              {
                "q": "According to Terzaghi's effective stress concept, which part of the total stress actually controls the strength of a saturated soil?",
                "opts": [
                  "The pore water pressure u, alone",
                  "The effective stress σ', carried by the grain skeleton",
                  "The temperature of the soil",
                  "The unit weight of water alone"
                ],
                "c": 1,
                "e": "Terzaghi showed that total stress splits into pore water pressure (u) and effective stress (σ'), and that only the latter, transmitted through the grain skeleton, governs strength and settlement."
              },
              {
                "q": "What does an oedometer test measure?",
                "opts": [
                  "The electrical resistance of the soil",
                  "The compressibility of a fine-grained soil under successive loads, with progressive drainage of pore water",
                  "The propagation speed of seismic waves",
                  "The permeability of a fractured rock only"
                ],
                "c": 1,
                "e": "The oedometer test applies successive load increments to a confined fine-grained soil sample, making it possible to study its compressibility and the consolidation kinetics linked to pore water drainage."
              }
            ]
          }
        ]
      },
      {
        "level": "Master's / Engineering",
        "icon": "🟣",
        "sections": [
          {
            "title": "Soil liquefaction under earthquake loading",
            "content": "Some loose, water-saturated sands can, within seconds, lose almost all of their strength during an earthquake: this is the phenomenon of <strong>liquefaction</strong>. Under normal conditions, sand grains touch one another and transmit forces through these contacts, which gives the soil its shear strength. Repeated seismic shaking makes this assembly of grains vibrate, and it tends to compact; because the pore water cannot drain away fast enough, it becomes compressed and its <strong>pressure rises sharply</strong>. According to the effective stress principle, if the water pressure (u) rises until it approaches the total stress (σ), the effective stress (σ') that kept the grains in contact tends toward zero: the grains lose contact with one another, and for a few moments the soil behaves like a <strong>liquid</strong>. The consequences can be dramatic: differential settlement, tilting or sinking of buildings, the resurfacing of buried objects lighter than the liquefied soil (pipes, tanks), or even the ejection of sand and water at the surface.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"190\" fill=\"#eef2ee\" rx=\"8\"/><line x1=\"150\" y1=\"8\" x2=\"150\" y2=\"182\" stroke=\"#bbb\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"75\" y=\"16\" fill=\"#4a7c59\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Before the earthquake</text><text x=\"225\" y=\"16\" fill=\"#c0392b\" font-size=\"8\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">During liquefaction</text><rect x=\"15\" y=\"24\" width=\"120\" height=\"120\" fill=\"#dccdae\"/><g fill=\"#8a8a8a\" stroke=\"#5c3d1e\" stroke-width=\"0.6\"><circle cx=\"35\" cy=\"45\" r=\"8\"/><circle cx=\"55\" cy=\"45\" r=\"8\"/><circle cx=\"75\" cy=\"45\" r=\"8\"/><circle cx=\"95\" cy=\"45\" r=\"8\"/><circle cx=\"115\" cy=\"45\" r=\"8\"/><circle cx=\"45\" cy=\"61\" r=\"8\"/><circle cx=\"65\" cy=\"61\" r=\"8\"/><circle cx=\"85\" cy=\"61\" r=\"8\"/><circle cx=\"105\" cy=\"61\" r=\"8\"/><circle cx=\"35\" cy=\"77\" r=\"8\"/><circle cx=\"55\" cy=\"77\" r=\"8\"/><circle cx=\"75\" cy=\"77\" r=\"8\"/><circle cx=\"95\" cy=\"77\" r=\"8\"/><circle cx=\"115\" cy=\"77\" r=\"8\"/><circle cx=\"45\" cy=\"93\" r=\"8\"/><circle cx=\"65\" cy=\"93\" r=\"8\"/><circle cx=\"85\" cy=\"93\" r=\"8\"/><circle cx=\"105\" cy=\"93\" r=\"8\"/></g><rect x=\"55\" y=\"14\" width=\"30\" height=\"10\" fill=\"#6b6b6b\"/><text x=\"70\" y=\"140\" fill=\"#3b2a1a\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">grains in contact → normal strength</text><rect x=\"165\" y=\"24\" width=\"120\" height=\"120\" fill=\"#7fa8bb\"/><g fill=\"#8a8a8a\" stroke=\"#5c3d1e\" stroke-width=\"0.6\" opacity=\"0.9\"><circle cx=\"190\" cy=\"50\" r=\"7\"/><circle cx=\"220\" cy=\"42\" r=\"7\"/><circle cx=\"250\" cy=\"55\" r=\"7\"/><circle cx=\"200\" cy=\"80\" r=\"7\"/><circle cx=\"235\" cy=\"75\" r=\"7\"/><circle cx=\"265\" cy=\"90\" r=\"7\"/><circle cx=\"185\" cy=\"105\" r=\"7\"/><circle cx=\"215\" cy=\"115\" r=\"7\"/><circle cx=\"255\" cy=\"120\" r=\"7\"/></g><rect x=\"205\" y=\"55\" width=\"30\" height=\"10\" fill=\"#6b6b6b\" transform=\"rotate(9 220 60)\"/><text x=\"225\" y=\"140\" fill=\"white\" font-size=\"6.5\" text-anchor=\"middle\" font-family=\"sans-serif\">grains dispersed in water → strength ≈ 0</text></svg>",
            "quiz": [
              {
                "q": "What type of soil is most susceptible to liquefaction under earthquake loading?",
                "opts": [
                  "Dry, compact gravel",
                  "Loose, water-saturated sand",
                  "Very plastic, dry clay",
                  "Fractured granite"
                ],
                "c": 1,
                "e": "Loose, water-saturated sands are the most susceptible: their loosely packed grains rearrange under shaking, which sharply raises the pressure of the water trapped between them."
              },
              {
                "q": "What happens to a soil's effective stress when it liquefies?",
                "opts": [
                  "It increases sharply",
                  "It tends toward zero, because the pore water pressure rises until it approaches the total stress",
                  "It remains strictly constant",
                  "It becomes permanently negative"
                ],
                "c": 1,
                "e": "According to the effective stress principle, if the pore water pressure meets the total stress, the effective stress that kept the grains in contact drops toward zero and the soil loses its strength."
              },
              {
                "q": "What typical consequence can be observed at the surface after soil liquefaction?",
                "opts": [
                  "An immediate and lasting drying-out of the ground",
                  "Differential settlement, tilting of buildings and sometimes sand and water ejection",
                  "An immediate increase in the strength of the ground",
                  "The total and permanent disappearance of the water table"
                ],
                "c": 1,
                "e": "The sudden loss of strength of the liquefied soil causes differential settlement and can tilt or sink buildings, while the excess water pressure can escape to the surface, carrying sand with it."
              }
            ]
          },
          {
            "title": "Tunnel support: rock bolts, shotcrete and the convergence-confinement balance",
            "content": "Digging a tunnel means locally removing the support that the rock or soil in place used to provide: the stresses that once acted on that volume must now redistribute themselves around the newly created void. Without intervention, the walls deform inward — this is called <strong>convergence</strong> — and can eventually collapse if the rock mass is of poor quality. Two support techniques, often combined, limit this deformation: <strong>rock bolts</strong>, long metal rods grouted into radial boreholes, which tie the rock blocks together and directly reinforce the strength of the surrounding rock mass; and <strong>shotcrete</strong> (sprayed concrete), a thin layer of concrete sprayed directly onto the wall, which confines the surface and limits rockfall. The engineer's art lies in finding the right <strong>convergence-confinement balance</strong>: installing the support too late lets the rock mass deform excessively, or even fail; installing it too early and too rigidly forces it to carry an unnecessarily high load. The goal is to install the support at the moment when the rock mass reaction curve and the support reaction curve balance each other, at an acceptable deformation.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#f4f0e6\" rx=\"8\"/><text x=\"150\" y=\"16\" fill=\"#3b2a1a\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"bold\">Convergence-confinement curves</text><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"170\" stroke=\"#1e1a14\" stroke-width=\"1.2\"/><line x1=\"40\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"#1e1a14\" stroke-width=\"1.2\"/><text x=\"15\" y=\"30\" fill=\"#1e1a14\" font-size=\"7\" font-family=\"sans-serif\">pressure</text><text x=\"170\" y=\"185\" fill=\"#1e1a14\" font-size=\"7\" font-family=\"sans-serif\">convergence (deformation) →</text><path d=\"M45 35 Q100 40 140 90 Q180 140 260 160\" fill=\"none\" stroke=\"#5c3d1e\" stroke-width=\"2\"/><text x=\"225\" y=\"152\" fill=\"#5c3d1e\" font-size=\"6.5\" font-family=\"sans-serif\">rock mass curve (without support)</text><path d=\"M100 165 L170 95\" fill=\"none\" stroke=\"#2c6e8a\" stroke-width=\"2\"/><text x=\"70\" y=\"88\" fill=\"#2c6e8a\" font-size=\"6.5\" font-family=\"sans-serif\">support reaction</text><text x=\"70\" y=\"98\" fill=\"#2c6e8a\" font-size=\"6.5\" font-family=\"sans-serif\">(bolts + shotcrete)</text><circle cx=\"152\" cy=\"112\" r=\"4\" fill=\"#c0392b\"/><text x=\"195\" y=\"110\" fill=\"#c0392b\" font-size=\"7\" font-family=\"sans-serif\" font-weight=\"bold\">equilibrium</text><line x1=\"100\" y1=\"165\" x2=\"100\" y2=\"170\" stroke=\"#2c6e8a\" stroke-width=\"1.5\"/><text x=\"100\" y=\"182\" fill=\"#2c6e8a\" font-size=\"6\" text-anchor=\"middle\" font-family=\"sans-serif\">support installation</text></svg>",
            "quiz": [
              {
                "q": "What does \"convergence\" represent when digging a tunnel?",
                "opts": [
                  "The rise in temperature of the rock mass",
                  "The inward deformation of the excavation walls after digging",
                  "The total volume of excavated earth",
                  "The advance rate of the tunnel boring machine"
                ],
                "c": 1,
                "e": "Convergence refers to the inward displacement of the tunnel walls toward the created void, a consequence of the redistribution of stresses around the excavation."
              },
              {
                "q": "What is the main role of rock bolts in a tunnel?",
                "opts": [
                  "Decorating the tunnel wall",
                  "Tying the rock blocks together and directly reinforcing the strength of the surrounding rock mass",
                  "Preventing any air circulation in the tunnel",
                  "Measuring the temperature of the rock mass"
                ],
                "c": 1,
                "e": "Grouted radially into the rock mass, rock bolts tie the rock blocks together, which increases the overall strength of the mass around the excavation."
              },
              {
                "q": "Why does the engineer seek a balance between the rock mass reaction curve and the support reaction curve, rather than installing very rigid support from the very start?",
                "opts": [
                  "Only to save money on bolts, with no other technical reason",
                  "Support installed too early and too rigidly carries an unnecessarily high load, whereas controlled relaxation reduces the pressure on the support",
                  "Because shotcrete can never be applied quickly",
                  "Because convergence is always zero when support is present"
                ],
                "c": 1,
                "e": "The convergence-confinement method shows that support installed too early and too rigidly carries an excessive load, whereas controlled relaxation of the rock mass before installation reduces the final pressure on the support, up to an optimal equilibrium point."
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
    "title": "Mining Engineering",
    "desc": "From the open pit to the paste backfill: mining a deposit safely and profitably",
    "modules": [
      {
        "level": "Discovery",
        "icon": "🟢",
        "sections": [
          {
            "title": "Open pit or underground: who decides?",
            "content": "Faced with a deposit, the mining engineer must choose between two broad exploitation strategies: the <strong>open pit</strong> (digging from the surface, in successive benches) or the <strong>underground mine</strong> (drifts and shafts leading directly to the ore). This choice depends on three main factors: the <strong>depth</strong> of the deposit, its <strong>geometry</strong> (wide and tabular, or narrow and vein-like) and its <strong>grade</strong>. <br><br>At the surface, a pit makes it possible to extract large volumes at a low cost per tonne — but the deeper you go, the more waste rock must be removed to reach each tonne of ore, somewhat like emptying an entire lake to recover a coin dropped at the bottom. Past a certain depth threshold, this <strong>stripping ratio</strong> (waste-to-ore ratio) becomes too costly: it then becomes more economical to reach the deposit directly through underground drifts, which are more selective but more expensive per tonne extracted.",
            "svg": "<svg viewBox=\"0 0 300 200\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"200\" fill=\"#eef1ec\"/><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"170\" stroke=\"#333\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"#333\" stroke-width=\"1.5\"/><path d=\"M40,160 Q120,150 170,110 Q220,60 260,25\" fill=\"none\" stroke=\"#37474f\" stroke-width=\"2.5\"/><line x1=\"40\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"#8b1a1a\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><text x=\"150\" y=\"90\" text-anchor=\"middle\" font-size=\"7\" fill=\"#8b1a1a\" font-family=\"sans-serif\">economic threshold</text><text x=\"90\" y=\"150\" text-anchor=\"middle\" font-size=\"7\" fill=\"#2c6e8a\" font-family=\"sans-serif\">open pit profitable</text><text x=\"200\" y=\"45\" text-anchor=\"middle\" font-size=\"7\" fill=\"#5c3d1e\" font-family=\"sans-serif\">switch to underground</text><text x=\"160\" y=\"188\" text-anchor=\"middle\" font-size=\"8\" fill=\"#333\" font-family=\"sans-serif\">Depth of the deposit</text><text x=\"14\" y=\"100\" font-size=\"7\" fill=\"#333\" font-family=\"sans-serif\" transform=\"rotate(-90 14 100)\">Waste extracted / tonne of ore</text></svg>",
            "quiz": [
              {
                "q": "Which factor, along with depth, most drives the preference for an underground mine over an open pit?",
                "opts": [
                  "The stripping ratio (waste-to-ore) needed to reach each tonne of ore",
                  "The color of the ore observed at the surface",
                  "The distance to the nearest export port",
                  "The number of employees available on site"
                ],
                "c": 0,
                "e": "The deeper you dig in a pit, the more waste rock must be removed to reach each tonne of ore; past a certain threshold, this extra cost makes underground mining more economical."
              },
              {
                "q": "What type of deposit is best suited to open-pit mining?",
                "opts": [
                  "A narrow, very deep vein",
                  "A wide, tabular deposit close to the surface",
                  "A deposit accessible only by boat",
                  "A deposit located beneath a deep aquifer"
                ],
                "c": 1,
                "e": "A wide deposit close to the surface allows large volumes to be extracted at a low cost per tonne with a pit, without requiring an excessive stripping ratio."
              },
              {
                "q": "Why does underground mining remain attractive for a deep, narrow deposit, despite a higher cost per tonne?",
                "opts": [
                  "Because it requires no ground support at all",
                  "Because it always produces more tonnes per day than a pit",
                  "Because it avoids having to remove an enormous volume of overlying waste rock",
                  "Because it does not depend on the grade of the deposit"
                ],
                "c": 2,
                "e": "By reaching the deposit directly through drifts, you avoid having to remove the mass of waste that a pit of the same depth would require, even though extraction there is more selective and more costly per tonne."
              }
            ]
          },
          {
            "title": "Resource, reserve and cut-off grade",
            "content": "Two words that are often confused in mining: <strong>resource</strong> and <strong>reserve</strong>. The resource is a purely geological estimate of the quantity of metal present in the ground, obtained from drilling and modeling — somewhat like the total balance shown on a bank statement, without accounting for what can actually be withdrawn. <br><br>The reserve, on the other hand, retains only the portion of that resource that is <strong>economically and technically viable</strong> to extract at current prices, costs and technologies: it is the money you can actually spend today. This sorting relies on the <strong>cut-off grade</strong>: the minimum metal concentration below which extracting and processing the ore costs more than it earns. Since it depends on the metal price, the cut-off grade — and therefore the size of the reserve — varies with the market: a rise in the price of gold can turn a previously too-poor resource into a profitable reserve, without a single additional gram of metal having been discovered.",
            "svg": "<svg viewBox=\"0 0 280 200\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"200\" fill=\"#f4f2ec\"/><path d=\"M20,30 L260,30 L200,150 L80,150 Z\" fill=\"#cdd6d6\" stroke=\"#37474f\" stroke-width=\"1.2\"/><path d=\"M80,150 L200,150 L180,182 L100,182 Z\" fill=\"#37474f\" opacity=\"0.85\"/><line x1=\"30\" y1=\"100\" x2=\"250\" y2=\"100\" stroke=\"#8b1a1a\" stroke-width=\"1.2\" stroke-dasharray=\"5,3\"/><text x=\"253\" y=\"98\" font-size=\"6.5\" fill=\"#8b1a1a\" font-family=\"sans-serif\">cut-off grade</text><text x=\"140\" y=\"55\" text-anchor=\"middle\" font-size=\"8\" fill=\"#1e1a14\" font-family=\"sans-serif\">RESOURCE</text><text x=\"140\" y=\"68\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"#1e1a14\" font-family=\"sans-serif\">inferred / indicated / measured</text><text x=\"140\" y=\"168\" text-anchor=\"middle\" font-size=\"8\" fill=\"white\" font-family=\"sans-serif\">RESERVE</text><text x=\"140\" y=\"177\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">economically viable</text></svg>",
            "quiz": [
              {
                "q": "What is the essential difference between a mineral resource and a mineral reserve?",
                "opts": [
                  "They are strictly interchangeable terms",
                  "The resource applies only to gold, the reserve to all other metals",
                  "The reserve is always larger than the resource",
                  "The reserve is the portion of the resource deemed economically and technically extractable"
                ],
                "c": 3,
                "e": "The resource is a raw geological estimate; the reserve retains only the profitable and feasible portion under current economic and technical conditions."
              },
              {
                "q": "What does the cut-off grade represent?",
                "opts": [
                  "The minimum metal grade above which extraction remains profitable",
                  "The maximum grade tolerated before the ore becomes toxic",
                  "The average grade measured over the entire deposit",
                  "The grade required by environmental regulations"
                ],
                "c": 0,
                "e": "Below the cut-off grade, the cost of extracting and processing the ore exceeds the value of the recovered metal: it is no longer profitable to mine it."
              },
              {
                "q": "Why can a rise in the price of a metal turn a resource into a reserve without any new discovery?",
                "opts": [
                  "Because it automatically increases the quantity of metal present in the ground",
                  "Because it lowers the cut-off grade, making a portion of the deposit that was previously too poor profitable",
                  "Because it reduces the cut-off grade to zero",
                  "Because it turns waste rock into ore through a chemical reaction"
                ],
                "c": 1,
                "e": "A higher price makes lower grades profitable: the cut-off grade drops, and a portion of the resource that was previously unprofitable becomes reserve."
              }
            ]
          },
          {
            "title": "The life cycle of a mine: from exploration to closure",
            "content": "A mine goes through several distinct <strong>phases</strong>, often spread over several decades. <strong>Exploration</strong> identifies and quantifies the deposit. The <strong>feasibility study</strong> assesses its technical and economic viability before any major investment. <strong>Construction</strong> builds the infrastructure (access roads, processing plant, housing). <strong>Operation</strong>, the productive phase, can last from a few years to several decades depending on the deposit's size. Finally, <strong>closure and rehabilitation</strong> restore the site — revegetation, long-term tailings management, water quality monitoring — a legal and environmental obligation increasingly built into the project from the design stage, rather than treated as a simple end-of-life formality.",
            "quiz": [
              {
                "q": "What are, in order, the main phases of a mine's life cycle?",
                "opts": [
                  "Operation, exploration, closure, feasibility",
                  "Exploration, feasibility study, construction, operation, closure and rehabilitation",
                  "Construction, closure, exploration, operation",
                  "Closure, construction, exploration, operation"
                ],
                "c": 1,
                "e": "A typical mine life cycle follows this logical order: exploring the deposit, studying its economic feasibility, building infrastructure, productive operation, then closure and site rehabilitation."
              },
              {
                "q": "What is the feasibility study used for in a mining project?",
                "opts": [
                  "Extracting the first tonnes of ore",
                  "Assessing the project's technical and economic viability before major investment",
                  "Rehabilitating the site after closure",
                  "Training the mine's future employees"
                ],
                "c": 1,
                "e": "The feasibility study verifies, before committing massive investment, that the deposit can be mined in a technically workable and economically profitable way."
              },
              {
                "q": "How is a mine's closure and rehabilitation phase generally handled today?",
                "opts": [
                  "As a simple administrative end-of-project formality with no dedicated budget",
                  "As an obligation built into the project from the design stage, with revegetation and long-term monitoring",
                  "It does not exist in modern mining regulation",
                  "It only applies to open-pit mines, never underground mines"
                ],
                "c": 1,
                "e": "Modern mining regulation requires closure and rehabilitation to be anticipated from the project's design stage (financial provisions, revegetation plan, long-term water quality monitoring), rather than treated as an end-of-life formality."
              }
            ]
          }
        ]
      },
      {
        "level": "High School / Prep",
        "icon": "🔵",
        "sections": [
          {
            "title": "Underground: mining methods and rock mass quality",
            "content": "Once underground, several <strong>mining methods</strong> make it possible to recover ore depending on the shape of the deposit and the strength of the rock. The <strong>room-and-pillar</strong> method leaves columns of rock in place to support the roof, suited to flat-lying deposits such as coal or potash. <strong>Sublevel stoping</strong> drills long holes from intermediate drifts to blast large volumes of ore in steeper veins. <strong>Block caving</strong> triggers, at the base of a massive deposit, a controlled collapse that propagates upward under its own weight — the fragmented ore is recovered through drawpoints. <br><br>The choice between these methods depends directly on the <strong>quality of the rock mass</strong>, assessed in the field using the <strong>RQD</strong> (Rock Quality Designation) index: the lengths of drill-core pieces longer than 10 cm are added up, then divided by the total drilled length. A high RQD (lightly fractured rock) allows large open excavations; a low RQD requires reinforced ground support or more cautious methods.",
            "svg": "<svg viewBox=\"0 0 300 150\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"150\" fill=\"#f2ece0\"/><rect x=\"4\" y=\"8\" width=\"88\" height=\"118\" fill=\"#e4d9bd\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><rect x=\"14\" y=\"18\" width=\"12\" height=\"88\" fill=\"#8b6a3a\"/><rect x=\"42\" y=\"18\" width=\"12\" height=\"88\" fill=\"#8b6a3a\"/><rect x=\"70\" y=\"18\" width=\"12\" height=\"88\" fill=\"#8b6a3a\"/><text x=\"48\" y=\"132\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"#1e1a14\" font-family=\"sans-serif\">Room-and-pillar</text><rect x=\"106\" y=\"8\" width=\"88\" height=\"118\" fill=\"#e4d9bd\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><line x1=\"112\" y1=\"30\" x2=\"194\" y2=\"30\" stroke=\"#5c3d1e\" stroke-width=\"2\"/><line x1=\"112\" y1=\"70\" x2=\"194\" y2=\"70\" stroke=\"#5c3d1e\" stroke-width=\"2\"/><line x1=\"112\" y1=\"110\" x2=\"194\" y2=\"110\" stroke=\"#5c3d1e\" stroke-width=\"2\"/><rect x=\"130\" y=\"32\" width=\"40\" height=\"36\" fill=\"#3a2c1a\"/><text x=\"150\" y=\"132\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">Sublevel stoping</text><rect x=\"208\" y=\"8\" width=\"88\" height=\"118\" fill=\"#e4d9bd\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><path d=\"M215,20 L289,20 L265,90 L239,90 Z\" fill=\"#3a2c1a\"/><circle cx=\"252\" cy=\"112\" r=\"6\" fill=\"#8b1a1a\"/><text x=\"252\" y=\"132\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">Block caving</text></svg>",
            "quiz": [
              {
                "q": "Which underground method leaves columns of rock in place to support the roof?",
                "opts": [
                  "Block caving",
                  "Heap leaching",
                  "Room-and-pillar",
                  "Diamond drilling"
                ],
                "c": 2,
                "e": "The room-and-pillar method alternates emptied rooms with pillars of rock left in place to support the roof, typical of flat-lying deposits such as coal or potash."
              },
              {
                "q": "What principle does block caving rely on?",
                "opts": [
                  "Systematically backfilling all drifts with concrete",
                  "Extracting ore only through horizontal surface drilling",
                  "The chemical dissolution of the ore in place",
                  "A controlled collapse of the rock mass that propagates upward under its own weight"
                ],
                "c": 3,
                "e": "The initial undercut triggers a progressive, gravity-driven collapse of the overlying rock mass, which naturally fragments and is recovered through drawpoints at the base."
              },
              {
                "q": "What does the RQD index measure?",
                "opts": [
                  "The proportion of drill core fragmented into pieces longer than 10 cm, and thus the fracturing of the rock mass",
                  "The precious metal grade of the ore",
                  "The exact depth of the deposit",
                  "The chemical resistance of the rock to acid"
                ],
                "c": 0,
                "e": "The RQD divides the length of core fragments longer than 10 cm by the total drilled length: the higher it is, the less fractured the rock mass."
              }
            ]
          },
          {
            "title": "From ore to metal: processing and acid mine drainage",
            "content": "The extracted ore is not pure metal: it must first be prepared. <strong>Crushing</strong> reduces blocks several tens of centimeters across into centimeter-sized fragments, then <strong>grinding</strong> turns them into a fine powder, releasing the grains of the valuable mineral trapped in the gangue. Next comes <strong>concentration</strong>, which separates the valuable mineral from the waste rock: <strong>flotation</strong> uses air bubbles and chemical reagents to selectively float sulfide grains (copper, lead, zinc) while the gangue sinks, producing a rich concentrate and tailings (waste) stored in ponds. <br><br>It is precisely these tailings that pose the site's main environmental risk: when they contain <strong>pyrite</strong> (FeS₂), its contact with water and atmospheric oxygen triggers an oxidation reaction that produces highly acidic water loaded with dissolved metals — <strong>acid mine drainage</strong> (AMD). This reaction, often accelerated by bacteria, can continue for decades after a mine closes if the tailings are not properly contained.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"190\" fill=\"#eef1ec\"/><rect x=\"6\" y=\"15\" width=\"60\" height=\"34\" fill=\"#8b7355\" stroke=\"#5c3d1e\"/><text x=\"36\" y=\"35\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Raw ore</text><rect x=\"82\" y=\"15\" width=\"60\" height=\"34\" fill=\"#6b5636\" stroke=\"#5c3d1e\"/><text x=\"112\" y=\"35\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Crushing</text><rect x=\"158\" y=\"15\" width=\"60\" height=\"34\" fill=\"#4a3a24\" stroke=\"#5c3d1e\"/><text x=\"188\" y=\"35\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Grinding</text><rect x=\"234\" y=\"15\" width=\"60\" height=\"34\" fill=\"#2c5c7a\" stroke=\"#1e3a4a\"/><text x=\"264\" y=\"30\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">Concentration</text><text x=\"264\" y=\"40\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">flotation</text><defs><marker id=\"minA1\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#333\"/></marker><marker id=\"minA2\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#8b1a1a\"/></marker><marker id=\"minA3\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#2c6e2c\"/></marker></defs><path d=\"M66,32 L80,32\" stroke=\"#333\" stroke-width=\"1.5\" marker-end=\"url(#minA1)\"/><path d=\"M142,32 L156,32\" stroke=\"#333\" stroke-width=\"1.5\" marker-end=\"url(#minA1)\"/><path d=\"M218,32 L232,32\" stroke=\"#333\" stroke-width=\"1.5\" marker-end=\"url(#minA1)\"/><path d=\"M244,49 L120,62\" stroke=\"#2c6e2c\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#minA3)\"/><rect x=\"40\" y=\"64\" width=\"90\" height=\"28\" fill=\"#2c6e2c\"/><text x=\"85\" y=\"82\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Concentrate (metal)</text><path d=\"M264,49 L264,75\" stroke=\"#333\" stroke-width=\"1.5\" marker-end=\"url(#minA1)\"/><rect x=\"220\" y=\"80\" width=\"88\" height=\"28\" fill=\"#8b6a3a\"/><text x=\"264\" y=\"98\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">Tailings + pyrite</text><path d=\"M264,108 L264,128\" stroke=\"#8b1a1a\" stroke-width=\"1.5\" marker-end=\"url(#minA2)\"/><text x=\"264\" y=\"140\" text-anchor=\"middle\" font-size=\"6\" fill=\"#8b1a1a\" font-family=\"sans-serif\">+ O₂ + H₂O</text><rect x=\"180\" y=\"148\" width=\"115\" height=\"32\" fill=\"#5c1a1a\"/><text x=\"237\" y=\"163\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"white\" font-family=\"sans-serif\">Acid water (AMD)</text><text x=\"237\" y=\"174\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\">low pH, dissolved metals</text></svg>",
            "quiz": [
              {
                "q": "In what order is raw ore prepared before concentration?",
                "opts": [
                  "Grinding, then crushing",
                  "Crushing, then grinding",
                  "Flotation, then crushing",
                  "Leaching, then grinding"
                ],
                "c": 1,
                "e": "The block size is first reduced by crushing, then refined into a fine powder by grinding, in order to release the grains of valuable mineral before concentration."
              },
              {
                "q": "What principle does flotation, used to concentrate sulfides such as those of copper or zinc, rely on?",
                "opts": [
                  "A powerful magnet attracts only the metallic sulfides",
                  "Centrifugation separates particles by color",
                  "Air bubbles and reagents selectively float the grains of the valuable mineral while the gangue sinks",
                  "Intense heating melts only the valuable mineral"
                ],
                "c": 2,
                "e": "Flotation exploits the selective hydrophobicity of sulfides: reagents make them floatable on contact with air bubbles, while the gangue, more hydrophilic, remains in the pulp and sinks."
              },
              {
                "q": "Which reaction is responsible for acid mine drainage from tailings containing pyrite?",
                "opts": [
                  "The dissolution of the metal concentrate in rainwater",
                  "The fermentation of organic matter contained in the ore",
                  "The crystallization of salt present in groundwater",
                  "The oxidation of pyrite (FeS₂) on contact with water and atmospheric oxygen"
                ],
                "c": 3,
                "e": "Pyrite exposed to air and water oxidizes, releasing Fe²⁺ ions, sulfates and H⁺ protons: it is this acidification, often accelerated by bacteria, that defines acid mine drainage."
              }
            ]
          }
        ]
      },
      {
        "level": "Bachelor's",
        "icon": "🟠",
        "sections": [
          {
            "title": "Pillars, stress concentration and rock mass quality",
            "content": "When ore is removed at depth, the weight of the overlying ground does not disappear: it redistributes onto the remaining pillars and walls, causing <strong>stress concentration</strong> — somewhat like removing a stone from a dry-stone bridge, where the weight of the bridge is transferred onto the neighboring stones. The narrower a pillar is relative to the excavated height, the higher the stress it carries; sizing it correctly (width, height, layout) is essential to avoid sudden crushing failure. <br><br>This design relies on <strong>rock mass classification</strong> systems such as the <strong>RMR</strong> (Rock Mass Rating) or Hoek's <strong>GSI</strong> (Geological Strength Index), which combine the strength of the intact rock with the spacing and condition of the fractures to assign a quality rating — from roughly 10 (very degraded rock mass) to 100 (practically intact rock). This rating directly governs the strength parameters used in stability calculations, and therefore the size of pillars or the ground support required for a given excavation.",
            "svg": "<svg viewBox=\"0 0 300 190\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"190\" fill=\"#f2ece0\"/><rect x=\"0\" y=\"0\" width=\"300\" height=\"20\" fill=\"#8b7355\"/><text x=\"150\" y=\"14\" text-anchor=\"middle\" font-size=\"7\" fill=\"white\" font-family=\"sans-serif\">overlying ground</text><rect x=\"0\" y=\"130\" width=\"60\" height=\"50\" fill=\"#5c4030\"/><rect x=\"240\" y=\"130\" width=\"60\" height=\"50\" fill=\"#5c4030\"/><text x=\"30\" y=\"158\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\" transform=\"rotate(-90 30 158)\">pillar</text><text x=\"270\" y=\"158\" text-anchor=\"middle\" font-size=\"6\" fill=\"white\" font-family=\"sans-serif\" transform=\"rotate(-90 270 158)\">pillar</text><path d=\"M60,130 Q150,40 240,130\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"2\"/><path d=\"M75,130 Q150,60 225,130\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"1.5\" opacity=\".7\"/><path d=\"M90,130 Q150,80 210,130\" fill=\"none\" stroke=\"#8b1a1a\" stroke-width=\"1.2\" opacity=\".5\"/><text x=\"150\" y=\"55\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"#8b1a1a\" font-family=\"sans-serif\">arching stress transfer</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"#1e1a14\" font-family=\"sans-serif\">open stope</text><rect x=\"60\" y=\"165\" width=\"180\" height=\"8\" fill=\"url(#gsigrad)\"/><defs><linearGradient id=\"gsigrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8b1a1a\"/><stop offset=\"1\" stop-color=\"#2c6e2c\"/></linearGradient></defs><text x=\"55\" y=\"178\" text-anchor=\"end\" font-size=\"6\" fill=\"#333\" font-family=\"sans-serif\">GSI 10</text><text x=\"245\" y=\"178\" font-size=\"6\" fill=\"#333\" font-family=\"sans-serif\">GSI 100</text></svg>",
            "quiz": [
              {
                "q": "What happens to the stresses around an underground excavation when ore is removed?",
                "opts": [
                  "They redistribute onto the surrounding pillars and walls, which become more highly stressed",
                  "They disappear entirely around the created void",
                  "They spread uniformly throughout the entire Earth's crust",
                  "They decrease in proportion to depth"
                ],
                "c": 0,
                "e": "The weight of the ground does not disappear with the created void: it transfers onto the remaining structures (pillars, walls), which then undergo a greater stress concentration."
              },
              {
                "q": "What do systems such as RMR or GSI combine to rate the quality of a rock mass?",
                "opts": [
                  "Only the metal grade of the deposit",
                  "The strength of the intact rock and the condition/spacing of the fractures",
                  "Only the depth of the rock mass",
                  "The drilling cost and the price of fuel"
                ],
                "c": 1,
                "e": "The RMR and GSI combine the strength of the rock matrix and the characteristics of the fractures (spacing, condition) to assign a quality rating to the rock mass, subsequently used in stability calculations."
              },
              {
                "q": "Why is a very narrow pillar relative to the excavated height more at risk?",
                "opts": [
                  "Because it always contains less valuable ore",
                  "Because it is systematically richer in pyrite",
                  "Because it concentrates a higher stress over a smaller cross-section",
                  "Because it prevents mine ventilation"
                ],
                "c": 2,
                "e": "The width-to-height ratio of a pillar governs the stress it carries: the narrower it is for the same excavated height, the higher the stress concentrated on its cross-section, increasing the risk of crushing failure."
              }
            ]
          },
          {
            "title": "Why a pit has a limiting size",
            "content": "An open pit cannot expand indefinitely: every additional tonne of ore recovered at the bottom of the pit requires removing more waste rock on ever-wider slopes to remain stable. There is therefore an <strong>economic pit limit</strong>: the outline beyond which digging deeper would cost more (in waste rock to remove) than the value of the additional ore recovered. <br><br>To find this optimal outline, engineers divide the deposit into a <strong>block model</strong> (thousands of small volumes, each with its own estimated grade and net economic value), then look for the set of blocks to extract that maximizes total value while respecting maximum stable slopes. The <strong>Lerchs-Grossmann algorithm</strong>, historically the first to solve this problem rigorously, turns this search into a graph problem: it finds the combination of blocks that yields the greatest possible cumulative value, somewhat like searching for the most profitable path through a network of possibilities rather than testing every combination one by one.",
            "svg": "<svg viewBox=\"0 0 280 200\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"200\" fill=\"#eef1ec\"/><path d=\"M140,20 L230,60 L230,150 L140,190 L50,150 L50,60 Z\" fill=\"none\" stroke=\"#9aa8a0\" stroke-width=\"1.5\"/><path d=\"M140,45 L205,75 L205,140 L140,168 L75,140 L75,75 Z\" fill=\"none\" stroke=\"#5c8a6a\" stroke-width=\"1.5\"/><path d=\"M140,68 L182,88 L182,128 L140,148 L98,128 L98,88 Z\" fill=\"none\" stroke=\"#37474f\" stroke-width=\"2.2\"/><text x=\"232\" y=\"58\" font-size=\"6.3\" fill=\"#7a8a82\" font-family=\"sans-serif\">high-price outline</text><text x=\"207\" y=\"76\" font-size=\"6.3\" fill=\"#4a6e58\" font-family=\"sans-serif\">intermediate outline</text><text x=\"140\" y=\"108\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#37474f\" font-family=\"sans-serif\" font-weight=\"bold\">optimal pit</text><text x=\"140\" y=\"120\" text-anchor=\"middle\" font-size=\"6\" fill=\"#37474f\" font-family=\"sans-serif\">maximum NPV</text></svg>",
            "quiz": [
              {
                "q": "Why can't an open pit expand indefinitely?",
                "opts": [
                  "Because the law limits pit depth to 300 meters",
                  "Because the ore becomes chemically unstable at depth",
                  "Because the slopes automatically become vertical",
                  "Because beyond a certain limit, the cost of the additional waste rock exceeds the value of the recovered ore"
                ],
                "c": 3,
                "e": "Every expansion of the pit requires removing more waste rock on wider slopes; past a certain outline, this additional cost exceeds the value of the ore gained, which defines the economic limit."
              },
              {
                "q": "What is a block model, used for pit optimization, based on?",
                "opts": [
                  "Dividing the deposit into small volumes, each associated with an estimated grade and net economic value",
                  "A single average grade applied to the entire deposit",
                  "The number of employees available for each crew",
                  "The visual color of the ore observed at the surface"
                ],
                "c": 0,
                "e": "The block model discretizes the deposit into thousands of small volumes, each with its own estimated grade and net economic value, which makes it possible to optimize the pit outline block by block."
              },
              {
                "q": "What does the Lerchs-Grossmann algorithm seek to solve?",
                "opts": [
                  "The optimal number of trucks to purchase for the mine",
                  "The set of blocks to extract that maximizes total value subject to stable-slope constraints",
                  "The exact chemical composition of the ore",
                  "The best location for the site's administrative office"
                ],
                "c": 1,
                "e": "Lerchs-Grossmann reformulates the search for the optimal outline as a graph problem, identifying the combination of blocks that maximizes cumulative value while respecting slope constraints."
              }
            ]
          }
        ]
      },
      {
        "level": "Master's / Engineering",
        "icon": "🟣",
        "sections": [
          {
            "title": "Lerchs-Grossmann in depth: from intuition to the economic graph",
            "content": "Formally, the ultimate pit problem consists of choosing, among all possible subsets of blocks in the economic model, the one that maximizes the sum of the net values of the extracted blocks, subject to the constraint that each removed block must not destabilize the slopes of the blocks located above it. Lerchs and Grossmann (1965) showed that this combinatorial problem, seemingly intractable at the scale of a real deposit (millions of blocks), could be reformulated as the search for a <strong>maximum-value cut</strong> in a directed graph: each block becomes a vertex, and arcs connect each block to the overlying blocks required to access it, according to the chosen slope angle. <br><br>Solving this graph problem (equivalent to a maximum-flow / minimum-cut problem) gives the <strong>unique optimal pit</strong> for a given economic scenario (prices, costs, grades). In practice, these parameters are varied to generate a family of nested pits, which are then used to build the <strong>mine sequencing</strong> (pushback design) over time, often combining linear programming and metaheuristics to incorporate processing-capacity and production-rate constraints.",
            "svg": "<svg viewBox=\"0 0 280 190\" style=\"width:100%;max-width:280px;display:block;margin:12px auto\"><rect width=\"280\" height=\"190\" fill=\"#eef1ec\"/><rect x=\"10\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"60\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"110\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"160\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"210\" y=\"10\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"10\" y=\"50\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"60\" y=\"50\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"110\" y=\"50\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"160\" y=\"50\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"210\" y=\"50\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"10\" y=\"90\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"60\" y=\"90\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"110\" y=\"90\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"160\" y=\"90\" width=\"48\" height=\"38\" fill=\"#2c6e2c\"/><rect x=\"210\" y=\"90\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".55\"/><rect x=\"10\" y=\"130\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".3\"/><rect x=\"60\" y=\"130\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".3\"/><rect x=\"110\" y=\"130\" width=\"48\" height=\"38\" fill=\"#2c6e2c\" opacity=\".6\"/><rect x=\"160\" y=\"130\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".3\"/><rect x=\"210\" y=\"130\" width=\"48\" height=\"38\" fill=\"#8b1a1a\" opacity=\".3\"/><rect x=\"6\" y=\"6\" width=\"256\" height=\"126\" fill=\"none\" stroke=\"#37474f\" stroke-width=\"3\"/><rect x=\"106\" y=\"126\" width=\"56\" height=\"46\" fill=\"none\" stroke=\"#333\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><text x=\"140\" y=\"184\" text-anchor=\"middle\" font-size=\"6\" fill=\"#333\" font-family=\"sans-serif\">optimal pit (thick outline) — isolated rich block left in place (dashed)</text></svg>",
            "quiz": [
              {
                "q": "How did Lerchs and Grossmann reformulate the problem of finding the optimal pit outline?",
                "opts": [
                  "As a simple weighted-average calculation of the deposit's grades",
                  "As a dynamic programming problem applied only to the price of fuel",
                  "As the search for a maximum-value cut in a directed graph connecting each block to the blocks required to access it",
                  "As a differential equation describing fracture propagation"
                ],
                "c": 2,
                "e": "Lerchs and Grossmann showed that the optimal choice of blocks reduces to a graph problem (maximum-value cut), efficiently solvable even on a block model containing millions of elements."
              },
              {
                "q": "In the illustrated block model, why might a deep ore block remain unextracted by the optimal pit?",
                "opts": [
                  "Because its grade automatically becomes zero at depth",
                  "Because regulations prohibit exceeding a certain pit depth",
                  "Because deep blocks can never be exploited, even underground",
                  "Because the waste rock needed to access it would cost more than the value of the recovered ore"
                ],
                "c": 3,
                "e": "A block of positive value can remain outside the optimal pit if the algorithm determines that the waste rock needed to access it, given the stable slopes, costs more than the block is worth."
              },
              {
                "q": "What does generating several nested pits under different economic scenarios make it possible to build?",
                "opts": [
                  "Mine sequencing over time (pushback design)",
                  "The direct calculation of the metal's final selling price",
                  "The exact chemical composition of each block",
                  "The total number of employees needed on site"
                ],
                "c": 0,
                "e": "By varying the economic assumptions, a family of nested pits is obtained, which serves as the basis for sequencing (pushback design), combined with mathematical programming and metaheuristics."
              }
            ]
          },
          {
            "title": "Backfilling to mine better: cemented paste backfill",
            "content": "Once an underground stope has been emptied of its ore, leaving it open is not a trivial matter: it weakens neighboring pillars and can encourage <strong>subsidence</strong> (surface settlement). <strong>Cemented paste backfill</strong> (CPB) addresses this problem by directly recycling processing tailings (the same fine waste mentioned earlier) mixed with a binder (3 to 6% cement) to obtain a thick paste, pumped into the empty stope where it hardens within days or weeks, reaching a strength of roughly 0.5 to 5 MPa. <br><br>This backfill plays several roles at once: it supports the walls and limits pillar convergence, it often makes it possible to <strong>recover part of the ore left in the pillars</strong> once neighboring stopes have been consolidated — ore that would otherwise be permanently lost — and, by containing sulfide tailings underground rather than at the surface, it greatly reduces exposure to oxygen and rainwater, and therefore the risk of acid mine drainage. This is a typical example where an environmental constraint (managing tailings) becomes a technical and economic lever (ground support, ore recovery).",
            "svg": "<svg viewBox=\"0 0 300 150\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\"><rect width=\"300\" height=\"150\" fill=\"#f2ece0\"/><rect x=\"4\" y=\"10\" width=\"88\" height=\"110\" fill=\"#dcd0b0\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><rect x=\"18\" y=\"20\" width=\"20\" height=\"90\" fill=\"#5c4030\"/><rect x=\"58\" y=\"20\" width=\"20\" height=\"90\" fill=\"#5c4030\"/><text x=\"48\" y=\"128\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">1. emptied stope</text><rect x=\"106\" y=\"10\" width=\"88\" height=\"110\" fill=\"#dcd0b0\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><rect x=\"120\" y=\"20\" width=\"20\" height=\"90\" fill=\"#5c4030\"/><rect x=\"160\" y=\"20\" width=\"20\" height=\"90\" fill=\"#5c4030\"/><rect x=\"140\" y=\"20\" width=\"20\" height=\"90\" fill=\"#c0945a\"/><text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">2. paste backfill</text><rect x=\"208\" y=\"10\" width=\"88\" height=\"110\" fill=\"#dcd0b0\" stroke=\"#5c3d1e\" stroke-width=\"1\"/><rect x=\"222\" y=\"20\" width=\"20\" height=\"90\" fill=\"#c0945a\"/><rect x=\"242\" y=\"20\" width=\"20\" height=\"90\" fill=\"#c0945a\"/><rect x=\"262\" y=\"20\" width=\"20\" height=\"90\" fill=\"#3a2c1a\" opacity=\".3\"/><text x=\"252\" y=\"128\" text-anchor=\"middle\" font-size=\"6\" fill=\"#1e1a14\" font-family=\"sans-serif\">3. recovered pillar</text></svg>",
            "quiz": [
              {
                "q": "What is the main role of cemented paste backfill (CPB) in an emptied underground stope?",
                "opts": [
                  "Entirely replacing the need to dig new drifts",
                  "Supporting the walls, limiting pillar convergence and enabling recovery of part of the ore from neighboring pillars",
                  "Serving only as a haulage road for equipment",
                  "Increasing the metal grade of the ore left in place"
                ],
                "c": 1,
                "e": "The CPB mechanically supports the backfilled stope, which subsequently allows the neighboring pillars, previously left in place for support, to be safely mined."
              },
              {
                "q": "Why does paste backfill reduce the risk of acid mine drainage?",
                "opts": [
                  "Because it chemically neutralizes all the pyrite before backfilling",
                  "Because it permanently prevents any water infiltration into the mine",
                  "Because it contains sulfide tailings underground, away from oxygen and rainwater",
                  "Because it turns the tailings into marketable ore"
                ],
                "c": 2,
                "e": "By placing sulfide tailings underground rather than at the surface, exposure to atmospheric oxygen and rainwater — the two conditions required for pyrite oxidation — is greatly reduced."
              },
              {
                "q": "Where does the raw material for cemented paste backfill come from?",
                "opts": [
                  "Waste rock imported from another mine",
                  "Untreated raw ore",
                  "River sand collected at the surface",
                  "Ore processing tailings, mixed with a binder"
                ],
                "c": 3,
                "e": "CPB directly recycles the fine tailings from ore concentration, to which 3 to 6% binder is added to obtain a pumpable paste that hardens once in place."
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
    "title": "Sedimentology",
    "desc": "Sediment formation, transport and deposition: reading a landscape's history in the rock",
    "modules": [
      {
        "level": "Beginner",
        "icon": "🟢",
        "sections": [
          {
            "title": "From parent rock to sediment: weathering and erosion",
            "content": "Every sediment begins with the destruction of a pre-existing rock. <strong>Weathering</strong> refers to its breakdown in place, driven by climate: <strong>physical</strong> weathering (freeze-thaw cycles, temperature changes) fragments the rock without changing its composition, while <strong>chemical</strong> weathering (dissolution, hydrolysis, oxidation) transforms certain minerals into new products, such as clays formed from the weathering of feldspars. <strong>Erosion</strong> then takes over, tearing away and moving these particles. The result of this chain of processes is a mixture of detrital grains (quartz, clays, rock fragments) that will be transported and later deposited elsewhere — the starting point of the entire sedimentary cycle.",
            "svg": "<svg viewBox=\"0 0 300 180\" style=\"width:100%;max-width:300px;display:block;margin:12px auto\">\n<rect width=\"300\" height=\"180\" fill=\"#f2ece0\"/>\n<polygon points=\"20,150 70,60 120,150\" fill=\"#8b6f47\" stroke=\"#5c3d1e\" stroke-width=\"1.5\"/>\n<text x=\"45\" y=\"165\" fill=\"#5c3d1e\" font-size=\"8\" font-family=\"sans-serif\" text-anchor=\"middle\">Parent rock</text>\n<circle cx=\"150\" cy=\"110\" r=\"4\" fill=\"#b8933a\"/>\n<circle cx=\"160\" cy=\"125\" r=\"3\" fill=\"#8b6914\"/>\n<circle cx=\"145\" cy=\"130\" r=\"3.5\" fill=\"#a9762d\"/>\n<text x=\"150\" y=\"95\" fill=\"#5c3d1e\" font-size=\"8\" font-family=\"sans-serif\" text-anchor=\"middle\">Weathering</text>\n<path d=\"M180,130 Q220,140 260,155\" fill=\"none\" stroke=\"#2c6e8a\" stroke-width=\"2\"/>\n<text x=\"230\" y=\"120\" fill=\"#2c6e8a\" font-size=\"8\" font-family=\"sans-serif\" text-anchor=\"middle\">Erosion and transport</text>\n<circle cx=\"260\" cy=\"158\" r=\"2.5\" fill=\"#d4ab52\"/>\n<circle cx=\"268\" cy=\"160\" r=\"2\" fill=\"#8b6914\"/>\n<circle cx=\"252\" cy=\"162\" r=\"2\" fill=\"#a9762d\"/>\n</svg>",
            "quiz": [
              {
                "q": "What is the difference between physical and chemical weathering?",
                "opts": [
                  "Physical fragments the rock without changing its composition, chemical transforms the minerals",
                  "Chemical fragments without changing composition, physical transforms the minerals",
                  "They are two names for the same process",
                  "Physical weathering only occurs underwater"
                ],
                "c": 0,
                "e": "Physical weathering mechanically breaks apart the rock (freeze-thaw, temperature changes) without changing its mineral composition, while chemical weathering transforms certain minerals into new products (such as clays)."
              },
              {
                "q": "Which secondary mineral typically results from the chemical weathering of feldspars?",
                "opts": [
                  "Quartz",
                  "Clays",
                  "Olivine",
                  "Diamond"
                ],
                "c": 1,
                "e": "Hydrolysis of feldspars, a common chemical weathering process, produces clay minerals, which are very abundant in sediments and soils."
              },
              {
                "q": "What role does erosion play in the sedimentary cycle, after weathering?",
                "opts": [
                  "It directly recrystallizes the rock at depth",
                  "It tears away and moves the particles produced by weathering",
                  "It entirely replaces the need for weathering",
                  "It only affects igneous rocks"
                ],
                "c": 1,
                "e": "Once the rock has been fragmented or transformed by weathering, erosion takes over, tearing away particles and starting their transport toward a site of deposition."
              }
            ]
          },
          {
            "title": "Sediment transport: agents and grain-size sorting",
            "content": "Sediments are transported by different <strong>agents</strong> — water (rivers, marine currents), wind, ice (glaciers), or gravity (rockfalls) — each leaving a recognizable signature. During transport, particles undergo <strong>grain-size sorting</strong>: the greater the transport distance and energy, the longer the finest grains stay in suspension while coarser grains settle quickly. This sorting is accompanied by progressive <strong>rounding</strong> and <strong>wear</strong> of the grains through friction. A wind-blown dune sand, sorted and rounded over long distances, is thus easily distinguished from a glacial sediment (till), unsorted and angular, transported without sorting by ice.",
            "quiz": [
              {
                "q": "What is grain-size sorting during sediment transport?",
                "opts": [
                  "The progressive separation of grains by size according to transport energy",
                  "The progressive coloring of grains",
                  "The fusion of grains together",
                  "The total disappearance of heavy minerals"
                ],
                "c": 0,
                "e": "Grain-size sorting results from the relationship between the transporting medium's energy and grain size: fine particles remain in suspension longer than coarse grains, which settle more quickly."
              },
              {
                "q": "Why is a glacial sediment (till) typically poorly sorted and angular?",
                "opts": [
                  "Because ice sorts grains perfectly by size",
                  "Because ice transports particles in bulk, without significant sorting or rounding",
                  "Because till contains only fine grains",
                  "Because wind has previously rounded all the grains"
                ],
                "c": 1,
                "e": "Unlike water or wind, ice transports sediment in bulk without significantly sorting or wearing it, producing a heterogeneous deposit (till) with angular grains of all sizes mixed together."
              },
              {
                "q": "Which transport agent is most effective at rounding and well-sorting sand grains over long distances?",
                "opts": [
                  "Gravity (rockfall)",
                  "Wind, notably in desert dunes",
                  "Glacial ice",
                  "No agent can round grains"
                ],
                "c": 1,
                "e": "Wind transport, through the mechanism of saltation over long distances and long durations, produces sand grains that are particularly well sorted and rounded, characteristic of desert dunes."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermediate",
        "icon": "🟡",
        "sections": [
          {
            "title": "Sedimentary structures: reading the direction of deposition in rock",
            "content": "<strong>Sedimentary structures</strong> are features visible in rock that directly reveal depositional conditions. <strong>Cross-bedding</strong> (oblique layering) records the migration of dunes or ripples under wind or current action, and indicates paleocurrent direction. <strong>Grading</strong>, with grains fining upward within a bed, marks a progressive decrease in energy, typical of a turbidite. <strong>Current ripples</strong> and <strong>desiccation cracks</strong> (polygons formed by drying, cracking soil) respectively reveal hydrodynamics and periods of subaerial exposure. These structures allow geologists to reconstruct not only the depositional environment, but also the \"way-up\" direction of a bed, essential in strongly deformed terrains.",
            "quiz": [
              {
                "q": "What does cross-bedding (oblique layering) reveal?",
                "opts": [
                  "The sediment's exact chemical composition",
                  "The migration of dunes or ripples and the paleocurrent direction",
                  "The rock's absolute age in years",
                  "The water temperature at the time of deposition"
                ],
                "c": 1,
                "e": "Cross-bedding records the progression of sedimentary dunes or ripples: the orientation of the oblique layers directly indicates the direction of the current or wind that formed them."
              },
              {
                "q": "What does grading typical of a turbidite, with grains fining upward, indicate?",
                "opts": [
                  "A continuous increase in depositional energy",
                  "A progressive decrease in current energy during deposition",
                  "A total absence of current",
                  "An exclusively aeolian deposit"
                ],
                "c": 1,
                "e": "Normal grading (coarse grains at the base, fine at the top) reflects a progressive slowing of the turbidity current, with the coarsest particles settling first."
              },
              {
                "q": "What are desiccation cracks useful for to a geologist?",
                "opts": [
                  "Measuring the exact water depth during deposition",
                  "Identifying a period of subaerial exposure (soil exposed to air and dried out)",
                  "Precisely dating the rock in millions of years",
                  "Indicating an exclusively deep-ocean depositional environment"
                ],
                "c": 1,
                "e": "Desiccation cracks form when fine, water-saturated sediment is exposed to air and dries, cracking into polygons — they therefore indicate a temporary period of subaerial exposure, typical of environments like floodplains or lagoons."
              }
            ]
          },
          {
            "title": "Diagenesis: from mud to hard rock",
            "content": "<strong>Diagenesis</strong> encompasses all the physical, chemical, and biological transformations that convert a loose sediment into a <strong>consolidated sedimentary rock</strong> under the effect of burial. <strong>Compaction</strong> reduces porosity under the weight of overlying sediment, expelling pore water. <strong>Cementation</strong> precipitates minerals (calcite, silica, iron oxides) in the remaining pores, binding grains together. Other processes, such as the <strong>dissolution</strong> of certain grains or the <strong>recrystallization</strong> of unstable minerals, often accompany these transformations. Diagenesis, by definition, stops before metamorphism (which begins at higher temperatures and pressures): the boundary between the two nonetheless remains gradual rather than abrupt.",
            "quiz": [
              {
                "q": "What does compaction do during diagenesis?",
                "opts": [
                  "It adds new minerals into the sediment's pores",
                  "It reduces porosity under the weight of overlying sediment, expelling pore water",
                  "It partially melts the rock",
                  "It transforms the rock into a single mineral"
                ],
                "c": 1,
                "e": "Compaction is a mechanical process: the growing weight of sediment accumulated above packs the grains together, reduces pore space, and drives out the interstitial water held in the pores."
              },
              {
                "q": "Which diagenetic process directly binds grains together through mineral precipitation?",
                "opts": [
                  "Compaction",
                  "Cementation",
                  "Weathering",
                  "Partial melting"
                ],
                "c": 1,
                "e": "Cementation involves the precipitation of minerals (often calcite, silica, or iron oxides) in the remaining pore spaces, creating a cement that durably binds the grains together."
              },
              {
                "q": "Where does the boundary between diagenesis and metamorphism lie?",
                "opts": [
                  "There is no boundary — they are synonyms",
                  "Diagenesis stops, by definition, before the higher temperatures and pressures where metamorphism begins",
                  "Metamorphism always precedes diagenesis",
                  "Diagenesis only applies to igneous rocks"
                ],
                "c": 1,
                "e": "By definition, diagenesis covers the relatively low-temperature, low-pressure transformations a sediment undergoes; beyond a certain temperature/pressure threshold, one enters the realm of metamorphism, with the transition being gradual rather than sharp."
              }
            ]
          }
        ]
      },
      {
        "level": "Advanced",
        "icon": "🔴",
        "sections": [
          {
            "title": "Sequence stratigraphy: eustatic cycles and systems tracts",
            "content": "<strong>Sequence stratigraphy</strong> interprets the sedimentary stack as a response to variations in <strong>relative sea level</strong>, combining eustatic (global) fluctuations with local basin subsidence. A <strong>depositional sequence</strong> is divided into <strong>systems tracts</strong>: the lowstand systems tract (coarse deposits near the shelf edge, often in submarine fans), the transgressive systems tract (sea level rises, coarse sedimentation retreats toward the coast), and the highstand systems tract (renewed progradation once sea level stabilizes). The <strong>discontinuity surfaces</strong> separating these tracts — notably the maximum flooding surface and the surface of forced regression — are correlatable across the basin, and sometimes beyond, making sequence stratigraphy a powerful predictive tool in petroleum exploration.",
            "quiz": [
              {
                "q": "What does sequence stratigraphy fundamentally rely on?",
                "opts": [
                  "The exact mineral composition of each layer",
                  "The response of the sedimentary stack to variations in relative sea level",
                  "The presence of index fossils alone",
                  "The color of outcropping rocks"
                ],
                "c": 1,
                "e": "Sequence stratigraphy analyzes how the geometry and stacking of sedimentary deposits respond to variations in relative sea level, a combination of global eustasy and local basin subsidence."
              },
              {
                "q": "What characterizes the lowstand systems tract?",
                "opts": [
                  "Fine sedimentation deposited far from any detrital source",
                  "Often coarse deposits near the shelf edge, sometimes in submarine fans",
                  "Progradation occurring only at the end of the cycle",
                  "A total absence of sedimentation"
                ],
                "c": 1,
                "e": "During a sea-level lowstand, the shoreline retreats seaward and rivers can carry coarse sediment directly to the shelf edge, or even beyond into submarine fans (turbidites)."
              },
              {
                "q": "Why is sequence stratigraphy a valuable tool in petroleum exploration?",
                "opts": [
                  "Because it precisely dates rocks in absolute years",
                  "Because its discontinuity surfaces are correlatable across the basin and help predict the position of reservoirs and source rocks",
                  "Because it entirely replaces seismic data",
                  "Because it only applies to igneous rocks"
                ],
                "c": 1,
                "e": "Key sequence stratigraphy surfaces (maximum flooding surface, discontinuities) are often correlatable over large distances, helping predict the distribution of reservoirs, source rocks, and seals in a basin with sparse drilling."
              }
            ]
          },
          {
            "title": "Carbonates and early diagenesis in platform settings",
            "content": "Unlike detrital rocks, <strong>carbonate rocks</strong> most often form <strong>in situ</strong>, through biological precipitation (coral reefs, calcareous-skeleton organisms) or direct physico-chemical precipitation in shallow, warm water. This biological origin makes carbonates extremely sensitive to <strong>early diagenesis</strong>: the selective dissolution of unstable aragonite in favor of more stable calcite can create significant <strong>secondary porosity</strong>, while <strong>dolomitization</strong> (replacement of calcite by magnesium-rich dolomite) strongly alters the rock's texture and reservoir properties. These early transformations, which can occur within just a few thousand years in a shallow platform setting, explain why a carbonate's reservoir quality depends as much on its diagenetic history as on its original depositional texture.",
            "quiz": [
              {
                "q": "How does the origin of a carbonate rock typically differ from that of a detrital rock?",
                "opts": [
                  "Carbonate most often forms in situ through biological or physico-chemical precipitation, without long-distance transport of detrital grains",
                  "Carbonate always comes from the erosion of a distant igneous rock",
                  "Both form in exactly the same way",
                  "Carbonate can only form in a glacial setting"
                ],
                "c": 0,
                "e": "Unlike detrital rocks formed from the transport of particles eroded elsewhere, carbonates generally form in place, through biological activity (reefs, calcareous organisms) or physico-chemical precipitation in shallow, warm water."
              },
              {
                "q": "What does the selective dissolution of aragonite in favor of calcite cause in a carbonate?",
                "opts": [
                  "A systematic decrease in porosity",
                  "Potentially significant secondary porosity",
                  "The transformation of the carbonate into an igneous rock",
                  "No measurable change"
                ],
                "c": 1,
                "e": "Aragonite, mineralogically unstable, preferentially dissolves during early diagenesis, creating voids (secondary porosity) that can significantly improve the rock's reservoir properties."
              },
              {
                "q": "What is dolomitization?",
                "opts": [
                  "The transformation of calcite into dolomite through magnesium enrichment",
                  "The partial melting of a carbonate under high pressure",
                  "The initial deposition of calcareous sediment in a marine setting",
                  "A process that never alters reservoir properties"
                ],
                "c": 0,
                "e": "Dolomitization is a diagenetic process that replaces calcite with magnesium-rich dolomite, often significantly altering the carbonate rock's texture, porosity, and permeability."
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
    "title": "Structural Geology",
    "desc": "Folds, faults and rock deformation: reading the forces that shaped the crust",
    "modules": [
      {
        "level": "Beginner",
        "icon": "🟢",
        "sections": [
          {
            "title": "Stress and strain: how a rock deforms",
            "content": "When a rock is subjected to <strong>stress</strong> (a force per unit area), it responds with <strong>strain</strong> that typically follows three stages. The <strong>elastic</strong> domain: the rock deforms but returns to its original shape if the stress stops. If the stress increases beyond a limit (the <strong>elastic limit</strong>), the deformation becomes <strong>permanent</strong> — it can be <strong>ductile</strong> (the rock flows without breaking, like modeling clay) or <strong>brittle</strong> (the rock fractures suddenly). A rock's behavior depends on its nature, temperature, confining pressure, and strain rate: the same rock can behave in a brittle way at the surface and ductile at depth, where temperature and pressure are higher.",
            "quiz": [
              {
                "q": "What happens if the stress on an elastically deformed rock stops?",
                "opts": [
                  "It permanently keeps its deformed shape",
                  "It returns to its original shape",
                  "It breaks immediately",
                  "It melts"
                ],
                "c": 1,
                "e": "In the elastic domain, deformation is reversible: the rock returns to its original shape as soon as the deforming stress disappears, with no permanent damage."
              },
              {
                "q": "What is the difference between ductile and brittle deformation?",
                "opts": [
                  "Ductile instantly breaks the rock, brittle makes it flow",
                  "Ductile makes the rock flow without rupture, brittle fractures it suddenly",
                  "They are equivalent terms",
                  "Brittle deformation never occurs at depth"
                ],
                "c": 1,
                "e": "Ductile deformation corresponds to continuous flow of the rock without a clean break (folds), while brittle deformation corresponds to sudden rupture with loss of cohesion (faults, fractures)."
              },
              {
                "q": "Why can the same rock behave in a brittle way at the surface and ductile at depth?",
                "opts": [
                  "Because chemical composition automatically changes with depth",
                  "Because the higher temperature and confining pressure at depth favor ductile behavior",
                  "Because gravity is weaker at depth",
                  "Because rocks at depth are never subjected to stress"
                ],
                "c": 1,
                "e": "A rock's mechanical behavior depends strongly on temperature and pressure conditions: at depth, these higher conditions favor ductile flow, while at the cold surface, the rock tends to behave brittly."
              }
            ]
          },
          {
            "title": "Folds: anticlines, synclines and geometric elements",
            "content": "A <strong>fold</strong> is a bend in one or more rock layers caused by ductile deformation. A distinction is made between an <strong>anticline</strong>, folded into an upward-convex arch (the oldest layers lie at the core of the fold), and a <strong>syncline</strong>, folded into a bowl shape (the youngest layers at the core). Each fold is described using precise geometric elements: the <strong>hinge</strong> (zone of maximum curvature), the <strong>axial plane</strong> (an imaginary surface that divides the fold symmetrically), and the <strong>limbs</strong> (the portions of the layer on either side of the hinge). In petroleum exploration, anticlines play a particularly important role: their convex geometry can trap hydrocarbons migrating toward the top of the structure.",
            "quiz": [
              {
                "q": "How is an anticline distinguished from a syncline?",
                "opts": [
                  "An anticline has the oldest layers at its core, a syncline has the youngest layers at its core",
                  "They are two names for the same structure",
                  "An anticline only forms underwater",
                  "A syncline never contains sedimentary rocks"
                ],
                "c": 0,
                "e": "In an anticline, the fold forms a convex arch and the oldest layers end up exposed at the core of the structure; in a syncline, the fold forms a bowl shape and it is the youngest layers that occupy the core."
              },
              {
                "q": "What is a fold's hinge?",
                "opts": [
                  "The base of the fold, always horizontal",
                  "The zone of maximum curvature of the fold",
                  "A name given only to synclinal folds",
                  "A layer that is never folded"
                ],
                "c": 1,
                "e": "The hinge is the part of the fold where curvature is most pronounced, separating the two limbs that extend on either side."
              },
              {
                "q": "Why are anticlines particularly sought after in petroleum exploration?",
                "opts": [
                  "Because they never contain water",
                  "Because their convex geometry can trap hydrocarbons migrating toward the top of the structure",
                  "Because they are always associated with igneous rocks",
                  "Because they are easier to drill than synclines"
                ],
                "c": 1,
                "e": "Hydrocarbons, lighter than water, migrate upward: the convex shape of an anticline, when capped by an impermeable seal, forms a classic structural trap where oil or gas can accumulate."
              }
            ]
          }
        ]
      },
      {
        "level": "Intermediate",
        "icon": "🟡",
        "sections": [
          {
            "title": "Faults: normal, reverse and strike-slip",
            "content": "A <strong>fault</strong> is a fracture along which relative displacement of the two blocks has occurred. Three main families exist, depending on the stress regime. A <strong>normal fault</strong> results from <strong>extension</strong>: the upper block (hanging wall) moves down relative to the lower block (footwall). A <strong>reverse fault</strong> results from <strong>compression</strong>: the hanging wall moves up relative to the footwall, with a fault plane generally dipping more than 45°, while a <strong>thrust fault</strong> refers to a low-angle reverse fault. A <strong>strike-slip fault</strong> (or transform fault) accommodates <strong>horizontal shear</strong>: the two blocks slide laterally past each other, with no significant vertical movement. Recognizing the fault type directly reveals the regional tectonic regime.",
            "quiz": [
              {
                "q": "Which stress regime typically produces a normal fault?",
                "opts": [
                  "Compression",
                  "Extension",
                  "Pure horizontal shear",
                  "Rotation alone"
                ],
                "c": 1,
                "e": "A normal fault forms under an extensional regime: the upper block (hanging wall) drops relative to the lower block (footwall) as the crust stretches overall."
              },
              {
                "q": "How is a thrust fault distinguished from an ordinary reverse fault?",
                "opts": [
                  "A thrust fault is a low-angle reverse fault, while a classic reverse fault is steeper",
                  "A thrust fault can never displace sedimentary rocks",
                  "They are two completely independent tectonic processes",
                  "A thrust fault only forms under extension"
                ],
                "c": 0,
                "e": "A thrust fault is a special case of a reverse fault characterized by a low-angle fault plane (often under 45°, sometimes nearly horizontal), capable of transporting rock masses over large horizontal distances."
              },
              {
                "q": "What movement characterizes a strike-slip fault?",
                "opts": [
                  "Vertical displacement only",
                  "A horizontal lateral sliding of the two blocks, with no significant vertical movement",
                  "A full rotation of the block around a vertical axis",
                  "A fusion of the two blocks along the fault plane"
                ],
                "c": 1,
                "e": "A strike-slip (or transform) fault accommodates essentially horizontal shear: the two blocks slide laterally against each other, with no marked uplift or subsidence."
              }
            ]
          },
          {
            "title": "Measuring a structure: strike, dip and the geologist's compass",
            "content": "To describe the orientation of a bedding plane or fault plane in the field, geologists measure two values with a <strong>geologic compass</strong>. <strong>Strike</strong> is the orientation of the line of intersection between the plane and a horizontal plane, expressed in degrees relative to north. <strong>Dip</strong> is the angle of inclination of the plane relative to horizontal, measured perpendicular to the strike, along with its direction (dip always \"points\" toward the downward slope of the inclined plane). These measurements, plotted on a map using a standardized symbol (a T-shape with a number indicating the dip angle), allow geologists to reconstruct the three-dimensional underground geometry of a fold or fault from point observations at the surface — the foundation of every structural geological map.",
            "quiz": [
              {
                "q": "What does the strike (or azimuth) of a geological plane measure?",
                "opts": [
                  "The angle of inclination of the plane relative to horizontal",
                  "The orientation, relative to north, of the line of intersection between the plane and a horizontal plane",
                  "The depth of the plane below the surface",
                  "The mineralogical composition of the plane"
                ],
                "c": 1,
                "e": "Strike corresponds to the orientation, expressed in degrees relative to north, of the horizontal line contained within the measured plane — that is, the intersection of that plane with a horizontal plane."
              },
              {
                "q": "In what direction, relative to the strike, is dip measured?",
                "opts": [
                  "In the same direction as the strike",
                  "Perpendicular to the strike",
                  "Always due north, regardless of the structure",
                  "Dip has no direction of its own"
                ],
                "c": 1,
                "e": "Dip is measured in the plane perpendicular to the strike: it is the maximum angle of inclination of the plane relative to horizontal, along with a direction of inclination."
              },
              {
                "q": "What are strike and dip measurements plotted on a geological map used for?",
                "opts": [
                  "Only to decorate the map with no scientific use",
                  "To reconstruct the three-dimensional underground geometry of a fold or fault from point observations",
                  "To measure the absolute age of rocks",
                  "To entirely replace drilling data"
                ],
                "c": 1,
                "e": "By combining many point measurements of strike and dip in the field, a geologist can extrapolate the three-dimensional geometry of structures at depth, well beyond the points of direct observation."
              }
            ]
          }
        ]
      },
      {
        "level": "Advanced",
        "icon": "🔴",
        "sections": [
          {
            "title": "Kinematic indicators in ductile shear zones",
            "content": "In a <strong>ductile shear zone</strong>, rocks flow plastically without a clean break, but develop internal structures that reveal the <strong>sense of shear</strong>. <strong>Sigma clasts</strong> and <strong>delta clasts</strong> — rigid grains surrounded by an asymmetric tail of more ductile material — point in the direction of relative motion. <strong>Mylonitic foliation (S)</strong> and <strong>shear bands (C)</strong> together form the <strong>S-C fabric</strong>: the acute angle between these two families of planes directly indicates the sense of shear. At the grain scale, <strong>oblique extinction</strong> of certain minerals (quartz, micas) under polarized light reveals a crystal rotation consistent with the sense of deformation. Combined, these indicators allow the kinematics of a shear zone to be confidently reconstructed, essential for understanding the tectonic evolution of a mountain range.",
            "quiz": [
              {
                "q": "What are sigma clasts and delta clasts in a ductile shear zone?",
                "opts": [
                  "Exclusively igneous minerals with no link to deformation",
                  "Rigid grains surrounded by an asymmetric tail of ductile material, indicating the sense of motion",
                  "Fossils characteristic of these zones",
                  "Empty cavities left by dissolution"
                ],
                "c": 1,
                "e": "Sigma clasts and delta clasts are porphyroclasts (resistant grains) whose asymmetric recrystallization tail points in the direction of shear, serving as a reliable kinematic indicator."
              },
              {
                "q": "How does the S-C fabric help determine the sense of shear?",
                "opts": [
                  "By measuring only the color of the rock",
                  "Through the acute angle between the mylonitic foliation (S) and the shear bands (C)",
                  "By counting the number of minerals present",
                  "The S-C fabric gives no kinematic information at all"
                ],
                "c": 1,
                "e": "The acute angle formed between the S foliation planes and the C shear bands, consistently oriented across the zone, directly indicates the sense of shear the rock has undergone."
              },
              {
                "q": "What does oblique extinction observed under a polarizing microscope on certain mylonite minerals reveal?",
                "opts": [
                  "The exact temperature at which the rock formed",
                  "A crystal rotation consistent with the sense of deformation",
                  "The mineral's absolute age",
                  "Only the mineral's chemical composition"
                ],
                "c": 1,
                "e": "Oblique extinction reflects internal deformation of the crystal lattice (progressive rotation), whose consistent orientation across the sample confirms the sense of shear inferred from other indicators."
              }
            ]
          },
          {
            "title": "Extensional basins and salt tectonics",
            "content": "In an <strong>extensional basin</strong>, crustal thinning is often accompanied by thick evaporite (salt) deposits, which have a unique mechanical property: under the effect of later sedimentary loading, salt behaves like a highly viscous fluid and flows (<strong>halokinesis</strong>), rather than deforming like an ordinary rock. This behavior produces spectacular structures: <strong>salt diapirs</strong> that pierce vertically through overlying layers, <strong>minibasins</strong> that sink between diapirs as salt migrates laterally, and growth faults associated with <strong>salt tectonics</strong>. These structures carry considerable economic importance: diapir flanks and subsalt traps hold a significant share of the petroleum reserves discovered in basins such as the Gulf of Mexico or Brazil's offshore Santos Basin.",
            "quiz": [
              {
                "q": "Why does salt behave differently from other sedimentary rocks under loading?",
                "opts": [
                  "Because it is always denser than the surrounding rocks",
                  "Because it behaves like a highly viscous fluid and can flow rather than fracture",
                  "Because it contains no crystalline minerals at all",
                  "Because it does not react to any mechanical stress"
                ],
                "c": 1,
                "e": "Unlike most sedimentary rocks, salt has very low mechanical strength and a density that does not change with burial: under loading, it tends to flow like a viscous fluid rather than behaving brittly or compacting normally."
              },
              {
                "q": "What is a salt diapir?",
                "opts": [
                  "A horizontal, undeformed salt layer",
                  "A vertical intrusion of salt that pierces through overlying sedimentary layers",
                  "Only a type of normal fault",
                  "A rare mineral associated with rock salt"
                ],
                "c": 1,
                "e": "A salt diapir is a structure formed as salt, less dense and mechanically more mobile than the surrounding sediment, rises and pierces vertically through the layers above it."
              },
              {
                "q": "Why does salt tectonics carry major economic importance in certain petroleum basins?",
                "opts": [
                  "Because salt itself is a source of hydrocarbons",
                  "Because the associated structures (diapir flanks, subsalt traps) hold a significant share of discovered reserves",
                  "Because it systematically prevents any petroleum accumulation",
                  "Because it only affects basins with no petroleum interest"
                ],
                "c": 1,
                "e": "Salt movement creates a variety of structural traps (against diapir flanks, beneath salt sheets) that have led to the discovery of major petroleum reserves in basins such as the Gulf of Mexico and the Santos Basin."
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
  }
];
