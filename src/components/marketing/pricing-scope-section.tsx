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
 * Scopes as ruled columns rather than pricing cards. A three-card price table
 * with the prices removed still reads as a price table, and the middle one
 * being "highlighted" implies a recommendation the firm has not made — the
 * right engagement depends on the books, which is the whole argument.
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
        <ul className="mt-14 grid border-t border-border sm:mt-20 lg:grid-cols-3">
          {engagementTiers.map((tier) => (
            <li
              key={tier.name}
              className="border-b border-border py-9 lg:border-r lg:px-8 lg:py-10 lg:last:border-r-0 lg:first:pl-0 lg:last:pr-0"
            >
              <h3 className="font-display text-2xl sm:text-[1.75rem]">
                {tier.name}
              </h3>
              <p className="mt-2 text-sm text-primary">{tier.scope}</p>
              <p className="mt-4 max-w-[42ch] text-pretty text-base leading-relaxed text-muted-foreground">
                {tier.description}
              </p>

              <ul className="mt-6 space-y-2.5">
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
        <div className="mt-16 grid gap-x-16 gap-y-8 sm:mt-20 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <div>
            <h3 className="font-display text-2xl text-balance sm:text-[1.75rem]">
              Five things set the rate.
            </h3>
            <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-muted-foreground">
              We walk all five on the health check, and the flat monthly number
              that comes out of it does not move unless the work does.
            </p>
            <Button asChild variant="gold" size="cta" className="mt-7">
              <Link href="/book">
                Get your number
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/*
            Ruled rows, not a second set of cards. The section above already
            uses columns; repeating the container here would make the two reads
            look interchangeable when one is "what you get" and the other is
            "what it depends on".
          */}
          <ol className="border-t border-border">
            {pricingFactors.map((factor) => (
              <li
                key={factor.title}
                className="grid gap-x-8 gap-y-1.5 border-b border-border py-5 sm:grid-cols-[minmax(0,16ch)_minmax(0,1fr)] sm:py-6"
              >
                <h4 className="font-display text-base sm:text-lg">
                  {factor.title}
                </h4>
                <p className="max-w-[56ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {factor.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </SiteShell>
    </section>
  );
}
