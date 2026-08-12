import { Plus } from "lucide-react";
import { faqs } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

/**
 * The objection band, immediately before the closing CTA.
 *
 * Markup is a real `<ul>` of native `<details>` — a list, because the
 * questions are a set and a screen reader should be told how many are in it.
 * `<dl>` would be the tidier fit for term → description, but a definition list
 * cannot legally hold the disclosure widget the interaction needs, and the
 * disclosure is worth more here than the pairing.
 *
 * `id="faq"` is load-bearing: /faq was deleted and 301s to `/#faq`.
 *
 * No entrance animation. The band before it (TrustSection) already reveals its
 * heading line by line, and DESIGN.md rules out a second identical entrance;
 * the accordion's own height transition — CSS, via `interpolate-size` and
 * `::details-content` — is the only motion this section needs.
 */
export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="surface-wash-deep section-pad scroll-mt-8"
    >
      <SiteShell>
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          {/*
            Sticky on wide screens so the question you are reading always has
            its context beside it. `self-start` keeps the column from
            stretching, which is what stops `position: sticky` doing nothing.
          */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start xl:col-span-4">
            <h2 id="faq-heading" className="display-lg font-display text-balance">
              Before you hand over the books.
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg">
              Straight answers on qualifications, security, pricing, cleanup,
              and how quickly we can start.
            </p>
          </div>

          <ul className="rule lg:col-span-7 xl:col-span-8">
            {faqs.map((faq) => (
              <li key={faq.question} className="border-b border-border">
                <FaqItem question={faq.question} answer={faq.answer} />
              </li>
            ))}
          </ul>
        </div>
      </SiteShell>
    </section>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group">
      {/*
        56px row and the whole width is the target, so there is nothing to aim
        at and no negative margin borrowing space from the row above. Two
        markers need suppressing: the standard one and WebKit's.
      */}
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 marker:content-none focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:gap-6 [&::-webkit-details-marker]:hidden">
        <span className="font-display text-base text-balance transition-colors group-hover:text-primary group-open:text-primary sm:text-lg">
          {question}
        </span>
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-[transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-primary/40 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-accent-foreground"
          aria-hidden
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
        </span>
      </summary>
      <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {answer}
      </p>
    </details>
  );
}
