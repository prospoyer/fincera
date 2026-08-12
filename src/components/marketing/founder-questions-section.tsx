import { storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { CloseCycleField } from "@/components/graphics/close-cycle-field";

const { founderQuestions } = storyBeats;

/**
 * The questions a set of books should answer on its own.
 *
 * Question → answer is definition-style content, so it is a `dl`: each pair
 * sits in the `dl > div > (dt, dd)` grouping the spec allows, which is what
 * lets the pairs be grid cells without breaking the list for assistive tech.
 *
 * No entrance on the list itself. The hero above owns the page's one authored
 * moment, and this section, the next one and the one after it all used to run
 * the same stagger — an identical entrance on every band is the thing to
 * avoid.
 */
export function FounderQuestionsSection() {
  return (
    <section
      className="surface-ink-deep grain relative overflow-hidden section-pad"
      aria-labelledby="founder-questions-heading"
    >
      <CloseCycleField uid="questions" tone="ink" trigger="scroll" className="h-[46%]" />

      <SiteShell className="relative z-2">
        <div className="max-w-3xl">
          <h2
            id="founder-questions-heading"
            className="display-lg font-display text-balance text-primary-foreground"
          >
            {founderQuestions.title}
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
            {founderQuestions.reassurance}
          </p>
        </div>

        {/*
          Two columns only from 1024 up. At 768 a second column would drop the
          answer measure to roughly 40 characters, which is worse than the
          extra height; below that the cap on the answer keeps the line length
          honest while the rules still run the full rail.
        */}
        <dl className="mt-10 grid sm:mt-14 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-24">
          {founderQuestions.questions.map((item) => (
            <div key={item.q} className="rule-ink py-7 sm:py-8">
              <dt className="max-w-[42ch] font-display text-lg leading-snug text-balance text-primary-foreground sm:text-xl">
                {item.q}
              </dt>
              <dd className="mt-3 max-w-[54ch] text-sm leading-relaxed text-primary-foreground/70 sm:text-base">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </SiteShell>
    </section>
  );
}
