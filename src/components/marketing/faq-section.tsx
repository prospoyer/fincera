import { ArrowDown } from "lucide-react";
import { faqs } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

/**
 * The objection band, immediately before the closing CTA.
 *
 * Built to a reference the client pinned: the word FAQ set enormous in the
 * accent colour on a dark ground, then the questions as full-width ruled rows,
 * each with a down arrow that turns as it opens. Rendered in this site's own
 * palette — gold on navy rather than lime on olive.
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
          The wordmark. Set as the heading itself rather than as decoration
          behind one, so the thing filling the viewport is the thing the
          section is called — no duplicate title for screen readers to read
          twice. `leading-[0.78]` pulls the cap height tight the way display
          lettering at this size needs.
        */}
        <h2
          id="faq-heading"
          className="font-display text-center leading-[0.78] font-bold tracking-[-0.045em] text-accent"
          style={{ fontSize: "clamp(5rem, 22vw, 17rem)" }}
        >
          FAQ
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
