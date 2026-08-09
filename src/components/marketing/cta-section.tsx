import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { RevealMask } from "@/components/motion/reveal";
import { SiteShell } from "@/components/marketing/site-shell";

import { Button } from "@/components/ui/button";

const assurances = [
  "30 minutes with a CPA, not a sales rep",
  "A written scope and a flat monthly number",
  "No obligation, and no follow-up sequence",
];

export function CtaSection() {
  return (
    <section className="surface-ink-deep grain relative overflow-hidden section-pad">
      <SiteShell className="relative z-2">
        <div>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <RevealMask>
                <h2 className="display-lg font-display text-primary-foreground">
                  Find out what shape
                  <span className="block text-primary-foreground/55">
                    your books are actually in.
                  </span>
                </h2>
              </RevealMask>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
                The free books health check walks your software, transaction
                volume, and close history. You leave with a clear scope and a
                number — whether or not you hire us.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  asChild
                  variant="gold"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <Link href="/book">
                    Book the free check
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="quiet-ink"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                    Call {siteConfig.phone}
                  </a>
                </Button>
              </div>
            </div>

            <ul className="tile-ink flex flex-col gap-5 p-7 lg:col-span-5 lg:p-8">
              {assurances.map((item) => (
                <li
                  key={item}
                  className="flex gap-3.5 text-sm leading-relaxed text-primary-foreground/85 sm:text-base"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent"
                    aria-hidden
                  >
                    <Check
                      className="h-3 w-3 text-accent-foreground"
                      strokeWidth={3}
                    />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
