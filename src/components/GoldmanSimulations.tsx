import { Info } from "lucide-react";
import { simulations, type Simulation } from "@/data/portfolio";
import { CopyButton } from "@/components/CopyButton";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SectionHeader } from "@/components/ui";

function CodeRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">{label}</dt>
      <dd className="mt-1 flex items-center justify-between gap-3">
        <span className="min-w-0 truncate font-mono text-xs text-fg tabular-nums">{value}</span>
        <CopyButton value={value} size="sm" ariaLabel={`Copier le ${label} Forage ${value}`} />
      </dd>
    </div>
  );
}

function SimulationCard({ sim }: { sim: Simulation }) {
  const [domain] = sim.title.split(" Job Simulation");

  return (
    <SpotlightCard id={`sim-${sim.id}`} tone="navy" className="flex h-full flex-col overflow-hidden p-6">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-[#1E3A8A]" />
      <div aria-hidden className="absolute top-0 left-6 h-1 w-10 bg-[#B45309]" />
      <div className="flex items-baseline justify-between gap-3 border-b border-line pb-4">
        <span className="font-mono text-sm font-semibold text-[#B45309] tabular-nums">{sim.index}</span>
        <time dateTime={sim.dateISO} className="font-mono text-[11px] text-fg-subtle tabular-nums">
          {sim.date}
        </time>
      </div>

      <p className="mt-6 font-mono text-[10px] tracking-[0.14em] text-fg-subtle uppercase">Job Simulation</p>
      <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#1E3A8A]">
        {domain}
        <span className="sr-only"> Job Simulation</span>
      </h3>

      <p className="mt-6 font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">Missions réalisées</p>
      <ol className="mt-3 space-y-3">
        {sim.missions.map((mission, i) => (
          <li key={mission} className="flex gap-3 text-sm leading-snug text-fg-muted">
            <span className="mt-px font-mono text-[11px] font-medium text-[#B45309] tabular-nums">
              {Number(sim.index)}.{i + 1}
            </span>
            <span className="text-pretty">{mission}</span>
          </li>
        ))}
      </ol>

      <div className="mt-auto pt-7">
        <div
          aria-hidden
          className="h-px bg-[repeating-linear-gradient(90deg,rgb(15_23_42/0.16)_0_4px,transparent_4px_8px)]"
        />
        <dl className="mt-4 space-y-3">
          <CodeRow label="Enrolment Code" value={sim.enrolmentCode} />
          <CodeRow label="User Code" value={sim.userCode} />
        </dl>
      </div>
    </SpotlightCard>
  );
}

export function GoldmanSimulations() {
  return (
    <section
      id="simulations"
      aria-labelledby="simulations-title"
      className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20"
    >
      <Reveal>
        <SectionHeader
          index="04"
          tone="navy"
          eyebrow="Finance · Études de cas"
          title={
            <span id="simulations-title">
              Simulations Pratiques
              <span className="sr-only"> · </span>
              <span className="block text-[#1E3A8A]/70">Goldman Sachs via Forage</span>
            </span>
          }
          description="Programmes conçus par Goldman Sachs et diffusés sur la plateforme Forage : des études de cas pratiques qui reproduisent les missions réelles des équipes Operations, Audit interne et Risk. Il s'agit de simulations métier, présentées séparément des certifications."
          aside={
            <div className="flex shrink-0 items-center gap-3 rounded-xl border border-blue-200 bg-white p-3 pr-4 shadow-card">
              <OrgIcon org="goldman-sachs" size="sm" />
              <div className="text-xs leading-tight">
                <p className="font-semibold text-[#1E3A8A]">Goldman Sachs</p>
                <p className="mt-0.5 font-mono text-[11px] text-fg-subtle">via Forage · {simulations.length} programmes</p>
              </div>
            </div>
          }
        />
      </Reveal>

      <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {simulations.map((sim, i) => (
          <li key={sim.id}>
            <Reveal delay={i * 0.07} className="h-full">
              <SimulationCard sim={sim} />
            </Reveal>
          </li>
        ))}
      </ol>

      <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-fg-subtle">
        <Info className="mt-px size-3.5 shrink-0" aria-hidden />
        Les codes Enrolment et User permettent de vérifier chaque attestation de complétion auprès de Forage.
      </p>
    </section>
  );
}
