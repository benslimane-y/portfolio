import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { ShortcutKbd } from "@/components/ShortcutHint";

export function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-5 pb-10 sm:px-6">
      <div className="flex flex-col gap-4 border-t border-line pt-8 text-[13px] text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-medium text-fg">{profile.name}</span> · {profile.school} 2CP — Concours Portfolios 2026
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="hidden items-center gap-1.5 sm:inline-flex">
            Appuyez sur <ShortcutKbd /> pour naviguer
          </p>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-medium text-blue-700 transition-colors outline-none hover:text-blue-800 focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            LinkedIn
            <ArrowUpRight
              className="size-3.5 transition-transform group-hover:translate-x-px group-hover:-translate-y-px"
              aria-hidden
            />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
