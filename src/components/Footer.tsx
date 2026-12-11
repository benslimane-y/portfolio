import { academicResults, profile } from "@/data/portfolio";
import { ArrowDiagonal, Diamond } from "@/components/EditorialFrame";
import { ShortcutKbd } from "@/components/ShortcutHint";

export function Footer() {
  return (
    <footer className="border-t border-line bg-espresso/60">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-display text-[2.4rem] leading-none text-cream sm:text-5xl">{profile.name}</p>
            <p className="font-display mt-3 text-xl text-sand italic">{profile.headline}</p>
          </div>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group label-mono inline-flex items-center gap-3 self-start text-gold transition-colors duration-300 hover:text-cream focus-ring lg:self-auto"
          >
            Me retrouver sur LinkedIn
            <ArrowDiagonal />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        </div>

        <div className="mt-12 flex items-center gap-4">
          <span aria-hidden className="h-px flex-1 bg-line" />
          <Diamond className="size-[7px]" />
          <span aria-hidden className="h-px flex-1 bg-line" />
        </div>

        <div className="label-mono mt-8 flex flex-col gap-4 text-[10px] text-sand/75 md:flex-row md:items-center md:justify-between">
          <p>
            {profile.school} · {academicResults.year2.label} — Concours Portfolios 2026
          </p>
          <p>Composé en Newsreader, DM Sans &amp; IBM Plex Mono</p>
          <p className="hidden items-center gap-2 sm:inline-flex">
            <ShortcutKbd /> Index rapide
          </p>
        </div>
      </div>
    </footer>
  );
}
