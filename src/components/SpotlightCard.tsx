"use client";

import {
  useCallback,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { tones, type Tone } from "@/lib/tones";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Lifts the card and deepens its shadow on hover. */
  interactive?: boolean;
  /** Colour of the cursor reflection and hover border. */
  tone?: Tone;
}

/**
 * White card with a cursor-following tinted reflection. The pointer position
 * is written straight to CSS custom properties (no React re-render) and the
 * glow layers only animate `opacity`, keeping the effect on the compositor.
 */
export function SpotlightCard({
  children,
  className,
  interactive = true,
  tone = "sky",
  onPointerMove,
  style,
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
      style={{ "--spot": tones[tone].spot, ...style } as CSSProperties}
      className={cn(
        "spotlight surface group/card relative isolate rounded-2xl transition-[transform,box-shadow,border-color] duration-300 ease-out-expo",
        interactive && "hover:-translate-y-0.5 hover:shadow-card-hover",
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
