import type { ReactNode } from "react";
import { CredentialsMarquee } from "@/components/marketing/credentials-marquee";
import { SiteShell } from "@/components/marketing/site-shell";

type PageHeroProps = {
  title: string;
  description: string;
  children?: ReactNode;
  /** Wider title measure for longer headlines. */
  wideTitle?: boolean;
  /** Show credential logo strip below intro (default on interior pages). */
  showCredentials?: boolean;
};

/**
 * Shared interior-page hero.
 *
 * Fills one viewport, matching the homepage: the next band sits exactly at
 * the fold so the first scroll reveals it rather than showing a sliver of it
 * on load. Mobile subtracts the header and the fixed CTA bar; lg subtracts
 * only the header, since the bar is hidden there.
 *
 * min-h rather than h, and justify-center rather than a fixed offset, so a
 * short viewport or a long headline grows the section instead of clipping it.
 */
export function PageHero({
  title,
  description,
  children,
  wideTitle = false,
  showCredentials = true,
}: PageHeroProps) {
  return (
    <>
      <section className="hero-ambient relative flex min-h-[calc(100svh-4.5rem-4.25rem)] flex-col justify-center overflow-hidden border-b border-border py-14 sm:py-20 lg:min-h-[calc(100svh-5rem)] lg:py-24">
        <SiteShell>
          <div>
            <h1
              className={
                wideTitle
                  ? "display-xl max-w-5xl font-display"
                  : "display-xl max-w-4xl font-display"
              }
            >
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:max-w-3xl lg:text-xl">
              {description}
            </p>
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
        </SiteShell>

        {/*
          The hero now fills the viewport, so the page needs to say that more
          exists below the fold. Absolute rather than in flow, so it sits at
          the bottom edge without pulling the centred content upward.
        */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex"
          aria-hidden
        >
          <span className="flex flex-col items-center gap-2">
            <span className="eyebrow text-muted-foreground/70">Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-border">
              <span className="animate-scroll-cue absolute inset-x-0 top-0 block h-4 bg-primary" />
            </span>
          </span>
        </div>
      </section>
      {showCredentials ? (
        <CredentialsMarquee variant="strip" className="border-t-0" />
      ) : null}
    </>
  );
}
