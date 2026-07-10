import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { pricingTiers } from "@/lib/site-config";
import { PageIntro } from "@/components/marketing/page-intro";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent accounting and bookkeeping pricing with no hidden fees. Plans for essentials, growth, and executive CFO support.",
  openGraph: {
    title: "Pricing",
    description:
      "Transparent accounting and bookkeeping pricing with no hidden fees. Plans for essentials, growth, and executive CFO support.",
  },
};

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-border section-pad pb-16 lg:pb-20">
        <SiteShell>
          <Reveal>
            <PageIntro label="Pricing" />
            <h1 className="display-xl mt-4 max-w-5xl font-display">
              Transparent pricing. No surprises.
            </h1>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground lg:text-xl">
              Flat-rate plans built around your transaction volume and
              complexity. Every engagement starts with a free consultation.
            </p>
          </Reveal>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
            {pricingTiers.map((tier, index) => (
              <Reveal key={tier.name} delay={index * 0.08}>
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border p-8 lg:p-10 xl:p-12",
                    tier.highlighted
                      ? "border-accent/40 bg-accent/8 glow-brand"
                      : "border-border bg-card/30"
                  )}
                >
                  {tier.highlighted && (
                    <Badge className="absolute -top-3 left-8 rounded-full bg-accent text-accent-foreground">
                      Most popular
                    </Badge>
                  )}
                  <h2 className="font-display text-3xl">{tier.name}</h2>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="font-mono-stat text-5xl">{tier.price}</span>
                    <span className="text-base text-muted-foreground">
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
                        className="flex items-start gap-3 text-base"
                      >
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className={cn(
                      "mt-10 h-12 rounded-full lg:h-14",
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

      <CtaSection />
    </>
  );
}
