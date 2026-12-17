"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categoryLabel, certifications, profile, type Certification } from "@/data/portfolio";
import { useDialogFocus, useScrollLock } from "@/lib/hooks";
import { CopyButton } from "@/components/CopyButton";
import { ArrowDiagonal, CornerMarks, Diamond, buttonClass } from "@/components/EditorialFrame";
import { OrgIcon } from "@/components/OrgIcon";
import { MonoLabel, Tag } from "@/components/ui";
import { useUI } from "@/components/UIProvider";

const pad = (value: number) => String(value).padStart(2, "0");

function ModalBody({
  cert,
  onClose,
  closeRef,
}: {
  cert: Certification;
  onClose: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
}) {
  const position = certifications.findIndex((item) => item.id === cert.id) + 1;

  return (
    <>
      <div className="border-b border-line bg-panel px-6 pt-5 pb-6 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <MonoLabel as="span" className="text-[10px]">
            Archive <span className="text-gold">N° {pad(position)}</span> / {pad(certifications.length)}
          </MonoLabel>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="label-mono -mr-2 px-2 py-1.5 text-[10.5px] text-sand transition-colors duration-300 hover:text-gold focus-ring"
          >
            [ Échap ]
          </button>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <OrgIcon org={cert.org} size="lg" />
          <div className="min-w-0">
            <p className="text-[15px] leading-snug font-medium text-cream">{cert.issuer}</p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <time dateTime={cert.dateISO} className="font-mono text-[11.5px] text-sand tabular-nums">
                {cert.date}
              </time>
              <span className="label-mono rounded-[2px] border border-lavender/50 bg-lavender/25 px-2 py-1 text-[9.5px] leading-none text-cream">
                {categoryLabel[cert.category]}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-7 sm:px-8">
        <h2
          id="cert-modal-title"
          className="font-display text-[1.75rem] leading-[1.15] font-normal text-balance text-cream sm:text-[2rem]"
        >
          {cert.title}
        </h2>

        <MonoLabel className="mt-7 text-[10px]">Acquis</MonoLabel>
        <p id="cert-modal-summary" className="mt-2 text-[15px] leading-relaxed text-pretty text-sand">
          {cert.summary}
        </p>

        <ul aria-label="Compétences" className="mt-5 flex flex-wrap gap-1.5">
          {cert.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center gap-3">
          <MonoLabel as="span" className="text-[10px]">
            Vérification
          </MonoLabel>
          <span aria-hidden className="h-px flex-1 bg-line" />
          <Diamond variant={cert.credential || cert.verifyUrl ? "solid" : "hollow"} className="size-[7px]" />
        </div>

        {cert.credential ? (
          <div className="mt-4 flex flex-col gap-4 border border-line bg-espresso p-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="label-mono text-[10px] text-sand/75">
                {cert.credential.label === "Code"
                  ? "Code de vérification"
                  : cert.credential.label === "N°"
                    ? "Numéro de certificat"
                    : "Identifiant"}
              </p>
              <p className="mt-1.5 font-mono text-[13px] break-all text-cream tabular-nums">{cert.credential.value}</p>
            </div>
            <CopyButton
              value={cert.credential.value}
              variant="inline"
              ariaLabel={`Copier l'identifiant ${cert.credential.value}`}
              className="self-start sm:self-center"
            />
          </div>
        ) : (
          <p className="mt-4 text-[14px] leading-relaxed text-sand">
            Certificat de complétion délivré par {cert.issuer}, sans identifiant public de vérification.
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {cert.verifyUrl ? (
            <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "sm")}>
              Vérifier en ligne
              <ArrowDiagonal />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          ) : (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "sm")}>
              Voir le profil LinkedIn
              <ArrowDiagonal />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          )}
        </div>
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
          className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div aria-hidden className="absolute inset-0 bg-ink/80 backdrop-blur-[2px]" onClick={closeCert} />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            aria-describedby="cert-modal-summary"
            tabIndex={-1}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col border border-sand/30 bg-ink outline-none sm:max-h-[calc(100dvh-4rem)]"
          >
            <span aria-hidden className="pointer-events-none absolute inset-[5px] z-[1] border border-line-soft" />
            <CornerMarks />
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <ModalBody cert={cert} onClose={closeCert} closeRef={closeRef} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
