"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type RotatingHeadlineProps = {
  phrases: readonly string[];
  className?: string;
  /** ms per character while typing */
  typeSpeed?: number;
  /** ms per character while deleting — deleting reads faster than typing */
  deleteSpeed?: number;
  /** ms to rest on a completed phrase before deleting */
  holdMs?: number;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Read the motion preference without a setState-in-effect. The server
 * snapshot reports "reduced", so SSR emits the static first phrase and the
 * animation only ever starts after hydration on a client that allows motion.
 */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => true
  );
}

/**
 * The page's single authored motion moment: the headline's second line types
 * itself, rests, deletes, and moves to the next claim.
 *
 * - The animated text is aria-hidden and the full phrase list is exposed to
 *   assistive tech, so the h1 never reads as a stream of partial words.
 * - The longest phrase is rendered invisibly to reserve height, so the hero
 *   never reflows as the text grows and shrinks.
 * - Every state transition happens inside the timer callback, never
 *   synchronously during the effect, so this cannot cascade renders.
 */
export function RotatingHeadline({
  phrases,
  className,
  typeSpeed = 45,
  deleteSpeed = 22,
  holdMs = 2200,
}: RotatingHeadlineProps) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const animate = !reduced && phrases.length > 0;

  useEffect(() => {
    if (!animate) return;

    const current = phrases[index] ?? "";
    const settled = !deleting && count === current.length;
    const emptied = deleting && count === 0;
    const delay = settled ? holdMs : deleting ? deleteSpeed : typeSpeed;

    const timer = window.setTimeout(() => {
      if (settled) {
        setDeleting(true);
      } else if (emptied) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setCount((c) => c + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [animate, count, deleting, index, phrases, typeSpeed, deleteSpeed, holdMs]);

  const longest = phrases.reduce(
    (a, b) => (b.length > a.length ? b : a),
    phrases[0] ?? ""
  );
  const visible = animate ? (phrases[index] ?? "").slice(0, count) : phrases[0];

  return (
    /*
      nowrap is load-bearing: if a phrase wraps, the reserved box becomes two
      lines and the hero shows an empty band for most of the type cycle. The
      phrases are kept short enough to fit one line down to 320px.
    */
    <span className={cn("relative block whitespace-nowrap", className)}>
      {/* Reserves the widest line box so the hero never reflows mid-type. */}
      <span aria-hidden className="invisible block">
        {longest}
      </span>

      {/* The full claims, read once, so the h1 is never a partial word. */}
      <span className="sr-only">{phrases.join(" ")}</span>

      <span aria-hidden className="absolute inset-0 block">
        {visible}
        {animate ? (
          <span className="animate-caret ml-1 inline-block h-[0.72em] w-[0.05em] translate-y-[0.03em] bg-accent align-middle" />
        ) : null}
      </span>
    </span>
  );
}
