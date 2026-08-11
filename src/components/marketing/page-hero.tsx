import type { ReactNode } from "react";
import { CredentialsMarquee } from "@/components/marketing/credentials-marquee";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  description: string;
  children?: ReactNode;
  /**
   * Page-specific panel shown beside the headline. Carries that route's own
   * data — the services index, what sets a rate, the review spread — so the
   * viewport-height hero holds substance rather than empty space.
   */
  aside?: ReactNode;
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
  aside,
  wideTitle = false,
  showCredentials = true,
}: PageHeroProps) {
  return (
    <>
      <section className="hero-ambient relative flex min-h-[calc(100svh-4.25rem)] flex-col overflow-hidden border-b border-border py-0 pb-14 sm:pb-20 lg:min-h-svh lg:py-24">
        <SiteHeader />
        <SiteShell className="flex flex-1 flex-col justify-center">
          <div
            className={cn(
              aside && "grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
            )}
          >
            <div className={cn(aside && "lg:col-span-7")}>
              <h1
                className={cn(
                  "display-xl font-display",
                  aside ? "max-w-2xl" : wideTitle ? "max-w-5xl" : "max-w-4xl"
                )}
              >
                {title}
              </h1>
              <p
                className={cn(
                  "mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl",
                  aside ? "max-w-xl" : "max-w-2xl lg:max-w-3xl"
                )}
              >
                {description}
              </p>
              {children ? <div className="mt-8">{children}</div> : null}
            </div>

            {aside ? <div className="lg:col-span-5">{aside}</div> : null}
          </div>
        </SiteShell>
      </section>
      {showCredentials ? (
        <CredentialsMarquee variant="strip" className="border-t-0" />
      ) : null}
    </>
  );
}
