import { simulations, type Simulation } from "@/data/portfolio";
import { CopyButton } from "@/components/CopyButton";
import { CalibrationDot, Frame } from "@/components/EditorialFrame";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { MonoLabel, SectionHeader } from "@/components/ui";

function CodeRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <dt className="label-mono text-[10px] text-sand/75">{label}</dt>
        <CopyButton value={value} variant="inline" ariaLabel={`Copier le ${label} Forage ${value}`} />
      </div>
      <dd className="mt-1.5 font-mono text-[12px] break-all text-cream tabular-nums">{value}</dd>
    </div>
  );
}

function SimulationColumn({ sim }: { sim: Simulation }) {
  const [domain] = sim.title.split(" Job Simulation");

  return (
    <li id={`sim-${sim.id}`} className="flex flex-col p-6 sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <span aria-hidden className="font-display text-[4.5rem] leading-[0.8] text-bronze tabular-nums">
          {sim.index}
        </span>
        <time dateTime={sim.dateISO} className="font-mono text-[11.5px] text-sand tabular-nums">
          {sim.date}
        </time>
      </div>

      <MonoLabel className="mt-8 text-[10px]">Job Simulation</MonoLabel>
      <h3 className="font-display mt-1.5 text-[1.75rem] leading-tight font-normal text-cream">
        {domain}
        <span className="sr-only"> Job Simulation</span>
      </h3>

      <MonoLabel className="mt-7 text-[10px]">Missions réalisées</MonoLabel>
      <ul className="mt-3 space-y-2.5">
        {sim.missions.map((mission) => (
          <li key={mission} className="grid grid-cols-[1.25rem_1fr] text-[14.5px] leading-snug text-sand">
            <span aria-hidden className="text-sand/60">
              —
            </span>
            <span className="text-pretty">{mission}</span>
          </li>
        ))}
      </ul>

      <dl className="mt-auto space-y-4 pt-9">
        <div aria-hidden className="h-px bg-[repeating-linear-gradient(90deg,var(--line)_0_3px,transparent_3px_7px)]" />
        <CodeRow label="Enrolment Code" value={sim.enrolmentCode} />
        <CodeRow label="User Code" value={sim.userCode} />
      </dl>
    </li>
  );
}

export function GoldmanSimulations() {
  return (
    <section id="simulations" aria-labelledby="simulations-title" className="border-y border-line bg-night/25">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Simulations Métier · Finance"
            title={
              <span id="simulations-title">
                Simulations Métier
                <span className="sr-only"> : </span>
                <span className="block text-sand italic">Goldman Sachs</span>
              </span>
            }
            description="Programmes conçus par Goldman Sachs et diffusés sur la plateforme Forage : des études de cas pratiques qui reproduisent les missions réelles des équipes Operations, Audit interne et Risk. Il s'agit de simulations métier, présentées séparément des certifications."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <Frame className="bg-panel/55">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line px-6 py-4 sm:px-8">
              <p className="label-mono flex items-center gap-3 text-cream">
                <OrgIcon org="goldman-sachs" size="sm" />
                Goldman Sachs · Forage
              </p>
              <p className="label-mono flex items-center gap-2.5 text-[10px] text-sand/75">
                <span className="hidden sm:inline">Rapport d&apos;activité</span>
                <span className="hidden sm:inline-flex">
                  <CalibrationDot className="text-gold" />
                </span>
                <span>{String(simulations.length).padStart(2, "0")} programmes · 2026</span>
              </p>
            </div>
            <ol className="grid grid-cols-[minmax(0,1fr)] divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
              {simulations.map((sim) => (
                <SimulationColumn key={sim.id} sim={sim} />
              ))}
            </ol>
          </Frame>
        </Reveal>

        <p className="mt-6 max-w-2xl font-mono text-[11.5px] leading-relaxed text-sand/80">
          Les codes Enrolment et User permettent de vérifier chaque attestation de complétion auprès de Forage.
        </p>
      </div>
    </section>
  );
}
