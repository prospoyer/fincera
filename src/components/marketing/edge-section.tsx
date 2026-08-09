import { edgePillars } from "@/lib/site-config";
import { RevealMask } from "@/components/motion/reveal";
import { SiteShell } from "@/components/marketing/site-shell";

export function EdgeSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <RevealMask>
              <h2 className="display-lg font-display">
                A dedicated bookkeeper.
                <span className="block text-muted-foreground">
                  A CPA on every close.
                </span>
              </h2>
            </RevealMask>
            <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Three things hold on every engagement: a person who owns your
              books, a close date you can plan around, and the software your
              team already opens every morning.
            </p>
          </div>

          <div className="lg:col-span-7">
            {edgePillars.map((pillar, index) => (
              <div key={pillar.title}>
                <article
                  className={
                    index === 0
                      ? "pb-10 lg:pb-14"
                      : "rule pt-10 pb-10 lg:pt-14 lg:pb-14"
                  }
                >
                  <p className="eyebrow text-muted-foreground">
                    {pillar.subtitle}
                  </p>
                  <h3 className="display-md mt-4 max-w-xl font-display">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 max-w-prose text-base leading-relaxed text-muted-foreground lg:text-lg">
                    {pillar.body}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
