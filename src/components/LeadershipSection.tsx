import { leadership, type LeadershipRole } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { Diamond, Frame } from "@/components/EditorialFrame";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { MonoLabel, SectionHeader } from "@/components/ui";

/** Each role has its own night: dark British green or espresso brown. */
const atmospheres: Record<
  LeadershipRole["atmosphere"],
  { panel: string; marker: "gold" | "bronze"; numeral: string }
> = {
  british: { panel: "bg-british/75", marker: "gold", numeral: "text-gold" },
  espresso: { panel: "bg-espresso/85", marker: "bronze", numeral: "text-bronze" },
};

const numerals = ["I", "II", "III"];

function RolePanel({ item, index }: { item: LeadershipRole; index: number }) {
  const atmosphere = atmospheres[item.atmosphere];

  return (
    <Frame
      as="article"
      id={`role-${item.id}`}
      interactive
      aria-labelledby={`role-${item.id}-title`}
      className={cn("flex h-full flex-col p-7 sm:p-9", atmosphere.panel)}
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
        <div className="flex min-w-0 flex-1 basis-48 items-center gap-4">
          <OrgIcon org={item.org} size="lg" />
          <div className="min-w-0">
            <p className="text-[15px] leading-snug font-medium text-cream">{item.organization}</p>
            <MonoLabel className="mt-1 text-[10px]">{item.context}</MonoLabel>
          </div>
        </div>
        <p className="label-mono flex shrink-0 items-center gap-2 text-[10px] text-gold">
          <Diamond className="size-[7px]" />
          {item.status}
        </p>
      </div>

      <div className="mt-8 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <MonoLabel className="text-[10px]">Rôle</MonoLabel>
          <h3
            id={`role-${item.id}-title`}
            className="font-display mt-2 text-[1.9rem] leading-[1.1] font-normal text-balance text-cream sm:text-[2.2rem]"
          >
            {item.role}
          </h3>
          <p className="mt-3 font-mono text-[12px] tracking-[0.06em] text-sand tabular-nums">
            {item.period} <span className="text-sand/75">· {item.status}</span>
          </p>
        </div>
        <span aria-hidden className={cn("font-display text-5xl leading-none italic", atmosphere.numeral)}>
          {numerals[index]}
        </span>
      </div>

      <MonoLabel className="mt-8 text-[10px]">Missions</MonoLabel>
      <ul className="mt-3 space-y-3">
        {item.missions.map((mission) => (
          <li key={mission} className="flex gap-3.5 text-[15px] leading-relaxed text-pretty text-sand">
            <Diamond variant="hollow" tone={atmosphere.marker} className="mt-[0.55em] size-[7px]" />
            <span>{mission}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <p className="label-mono border-t border-line pt-5 text-[10px] leading-relaxed text-sand/80">
          <span className="sr-only">Mots-clés : </span>
          {item.tags.map((tag, i) => (
            <span key={tag}>
              {tag}
              {i < item.tags.length - 1 && (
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

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-title"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <SectionHeader
          index="02"
          eyebrow="Leadership & Engagement"
          title={<span id="leadership-title">Leadership & engagement associatif</span>}
          description="En parallèle du cycle préparatoire, je m'investis dans deux communautés étudiantes tech : la gouvernance du club scientifique de l'ESTIN et les partenariats d'un groupe étudiant dédié au cloud AWS."
        />
      </Reveal>

      <ul className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2">
        {leadership.map((item, i) => (
          <li key={item.id}>
            <Reveal delay={i * 0.08} className="h-full">
              <RolePanel item={item} index={i} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
