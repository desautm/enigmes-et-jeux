const jeux = [
  {
    titre: "Monty Hall",
    dossier: "monty-hall",
    icone: "🚪",
    categorie: "Probabilités",
    description: "Vaut-il mieux changer de porte ?",
    disponible: true,
  },
  {
    titre: 'Le paradoxe des anniversaires',
    dossier: 'anniversaires',
    icone: '🎂',
    categorie: 'Probabilités',
    description: 'Combien de personnes faut-il réunir pour que deux d’entre elles partagent la même date d’anniversaire ?',
    disponible: true
  },
  {
    titre: "La roulette",
    dossier: "roulette",
    icone: "🎡",
    categorie: "Probabilités",
    description: "Faites tourner la roue et observez les gains et les pertes.",
    disponible: true,
  },
  {
    titre: "Blackjack",
    url: "https://blackjack-labo.onrender.com/",
    icone: "♠️",
    categorie: "Probabilités",
    description: "Explorez les probabilités et les stratégies du blackjack.",
    disponible: true,
  },
  {
    titre: "SET",
    dossier: "set",
    icone: "🃏",
    categorie: "Combinatoire",
    description: "Repérez les ensembles de trois cartes.",
    disponible: false,
  },
  {
    titre: "Nim",
    dossier: "nim",
    icone: "🪙",
    categorie: "Stratégie",
    description: "Découvrez les stratégies gagnantes du jeu de Nim.",
    disponible: false,
  },
  {
    titre: "Shut the Box",
    dossier: "shut-the-box",
    icone: "🎲",
    categorie: "Probabilités",
    description: "Fermez les cases en utilisant les résultats des dés.",
    disponible: false,
  },
  {
    titre: "Le tour des 21 cartes",
    dossier: "21-cartes",
    icone: "♠️",
    categorie: "Logique",
    description: "Explorez les mathématiques derrière un tour de magie.",
    disponible: false,
  },
];
const catalogue = document.querySelector("#catalogue");
for (const jeu of jeux) {
  const carte = document.createElement("article");
  carte.className = "card";
  for (const [tag, classe, texte] of [
    ["span", "emoji", jeu.icone],
    ["span", "tag", jeu.categorie],
    ["h3", "", jeu.titre],
    ["p", "", jeu.description],
  ]) {
    const el = document.createElement(tag);
    el.className = classe;
    el.textContent = texte;
    carte.append(el);
  }
  const action = document.createElement(jeu.disponible ? "a" : "span");
  action.className = jeu.disponible ? "action" : "pending";
  action.textContent = jeu.disponible ? "Ouvrir l’activité" : "À venir";
  if (jeu.disponible) action.href = jeu.url || `./${jeu.dossier}/`;
  carte.append(action);
  catalogue.append(carte);
}
