"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Users,
  CornerDownLeft,
  GraduationCap,
  Link2,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  categoryLabel,
  certifications,
  featuredCerts,
  navSections,
  profile,
  leadership,
  simulations,
} from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/cn";
import { useDialogFocus, useScrollLock } from "@/lib/hooks";
import { matches } from "@/lib/text";
import { OrgIcon } from "@/components/OrgIcon";
import { Kbd, LinkedInGlyph } from "@/components/ui";
import { useUI } from "@/components/UIProvider";

type Group = "Navigation" | "Leadership" | "Certifications & Simulations" | "Actions";

interface PaletteItem {
  id: string;
  group: Group;
  label: string;
  hint?: string;
  meta?: string;
  keywords: string;
  icon: ReactNode;
  external?: boolean;
  run: () => void;
}

const GROUP_ORDER: Group[] = ["Navigation", "Leadership", "Certifications & Simulations", "Actions"];

const sectionIcons: Record<string, ReactNode> = {
  leadership: <Users className="size-4" strokeWidth={1.75} />,
  microsoft: <ShieldCheck className="size-4" strokeWidth={1.75} />,
  certifications: <Award className="size-4" strokeWidth={1.75} />,
  simulations: <BriefcaseBusiness className="size-4" strokeWidth={1.75} />,
  parcours: <GraduationCap className="size-4" strokeWidth={1.75} />,
};

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scrolls to an element and briefly outlines it so the eye lands on it. */
function scrollToElement(id: string, highlight = false) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = prefersReducedMotion();
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: highlight ? "center" : "start" });
  if (highlight && !reduced) {
    el.animate(
      [
        { outline: "2px solid rgb(37 99 235 / 0)", outlineOffset: "6px" },
        { outline: "2px solid rgb(37 99 235 / 0.75)", outlineOffset: "4px", offset: 0.25 },
        { outline: "2px solid rgb(37 99 235 / 0)", outlineOffset: "4px" },
      ],
      { duration: 1800, delay: 450, easing: "ease-out" },
    );
  }
}

function IconBox({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] border border-line bg-slate-50 text-fg-muted">
      {children}
    </span>
  );
}

function useItems(): PaletteItem[] {
  const { openCert, notify } = useUI();

  return useMemo<PaletteItem[]>(() => {
    const nav: PaletteItem[] = navSections.map((section) => ({
      id: `nav-${section.id}`,
      group: "Navigation",
      label: section.paletteLabel,
      meta: "Section",
      keywords: `${section.label} ${section.paletteLabel} section aller`,
      icon: <IconBox>{sectionIcons[section.id]}</IconBox>,
      run: () => scrollToElement(section.id),
    }));

    const featured: PaletteItem[] = featuredCerts.map((cert) => ({
      id: `featured-${cert.id}`,
      group: "Certifications & Simulations",
      label: cert.title,
      hint: `${cert.issuer} · ${cert.exam} · Microsoft Learn`,
      meta: cert.issuedOn,
      keywords: `${cert.title} ${cert.exam} ${cert.issuer} ${cert.credentialId} ${cert.skills.join(" ")}`,
      icon: <OrgIcon org="microsoft" size="sm" />,
      external: true,
      run: () => window.open(cert.verifyUrl, "_blank", "noopener,noreferrer"),
    }));

    const vault: PaletteItem[] = certifications.map((cert) => ({
      id: `cert-${cert.id}`,
      group: "Certifications & Simulations",
      label: cert.title,
      hint: `${cert.issuer} · ${categoryLabel[cert.category]}`,
      meta: cert.date,
      keywords: `${cert.title} ${cert.issuer} ${categoryLabel[cert.category]} ${cert.tags.join(" ")} ${cert.credential?.value ?? ""}`,
      icon: <OrgIcon org={cert.org} size="sm" />,
      run: () => openCert(cert.id),
    }));

    const roles: PaletteItem[] = leadership.map((role) => ({
      id: `role-${role.id}`,
      group: "Leadership",
      label: `${role.role} — ${role.organization}`,
      hint: `${role.context} · ${role.period} (${role.status})`,
      keywords: `leadership club association ${role.organization} ${role.role} ${role.tags.join(" ")}`,
      icon: <OrgIcon org={role.org} size="sm" />,
      run: () => scrollToElement(`role-${role.id}`, true),
    }));

    const sims: PaletteItem[] = simulations.map((sim) => ({
      id: `sim-${sim.id}`,
      group: "Certifications & Simulations",
      label: `Goldman Sachs — ${sim.title}`,
      hint: `Simulation Forage · ${sim.missions[0]}`,
      meta: sim.date,
      keywords: `goldman sachs forage simulation finance ${sim.title} ${sim.missions.join(" ")}`,
      icon: <OrgIcon org="goldman-sachs" size="sm" />,
      run: () => scrollToElement(`sim-${sim.id}`, true),
    }));

    const actions: PaletteItem[] = [
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Ouvrir le profil LinkedIn",
        hint: "linkedin.com/in/yanis-b-64929a448",
        keywords: "linkedin profil contact reseau",
        icon: (
          <IconBox>
            <LinkedInGlyph className="size-3.5" />
          </IconBox>
        ),
        external: true,
        run: () => window.open(profile.linkedin, "_blank", "noopener,noreferrer"),
      },
      {
        id: "action-copy-url",
        group: "Actions",
        label: "Copier l'URL du portfolio",
        hint: "Partager ce portfolio",
        keywords: "copier url lien partager portfolio",
        icon: (
          <IconBox>
            <Link2 className="size-4" strokeWidth={1.75} />
          </IconBox>
        ),
        run: () => {
          const url = `${window.location.origin}${window.location.pathname}`;
          void copyToClipboard(url).then((ok) =>
            notify(ok ? "URL du portfolio copiée" : "Copie impossible dans ce navigateur"),
          );
        },
      },
    ];

    return [...nav, ...roles, ...featured, ...vault, ...sims, ...actions];
  }, [openCert, notify]);
}

function PalettePanel({
  items,
  onClose,
  panelRef,
  inputRef,
}: {
  items: PaletteItem[];
  onClose: () => void;
  panelRef: RefObject<HTMLDivElement | null>;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const hits = items.filter((item) => matches(`${item.label} ${item.hint ?? ""} ${item.keywords}`, query));
    return GROUP_ORDER.flatMap((group) => hits.filter((item) => item.group === group));
  }, [items, query]);

  const groups = useMemo(() => {
    let index = 0;
    return GROUP_ORDER.map((group) => ({
      group,
      entries: filtered
        .filter((item) => item.group === group)
        .map((item) => ({ item, index: index++ })),
    })).filter((entry) => entry.entries.length > 0);
  }, [filtered]);

  const activeIndex = filtered.length === 0 ? -1 : Math.min(active, filtered.length - 1);
  const activeItem = activeIndex >= 0 ? filtered[activeIndex] : undefined;

  useEffect(() => {
    if (!activeItem) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-id="${activeItem.id}"]`);
    node?.scrollIntoView({ block: "nearest" });
  }, [activeItem]);

  const select = (item: PaletteItem) => {
    onClose();
    // Let the dialog unmount (and release the scroll lock) before acting.
    requestAnimationFrame(() => item.run());
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (filtered.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((activeIndex + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((activeIndex - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Home" && event.ctrlKey) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End" && event.ctrlKey) {
      event.preventDefault();
      setActive(filtered.length - 1);
    } else if (event.key === "Enter" && activeItem) {
      event.preventDefault();
      select(activeItem);
    }
  };

  return (
    <motion.div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Palette de commande"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      initial={{ opacity: 0, scale: 0.98, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: -4 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex max-h-[min(560px,calc(100dvh-6rem))] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-float outline-none"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search className="size-4 shrink-0 text-fg-subtle" aria-hidden />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-listbox"
          aria-autocomplete="list"
          aria-activedescendant={activeItem ? `palette-${activeItem.id}` : undefined}
          aria-label="Rechercher une certification, une section ou une action"
          placeholder="Rechercher une certification…"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          autoComplete="off"
          spellCheck={false}
          className="h-14 min-w-0 flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-fg-subtle"
        />
        <button type="button" onClick={onClose} className="shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-accent/60" aria-label="Fermer la palette">
          <Kbd>Échap</Kbd>
        </button>
      </div>

      <div ref={listRef} id="palette-listbox" role="listbox" aria-label="Résultats" className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
        {filtered.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <p className="text-sm text-fg">Aucun résultat</p>
            <p className="mt-1 text-xs text-fg-subtle">Essayez « Cloud », « Microsoft » ou « Goldman ».</p>
          </div>
        ) : (
          groups.map(({ group, entries }) => {
            const headingId = `palette-group-${group.replace(/[^a-z]/gi, "").toLowerCase()}`;
            return (
              <div key={group} role="group" aria-labelledby={headingId}>
                <div
                  id={headingId}
                  className="px-2.5 pt-3 pb-1.5 font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase"
                >
                  {group}
                </div>
                {entries.map(({ item, index }) => {
                  const isActive = index === activeIndex;
                  return (
                    <div
                      key={item.id}
                      id={`palette-${item.id}`}
                      data-id={item.id}
                      role="option"
                      aria-selected={isActive}
                      onPointerMove={() => {
                        if (!isActive) setActive(index);
                      }}
                      onClick={() => select(item)}
                      className={cn(
                        "flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 select-none",
                        isActive ? "bg-slate-100" : "bg-transparent",
                      )}
                    >
                      {item.icon}
                      <div className="min-w-0 flex-1">
                        <p className={cn("truncate text-[13.5px]", isActive ? "text-fg" : "text-fg-muted")}>
                          {item.label}
                        </p>
                        {item.hint && <p className="truncate text-xs text-fg-subtle">{item.hint}</p>}
                      </div>
                      {item.meta && (
                        <span className="hidden shrink-0 font-mono text-[11px] text-fg-subtle tabular-nums sm:inline">
                          {item.meta}
                        </span>
                      )}
                      {isActive &&
                        (item.external ? (
                          <ArrowUpRight className="size-4 shrink-0 text-fg-muted" aria-hidden />
                        ) : (
                          <CornerDownLeft className="size-3.5 shrink-0 text-fg-muted" aria-hidden />
                        ))}
                    </div>
                  );
                })}
              </div>
            );
          })
        )}
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 text-[11px] text-fg-subtle">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <Kbd size="sm">↑</Kbd>
            <Kbd size="sm">↓</Kbd>
            <span className="hidden sm:inline">naviguer</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Kbd size="sm">↵</Kbd>
            <span className="hidden sm:inline">ouvrir</span>
          </span>
        </div>
        <span className="font-mono tabular-nums">
          {filtered.length} résultat{filtered.length > 1 ? "s" : ""}
        </span>
      </div>
    </motion.div>
  );
}

export function CommandPalette() {
  const { paletteOpen, closePalette } = useUI();
  const items = useItems();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useScrollLock(paletteOpen);
  useDialogFocus(paletteOpen, panelRef, inputRef);

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          key="palette"
          className="fixed inset-0 z-[90] flex items-start justify-center px-3 pt-[12dvh] sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <div aria-hidden className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={closePalette} />
          <PalettePanel items={items} onClose={closePalette} panelRef={panelRef} inputRef={inputRef} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
