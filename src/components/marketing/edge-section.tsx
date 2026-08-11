import { edgePillars } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

/**
 * What holds on every engagement, as term-and-description rows.
 *
 * The layout is a definition list's, but the markup is not: `dt` forbids
 * heading content, and turning three named pillars into `dt`s would take
 * three `h3`s out of the page outline in exchange for list semantics nothing
 * consumes here. The rows stay articles with real headings.
 *
 * Three changes from the previous version, each of them a rule this project
 * has already written down:
 *
 * - `pillar.subtitle` ("The relationship", "The cadence", "The stack") was
 *   rendered as an eyebrow directly above each `h3`. That is the one banned
 *   pattern in the craft floor, and the subtitles only restated the titles
 *   they sat on, so they are gone rather than relocated.
 * - The intro used to enumerate all three pillars before the reader reached
 *   them ("a person who owns your books, a close date you can plan around,
 *   and the software your team already opens") and opened with a hard-coded
 *   "Three things". It now says the one thing the list does not.
 * - The sticky 5/7 split was the fourth section on this page using that exact
 *   scaffold. Full-width rows with the term on the left read faster, cut the
 *   section's height by roughly a third at desktop widths, and give the band
 *   its own shape.
 *
 * No entrance beyond the heading wipe: the band immediately above staggers
 * its rows, and two staggered lists in a row is the identical-entrance
 * problem the design notes call out.
 */
export function EdgeSection() {
  return (
    <section className="section-pad" aria-labelledby="edge-heading">
      <SiteShell>
        <div className="max-w-3xl">
          <h2 id="edge-heading" className="display-lg font-display">
            A dedicated bookkeeper.
            <span className="block text-muted-foreground">
              A CPA on every close.
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Scope changes from one client to the next. These parts of the
            arrangement do not.
          </p>
        </div>

        {/*
          Term column is fixed and the description takes the remainder, capped
          so the prose never runs to the full rail on a wide monitor. The rule
          still spans the row, which is what holds the composition together
          once the text stops short of the right edge.
        */}
        <div className="mt-12 sm:mt-16">
          {edgePillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rule grid gap-y-3 py-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-x-10 md:py-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-x-16 xl:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]"
            >
              <h3 className="font-display text-xl text-balance sm:text-2xl">
                {pillar.title}
              </h3>
              <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground lg:text-lg">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </SiteShell>
    </section>
  );
}
