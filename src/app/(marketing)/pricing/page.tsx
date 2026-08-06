import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { pricingTiers } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { PricingJsonLd } from "@/components/seo/pricing-json-ld";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  path: "/pricing",
  title: "Pricing",
  description:
    "Transparent Fincera accounting plans from $499/month. Essentials, Growth, and Executive fractional CFO—scoped on a free discovery call.",
  openGraphTitle: "Pricing | Fincera Accounting",
});

export default function PricingPage() {
  return (
    <>
      <PricingJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ]}
      />
      <PageHero
        title="Pick the chapter that matches where you are"
        description="Flat monthly rates based on volume and complexity. Every engagement starts with a free CPA call so the quote matches the work—not a guess."
      />

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {pricingTiers.map((tier, index) => (
              <div
                key={tier.name}
                className={cn(
                  index === 2 && "md:col-span-2 lg:col-span-1"
                )}
              >
                {/* Inverting the popular tier to ink carries the emphasis, so
                    it does not also need a glow and a coloured border. */}
                <article
                  className={cn(
                    "flex h-full flex-col p-6 sm:p-8 lg:p-10",
                    tier.highlighted
                      ? "surface-ink tile-flat border-ink"
                      : "tile"
                  )}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h2
                      className={cn(
                        "font-display text-2xl",
                        tier.highlighted && "text-primary-foreground"
                      )}
                    >
                      {tier.name}
                    </h2>
                    {tier.highlighted && (
                      <Badge className="eyebrow rounded-full bg-accent px-2.5 py-1 text-accent-foreground">
                        Most picked
                      </Badge>
                    )}
                  </div>
                  <p
                    className={cn(
                      "figure-xl mt-6",
                      tier.highlighted ? "text-accent" : "text-foreground"
                    )}
                  >
                    {tier.price}
                    {tier.period ? (
                      <span
                        className={cn(
                          "ml-1 text-sm font-normal tracking-normal",
                          tier.highlighted
                            ? "text-primary-foreground/60"
                            : "text-muted-foreground"
                        )}
                      >
                        {tier.period}
                      </span>
                    ) : null}
                  </p>
                  <p
                    className={cn(
                      "mt-5 text-base leading-relaxed",
                      tier.highlighted
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground"
                    )}
                  >
                    {tier.description}
                  </p>
                  <ul
                    className={cn(
                      "mt-8 flex-1 space-y-3.5 pt-8",
                      tier.highlighted ? "rule-ink" : "rule"
                    )}
                  >
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className={cn(
                          "flex items-start gap-3 text-sm sm:text-base",
                          tier.highlighted
                            ? "text-primary-foreground/85"
                            : "text-foreground/85"
                        )}
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          strokeWidth={2.5}
                          aria-hidden
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant={tier.highlighted ? "gold" : "quiet"}
                    size="cta-lg"
                    className="mt-10 w-full"
                  >
                    <Link href="/book">Get a quote</Link>
                  </Button>
                </article>
              </div>
            ))}
          </div>

          <div>
            <p className="mt-14 max-w-3xl text-base text-muted-foreground lg:text-lg">
              Need catch-up bookkeeping or a custom scope? We offer project-based
              cleanup and industry-specific packages—ask during your free
              consultation.
            </p>
          </div>
        </SiteShell>
      </section>

      <section className="surface-wash section-pad">
        <SiteShell>
          <div>
            <blockquote className="max-w-4xl">
              <p className="display-lg mt-6 font-display">
                &ldquo;They give a lot for a very fair price.&rdquo;
              </p>
              <footer className="font-mono-stat mt-8 text-xs text-ink/60">
                Ron Waltz · Small business owner
              </footer>
            </blockquote>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-ink/70 lg:text-lg">
              Flat rates are scoped on the discovery call so the number matches
              your volume — not a one-size list price. If Growth is more than
              you need, we say so.
            </p>
          </div>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
