import { faqs } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";

export function FaqSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <Reveal>
          <h2 className="display-lg font-display">
            FAQs: Fincera Accounting New York
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Answers to the questions founders ask before handing off their books.
          </p>
        </Reveal>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 0.03}>
              <details className="group py-6 lg:py-8">
                <summary className="cursor-pointer list-none font-display text-xl marker:content-none lg:text-2xl">
                  <span className="flex items-start justify-between gap-4">
                    {faq.question}
                    <span
                      className="text-accent transition group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 max-w-4xl text-base leading-relaxed text-muted-foreground lg:text-lg">
                  {faq.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </SiteShell>
    </section>
  );
}
