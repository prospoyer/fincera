import type { ReactNode } from "react";
import { TrustLanesSection } from "@/components/marketing/trust-lanes-section";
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
  /**
   * How much room the hero takes. Three shapes exist on this site and one
   * boolean was trying to name all of them.
   *
   * - `viewport` reserves a full screen, the way the home page does. Right
   *   where the fold is doing work and the hero has an `aside` to fill it.
   * - `index` is the about page's shape: sized by its own content, on generous
   *   padding, with the logo rails landing just past the fold. The correct
   *   default for an interior page whose content starts immediately below.
   * - `article` is shorter again. An article hero has one job, name the piece,
   *   and every pixel of navy above the first paragraph is a pixel the reader
   *   has to scroll past to reach what they came for.
   */
  height?: "viewport" | "index" | "article";
};

/*
  Padding per shape. `index` matches the about page exactly, which is the whole
  point of it — interior pages should not each invent their own opening.
*/
const HEIGHTS = {
  viewport:
    "min-h-[calc(100svh-4.25rem)] pt-28 pb-14 sm:pb-20 lg:min-h-svh lg:py-24 lg:pt-32",
  /*
    The floor is what makes the rails land just past the fold rather than
    inside it. About reaches that height on the strength of a very long
    headline; an index page with a short one would otherwise stop 200px
    short and show a band of logos above the fold, which is the opposite of
    the intended opening. Content still grows the box past the floor.
  */
  index:
    "pt-28 pb-20 sm:pt-32 sm:pb-24 lg:min-h-[calc(100svh-4.75rem)] lg:pt-40 lg:pb-28",
  article: "pt-28 pb-14 sm:pb-20 lg:py-24 lg:pt-32",
} as const;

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
  height = "viewport",
}: PageHeroProps) {
  return (
    /*
      The same navy stack the homepage and about page open with: hero and logo
      rails in one wrapper, sharing a single gradient and one ruling, so every
      route opens identically instead of the interior pages carrying a paler
      variant of the idea.
    */
    <div className="navy-stack">
      <section
        className={cn(
          "relative flex flex-col overflow-hidden",
          HEIGHTS[height]
        )}
      >
        <SiteShell className="relative z-2 flex flex-1 flex-col justify-center">
          {/*
            Centred when there is nothing beside it, matching the homepage.

            A page with an aside is a two-column composition and has to stay
            left-aligned — `book` and `pricing` both carry one. Everything else
            opens the way the homepage does, which is the point: the reader
            should not be able to tell which route they landed on from the
            shape of the first screen.
          */}
          <div
            className={cn(
              aside
                ? "grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
                : "mx-auto w-full text-center"
            )}
          >
            <div className={cn(aside && "lg:col-span-7")}>
              <h1
                className={cn(
                  "display-xl font-display text-balance text-white",
                  aside
                    ? "max-w-2xl"
                    : cn("mx-auto", wideTitle ? "max-w-5xl" : "max-w-4xl")
                )}
              >
                {title}
              </h1>
              <p
                className={cn(
                  "mt-6 text-pretty text-base leading-relaxed text-white/70 sm:mt-8 sm:text-lg lg:text-xl",
                  aside ? "max-w-xl" : "mx-auto max-w-[62ch]"
                )}
              >
                {description}
              </p>
              {children ? (
                <div
                  className={cn(
                    "mt-9",
                    !aside && "flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
                  )}
                >
                  {children}
                </div>
              ) : null}
            </div>

            {aside ? <div className="lg:col-span-5">{aside}</div> : null}
          </div>
        </SiteShell>
      </section>
      {/*
        The real logo rail, not the old credentials strip. That strip rendered
        an empty list item for every mark without an image file on disk, which
        is why interior pages showed a row of bare bullets under two labels.
      */}
      {showCredentials ? <TrustLanesSection /> : null}
    </div>
  );
}
