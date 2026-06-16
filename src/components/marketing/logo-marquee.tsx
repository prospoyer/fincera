"use client";

import { industries } from "@/lib/site-config";
import { SectionLabel } from "@/components/marketing/section-label";

export function LogoMarquee() {
  const items = [...industries, ...industries];

  return (
    <section className="border-y border-border bg-ink/50 py-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionLabel className="mb-6 justify-center">
          Trusted across industries
        </SectionLabel>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex w-max gap-12">
            {items.map((name, index) => (
              <span
                key={`${name}-${index}`}
                className="whitespace-nowrap font-display text-xl text-muted-foreground/80"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
