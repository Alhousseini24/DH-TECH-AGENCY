export default function (config) {
  config.addPassthroughCopy({ "src/assets": "assets", "src/css": "css", "src/js": "js" });
  // Sortie sûre pour les données structurées JSON-LD
  config.addFilter("json", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));
  return {
    dir: { input: "src", output: "_site" },
    htmlTemplateEngine: "njk",
    // Le site est publié dans un sous-dossier de GitHub Pages.
    // Avec un nom de domaine propre, remplacer par "/" (et changer url dans src/_data/site.js).
    pathPrefix: "/DH-TECH-AGENCY/",
  };
}
