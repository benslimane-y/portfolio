"use client";

import { useUI } from "@/components/UIProvider";
import { ShortcutKbd } from "@/components/ShortcutHint";
import { buttonClass } from "@/components/EditorialFrame";

/** Secondary hero action that opens the command palette. */
export function PaletteTrigger() {
  const { openPalette } = useUI();
  return (
    <button type="button" onClick={openPalette} aria-haspopup="dialog" className={buttonClass("secondary")}>
      Index rapide
      <ShortcutKbd className="transition-colors duration-300 group-hover:border-gold/60 group-hover:text-cream" />
    </button>
  );
}
