import { edgePillars } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

export function EdgeSection() {
  return (
    <section className="border-y border-border bg-card/30 section-pad">
      <SiteShell>
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
            The Fincera Edge · customised for your growth
          </p>
          <h2 className="display-lg mt-4 max-w-5xl font-display">
            Expert talent + intelligent procedures + modern tech
          </h2>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground lg:text-xl">
            We&apos;ve unlocked the secret to stress-free financial management—people,
            process, and technology working as one system.
          </p>
        </Reveal>

        <StaggerChildren className="mt-20 grid gap-12 lg:grid-cols-3 lg:gap-16">
          {edgePillars.map((pillar) => (
            <StaggerItem key={pillar.title}>
              <article className="border-t border-primary/30 pt-8">
                <h3 className="font-display text-3xl">{pillar.title}</h3>
                <p className="mt-3 text-base font-medium text-accent">
                  {pillar.subtitle}
                </p>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground lg:text-lg">
                  {pillar.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </SiteShell>
    </section>
  );
}
