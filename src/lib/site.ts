import { profile } from "@/data/portfolio";

/**
 * Canonical origin of the site. On Vercel the production domain is exposed
 * at build time; NEXT_PUBLIC_SITE_URL can override it (custom domain).
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const siteTitle = `${profile.name} — Ingénierie des Données, Cloud & IA`;

export const siteDescription =
  "Portfolio de Yanis Benslimane, étudiant en 2CP à l'ESTIN (15,78/20 de moyenne en 1CP), double certifié Microsoft Fabric Associate (DP-600 & DP-700) et engagé dans le Club Scientifique Origo et l'AWS Student Builder Group : Data Engineering, Cloud, IA générative et analyse des risques financiers.";
