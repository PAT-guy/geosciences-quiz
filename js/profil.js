function _buildProfileDesc(top3, scores) {
  if (!top3 || !top3.length) return "";
  var d1 = top3[0] ? top3[0].key : "",
    d2 = top3[1] ? top3[1].key : "",
    d3 = top3[2] ? top3[2].key : "";
  var p = {
    "terrain-exploration-mobilite":
      "Tu es un explorateur nomade. Tu t’épanouis sur le terrain, dans l’incertitude et les contextes internationaux.",
    "terrain-exploration-impact":
      "Tu cherches à découvrir et changer les choses. Le terrain et les projets à fort enjeu social t’animent.",
    "terrain-certitude-impact":
      "Tu es un opérationnel rigoureux. Tu aimes le terrain avec un cadre clair et des résultats concrets.",
    "bureau-certitude-contact":
      "Tu es fait pour le conseil ou la gestion de projets techniques. Analyse structurée et contact client.",
    "bureau-exploration-impact":
      "Tu aimes modéliser et découvrir par les données. R&D, géologie numérique ou nouveaux secteurs.",
    "labo-exploration-impact":
      "Tu es un scientifique au sens profond. Recherche fondamentale, géochimie, pétrologie.",
    "labo-certitude-contact":
      "Tu aimes l’analyse précise et la transmission. Enseignement ou expertise analytique.",
    "contact-impact-terrain":
      "L’humain et l’utilité sociale te motivent. Coopération internationale, eau potable, médiation.",
    "contact-impact-bureau":
      "Tu combines influence et analyse. Enseignement, formation, expertise institutionnelle.",
    "mobilite-exploration-terrain":
      "L’aventure géoscientifique à l’international t’attire. Expatriation et zones isolées.",
  };
  var k1 = d1 + "-" + d2 + "-" + d3,
    k2 = d1 + "-" + d3 + "-" + d2,
    k3 = d2 + "-" + d1 + "-" + d3;
  return (
    p[k1] ||
    p[k2] ||
    p[k3] ||
    "Ton profil est orienté " +
      (top3[0] ? top3[0].hi : "") +
      ". Explore les métiers ci-dessous."
  );
}
