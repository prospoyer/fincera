import { processSteps } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";

/**
 * Oversized-number timeline — visual break from border-top card/lede bands.
 */
export function ProcessSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
              Onboarding
            </p>
            <h2 className="display-lg mt-4 font-display text-balance">
              How the first month usually unfolds
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Most clients are live within a few business days. Cleanup, if
              needed, is scoped upfront—not a surprise halfway through.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 space-y-0 sm:mt-16">
          {processSteps.map((step, index) => (
            <li key={step.step}>
              <Reveal delay={index * 0.04}>
                <div className="grid grid-cols-[minmax(0,auto)_1fr] gap-x-4 gap-y-2 border-t border-border py-6 sm:gap-x-10 sm:py-10 lg:grid-cols-[8rem_1fr] lg:py-12">
                  <span
                    className="font-mono-stat text-3xl leading-none text-primary/85 sm:text-5xl lg:text-6xl"
                    aria-hidden
                  >
                    {step.step}
                  </span>
                  <div className="min-w-0 self-center">
                    <h3 className="font-display text-xl sm:text-2xl lg:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground lg:text-lg">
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
