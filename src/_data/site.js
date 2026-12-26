// Informations générales, utilisées sur toutes les pages.
export default {
  nom: "DH TECH",
  url: "https://alhousseini24.github.io/DH-TECH-AGENCY",
  // Laisser vide tant que l'adresse n'appartient pas à DH TECH : elle s'affichera partout une fois remplie.
  email: "",
  tel: { affiche: "+223 69 02 39 57", lien: "+22369023957" },
  tel2: { affiche: "+223 70 19 16 24", lien: "+22370191624" },
  whatsapp: "22369023957",
  adresse: "Hippodrome, Bamako, Mali",
  horaires: ["Lundi au vendredi : 8 h à 18 h", "Samedi : 9 h à 14 h"],
  // Ajouter ici les pages officielles, par exemple { nom: "Facebook", lien: "https://..." }
  reseaux: [],
  annee: new Date().getFullYear(),
  menu: [
    { nom: "Expertises", lien: "/expertises/" },
    { nom: "Offres", lien: "/offres/" },
    { nom: "Réalisations", lien: "/realisations/" },
    { nom: "Ressources", lien: "/ressources/" },
    { nom: "À propos", lien: "/a-propos/" },
    { nom: "Contact", lien: "/contact/" },
  ],
};
