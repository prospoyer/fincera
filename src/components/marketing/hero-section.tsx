import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { SiteHeader } from "@/components/marketing/site-header";
import { Button } from "@/components/ui/button";

const { hero } = storyBeats;

/**
 * The hero: one centred column, and nothing else.
 *
 * The document card that used to sit on the right has moved to its own band
 * below, where it gets room to be read rather than glanced at. Losing it also
 * lets the headline centre, which is what the tagline wanted all along — it is
 * a statement about the firm, not a label for something beside it.
 *
 * With no second column the type can run larger and the first screen holds one
 * idea. Everything that used to compete for the fold — the stat sentence, the
 * credentials strip, the platform rail — is now in the single lanes band that
 * follows, so the hero is the only thing above it.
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
      className="hero-ambient relative flex min-h-[calc(100svh-4.25rem)] flex-col overflow-hidden lg:min-h-svh"
      aria-label="Introduction"
    >
      <SiteHeader />

      <SiteShell className="relative z-2 flex flex-1 items-center py-8 pb-12 sm:py-12 lg:py-16">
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

          <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:mt-8 lg:text-lg 2xl:text-xl">
            {hero.body}
          </p>

          <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
            <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
              <Link href="/book">
                {hero.callLabel}
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="quiet" size="cta-lg" className="w-full sm:w-auto">
              <Link href="/#tools">Free books health check</Link>
            </Button>
          </div>

          <p className="mx-auto mt-6 flex max-w-sm items-start justify-center gap-2.5 text-left text-sm text-muted-foreground sm:max-w-none sm:items-center sm:text-center">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary sm:mt-0" aria-hidden />
            <span>{hero.callNote}</span>
          </p>
        </div>
      </SiteShell>
    </section>
  );
}
