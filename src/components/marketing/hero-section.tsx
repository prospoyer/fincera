import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

const { hero } = storyBeats;

/**
 * The hero: one centred column on the navy sheet.
 *
 * The ruled, numbered form grammar that briefly lived here has gone. Line
 * numbers down the margin and a printed form id read as an invented technical
 * apparatus rather than as anything a visitor could use — the numbers pointed
 * at nothing, and a made-up document code is decoration wearing a uniform.
 * What survives from it is the part that was doing real work: the navy ground,
 * the single gold rule under the tagline, and the hairline that closes the
 * block above the fold.
 *
 * Centred, because with the margin apparatus gone there is nothing left to
 * align a left edge to, and the tagline is a statement about the firm rather
 * than a label for something beside it.
 *
 * The `h1` has no entrance. `motion-safe-fade-up` fills from opacity 0, and an
 * element whose first paint is transparent is disqualified as an LCP candidate
 * for the life of the page — that is how this hero once measured 11.6s. The
 * animated half of the tagline is a rule underneath it, wiped with a
 * transform, which touches neither paint nor layout.
 */
export function HeroSection() {
  return (
    <section
      className="return-ambient relative flex min-h-[calc(100svh-4.25rem)] flex-col overflow-hidden lg:min-h-svh"
      aria-label="Introduction"
    >
      {/* The bar is fixed and rendered by the layout, so the hero pays for it in padding. */}
      <SiteShell className="relative z-2 flex flex-1 items-center py-10 pb-14 sm:py-14 lg:py-16">
        <div className="mx-auto w-full max-w-4xl text-center">
          <h1 className="display-xl font-display text-balance">
            {hero.titleLead}{" "}
            <span className="relative inline-block whitespace-nowrap">
              {hero.titleAccent}
              <svg
                viewBox="0 0 200 8"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
                className="tagline-rule absolute inset-x-0 -bottom-1 h-[0.14em] w-full overflow-visible"
              >
                <path
                  d="M1 5.4 C48 1.6, 104 1.2, 199 4.2"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </h1>

          <p className="return-soft mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed sm:mt-8 lg:text-lg 2xl:text-xl">
            {hero.body}
          </p>

          <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
            <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
              <Link href="/book">
                {hero.callLabel}
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="cta-lg" variant="quiet-ink" className="w-full sm:w-auto">
              <Link href="/#tools">Free books health check</Link>
            </Button>
          </div>

        </div>
      </SiteShell>
    </section>
  );
}
