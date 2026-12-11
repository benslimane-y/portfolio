import type { ReactNode } from "react";
import { featuredCerts, type FeaturedCert } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { CopyButton } from "@/components/CopyButton";
import { ArrowDiagonal, Diamond, Frame, buttonClass } from "@/components/EditorialFrame";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { MonoLabel, SectionHeader, Tag } from "@/components/ui";

/** One column on mobile, a 2 × 2 table from `sm` up. */
const metaCellBorders = ["border-b sm:border-r", "border-b", "border-b sm:border-b-0 sm:border-r", ""];

function FolderPlate({ cert }: { cert: FeaturedCert }) {
  const meta: { label: string; value: ReactNode }[] = [
    { label: "Obtenue", value: <time dateTime={cert.issuedISO}>{cert.issuedOn}</time> },
    { label: "Expiration", value: <time dateTime={cert.validISO}>{cert.validUntil}</time> },
    { label: "Credential ID", value: cert.credentialId },
    { label: "N° Cert.", value: cert.certificationNumber },
  ];

  return (
    <Frame
      as="article"
      id={`cert-${cert.id}`}
      marks="bracket"
      double
      interactive
      aria-labelledby={`cert-${cert.id}-title`}
      className="flex h-full flex-col bg-night/75 p-6 sm:p-9"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <OrgIcon org="microsoft" size="lg" labelled />
          <div>
            <MonoLabel className="text-cream">Examen officiel · {cert.exam}</MonoLabel>
            <MonoLabel className="mt-1 text-[10px]">
              {cert.level} · {cert.issuer}
            </MonoLabel>
          </div>
        </div>
        <p className="label-mono flex items-center gap-2 text-[10px] text-gold">
          <Diamond className="size-[7px]" />
          Vérifiable en ligne
        </p>
      </div>

      <h3
        id={`cert-${cert.id}-title`}
        className="font-display mt-9 text-[1.7rem] leading-[1.15] font-normal text-balance text-cream sm:text-[2rem]"
      >
        {cert.title}
      </h3>

      <dl className="mt-8 grid grid-cols-1 border border-line sm:grid-cols-2">
        {meta.map((item, i) => (
          <div
            key={item.label}
            className={cn(
              "flex min-w-0 items-baseline justify-between gap-4 border-line p-3.5 sm:block sm:p-4",
              metaCellBorders[i],
            )}
          >
            <dt className="label-mono text-[10px] text-sand/75">{item.label}</dt>
            <dd className="font-mono text-[12.5px] break-all text-cream tabular-nums sm:mt-1.5 sm:text-[13px]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <ul aria-label="Compétences validées" className="mt-7 flex flex-wrap gap-1.5">
        {cert.skills.map((skill) => (
          <li key={skill}>
            <Tag>{skill}</Tag>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-3 pt-9 sm:flex-row sm:flex-wrap sm:items-center">
        <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
          Vérifier sur Microsoft Learn
          <ArrowDiagonal />
          <span className="sr-only">(nouvel onglet)</span>
        </a>
        <CopyButton value={cert.credentialId} label="Copier l'ID" ariaLabel={`Copier l'ID ${cert.credentialId}`} />
      </div>
    </Frame>
  );
}

export function FeaturedMicrosoft() {
  return (
    <section
      id="microsoft"
      aria-labelledby="microsoft-title"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <SectionHeader
          index="01"
          eyebrow="Certifications Microsoft Fabric"
          title={<span id="microsoft-title">Double certification Microsoft Fabric</span>}
          description="Deux examens officiels Microsoft réussis — DP-600 et DP-700 — couvrant toute la chaîne analytique de Microsoft Fabric, de l'ingestion à la modélisation. Chaque titre est vérifiable publiquement sur Microsoft Learn."
        />
      </Reveal>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2">
        {featuredCerts.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 0.08} className="h-full">
            <FolderPlate cert={cert} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
