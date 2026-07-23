import { edgePillars } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";

/**
 * Longform essay band — deliberately unlike the border-top + muted-lede
 * scaffold used elsewhere on the homepage.
 */
export function EdgeSection() {
  return (
    <section className="border-y border-border bg-card/25 section-pad">
      <SiteShell>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
              The Fincera edge
            </p>
            <h2 className="display-lg mt-4 font-display text-balance">
              Accounting that feels like an in-house hire—without the overhead.
            </h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Three things stay constant on every engagement: a person who owns
              your books, a close rhythm you can plan around, and tools that
              already fit how you work.
            </p>
          </Reveal>

          <div className="space-y-0 lg:col-span-7">
            {edgePillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <article
                  className={
                    index === 0
                      ? "border-t border-border pt-10 lg:pt-0 lg:border-t-0"
                      : "border-t border-border pt-10 lg:pt-12"
                  }
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-stat text-sm text-primary/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm font-medium text-muted-foreground">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <h3 className="mt-4 max-w-xl font-display text-2xl leading-tight sm:text-3xl lg:text-4xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-5 max-w-prose text-base leading-relaxed text-muted-foreground lg:text-lg">
                    {pillar.body}
                  </p>
                </article>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <blockquote className="mt-10 border-l-2 border-accent pl-4 sm:mt-12 sm:pl-6 lg:mt-16 lg:pl-8">
                <p className="font-display text-xl leading-snug text-foreground/95 sm:text-2xl lg:text-3xl">
                  Software moves transactions. Judgment moves decisions. You get
                  both.
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
