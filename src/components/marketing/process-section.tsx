"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  Check,
  Handshake,
  KeyRound,
  PhoneCall,
  SlidersHorizontal,
  UserRoundCheck,
} from "lucide-react";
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

/*
  How far along the line each node actually sits, as a fraction of total path
  length.

  The nodes are not evenly spaced and the segments climb by different amounts,
  so the real fractions are 0, 0.244, 0.500, 0.756, 1 — not the 0, 0.25, 0.5,
  0.75, 1 that `index / (count - 1)` gives you. Driving the gold progress line
  with the index left it stopping just past node 2 and just short of node 4.
  Derived from the coordinates so it stays true if a node ever moves.
*/
const NODE_PROGRESS = (() => {
  const lengths = NODES.slice(1).map((node, i) =>
    Math.hypot(node.x - NODES[i].x, node.y - NODES[i].y)
  );
  const total = lengths.reduce((sum, l) => sum + l, 0);
  let travelled = 0;
  return [0, ...lengths.map((l) => (travelled += l) / total)];
})();

/*
  One icon per stage, in order: a call, access granted, the person you get,
  the system being tuned, the standing relationship.
*/
const STEP_ICONS = [
  PhoneCall,
  KeyRound,
  UserRoundCheck,
  SlidersHorizontal,
  Handshake,
] as const;

/** How long a step holds before the timeline moves on, in milliseconds. */
const DWELL = 5200;

/*
  One shared beat for the step change.

  The panel, the gold progress line and the node's own scale used to run at
  500ms, 700ms and 500ms with a 150ms delay on the panel — three timings that
  never landed together, which is what made the change read as sloppy rather
  than as one movement. They now share this value, and only the outgoing panel
  differs: it leaves faster than the new one arrives, which is what stops the
  card blanking between the two.
*/
const BEAT = 520;
const BEAT_OUT = 260;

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

  /*
    The line only creeps when there is a clock to creep against: autoplay
    running, and a next node to creep toward.
  */
  const creeping = autoplay && active < processSteps.length - 1;

  /*
    Picking a step moves the timeline to it and lets it carry on from there.

    It used to end autoplay for the rest of the session, which is the opposite
    of what a click reads as: the reader who taps step 3 to look at step 3 has
    said where to start, not that the sequence should stop. Stopping dead also
    took the countdown ring and the creeping line with it, so a single click
    turned a live timeline into a static diagram with no way back.

    Only `active` changes here. The dwell effect below already depends on it,
    so setting it restarts the clock from the step just chosen — which is what
    makes the next step arrive a full dwell later rather than in whatever was
    left of the previous one.

    Autoplay is never armed here, only re-timed: under `prefers-reduced-motion`
    it was never true, and a click must not be what starts motion.
  */
  const choose = useCallback((index: number) => {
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
    /*
      Paper, not the same wash as the band above it. The standard section
      directly overhead is `surface-wash-deep`, and two adjacent bands on one
      ground read as a single long section — the page loses the beat that tells
      a reader they have moved on to a new idea.
    */
    <section className="surface-paper section-pad" aria-labelledby="process-heading">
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
          {/*
            Bottom padding reserves the room the labels now hang into. With
            every caption below its node, the lowest one (step 1) extends about
            46px past the box, and without this it would collide with the panel
            beneath at the moment the panel is tallest.
          */}
          <div className="hidden pt-12 pb-14 md:block">
            {/*
              The positioning context is this inner box, not the padded wrapper
              above it — the node overlay sizes itself from `inset-0`, so it has
              to be the SVG's own box or every `top: y%` lands somewhere else.
            */}
            <div className="relative">
            {/*
              The box keeps the viewBox's own 1000:120 ratio instead of being
              stretched to a fixed height.

              It used to carry `preserveAspectRatio="none"` with `h-24`, which
              at this width meant a 0.927x horizontal and 0.8x vertical scale.
              That is the failure this codebase already documents for
              `.tagline-rule`: under non-uniform scaling, `pathLength`-
              normalised dashes plus `non-scaling-stroke` resolve against a
              different length in each axis, and the line draws in pieces
              rather than as one stroke. Both the draw-on and the gold progress
              were subject to it.

              Holding the ratio fixes the stroke and costs nothing else: the
              node overlay below positions by percentage of the same box, so
              with both axes on one scale its arithmetic stays exact.

              Holding the ratio was only half of it. `non-scaling-stroke` is
              the other half, and both dashed paths below have now lost it.
              With it, the dash pattern resolves in screen space against the
              rendered length (~1159px at this width) while `pathLength={1}`
              scales the dash values by the path's own user-space length
              (883.34) — two different lengths, so a `stroke-dashoffset` of 1,
              which means "nothing travelled", put the visible dash on the
              final 24% of the line instead of nowhere. The gold read as
              almost complete while the reader was on step 1, and the navy
              line under it lost its last segment for the same reason.

              Uniform scaling is what makes dropping it free: 1.5 and 2.5 user
              units now scale with the box, which is ordinary SVG behaviour and
              is why the dash arithmetic and the stroke finally agree.
            */}
            <svg
              viewBox="0 0 1000 120"
              aria-hidden="true"
              focusable="false"
              className={cn("process-spine block aspect-[1000/120] w-full", drawn && "is-drawn")}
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
                pathLength={1}
                className="spine-line"
              />
              {/*
                The travelled portion, laid over the full line and revealed to
                the active step. Only `stroke-dashoffset` changes, so the
                progress animates without touching layout.
              */}
              {/*
                While autoplay runs, the line creeps toward the node it is
                about to reach, at the same rate as that node's countdown ring
                — so the two are visibly one clock and the line lands exactly
                as the step turns over. Re-keyed per step so the animation
                restarts from the right place.

                On the last step there is nowhere further to travel, and once
                the reader takes control there is no clock at all, so both fall
                back to easing straight to the current node.
              */}
              <path
                key={creeping ? `auto-${active}` : "manual"}
                d={PATH}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                pathLength={1}
                className={cn(creeping && "spine-progress-auto")}
                style={
                  creeping
                    ? ({
                        strokeDasharray: 1,
                        "--spine-from": 1 - NODE_PROGRESS[active],
                        "--spine-to": 1 - NODE_PROGRESS[active + 1],
                        "--spine-dwell": `${DWELL}ms`,
                      } as React.CSSProperties)
                    : {
                        strokeDasharray: 1,
                        strokeDashoffset: 1 - NODE_PROGRESS[active],
                        transition: `stroke-dashoffset ${BEAT}ms cubic-bezier(0.16,1,0.3,1)`,
                      }
                }
              />
            </svg>

            <div className="absolute inset-0">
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
                      {/*
                        An icon per stage rather than 01/02/03.

                        The numbers said only "there are five of these", which
                        the row of nodes already showed — and craft rules out a
                        counter that carries no information. A key, a pair of
                        people, a wrench and a handshake each say what actually
                        happens at that stop, and a step already completed
                        earns a tick, which a numeral could never show.
                      */}
                      <span
                        className={cn(
                          "relative grid h-9 w-9 place-items-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          isActive
                            ? "scale-110 border-accent bg-accent text-accent-foreground"
                            : isDone
                              ? "border-primary/50 bg-card text-primary"
                              : "border-ink/20 bg-card text-ink/45 group-hover:border-primary/45 group-hover:text-primary"
                        )}
                        aria-hidden
                      >
                        {(() => {
                          const Icon = isDone ? Check : STEP_ICONS[index];
                          return <Icon className="h-4 w-4" strokeWidth={2} />;
                        })()}
                      </span>
                    </span>
                    {/*
                      Every label sits below its own node, on the same side.

                      They used to alternate above and below to avoid
                      collisions, which solved the geometry and broke the
                      reading: with the line climbing, an alternating label
                      never sits where the eye expects it, and it stops being
                      obvious which caption belongs to which number. Capping
                      the width is the cheaper fix — the nodes are ~199px apart
                      at this width and ~165px at the md breakpoint, so a label
                      that cannot exceed 7.5rem has room on both sides at every
                      width the spine is shown at.
                    */}
                    <span
                      className={cn(
                        "absolute top-full left-1/2 mt-3 w-max max-w-[7.5rem] -translate-x-1/2 text-center text-xs leading-tight transition-colors duration-300 lg:max-w-[9.5rem] lg:text-sm",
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
                  {(() => {
                    const Icon = STEP_ICONS[index];
                    return <Icon className="h-4 w-4 shrink-0" aria-hidden />;
                  })()}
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
                /*
                  The incoming panel starts arriving immediately and the
                  outgoing one leaves in half the time.

                  Before, the outgoing panel faded over 200ms while the
                  incoming one waited 150ms before starting — so for a stretch
                  of every change both were near zero and the card visibly
                  blanked. Overlapping them means there is always something on
                  screen; the shorter exit keeps the two from muddying each
                  other in the middle of the cross.
                */
                style={{
                  transitionDuration: `${isActive ? BEAT : BEAT_OUT}ms`,
                }}
                className={cn(
                  "col-start-1 row-start-1 motion-safe:transition-[opacity,translate]",
                  "motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]",
                  isActive
                    ? "opacity-100 motion-safe:translate-y-0"
                    : "pointer-events-none opacity-0 motion-safe:translate-y-2"
                )}
              >
                {/*
                  The panel is the navy plate, not a white card. It is the one
                  thing on this band the reader is meant to be looking at, and
                  a white tile on a pale band was the quietest surface here
                  rather than the loudest.
                */}
                <div className="standard-plate flex flex-col gap-6 rounded-[3px] p-7 sm:flex-row sm:items-start sm:gap-10 sm:p-10 lg:gap-14 lg:p-12">
                  <div
                    className="h-20 w-20 shrink-0 text-accent sm:h-24 sm:w-24 lg:h-28 lg:w-28"
                    aria-hidden
                  >
                    <StepVignette index={index} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-stat text-xs text-accent">
                      Step {index + 1} of {processSteps.length}
                    </p>
                    <h3 className="display-md mt-2 font-display text-balance text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-white/75 lg:text-lg">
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
