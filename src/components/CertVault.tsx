"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowRight, FileCheck2, Fingerprint, Link2, Search, X } from "lucide-react";
import {
  categories,
  categoryLabel,
  certifications,
  type CertCategory,
  type Certification,
} from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { matches } from "@/lib/text";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SectionHeader, Tag } from "@/components/ui";
import { useUI } from "@/components/UIProvider";

type Filter = "all" | CertCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Toutes" },
  ...categories,
];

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
  if (cert.verifyUrl) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <Link2 className="size-3.5" strokeWidth={1.75} aria-hidden />
        Lien de vérification
      </span>
    );
  }
  if (cert.credential) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <Fingerprint className="size-3.5" strokeWidth={1.75} aria-hidden />
        {cert.credential.label} vérifiable
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5">
      <FileCheck2 className="size-3.5" strokeWidth={1.75} aria-hidden />
      Certificat de complétion
    </span>
  );
}

function VaultCard({ cert, onOpen }: { cert: Certification; onOpen: (id: string) => void }) {
  return (
    <SpotlightCard id={`cert-${cert.id}`} className="flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <OrgIcon org={cert.org} />
        <time
          dateTime={cert.dateISO}
          className="pt-0.5 font-mono text-[11px] text-fg-subtle tabular-nums"
        >
          {cert.date}
        </time>
      </div>

      <p className="mt-5 truncate text-xs text-fg-subtle">{cert.issuer}</p>
      <h3 className="mt-1.5 text-[15px] leading-snug font-medium tracking-[-0.01em] text-balance text-fg">
        <button
          type="button"
          onClick={() => onOpen(cert.id)}
          aria-haspopup="dialog"
          className="text-left outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-accent/60"
        >
          {cert.title}
        </button>
      </h3>

      <ul aria-label="Compétences" className="mt-4 flex flex-wrap gap-1.5">
        {cert.tags.slice(0, 3).map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-xs text-fg-subtle">
        <VerificationHint cert={cert} />
        <span
          aria-hidden
          className="inline-flex items-center gap-1 font-medium text-fg-muted transition-colors group-hover/card:text-fg"
        >
          Détails
          <ArrowRight className="size-3.5 transition-transform duration-300 ease-out-expo group-hover/card:translate-x-0.5" />
        </span>
      </div>
    </SpotlightCard>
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
      className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20"
    >
      <Reveal>
        <SectionHeader
          index="02"
          eyebrow="Coffre-fort"
          title={<span id="certifications-title">Certifications</span>}
          description={`${certifications.length} certifications complémentaires en Cloud, IA, cybersécurité, langues et stratégie d'entreprise. Sélectionnez une carte pour consulter les acquis et l'identifiant de vérification.`}
        />
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <LayoutGroup id="vault-filters">
            <div className="-mx-5 overflow-x-auto px-5 no-scrollbar sm:mx-0 sm:px-0">
              <div
                role="group"
                aria-label="Filtrer par catégorie"
                className="inline-flex items-center gap-0.5 rounded-xl border border-line bg-white/[0.02] p-1 shadow-hairline"
              >
                {filters.map((item) => {
                  const isActive = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setFilter(item.id)}
                      className={cn(
                        "relative isolate inline-flex h-8 shrink-0 items-center gap-2 rounded-lg px-3 text-[13px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                        isActive ? "text-fg" : "text-fg-subtle hover:text-fg-muted",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="vault-filter-pill"
                          aria-hidden
                          className="absolute inset-0 -z-10 rounded-lg border border-line bg-white/[0.07] shadow-hairline"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        />
                      )}
                      {item.label}
                      <span
                        className={cn(
                          "font-mono text-[11px] tabular-nums transition-colors",
                          isActive ? "text-blue-300" : "text-fg-subtle/80",
                        )}
                      >
                        {counts[item.id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </LayoutGroup>

          <div className="relative w-full lg:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-fg-subtle"
              aria-hidden
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher…"
              aria-label="Rechercher une certification"
              autoComplete="off"
              spellCheck={false}
              className="h-10 w-full rounded-xl border border-line bg-white/[0.02] pr-9 pl-9 text-[13px] text-fg shadow-hairline transition-colors outline-none placeholder:text-fg-subtle hover:border-line-strong focus:border-accent/50 focus:bg-white/[0.04] focus:ring-2 focus:ring-accent/20 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                aria-label="Effacer la recherche"
                className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-fg-subtle transition-colors outline-none hover:bg-white/[0.06] hover:text-fg focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                <X className="size-3.5" aria-hidden />
              </button>
            )}
          </div>
        </div>
      </Reveal>

      <p className="sr-only" aria-live="polite">
        {visible.length} certification{visible.length > 1 ? "s" : ""} affichée{visible.length > 1 ? "s" : ""}
      </p>

      {visible.length > 0 ? (
        <motion.ul layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((cert) => (
              <motion.li
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <VaultCard cert={cert} onOpen={openCert} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line px-6 py-16 text-center">
          <Search className="size-5 text-fg-subtle" aria-hidden />
          <p className="mt-4 text-sm text-fg">Aucune certification ne correspond.</p>
          <p className="mt-1 max-w-xs font-mono text-xs break-all text-fg-subtle">« {query} »</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex h-8 items-center rounded-lg border border-line bg-white/[0.03] px-3 text-xs font-medium text-fg-muted transition-colors outline-none hover:bg-white/[0.06] hover:text-fg focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </section>
  );
}
