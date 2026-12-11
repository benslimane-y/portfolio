"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import {
  categories,
  categoryLabel,
  certifications,
  type CertCategory,
  type Certification,
} from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { matches } from "@/lib/text";
import { ArrowLong, Frame, buttonClass } from "@/components/EditorialFrame";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/ui";
import { useUI } from "@/components/UIProvider";

type Filter = "all" | CertCategory;

const filters: { id: Filter; label: string }[] = [{ id: "all", label: "Toutes" }, ...categories];

/** Archive number of each certificate: its position in the full register. */
const archiveNumber = new Map(certifications.map((cert, i) => [cert.id, String(i + 1).padStart(2, "0")]));

/** Index columns on desktop: N° · title & issuer · category · date · arrow. */
const columns = "lg:grid-cols-[3.5rem_minmax(0,1fr)_13.5rem_7.5rem_2.5rem]";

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

function verificationLabel(cert: Certification): string {
  if (cert.verifyUrl) return "Lien de vérification";
  if (cert.credential) return `${cert.credential.label} vérifiable`;
  return "Certificat de complétion";
}

function CategoryBadge({ category }: { category: CertCategory }) {
  return (
    <span className="label-mono inline-flex items-center rounded-[2px] border border-lavender/50 bg-lavender/25 px-2 py-1 text-[9.5px] leading-none whitespace-nowrap text-cream">
      {categoryLabel[category]}
    </span>
  );
}

function IndexRow({ cert, onOpen }: { cert: Certification; onOpen: (id: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(cert.id)}
      aria-haspopup="dialog"
      className={cn(
        "group relative grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-start gap-x-3 px-1 py-5 text-left transition-colors duration-300 hover:bg-surface/45 focus-visible:bg-surface/45 focus-ring lg:items-center lg:gap-x-4 lg:px-4",
        columns,
      )}
    >
      {/* Amber rule that rises along the left edge on hover. */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-[2px] origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-out-expo group-hover:scale-y-100 group-focus-visible:scale-y-100"
      />

      <span className="pt-1 font-mono text-[13px] font-medium text-bronze tabular-nums lg:pt-0">
        <span className="sr-only">N° </span>
        {archiveNumber.get(cert.id)}
      </span>

      <span className="block min-w-0">
        <span className="font-display block text-[19px] leading-snug text-balance text-cream sm:text-[20px]">
          {cert.title}
        </span>
        <span className="mt-1 block text-[13.5px] leading-snug text-sand">
          {cert.issuer}
          <span className="text-sand/75"> · {verificationLabel(cert)}</span>
        </span>
        <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 lg:hidden">
          <CategoryBadge category={cert.category} />
          <time dateTime={cert.dateISO} className="font-mono text-[11.5px] text-sand tabular-nums">
            {cert.date}
          </time>
        </span>
      </span>

      <span className="hidden lg:block">
        <CategoryBadge category={cert.category} />
      </span>
      <time dateTime={cert.dateISO} className="hidden font-mono text-[12px] text-sand tabular-nums lg:block">
        {cert.date}
      </time>

      <span className="self-center justify-self-end text-sand/60 transition-colors duration-300 group-hover:text-gold group-focus-visible:text-gold">
        <ArrowLong />
      </span>
    </button>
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
          title={<span id="certifications-title">Index des certifications</span>}
          description={`${certifications.length} certifications complémentaires en Cloud, IA, cybersécurité, langues et stratégie d'entreprise. Ouvrez une ligne de l'index pour consulter les acquis et l'identifiant de vérification.`}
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

      <div
        aria-hidden
        className={cn(
          "label-mono hidden border-b border-line px-4 py-3 text-[10px] text-sand/70 lg:grid lg:gap-x-4",
          columns,
        )}
      >
        <span>N°</span>
        <span>Intitulé · Émetteur</span>
        <span>Catégorie</span>
        <span>Date</span>
        <span className="text-right tabular-nums">
          {String(visible.length).padStart(2, "0")}/{certifications.length}
        </span>
      </div>

      {visible.length > 0 ? (
        <motion.ul layout aria-label="Index des certifications">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((cert) => (
              <motion.li
                key={cert.id}
                id={`cert-${cert.id}`}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-line-soft"
              >
                <IndexRow cert={cert} onOpen={openCert} />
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
