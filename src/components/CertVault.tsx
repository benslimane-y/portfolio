"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { FileCheck2, Fingerprint, Link2, Search, X } from "lucide-react";
import {
  categories,
  categoryLabel,
  certifications,
  type CertCategory,
  type Certification,
} from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { matches } from "@/lib/text";
import { ArrowLong, Diamond, Frame, buttonClass } from "@/components/EditorialFrame";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { SectionHeader, Tag } from "@/components/ui";
import { useUI } from "@/components/UIProvider";

type Filter = "all" | CertCategory;

const filters: { id: Filter; label: string }[] = [{ id: "all", label: "Toutes" }, ...categories];

/** Archive number of each certificate: its position in the full register. */
const archiveNumber = new Map(certifications.map((cert, i) => [cert.id, String(i + 1).padStart(2, "0")]));

function searchableText(cert: Certification): string {
  return [
    cert.title,
    cert.issuer,
    categoryLabel[cert.category],
    cert.summary,
    cert.date,
    cert.credential?.value ?? "",
    ...cert.tags,
  ].join(" ");
}

function VerificationHint({ cert }: { cert: Certification }) {
  const Icon = cert.verifyUrl ? Link2 : cert.credential ? Fingerprint : FileCheck2;
  const label = cert.verifyUrl
    ? "Lien de vérification"
    : cert.credential
      ? `${cert.credential.label} vérifiable`
      : "Certificat de complétion";
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className="size-3.5" strokeWidth={1.25} aria-hidden />
      {label}
    </span>
  );
}

function CategoryBadge({ category }: { category: CertCategory }) {
  return (
    <span className="label-mono inline-flex items-center rounded-[2px] border border-lavender/50 bg-lavender/25 px-2 py-1 text-[9.5px] leading-none whitespace-nowrap text-cream">
      {categoryLabel[category]}
    </span>
  );
}

function VaultCard({ cert, onOpen }: { cert: Certification; onOpen: (id: string) => void }) {
  return (
    <Frame
      marks="bracket"
      className="group flex h-full flex-col bg-panel/45 p-5 transition-[border-color,background-color,transform] duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-line-gold hover:bg-surface/50"
    >
      <div className="flex items-start justify-between gap-3">
        <OrgIcon org={cert.org} />
        <div className="flex flex-col items-end gap-1.5 pt-0.5">
          <span aria-hidden className="label-mono text-[10px] text-bronze">
            N° {archiveNumber.get(cert.id)}
          </span>
          <time dateTime={cert.dateISO} className="font-mono text-[11px] text-sand tabular-nums">
            {cert.date}
          </time>
        </div>
      </div>

      <p className="mt-5 flex min-w-0 items-center gap-2 text-[13px] text-sand">
        <Diamond className="size-[6px]" />
        <span className="truncate">{cert.issuer}</span>
      </p>
      <h3 className="font-display mt-2 text-[1.3rem] leading-snug font-normal text-balance text-cream">
        <button
          type="button"
          onClick={() => onOpen(cert.id)}
          aria-haspopup="dialog"
          className="text-left outline-none after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:outline-offset-2 focus-visible:after:outline-gold"
        >
          {cert.title}
        </button>
      </h3>

      <div className="mt-4">
        <CategoryBadge category={cert.category} />
      </div>
      <ul aria-label="Compétences" className="mt-3 flex flex-wrap gap-1.5">
        {cert.tags.slice(0, 3).map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-[12px] text-sand/80">
          <VerificationHint cert={cert} />
          <span
            aria-hidden
            className="label-mono inline-flex items-center gap-2 text-[10px] text-sand transition-colors duration-300 group-hover:text-gold"
          >
            Détails
            <ArrowLong className="w-6" />
          </span>
        </div>
      </div>
    </Frame>
  );
}

export function CertVault() {
  const { openCert } = useUI();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const searched = useMemo(
    () => certifications.filter((cert) => matches(searchableText(cert), query)),
    [query],
  );

  const counts = useMemo(() => {
    const result: Record<Filter, number> = {
      all: searched.length,
      "data-cloud": 0,
      "ia-agents": 0,
      "cyber-langues": 0,
      business: 0,
    };
    for (const cert of searched) result[cert.category] += 1;
    return result;
  }, [searched]);

  const visible = filter === "all" ? searched : searched.filter((cert) => cert.category === filter);

  const reset = () => {
    setQuery("");
    setFilter("all");
    inputRef.current?.focus();
  };

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <SectionHeader
          index="03"
          eyebrow="Coffre-fort · Archives"
          title={<span id="certifications-title">Coffre-fort des certifications</span>}
          description={`${certifications.length} certifications complémentaires en Cloud, IA, cybersécurité, langues et stratégie d'entreprise. Sélectionnez une carte pour consulter les acquis et l'identifiant de vérification.`}
        />
      </Reveal>

      <Reveal delay={0.05}>
        <div className="flex flex-col-reverse gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:border-b lg:border-line">
          <LayoutGroup id="vault-filters">
            <div className="-mx-5 overflow-x-auto border-b border-line px-5 no-scrollbar sm:-mx-8 sm:px-8 lg:mx-0 lg:border-b-0 lg:px-0">
              <div role="group" aria-label="Filtrer par catégorie" className="flex items-end gap-6">
                {filters.map((item) => {
                  const isActive = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setFilter(item.id)}
                      className={cn(
                        "relative inline-flex h-12 shrink-0 items-center gap-2 text-[14px] whitespace-nowrap transition-colors duration-300 focus-ring",
                        isActive ? "text-cream" : "text-sand/80 hover:text-cream",
                      )}
                    >
                      {item.label}
                      <span
                        className={cn(
                          "font-mono text-[10.5px] tabular-nums",
                          isActive ? "text-gold" : "text-sand/70",
                        )}
                      >
                        {String(counts[item.id]).padStart(2, "0")}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="vault-filter-rule"
                          aria-hidden
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                          transition={{ type: "spring", stiffness: 420, damping: 38 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </LayoutGroup>

          <div className="relative flex h-11 w-full items-center border border-line transition-colors focus-within:border-gold/70 lg:mb-1.5 lg:h-10 lg:w-64 lg:shrink-0">
            <Search className="pointer-events-none ml-3 size-3.5 shrink-0 text-sand/75" strokeWidth={1.25} aria-hidden />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher dans l'index…"
              aria-label="Rechercher une certification"
              autoComplete="off"
              spellCheck={false}
              className="h-full min-w-0 flex-1 bg-transparent pr-9 pl-3 text-[13.5px] text-cream outline-none placeholder:text-sand/70 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                aria-label="Effacer la recherche"
                className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center text-sand transition-colors hover:text-cream focus-ring"
              >
                <X className="size-3.5" strokeWidth={1.25} aria-hidden />
              </button>
            )}
          </div>
        </div>
      </Reveal>

      <p className="sr-only" aria-live="polite">
        {visible.length} certification{visible.length > 1 ? "s" : ""} affichée{visible.length > 1 ? "s" : ""}
      </p>

      {visible.length > 0 ? (
        <motion.ul layout aria-label="Certifications" className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((cert, i) => (
              <motion.li
                key={cert.id}
                id={`cert-${cert.id}`}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <VaultCard cert={cert} onOpen={openCert} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <Frame className="mt-8 flex flex-col items-center justify-center px-6 py-16 text-center">
          <p className="font-display text-2xl text-cream italic">Aucune archive ne correspond.</p>
          <p className="mt-2 max-w-xs font-mono text-xs break-all text-sand">« {query} »</p>
          <button type="button" onClick={reset} className={cn(buttonClass("secondary", "sm"), "mt-6")}>
            Réinitialiser les filtres
          </button>
        </Frame>
      )}
    </section>
  );
}
