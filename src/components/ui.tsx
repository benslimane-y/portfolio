import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Diamond } from "@/components/EditorialFrame";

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
        "inline-flex items-center justify-center rounded-[2px] border border-sand/30 font-mono leading-none text-sand tabular-nums",
        size === "sm" ? "h-[18px] min-w-[18px] px-1 text-[10px]" : "h-5 min-w-5 px-1.5 text-[11px] tracking-[0.06em]",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

/** Technical badge: verdigris tint, cream text. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] border border-verdigris bg-verdigris/30 px-2 py-0.5 font-mono text-[11px] leading-5 text-cream",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Small-caps monospace label. */
export function MonoLabel({
  children,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  as?: "p" | "span" | "dt" | "div";
}) {
  return <Tag className={cn("label-mono text-sand/75", className)}>{children}</Tag>;
}

/**
 * Editorial section header: index and eyebrow on a hairline that ends in
 * a diamond, then a display title with its standfirst on the right.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  aside,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="mb-12 sm:mb-16">
      <div className="label-mono flex items-center gap-4 text-sand/75">
        <span className="font-medium text-bronze">{index}</span>
        <span className="min-w-0">{eyebrow}</span>
        <span aria-hidden className="h-px min-w-6 flex-1 bg-line" />
        <Diamond variant="hollow" className="size-[7px]" />
      </div>
      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2 className="font-display text-[2.35rem] leading-[1.04] font-normal tracking-[-0.012em] text-balance text-cream sm:text-5xl lg:col-span-7">
          {title}
        </h2>
        {(description || aside) && (
          <div className="lg:col-span-5">
            {description && <p className="text-[15px] leading-relaxed text-pretty text-sand">{description}</p>}
            {aside}
          </div>
        )}
      </div>
    </header>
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
