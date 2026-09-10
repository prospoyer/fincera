import { ArrowDown } from "lucide-react";
import { faqs } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

/**
 * The objection band, immediately before the closing CTA.
 *
 * Built to a reference the client pinned: the questions as full-width ruled
 * rows, each with a down arrow that turns as it opens, rendered in this site's
 * own palette — gold on navy rather than lime on olive. The reference's
 * oversized FAQ wordmark has since come down to an ordinary section heading.
 *
 * Without the reference's row numbers, which counted nothing the reader needed:
 * the rows are already visibly a list, and the arrow is the only affordance
 * that carries information.
 *
 * Markup is a real `<ul>` of native `<details>` — a list, because the questions
 * are a set and a screen reader should be told how many are in it. `<dl>` would
 * be the tidier fit for term → description, but a definition list cannot
 * legally hold the disclosure widget the interaction needs, and the disclosure
 * is worth more here than the pairing.
 *
 * `id="faq"` is load-bearing: /faq was deleted and 301s to `/#faq`.
 *
 * No entrance animation. The accordion's own height transition — CSS, via
 * `interpolate-size` and `::details-content` — is the only motion it needs.
 */
export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-pad scroll-mt-8"
      style={{ background: "var(--return-ground)" }}
    >
      <SiteShell>
        {/*
          A section heading at the site's own scale, not a wordmark.

          This was the acronym set at up to 17rem — larger than the hero — on
          the one band whose job is to be quiet and answer things, and three
          letters carry no more meaning at 17rem than at 3.5. It now uses
          `display-lg` like every other band, keeps the gold, and spells the
          words out, which is also the heading a search engine and a screen
          reader should be given.
        */}
        <h2
          id="faq-heading"
          className="display-lg font-display text-center text-balance text-accent"
        >
          Frequently asked questions
        </h2>

        {/*
          No standfirst under the wordmark. FAQ says what the section is, and a
          sentence explaining that the questions below are questions was the
          page telling the reader something the page had already shown them.
        */}
        <ul className="mt-12 border-t border-accent/25 sm:mt-16">
          {faqs.map((faq) => (
            <li key={faq.question} className="border-b border-accent/25">
              <FaqItem question={faq.question} answer={faq.answer} />
            </li>
          ))}
        </ul>
      </SiteShell>
    </section>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group">
      {/*
        The whole row is the target — no small hit area to aim at, and no
        negative margin borrowing space from the row above. Two markers need
        suppressing: the standard one and WebKit's.
      */}
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 py-5 marker:content-none focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-accent/50 sm:gap-7 [&::-webkit-details-marker]:hidden">
        <span className="font-display flex-1 text-base text-balance text-accent transition-colors sm:text-xl lg:text-2xl">
          {question}
        </span>

        {/*
          The arrow turns rather than swapping to a different glyph: one
          element rotating is a state change the eye can follow, where a
          plus becoming a minus is two shapes it has to compare.
        */}
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center text-accent transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-180"
          aria-hidden
        >
          <ArrowDown className="h-5 w-5" strokeWidth={2} />
        </span>
      </summary>

      <p className="max-w-[68ch] pb-7 text-sm leading-relaxed text-white/70 sm:text-base">
        {answer}
      </p>
    </details>
  );
}
