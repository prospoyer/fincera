"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import {
  GOOGLE_MAPS_REVIEWS_URL,
  googleReviews,
  googleReviewStats,
} from "@/lib/google-reviews";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

/*
  Proof, one client at a time, by the kind of work they came for.

  Two things this deliberately does not do.

  It does not claim the reviewer works in the industry whose tab is open. The
  tabs name the five industries the firm specialises in, and the quote under
  each is the closest fit among the real Google reviews, with the reviewer's
  own stated role printed verbatim underneath. Only nonprofits and small and
  medium businesses have a review from that kind of business. Property
  management, law firms and PE/VC-backed businesses show the nearest one until
  a review from that kind of client exists — each is marked below. Where someone never said what they run, the
  card says "Verified Google review" and nothing more. Filing a real person
  under an industry they never claimed would be inventing evidence, which is the
  one thing a proof section must not do.

  It does not print how many reviews there are. The link out carries that job,
  and a visitor who wants the full set gets the whole profile rather than a
  number that reads small.

  Quotes are otherwise verbatim. Several name Stellar Accounting, the firm's
  previous name, and that one word is substituted in square brackets — the
  ordinary editorial convention — rather than silently rewritten, so a real
  review is never passed off as saying something it did not say.
*/

/** How long an industry holds before the section moves on, in milliseconds. */
const DWELL = 6000;

type Industry = {
  id: string;
  label: string;
  /** What the firm does for this kind of business, drawn from services it sells. */
  capabilities: string[];
  /** Author of the closest real review. Never presented as being in this industry. */
  reviewAuthor: string;
};

const INDUSTRIES: Industry[] = [
  {
    id: "property-management",
    label: "Property management",
    /*
      AppFolio and Buildium named first. Property managers run their books in
      them, and a firm that seems to know only QuickBooks is the one they close
      the tab on.
    */
    capabilities: [
      "Books kept in AppFolio or Buildium",
      "Owner statements and draws",
      "Trust accounts reconciled",
    ],
    // No review from a property manager yet. Closest fit: a catch-up project
    // that became the client's full accounting function.
    reviewAuthor: "Rafay Ashraf",
  },
  {
    id: "nonprofits",
    label: "Nonprofits",
    capabilities: [
      "Fund accounting that holds",
      "Restriction tracking",
      "Board and Form 990 pack",
    ],
    // A nonprofit President & CEO, in their own words.
    reviewAuthor: "Arthur and Tracy Cutler",
  },
  {
    id: "law-firms",
    label: "Law firms",
    capabilities: [
      "Client trust accounts reconciled",
      "Receivables followed up, oldest first",
      "Partner draws tracked cleanly",
    ],
    // No review from a law firm yet. Closest fit: a team that got its time
    // back once someone else kept the records current.
    reviewAuthor: "Michael Spooner",
  },
  {
    id: "small-medium",
    label: "Small & medium businesses",
    capabilities: [
      "A close date you can plan around",
      "One dedicated bookkeeper",
      "Reviewed before you see it",
    ],
    // "I am a small business", stated in the review.
    reviewAuthor: "Ron Waltz",
  },
  {
    id: "pe-vc-backed",
    label: "PE/VC-backed",
    capabilities: [
      "Accrual books that pass diligence",
      "Board and investor reporting",
      "Runway and cash forecasting",
    ],
    // No review from a PE/VC-backed company yet. Closest fit: one person
    // managing five companies, who handed over two more after the first.
    reviewAuthor: "Robert Kurland",
  },
];

/*
  Two substitutions, both in brackets.

  Several reviewers wrote "Stellar Accounting", which is what the firm was
  called when they wrote it. Silently swapping that for "Fincera" would edit a
  real person's words while still calling the result a verbatim Google review.
  Square brackets are the ordinary convention for an editorial substitution:
  the reader can see the word was changed, the sentence still says what the
  reviewer meant, and nothing is passed off as something it is not.

  The other bracketed substitution — the founder's name, removed at his
  request — is stored in `google-reviews.ts` instead of being applied here,
  because this is a client component and an unsubstituted string would ship in
  the bundle. Same convention, done one step earlier.
*/
function displayQuote(quote: string) {
  return quote.replace(/Stellar Accounting|Stellar/g, "[Fincera]");
}

function initialsOf(name: string) {
  return name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

export function ProofSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const industry = INDUSTRIES[activeIndex]!;
  const review = googleReviews.find(
    (item) => item.author === industry.reviewAuthor
  );

  /* Start the clock when the section arrives, not on mount. */
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setAutoplay(true);
        }
        observer.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(
      () => setActiveIndex((i) => (i + 1) % INDUSTRIES.length),
      DWELL
    );
    return () => window.clearTimeout(id);
  }, [autoplay, activeIndex]);

  /*
    Picking an industry moves the rail to it and lets it carry on from there,
    rather than ending autoplay for the session. Only `activeIndex` changes,
    and the dwell effect above depends on it, so the clock restarts from the
    industry just chosen. Autoplay is re-timed here, never armed — under
    `prefers-reduced-motion` it stays false and a click will not start motion.
  */
  function choose(index: number) {
    setActiveIndex(index);
  }

  function select(index: number) {
    const next = (index + INDUSTRIES.length) % INDUSTRIES.length;
    choose(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        select(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        select(index - 1);
        break;
      case "Home":
        event.preventDefault();
        select(0);
        break;
      case "End":
        event.preventDefault();
        select(INDUSTRIES.length - 1);
        break;
    }
  }

  return (
    <section
      id="reviews"
      aria-labelledby="proof-heading"
      className="section-pad scroll-mt-8"
      style={{ background: "var(--return-ground)" }}
    >
      <SiteShell>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="proof-heading"
            className="display-lg font-display text-balance text-white"
          >
            {/*
              Not "Sorted by the kind of business behind them." Three of the
              five tabs show the closest real review rather than one from that
              industry, so a heading promising the quotes were sorted by who
              wrote them was the one claim on this band the reviews could not
              back.
            */}
            What clients say about working with us.
          </h2>
          <p className="mx-auto mt-5 max-w-[56ch] text-pretty text-base leading-relaxed text-white/60 sm:text-lg">
            Every quote is a client&rsquo;s own words from our Google Business
            Profile. Anything in square brackets is ours, not theirs &mdash; our
            previous brand name, and a name we were asked to leave off the
            site. Same team, same service.
          </p>
        </div>

        {/* ── Industries ───────────────────────────────────────────────── */}
        <div
          role="tablist"
          aria-label="Industries"
          className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 sm:mt-14 sm:gap-x-12"
        >
          {INDUSTRIES.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                role="tab"
                type="button"
                id={`industry-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls="industry-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => choose(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "font-display relative min-h-11 px-1 pb-3 text-sm tracking-[0.08em] uppercase transition-colors duration-300 sm:text-base",
                  "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/50",
                  isActive ? "text-accent" : "text-white/45 hover:text-white/80"
                )}
              >
                {item.label}
                {/* The rule under the live industry, wiped in rather than snapped. */}
                {/*
                  The rule is also the dwell timer: while autoplay runs it
                  sweeps across the live tab and lands exactly as the section
                  moves on, so the highlight and the countdown are one thing.
                  Re-keyed per change so it always starts from empty.
                */}
                <span
                  key={`${item.id}-${activeIndex}-${autoplay}`}
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent",
                    !isActive && "scale-x-0 transition-transform duration-300",
                    isActive && autoplay && "tab-sweep",
                    isActive && !autoplay && "scale-x-100 transition-transform duration-300"
                  )}
                  style={
                    isActive && autoplay
                      ? ({ "--tab-dwell": `${DWELL}ms` } as React.CSSProperties)
                      : undefined
                  }
                  aria-hidden
                />
              </button>
            );
          })}
        </div>

        {/* ── The card ─────────────────────────────────────────────────── */}
        <div
          id="industry-panel"
          role="tabpanel"
          aria-labelledby={`industry-tab-${industry.id}`}
          ref={sectionRef}
          className="relative mx-auto mt-12 max-w-6xl sm:mt-14"
        >
          {/*
            The capabilities run as one gold line above the card rather than
            floating around it. Scattered pills fought the card for attention
            and forced the quote into a narrow column to make room; a single
            horizontal rank reads as a caption to the industry above it and
            gives the card its full width back.
          */}
          <ul
            className="mb-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4"
            aria-label={`What we do for ${industry.label}`}
          >
            {industry.capabilities.map((capability) => (
              <li
                key={capability}
                className="rounded-full border border-accent/35 bg-accent/10 px-4 py-1.5 text-xs whitespace-nowrap text-accent sm:text-sm"
              >
                {capability}
              </li>
            ))}
          </ul>

          {/*
            A wide card, not a tall one: the attribution sits in its own column
            beside the quote instead of stacked under it, so the quote gets a
            proper measure and the box lands as a horizontal block. Minimum
            height is fixed so switching industry cannot move the page — the
            longest quote sets the box and the shortest leaves air rather than
            collapsing everything beneath it.
          */}
          <figure className="standard-plate relative flex min-h-[19rem] flex-col gap-8 rounded-[3px] px-7 py-12 sm:min-h-[17rem] sm:px-12 sm:py-14 lg:flex-row lg:items-center lg:gap-16 lg:px-16">
            {/* Attribution column. */}
            <figcaption className="flex shrink-0 items-center gap-4 lg:w-52 lg:flex-col lg:items-start lg:gap-5">
              {/*
                An initials disc, not a photograph. The firm has no
                permissioned client portraits, and a stock face beside a real
                person's words would be inventing a client. The ring breathes
                so the placeholder reads as deliberate rather than as an image
                that failed to load.
              */}
              <span
                className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-accent text-base text-accent motion-safe:animate-pulse-ring-slow lg:h-16 lg:w-16 lg:text-lg"
                aria-hidden
              >
                {initialsOf(industry.reviewAuthor)}
              </span>

              <span className="min-w-0">
                <span className="flex gap-1 pb-2" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-3.5 w-3.5 fill-accent text-accent"
                      aria-hidden
                    />
                  ))}
                </span>
                <span className="font-display block text-base text-white">
                  {review?.author}
                </span>
                <span className="mt-0.5 block text-sm text-white/55">
                  {review?.role ?? "Verified Google review"}
                </span>
              </span>
            </figcaption>

            <blockquote className="lg:border-l lg:border-white/12 lg:pl-16">
              <p className="font-display max-w-[60ch] text-pretty text-lg leading-snug text-balance text-white sm:text-xl lg:text-[1.6rem] lg:leading-[1.4]">
                &ldquo;{review ? displayQuote(review.quote) : ""}&rdquo;
              </p>
            </blockquote>
          </figure>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:mt-12">
          <span className="font-mono-stat text-sm text-white/70">
            {googleReviewStats.rating.toFixed(1)} on Google
          </span>
          <a
            href={GOOGLE_MAPS_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/40 px-6 text-sm text-accent transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/50"
          >
            Read all reviews
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </SiteShell>
    </section>
  );
}
