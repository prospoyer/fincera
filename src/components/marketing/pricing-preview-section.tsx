import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pricingPreview, pricingFactors } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { StaggerChildren, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

/**
 * Stands in for the old price-tier grid. Fincera scopes every engagement, so
 * the honest homepage answer to "what does this cost" is what drives the
 * number, not an invented starting figure.
 */
export function PricingPreviewSection() {
  return (
    <section className="section-pad" aria-labelledby="pricing-preview-heading">
      <SiteShell>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="pricing-preview-heading" className="display-lg font-display">
              {pricingPreview.title}
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg">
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

          <StaggerChildren className="lg:col-span-7">
            {pricingFactors.map((factor, index) => (
              <StaggerItem key={factor.title}>
                <div className={index === 0 ? "pb-6" : "rule pt-6 pb-6"}>
                  <div className="flex gap-4 sm:gap-6">
                    <span
                      className="font-mono-stat mt-1 shrink-0 text-xs text-primary"
                      aria-hidden
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg sm:text-xl">
                        {factor.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {factor.body}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </SiteShell>
    </section>
  );
}
