# Yanis Benslimane — Portfolio

Portfolio personnel de **Yanis Benslimane**, étudiant en 2ème année de Cycle Préparatoire (2CP) à l'ESTIN (15,78/20 de moyenne en 1CP), double certifié Microsoft Fabric Associate (DP-600 & DP-700) et engagé dans le Club Scientifique Origo et l'AWS Student Builder Group.

Direction artistique : thème clair lumineux et coloré (inspiration Stripe / Vercel Light) — fond `#FAFAFC`, halos pastel, cartes blanches à reflet coloré, une couleur par domaine (Data & Cloud, IA, Cyber & Langues, Business, Goldman Sachs, Leadership), typographie Inter + JetBrains Mono.

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components) · **TypeScript strict**
- **Tailwind CSS v4** (tokens dans `src/app/globals.css`)
- **Framer Motion** (révélations, filtres `layoutId`, modales)
- **Lucide React** (icônes) · emblèmes d'organismes en **SVG local** (aucune image externe)

## Fonctionnalités

- Navbar flottante en pilule avec indicateur de section active et barre de progression de lecture
- Hero asymétrique (triple profil) + 4 KPI : moyenne 1CP, certifications Microsoft, titres vérifiables, rôles de leadership
- Section vedette Microsoft Fabric (DP-600 / DP-700) : lien Microsoft Learn + copie de l'ID
- Coffre-fort de 11 certifications : filtres animés, compteurs dynamiques, recherche instantanée (insensible aux accents), modale de détail
- Leadership & engagement associatif : Club Scientifique Origo, AWS Student Builder Group
- Simulations Goldman Sachs (Forage) avec copie des codes de vérification
- Parcours ESTIN (résultats 1CP par semestre, 2CP en cours) & roadmap des prochaines certifications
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
│                   LeadershipSection, RoadmapSection, CommandPalette, Footer, SpotlightCard, OrgIcon, …
├── data/           portfolio.ts — toutes les données, fortement typées
└── lib/            hooks (section active, focus, scroll lock), couleurs par domaine (tones.ts), presse-papiers, recherche
```

Pour mettre à jour le contenu (nouvelle certification, date, identifiant…), il suffit de modifier `src/data/portfolio.ts` : les compteurs, filtres et la palette se recalculent automatiquement.

## Déploiement sur Vercel

Importer le dépôt sur Vercel : aucun réglage n'est nécessaire. L'URL canonique est déduite automatiquement de `VERCEL_PROJECT_PRODUCTION_URL`. Pour un domaine personnalisé, définir `NEXT_PUBLIC_SITE_URL` (ex. `https://yanis-benslimane.dev`).
