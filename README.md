# Site DH TECH

Site vitrine statique, construit avec [Eleventy](https://www.11ty.dev/) à partir du dossier `src/`.

## Commandes

```bash
npm install     # une seule fois
npm run dev     # aperçu local : http://localhost:8080/DH-TECH-AGENCY/
npm run build   # génère le site dans _site/
```

## Où modifier les contenus

| Contenu | Fichier |
|---|---|
| Téléphones, email, adresse, réseaux sociaux, menu | `src/_data/site.js` |
| Liens des spots publicitaires | `src/_data/spots.js` |
| Projets | `src/_data/projets.js` |
| Témoignages, clients, équipe | `src/_data/temoignages.js`, `clients.js`, `equipe.js` |
| Pôles et prestations | `src/_data/poles.js` |
| Offres et questions fréquentes | `src/_data/offres.js`, `faq.js` |

Pour ouvrir le pôle cybersécurité : retirer `preparation: true` dans `poles.js`, ajouter une image et des livrables, puis revoir ses textes et la question correspondante dans `faq.js`.

## Mise en ligne

Le workflow `.github/workflows/deploy.yml` publie le site à chaque envoi sur `main`.
Réglage à faire une fois : GitHub, Settings, Pages, Source : **GitHub Actions**.

## Ancien site

`index.html`, `404.html`, `pages/`, `css/`, `js/` et `assets/` à la racine sont l'ancien site. Ils ne sont pas publiés par Eleventy et pourront être supprimés après la mise en ligne.
