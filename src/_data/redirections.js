// Anciennes adresses du site : elles renvoient vers les nouvelles pages.
const r = {
  "a-propos": "/a-propos/", equipe: "/a-propos/#equipe", services: "/expertises/", solutions: "/offres/",
  realisations: "/realisations/", "etudes-de-cas": "/realisations/", blog: "/ressources/", faq: "/ressources/",
  contact: "/contact/", "rendez-vous": "/contact/", devis: "/devis/", "mentions-legales": "/mentions-legales/",
  "politique-confidentialite": "/confidentialite/", cgu: "/mentions-legales/",
  "services/applications-web": "/expertises/logiciels/", "services/creation-site-web": "/expertises/logiciels/",
  "services/maintenance": "/expertises/logiciels/", "services/automatisation-ia": "/expertises/intelligence-artificielle/",
  "services/marketing-digital": "/expertises/marketing/", "services/communication-digitale": "/expertises/marketing/",
  "services/reseaux-sociaux": "/expertises/marketing/", "services/branding": "/expertises/audiovisuel/",
  "services/graphisme-video": "/expertises/audiovisuel/", "services/formations": "/formation/", "services/documents": "/documents/",
};
export default Object.entries(r).map(([de, vers]) => ({ de, vers }));
