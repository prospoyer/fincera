import { processSteps } from "@/lib/site-config";
import { RevealMask } from "@/components/motion/reveal";
import { SiteShell } from "@/components/marketing/site-shell";

export function ProcessSection() {
  return (
    <section className="surface-wash-deep section-pad">
      <SiteShell>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <RevealMask>
              <h2 className="display-lg font-display">
                How the first month actually goes.
              </h2>
            </RevealMask>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">
              Most clients are live within a few business days. If cleanup is
              needed, it is scoped and priced at the start — not discovered
              halfway through.
            </p>
          </div>

          {/* A single continuous rail ties the steps together, so the list
              reads as one process rather than five detached cards. */}
          <ol className="relative lg:col-span-8">
            <span
              className="absolute top-2 bottom-2 left-[1.4375rem] w-px bg-ink/15 sm:left-[1.6875rem]"
              aria-hidden
            />
            {processSteps.map((step, index) => (
              <li key={step.title} className="relative">
                <div>
                  <div
                    className={
                      index === 0
                        ? "flex gap-5 pb-10 sm:gap-7"
                        : "flex gap-5 pt-2 pb-10 sm:gap-7"
                    }
                  >
                    <span
                      className="font-mono-stat relative z-1 flex h-11.5 w-11.5 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white text-xs text-primary sm:h-13.5 sm:w-13.5 sm:text-sm"
                      aria-hidden
                    >
                      {step.step}
                    </span>
                    <div className="min-w-0 pt-2">
                      <h3 className="display-md font-display">{step.title}</h3>
                      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70 lg:text-lg">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </SiteShell>
    </section>
  );
}
