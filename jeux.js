const themes = [
  {
    id: "probabilites",
    titre: "Probabilités",
    icone: "🎲",
    description: "Hasard, simulations et espérance mathématique.",
  },
  {
    id: "combinatoire",
    titre: "Combinatoire",
    icone: "🃏",
    description: "Dénombrement, arrangements et configurations.",
  },
  {
    id: "logique",
    titre: "Logique et déduction",
    icone: "🧩",
    description: "Indices, raisonnement et résolution d’énigmes.",
  },
  {
    id: "strategie",
    titre: "Jeux de stratégie",
    icone: "♟️",
    description: "Décisions, positions gagnantes et stratégies optimales.",
  },
  {
    id: "geometrie",
    titre: "Géométrie et pavages",
    icone: "📐",
    description: "Formes, symétries et défis spatiaux.",
  },
  {
    id: "nombres",
    titre: "Nombres et magie mathématique",
    icone: "🔢",
    description: "Algorithmes, régularités et tours surprenants.",
  },
];
const jeux = [
  // {
  //   titre: "Blackjack",
  //   url: "https://blackjack-labo.onrender.com/",
  //   icone: "♠️",
  //   categorie: "Probabilités",
  //   theme: "probabilites",
  //   description: "Explorez les probabilités et les stratégies du blackjack.",
  //   disponible: true,
  // },
  {
    titre: "La roulette",
    dossier: "roulette",
    icone: "🎡",
    categorie: "Probabilités",
    theme: "probabilites",
    description: "Faites tourner la roue et observez les gains et les pertes.",
    disponible: true,
  },
  {
    titre: "La roulette européenne",
    dossier: "roulette-europeenne",
    icone: "🎰",
    categorie: "Probabilités",
    theme: "probabilites",
    description: "Placez vos mises, faites tourner la roulette et explorez les probabilités de gain.",
    disponible: true,
  },
  {
    titre: "Dobble",
    dossier: "dobble",
    icone: "👁️",
    categorie: "Logique",
    theme: "logique",
    description: "Observez les cartes, repérez le symbole commun et améliorez votre rapidité.",
    disponible: true,
  },
  {
    titre: "Monty Hall",
    dossier: "monty-hall",
    icone: "🚪",
    categorie: "Probabilités",
    theme: "probabilites",
    description: "Vaut-il mieux changer de porte ? Explorez de 3 à 100 portes.",
    disponible: true,
  },
  {
    titre: "Le paradoxe des anniversaires",
    dossier: "anniversaires",
    icone: "🎂",
    categorie: "Probabilités",
    theme: "probabilites",
    description:
      "Simulez des groupes et explorez la probabilité d’un anniversaire commun.",
    disponible: true,
  },
  // {
  //   titre: "Les dés non transitifs",
  //   icone: "🎲",
  //   theme: "probabilites",
  //   description:
  //     "Découvrez des dés qui se battent les uns les autres en cycle.",
  // },
  /* {
    titre: "La marche aléatoire",
    icone: "👣",
    theme: "probabilites",
    description:
      "Simulez des déplacements au hasard et observez leur distribution.",
  }, */
  {
    titre: "SET",
    dossier: "set",
    icone: "🃏",
    theme: "combinatoire",
    description: "Observez les cartes et trouvez tous les SET parmi les 12 cartes proposées.",
    disponible: true,
  },
  {
    titre: "Le tour de magie des cinq cartes",
    dossier: "tour-magie-5-cartes",
    icone: "🃏",
    categorie: "Magie et mathématiques",
    theme: "nombres",
    description: "Découvrez comment deviner une carte cachée grâce au principe des tiroirs et aux permutations.",
    disponible: true,
  },
  // {
  //   titre: "Pig — Le jeu de dés",
  //   dossier: "pig",
  //   icone: "🎲",
  //   categorie: "Probabilités",
  //   theme: "probabilites",
  //   description: "Prenez des risques, accumulez des points et découvrez la stratégie optimale pour gagner.",
  //   disponible: true,
  // },
  {
    titre: "Pig — Conseiller stratégique",
    dossier: "pig-conseiller",
    icone: "🎲",
    categorie: "Probabilités",
    theme: "probabilites",
    description: "Analysez vos décisions au jeu Pig et comparez-les à la stratégie optimale.",
    disponible: true,
  },
  {
    titre: "Blackjack — Conseiller stratégique",
    dossier: "blackjack-conseiller",
    icone: "🃏",
    categorie: "Probabilités",
    theme: "probabilites",
    description: "Explorez la stratégie de base du blackjack, le comptage des cartes et l'influence de la composition du paquet sur vos décisions.",
    disponible: true,
  },
//   {
//     titre: "Le triangle de Pascal",
//     dossier: "pascal",
//     icone: "🔺",
//     categorie: "Combinatoire",
//     theme: "combinatoire",
//     description: "Construisez, explorez et coloriez le triangle de Pascal pour découvrir ses nombreuses propriétés mathématiques.",
//     disponible: true,
// },
  // {
  //   titre: "Permutations et anagrammes",
  //   icone: "🔤",
  //   theme: "combinatoire",
  //   description: "Construisez et dénombrez les arrangements de lettres.",
  // },
  // {
  //   titre: "Logigrammes",
  //   icone: "🗒️",
  //   theme: "logique",
  //   description: "Croisez les indices pour compléter une grille de déduction.",
  // },
  // {
  //   titre: "Nonogrammes",
  //   icone: "▦",
  //   theme: "logique",
  //   description: "Reconstituez une image à partir d’indices numériques.",
  // },
//   {
//     titre: "Break the Code",
//     dossier: "break-the-code",
//     icone: "🔐",
//     categorie: "Logique et déduction",
//     theme: "logique",
//     description: "Découvrez un code secret en posant les meilleures questions et en éliminant les configurations impossibles.",
//     disponible: true,
//   },
//   {
//     titre: "Mastermind",
//     dossier: "mastermind",
//     icone: "🔴",
//     categorie: "Logique et déduction",
//     theme: "logique",
//     description: "Découvrez le code secret grâce au raisonnement déductif et aux stratégies de résolution.",
//     disponible: true,
// },
//   {
//     titre: "Shut the Box",
//     dossier: "shut-the-box",
//     icone: "🎲",
//     categorie: "Probabilités",
//     theme: "probabilites",
//     description: "Fermez les clapets, minimisez votre score et découvrez la stratégie optimale.",
//     disponible: true,
//   },
//   {
//     titre: "Les tours de Hanoï",
//     dossier: "hanoi",
//     icone: "🗼",
//     categorie: "Jeux de stratégie",
//     theme: "strategie",
//     description: "Déplacez les disques en un minimum de coups et découvrez la récursivité.",
//     disponible: true,
//   },
  {
    titre: "Nim à un tas",
    dossier: "nim/nim-1-tas",
    icone: "🪙",
    categorie: "Jeux de stratégie",
    theme: "strategie",
    description: "Retirez des jetons et découvrez la stratégie gagnante du jeu de Nim.",
    disponible: true,
  },
  {
    titre: "Nim à deux tas",
    dossier: "nim/nim-2-tas",
    icone: "⚖️",
    categorie: "Jeux de stratégie",
    theme: "strategie",
    description: "Retirez des jetons de deux tas et découvrez les positions gagnantes et perdantes.",
    disponible: true,
  },
  {
    titre: "Nim à plusieurs tas",
    dossier: "nim/nim-plusieurs-tas",
    icone: "🧮",
    categorie: "Jeux de stratégie",
    theme: "strategie",
    description: "Découvrez la somme de Nim et les stratégies gagnantes du jeu à plusieurs tas.",
    disponible: true,
  },
  {
    titre: "Notakto à une grille",
    dossier: "notakto",
    icone: "❌",
    categorie: "Jeux de stratégie",
    theme: "strategie",
    description: "Une variante du tic-tac-toe dans laquelle les deux joueurs placent des X et le premier qui complète un alignement perd.",
    disponible: true,
  },
  {
    titre: "Le chocolat empoisonné",
    dossier: "chomp",
    icone: "🍫",
    categorie: "Jeux de stratégie",
    theme: "strategie",
    description: "Partagez une tablette de chocolat sans manger le carré empoisonné et découvrez le vol de stratégie.",
    disponible: true,
  },
  // {
  //   titre: "Dominos et trominos",
  //   icone: "🁣",
  //   theme: "geometrie",
  //   description: "Recouvrez des échiquiers et explorez les impossibilités.",
  // },
  // {
  //   titre: "Pentominos",
  //   icone: "🧩",
  //   theme: "geometrie",
  //   description: "Assemblez les douze pièces pour former des rectangles.",
  // },
  {
    titre: "Le tour des 21 cartes",
    dossier: "21-cartes",
    icone: "♠️",
    theme: "nombres",
    description: "Explorez les mathématiques derrière un tour de magie.",
    disponible: false,
  },
  // {
  //   titre: "Carrés magiques",
  //   icone: "🔢",
  //   theme: "nombres",
  //   description: "Disposez les nombres pour obtenir des sommes identiques.",
  // },
  // {
  //   titre: "La routine de Kaprekar",
  //   icone: "🔄",
  //   theme: "nombres",
  //   description: "Découvrez ce qui se cache derrière le nombre 6174.",
  // },
];
const catalogue = document.querySelector("#catalogue");
const navigation = document.querySelector("#themes");
function element(tag, classe, texte) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texte !== undefined) el.textContent = texte;
  return el;
}
for (const theme of themes) {
  const groupe = jeux.filter((j) => j.theme === theme.id);
  const lien = element("a", "", theme.icone + " " + theme.titre);
  lien.href = "#" + theme.id;
  navigation.append(lien);
  const section = element("section", "theme");
  section.id = theme.id;
  const titre = element("h2", "", theme.icone + " " + theme.titre);
  titre.append(
    element(
      "span",
      "theme-count",
      groupe.filter((j) => j.disponible).length + " disponible(s)",
    ),
  );
  section.append(titre, element("p", "theme-description", theme.description));
  const grille = element("div", "grid");
  for (const jeu of [...groupe].sort(
    (a, b) => Number(!!b.disponible) - Number(!!a.disponible),
  )) {
    const carte = element("article", jeu.disponible ? "card" : "card future");
    carte.append(
      element("span", "emoji", jeu.icone),
      element("span", "tag", jeu.categorie || theme.titre),
      element("h3", "", jeu.titre),
      element("p", "", jeu.description),
    );
    const action = element(
      jeu.disponible ? "a" : "span",
      jeu.disponible ? "action" : "pending",
      jeu.disponible ? "Ouvrir l’activité" : "À venir",
    );
    if (jeu.disponible) action.href = jeu.url || `./${jeu.dossier}/`;
    carte.append(action);
    grille.append(carte);
  }
  section.append(grille);
  catalogue.append(section);
}
