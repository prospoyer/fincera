import Image from "next/image";
import { trustBadges } from "@/lib/site-config";
import { CertificationBadges } from "@/components/marketing/certification-badges";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

export function TrustSection() {
  return (
    <section className="border-y border-border bg-card/20 section-pad">
      <SiteShell>
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
            Businesses who trust Fincera Accounting
          </p>
          <h2 className="display-lg mt-4 max-w-4xl font-display">
            Innovative financial services partners
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Big-4 expertise, dedicated accountants, and modern technology—built
            for New York businesses and beyond.
          </p>
        </Reveal>

        <StaggerChildren className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {trustBadges.map((badge) => (
            <StaggerItem key={badge.title}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-background/50 p-6 lg:p-8">
                <div className="flex h-12 items-center">
                  <Image
                    src={badge.image}
                    alt={badge.imageAlt}
                    width={badge.width}
                    height={badge.height}
                    className="h-10 w-auto max-w-[140px] object-contain object-left"
                  />
                </div>
                <h3 className="mt-5 font-display text-xl">{badge.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground lg:text-base">
                  {badge.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <CertificationBadges />
      </SiteShell>
    </section>
  );
}
