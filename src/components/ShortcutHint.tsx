"use client";

import { useShortcutLabel } from "@/lib/hooks";
import { Kbd } from "@/components/ui";

/** Renders "⌘K" or "Ctrl K" depending on the visitor's platform. */
export function ShortcutKbd({ className }: { className?: string }) {
  const label = useShortcutLabel();
  return <Kbd className={className}>{label}</Kbd>;
}

export function ShortcutText() {
  return <>{useShortcutLabel()}</>;
}
