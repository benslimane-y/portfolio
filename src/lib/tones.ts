/**
 * Domain colour system. Every string is a literal Tailwind class so the
 * compiler can see it.
 */
export type Tone = "sky" | "indigo" | "emerald" | "amber" | "navy" | "orange" | "slate";

export interface ToneClasses {
  /** Readable text in the tone (≥ 4.5:1 on white). */
  text: string;
  /** Soft badge: tinted background + text + border. */
  badge: string;
  /** Icon frame: tinted background + border + glyph colour. */
  frame: string;
  /** Solid dot / bar colour. */
  solid: string;
  /** Hover border tint for interactive elements. */
  hoverBorder: string;
  /** "R G B" triple used by the spotlight reflection. */
  spot: string;
}

export const tones: Record<Tone, ToneClasses> = {
  sky: {
    text: "text-sky-700",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    frame: "bg-sky-50 border-sky-200 text-sky-600",
    solid: "bg-sky-500",
    hoverBorder: "hover:border-sky-300",
    spot: "2 132 199",
  },
  indigo: {
    text: "text-indigo-700",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    frame: "bg-indigo-50 border-indigo-200 text-indigo-600",
    solid: "bg-indigo-500",
    hoverBorder: "hover:border-indigo-300",
    spot: "99 102 241",
  },
  emerald: {
    text: "text-emerald-700",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    frame: "bg-emerald-50 border-emerald-200 text-emerald-600",
    solid: "bg-emerald-500",
    hoverBorder: "hover:border-emerald-300",
    spot: "5 150 105",
  },
  amber: {
    text: "text-amber-700",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    frame: "bg-amber-50 border-amber-200 text-amber-600",
    solid: "bg-amber-500",
    hoverBorder: "hover:border-amber-300",
    spot: "217 119 6",
  },
  navy: {
    text: "text-blue-900",
    badge: "bg-blue-50 text-blue-900 border-blue-200",
    frame: "bg-blue-50 border-blue-200 text-blue-900",
    solid: "bg-blue-900",
    hoverBorder: "hover:border-blue-300",
    spot: "30 58 138",
  },
  orange: {
    text: "text-orange-700",
    badge: "bg-orange-50 text-orange-700 border-orange-200",
    frame: "bg-orange-50 border-orange-200 text-orange-600",
    solid: "bg-orange-500",
    hoverBorder: "hover:border-orange-300",
    spot: "234 88 12",
  },
  slate: {
    text: "text-slate-700",
    badge: "bg-slate-50 text-slate-700 border-slate-200",
    frame: "bg-slate-50 border-slate-200 text-slate-600",
    solid: "bg-slate-400",
    hoverBorder: "hover:border-slate-300",
    spot: "71 85 105",
  },
};

/** Colour of each certification domain. */
export const categoryTone = {
  "data-cloud": "sky",
  "ia-agents": "indigo",
  "cyber-langues": "emerald",
  business: "amber",
} as const satisfies Record<string, Tone>;
