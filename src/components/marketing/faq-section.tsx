import { Plus } from "lucide-react";
import { faqs } from "@/lib/site-config";
import { RevealMask } from "@/components/motion/reveal";
import { SiteShell } from "@/components/marketing/site-shell";

import { cn } from "@/lib/utils";

type FaqSectionProps = {
  /** Homepage keeps the sidebar intro; the FAQ page already has a PageHero. */
  variant?: "home" | "page";
};

export function FaqSection({ variant = "home" }: FaqSectionProps) {
  const isPage = variant === "page";

  return (
    <section className={cn("section-pad", isPage ? "" : "surface-wash")}>
      <SiteShell>
        {isPage ? (
          <div className="mx-auto max-w-3xl">
            <FaqList />
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
              <RevealMask>
                <h2 className="display-lg font-display">
                  Before you hand over the books.
                </h2>
              </RevealMask>
              <p className="mt-5 text-base leading-relaxed text-ink/70 lg:text-lg">
                Straight answers on qualifications, security, pricing, cleanup,
                and how quickly we can start.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqList />
            </div>
          </div>
        )}
      </SiteShell>
    </section>
  );
}

function FaqList() {
  return (
    <div className="rule">
      {faqs.map((faq) => (
        <div key={faq.question}>
          <FaqItem question={faq.question} answer={faq.answer} />
        </div>
      ))}
    </div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border-b border-border">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 marker:content-none">
        <span className="font-display text-base text-balance transition-colors group-open:text-primary sm:text-lg">
          {question}
        </span>
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-accent-foreground"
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
