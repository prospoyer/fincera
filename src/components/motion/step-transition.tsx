"use client";

import { AnimatePresence, m } from "motion/react";
import type { ReactNode } from "react";

/**
 * Swaps one questionnaire step for the next.
 *
 * `mode="wait"` lets the outgoing step finish before the incoming one starts,
 * so the two never overlap mid-sentence. The travel is small and horizontal —
 * it reads as advancing through a sequence rather than as a page change.
 *
 * `initial={false}` stops the first step animating in on mount, which would
 * otherwise look like the tool loading twice.
 *
 * These shifts are user-initiated, so they carry hadRecentInput and do not
 * count toward CLS.
 */
export function StepTransition({
  stepKey,
  children,
  direction = 1,
}: {
  stepKey: string | number;
  children: ReactNode;
  /** 1 moving forward, -1 going back. */
  direction?: number;
}) {
  return (
    <AnimatePresence mode="wait" initial={false} custom={direction}>
      <m.div
        key={stepKey}
        custom={direction}
        initial={{ opacity: 0, x: 18 * direction }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -18 * direction }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </m.div>
    </AnimatePresence>
  );
}

/** Container that brings its children in one after another. */
export function StaggerIn({
  children,
  className,
  delay = 0.08,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      className={className}
      initial="hidden"
      animate="shown"
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: 0.045, delayChildren: delay } },
      }}
    >
      {children}
    </m.div>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const } },
};
