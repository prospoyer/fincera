import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { engagementTiers, pricingFactors } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { HeroListAside } from "@/components/marketing/hero-aside";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { RevealMask } from "@/components/motion/reveal";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  path: "/pricing",
  title: "How Pricing Works",
  description:
    "Fincera quotes a flat monthly rate scoped to your transaction volume, entities, AP/AR load, payroll headcount, and the starting condition of your books. Every quote comes from a free books health check.",
  openGraphTitle: "How Pricing Works | Fincera Accounting",
});

/*
  No figures on this page, deliberately. Every engagement is scoped on the
  books health check, so a published "from $499" advertised a package that
  does not exist. There is no OfferCatalog JSON-LD here either — it asserted
  those prices to search engines as live, in-stock offers.
*/
export default function PricingPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ]}
      />
      <PageHero
        title="A flat monthly rate, scoped to your books"
        description="We do not sell packages, so there is no price list here. Your quote comes from what your books actually take to run, and you get that number on the first call."
        aside={
          <HeroListAside
            label="What sets your rate"
            meta="5 factors"
            items={pricingFactors.map((f) => f.title)}
            footnote="Walked on the free health check, then quoted as one flat monthly rate."
          />
        }
        wideTitle
      >
        <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
          <Link href="/tools/scope">
            See your scope in 30 seconds
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </Button>
      </PageHero>

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
              <h2 className="display-lg font-display">What sets your rate</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                Five things move the number. We walk all five on the health
                check, then quote a flat monthly rate that does not move unless
                the work does.
              </p>
            </div>

            {/* Unnumbered: these are five independent drivers, not ordered
                steps, so a 01–05 rail would imply a sequence that is not there. */}
            <dl className="lg:col-span-7">
              {pricingFactors.map((factor, index) => (
                <div
                  key={factor.title}
                  className={index === 0 ? "pb-8" : "rule pt-8 pb-8"}
                >
                  <dt className="display-md font-display">{factor.title}</dt>
                  <dd className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                    {factor.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </SiteShell>
      </section>

      {/* The tool itself lives at /tools/scope. Embedding it here as well
          would put the same interaction on two routes. */}
      <section className="surface-wash section-pad">
        <SiteShell>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <RevealMask>
                <h2 className="display-lg font-display">
                  Would rather not guess?
                </h2>
              </RevealMask>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
                Answer five questions and the scoping tool tells you which
                shape of engagement you are looking at and what it would cover.
                About thirty seconds, and no sign-up.
              </p>
              <Button
                asChild
                variant="gold"
                size="cta-lg"
                className="mt-8 w-full sm:w-auto"
              >
                <Link href="/tools/scope">
                  Scope your engagement
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="max-w-3xl">
            <h2 className="display-lg font-display">
              Three shapes an engagement takes
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              Most clients recognise themselves in one of these. They describe
              scope, not price. Where you land, and what it costs, comes out of
              the call.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {engagementTiers.map((tier) => (
              <article
                key={tier.name}
                className={cn(
                  "flex h-full flex-col p-6 sm:p-8",
                  tier.highlighted
                    ? "surface-ink tile-flat border-ink"
                    : "tile card-lift"
                )}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    className={cn(
                      "font-display text-2xl",
                      tier.highlighted && "text-primary-foreground"
                    )}
                  >
                    {tier.name}
                  </h3>
                  {tier.highlighted ? (
                    <span className="eyebrow rounded-full bg-accent px-2.5 py-1 text-accent-foreground">
                      Most picked
                    </span>
                  ) : null}
                </div>

                <p
                  className={cn(
                    "mt-4 text-sm font-medium",
                    tier.highlighted ? "text-accent" : "text-primary"
                  )}
                >
                  {tier.scope}
                </p>

                <p
                  className={cn(
                    "mt-4 text-base leading-relaxed",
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
                  <Link href="/book">Scope this with a CPA</Link>
                </Button>
              </article>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-base leading-relaxed text-ink/70">
            Catch-up and cleanup are quoted separately and agreed before any
            work starts, so a messy starting point never turns into a surprise
            invoice.
          </p>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
