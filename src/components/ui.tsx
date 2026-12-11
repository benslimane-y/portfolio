import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { tones, type Tone } from "@/lib/tones";

/* ------------------------------------------------------------------ */
/* Small presentational primitives (server-safe)                       */
/* ------------------------------------------------------------------ */

export function Kbd({
  children,
  className,
  size = "md",
}: {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center justify-center rounded-[5px] border border-line border-b-line-strong bg-white font-mono leading-none font-medium text-fg-subtle tabular-nums shadow-[0_1px_0_rgb(15_23_42/0.04)]",
        size === "sm" ? "h-[18px] min-w-[18px] px-1 text-[10px]" : "h-5 min-w-5 px-1.5 text-[11px]",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

type DotTone = "verified" | "pending" | "accent" | "orange" | "indigo" | "sky";

const dotColor: Record<DotTone, string> = {
  verified: "bg-emerald-500",
  pending: "bg-amber-500",
  accent: "bg-blue-500",
  orange: "bg-orange-500",
  indigo: "bg-indigo-500",
  sky: "bg-sky-500",
};

/** Status dot with an optional soft ping halo. */
export function StatusDot({
  tone,
  pulse = false,
  className,
}: {
  tone: DotTone;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span aria-hidden className={cn("relative inline-flex size-1.5 shrink-0", className)}>
      {pulse && (
        <span
          className={cn(
            "absolute inset-0 rounded-full motion-safe:animate-soft-ping",
            dotColor[tone],
          )}
        />
      )}
      <span className={cn("relative inline-flex size-1.5 rounded-full", dotColor[tone])} />
    </span>
  );
}

export function Tag({
  children,
  tone,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] leading-5",
        tone ? tones[tone].badge : "border-line bg-slate-50 text-fg-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  aside,
  tone,
}: {
  tone?: Tone;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <p className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-fg-subtle uppercase">
          <span className={cn("font-semibold tabular-nums", tone ? tones[tone].text : "text-fg-muted")}>{index}</span>
          <span aria-hidden className={cn("h-px w-6", tone ? tones[tone].solid : "bg-line-strong")} />
          {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-balance text-fg sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-[15px] leading-relaxed text-pretty text-fg-muted">{description}</p>
        )}
      </div>
      {aside}
    </div>
  );
}

/** LinkedIn glyph drawn locally (brand icons are not shipped by lucide). */
export function LinkedInGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9.75h3.96V21H3V9.75Zm6.46 0h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.64 4.74 6.07V21h-3.96v-5.04c0-1.2-.02-2.75-1.67-2.75-1.68 0-1.94 1.31-1.94 2.66V21H9.46V9.75Z" />
    </svg>
  );
}
