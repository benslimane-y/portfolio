# Yanis Benslimane — Portfolio

Portfolio personnel de **Yanis Benslimane**, étudiant en 2ème année de Cycle Préparatoire (2CP) à l'ESTIN (15,78/20 de moyenne en 1CP), double certifié Microsoft Fabric Associate (DP-600 & DP-700) et engagé dans le Club Scientifique Origo et l'AWS Student Builder Group.

Direction artistique : éditoriale, rétro-onirique et cinématographique. Fonds nocturnes froids (`#131617` dominant, `#24324A`, `#2B2E36`, `#231D1B`, `#262C28`) éclairés de points chauds vintage (crème `#EFEAD8`, sable `#C4BC9E`, or ambré `#E6B34B`, bronze `#9E7B56`), grain argentique SVG, géométrie architecturale à filets 1px et coins vifs, repères d'angles, losanges ◆/◇ et flèches fines sur mesure. Typographie Newsreader (titres), DM Sans (texte) et IBM Plex Mono (index, dates, codes).

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components) · **TypeScript strict**
- **Tailwind CSS v4** (tokens dans `src/app/globals.css`)
- **Framer Motion** (révélations, filtres `layoutId`, modales)
- **Lucide React** (quelques icônes utilitaires) · emblèmes d'organismes, flèches et repères en **SVG local** (aucune image externe)
- Palette stricte : variables CSS dans `src/app/globals.css` (`--bg-primary`, `--text-primary`, `--accent-gold`…), exposées en classes Tailwind (`bg-ink`, `text-cream`, `text-gold`…)

## Fonctionnalités

- Navbar éditoriale pleine largeur : monogramme encadré, liens monospace avec filet ambré sur la section active, fine barre de progression de lecture
- Hero : titre en Newsreader, fiche profil encadrée et registre KPI continu (moyenne 1CP, Microsoft, archives & simulations, leadership)
- Section Microsoft Fabric (DP-600 / DP-700) en plaques de dossier : lien Microsoft Learn + copie de l'ID
- Leadership & engagement : panneaux architecturaux (vert anglais / expresso) pour Origo et l'AWS Student Builder Group
- Coffre-fort des 11 certifications en index éditorial : onglets sur ligne de base, compteurs, recherche instantanée (insensible aux accents), modale de détail avec ID copiable
- Simulations Goldman Sachs (Forage) en triptyque, codes de vérification copiables
- Parcours ESTIN (règles graduées S1/S2, moyenne 1CP, frise 1CP → 2CP → cycle supérieur) & roadmap des prochaines certifications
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
│                   LeadershipSection, RoadmapSection, CommandPalette, Footer, EditorialFrame (kit graphique), OrgIcon, …
├── data/           portfolio.ts — toutes les données, fortement typées
└── lib/            hooks (section active, focus, scroll lock), presse-papiers, recherche
assets/og/          polices Newsreader & IBM Plex Mono (OFL) pour l'image OpenGraph
```

Pour mettre à jour le contenu (nouvelle certification, date, identifiant…), il suffit de modifier `src/data/portfolio.ts` : les compteurs, filtres et la palette se recalculent automatiquement.

## Déploiement sur Vercel

Importer le dépôt sur Vercel : aucun réglage n'est nécessaire. L'URL canonique est déduite automatiquement de `VERCEL_PROJECT_PRODUCTION_URL`. Pour un domaine personnalisé, définir `NEXT_PUBLIC_SITE_URL` (ex. `https://yanis-benslimane.dev`).
