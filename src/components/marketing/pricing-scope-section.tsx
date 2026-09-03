import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  engagementTiers,
  pricingFactors,
  pricingPreview,
} from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

/**
 * What an engagement covers, and what moves the number — without a number.
 *
 * The firm does not sell packages, so there is no list price to publish. An
 * earlier version of this page carried a "from $499" table, which advertised a
 * product that does not exist and asserted that figure to search engines as a
 * live offer. What replaces it is the two things a visitor actually needs
 * before a call: the shape of engagement that sounds like them, and the five
 * things that set the rate, so the quote they get later is not a surprise.
 *
 * ── The two registers ────────────────────────────────────────────────────
 *
 * Shapes as tiles, drivers as a rail — two different objects, because they
 * answer two different questions. The earlier version set both as ruled
 * columns, which made "what you get" and "what it depends on" look like two
 * halves of one table, and the whole band flattened into rules and grey text.
 *
 * The tiles are the page's own: `.tile` with its paper grain and 3px radius, a
 * gold hairline across the top and `card-lift` on hover — the same vocabulary
 * the team cards use, so this band belongs to the site rather than to a
 * pricing-page convention. The hairline is the same gold on all three and no
 * column is promoted: `highlighted` on the Growth tier is deliberately still
 * ignored, because a highlighted middle column implies a recommendation that
 * depends on books nobody has looked at yet.
 *
 * The drivers are a single ruled rail, five cells wide, each carrying the unit
 * it is counted in above its explanation. The measure is the point: it says
 * what would be counted — "lines / month" — without a figure ever being
 * asserted, which is the honest version of a price table.
 *
 * Air does the work here rather than a container. An earlier pass put the
 * whole argument inside one navy plate and it read as a wall; the tiles and
 * the rail are separated by a full step of the section's own rhythm instead,
 * so the two registers stay legible as two.
 *
 * The band stays on paper. It sits between two `--return-ground` bands (the
 * reviews above, the FAQ below) with gold ones beyond them, so painting this
 * one navy or gold would collapse three bands into one long stretch and cost
 * the page the alternation that tells a reader they have moved on.
 */
export function PricingScopeSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="surface-paper section-pad scroll-mt-8"
    >
      <SiteShell>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="pricing-heading"
            className="display-lg font-display text-balance"
          >
            {pricingPreview.title}
          </h2>
          <p className="mx-auto mt-6 max-w-[62ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {pricingPreview.subtitle}
          </p>
        </div>

        {/* ── The shapes an engagement takes ───────────────────────────── */}
        {/*
          Subgrid, so the four registers line up across all three tiles.

          The descriptions are two lines in one column and three in another, so
          with each tile laying itself out independently the rule above the
          feature list sat at a different height in every column — three
          near-identical cards failing to agree on one line is the kind of
          thing a reader feels before they can name it. Sharing the parent's
          rows instead means the name, the scope, the description and the
          feature list each occupy one row measured across the row of tiles.
        */}
        <ul className="mt-14 grid gap-5 sm:mt-20 sm:gap-6 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_1fr] lg:gap-y-0">
          {engagementTiers.map((tier) => (
            <li
              key={tier.name}
              className="tile card-lift flex flex-col p-7 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:p-8"
              /*
                The same 3px gold hairline on each. Equal weight is the claim:
                which shape fits is a question about the books, not a
                recommendation the firm can make from here.
              */
              style={{ borderTop: "3px solid var(--accent)" }}
            >
              <h3 className="font-display text-2xl sm:text-[1.75rem]">
                {tier.name}
              </h3>
              <p className="mt-2 text-sm text-primary">{tier.scope}</p>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                {tier.description}
              </p>

              <ul className="mt-7 space-y-3 border-t border-border pt-7">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 text-sm leading-relaxed text-foreground/80"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        {/* ── What actually moves the number ───────────────────────────── */}
        <div className="mt-20 flex flex-col gap-y-8 sm:mt-28 lg:flex-row lg:items-end lg:justify-between lg:gap-x-16">
          <div>
            <h3 className="font-display text-2xl text-balance sm:text-[1.75rem]">
              Five things set the rate.
            </h3>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted-foreground">
              We walk all five on the health check, and the flat monthly number
              that comes out of it does not move unless the work does.
            </p>
          </div>

          <Button
            asChild
            variant="gold"
            size="cta"
            className="shrink-0 self-start lg:self-auto"
          >
            <Link href="/book">
              Get your number
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/*
          One rail, five cells. Ruled top and bottom with the cells divided by
          hairlines — vertical once there is room to sit them abreast,
          horizontal below that, which is the same rail folded rather than a
          second layout.
        */}
        <ol className="mt-10 grid divide-y divide-border border-y border-border sm:mt-12 sm:grid-cols-2 sm:divide-x lg:grid-cols-3 xl:grid-cols-5">
          {pricingFactors.map((factor, index) => (
            <li
              key={factor.title}
              className="flex flex-col py-7 sm:px-6 sm:first:pl-0 xl:last:pr-0"
            >
              <span className="font-mono-stat text-sm text-accent" aria-hidden>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4 className="font-display mt-3 text-base text-balance sm:text-lg">
                {factor.title}
              </h4>
              {/*
                The unit, in the voice the site reserves for measurement. It
                names what would be counted, which is the closest thing to a
                figure this section can honestly print.
              */}
              <p className="font-mono-stat mt-2 text-xs text-primary/75">
                {factor.measure}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {factor.body}
              </p>
            </li>
          ))}
        </ol>
      </SiteShell>
    </section>
  );
}
