# Wildpath — Landing page voyage/trek (React + Vite)

Landing page one-page pour une agence de treks en haute montagne. Thème "alpenglow" :
fond nuit alpine, accent lumière du matin sur les sommets, profils altimétriques dessinés
en SVG, typographie condensée façon signalétique de sentier.

## Local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Déployer sur Netlify

1. Poussez le projet sur GitHub.
2. Sur app.netlify.com → **Add new site → Import an existing project** → sélectionnez le dépôt.
3. Netlify lit `netlify.toml` automatiquement (build: `npm run build`, publish: `dist`).
4. **Deploy site**.

Ou en une commande avec la CLI :
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## Personnaliser

- `src/data/treks.js` — les itinéraires proposés
- `src/components/ElevationProfile.jsx` — le profil altimétrique (points `camps`)
- `src/components/Hero.jsx` — accroche et coordonnées GPS affichées
