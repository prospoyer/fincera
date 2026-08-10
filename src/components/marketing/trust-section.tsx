import Image from "next/image";
import { trustBadges } from "@/lib/site-config";
import { SplitHeading } from "@/components/motion/split-heading";
import { SiteShell } from "@/components/marketing/site-shell";
import { StaggerChildren, StaggerItem } from "@/components/motion/reveal";

export function TrustSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <div className="max-w-3xl">
          <SplitHeading className="display-lg font-display">Proof, not promises.</SplitHeading>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            CPA oversight, ProAdvisor bookkeepers, encrypted access, and a 5.0
            Google rating from clients who have already handed over their books.
          </p>
        </div>

        {/* Rules rather than cards — the badges are already visually busy. */}
        <StaggerChildren className="mt-12 grid gap-x-8 gap-y-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {trustBadges.map((badge) => (
            <StaggerItem key={badge.title} className="h-full">
              <article className="rule flex h-full flex-col pt-6">
                <div className="flex h-9 items-center">
                  <Image
                    src={badge.image}
                    alt={badge.imageAlt}
                    width={badge.width}
                    height={badge.height}
                    className="h-8 w-auto max-w-[8.5rem] object-contain object-left"
                  />
                </div>
                <h3 className="mt-6 font-display text-lg">{badge.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {badge.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </SiteShell>
    </section>
  );
}
