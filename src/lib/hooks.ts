"use client";

import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";

/* ------------------------------------------------------------------ */
/* Platform detection (⌘K vs Ctrl K) — hydration-safe                  */
/* ------------------------------------------------------------------ */

const noopSubscribe = () => () => {};

function detectApple(): boolean {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = nav.userAgentData?.platform ?? nav.platform ?? nav.userAgent;
  return /mac|iphone|ipad|ipod/i.test(platform);
}

/** True on Apple platforms. The server snapshot assumes macOS. */
export function useIsApple(): boolean {
  return useSyncExternalStore(noopSubscribe, detectApple, () => true);
}

/** "⌘K" on Apple platforms, "Ctrl K" elsewhere. */
export function useShortcutLabel(): string {
  return useIsApple() ? "⌘K" : "Ctrl K";
}

/* ------------------------------------------------------------------ */
/* Active section tracking                                             */
/* ------------------------------------------------------------------ */

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  window.addEventListener("resize", callback);
  return () => {
    window.removeEventListener("scroll", callback);
    window.removeEventListener("resize", callback);
  };
}

/**
 * Returns the id of the section currently crossing the upper 40 % of the
 * viewport. `ids` must be a stable (module-level) array.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  return useSyncExternalStore(
    subscribeToScroll,
    () => {
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
        return ids[ids.length - 1] ?? null;
      }
      const threshold = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) current = id;
      }
      return current;
    },
    () => null,
  );
}

/* ------------------------------------------------------------------ */
/* Scroll lock (ref-counted so stacked dialogs behave)                 */
/* ------------------------------------------------------------------ */

let lockCount = 0;

export function useScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;
    lockCount += 1;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      lockCount -= 1;
      if (lockCount === 0) root.style.overflow = "";
    };
  }, [active]);
}

/* ------------------------------------------------------------------ */
/* Dialog focus management                                             */
/* ------------------------------------------------------------------ */

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Moves focus into the dialog when it opens, keeps Tab inside it and
 * restores focus to the previously focused element when it closes.
 */
export function useDialogFocus(
  open: boolean,
  containerRef: RefObject<HTMLElement | null>,
  initialFocusRef?: RefObject<HTMLElement | null>,
): void {
  const previous = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previous.current = document.activeElement as HTMLElement | null;

    const frame = requestAnimationFrame(() => {
      (initialFocusRef?.current ?? containerRef.current)?.focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !containerRef.current) return;
      const nodes = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((node) => node.offsetParent !== null);
      if (nodes.length === 0) {
        event.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const activeEl = document.activeElement;
      if (event.shiftKey && (activeEl === first || !containerRef.current.contains(activeEl))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeEl === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      const target = previous.current;
      if (target && target.isConnected && typeof target.focus === "function") {
        target.focus({ preventScroll: true });
      }
    };
  }, [open, containerRef, initialFocusRef]);
}
