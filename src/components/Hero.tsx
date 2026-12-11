import { ArrowDown, Award, GraduationCap, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { featuredCerts, kpis, profile, type Kpi } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { tones } from "@/lib/tones";
import { OrgIcon } from "@/components/OrgIcon";
import { PaletteTrigger } from "@/components/PaletteTrigger";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { StatusDot } from "@/components/ui";

const kpiIcons: Record<Kpi["tone"], LucideIcon> = {
  indigo: GraduationCap,
  sky: ShieldCheck,
  emerald: Award,
  orange: Users,
};

/** Soft Stripe-like pastel light behind the hero. */
function HeroAura() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[820px] w-screen -translate-x-1/2 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
    >
      <div className="absolute top-[-120px] left-[14%] h-[420px] w-[520px] rounded-full bg-[#38BDF8] opacity-[0.16] blur-[110px]" />
      <div className="absolute top-[-40px] right-[10%] h-[440px] w-[560px] rounded-full bg-[#818CF8] opacity-[0.18] blur-[120px]" />
      <div className="absolute top-[260px] left-[38%] h-[300px] w-[420px] rounded-full bg-[#34D399] opacity-[0.1] blur-[110px]" />
    </div>
  );
}

/** Two stacked credential chips — decorative summary shown on large screens. */
function CredentialStack() {
  const [latest, previous] = [...featuredCerts].sort((a, b) => b.issuedISO.localeCompare(a.issuedISO));
  const chips = [previous, latest];

  return (
    <a
      href="#microsoft"
      aria-label="Voir la double certification Microsoft Fabric"
      className="group relative block h-[292px] w-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
    >
      {chips.map((cert, i) => (
        <div
          key={cert.id}
          className={
            i === 0
              ? "absolute top-0 right-0 w-[88%] rotate-[1.5deg] opacity-80 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1"
              : "absolute bottom-0 left-0 w-[92%] -rotate-[1deg] transition-transform duration-500 ease-out-expo group-hover:-translate-x-1 group-hover:translate-y-0.5"
          }
        >
          <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-[0_2px_6px_rgb(15_23_42/0.04),0_20px_40px_-16px_rgb(15_23_42/0.18)]">
            <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0284C7] to-[#0D9488]" />
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <OrgIcon org="microsoft" size="sm" />
                <span className="font-mono text-sm font-semibold text-fg tabular-nums">{cert.exam}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-emerald-700 uppercase">
                <StatusDot tone="verified" />
                Vérifié
              </span>
            </div>
            <p className="mt-4 text-[15px] font-semibold tracking-[-0.01em] text-fg">{cert.role}</p>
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
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate mx-auto max-w-5xl px-5 pt-32 pb-16 sm:px-6 sm:pt-40"
    >
      <HeroAura />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-white/80 py-1 pr-3.5 pl-3 text-xs font-medium text-fg-muted shadow-card backdrop-blur">
              <StatusDot tone="verified" pulse />
              <span className="truncate">{profile.badge}</span>
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 id="hero-title" className="mt-7 text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-6xl">
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="text-gradient mt-3 pb-1 text-2xl font-semibold tracking-[-0.03em] text-balance sm:text-[2rem] sm:leading-tight">
              {profile.headline}
            </p>
            <ul aria-label="Profil" className="mt-5 flex flex-wrap gap-2">
              {profile.highlights.map((item) => (
                <li
                  key={item.label}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12.5px] leading-snug font-medium",
                    tones[item.tone].badge,
                  )}
                >
                  <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", tones[item.tone].solid)} />
                  {item.label}
                </li>
              ))}
            </ul>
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
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-button transition-colors outline-none hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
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
          const Icon = kpiIcons[kpi.tone];
          const tone = tones[kpi.tone];
          return (
            <li key={kpi.label}>
              <Reveal delay={0.3 + i * 0.06} className="h-full">
                <SpotlightCard tone={kpi.tone} className="flex h-full flex-col overflow-hidden p-4 sm:p-5">
                  <div aria-hidden className={cn("absolute inset-x-0 top-0 h-[3px] opacity-80", tone.solid)} />
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[26px] leading-none font-semibold tracking-[-0.04em] text-fg tabular-nums sm:text-[30px]">
                      {kpi.value}
                      {kpi.suffix && (
                        <span className="ml-0.5 text-[13px] font-medium tracking-normal text-fg-subtle sm:text-sm">
                          {kpi.suffix}
                        </span>
                      )}
                    </span>
                    <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-lg border", tone.frame)}>
                      <Icon className="size-3.5" strokeWidth={2} aria-hidden />
                    </span>
                  </div>
                  <p className="mt-4 text-[13px] leading-snug font-semibold text-fg sm:text-sm">{kpi.label}</p>
                  <p className="mt-1 text-xs leading-snug text-fg-subtle">{kpi.detail.replace(/-/g, "‑")}</p>
                </SpotlightCard>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
