"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { storyBeats } from "@/lib/site-config";
import { MotionProvider } from "@/components/motion/motion-provider";
import { cn } from "@/lib/utils";

const { closeCard } = storyBeats.hero;
const COUNT = closeCard.items.length;
const DWELL_MS = 4200;

/**
 * The hero's visual: the month's close package, as a shuffling stack of
 * documents rather than one static list.
 *
 * Why a stack rather than the flip this replaced — a `rotateY` flip blurs
 * text through the rotation and only reveals itself on hover, which means
 * phones and tablets get nothing. Shuffling reads like real paperwork, keeps
 * every word legible, and works the same on touch.
 *
 * Interaction is layered so no single input is required: it advances on its
 * own, pauses while hovered or focused, and the dots let anyone jump directly.
 * Nothing here is a fabricated metric — each card names a deliverable and
 * describes it, which is all the brief allows before a CPA has seen the books.
 */
function Stack() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const go = useCallback((next: number) => {
    setIndex(((next % COUNT) + COUNT) % COUNT);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setTimeout(() => go(index + 1), DWELL_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, reduced, go]);

  const active = closeCard.items[index]!;

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* The sheets behind. Decoration for "this arrives every month". */}
      <div
        aria-hidden
        className="absolute inset-x-5 -top-4 h-10 rounded-t-[3px] border border-border/60 bg-card/60"
      />
      <div
        aria-hidden
        className="absolute inset-x-2.5 -top-2 h-10 rounded-t-[3px] border border-border bg-card/80"
      />

      <div className="tile relative shadow-[0_2px_4px_oklch(0.21_0.035_240/0.06),0_32px_64px_-28px_oklch(0.21_0.035_240/0.55)]">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5 sm:px-6 sm:py-4">
          <span className="font-display text-sm font-semibold">
            {closeCard.label}
          </span>
          <span className="font-mono-stat shrink-0 rounded-full bg-primary/8 px-2.5 py-1 text-[0.6875rem] whitespace-nowrap text-primary">
            {closeCard.period}
          </span>
        </div>

        {/* Fixed min-height reserves the tallest card, so the swap cannot
            shift the hero. */}
        <div className="relative min-h-[9.5rem] px-5 py-4 sm:min-h-[11.5rem] sm:px-6 sm:py-5">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="flex items-center gap-2.5">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent"
                  aria-hidden
                >
                  <Check
                    className="h-3 w-3 text-accent-foreground"
                    strokeWidth={3.5}
                  />
                </span>
                <span className="font-display text-lg">{active.title}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {active.detail}
              </p>
            </m.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border bg-muted/50 px-5 py-3 sm:px-6">
          <span className="text-xs text-muted-foreground">
            CPA-reviewed before it reaches you
          </span>
          <div className="-mr-1.5 flex items-center">
            {closeCard.items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${item.title}`}
                aria-current={i === index}
                /* 44px hit area around a 6px mark: the target has to be
                   thumb-sized even though the dot must not be. */
                className="group -my-4 flex h-11 w-7 items-center justify-center focus-visible:outline-none"
              >
                <span
                  aria-hidden
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    "group-focus-visible:ring-2 group-focus-visible:ring-ring",
                    i === index
                      ? "w-5 bg-primary"
                      : "w-1.5 bg-border group-hover:bg-primary/40"
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* The full list stays available to assistive tech and crawlers. */}
      <ul className="sr-only">
        {closeCard.items.map((item) => (
          <li key={item.title}>
            {item.title}. {item.detail}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CloseReportCard({ className }: { className?: string }) {
  return (
    <MotionProvider>
      <div className={cn(className)}>
        <Stack />
      </div>
    </MotionProvider>
  );
}
