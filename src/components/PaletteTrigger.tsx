"use client";

import { Search } from "lucide-react";
import { useUI } from "@/components/UIProvider";
import { ShortcutKbd } from "@/components/ShortcutHint";

/** Secondary hero action that opens the command palette. */
export function PaletteTrigger() {
  const { openPalette } = useUI();
  return (
    <button
      type="button"
      onClick={openPalette}
      aria-haspopup="dialog"
      className="group inline-flex h-11 items-center justify-center gap-2.5 rounded-xl border border-line bg-white px-4 text-sm font-medium text-fg-muted shadow-card transition-colors outline-none hover:border-line-strong hover:text-fg focus-visible:ring-2 focus-visible:ring-accent/50"
    >
      <Search className="size-4 text-fg-subtle transition-colors group-hover:text-fg-muted" aria-hidden />
      Recherche rapide
      <span className="hidden sm:inline-flex">
        <ShortcutKbd />
      </span>
    </button>
  );
}
