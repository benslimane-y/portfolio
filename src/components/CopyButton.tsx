"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy } from "lucide-react";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/cn";
import { Diamond } from "@/components/EditorialFrame";

interface CopyButtonProps {
  value: string;
  /** Visible label. */
  label?: string;
  copiedLabel?: string;
  /** Accessible name. */
  ariaLabel?: string;
  className?: string;
  /**
   * "button": formal secondary button. "inline": small monospace action,
   * for codes listed in tables.
   */
  variant?: "button" | "inline";
}

export function CopyButton({
  value,
  label = "Copier",
  copiedLabel = "Copié",
  ariaLabel,
  className,
  variant = "button",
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

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel ?? label}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[2px] transition-colors duration-300 focus-ring",
        variant === "button"
          ? "h-11 gap-2.5 border px-4 text-[14px] font-medium"
          : "label-mono h-7 gap-2 border px-2.5 text-[10px]",
        copied
          ? "border-gold/60 bg-night/60 text-cream"
          : variant === "button"
            ? "border-sand/35 text-cream hover:border-gold hover:bg-night/60"
            : "border-line text-sand hover:border-gold hover:text-cream",
        className,
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? "copied" : "idle"}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2"
        >
          {copied ? (
            <>
              <span>{copiedLabel}</span>
              <Diamond className="size-[7px]" />
            </>
          ) : (
            <>
              <Copy className={variant === "button" ? "size-3.5" : "size-3"} strokeWidth={1.25} aria-hidden />
              <span>{label}</span>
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
