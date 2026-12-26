# Robostral

Site vitrine premium en français pour un concept fictif de flotte robotique présentée comme un produit Mistral. H1, R1 et Air sont imaginaires. Robostral Navigate est un modèle Mistral réel dédié à la navigation de robots à partir d’une caméra RGB.

## Stack

- Next.js 16 avec App Router et rendu statique
- React 19 et TypeScript strict
- Tailwind CSS
- Framer Motion et illustrations SVG originales
- Vitest et Testing Library
- Playwright et axe-core pour les tests navigateur et accessibilité

## Lancer le site

```bash
npm ci
npm run dev
```

Le serveur de développement écoute sur `http://localhost:3000`.

Pour servir le build de production :

```bash
npm run build
npm run start
```

## Vérifications

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Tests navigateur sur le build de production :

```bash
npx playwright install --with-deps chromium
npm run build
npm run test:browser
```

La suite navigateur vérifie les largeurs 390, 768 et 1440 px, les débordements, les erreurs console, les onglets clavier, le simulateur, les contrôles lecture/pause/rejouer, le téléchargement local du devis et les règles WCAG A/AA avec axe.

## Configuration publique

Copier `.env.example` vers `.env.local` et définir `NEXT_PUBLIC_SITE_URL` avec l’URL publique du déploiement pour générer les URL canoniques, Open Graph, `robots.txt` et le sitemap. Aucune clé secrète n’est nécessaire.

## Structure

- `app/` : accueil, mentions du prototype, métadonnées, Open Graph, sitemap et page 404
- `components/` : hero, gamme, simulateur, technologie, sécurité et configurateur
- `lib/products.ts` : positionnement et caractéristiques fictives des robots
- `lib/missions.ts` : secteurs, compatibilités et cinq étapes de mission
- `lib/pricing.ts` : source unique des prix, environnements et options fictifs
- `lib/quote.ts` : validation et génération du récapitulatif local
- `tests/` : tests unitaires, composants et navigateur

Le formulaire n’a aucun backend. Il ne simule pas un envoi : après validation, il permet uniquement de copier ou télécharger un récapitulatif texte dans le navigateur.

## Mention du concept

Concept fictif créé pour une démonstration. H1, R1, Air, leurs caractéristiques, leurs prix et leurs disponibilités sont imaginaires. Robostral Navigate est un modèle Mistral réel. Ce site n’est pas une offre commerciale officielle.
