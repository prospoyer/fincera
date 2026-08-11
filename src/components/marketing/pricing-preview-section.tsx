import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pricingPreview, pricingFactors } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Stands in for the old price-tier grid. Fincera scopes every engagement, so
 * the honest homepage answer to "what does this cost" is what drives the
 * number, not an invented starting figure.
 *
 * Names the five drivers and nothing more. /pricing carries their
 * descriptions; printing both would be the same content twice. The closing
 * line that used to sit under the list said what the lede already says
 * ("walked on the free health check, then quoted as one flat monthly rate"),
 * word for word — and the same sentence again in the /pricing hero aside. It
 * is gone; the CTA now carries that promise instead.
 */
export function PricingPreviewSection() {
  return (
    <section className="section-pad" aria-labelledby="pricing-preview-heading">
      <SiteShell>
        {/*
          Two columns from 768 up, not 1024: stacked, the question and its
          answer run to roughly 1.6x the height on a tablet. An even 6/6 with a
          tighter column gap keeps both the heading and the longest factor name
          ("Accounts and entities") off their wrap points at exactly 768.
        */}
        <div className="grid gap-10 md:grid-cols-12 md:gap-x-8 lg:gap-16">
          <div className="md:col-span-6">
            <h2
              id="pricing-preview-heading"
              className="display-lg font-display text-balance"
            >
              {pricingPreview.title}
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg">
              {pricingPreview.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild variant="gold" size="cta" className="w-full sm:w-auto">
                <Link href="/book">
                  Book the free health check
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="quiet" size="cta" className="w-full sm:w-auto">
                <Link href="/pricing">How pricing works</Link>
              </Button>
            </div>
          </div>

          <div className="md:col-span-6">
            {/*
              A ruled ledger rather than a bullet list: five hairlines read as
              line items on a quote, which is what they are, and it keeps this
              tile from repeating the bulleted-card shape used further up.
            */}
            <div className="tile p-6 sm:p-8">
              <h3 id="pricing-factors-label" className="eyebrow text-primary">
                What sets your rate
              </h3>
              <ul
                role="list"
                aria-labelledby="pricing-factors-label"
                className="mt-3"
              >
                {pricingFactors.map((factor, index) => (
                  <li
                    key={factor.title}
                    className={cn(
                      "flex items-center gap-3.5 py-3.5",
                      index > 0 && "rule"
                    )}
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    <span className="min-w-0 font-display text-base text-foreground/90 sm:text-lg">
                      {factor.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
