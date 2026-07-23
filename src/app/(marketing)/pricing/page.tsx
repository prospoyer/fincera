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
import { Reveal } from "@/components/motion/reveal";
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
        label="Pricing"
        title="Pick the chapter that matches where you are"
        description="Flat monthly rates based on volume and complexity. Every engagement starts with a free CPA call so the quote matches the work—not a guess."
      />

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {pricingTiers.map((tier, index) => (
              <Reveal
                key={tier.name}
                delay={index * 0.08}
                className={cn(
                  index === 2 && "md:col-span-2 lg:col-span-1"
                )}
              >
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border p-6 sm:p-8 lg:p-10 xl:p-12",
                    tier.highlighted
                      ? "border-accent/40 bg-accent/8 glow-brand"
                      : "border-border bg-card/30"
                  )}
                >
                  {tier.highlighted && (
                    <Badge className="absolute -top-3 left-6 rounded-full bg-accent text-accent-foreground sm:left-8">
                      Most popular
                    </Badge>
                  )}
                  <h2 className="font-display text-2xl sm:text-3xl">
                    {tier.name}
                  </h2>
                  <div className="mt-5 flex flex-wrap items-baseline gap-1">
                    <span className="font-mono-stat text-4xl sm:text-5xl">
                      {tier.price}
                    </span>
                    <span className="text-sm text-muted-foreground sm:text-base">
                      {tier.period}
                    </span>
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                    {tier.description}
                  </p>
                  <ul className="mt-8 flex-1 space-y-4">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm sm:text-base"
                      >
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className={cn(
                      "mt-10 h-12 w-full rounded-full lg:h-14",
                      tier.highlighted &&
                        "glow-brand bg-accent text-accent-foreground hover:bg-accent/90"
                    )}
                    variant={tier.highlighted ? "default" : "outline"}
                    size="lg"
                  >
                    <Link href="/book">Get started</Link>
                  </Button>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-14 max-w-3xl text-base text-muted-foreground lg:text-lg">
              Need catch-up bookkeeping or a custom scope? We offer project-based
              cleanup and industry-specific packages—ask during your free
              consultation.
            </p>
          </Reveal>
        </SiteShell>
      </section>

      <section className="border-y border-border bg-card/25 section-pad">
        <SiteShell>
          <Reveal>
            <blockquote className="max-w-4xl">
              <p className="font-display text-2xl leading-snug text-balance sm:text-3xl lg:text-4xl xl:text-5xl">
                &ldquo;They give a lot for a very fair price.&rdquo;
              </p>
              <footer className="mt-6 text-sm text-muted-foreground sm:mt-8 sm:text-base">
                Ron Waltz · Small business owner · Google review
              </footer>
            </blockquote>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-10 lg:text-lg">
              Flat rates are scoped on the discovery call so the number matches
              your volume—not a one-size list price. If Growth is more than you
              need, we say so.
            </p>
          </Reveal>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
