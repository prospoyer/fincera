import { caseStudies } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";

export function CaseStudiesSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <Reveal>
          <h2 className="display-lg max-w-5xl font-display">
            Problems we solve for founders who can&apos;t afford to guess
          </h2>
        </Reveal>

        <div className="mt-16 divide-y divide-border border-y border-border">
          {caseStudies.map((study, index) => (
            <Reveal key={study.industry} delay={index * 0.06}>
              <article className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
                <div className="lg:col-span-5">
                  <span className="inline-block rounded-full bg-primary/15 px-4 py-1.5 text-sm font-medium text-primary">
                    {study.industry}
                  </span>
                  <blockquote className="mt-8 font-display text-2xl leading-snug lg:text-3xl">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>
                  <footer className="mt-6 text-base text-muted-foreground">
                    {study.author}, {study.role}
                  </footer>
                </div>
                <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
                  {[
                    { label: "Problem", text: study.problem },
                    { label: "Approach", text: study.solution },
                    { label: "Outcome", text: study.result },
                  ].map((block) => (
                    <div key={block.label}>
                      <p className="text-base font-semibold text-foreground">
                        {block.label}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                        {block.text}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </SiteShell>
    </section>
  );
}
