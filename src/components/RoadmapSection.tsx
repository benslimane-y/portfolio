import { Binary, Check, Cpu, Code2, Sigma, TerminalSquare, type LucideIcon } from "lucide-react";
import { academicPillars, profile, roadmap } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SectionHeader, StatusDot } from "@/components/ui";

const pillarIcons: LucideIcon[] = [Binary, Sigma, Cpu, TerminalSquare, Code2];

const steps = [
  { label: "1CP", caption: "Validée", state: "done" },
  { label: "2CP", caption: "En cours", state: "current" },
  { label: "Cycle supérieur", caption: "Prochaine étape", state: "next" },
] as const;

const statusStages = ["Préparation", "Examen", "Certification"];

function AcademicCard() {
  return (
    <SpotlightCard interactive={false} className="flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-start gap-4">
        <OrgIcon org="estin" size="lg" />
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-[0.14em] text-fg-subtle uppercase">Socle académique</p>
          <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-fg">{profile.school}</h3>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-pretty text-fg-muted">
        {profile.schoolFull} · {profile.country}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-line bg-black/20 px-4 py-3">
        <span className="text-sm font-medium text-fg">
          Cycle Préparatoire Intégré <span className="whitespace-nowrap">(1CP – 2CP)</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-blue-200 uppercase">
          <StatusDot tone="accent" pulse />
          En cours
        </span>
      </div>

      {/* Progress through the engineering track */}
      <ol aria-label="Progression du cursus" className="mt-7 grid grid-cols-3 gap-2">
        {steps.map((step) => (
          <li key={step.label} className="min-w-0">
            <div
              className={cn(
                "h-1 rounded-full",
                step.state === "done" && "bg-fg-muted/60",
                step.state === "current" &&
                  "bg-[linear-gradient(90deg,var(--color-accent)_0%,var(--color-accent)_55%,rgb(255_255_255/0.08)_55%)]",
                step.state === "next" && "bg-white/[0.08]",
              )}
            />
            <p
              className={cn(
                "mt-2.5 flex items-start gap-1 font-mono text-[11px] leading-tight",
                step.state === "next" ? "text-fg-subtle" : "text-fg",
              )}
            >
              {step.state === "done" && (
                <Check className="mt-px size-3 shrink-0 text-fg-muted" strokeWidth={2.5} aria-hidden />
              )}
              {step.label}
            </p>
            <p className="mt-1 text-[11px] leading-tight text-fg-subtle">{step.caption}</p>
          </li>
        ))}
      </ol>

      <p className="mt-8 font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">Piliers étudiés</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {academicPillars.map((pillar, i) => {
          const Icon = pillarIcons[i] ?? Code2;
          return (
            <li
              key={pillar}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.025] py-1.5 pr-3 pl-2 text-[13px] text-fg-muted shadow-hairline"
            >
              <span className="flex size-5 items-center justify-center rounded-md bg-white/[0.05] text-fg-subtle">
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
  return (
    <SpotlightCard className="p-5">
      <div className="flex items-start gap-3.5">
        <OrgIcon org={item.org} size="sm" />
        <div className="min-w-0 flex-1">
          <h4 className="text-[15px] leading-snug font-medium tracking-[-0.01em] text-fg">{item.title}</h4>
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
                "h-[3px] rounded-full",
                i === 0 ? "bg-pending/80 motion-safe:animate-soft-pulse" : "bg-white/[0.07]",
              )}
            />
          ))}
        </div>
        <div aria-hidden className="mt-2 grid grid-cols-3 gap-1.5 font-mono text-[10px] text-fg-subtle">
          {statusStages.map((stage, i) => (
            <span key={stage} className={cn("truncate", i === 0 && "text-amber-200/80")}>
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
          index="04"
          eyebrow="Parcours & Roadmap"
          title={<span id="parcours-title">Parcours académique & prochaines étapes</span>}
          description="Un socle scientifique d'école d'ingénieurs, prolongé par une feuille de route de certifications ciblées."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <AcademicCard />
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <div className="flex h-full flex-col">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-sm font-medium text-fg">Prochaines certifications</h3>
              <span className="inline-flex items-center gap-2 rounded-full border border-pending/25 bg-pending/[0.08] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.1em] text-amber-200 uppercase">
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
