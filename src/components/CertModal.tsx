"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { categoryLabel, certifications, profile, type Certification } from "@/data/portfolio";
import { useDialogFocus, useScrollLock } from "@/lib/hooks";
import { cn } from "@/lib/cn";
import { categoryTone, tones } from "@/lib/tones";
import { CopyButton } from "@/components/CopyButton";
import { OrgIcon } from "@/components/OrgIcon";
import { Tag } from "@/components/ui";
import { useUI } from "@/components/UIProvider";

function ModalBody({ cert, onClose, closeRef }: {
  cert: Certification;
  onClose: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
}) {
  const tone = categoryTone[cert.category];
  return (
    <>
      <div aria-hidden className={cn("h-1 w-full", tones[tone].solid)} />
      <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
        <div className="flex min-w-0 items-center gap-3.5">
          <OrgIcon org={cert.org} size="lg" tone={tone} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-fg">{cert.issuer}</p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-fg-subtle tabular-nums">
              <time dateTime={cert.dateISO}>{cert.date}</time>
              <span className={cn("rounded-full border px-1.5 font-sans text-[11px] font-medium", tones[tone].badge)}>
                {categoryLabel[cert.category]}
              </span>
            </p>
          </div>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="-mt-1 -mr-1 flex size-8 shrink-0 items-center justify-center rounded-lg text-fg-subtle transition-colors outline-none hover:bg-slate-100 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>

      <div className="p-5 sm:p-6">
        <h2 id="cert-modal-title" className="text-xl leading-snug font-semibold tracking-[-0.02em] text-balance text-fg">
          {cert.title}
        </h2>

        <p className="mt-6 font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">Acquis</p>
        <p id="cert-modal-summary" className="mt-2 text-[15px] leading-relaxed text-pretty text-fg-muted">
          {cert.summary}
        </p>

        <ul aria-label="Compétences" className="mt-5 flex flex-wrap gap-1.5">
          {cert.tags.map((tag) => (
            <li key={tag}>
              <Tag tone={tone}>{tag}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-line bg-slate-50/80 p-4">
          <p className="font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">Vérification</p>

          {cert.credential ? (
            <div className="mt-3 flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-fg-subtle">{cert.credential.label === "Code" ? "Code de vérification" : "Identifiant"}</p>
                <p className="mt-1 font-mono text-[13px] break-all text-fg tabular-nums">
                  {cert.credential.value}
                </p>
              </div>
              <CopyButton
                value={cert.credential.value}
                label="Copier"
                size="sm"
                ariaLabel={`Copier l'identifiant ${cert.credential.value}`}
              />
            </div>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              Certificat de complétion délivré par {cert.issuer}, sans identifiant public de vérification.
            </p>
          )}

          <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4 sm:flex-row">
            {cert.verifyUrl ? (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-[13px] font-semibold text-white shadow-button transition-colors outline-none hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2"
              >
                Vérifier en ligne
                <ArrowUpRight className="size-3.5 transition-transform group-hover/link:translate-x-px group-hover/link:-translate-y-px" strokeWidth={2.25} aria-hidden />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            ) : (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-white px-3.5 text-[13px] font-medium text-fg-muted shadow-card transition-colors outline-none hover:border-line-strong hover:text-fg focus-visible:ring-2 focus-visible:ring-accent/50"
              >
                Voir le profil LinkedIn
                <ArrowUpRight className="size-3.5 transition-transform group-hover/link:translate-x-px group-hover/link:-translate-y-px" aria-hidden />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[11px] text-fg-subtle sm:px-6">
        <span>Échap pour fermer</span>
        <span className="tabular-nums">
          {String(certifications.findIndex((item) => item.id === cert.id) + 1).padStart(2, "0")} /{" "}
          {String(certifications.length).padStart(2, "0")}
        </span>
      </div>
    </>
  );
}

export function CertModal() {
  const { activeCertId, closeCert } = useUI();
  const cert = certifications.find((item) => item.id === activeCertId) ?? null;
  const open = cert !== null;

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useScrollLock(open);
  useDialogFocus(open, panelRef, closeRef);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeCert();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closeCert]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          key="cert-modal"
          className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div aria-hidden className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={closeCert} />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            aria-describedby="cert-modal-summary"
            tabIndex={-1}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-white shadow-float outline-none sm:max-h-[calc(100dvh-3rem)]"
          >
            <ModalBody cert={cert} onClose={closeCert} closeRef={closeRef} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
