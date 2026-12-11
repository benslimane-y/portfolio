import type { ReactNode } from "react";
import type { OrgId } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { tones, type Tone } from "@/lib/tones";

type Size = "sm" | "md" | "lg";

const frameSize: Record<Size, string> = {
  sm: "size-8 rounded-[9px]",
  md: "size-10 rounded-[11px]",
  lg: "size-12 rounded-[13px]",
};

const glyphSize: Record<Size, string> = {
  sm: "size-[18px]",
  md: "size-[22px]",
  lg: "size-[26px]",
};

const orgName: Record<OrgId, string> = {
  microsoft: "Microsoft",
  huawei: "Huawei ICT Academy",
  anthropic: "Anthropic",
  "microsoft-linkedin": "Microsoft & LinkedIn",
  unesco: "UNESCO",
  unodc: "UNODC",
  "open-moocs": "OPEN MOOCs",
  lvmh: "LVMH",
  google: "Google",
  "goldman-sachs": "Goldman Sachs",
  estin: "ESTIN",
  ef: "EF SET",
  sap: "SAP",
  origo: "Club Scientifique Origo",
  "aws-sbg": "AWS Student Builder Group",
};

/** Domain colour of each issuer's emblem. */
export const orgTone: Record<OrgId, Tone> = {
  microsoft: "sky",
  huawei: "sky",
  anthropic: "indigo",
  "microsoft-linkedin": "indigo",
  unesco: "indigo",
  unodc: "emerald",
  "open-moocs": "emerald",
  lvmh: "amber",
  google: "amber",
  "goldman-sachs": "navy",
  estin: "indigo",
  ef: "emerald",
  sap: "indigo",
  origo: "indigo",
  "aws-sbg": "orange",
};

/** Monogram rendered inside the 24×24 viewBox. */
function Monogram({ text, size = 11 }: { text: string; size?: number }) {
  return (
    <text
      x="12"
      y="12"
      dy="0.35em"
      textAnchor="middle"
      fill="currentColor"
      fontFamily="var(--font-mono), ui-monospace, monospace"
      fontSize={size}
      fontWeight={600}
      letterSpacing="-0.02em"
    >
      {text}
    </text>
  );
}

const glyphs: Record<OrgId, ReactNode> = {
  // Four quiet squares — the only geometric reference to the issuer.
  microsoft: (
    <g>
      <rect x="4" y="4" width="7.2" height="7.2" rx="0.6" fill="currentColor" opacity="0.92" />
      <rect x="12.8" y="4" width="7.2" height="7.2" rx="0.6" fill="currentColor" opacity="0.62" />
      <rect x="4" y="12.8" width="7.2" height="7.2" rx="0.6" fill="currentColor" opacity="0.62" />
      <rect x="12.8" y="12.8" width="7.2" height="7.2" rx="0.6" fill="currentColor" opacity="0.34" />
    </g>
  ),
  // Microsoft squares paired with a lowercase "in" for the LinkedIn Learning path.
  "microsoft-linkedin": (
    <g>
      <rect x="3" y="7.5" width="4.1" height="4.1" rx="0.4" fill="currentColor" opacity="0.9" />
      <rect x="7.9" y="7.5" width="4.1" height="4.1" rx="0.4" fill="currentColor" opacity="0.6" />
      <rect x="3" y="12.4" width="4.1" height="4.1" rx="0.4" fill="currentColor" opacity="0.6" />
      <rect x="7.9" y="12.4" width="4.1" height="4.1" rx="0.4" fill="currentColor" opacity="0.35" />
      <text
        x="17.6"
        y="12"
        dy="0.35em"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-mono), ui-monospace, monospace"
        fontSize={9.5}
        fontWeight={600}
      >
        in
      </text>
    </g>
  ),
  huawei: <Monogram text="HW" />,
  anthropic: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M5.5 19 11 5h2l5.5 14" />
      <path d="M8.4 13.6h7.2" />
    </g>
  ),
  // Classical pediment — a generic emblem for an intergovernmental institution.
  unesco: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 9.2 12 4.5l8 4.7Z" />
      <path d="M6.5 11.5v5.5M10.2 11.5v5.5M13.8 11.5v5.5M17.5 11.5v5.5" />
      <path d="M4 19.5h16" />
    </g>
  ),
  // Meridian globe.
  unodc: (
    <g fill="none" stroke="currentColor" strokeWidth="1.25">
      <circle cx="12" cy="12" r="7.5" />
      <ellipse cx="12" cy="12" rx="3.3" ry="7.5" />
      <path d="M4.5 12h15M5.6 8.2h12.8M5.6 15.8h12.8" opacity="0.7" />
    </g>
  ),
  "open-moocs": (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M4.5 6.5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H10l-3.5 3v-3h-2a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z" />
      <path d="M19.5 9.5v5.5a2 2 0 0 1-2 2" opacity="0.55" />
    </g>
  ),
  // Faceted gem.
  lvmh: (
    <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
      <path d="M7.5 5.5h9l3.5 4.5L12 19.5 4 10Z" />
      <path d="M4 10h16M9.5 10 12 19.5 14.5 10M7.5 5.5 9.5 10l2.5-4.5 2.5 4.5 2-4.5" opacity="0.65" />
    </g>
  ),
  google: <Monogram text="G" size={14} />,
  "goldman-sachs": <Monogram text="GS" />,
  estin: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M12 5 3.5 9.2 12 13.4l8.5-4.2Z" />
      <path d="M7 11v4.2c0 1.4 2.2 2.8 5 2.8s5-1.4 5-2.8V11" />
      <path d="M20.5 9.2v5" />
    </g>
  ),
  ef: <Monogram text="EF" />,
  sap: <Monogram text="SAP" size={9} />,
  // Orbit around an origin point.
  origo: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="12" cy="12" r="7.5" />
      <ellipse cx="12" cy="12" rx="7.5" ry="3" transform="rotate(-30 12 12)" opacity="0.6" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
    </g>
  ),
  // Stacked building blocks.
  "aws-sbg": (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M12 3.8 18.5 7.4 12 11 5.5 7.4Z" />
      <path d="M5.5 7.4v4.8L12 15.8l6.5-3.6V7.4" opacity="0.75" />
      <path d="M5.5 12.2v4.4L12 20.2l6.5-3.6v-4.4" opacity="0.5" />
      <path d="M12 11v9.2" opacity="0.5" />
    </g>
  ),
};

interface OrgIconProps {
  org: OrgId;
  size?: Size;
  className?: string;
  /** Set when the icon carries meaning on its own (no adjacent label). */
  labelled?: boolean;
  /** Overrides the default domain colour of the issuer. */
  tone?: Tone;
}

/** Minimal local SVG emblem for each issuing organisation. */
export function OrgIcon({ org, size = "md", className, labelled = false, tone }: OrgIconProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center border shadow-[0_1px_2px_rgb(15_23_42/0.05)]",
        tones[tone ?? orgTone[org]].frame,
        frameSize[size],
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className={glyphSize[size]}
        role={labelled ? "img" : undefined}
        aria-label={labelled ? orgName[org] : undefined}
        aria-hidden={labelled ? undefined : true}
      >
        {glyphs[org]}
      </svg>
    </span>
  );
}
