"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { navSections, profile } from "@/data/portfolio";
import { useActiveSection } from "@/lib/hooks";
import { cn } from "@/lib/cn";
import { ArrowDiagonal } from "@/components/EditorialFrame";
import { ShortcutText } from "@/components/ShortcutHint";
import { useUI } from "@/components/UIProvider";

const SECTION_IDS = navSections.map((section) => section.id);

function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 34, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[1.5px] origin-left bg-gold"
    />
  );
}

/** YB in a square hairline frame, with a small amber registration mark. */
function Monogram() {
  return (
    <a
      href="#top"
      aria-label="Retour en haut de page"
      className="group flex items-center gap-3 focus-ring"
    >
      <span className="relative flex size-8 items-center justify-center border border-sand/35 font-display text-[15px] leading-none tracking-[0.02em] text-cream transition-colors duration-500 group-hover:border-gold/70">
        {profile.monogram}
        <span aria-hidden className="absolute -top-px -right-px size-[5px] bg-gold" />
      </span>
      <span className="label-mono hidden text-[10.5px] text-sand/80 xl:inline">{profile.name}</span>
    </a>
  );
}

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const { openPalette } = useUI();

  return (
    <>
      <ReadingProgress />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-md">
        <nav
          aria-label="Navigation principale"
          className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          <Monogram />

          <ul className="hidden items-center gap-1 md:flex lg:gap-3">
            {navSections.map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "label-mono relative flex h-14 items-center px-2.5 text-[11px] transition-colors duration-300 focus-ring",
                      isActive ? "text-cream" : "text-sand/80 hover:text-cream",
                    )}
                  >
                    {section.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-rule"
                        aria-hidden
                        className="absolute inset-x-2.5 bottom-[13px] flex items-center"
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      >
                        <span className="h-px flex-1 bg-gold" />
                        <span className="ml-1 size-[3px] bg-gold shadow-[0_0_6px_1px_rgb(230_179_75/0.7)]" />
                      </motion.span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Ouvrir l'index rapide"
              aria-haspopup="dialog"
              className="label-mono flex h-7 items-center gap-2 border border-sand/30 px-2 text-[10.5px] text-sand transition-colors duration-300 hover:border-gold hover:text-cream focus-ring"
            >
              <span aria-hidden className="size-[3px] bg-current" />
              <ShortcutText />
            </button>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group label-mono flex items-center gap-2 text-[11px] text-gold transition-colors duration-300 hover:text-cream focus-ring"
            >
              LinkedIn
              <ArrowDiagonal className="size-2.5" />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
