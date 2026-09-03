"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { reviewStandard } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

/**
 * The standard the work is held to — four claims, one read at a time.
 *
 * The four pillars used to be four ruled paragraphs stacked down the page:
 * everything visible at once, nothing given weight, and a reader skimming saw
 * four equal blocks of grey. They are now a list of choices on one side and a
 * single claim set large on the other, so exactly one thing is being said at a
 * time and it gets the room to be read.
 *
 * There is no autoplay and no timer. A panel that advances on its own has to
 * be caught, and a reader part-way through a sentence when it changes has been
 * interrupted by the page — on a surface whose whole argument is care and
 * predictability, that is the wrong impression to make. It moves when the
 * reader moves it.
 *
 * Every panel stays mounted, stacked in one grid cell, so the tallest sets the
 * height and switching claim cannot move the page by a pixel. Inactive panels
 * are `aria-hidden` and `inert`, so assistive tech and keyboard focus only
 * meet the live one.
 */
export function StandardSection() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef(new Map<number, HTMLButtonElement | null>());

  const pillars = reviewStandard.pillars;

  const choose = useCallback((index: number) => setActive(index), []);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = pillars.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowUp":
      case "ArrowLeft":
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
    <section
      className="surface-wash-deep section-pad-sm"
      aria-labelledby="standard-heading"
    >
      <SiteShell>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="standard-heading"
            className="display-md font-display text-balance sm:display-lg"
          >
            {reviewStandard.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[58ch] text-pretty text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg">
            {reviewStandard.body}
          </p>
        </div>

        {/*
          One continuous plate, no boxes inside it.

          The rows used to be four separate bordered cards floating in padding,
          which put a boundary around every choice and made the column read as
          four objects rather than one control. They now run flush from the top
          of the plate to the bottom, divided by a single hairline each and
          sharing one edge with the panel beside them — the list is the left
          face of the plate, not something sitting on it.
        */}
        <div className="standard-plate relative isolate mt-10 grid min-h-[26rem] items-stretch overflow-hidden rounded-[3px] sm:mt-12 lg:min-h-[32rem] lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
          {/* ── The choices ───────────────────────────────────────────── */}
          <div
            role="tablist"
            aria-label="How the engagement works"
            aria-orientation="vertical"
            className="relative z-2 flex flex-col border-b border-white/12 lg:border-r lg:border-b-0"
          >
            {pillars.map((pillar, index) => {
              const isActive = index === active;
              return (
                <button
                  key={pillar.title}
                  ref={(node) => {
                    tabRefs.current.set(index, node);
                  }}
                  role="tab"
                  type="button"
                  id={`standard-tab-${index}`}
                  aria-selected={isActive}
                  aria-controls={`standard-panel-${index}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => choose(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={cn(
                    "font-display flex flex-1 items-center px-6 py-6 text-left text-lg transition-colors duration-300 not-last:border-b not-last:border-white/12 sm:px-9 sm:py-8 sm:text-xl lg:text-2xl",
                    "focus-visible:z-2 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-accent/60",
                    /*
                      Unselected rows are gold on the blue plate, not white:
                      the column reads as one gold control that happens to have
                      one row filled, rather than as a white list with a gold
                      row dropped into it.
                    */
                    isActive
                      ? "standard-row-live text-accent-foreground"
                      : "text-accent/85 hover:bg-white/[0.07] hover:text-accent"
                  )}
                >
                  {pillar.title}
                </button>
              );
            })}
          </div>

          {/* ── The claim, set large ──────────────────────────────────── */}
          <div className="relative z-2 grid p-8 sm:p-12 lg:p-16">
            {pillars.map((pillar, index) => {
              const isActive = index === active;
              return (
                <div
                  key={pillar.title}
                  id={`standard-panel-${index}`}
                  role="tabpanel"
                  aria-labelledby={`standard-tab-${index}`}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  style={{ transitionDuration: isActive ? "460ms" : "220ms" }}
                  className={cn(
                    "col-start-1 row-start-1 flex flex-col justify-center motion-safe:transition-[opacity,translate]",
                    "motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]",
                    isActive
                      ? "opacity-100 motion-safe:translate-y-0"
                      : "pointer-events-none opacity-0 motion-safe:translate-y-2"
                  )}
                >
                  <p className="font-display text-pretty text-xl leading-snug text-balance text-white sm:text-[1.75rem] lg:text-[2.5rem] lg:leading-[1.2]">
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
