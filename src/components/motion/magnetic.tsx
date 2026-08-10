"use client";

import { useRef, type ReactNode } from "react";
import { m, useMotionValue, useSpring, useTransform } from "motion/react";

/**
 * Pulls its child gently toward the cursor while hovered.
 *
 * Spring-damped so it settles rather than snapping, and the travel is capped
 * well inside the element so the hit area never drifts away from where the
 * button appears to be — a magnetic button you cannot click is a worse button.
 *
 * Pointer-driven only: skipped entirely on coarse pointers, and MotionConfig
 * already disables it under reduced motion.
 */
export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: ReactNode;
  /** Fraction of the cursor offset the element follows. */
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  // Cap travel so the control never leaves its own hit area.
  const tx = useTransform(springX, (v) => Math.max(-14, Math.min(14, v)));
  const ty = useTransform(springY, (v) => Math.max(-10, Math.min(10, v)));

  const onMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{ x: tx, y: ty, display: "inline-block" }}
      className={className}
    >
      {children}
    </m.span>
  );
}
