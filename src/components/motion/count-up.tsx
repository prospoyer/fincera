"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  /** Final value. Only real, meaningful figures should animate. */
  value: number;
  /** Decimal places to render, e.g. 1 for a 5.0 rating. */
  decimals?: number;
  durationMs?: number;
  className?: string;
};

/**
 * Counts a figure up once it scrolls into view.
 *
 * The element renders its final value on the server and reserves that width
 * with tabular figures, so nothing reflows while it runs and the number is
 * correct for crawlers and reduced-motion users. Only used where the digits
 * carry real meaning — a rating, a review count — never as decoration on a
 * word that merely contains a numeral.
 */
export function CountUp({
  value,
  decimals = 0,
  durationMs = 1100,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let start: number | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setDisplay(0);

        const tick = (now: number) => {
          start ??= now;
          const t = Math.min((now - start) / durationMs, 1);
          // Same exponential ease-out the rest of the page uses.
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(value * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
          else setDisplay(value);
        };

        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -15% 0px" }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, durationMs]);

  return (
    <span ref={ref} className={className}>
      {display.toFixed(decimals)}
    </span>
  );
}
