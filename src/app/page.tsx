import { certifications, featuredCerts, leadership, profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import { CertModal } from "@/components/CertModal";
import { CertVault } from "@/components/CertVault";
import { CommandPalette } from "@/components/CommandPalette";
import { FeaturedMicrosoft } from "@/components/FeaturedMicrosoft";
import { Footer } from "@/components/Footer";
import { GoldmanSimulations } from "@/components/GoldmanSimulations";
import { Hero } from "@/components/Hero";
import { LeadershipSection } from "@/components/LeadershipSection";
import { Navbar } from "@/components/Navbar";
import { RoadmapSection } from "@/components/RoadmapSection";
import { UIProvider } from "@/components/UIProvider";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  description: profile.bio,
  jobTitle: "Étudiant ingénieur — Data, Cloud & IA",
  sameAs: [profile.linkedin],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: `${profile.school} — ${profile.schoolFull}`,
    address: { "@type": "PostalAddress", addressCountry: "DZ" },
  },
  memberOf: leadership.map((role) => ({
    "@type": "OrganizationRole",
    roleName: role.role,
    startDate: "2026",
    memberOf: { "@type": "Organization", name: role.organization },
  })),
  knowsAbout: ["Microsoft Fabric", "Data Engineering", "Cloud Computing", "IA générative", "Analyse des risques"],
  hasCredential: [
    ...featuredCerts.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.title,
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: cert.issuer },
      url: cert.verifyUrl,
    })),
    ...certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.title,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: cert.issuer },
      ...(cert.verifyUrl ? { url: cert.verifyUrl } : {}),
    })),
  ],
};

export default function Home() {
  return (
    <UIProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Ambient background: very fine dot grid */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-20">
        <div className="dot-grid absolute inset-0" />
      </div>

      <a
        href="#main"
        className="fixed top-3 left-3 z-[110] -translate-y-20 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white shadow-button transition-transform focus:translate-y-0"
      >
        Aller au contenu
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <FeaturedMicrosoft />
        <LeadershipSection />
        <CertVault />
        <GoldmanSimulations />
        <RoadmapSection />
      </main>

      <Footer />

      {/* Order matters: the palette releases focus before the modal grabs it. */}
      <CommandPalette />
      <CertModal />
    </UIProvider>
  );
}
