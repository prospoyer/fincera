"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { processSteps } from "@/lib/site-config";
import { StepVignette } from "@/components/graphics/step-vignette";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

/*
  Node positions along the path (viewBox 1000 x 120).

  The line climbs then levels off, because that is what the engagement does:
  four stages of setup and then a state you stay in. The last two nodes sit at
  almost the same height on purpose — "ongoing partnership" is not a further
  ascent, and drawing it as one would promise something the firm does not sell.
*/
const NODES = [
  { x: 60, y: 96 },
  { x: 275, y: 79 },
  { x: 500, y: 55 },
  { x: 725, y: 31 },
  { x: 940, y: 24 },
];

const PATH = `M${NODES.map((n) => `${n.x} ${n.y}`).join(" L")}`;

/** How long a step holds before the timeline moves on, in milliseconds. */
const DWELL = 5200;

/**
 * The path to clean books — one step at a time.
 *
 * The previous version listed all five steps down the page beneath a
 * decorative spine, so the section stated its content twice: once as node
 * labels, once as a full list directly under them. Now the spine is the
 * control and there is a single panel below it. Clicking a node shows that
 * step; left alone, the timeline advances itself so a reader who never touches
 * it still sees all five.
 *
 * Every panel stays mounted, stacked in one grid cell. That does two jobs at
 * once: the tallest panel sets the height, so changing step cannot move the
 * page by a pixel, and all five bodies are in the served HTML rather than
 * behind a click. Inactive panels are `aria-hidden` and `inert`, so assistive
 * tech and keyboard focus only ever meet the live one.
 *
 * Autoplay stops for good the moment the reader takes control — a timeline
 * that keeps moving after you have clicked is fighting you — and never starts
 * under `prefers-reduced-motion`.
 */
export function ProcessSection() {
  const [active, setActive] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  const spineRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<number, HTMLButtonElement | null>());

  /*
    Draw the spine, and start the clock, when the section arrives rather than
    on mount — otherwise a reader who scrolls slowly meets step four with no
    idea there were three before it.
  */
  useEffect(() => {
    const node = spineRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setDrawn(true);
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setAutoplay(true);
        }
        observer.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /*
    Keep the live chip in view. The rail scrolls horizontally on a phone, so
    an autoplay advance could otherwise move to a step the reader cannot see.
    `nearest` means it only scrolls when it has to.
  */
  useEffect(() => {
    const chip = document.getElementById(`step-chip-${active}`);
    chip?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }, [active]);

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(
      () => setActive((i) => (i + 1) % processSteps.length),
      DWELL
    );
    return () => window.clearTimeout(id);
  }, [autoplay, active]);

  /** Any deliberate choice ends autoplay for the rest of the session. */
  const choose = useCallback((index: number) => {
    setAutoplay(false);
    setActive(index);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = processSteps.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    choose(next);
    tabRefs.current.get(next)?.focus();
  };

  return (
    <section className="surface-wash-deep section-pad" aria-labelledby="process-heading">
      <SiteShell>
        <div className="max-w-3xl">
          <h2 id="process-heading" className="display-lg font-display text-balance">
            The path to clean books.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Five steps, most of them ours. Live within a few business days, and
            if cleanup is needed it is scoped and priced up front rather than
            discovered halfway through.
          </p>
        </div>

        <div
          ref={spineRef}
          role="tablist"
          aria-label="Onboarding steps"
          className="mt-14 sm:mt-16"
        >
          {/* ── Spine, md and up ─────────────────────────────────────── */}
          <div className="relative hidden pt-12 md:block">
            <svg
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
              className={cn("process-spine block h-24 w-full lg:h-28", drawn && "is-drawn")}
            >
              <defs>
                <linearGradient id="spine-fill" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <path d={`${PATH} L1000 120 L0 120 Z`} fill="url(#spine-fill)" />
              <path
                d={PATH}
                fill="none"
                stroke="var(--primary)"
                strokeOpacity="0.28"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                className="spine-line"
              />
              {/*
                The travelled portion, laid over the full line and revealed to
                the active step. Only `stroke-dashoffset` changes, so the
                progress animates without touching layout.
              */}
              <path
                d={PATH}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - active / (processSteps.length - 1),
                  transition: "stroke-dashoffset 700ms cubic-bezier(0.16,1,0.3,1)",
                }}
              />
            </svg>

            <div className="absolute inset-x-0 bottom-0 top-12">
              {processSteps.map((step, index) => {
                const isActive = index === active;
                const isDone = index < active;
                return (
                  <button
                    key={step.title}
                    ref={(node) => {
                      tabRefs.current.set(index, node);
                    }}
                    role="tab"
                    type="button"
                    id={`step-tab-${index}`}
                    aria-selected={isActive}
                    aria-controls={`step-panel-${index}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => choose(index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    style={{
                      left: `${(NODES[index].x / 1000) * 100}%`,
                      top: `${(NODES[index].y / 120) * 100}%`,
                    }}
                  >
                    <span className="relative grid h-12 w-12 place-items-center">
                      {isActive && autoplay ? (
                        <svg
                          viewBox="0 0 44 44"
                          className="absolute h-11 w-11 -rotate-90"
                          aria-hidden
                        >
                          <circle
                            cx="22"
                            cy="22"
                            r="19"
                            fill="none"
                            stroke="var(--accent)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            pathLength={1}
                            className="step-countdown"
                            style={{ animationDuration: `${DWELL}ms` }}
                            key={active}
                          />
                        </svg>
                      ) : null}
                      <span
                        className={cn(
                          "font-mono-stat relative grid h-8 w-8 place-items-center rounded-full border text-xs transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          isActive
                            ? "scale-110 border-accent bg-accent text-accent-foreground"
                            : isDone
                              ? "border-primary/50 bg-card text-primary"
                              : "border-ink/20 bg-card text-ink/50 group-hover:border-primary/45 group-hover:text-primary"
                        )}
                        aria-hidden
                      >
                        {index + 1}
                      </span>
                    </span>
                    {/*
                      Labels alternate above and below the line. Five on one
                      baseline collide before 1280 — the path climbs 72 units
                      across the band, so a fixed side leaves the later labels
                      overlapping the earlier ones.
                    */}
                    <span
                      className={cn(
                        "absolute left-1/2 w-max max-w-[9.5rem] -translate-x-1/2 text-center text-xs leading-tight transition-colors duration-300 lg:text-sm",
                        index % 2 === 0 ? "bottom-full mb-2.5" : "top-full mt-2.5",
                        isActive ? "font-medium text-ink" : "text-ink/55 group-hover:text-ink/80"
                      )}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Chip rail, below md ──────────────────────────────────── */}
          <div className="-mx-4 flex gap-2 overflow-x-auto scroll-px-4 px-4 pb-1 md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {processSteps.map((step, index) => {
              const isActive = index === active;
              return (
                <button
                  key={step.title}
                  ref={(node) => {
                    if (window.innerWidth < 768) tabRefs.current.set(index, node);
                  }}
                  role="tab"
                  type="button"
                  id={`step-chip-${index}`}
                  aria-selected={isActive}
                  aria-controls={`step-panel-${index}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => choose(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={cn(
                    "flex min-h-11 shrink-0 items-center gap-2.5 rounded-full border px-4 text-sm whitespace-nowrap transition-colors duration-300",
                    "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    isActive
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-ink/15 bg-card text-ink/65"
                  )}
                >
                  <span className="font-mono-stat text-xs">{index + 1}</span>
                  {step.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid sm:mt-12">
          {processSteps.map((step, index) => {
            const isActive = index === active;
            return (
              <div
                key={step.title}
                id={`step-panel-${index}`}
                role="tabpanel"
                aria-labelledby={`step-tab-${index}`}
                aria-hidden={!isActive}
                inert={!isActive}
                className={cn(
                  "col-start-1 row-start-1 motion-safe:transition-[opacity,transform]",
                  "motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]",
                  isActive
                    ? "opacity-100 motion-safe:translate-y-0 motion-safe:delay-150 motion-safe:duration-500"
                    : "pointer-events-none opacity-0 motion-safe:translate-y-3 motion-safe:duration-200"
                )}
              >
                <div className="tile flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:gap-10 sm:p-8 lg:gap-14 lg:p-10">
                  <div
                    className="h-20 w-20 shrink-0 text-primary sm:h-24 sm:w-24 lg:h-28 lg:w-28"
                    aria-hidden
                  >
                    <StepVignette index={index} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-stat text-xs text-primary/70">
                      Step {index + 1} of {processSteps.length}
                    </p>
                    <h3 className="display-md mt-2 font-display text-balance">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-ink/70 lg:text-lg">
                      {step.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SiteShell>
    </section>
  );
}
