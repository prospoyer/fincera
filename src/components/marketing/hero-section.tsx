import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { statLine, storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { RotatingHeadline } from "@/components/motion/rotating-headline";
import { CloseReportCard } from "@/components/marketing/close-report-card";
import { CredentialsMarquee } from "@/components/marketing/credentials-marquee";
import { SiteHeader } from "@/components/marketing/site-header";
import { Button } from "@/components/ui/button";

const { hero } = storyBeats;

export function HeroSection() {
  return (
    <>
      {/*
        One viewport at every size. The header lives inside this section so
        both share a single ambient background and the next band always starts
        exactly at the fold.

        Four elements only — headline, who it is for, the two actions, and the
        document. An earlier version also carried a bullet list, but the card
        below already names the deliverables and the stat band already carries
        the figures, so it was the same promise stated a third time. Removing
        it is what lets the hero hold one screen from 375 to 1920 without
        gating content on viewport height.
      */}
      <section
        className="relative flex min-h-[calc(100svh-4.25rem)] flex-col overflow-hidden hero-ambient lg:min-h-svh"
        aria-label="Introduction"
      >
        <SiteHeader />

        <SiteShell className="relative flex flex-1 items-center py-4 pb-8 sm:py-8 lg:py-10">
          <div className="grid w-full items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-14 xl:gap-16">
            <div className="w-full min-w-0 md:col-span-7">
              <h1 className="display-xl motion-safe-fade-up font-display [animation-delay:80ms]">
                {hero.title}
                <RotatingHeadline
                  phrases={hero.titleRotating}
                  className="mt-1.5 text-muted-foreground"
                />
              </h1>

              <p className="motion-safe-fade-up mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground [animation-delay:160ms] sm:mt-6 lg:mt-8 lg:text-lg 2xl:max-w-2xl 2xl:text-xl">
                {hero.body}
              </p>

              <div className="motion-safe-fade-up mt-6 flex w-full flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:flex-wrap sm:items-center sm:mt-7 lg:mt-10">
                <Button
                  asChild
                  variant="gold"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <Link href="/book">
                    Free books health check
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="quiet"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <Link href="/services">See what we run</Link>
                </Button>
              </div>
            </div>

            {/*
              The document a client actually receives, in place of the stock
              photograph this replaced. Below md it moves under the hero so
              the first screen stays one screen.
            */}
            <div className="motion-safe-fade-up hidden min-w-0 [animation-delay:200ms] md:col-span-5 md:block">
              <CloseReportCard className="ml-auto w-full max-w-sm lg:max-w-none" />
            </div>
          </div>
        </SiteShell>
      </section>

      {/*
        Phones get the document immediately under the fold. Padding is kept
        tight on purpose: the hero already owns a full screen, so anything
        here should meet the reader the moment they start scrolling rather
        than after another band of white.
      */}
      <div className="border-b border-border md:hidden">
        <SiteShell className="pt-5 pb-8">
          <CloseReportCard />
        </SiteShell>
      </div>

      {/*
        The facts run inline inside a sentence rather than as a four-up grid
        of oversized figures. The claims are the same; the big-number/small-
        label metric template is not a structure this page earns.
      */}
      <div className="surface-ink-deep grain relative overflow-hidden">
        <SiteShell className="relative z-2 py-10 sm:py-12">
          <p className="max-w-4xl font-display text-lg leading-relaxed text-primary-foreground/80 sm:text-xl lg:text-2xl">
            {statLine.map((part) =>
              part.strong ? (
                <strong
                  key={part.text}
                  className="font-semibold text-primary-foreground"
                >
                  {part.text}
                </strong>
              ) : (
                <span key={part.text}>{part.text}</span>
              )
            )}
          </p>
        </SiteShell>
      </div>

      <CredentialsMarquee variant="strip" />
    </>
  );
}
