import Image from "next/image";
import { trustBadges } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

/**
 * Credentials and controls, as distinct from ProofSection above, which carries
 * client outcomes and the live Google rating.
 *
 * The lede used to restate all four badges and hard-code "a 5.0 Google rating"
 * — a figure ProofSection already renders from `googleReviewStats` on the same
 * page. Saying it twice, once from live data and once from a literal, is how
 * the two drift apart.
 */
export function TrustSection() {
  return (
    <section className="section-pad" aria-labelledby="trust-heading">
      <SiteShell>
        <div className="max-w-3xl">
          <h2 id="trust-heading" className="display-lg font-display text-balance">
            What stands behind the work.
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Credentials, oversight, and controls you can check before you hand
            over a single login.
          </p>
        </div>

        {/*
          A real list, not motion-wrapped cards: `StaggerItem` renders a <div>,
          which would have put a <div> between <ul> and <li> and broken the
          grouping for assistive tech. Rules rather than tiles — the badges are
          already visually busy, and the page has card grids either side.

          Four across only from 1280: at 1024 a quarter-rail column left the
          body copy near 30 characters a line.
        */}
        <ul role="list" className="mt-12 grid gap-x-8 gap-y-10 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4">
          {trustBadges.map((badge) => {
            // Wordmarks and square marks cannot share a height without one of
            // them looking stranded; match optical size off the aspect ratio.
            const isWordmark = badge.width / badge.height >= 2;
            return (
              <li key={badge.title} className="rule flex flex-col pt-6">
                <div className="flex h-10 items-center">
                  <Image
                    src={badge.image}
                    // Decorative here: the heading immediately below names the
                    // credential, so alt text would announce it twice.
                    alt=""
                    width={badge.width}
                    height={badge.height}
                    className={cn(
                      "w-auto object-contain object-left",
                      isWordmark ? "h-7 max-w-[8.5rem]" : "h-10"
                    )}
                  />
                </div>
                <h3 className="mt-6 font-display text-lg text-balance">
                  {badge.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {badge.body}
                </p>
              </li>
            );
          })}
        </ul>
      </SiteShell>
    </section>
  );
}
