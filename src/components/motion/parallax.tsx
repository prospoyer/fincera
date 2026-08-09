"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ParallaxProps = {
  children: ReactNode;
  /** Total travel in px across the full scroll through the viewport. */
  distance?: number;
  className?: string;
};

/**
 * Drifts its child slightly against the scroll to give the hero depth.
 *
 * Writes a transform inside rAF from a passive scroll listener, so it never
 * reads layout in the handler and never thrashes. The child is scaled a touch
 * so the drift cannot expose an edge, and the whole effect is skipped under
 * reduced motion and on coarse pointers, where it buys nothing.
 */
export function Parallax({
  children,
  distance = 48,
  className,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    if (reduced.matches || coarse.matches) return;

    let frame = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 well below the fold, +1 well above it.
      const progress = (vh / 2 - (rect.top + rect.height / 2)) / vh;
      const y = Math.max(-1, Math.min(1, progress)) * distance;
      node.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(1.06)`;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [distance]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
