import { CalendarRange } from "lucide-react";
import { leadership, type LeadershipRole } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { tones } from "@/lib/tones";
import { OrgIcon } from "@/components/OrgIcon";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SectionHeader, StatusDot, Tag } from "@/components/ui";

const bandGradient: Record<LeadershipRole["tone"], string> = {
  indigo: "from-indigo-500 to-violet-500",
  orange: "from-orange-500 to-amber-400",
};

const tint: Record<LeadershipRole["tone"], string> = {
  indigo: "from-indigo-50/80",
  orange: "from-orange-50/80",
};

function LeadershipCard({ item }: { item: LeadershipRole }) {
  const tone = tones[item.tone];

  return (
    <SpotlightCard
      id={`role-${item.id}`}
      tone={item.tone}
      className="flex h-full flex-col overflow-hidden p-6 sm:p-7"
    >
      <div aria-hidden className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", bandGradient[item.tone])} />
      <div aria-hidden className={cn("absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b to-transparent", tint[item.tone])} />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 basis-60 items-center gap-3.5">
          <OrgIcon org={item.org} size="lg" />
          <div className="min-w-0">
            <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.02em] text-fg">{item.organization}</h3>
            <p className="mt-0.5 text-[13px] text-fg-subtle">{item.context}</p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-700 uppercase">
          <StatusDot tone="verified" pulse />
          {item.status}
        </span>
      </div>

      <div className="mt-7">
        <p className="font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">Rôle</p>
        <p className={cn("mt-1.5 text-xl leading-snug font-semibold tracking-[-0.02em] text-balance", tone.text)}>
          {item.role}
        </p>
        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-fg-subtle tabular-nums">
          <CalendarRange className="size-3.5" strokeWidth={1.75} aria-hidden />
          {item.period} <span className="text-fg-muted">({item.status})</span>
        </p>
      </div>

      <p className="mt-5 text-[15px] leading-relaxed text-pretty text-fg-muted">{item.description}</p>

      <ul aria-label="Domaines" className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {item.tags.map((tag) => (
          <li key={tag}>
            <Tag tone={item.tone}>{tag}</Tag>
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-title"
      className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20"
    >
      <Reveal>
        <SectionHeader
          index="02"
          tone="orange"
          eyebrow="Leadership · Vie associative"
          title={<span id="leadership-title">Leadership & engagement associatif</span>}
          description="En parallèle du cycle préparatoire, je m'investis dans deux communautés étudiantes tech : la gouvernance du club scientifique de l'ESTIN et les partenariats d'un groupe étudiant dédié au cloud AWS."
        />
      </Reveal>

      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {leadership.map((item, i) => (
          <li key={item.id}>
            <Reveal delay={i * 0.08} className="h-full">
              <LeadershipCard item={item} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
