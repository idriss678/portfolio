# Portfolio — Idriss Abdellaoui

Mon portfolio personnel, sur le thème d'un jeu de football : chaque projet est présenté sous forme de carte de joueur, avec sa description, ses technologies et un lien vers le code.

**En ligne :** https://idriss678.github.io/portfolio/

## Technique

- React 18 et Vite
- CSS sans librairie externe
- Déploiement automatique sur GitHub Pages à chaque push sur `main` (GitHub Actions)
- Les projets sont centralisés dans `src/data/projectsData.js`, ce qui permet d'en ajouter un sans toucher aux composants

## Lancer en local

```bash
npm install
npm run dev
```

## Structure

```
src/
  components/   cartes de joueur, barre latérale, fenêtres
  pages/        accueil, équipe, contact…
  data/         données des projets
  styles/       feuilles de style
```
