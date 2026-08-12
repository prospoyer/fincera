"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import {
  GOOGLE_MAPS_REVIEWS_URL,
  googleReviews,
  googleReviewStats,
  populatedReviewSegments,
  type GoogleReview,
} from "@/lib/google-reviews";
import { SiteShell } from "@/components/marketing/site-shell";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/*
  Proof, filtered by the kind of business the reviewer says they run.

  Three decisions worth keeping:

  1. Buttons with aria-pressed, not role="tablist". A tablist owes every tab
     its own tabpanel; here one rail is re-filtered, so tabs would be a label
     for a pattern that isn't there. role="toolbar" gives the same keyboard
     contract — one tab stop, arrows between, Home/End to the ends — and is
     honest about what these are. Focus selects, the way a filter should.

  2. Every tab, count and blurb is derived from `googleReviews`. Nothing here
     knows that e-commerce has one review or that property management has
     none; a segment with no evidenced review has no tab, and gets one the
     moment a real review is filed under it.

  3. Fixed-height cards in one horizontally scrolled row. The rail is exactly
     as tall for a segment with one review as for all fourteen, so switching
     moves nothing on the page — no reserved-then-collapsing block, no jump
     for the sections below. Quotes clamp visually; the full text is in the
     DOM for assistive tech and crawlers, and /about#reviews shows it whole.
*/

type ReviewFilter = {
  id: string;
  label: string;
  blurb: string;
  reviews: GoogleReview[];
};

const filters: ReviewFilter[] = [
  {
    id: "all",
    label: "All",
    blurb: "Everything on our Google profile.",
    reviews: googleReviews,
  },
  ...populatedReviewSegments,
];

/*
  The rail's height is fixed and the cards fill it, rather than the cards being
  fixed and the rail sizing to them. Measured: with the rail height left to the
  content, a segment that overflows gains a horizontal scrollbar and the whole
  section grew 15px in Chrome, pushing every section below it down on each
  switch. Owning the height moves the scrollbar inside the reserved box.
*/
const RAIL_HEIGHT = "h-[21rem] sm:h-[22rem]";
/*
  Cards grow to share the row and stop at 28rem. A segment with one review
  therefore reads as a wide card rather than a lonely 16rem one, and the
  fourteen-review rail keeps a readable measure and scrolls.
*/
const CARD_SIZE = "max-w-[28rem] flex-[1_0_16rem] snap-start sm:flex-[1_0_18rem]";

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <span
      className="flex gap-0.5"
      role="img"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <Star
          key={index}
          className="h-3.5 w-3.5 fill-accent text-accent"
          aria-hidden
        />
      ))}
    </span>
  );
}

export function ProofSection() {
  const [activeId, setActiveId] = useState(filters[0]!.id);
  /*
    No entry animation until the reader asks for one. The first paint — server
    and hydration — renders plain cards, so nothing is left invisible behind an
    animation that never runs if JS fails.
  */
  const [hasSwitched, setHasSwitched] = useState(false);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const railRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    0,
    filters.findIndex((filter) => filter.id === activeId)
  );
  const active = filters[activeIndex]!;

  function select(index: number) {
    const next = filters[index];
    if (!next || next.id === activeId) return;
    setActiveId(next.id);
    setHasSwitched(true);
    // A shorter list would otherwise open mid-scroll from the previous one.
    railRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = filters.length - 1;
    let target: number | null = null;

    switch (event.key) {
      case "ArrowRight":
        target = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
        target = index === 0 ? last : index - 1;
        break;
      case "Home":
        target = 0;
        break;
      case "End":
        target = last;
        break;
      default:
        return;
    }

    if (target === null) return;
    event.preventDefault();
    select(target);
    buttonRefs.current[target]?.focus();
  }

  return (
    <section className="surface-wash section-pad" aria-labelledby="proof-heading">
      <SiteShell>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <h2 id="proof-heading" className="display-lg font-display">
              {googleReviewStats.count} verified reviews,
              <span className="block text-ink/60">
                sorted by the kind of business behind them.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink/70 lg:text-lg">
              Every quote is a client&rsquo;s own words from our Google Business
              Profile. Filter to the business that looks like yours &mdash; and
              where a client didn&rsquo;t say what they run, we haven&rsquo;t
              decided for them. Some name our prior brand, Stellar Accounting;
              same team, same service.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-4">
            <p className="flex flex-wrap items-center gap-3">
              <Image
                src="/badges/google-g.svg"
                alt="Google"
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <StarRating />
              <span className="font-mono-stat text-xs text-ink/70">
                {googleReviewStats.rating.toFixed(1)} · {googleReviewStats.count}{" "}
                reviews
              </span>
            </p>
            <Button asChild variant="quiet" size="cta" className="w-full sm:w-auto">
              <Link href="/about#reviews">
                Read all {googleReviewStats.count} reviews
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <div
            role="toolbar"
            aria-orientation="horizontal"
            aria-label="Filter reviews by client type"
            className="flex flex-wrap gap-2"
          >
            {filters.map((filter, index) => {
              const isActive = filter.id === active.id;
              const total = filter.reviews.length;

              return (
                <button
                  key={filter.id}
                  ref={(node) => {
                    buttonRefs.current[index] = node;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`${filter.label}, ${total} ${
                    total === 1 ? "review" : "reviews"
                  }`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={cn(
                    /* Weight and padding never change with state, so the row
                       cannot re-wrap and nudge the rail below it. */
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium",
                    "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    isActive
                      ? "border-ink bg-ink text-primary-foreground"
                      : "border-border text-ink/80 hover:border-primary/45 hover:bg-primary/[0.04]"
                  )}
                >
                  {filter.label}
                  <span
                    aria-hidden
                    className={cn(
                      "font-mono-stat text-[0.6875rem]",
                      isActive ? "text-primary-foreground/75" : "text-ink/70"
                    )}
                  >
                    {total}
                  </span>
                </button>
              );
            })}
          </div>

          {/* One line at every width, so the rail never moves up or down. */}
          <p className="mt-4 min-h-6 text-sm text-ink/70">{active.blurb}</p>
        </div>

        <div
          ref={railRef}
          role="group"
          aria-label={`${active.label} reviews`}
          tabIndex={0}
          className={cn(
            "mt-6 -mx-1 overflow-x-auto px-1 sm:mt-8",
            RAIL_HEIGHT,
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          )}
        >
          <ul
            key={active.id}
            className="flex h-full snap-x snap-mandatory items-stretch gap-4 sm:gap-5"
          >
            {active.reviews.map((review, index) => (
              <li
                key={review.id}
                style={
                  hasSwitched
                    ? { animationDelay: `${Math.min(index, 6) * 45}ms` }
                    : undefined
                }
                className={cn(
                  "flex",
                  CARD_SIZE,
                  hasSwitched &&
                    "motion-safe:animate-[fade-up_0.5s_var(--ease-expo-out)_both]"
                )}
              >
                <blockquote className="tile flex h-full w-full flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <StarRating count={review.rating} />
                    <span className="font-mono-stat text-[0.6875rem] text-muted-foreground">
                      {review.relativeDate}
                    </span>
                  </div>

                  <p className="mt-4 line-clamp-6 text-[0.9375rem] leading-relaxed text-foreground/90 sm:line-clamp-7">
                    &ldquo;{review.quote}&rdquo;
                  </p>

                  <footer className="rule mt-auto flex items-center gap-3 pt-4">
                    <Avatar name={review.author} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {review.author}
                      </p>
                      <p className="truncate text-[0.75rem] text-muted-foreground">
                        {review.role ?? "Verified Google review"}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              </li>
            ))}

            {/*
              Closes every rail at the same height as a card, which is also
              what keeps a one-review segment from reading as a dead end.
            */}
            <li
              style={
                hasSwitched
                  ? {
                      animationDelay: `${
                        Math.min(active.reviews.length, 6) * 45
                      }ms`,
                    }
                  : undefined
              }
              className={cn(
                "flex",
                CARD_SIZE,
                hasSwitched &&
                  "motion-safe:animate-[fade-up_0.5s_var(--ease-expo-out)_both]"
              )}
            >
              <Link
                href={GOOGLE_MAPS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="tile-flat group/card flex h-full w-full flex-col justify-between border-dashed p-5 transition-colors hover:border-primary/45 hover:bg-primary/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-6"
              >
                <Image
                  src="/badges/google-g.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6"
                />
                <span className="font-display text-lg leading-snug text-balance">
                  All {googleReviewStats.count} reviews, unedited, on our Google
                  profile
                </span>
                <span className="link-arrow inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Open Google Maps
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </SiteShell>
    </section>
  );
}
