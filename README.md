# Boost ta com’ d’indépendant

Mini-site mobile-first pour diagnostiquer tes priorités de communication et passer à l’action.

## Démarrage

- **Installer**: `pnpm install`
- **Développement**: `pnpm dev`
- **Build**: `pnpm build`
- **Preview**: `pnpm preview`
- **Lint**: `pnpm lint`
- **Format**: `pnpm format`
- **Tests**: `pnpm test`

## Environnements

- Analytics Plausible (optionnel): créer `.env` avec `VITE_PLAUSIBLE_DOMAIN=ton-domaine.plausible.io`

## Déploiement GitHub Pages

1. Pousser sur `main` et activer GitHub Pages sur la branche `gh-pages`.
2. Le workflow `deploy.yml` build et publie `dist`.
3. Le `base` est ajusté automatiquement si `GITHUB_PAGES=true` pendant le build.

## Structure

- `src/routes/` pages React (Home, Diagnostic, Résultats, Ressources, Exemples)
- `src/components/` UI maison
- `src/data/` questions, ressources, personas
- `src/logic/` algorithme de priorisation + tests
- `src/styles/` Tailwind

## Qualité

- Mobile-first, dark par défaut, contrastes AA.
- A11y: focus visible, aria-pressed, navigation clavier.
- PWA basique: manifest + service worker cache-first.
- Router en hash pour compatibilité GitHub Pages.

## SEO

- Meta title/description, Open Graph/Twitter.
- `public/sitemap.xml` et `public/robots.txt` (remplacer `your-domain.example`).
