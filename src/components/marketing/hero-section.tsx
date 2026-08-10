import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { statLine, storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { RotatingHeadline } from "@/components/motion/rotating-headline";
import { Parallax } from "@/components/motion/parallax";
import { CloseReportCard } from "@/components/marketing/close-report-card";
import { CredentialsMarquee } from "@/components/marketing/credentials-marquee";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";

const { hero } = storyBeats;

export function HeroSection() {
  return (
    <>
      {/*
        The hero fills exactly one viewport so the next band never peeks.
        Mobile subtracts both the header and the fixed CTA bar; lg only the
        header, since the CTA bar is hidden there. min-h, not h: on a very
        short viewport the content still grows rather than being clipped.
      */}
      <section
        className="relative flex min-h-[calc(100svh-4.5rem-4.25rem)] flex-col overflow-hidden hero-ambient lg:min-h-[calc(100svh-5rem)]"
        aria-label="Introduction"
      >
        <SiteShell className="relative flex flex-1 items-center py-6 sm:py-12 lg:py-16">
          <div className="grid w-full items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-20">
            <div className="w-full min-w-0 lg:col-span-7">
              <h1 className="display-xl motion-safe-fade-up font-display [animation-delay:80ms]">
                {hero.title}
                <RotatingHeadline
                  phrases={hero.titleRotating}
                  className="mt-1.5 text-muted-foreground"
                />
              </h1>

              <p className="motion-safe-fade-up mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground [animation-delay:160ms] sm:mt-6 sm:text-lg">
                {hero.body}
              </p>

              <div className="motion-safe-fade-up mt-6 flex w-full flex-col gap-3 [animation-delay:240ms] sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <Magnetic className="w-full sm:w-auto">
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
                </Magnetic>
                <Button
                  asChild
                  variant="quiet"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <Link href="/services">See what we run</Link>
                </Button>
              </div>

              {/* Below lg these move out of the hero so it stays one screen. */}
              <ul className="motion-safe-fade-up rule mt-10 hidden gap-4 pt-7 [animation-delay:280ms] lg:grid lg:max-w-xl">
                {hero.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-snug text-muted-foreground sm:text-base"
                  >
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/25"
                      aria-hidden
                    >
                      <Check
                        className="h-3 w-3 text-primary"
                        strokeWidth={3}
                      />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/*
              Photograph and report card are stacked deliberately: the card
              overlaps the image so the composition reads as one object rather
              than two panels side by side.
            */}
            <div className="motion-safe-fade-up relative w-full min-w-0 [animation-delay:200ms] lg:col-span-5">
              <div className="relative ml-auto aspect-2/1 w-full max-w-lg overflow-hidden border border-ink/15 sm:aspect-4/3 lg:max-w-none lg:aspect-4/5">
                {/* Drifts against the scroll to give the composition depth.
                    Skipped under reduced motion and on coarse pointers. */}
                <Parallax className="absolute inset-0" distance={40}>
                  <Image
                    src="/images/hero.jpg"
                    alt="Modern New York loft office at dusk with a conference table and city lights beyond floor-to-ceiling windows"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(min-width: 1024px) 48vw, 100vw"
                  />
                </Parallax>
                <div
                  className="absolute inset-0 bg-linear-to-tr from-ink/55 via-ink/10 to-transparent"
                  aria-hidden
                />
              </div>

              {/* Hangs off the photo's left edge, but only into the column
                  gap — reaching further covered the hero bullet text. Hidden
                  below lg, where it reappears under the hero instead. */}
              <CloseReportCard className="relative z-10 hidden lg:absolute lg:-bottom-10 lg:-left-6 lg:block lg:w-[20rem] xl:-left-12 xl:w-[23rem]" />
            </div>
          </div>
        </SiteShell>
      </section>

      {/*
        Mobile home for the bullets and the close card. They are lifted out of
        the hero so it fits one screen, but the content itself is not dropped.
      */}
      <div className="border-b border-border lg:hidden">
        <SiteShell className="py-10">
          <ul className="grid gap-4">
            {hero.bullets.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-snug text-muted-foreground"
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/25"
                  aria-hidden
                >
                  <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <CloseReportCard className="mt-8" />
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
