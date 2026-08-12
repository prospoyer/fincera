"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { processSteps } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

/*
  Node positions along the onboarding path (viewBox 1000 x 120).

  The line climbs and then flattens, because that is what the engagement does:
  four stages of setup and then a level state you stay in. The last two nodes
  sit almost at the same height on purpose — "ongoing partnership" is not a
  further ascent, and drawing it as one would promise something the firm does
  not sell.
*/
const NODES = [
  { x: 42, y: 96 },
  { x: 262, y: 79 },
  { x: 494, y: 55 },
  { x: 738, y: 31 },
  { x: 958, y: 24 },
];

const PATH = `M${NODES.map((n) => `${n.x} ${n.y}`).join(" L")}`;

/**
 * How the first month goes, with the sequence drawn rather than numbered.
 *
 * The spine is the graphic and the navigation at once. Every step is still
 * rendered in full underneath it, so nothing is hidden behind a click: the
 * nodes track which step is in view as the reader scrolls, and clicking one
 * moves to that step. Panels that swap on click would have kept four fifths of
 * this section out of the initial HTML for a crawler, which is a poor trade
 * for a graphic.
 *
 * The numbers stay because the sequence *is* the information here — the
 * order of these five is the whole claim.
 *
 * No entrance animation on the list. The spine draws itself once when it
 * reaches the viewport and that is the section's whole motion budget.
 */
export function ProcessSection() {
  const [active, setActive] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const spineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  /*
    Draw the spine when it arrives, not on mount. `is-visible` is the same
    class `Reveal` uses, so the field and the spine share one CSS contract.

    No reduced-motion branch is needed: the dash offset that hides an undrawn
    path is declared only inside `prefers-reduced-motion: no-preference`, so
    under `reduce` the spine is already complete whether the class lands or not.
  */
  useEffect(() => {
    const node = spineRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /*
    The active node follows the reading position rather than a click, so the
    spine stays truthful for the majority of readers who never touch it. A
    generous top margin means a step counts as "current" while it occupies the
    upper half of the viewport, which is where people actually read.
  */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .map((e) => Number((e.target as HTMLElement).dataset.index));
        if (visible.length) setActive(Math.min(...visible));
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0 }
    );

    for (const el of stepRefs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    setActive(index);
    stepRefs.current[index]?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "center",
    });
  };

  return (
    <section
      className="surface-wash-deep section-pad"
      aria-labelledby="process-heading"
    >
      <SiteShell>
        <div className="max-w-3xl">
          <h2
            id="process-heading"
            className="display-lg font-display text-balance"
          >
            How the first month actually goes.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Most clients are live within a few business days. If cleanup is
            needed, it is scoped and priced at the start — not discovered
            halfway through.
          </p>
        </div>

        {/*
          The spine is decoration plus a shortcut, never the only way through.
          It is hidden below 768 where five labels cannot sit side by side
          without stacking into illegibility; the list below carries everything
          at every width.
        */}
        <div ref={spineRef} className="relative mt-14 hidden pt-8 md:block">
          <svg
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            className={cn("close-cycle-field block h-24 w-full lg:h-28", drawn && "is-visible")}
          >
            <defs>
              <linearGradient id="spine-fill" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.09" />
              </linearGradient>
            </defs>

            <path
              d={`${PATH} L1000 120 L0 120 Z`}
              fill="url(#spine-fill)"
              className="cycle-close"
              style={{ animationDelay: "900ms", animationDuration: "0.8s" }}
            />
            <path
              d={PATH}
              fill="none"
              stroke="var(--primary)"
              strokeOpacity="0.32"
              strokeWidth="1.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              className="cycle-rule"
              style={{ animationDuration: "1.6s" }}
            />
          </svg>

          <div className="absolute inset-x-0 bottom-0 top-8">
            {processSteps.map((step, index) => {
              const isActive = index === active;
              const isDone = index < active;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Go to step ${index + 1}, ${step.title}`}
                  aria-current={isActive ? "step" : undefined}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  style={{
                    left: `${(NODES[index].x / 1000) * 100}%`,
                    top: `${(NODES[index].y / 120) * 100}%`,
                  }}
                >
                  <span className="relative grid h-11 w-11 place-items-center">
                    {isActive ? (
                      <span
                        className="animate-pulse-ring absolute h-6 w-6 rounded-full bg-accent/45"
                        aria-hidden
                      />
                    ) : null}
                    <span
                      className={cn(
                        "font-mono-stat relative grid h-7 w-7 place-items-center rounded-full border text-[0.65rem] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        isActive
                          ? "scale-110 border-accent bg-accent text-accent-foreground"
                          : isDone
                            ? "border-primary/45 bg-card text-primary"
                            : "border-ink/20 bg-card text-ink/45 group-hover:border-primary/40 group-hover:text-primary"
                      )}
                      aria-hidden
                    >
                      {isDone ? <Check className="h-3 w-3" /> : index + 1}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "eyebrow absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap transition-colors duration-300",
                      isActive
                        ? "text-ink"
                        : "text-ink/45 group-hover:text-ink/70"
                    )}
                    aria-hidden
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-ink/12 pt-3">
            <span className="eyebrow text-ink/45">Discovery call</span>
            <span className="eyebrow text-ink/45">Steady close</span>
          </div>
        </div>

        {/* role="list" survives the `list-style: none` in Tailwind's reset —
            Safari drops list semantics without it. */}
        <ol role="list" className="mt-12 md:mt-16">
          {processSteps.map((step, index) => {
            const isLast = index === processSteps.length - 1;
            return (
              <li
                key={step.title}
                data-index={index}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
                className={cn(
                  "relative flex scroll-mt-28 gap-4 sm:gap-7",
                  index > 0 && "pt-2",
                  isLast ? "pb-0" : "pb-10"
                )}
              >
                {isLast ? null : (
                  <span
                    className="absolute inset-y-0 left-[1.25rem] w-px bg-ink/15 sm:left-[1.6875rem]"
                    aria-hidden
                  />
                )}
                <span
                  className={cn(
                    // 40px at phone widths so the copy column keeps its
                    // measure; 54px from 640 up where there is room.
                    "font-mono-stat relative z-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs transition-colors duration-500 sm:h-13.5 sm:w-13.5 sm:text-sm",
                    // The last step is the state you stay in, not a stage you
                    // pass through. Gold as a fill marks it; it is never text.
                    isLast
                      ? "border-accent bg-accent text-accent-foreground"
                      : index === active
                        ? "border-primary/50 bg-card text-primary"
                        : "border-ink/15 bg-card text-primary"
                  )}
                  aria-hidden
                >
                  {step.step}
                </span>
                <div className="min-w-0 pt-2">
                  <h3 className="display-md font-display text-balance">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-ink/70 lg:text-lg">
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </SiteShell>
    </section>
  );
}
