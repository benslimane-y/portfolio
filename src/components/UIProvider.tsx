"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check } from "lucide-react";

interface UIContextValue {
  paletteOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
  togglePalette: () => void;
  activeCertId: string | null;
  openCert: (id: string) => void;
  closeCert: () => void;
  notify: (message: string) => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}

export function UIProvider({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeCertId, setActiveCertId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const togglePalette = useCallback(() => setPaletteOpen((open) => !open), []);
  const openCert = useCallback((id: string) => setActiveCertId(id), []);
  const closeCert = useCallback(() => setActiveCertId(null), []);

  const notify = useCallback((message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  // Global ⌘K / Ctrl+K shortcut.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setActiveCertId(null);
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = useMemo<UIContextValue>(
    () => ({
      paletteOpen,
      openPalette,
      closePalette,
      togglePalette,
      activeCertId,
      openCert,
      closeCert,
      notify,
    }),
    [paletteOpen, openPalette, closePalette, togglePalette, activeCertId, openCert, closeCert, notify],
  );

  return (
    <MotionConfig reducedMotion="user">
      <UIContext.Provider value={value}>
        {children}
        <div
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4"
        >
          <AnimatePresence>
            {toast && (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2 rounded-full border border-line bg-white/95 px-3.5 py-2 text-[13px] font-medium text-fg shadow-float backdrop-blur-xl"
              >
                <Check className="size-3.5 text-emerald-600" strokeWidth={2.5} aria-hidden />
                {toast.message}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </UIContext.Provider>
    </MotionConfig>
  );
}
