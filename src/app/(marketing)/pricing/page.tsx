import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { pricingTiers } from "@/lib/site-config";
import { SectionLabel } from "@/components/marketing/section-label";
import { CtaSection } from "@/components/marketing/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent accounting and bookkeeping pricing with no hidden fees. Plans for essentials, growth, and executive CFO support.",
};

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-border py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionLabel>Pricing</SectionLabel>
            <h1 className="mt-4 max-w-3xl font-display text-5xl tracking-tight sm:text-6xl">
              Transparent pricing.
              <span className="block text-muted-foreground">No surprises.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Flat-rate plans built around your transaction volume and complexity.
              Every engagement starts with a free consultation to scope the right
              fit.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier, index) => (
              <Reveal key={tier.name} delay={index * 0.08}>
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-[2rem] border p-8 lg:p-10",
                    tier.highlighted
                      ? "border-copper/40 bg-copper/5 glow-copper"
                      : "border-border bg-card/40"
                  )}
                >
                  {tier.highlighted && (
                    <Badge className="absolute -top-3 left-8 rounded-full bg-copper text-copper-foreground">
                      Most popular
                    </Badge>
                  )}
                  <h2 className="font-display text-2xl">{tier.name}</h2>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-mono-stat text-4xl text-foreground">
                      {tier.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {tier.period}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {tier.description}
                  </p>
                  <ul className="mt-8 flex-1 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-foreground/90"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className={cn(
                      "mt-8 rounded-full",
                      tier.highlighted && "glow-copper"
                    )}
                    variant={tier.highlighted ? "default" : "outline"}
                  >
                    <Link href="/book">Get started</Link>
                  </Button>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted-foreground">
              Need catch-up bookkeeping or a custom scope? We offer project-based
              cleanup and industry-specific packages—ask during your free
              consultation.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
