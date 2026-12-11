import { academicResults, kpis, profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import {
  ArrowDiagonal,
  ArrowDownLong,
  Diamond,
  Frame,
  buttonClass,
} from "@/components/EditorialFrame";
import { PaletteTrigger } from "@/components/PaletteTrigger";
import { Reveal } from "@/components/Reveal";
import { MonoLabel } from "@/components/ui";

const romanNumerals = ["i.", "ii.", "iii."];

/** Shared 1px rules of the KPI register: 2 × 2 on mobile, 4 in a row on desktop. */
const kpiCellBorders = [
  "border-r border-b lg:border-b-0",
  "border-b lg:border-r lg:border-b-0",
  "border-r",
  "",
];

/** Index card summarising the profile, set beside the title. */
function ProfileCard() {
  return (
    <Frame as="aside" aria-label="Fiche profil" className="bg-panel/40 p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
        <MonoLabel as="span">Fiche · Profil</MonoLabel>
        <span aria-hidden className="label-mono text-bronze">
          N° 01
        </span>
      </div>

      <ol className="mt-5 space-y-4">
        {profile.highlights.map((item, i) => (
          <li key={item} className="grid grid-cols-[2rem_1fr] items-baseline gap-2">
            <span className="font-display text-[15px] text-bronze italic">{romanNumerals[i]}</span>
            <span className="text-[14.5px] leading-snug text-cream">{item}</span>
          </li>
        ))}
      </ol>

      <dl className="mt-6 space-y-2.5 border-t border-line pt-5">
        {[
          ["Établissement", profile.school],
          ["Cycle", `${academicResults.year2.label} · ${academicResults.year2.period}`],
          ["Pays", profile.country],
        ].map(([term, value]) => (
          <div key={term} className="flex items-baseline justify-between gap-4">
            <dt className="label-mono text-[10px] text-sand/75">{term}</dt>
            <dd className="font-mono text-[12px] text-cream tabular-nums">{value}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4">
          <dt className="label-mono text-[10px] text-sand/75">Contact</dt>
          <dd>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[12px] text-gold transition-colors hover:text-cream focus-ring"
            >
              LinkedIn
              <ArrowDiagonal className="size-2.5" />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </dd>
        </div>
      </dl>
    </Frame>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Night falling: a plain vertical gradient from dusk blue into charcoal. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[760px] bg-gradient-to-b from-night/80 via-night/25 to-transparent"
      />
      {/* Editorial guide lines along the text column. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="h-full border-x border-line-soft [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-24 pb-20 sm:px-8 sm:pt-32 sm:pb-24">
        <Reveal>
          <div className="label-mono flex items-center gap-4 text-[10px] text-sand/80">
            <span>Portfolio — Édition 2026</span>
            <span aria-hidden className="h-px flex-1 bg-line" />
            <span>Folio 00</span>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal delay={0.05}>
              <p className="label-mono flex items-start gap-3 text-sand">
                <Diamond className="mt-[3px] size-[7px]" />
                <span>
                  {profile.badge} · {profile.country}
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h1
                id="hero-title"
                className="font-display mt-7 text-[3.3rem] leading-[0.95] font-normal tracking-[-0.02em] text-cream sm:text-7xl lg:text-[5.6rem]"
              >
                {profile.name}
              </h1>
              <span aria-hidden className="mt-8 block h-px w-28 bg-gold" />
            </Reveal>

            <Reveal delay={0.16}>
              <p className="font-display mt-7 text-[1.65rem] leading-tight text-balance text-sand italic sm:text-[2.1rem]">
                {profile.headline}
              </p>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-pretty text-sand sm:text-base">
                {profile.bio}
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#certifications" className={buttonClass("primary")}>
                  Consulter les archives
                  <ArrowDownLong />
                </a>
                <PaletteTrigger />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.28} className="lg:col-span-4 lg:self-end">
            <ProfileCard />
          </Reveal>
        </div>

        <Reveal delay={0.32}>
          <Frame className="mt-20 bg-panel/40 sm:mt-24">
            <ul aria-label="Chiffres clés" className="grid grid-cols-2 lg:grid-cols-4">
              {kpis.map((kpi, i) => (
                <li key={kpi.label} className={cn("border-line p-5 sm:p-7", kpiCellBorders[i])}>
                  <div className="flex items-center justify-between gap-2">
                    <span aria-hidden className="label-mono text-[10px] text-bronze">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Diamond className="size-[6px]" />
                  </div>
                  <p className="font-display mt-5 text-[2.6rem] leading-none text-gold tabular-nums sm:text-[3.4rem]">
                    {kpi.value}
                    {kpi.suffix && <span className="ml-1 text-lg text-sand sm:text-xl">{kpi.suffix}</span>}
                  </p>
                  <p className="mt-5 text-[14px] leading-snug font-medium text-cream sm:text-[15px]">{kpi.label}</p>
                  <p className="mt-1.5 font-mono text-[11px] leading-snug text-sand/80 tabular-nums">
                    {kpi.detail.replace(/-/g, "‑")}
                  </p>
                </li>
              ))}
            </ul>
          </Frame>
        </Reveal>
      </div>
    </section>
  );
}
