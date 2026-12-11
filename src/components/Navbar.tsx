"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import { navSections, profile } from "@/data/portfolio";
import { useActiveSection } from "@/lib/hooks";
import { cn } from "@/lib/cn";
import { ShortcutKbd } from "@/components/ShortcutHint";
import { useUI } from "@/components/UIProvider";

const SECTION_IDS = navSections.map((section) => section.id);

function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 34, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent"
    />
  );
}

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const { openPalette } = useUI();

  return (
    <>
      <ReadingProgress />
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <motion.nav
          aria-label="Navigation principale"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto flex h-12 max-w-full items-center gap-1 rounded-full border border-line bg-surface/70 p-1.5 shadow-float backdrop-blur-xl"
        >
          <a
            href="#top"
            aria-label="Retour en haut de page"
            className="flex h-9 items-center rounded-full px-3 font-mono text-[13px] font-semibold tracking-tight text-fg transition-colors outline-none hover:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            {profile.monogram}
            <span className="text-accent">.</span>
          </a>

          <span aria-hidden className="mx-1 hidden h-5 w-px bg-line md:block" />

          <ul className="hidden items-center md:flex">
            {navSections.map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative isolate flex h-9 items-center rounded-full px-3 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                      isActive ? "text-fg" : "text-fg-subtle hover:text-fg",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        aria-hidden
                        className="absolute inset-0 -z-10 rounded-full border border-line bg-white/[0.06] shadow-hairline"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <span aria-hidden className="mx-1 hidden h-5 w-px bg-line md:block" />

          <button
            type="button"
            onClick={openPalette}
            aria-label="Ouvrir la palette de commande"
            aria-haspopup="dialog"
            className="flex h-9 items-center gap-2 rounded-full px-2.5 text-fg-subtle transition-colors outline-none hover:bg-white/[0.05] hover:text-fg focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <Search className="size-4" strokeWidth={2} aria-hidden />
            <span className="hidden sm:inline-flex">
              <ShortcutKbd />
            </span>
          </button>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-9 items-center gap-1 rounded-full border border-accent/25 bg-accent/10 px-3.5 text-[13px] font-medium text-blue-100 shadow-hairline transition-colors outline-none hover:border-accent/40 hover:bg-accent/20 focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            LinkedIn
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px"
              strokeWidth={2}
              aria-hidden
            />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        </motion.nav>
      </header>
    </>
  );
}
