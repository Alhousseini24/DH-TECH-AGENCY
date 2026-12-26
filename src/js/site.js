// Menu mobile
const boutonMenu = document.querySelector(".bouton-menu");
const menu = document.getElementById("menu");
const fermerMenu = () => {
  menu.classList.remove("ouvert");
  boutonMenu.setAttribute("aria-expanded", "false");
};
boutonMenu.addEventListener("click", () => {
  const ouvert = menu.classList.toggle("ouvert");
  boutonMenu.setAttribute("aria-expanded", String(ouvert));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("ouvert")) {
    fermerMenu();
    boutonMenu.focus();
  }
});

// Filtre des réalisations
const filtres = document.querySelector(".filtres");
if (filtres) {
  filtres.hidden = false;
  filtres.addEventListener("click", (e) => {
    const bouton = e.target.closest("button");
    if (!bouton) return;
    for (const b of filtres.children) b.setAttribute("aria-pressed", String(b === bouton));
    for (const p of document.querySelectorAll(".projet"))
      p.hidden = Boolean(bouton.dataset.filtre) && p.dataset.type !== bouton.dataset.filtre;
  });
}

// Formulaires : préparent un message WhatsApp que le visiteur envoie lui-même
for (const form of document.querySelectorAll("form[data-whatsapp]")) {
  const parametres = new URLSearchParams(location.search);
  for (const nom of ["service", "offre"]) {
    const champ = form.querySelector(`#${nom}`);
    const valeur = parametres.get(nom);
    if (champ && valeur && [...champ.options].some((o) => o.value === valeur)) champ.value = valeur;
  }
  // Une offre intégrée couvre plusieurs besoins
  if (form.querySelector("#offre")?.value) form.querySelector("#service").value = "plusieurs";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const lignes = [`Bonjour DH TECH. ${form.dataset.objet ?? "Message depuis le site"} :`];
    for (const champ of form.querySelectorAll("[data-libelle]")) {
      if (!champ.value.trim()) continue;
      const texte = champ.tagName === "SELECT" ? champ.selectedOptions[0].text : champ.value.trim();
      lignes.push(`${champ.dataset.libelle} : ${texte}`);
    }
    const adresse = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(lignes.join("\n"))}`;
    window.open(adresse, "_blank", "noopener");
    const statut = form.querySelector("[role=status]");
    const lien = document.createElement("a");
    lien.href = adresse;
    lien.textContent = "Ouvrir WhatsApp";
    statut.replaceChildren("Il reste à envoyer le message dans WhatsApp. S'il ne s'est pas ouvert : ", lien);
  });
}
