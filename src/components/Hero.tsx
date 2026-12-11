import { ArrowDown, GraduationCap, Layers, LayoutGrid, ShieldCheck, type LucideIcon } from "lucide-react";
import { featuredCerts, kpis, profile } from "@/data/portfolio";
import { OrgIcon } from "@/components/OrgIcon";
import { PaletteTrigger } from "@/components/PaletteTrigger";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { StatusDot } from "@/components/ui";

const kpiIcons: LucideIcon[] = [ShieldCheck, Layers, LayoutGrid, GraduationCap];

/** Two stacked credential chips — decorative summary shown on large screens. */
function CredentialStack() {
  const [latest, previous] = [...featuredCerts].sort((a, b) => b.issuedISO.localeCompare(a.issuedISO));
  const chips = [previous, latest];

  return (
    <a
      href="#microsoft"
      aria-label="Voir la double certification Microsoft Fabric"
      className="group relative block h-[292px] w-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
    >
      {chips.map((cert, i) => (
        <div
          key={cert.id}
          className={
            i === 0
              ? "absolute top-0 right-0 w-[88%] rotate-[1.5deg] opacity-60 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1"
              : "absolute bottom-0 left-0 w-[92%] -rotate-[1deg] transition-transform duration-500 ease-out-expo group-hover:-translate-x-1 group-hover:translate-y-0.5"
          }
        >
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-float">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <OrgIcon org="microsoft" size="sm" />
                <span className="font-mono text-sm font-medium text-fg tabular-nums">{cert.exam}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-verified/20 bg-verified/[0.08] px-2 py-0.5 font-mono text-[10px] tracking-wider text-emerald-300 uppercase">
                <StatusDot tone="verified" />
                Vérifié
              </span>
            </div>
            <p className="mt-4 text-[15px] font-medium tracking-[-0.01em] text-fg">{cert.role}</p>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] text-fg-subtle tabular-nums">
              <span>ID {cert.credentialId}</span>
              <span>{cert.issuedOn}</span>
            </div>
          </div>
        </div>
      ))}
    </a>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative mx-auto max-w-5xl px-5 pt-32 pb-20 sm:px-6 sm:pt-40">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1 pr-3.5 pl-3 text-xs font-medium text-fg-muted shadow-hairline">
              <StatusDot tone="verified" pulse />
              <span className="truncate">{profile.badge}</span>
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h1
              id="hero-title"
              className="mt-7 text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-6xl"
            >
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="text-gradient mt-3 text-2xl font-medium tracking-[-0.03em] text-balance sm:text-[2rem] sm:leading-tight">
              {profile.headline}
            </p>
            <p className="mt-5 font-mono text-[12px] leading-relaxed text-fg-subtle sm:text-[13px]">
              {profile.subtitle.split(" · ").map((part, i) => (
                <span key={part}>
                  {i > 0 && <span className="hidden sm:inline"> · </span>}
                  <span className="block sm:inline sm:whitespace-nowrap">{part}</span>
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-pretty text-fg-muted sm:text-base">
              {profile.bio}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#certifications"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-fg px-5 text-sm font-semibold text-bg shadow-[inset_0_-1px_0_0_rgb(0_0_0/0.12),0_8px_24px_-8px_rgb(255_255_255/0.25)] transition-colors outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                Explorer les certifications
                <ArrowDown
                  className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5"
                  strokeWidth={2.25}
                  aria-hidden
                />
              </a>
              <PaletteTrigger />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3} className="hidden lg:col-span-5 lg:block">
          <CredentialStack />
        </Reveal>
      </div>

      <ul aria-label="Chiffres clés" className="mt-20 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((kpi, i) => {
          const Icon = kpiIcons[i] ?? Layers;
          return (
            <li key={kpi.label}>
              <Reveal delay={0.3 + i * 0.06} className="h-full">
                <SpotlightCard className="flex h-full flex-col p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[28px] leading-none font-medium tracking-[-0.04em] text-fg tabular-nums sm:text-[32px]">
                      {kpi.value}
                    </span>
                    <Icon className="size-4 text-fg-subtle" strokeWidth={1.75} aria-hidden />
                  </div>
                  <p className="mt-4 text-[13px] leading-snug font-medium text-fg sm:text-sm">{kpi.label}</p>
                  <p className="mt-1 text-xs leading-snug text-fg-subtle">{kpi.detail.replace(/-/g, "\u2011")}</p>
                </SpotlightCard>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
