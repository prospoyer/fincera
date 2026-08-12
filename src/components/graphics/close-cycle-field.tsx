"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The close cycle, drawn as a month of rules.
 *
 * Every mark is generated, not placed: one vertical rule per day, its height
 * taken from a workload curve that stays flat through the first fortnight,
 * climbs through the close window, and drops back once the books are shut.
 * Every seventh rule is drawn heavier — the week boundary, the way a survey
 * map draws an index contour every fifth line. The close date carries the only
 * gold in the field, because gold is a mark here and never text.
 *
 * The shape is the firm's actual promise. Fincera sells timing: books closed
 * by a date you can plan around. So the background is that date, drawn, rather
 * than an abstract pattern that could belong to any company.
 *
 * Cost is nil. It is inline SVG with no network request, no layout box that
 * can shift, and strokes rather than an image — so it can never become an LCP
 * candidate and steal the headline's place. The draw-on is `stroke-dashoffset`
 * only, which stays on the compositor, and it is gated on
 * `prefers-reduced-motion` in `globals.css`, where reduced motion renders the
 * finished field with no timeline at all.
 */

const DAYS = 30;
/** The day the books are shut. Everything in the curve leans toward it. */
const CLOSE_DAY = 15;

const VIEW_W = 1200;
const VIEW_H = 420;
const BASELINE = 348;
const PAD_X = 40;

/**
 * Height of a day's rule, 0–1.
 *
 * Two overlapping shapes: a slow bed that keeps the whole month from reading
 * as empty, and a bell centred on the close that gives the field somewhere to
 * go. No randomness — the same month renders identically on server and client,
 * which matters because a mismatch here would hydrate as a visible redraw.
 */
function dayWeight(day: number) {
  const bed = 0.22 + 0.1 * Math.sin((day / DAYS) * Math.PI * 2 - 0.6);
  const toClose = (day - CLOSE_DAY) / 6.2;
  const closeWindow = 0.72 * Math.exp(-toClose * toClose);
  return Math.min(bed + closeWindow, 1);
}

type Props = {
  className?: string;
  /** `ink` flips the palette for the dark bands; `paper` is the default. */
  tone?: "paper" | "ink";
  /** Unique per instance — two fields on one page must not share gradient ids. */
  uid?: string;
  /**
   * `load` draws immediately (the hero, which is above the fold anyway).
   * `scroll` waits for `.is-visible`, which `Reveal` applies from an observer.
   */
  trigger?: "load" | "scroll";
};

export function CloseCycleField({
  className,
  tone = "paper",
  uid = "a",
  trigger = "load",
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const [seen, setSeen] = useState(trigger === "load");

  /*
    A field below the fold waits for the reader. Without this the ink band's
    copy would finish drawing while it was still three screens away, and the
    reader would arrive to a static graphic with nothing to show for it.
  */
  useEffect(() => {
    const node = ref.current;
    if (!node || trigger === "load") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [trigger]);

  const step = (VIEW_W - PAD_X * 2) / (DAYS - 1);
  const days = Array.from({ length: DAYS }, (_, i) => {
    const day = i + 1;
    return {
      day,
      x: PAD_X + i * step,
      h: dayWeight(day) * 236,
      /** Week boundaries are the field's index lines. */
      isWeek: day % 7 === 0,
      isClose: day === CLOSE_DAY,
    };
  });

  const closeMark = days[CLOSE_DAY - 1];

  /*
    The curve that ties the rules together: a single quadratic through the
    tops of the field, so the eye reads one movement rather than thirty marks.
  */
  const crest = days
    .map((d, i) => {
      const y = BASELINE - d.h - 14;
      return `${i === 0 ? "M" : "L"}${d.x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  const stroke = tone === "ink" ? "var(--paper)" : "var(--primary)";
  const fieldOpacity = tone === "ink" ? 0.34 : 0.4;

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "close-cycle-field pointer-events-none absolute inset-x-0 bottom-0 w-full",
        seen && "is-visible",
        className
      )}
    >
      <defs>
        {/* The field fades out to the right so it never fights the copy. */}
        <linearGradient id={`fade-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={stroke} stopOpacity="0" />
          <stop offset="14%" stopColor={stroke} stopOpacity={fieldOpacity} />
          <stop offset="82%" stopColor={stroke} stopOpacity={fieldOpacity} />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>

      <g stroke={`url(#fade-${uid})`} vectorEffect="non-scaling-stroke">
        {days.map((d, i) => (
          <line
            key={d.day}
            x1={d.x}
            y1={BASELINE}
            x2={d.x}
            y2={BASELINE - d.h}
            strokeWidth={d.isWeek ? 1.6 : 0.75}
            pathLength={1}
            className="cycle-rule"
            style={{ animationDelay: `${120 + i * 26}ms` }}
          />
        ))}

        {/* The month's baseline, drawn last and full width. */}
        <line
          x1={PAD_X}
          y1={BASELINE}
          x2={VIEW_W - PAD_X}
          y2={BASELINE}
          strokeWidth="1"
          pathLength={1}
          className="cycle-rule"
          style={{ animationDelay: "60ms" }}
        />
      </g>

      <path
        d={crest}
        fill="none"
        stroke={`url(#fade-${uid})`}
        strokeWidth="1.1"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        className="cycle-rule"
        style={{ animationDelay: "300ms", animationDuration: "1.9s" }}
      />

      {/* Close date: the one marked point, and the only gold in the field. */}
      <g className="cycle-close" style={{ animationDelay: `${120 + 15 * 26}ms` }}>
        <line
          x1={closeMark.x}
          y1={BASELINE + 12}
          x2={closeMark.x}
          y2={BASELINE - closeMark.h - 26}
          stroke="var(--accent)"
          strokeOpacity={tone === "ink" ? 0.72 : 0.62}
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx={closeMark.x}
          cy={BASELINE - closeMark.h - 26}
          r="4.5"
          fill="var(--accent)"
          fillOpacity={tone === "ink" ? 0.9 : 0.75}
        />
      </g>
    </svg>
  );
}
