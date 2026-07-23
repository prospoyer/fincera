import { faqs } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type FaqSectionProps = {
  /** Homepage keeps the sidebar intro; FAQ page already has a PageHero. */
  variant?: "home" | "page";
};

export function FaqSection({ variant = "home" }: FaqSectionProps) {
  const isPage = variant === "page";

  return (
    <section
      className={cn(
        "section-pad",
        isPage ? "border-b border-border" : "border-t border-border bg-card/15"
      )}
    >
      <SiteShell>
        {isPage ? (
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 0.03}>
                <FaqItem question={faq.question} answer={faq.answer} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="display-lg font-display text-balance">
                  Before you hand over the books
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground lg:text-lg">
                  Straight answers on qualifications, security, pricing,
                  cleanup, and how fast we can start.
                </p>
              </div>
              <div className="divide-y divide-border border-y border-border lg:col-span-8">
                {faqs.map((faq, index) => (
                  <Reveal key={faq.question} delay={index * 0.03}>
                    <FaqItem question={faq.question} answer={faq.answer} />
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </SiteShell>
    </section>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group py-4 sm:py-5 lg:py-6">
      <summary className="cursor-pointer list-none font-display text-base marker:content-none sm:text-lg lg:text-xl">
        <span className="flex min-h-11 items-start justify-between gap-4">
          <span className="text-balance">{question}</span>
          <span
            className="mt-0.5 shrink-0 text-primary transition group-open:rotate-45"
            aria-hidden
          >
            +
          </span>
        </span>
      </summary>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
        {answer}
      </p>
    </details>
  );
}
