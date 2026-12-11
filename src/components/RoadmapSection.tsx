import {
  academicPillars,
  academicResults,
  formatGrade,
  leadership,
  profile,
  roadmap,
  type SemesterResult,
} from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { ArrowLong, CalibrationDot, Diamond, Frame } from "@/components/EditorialFrame";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { MonoLabel, SectionHeader } from "@/components/ui";

const statusStages = ["Préparation", "Examen", "Certification"];

/** Graduation every 2 points on a /20 scale; 0, 10 and 20 drawn longer. */
const ticks = Array.from({ length: 11 }, (_, i) => i * 2);

/** A fine graduated rule: 2px track, amber fill up to the grade, diamond cursor. */
function GradedRule({ grade }: { grade: number }) {
  const percent = (grade / 20) * 100;
  return (
    <div aria-hidden className="relative mt-3 h-4">
      {ticks.map((tick) => (
        <span
          key={tick}
          className={cn(
            "absolute bottom-0 w-px bg-sand/35",
            tick % 10 === 0 ? "h-3" : "h-1.5",
          )}
          style={{ left: `${(tick / 20) * 100}%` }}
        />
      ))}
      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-sand/20" />
      <span className="absolute bottom-0 left-0 h-[2px] bg-gold" style={{ width: `${percent}%` }} />
      <span className="absolute -top-0.5 -translate-x-1/2" style={{ left: `${percent}%` }}>
        <Diamond className="size-[9px]" />
      </span>
    </div>
  );
}

function SemesterRow({ semester }: { semester: SemesterResult }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <dt className="text-[14px] text-sand">
          {semester.label}
          {semester.note && <span className="font-display block text-[14px] text-cream italic">{semester.note}</span>}
        </dt>
        <dd className="shrink-0 font-mono text-[13px] whitespace-nowrap text-cream tabular-nums">
          {formatGrade(semester.grade)}
          <span className="text-sand/75"> / 20</span>
        </dd>
      </div>
      <GradedRule grade={semester.grade} />
    </div>
  );
}

/** 1CP Validée ◆ → 2CP En cours ◆ → Cycle Supérieur ◇ */
function Timeline() {
  const { year1, year2 } = academicResults;
  const steps = [
    { label: year1.label, status: "Validée", reached: true },
    { label: year2.label, status: year2.status, reached: true },
    { label: "Cycle Supérieur", status: "À venir", reached: false },
  ];

  return (
    <ol aria-label="Frise du parcours" className="grid grid-cols-3">
      {steps.map((step, i) => (
        <li key={step.label} className="relative pt-5">
          {/* Connecting hairline towards the next step */}
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className={cn("absolute top-[4px] right-[5px] left-[15px] h-px", steps[i + 1].reached ? "bg-line-gold" : "bg-line")}
            />
          )}
          <Diamond
            variant={step.reached ? "solid" : "hollow"}
            className="absolute top-0 left-0 size-[9px]"
            label={step.reached ? "Étape atteinte" : "Étape à venir"}
          />
          <p className="text-[14px] leading-snug font-medium text-cream sm:text-[15px]">{step.label}</p>
          <p className="label-mono mt-1 text-[9.5px] text-sand/75">{step.status}</p>
        </li>
      ))}
    </ol>
  );
}

function AcademicPanel() {
  const { year1, year2 } = academicResults;
  const [s1, s2] = year1.semesters;
  const delta = s2.grade - s1.grade;

  return (
    <Frame marks="bracket" double className="flex h-full flex-col bg-night/45 p-7 sm:p-9">
      <div className="flex items-start gap-4">
        <OrgIcon org="estin" size="lg" />
        <div className="min-w-0">
          <MonoLabel className="text-[10px]">Formation académique</MonoLabel>
          <h3 className="font-display mt-1 text-[2.4rem] leading-none font-normal text-cream">{profile.school}</h3>
        </div>
      </div>
      <p className="mt-5 text-[14px] leading-relaxed text-pretty text-sand">
        {profile.schoolFull} · {profile.country}
      </p>
      <p className="mt-2 text-[14px] font-medium text-cream">
        Cycle Préparatoire Intégré <span className="whitespace-nowrap">(1CP – 2CP)</span>
      </p>

      <div className="mt-8 border-y border-line py-6">
        <Timeline />
      </div>

      {/* 1CP results */}
      <div className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="flex items-center gap-2.5 text-[15px] font-medium text-cream">
            <Diamond className="size-[7px]" />
            {year1.label}
            <span className="font-normal text-sand">· {year1.status}</span>
          </p>
          <p className="label-mono text-[10px] text-sand/75">
            Progression <span className="text-gold">+{formatGrade(delta)}</span>
            <span className="sr-only"> point entre le semestre 1 et le semestre 2</span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-10">
          <dl className="space-y-6">
            {year1.semesters.map((semester) => (
              <SemesterRow key={semester.label} semester={semester} />
            ))}
          </dl>

          <div className="border-l border-line-gold pl-6 sm:min-w-44">
            <MonoLabel className="text-[10px]">Moyenne annuelle</MonoLabel>
            <p className="font-display mt-2 text-[3.6rem] leading-none text-gold tabular-nums">
              {formatGrade(year1.average)}
              <span className="ml-1 text-xl text-sand">/ 20</span>
            </p>
          </div>
        </div>
      </div>

      {/* 2CP */}
      <div className="mt-9 border-t border-line pt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-[15px] font-medium text-cream">
            {year2.label} <span className="font-mono text-[12.5px] font-normal text-sand tabular-nums">· {year2.period}</span>
          </p>
          <p className="label-mono flex items-center gap-2 text-[10px] text-gold">
            <Diamond className="size-[7px] motion-safe:animate-beacon" />
            {year2.status}
          </p>
        </div>
        <MonoLabel className="mt-5 text-[10px]">Responsabilités associatives</MonoLabel>
        <ul className="mt-2">
          {leadership.map((role) => (
            <li key={role.id} className="border-b border-line-soft last:border-b-0">
              <a
                href={`#role-${role.id}`}
                className="group flex items-center justify-between gap-4 py-3 focus-ring"
              >
                <span className="min-w-0 text-[14px] leading-snug">
                  <span className="text-cream transition-colors group-hover:text-gold">{role.role}</span>
                  <span className="text-sand"> — {role.organization}</span>
                </span>
                <span className="text-sand/60 transition-colors group-hover:text-gold">
                  <ArrowLong className="w-6" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-8">
        <MonoLabel className="text-[10px]">Piliers étudiés</MonoLabel>
        <p className="mt-3 text-[14px] leading-relaxed text-sand">
          {academicPillars.map((pillar, i) => (
            <span key={pillar}>
              {pillar}
              {i < academicPillars.length - 1 && (
                <>
                  <span aria-hidden className="text-gold">
                    {"\u00a0·"}
                  </span>{" "}
                </>
              )}
            </span>
          ))}
        </p>
      </div>
    </Frame>
  );
}

function RoadmapEntry({ item, index }: { item: (typeof roadmap)[number]; index: number }) {
  return (
    <Frame interactive className="bg-panel/40 p-6">
      <div className="flex items-start gap-4">
        <OrgIcon org={item.org} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <h4 className="font-display text-[1.3rem] leading-snug font-normal text-cream">{item.title}</h4>
            <span aria-hidden className="label-mono shrink-0 text-[10px] text-bronze">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <p className="mt-1.5 text-[14px] leading-relaxed text-pretty text-sand">{item.description}</p>
        </div>
      </div>

      <div className="mt-6">
        <p className="sr-only">Statut : en préparation (étape 1 sur 3).</p>
        <div aria-hidden className="grid grid-cols-3">
          {statusStages.map((stage, i) => (
            <span key={stage} className="relative flex flex-col items-start gap-2.5">
              {i < statusStages.length - 1 && <span className="absolute top-[4px] right-[5px] left-[15px] h-px bg-line" />}
              {i === 0 ? (
                <Diamond variant="hollow" tone="gold" className="size-[9px] motion-safe:animate-beacon" />
              ) : (
                <span className="flex size-[9px] items-center justify-center">
                  <CalibrationDot className="text-sand/50" />
                </span>
              )}
              <span className={cn("label-mono text-[9.5px]", i === 0 ? "text-cream" : "text-sand/70")}>{stage}</span>
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function RoadmapSection() {
  return (
    <section
      id="parcours"
      aria-labelledby="parcours-title"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <SectionHeader
          index="05"
          eyebrow="Parcours Académique & Roadmap"
          title={<span id="parcours-title">Parcours académique & prochaines étapes</span>}
          description="Un socle scientifique d'école d'ingénieurs validé avec excellence, prolongé par une feuille de route de certifications ciblées."
        />
      </Reveal>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <AcademicPanel />
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <div className="flex h-full flex-col">
            <div className="mb-6 flex items-center gap-4">
              <h3 className="font-display text-[1.6rem] leading-none font-normal text-cream">Roadmap</h3>
              <span aria-hidden className="h-px flex-1 bg-line" />
              <p className="label-mono flex items-center gap-2 text-[10px] text-sand">
                <Diamond variant="hollow" className="size-[7px]" />
                En préparation
              </p>
            </div>
            <ul className="flex flex-1 flex-col gap-6">
              {roadmap.map((item, i) => (
                <li key={item.id}>
                  <RoadmapEntry item={item} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
