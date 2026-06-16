import { edgePillars } from "@/lib/site-config";
import { SectionLabel } from "@/components/marketing/section-label";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

export function EdgeSection() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-ink py-24 grain lg:py-32">
      <div className="absolute inset-0 grid-finance opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionLabel>The Fincera edge</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">
            Expert talent + intelligent workflows + modern tech
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            It&apos;s not software <em>or</em> people—it&apos;s both, fused into
            one seamless system built around how your business actually runs.
          </p>
        </Reveal>

        <StaggerChildren className="mt-16 grid gap-6 lg:grid-cols-3">
          {edgePillars.map((pillar, index) => (
            <StaggerItem key={pillar.title}>
              <article className="relative h-full rounded-3xl border border-border bg-background/40 p-8 backdrop-blur-sm">
                <span className="font-mono-stat text-5xl text-copper/25">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl">{pillar.title}</h3>
                <p className="mt-2 text-sm font-medium text-copper">
                  {pillar.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
