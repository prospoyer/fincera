import { storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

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
      <SiteShell className="relative z-2">
        <div className="max-w-4xl">
          <h2
            id="founder-questions-heading"
            className="display-lg font-display font-bold text-balance text-primary-foreground"
          >
            {founderQuestions.title}
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
            {founderQuestions.reassurance}
          </p>
        </div>

        {/*
          The question asked, then the answer given — as a ledger, not a grid.

          Two columns of question-plus-paragraph made four equal blocks and
          nothing led: the questions are the hook, and at 20px beside their own
          answers they were the same size as everything else on the band. Each
          pair now runs the full width as one ruled line, with the question set
          large on the left and the answer held in a column of its own on the
          right, so the eye can run down the questions alone and stop at the
          one it recognises.

          The gold rule under a row wipes in on hover, the same gesture the
          services schedule uses — one shared vocabulary for "this is the row
          you are on".
        */}
        <dl className="mt-12 border-t border-white/12 sm:mt-16">
          {founderQuestions.questions.map((item) => (
            <div
              key={item.q}
              className="service-row group grid gap-x-12 gap-y-3 border-b border-white/12 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:py-10"
            >
              <dt className="font-display text-xl leading-snug font-semibold text-balance text-primary-foreground sm:text-2xl lg:text-[1.75rem] lg:leading-[1.25]">
                {item.q}
              </dt>
              <dd className="max-w-[54ch] text-base leading-relaxed text-primary-foreground/70 lg:text-lg">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </SiteShell>
    </section>
  );
}
