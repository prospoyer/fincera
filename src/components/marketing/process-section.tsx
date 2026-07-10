import { processSteps } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";

export function ProcessSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <Reveal>
          <h2 className="display-lg max-w-4xl font-display">
            From discovery call to dedicated partner in days—not months
          </h2>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
            A real onboarding sequence—not decoration. Each step has a
            deliverable.
          </p>
        </Reveal>

        <ol className="mt-16 divide-y divide-border border-y border-border">
          {processSteps.map((step, index) => (
            <li key={step.step}>
              <Reveal delay={index * 0.05}>
                <div className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
                  <span className="font-mono-stat text-lg text-accent lg:col-span-1">
                    {step.step}
                  </span>
                  <div className="lg:col-span-11">
                    <h3 className="font-display text-3xl">{step.title}</h3>
                    <p className="mt-4 max-w-4xl text-base leading-relaxed text-muted-foreground lg:text-lg">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </SiteShell>
    </section>
  );
}
