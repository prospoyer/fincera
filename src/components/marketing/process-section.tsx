import { processSteps, stats } from "@/lib/site-config";
import { SectionLabel } from "@/components/marketing/section-label";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

export function StatsBand() {
  return (
    <section className="border-y border-border bg-secondary/20 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <StaggerChildren className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center lg:text-left">
                <p className="font-mono-stat text-4xl text-copper sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionLabel>How it works</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-display text-4xl tracking-tight sm:text-5xl">
            From discovery call to dedicated partner in days—not months
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div
            className="absolute left-4 top-0 hidden h-full w-px bg-border lg:left-8 lg:block"
            aria-hidden
          />
          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.06}>
                <article className="relative grid gap-4 pl-12 lg:grid-cols-12 lg:gap-8 lg:pl-20">
                  <span
                    className="absolute left-2 top-1 flex h-5 w-5 items-center justify-center rounded-full border border-copper bg-background lg:left-6"
                    aria-hidden
                  >
                    <span className="h-2 w-2 rounded-full bg-copper" />
                  </span>
                  <p className="font-mono-stat text-sm text-copper lg:col-span-2">
                    {step.step}
                  </p>
                  <div className="lg:col-span-10">
                    <h3 className="font-display text-2xl">{step.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
