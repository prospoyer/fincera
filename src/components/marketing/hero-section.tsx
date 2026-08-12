import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { statLine, storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { CloseReportCard } from "@/components/marketing/close-report-card";
import { CredentialsMarquee } from "@/components/marketing/credentials-marquee";
import { SiteHeader } from "@/components/marketing/site-header";
import { Button } from "@/components/ui/button";

const { hero } = storyBeats;

/**
 * The hero, on the brand's own navy.
 *
 * The previous version was near-white with a drawn month behind it. The
 * drawing has gone at the client's request, and taking it away exposed how
 * much work it had been doing: without it the band was a headline floating in
 * paper. Rather than replace one background graphic with another, the whole
 * band moved onto `#013F5C` — the navy sampled from the logo. That does three
 * things a graphic could not. It makes the first screen unmistakably Fincera's
 * rather than generically clean; it gives the gold somewhere to be a signal
 * instead of decoration; and it turns the close-report card into the only
 * light object on the screen, which is exactly where the eye should land.
 *
 * White on this navy measures 11.25:1 and the gold on it 6.62:1, so nothing
 * here is carried by a colour that cannot support the text sitting on it.
 *
 * The `h1` still has no entrance. `motion-safe-fade-up` fills from opacity 0,
 * and an element whose first paint is transparent is disqualified as an LCP
 * candidate for the life of the page — that is how this hero once measured
 * 11.6s. The animated part of the tagline is a rule underneath it, wiped with
 * a transform, which cannot touch paint or layout.
 */
export function HeroSection() {
  return (
    <>
      <section
        className="hero-navy grain relative flex min-h-[calc(100svh-4.25rem)] flex-col overflow-hidden lg:min-h-svh"
        aria-label="Introduction"
      >
        <SiteHeader onDark />

        <SiteShell className="relative z-2 flex flex-1 items-center py-6 pb-10 sm:py-10 lg:py-12">
          <div className="grid w-full items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-14 xl:gap-16">
            <div className="w-full min-w-0 md:col-span-7">
              <h1 className="display-xl font-display text-balance text-primary-foreground">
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

              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/75 sm:mt-7 lg:mt-8 lg:text-lg 2xl:max-w-2xl 2xl:text-xl">
                {hero.body}
              </p>

              <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center lg:mt-10">
                <Button
                  asChild
                  variant="gold"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <Link href="/book">
                    {hero.callLabel}
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </Button>
                {/*
                  The quiet variant is drawn for paper. On the navy it needs a
                  light hairline and a light label, so it is styled inline
                  rather than adding a fifth button variant used once.
                */}
                <Button
                  asChild
                  size="cta-lg"
                  variant="ghost"
                  className="w-full border border-primary-foreground/30 text-primary-foreground hover:border-primary-foreground/60 hover:bg-primary-foreground/8 hover:text-primary-foreground sm:w-auto"
                >
                  <Link href="/#tools">Free books health check</Link>
                </Button>
              </div>

              <p className="mt-5 flex items-center gap-2.5 text-sm text-primary-foreground/60">
                <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                {hero.callNote}
              </p>
            </div>

            {/*
              The only light object on the screen. It is what a client actually
              receives, so it earns the emphasis that a stock photograph in the
              same slot would have borrowed.
            */}
            <div className="hidden min-w-0 md:col-span-5 md:block">
              <CloseReportCard className="ml-auto w-full max-w-sm lg:max-w-none" />
            </div>
          </div>
        </SiteShell>
      </section>

      {/*
        Phones get the document immediately under the fold, on paper, so it
        reads as the first thing the site hands over rather than more hero.
      */}
      <div className="border-b border-border md:hidden">
        <SiteShell className="pt-6 pb-9">
          <CloseReportCard />
        </SiteShell>
      </div>

      {/*
        The facts run inline inside a sentence rather than as a four-up grid of
        oversized figures. Same claims, without the metric-tile template.
      */}
      <div className="surface-wash-deep border-b border-border">
        <SiteShell className="py-10 sm:py-12">
          <p className="max-w-4xl font-display text-lg leading-relaxed text-ink/75 sm:text-xl lg:text-2xl">
            {statLine.map((part) =>
              part.strong ? (
                <strong key={part.text} className="font-semibold text-ink">
                  {part.text}
                </strong>
              ) : (
                <span key={part.text}>{part.text}</span>
              )
            )}
          </p>
        </SiteShell>
      </div>

      <CredentialsMarquee />
    </>
  );
}
