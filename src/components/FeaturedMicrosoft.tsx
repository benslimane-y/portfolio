import type { ReactNode } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { featuredCerts, type FeaturedCert } from "@/data/portfolio";
import { CopyButton } from "@/components/CopyButton";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SectionHeader, StatusDot, Tag } from "@/components/ui";

function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">{label}</dt>
      <dd className="font-mono text-xs break-all text-fg tabular-nums sm:text-[13px]">{children}</dd>
    </div>
  );
}

function FeaturedCard({ cert }: { cert: FeaturedCert }) {
  return (
    <SpotlightCard id={`cert-${cert.id}`} className="flex h-full flex-col overflow-hidden p-6 sm:p-7">
      {/* Exam code watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-5 -bottom-5 hidden font-mono text-[120px] leading-none font-semibold tracking-[-0.06em] text-white/[0.025] select-none sm:block"
      >
        {cert.exam.split("-")[1]}
      </span>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <OrgIcon org="microsoft" size="lg" labelled />
        <span className="inline-flex items-center gap-2 rounded-full border border-verified/20 bg-verified/[0.07] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.04em] text-emerald-300 uppercase sm:tracking-[0.1em]">
          <StatusDot tone="verified" pulse />
          Examen officiel · Vérifiable en ligne
        </span>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle tabular-nums">
        <span className="rounded-md border border-accent/25 bg-accent/10 px-1.5 py-0.5 font-medium text-blue-200">
          {cert.exam}
        </span>
        <span className="inline-flex items-center gap-1.5">
          {cert.level}
          <span role="img" className="inline-flex text-amber-200/80" aria-label="2 étoiles">
            <Star className="size-3 fill-current" strokeWidth={0} aria-hidden />
            <Star className="size-3 fill-current" strokeWidth={0} aria-hidden />
          </span>
        </span>
        <span aria-hidden className="hidden sm:inline">
          ·
        </span>
        <span>Émetteur : {cert.issuer}</span>
      </div>

      <h3 className="mt-3 text-xl leading-snug font-semibold tracking-[-0.02em] text-balance text-fg sm:text-[22px]">
        {cert.title}
      </h3>

      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 rounded-xl border border-line bg-black/20 p-4">
        <MetaRow label="Obtenue le">
          <time dateTime={cert.issuedISO}>{cert.issuedOn}</time>
        </MetaRow>
        <MetaRow label="Valide jusqu'au">
          <time dateTime={cert.validISO}>{cert.validUntil}</time>
        </MetaRow>
        <MetaRow label="Credential ID">{cert.credentialId}</MetaRow>
        <MetaRow label="N° certification">{cert.certificationNumber}</MetaRow>
      </dl>

      <ul aria-label="Compétences validées" className="mt-6 flex flex-wrap gap-1.5">
        {cert.skills.map((skill) => (
          <li key={skill}>
            <Tag>{skill}</Tag>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-2 pt-7 sm:flex-row sm:items-center">
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-fg px-3.5 text-[13px] font-semibold text-bg transition-colors outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          Vérifier sur Microsoft Learn
          <ArrowUpRight
            className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-px group-hover/link:-translate-y-px"
            strokeWidth={2.25}
            aria-hidden
          />
          <span className="sr-only">(nouvel onglet)</span>
        </a>
        <CopyButton value={cert.credentialId} label="Copier l'ID" ariaLabel={`Copier l'ID ${cert.credentialId}`} />
      </div>
    </SpotlightCard>
  );
}

export function FeaturedMicrosoft() {
  return (
    <section id="microsoft" aria-labelledby="microsoft-title" className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <SectionHeader
          index="01"
          eyebrow="Microsoft · Fabric"
          title={<span id="microsoft-title">Double certification Microsoft Fabric</span>}
          description="Deux examens officiels Microsoft réussis — DP-600 et DP-700 — couvrant toute la chaîne analytique de Microsoft Fabric, de l'ingestion à la modélisation. Chaque titre est vérifiable publiquement sur Microsoft Learn."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {featuredCerts.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 0.08} className="h-full">
            <FeaturedCard cert={cert} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
