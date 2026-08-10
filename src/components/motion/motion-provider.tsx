"use client";

import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Motion setup for the whole app.
 *
 * LazyMotion with the `domAnimation` feature bundle keeps this around 6kb
 * instead of the ~34kb full import — everything here animates transform,
 * opacity and colour, so the heavier `domMax` layout features are not needed.
 * Components must use `m.*` rather than `motion.*` to benefit.
 *
 * MotionConfig reducedMotion="user" makes every animation in the tree respect
 * the OS setting without each component checking, and the shared easing is the
 * same exponential curve the CSS uses, so JS and CSS motion feel identical.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
