# Yanis Benslimane — Portfolio

Portfolio personnel de **Yanis Benslimane**, étudiant en 2ème année de Cycle Préparatoire (2CP) à l'ESTIN et double certifié Microsoft Fabric Associate (DP-600 & DP-700).

Direction artistique : *Editorial Tech Minimalism* — fond sombre `#050507`, grille de points discrète, cartes à halo curseur, typographie Inter + JetBrains Mono.

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components) · **TypeScript strict**
- **Tailwind CSS v4** (tokens dans `src/app/globals.css`)
- **Framer Motion** (révélations, filtres `layoutId`, modales)
- **Lucide React** (icônes) · emblèmes d'organismes en **SVG local** (aucune image externe)

## Fonctionnalités

- Navbar flottante en pilule avec indicateur de section active et barre de progression de lecture
- Hero asymétrique + bento de 4 KPI
- Section vedette Microsoft Fabric (DP-600 / DP-700) : lien Microsoft Learn + copie de l'ID
- Coffre-fort de 11 certifications : filtres animés, compteurs dynamiques, recherche instantanée (insensible aux accents), modale de détail
- Simulations Goldman Sachs (Forage) avec copie des codes de vérification
- Parcours ESTIN & roadmap des prochaines certifications
- Palette de commande `⌘K` / `Ctrl K` : recherche parmi les 16 titres, navigation, actions rapides — entièrement pilotable au clavier
- SEO : métadonnées OpenGraph/Twitter, image OG générée, JSON-LD `Person`, `robots.txt`, `sitemap.xml`, favicon SVG `YB`
- Accessibilité : focus piégé dans les dialogues et restauré à la fermeture, lien d'évitement, `prefers-reduced-motion` respecté

## Développement

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Structure

```
src/
├── app/            layout (SEO, polices), page, globals.css, icon.svg, opengraph-image, robots, sitemap
├── components/     Navbar, Hero, FeaturedMicrosoft, CertVault, CertModal, GoldmanSimulations,
│                   RoadmapSection, CommandPalette, Footer, SpotlightCard, OrgIcon, …
├── data/           portfolio.ts — toutes les données, fortement typées
└── lib/            hooks (section active, focus, scroll lock), presse-papiers, recherche
```

Pour mettre à jour le contenu (nouvelle certification, date, identifiant…), il suffit de modifier `src/data/portfolio.ts` : les compteurs, filtres et la palette se recalculent automatiquement.

## Déploiement sur Vercel

Importer le dépôt sur Vercel : aucun réglage n'est nécessaire. L'URL canonique est déduite automatiquement de `VERCEL_PROJECT_PRODUCTION_URL`. Pour un domaine personnalisé, définir `NEXT_PUBLIC_SITE_URL` (ex. `https://yanis-benslimane.dev`).
