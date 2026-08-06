import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { pricingPreview, pricingTiers } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { StaggerChildren, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PricingPreviewSection() {
  return (
    <section className="section-pad" aria-labelledby="pricing-preview-heading">
      <SiteShell>
        <div className="max-w-3xl">
          <h2 id="pricing-preview-heading" className="display-lg font-display">
            {pricingPreview.title}
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg">
            {pricingPreview.subtitle}
          </p>
        </div>

        <StaggerChildren className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <StaggerItem key={tier.name} className="h-full">
              {/* The popular tier inverts to ink rather than gaining a badge
                  and a glow — the surface change is the emphasis. */}
              <article
                className={cn(
                  "flex h-full flex-col p-6 sm:p-8",
                  tier.highlighted
                    ? "surface-ink tile-flat border-ink"
                    : "tile"
                )}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    className={cn(
                      "font-display text-xl",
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
                    "mt-5 text-sm leading-relaxed",
                    tier.highlighted
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground"
                  )}
                >
                  {tier.description}
                </p>

                <ul
                  className={cn(
                    "mt-6 flex-1 space-y-3 pt-6",
                    tier.highlighted ? "rule-ink" : "rule"
                  )}
                >
                  {tier.features.slice(0, 4).map((feature) => (
                    <li
                      key={feature}
                      className={cn(
                        "flex gap-2.5 text-sm",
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
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  variant={tier.highlighted ? "gold" : "quiet"}
                  size="cta"
                  className="mt-8 w-full"
                >
                  <Link href="/book">Get a quote</Link>
                </Button>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <div className="mt-8">
          <Button asChild variant="link" className="h-auto p-0">
            <Link href="/pricing">
              Compare every plan in detail
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </SiteShell>
    </section>
  );
}
