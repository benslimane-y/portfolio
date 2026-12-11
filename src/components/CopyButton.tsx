"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/cn";

interface CopyButtonProps {
  value: string;
  /** Visible label. Omit for an icon-only button. */
  label?: string;
  copiedLabel?: string;
  /** Accessible name, required for icon-only buttons. */
  ariaLabel?: string;
  className?: string;
  size?: "sm" | "md";
}

export function CopyButton({
  value,
  label,
  copiedLabel = "Copié",
  ariaLabel,
  className,
  size = "md",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const handleClick = async () => {
    const ok = await copyToClipboard(value);
    if (!ok) return;
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  const iconOnly = !label;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel ?? label}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-lg border font-medium transition-[color,background-color,border-color] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
        copied
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-line bg-white text-fg-muted shadow-[0_1px_2px_rgb(15_23_42/0.05)] hover:border-line-strong hover:bg-slate-50 hover:text-fg",
        iconOnly
          ? size === "sm"
            ? "size-7"
            : "size-8"
          : size === "sm"
            ? "h-7 px-2.5 text-xs"
            : "h-9 px-3.5 text-[13px]",
        className,
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? "copied" : "idle"}
          initial={{ opacity: 0, y: 6, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-1.5"
        >
          {copied ? (
            <>
              {!iconOnly && <span>{copiedLabel}</span>}
              <Check className="size-3.5" strokeWidth={2.5} aria-hidden />
            </>
          ) : (
            <>
              <Copy className="size-3.5" strokeWidth={2} aria-hidden />
              {!iconOnly && <span>{label}</span>}
            </>
          )}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copié dans le presse-papiers" : ""}
      </span>
    </button>
  );
}
