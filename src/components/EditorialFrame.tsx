import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* Editorial graphic kit: frames, corner marks, markers, arrows,       */
/* buttons. Every element is a fine 1px line or a small solid shape.   */
/* ------------------------------------------------------------------ */

type MarkVariant = "cross" | "bracket";

const corners = ["top-left", "top-right", "bottom-right", "bottom-left"] as const;
type Corner = (typeof corners)[number];

/** Cross marks sit centred on the frame's corners. */
const crossPosition: Record<Corner, string> = {
  "top-left": "-top-[5px] -left-[5px]",
  "top-right": "-top-[5px] -right-[5px]",
  "bottom-right": "-right-[5px] -bottom-[5px]",
  "bottom-left": "-bottom-[5px] -left-[5px]",
};

/** Brackets overlap the frame's own 1px border. */
const bracketPosition: Record<Corner, string> = {
  "top-left": "-top-px -left-px",
  "top-right": "-top-px -right-px",
  "bottom-right": "-right-px -bottom-px",
  "bottom-left": "-bottom-px -left-px",
};

const bracketPath: Record<Corner, string> = {
  "top-left": "M0.5 8V0.5H8",
  "top-right": "M0 0.5h7.5V8",
  "bottom-right": "M7.5 0v7.5H0",
  "bottom-left": "M0.5 0v7.5H8",
};

/**
 * Four discreet corner marks (crosses or 8px set squares) in pale sand.
 * Inside a `group/frame` element they light up in amber on hover.
 */
export function CornerMarks({
  variant = "cross",
  lit = false,
  className,
}: {
  variant?: MarkVariant;
  /** Keeps the marks amber (active state). */
  lit?: boolean;
  className?: string;
}) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 z-[1]", className)}>
      {corners.map((corner) => (
        <svg
          key={corner}
          viewBox={variant === "cross" ? "0 0 9 9" : "0 0 8 8"}
          className={cn(
            "absolute transition-colors duration-500",
            variant === "cross" ? "size-[9px]" : "size-2",
            variant === "cross" ? crossPosition[corner] : bracketPosition[corner],
            lit ? "text-gold" : "text-sand/45 group-hover/frame:text-gold",
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d={variant === "cross" ? "M4.5 0v9M0 4.5h9" : bracketPath[corner]} />
        </svg>
      ))}
    </span>
  );
}

interface FrameProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  marks?: MarkVariant | "none";
  /** Adds an inner hairline, 5px inside the outer one. */
  double?: boolean;
  /** Border turns amber on hover. */
  interactive?: boolean;
  children?: ReactNode;
}

/** Rectangular frame drawn with 1px rules and corner marks. */
export function Frame({
  as: Tag = "div",
  marks = "cross",
  double = false,
  interactive = false,
  className,
  children,
  ...rest
}: FrameProps) {
  return (
    <Tag
      className={cn(
        "group/frame relative border border-line",
        interactive && "transition-colors duration-500 hover:border-line-gold",
        className,
      )}
      {...rest}
    >
      {double && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-[5px] border border-line-soft",
            interactive && "transition-colors duration-500 group-hover/frame:border-line-bronze",
          )}
        />
      )}
      {marks !== "none" && <CornerMarks variant={marks} />}
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Markers                                                             */
/* ------------------------------------------------------------------ */

type MarkerTone = "gold" | "bronze" | "sand" | "cream";

const markerTone: Record<MarkerTone, string> = {
  gold: "text-gold",
  bronze: "text-bronze",
  sand: "text-sand",
  cream: "text-cream",
};

/**
 * ◆ solid diamond: active / verified. ◇ hollow diamond: in preparation.
 */
export function Diamond({
  variant = "solid",
  tone,
  className,
  label,
}: {
  variant?: "solid" | "hollow";
  tone?: MarkerTone;
  className?: string;
  /** Accessible meaning, when the marker is the only carrier of it. */
  label?: string;
}) {
  const resolved = tone ?? (variant === "solid" ? "gold" : "bronze");
  return (
    <svg
      viewBox="0 0 10 10"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("inline-block size-2 shrink-0", markerTone[resolved], className)}
    >
      <path
        d="M5 0.9 9.1 5 5 9.1 0.9 5Z"
        fill={variant === "solid" ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/** Calibration point: a tiny square dot. */
export function CalibrationDot({ className }: { className?: string }) {
  return <span aria-hidden className={cn("inline-block size-[3px] shrink-0 bg-current", className)} />;
}

/** Horizontal hairline ending with a small diamond or dot. */
export function Rule({
  end = "diamond",
  tone = "line",
  className,
}: {
  end?: "diamond" | "dot" | "none";
  tone?: "line" | "gold" | "bronze";
  className?: string;
}) {
  const lineColor = { line: "bg-line", gold: "bg-line-gold", bronze: "bg-line-bronze" }[tone];
  return (
    <span aria-hidden className={cn("flex items-center", className)}>
      <span className={cn("h-px flex-1", lineColor)} />
      {end === "diamond" && (
        <Diamond variant={tone === "gold" ? "solid" : "hollow"} tone={tone === "gold" ? "gold" : "bronze"} className="-ml-px size-[7px]" />
      )}
      {end === "dot" && <CalibrationDot className={tone === "gold" ? "text-gold" : "text-sand/60"} />}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Arrows — fine 1.25 strokes, elongated                               */
/* ------------------------------------------------------------------ */

const arrowStroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  vectorEffect: "non-scaling-stroke",
} as const;

/** ⟶ Long right arrow. Slides 4px inside a `group` on hover. */
export function ArrowLong({ className, slide = true }: { className?: string; slide?: boolean }) {
  return (
    <svg
      viewBox="0 0 30 10"
      aria-hidden
      className={cn(
        "h-2.5 w-[30px] shrink-0",
        slide && "transition-transform duration-500 ease-out-expo group-hover:translate-x-1",
        className,
      )}
    >
      <path d="M0 5h28.6M24.2 0.8 28.6 5l-4.4 4.2" {...arrowStroke} />
    </svg>
  );
}

/** ↗ Precise diagonal arrow for external links. */
export function ArrowDiagonal({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden
      className={cn(
        "size-3 shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-px group-hover:-translate-y-px",
        className,
      )}
    >
      <path d="M1.5 10.5 10.4 1.6M3.6 1.6h6.8v6.8" {...arrowStroke} />
    </svg>
  );
}

/** ↓ Long downward arrow. */
export function ArrowDownLong({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 10 22"
      aria-hidden
      className={cn(
        "h-[18px] w-2 shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5",
        className,
      )}
    >
      <path d="M5 0v20.6M0.8 16.4 5 20.6l4.2-4.2" {...arrowStroke} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Formal buttons                                                      */
/* ------------------------------------------------------------------ */

export type ButtonVariant = "primary" | "secondary";

/** Class list for a formal button, usable on <a> and <button>. */
export function buttonClass(variant: ButtonVariant, size: "sm" | "md" = "md"): string {
  return cn(
    "group inline-flex shrink-0 items-center justify-center gap-3 rounded-[2px] font-medium whitespace-nowrap transition-colors duration-300 focus-ring",
    size === "md" ? "h-11 px-5 text-[14px]" : "h-9 px-3.5 text-[13px]",
    variant === "primary"
      ? "bg-gold text-ink hover:bg-cream"
      : "border border-sand/35 text-cream hover:border-gold hover:bg-night/60",
  );
}
