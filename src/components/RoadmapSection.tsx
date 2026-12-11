import { Binary, Check, Code2, Cpu, Sigma, TerminalSquare, TrendingUp, type LucideIcon } from "lucide-react";
import {
  academicPillars,
  academicResults,
  formatGrade,
  leadership,
  profile,
  roadmap,
} from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { tones } from "@/lib/tones";
import { OrgIcon, orgTone } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SectionHeader, StatusDot } from "@/components/ui";

const pillarIcons: LucideIcon[] = [Binary, Sigma, Cpu, TerminalSquare, Code2];
const statusStages = ["Préparation", "Examen", "Certification"];

/** First-year results: semester bars + annual average. */
function Year1Results() {
  const { year1 } = academicResults;
  const [s1, s2] = year1.semesters;
  const delta = s2.grade - s1.grade;

  return (
    <div className="rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-semibold text-fg">
          <span className="flex size-5 items-center justify-center rounded-full bg-indigo-600 text-white">
            <Check className="size-3" strokeWidth={3} aria-hidden />
          </span>
          {year1.label}
          <span className="font-normal text-fg-muted">· {year1.status}</span>
        </p>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 tabular-nums">
          <TrendingUp className="size-3" strokeWidth={2.5} aria-hidden />+{formatGrade(delta)}
          <span className="sr-only"> point entre le semestre 1 et le semestre 2</span>
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
        <dl className="space-y-3.5">
          {year1.semesters.map((sem) => (
            <div key={sem.label}>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-[13px] text-fg-muted">
                  {sem.label}
                  {"note" in sem && sem.note && (
                    <span className="ml-1.5 text-xs whitespace-nowrap text-emerald-700">({sem.note})</span>
                  )}
                </dt>
                <dd className="shrink-0 font-mono text-[13px] font-semibold whitespace-nowrap text-fg tabular-nums">
                  {formatGrade(sem.grade)}
                  <span className="font-normal text-fg-subtle"> / 20</span>
                </dd>
              </div>
              <div aria-hidden className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-indigo-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500"
                  style={{ width: `${(sem.grade / 20) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </dl>

        <div className="rounded-lg border border-indigo-200 bg-white px-4 py-3 text-center shadow-card sm:min-w-36">
          <p className="font-mono text-[10px] tracking-[0.12em] text-indigo-700 uppercase">Moyenne annuelle</p>
          <p className="mt-1 font-mono text-[28px] leading-none font-semibold tracking-[-0.04em] text-fg tabular-nums">
            {formatGrade(year1.average)}
            <span className="text-sm font-medium tracking-normal text-fg-subtle"> / 20</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Year2Current() {
  const { year2 } = academicResults;
  return (
    <div className="rounded-xl border border-line bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-fg">
          {year2.label} <span className="font-normal text-fg-muted">· {year2.period}</span>
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-700 uppercase">
          <StatusDot tone="sky" pulse />
          {year2.status}
        </span>
      </div>
      <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">Responsabilités associatives</p>
      <ul className="mt-2.5 space-y-2">
        {leadership.map((role) => (
          <li key={role.id}>
            <a
              href={`#role-${role.id}`}
              className="group flex items-center gap-3 rounded-lg border border-transparent px-1 py-1 transition-colors outline-none hover:border-line hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <OrgIcon org={role.org} size="sm" />
              <span className="min-w-0 text-[13px] leading-snug">
                <span className={cn("font-semibold", tones[role.tone].text)}>{role.role}</span>
                <span className="text-fg-muted"> — {role.organization}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AcademicCard() {
  return (
    <SpotlightCard tone="indigo" interactive={false} className="flex h-full flex-col overflow-hidden p-6 sm:p-7">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 to-sky-500" />
      <div className="flex items-start gap-4">
        <OrgIcon org="estin" size="lg" />
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-[0.14em] text-indigo-700 uppercase">Formation académique</p>
          <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-fg">{profile.school}</h3>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-pretty text-fg-muted">
        {profile.schoolFull} · {profile.country}
      </p>
      <p className="mt-3 text-sm font-semibold text-fg">
        Cycle Préparatoire Intégré <span className="whitespace-nowrap">(1CP – 2CP)</span>
      </p>

      <div className="mt-5 space-y-3">
        <Year1Results />
        <Year2Current />
      </div>

      <p className="mt-7 font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">Piliers étudiés</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {academicPillars.map((pillar, i) => {
          const Icon = pillarIcons[i] ?? Code2;
          return (
            <li
              key={pillar}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white py-1.5 pr-3 pl-2 text-[13px] text-fg-muted shadow-[0_1px_2px_rgb(15_23_42/0.04)]"
            >
              <span className="flex size-5 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
                <Icon className="size-3" strokeWidth={2} aria-hidden />
              </span>
              {pillar}
            </li>
          );
        })}
      </ul>
    </SpotlightCard>
  );
}

function RoadmapCard({ item }: { item: (typeof roadmap)[number] }) {
  const tone = orgTone[item.org];
  return (
    <SpotlightCard tone={tone} className="p-5">
      <div className="flex items-start gap-3.5">
        <OrgIcon org={item.org} size="sm" />
        <div className="min-w-0 flex-1">
          <h4 className="text-[15px] leading-snug font-semibold tracking-[-0.01em] text-fg">{item.title}</h4>
          <p className="mt-1 text-[13px] leading-relaxed text-pretty text-fg-muted">{item.description}</p>
        </div>
      </div>

      <div className="mt-4">
        <p className="sr-only">Statut : en préparation (étape 1 sur 3).</p>
        <div className="grid grid-cols-3 gap-1.5">
          {statusStages.map((stage, i) => (
            <span
              key={stage}
              aria-hidden
              className={cn(
                "h-1 rounded-full",
                i === 0 ? "bg-amber-500 motion-safe:animate-soft-pulse" : "bg-slate-200",
              )}
            />
          ))}
        </div>
        <div aria-hidden className="mt-2 grid grid-cols-3 gap-1.5 font-mono text-[10px] text-fg-subtle">
          {statusStages.map((stage, i) => (
            <span key={stage} className={cn("truncate", i === 0 && "font-semibold text-amber-700")}>
              {stage}
            </span>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
}

export function RoadmapSection() {
  return (
    <section id="parcours" aria-labelledby="parcours-title" className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <SectionHeader
          index="05"
          tone="indigo"
          eyebrow="Parcours & Roadmap"
          title={<span id="parcours-title">Parcours académique & prochaines étapes</span>}
          description="Un socle scientifique d'école d'ingénieurs validé avec excellence, prolongé par une feuille de route de certifications ciblées."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <AcademicCard />
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <div className="flex h-full flex-col">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-fg">Prochaines certifications</h3>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-amber-700 uppercase">
                <StatusDot tone="pending" pulse />
                En préparation
              </span>
            </div>
            <ul className="flex flex-1 flex-col gap-3">
              {roadmap.map((item) => (
                <li key={item.id}>
                  <RoadmapCard item={item} />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
