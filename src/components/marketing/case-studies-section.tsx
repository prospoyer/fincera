import { caseStudies } from "@/lib/site-config";
import { SectionLabel } from "@/components/marketing/section-label";
import { Reveal } from "@/components/motion/reveal";

export function CaseStudiesSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionLabel>Proof from the field</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">
            We solve the problems keeping founders up at night
          </h2>
        </Reveal>

        <div className="mt-14 space-y-8">
          {caseStudies.map((study, index) => (
            <Reveal key={study.industry} delay={index * 0.08}>
              <article className="grid overflow-hidden rounded-3xl border border-border bg-card/50 lg:grid-cols-12">
                <div className="border-b border-border p-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-10">
                  <p className="font-mono-stat text-[11px] uppercase tracking-[0.2em] text-copper">
                    {study.industry}
                  </p>
                  <blockquote className="mt-6 font-display text-2xl leading-snug italic text-foreground/90">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>
                  <footer className="mt-6 text-sm text-muted-foreground">
                    — {study.author}, {study.role}
                  </footer>
                </div>
                <div className="grid gap-0 sm:grid-cols-3 lg:col-span-8">
                  {[
                    { label: "The problem", text: study.problem },
                    { label: "What we built", text: study.solution },
                    { label: "The result", text: study.result },
                  ].map((block, blockIndex) => (
                    <div
                      key={block.label}
                      className={`p-8 lg:p-10 ${
                        blockIndex < 2 ? "border-b border-border sm:border-b-0 sm:border-r" : ""
                      }`}
                    >
                      <p className="font-mono-stat text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        {block.label}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                        {block.text}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
