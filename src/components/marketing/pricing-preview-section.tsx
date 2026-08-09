import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pricingPreview, pricingFactors } from "@/lib/site-config";
import { RevealMask } from "@/components/motion/reveal";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

/**
 * Stands in for the old price-tier grid. Fincera scopes every engagement, so
 * the honest homepage answer to "what does this cost" is what drives the
 * number, not an invented starting figure.
 *
 * Names the five drivers but does not restate their descriptions — /pricing
 * carries those in full, and printing both would be the same content twice.
 */
export function PricingPreviewSection() {
  return (
    <section className="section-pad" aria-labelledby="pricing-preview-heading">
      <SiteShell>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <RevealMask>
              <h2 id="pricing-preview-heading" className="display-lg font-display">
                {pricingPreview.title}
              </h2>
            </RevealMask>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg">
              {pricingPreview.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild variant="gold" size="cta" className="w-full sm:w-auto">
                <Link href="/book">
                  Get your number
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="quiet" size="cta" className="w-full sm:w-auto">
                <Link href="/pricing">How pricing works</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="tile p-6 sm:p-8">
              <p className="eyebrow text-muted-foreground">
                What sets your rate
              </p>
              <ul className="mt-5 grid gap-3">
                {pricingFactors.map((factor) => (
                  <li
                    key={factor.title}
                    className="flex items-baseline gap-3 text-base text-foreground/85"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    {factor.title}
                  </li>
                ))}
              </ul>
              <p className="rule mt-6 pt-5 text-sm leading-relaxed text-muted-foreground">
                Walked on the free health check, then quoted as one flat monthly
                rate.
              </p>
            </div>
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
