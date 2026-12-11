"use client";

import { useCallback, useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Adds the hover surface shift (#0C0C0F → #121217). */
  interactive?: boolean;
}

/**
 * Card surface with a cursor-following halo. The pointer position is written
 * straight to CSS custom properties (no React re-render) and the glow layers
 * only animate `opacity`, keeping the effect on the compositor.
 */
export function SpotlightCard({
  children,
  className,
  interactive = true,
  onPointerMove,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(event);
      if (event.pointerType !== "mouse") return;
      const node = ref.current;
      if (!node) return;
      const { clientX, clientY } = event;
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--spot-x", `${clientX - rect.left}px`);
        node.style.setProperty("--spot-y", `${clientY - rect.top}px`);
        frame.current = null;
      });
    },
    [onPointerMove],
  );

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={cn(
        "spotlight surface group/card relative isolate rounded-2xl transition-colors duration-300",
        interactive && "hover:bg-surface-hover/80",
        className,
      )}
      {...rest}
    >
      <div aria-hidden className="spotlight-glow -z-10" />
      <div aria-hidden className="spotlight-border" />
      {children}
    </div>
  );
}
